(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cl="170",nd=0,nc=1,id=2,Cu=1,ad=2,Hn=3,Mn=0,Be=1,Vn=2,qn=0,ua=1,tn=2,ic=3,ac=4,sd=5,Pi=100,rd=101,od=102,ld=103,cd=104,ud=200,hd=201,dd=202,fd=203,Do=204,Io=205,pd=206,md=207,gd=208,vd=209,_d=210,xd=211,Md=212,yd=213,Sd=214,Uo=0,No=1,Fo=2,va=3,Oo=4,Bo=5,zo=6,Ho=7,Pu=0,bd=1,wd=2,pi=0,ku=1,Lu=2,Du=3,Iu=4,Ed=5,Uu=6,Nu=7,Fu=300,_a=301,xa=302,Vo=303,Go=304,xr=306,ts=1e3,Li=1001,Wo=1002,Xe=1003,Td=1004,hs=1005,Le=1006,Ir=1007,Xn=1008,yn=1009,Ou=1010,Bu=1011,es=1012,Pl=1013,Fi=1014,Rn=1015,_n=1016,kl=1017,Ll=1018,Ma=1020,zu=35902,Hu=1021,Vu=1022,Oe=1023,Gu=1024,Wu=1025,ha=1026,ya=1027,Mr=1028,Dl=1029,Xu=1030,Il=1031,Ul=1033,Ks=33776,js=33777,qs=33778,Ys=33779,Xo=35840,Ko=35841,jo=35842,qo=35843,Yo=36196,$o=37492,Zo=37496,Jo=37808,Qo=37809,tl=37810,el=37811,nl=37812,il=37813,al=37814,sl=37815,rl=37816,ol=37817,ll=37818,cl=37819,ul=37820,hl=37821,$s=36492,dl=36494,fl=36495,Ku=36283,pl=36284,ml=36285,gl=36286,Ad=3200,Rd=3201,ju=0,Cd=1,ui="",Ce="srgb",Ta="srgb-linear",yr="linear",te="srgb",zi=7680,sc=519,Pd=512,kd=513,Ld=514,qu=515,Dd=516,Id=517,Ud=518,Nd=519,vl=35044,rc="300 es",Kn=2e3,ar=2001;class Aa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ur=Math.PI/180,_l=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function Nr(i,t,e){return(1-e)*i+e*t}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*a+t.x,this.y=s*a+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dt{constructor(t,e,n,a,s,r,o,l,c){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c)}set(t,e,n,a,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=a[0],m=a[3],f=a[6],b=a[1],y=a[4],_=a[7],P=a[2],E=a[5],A=a[8];return s[0]=r*v+o*b+l*P,s[3]=r*m+o*y+l*E,s[6]=r*f+o*_+l*A,s[1]=c*v+h*b+d*P,s[4]=c*m+h*y+d*E,s[7]=c*f+h*_+d*A,s[2]=u*v+p*b+g*P,s[5]=u*m+p*y+g*E,s[8]=u*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,g=e*d+n*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(a*c-h*n)*v,t[2]=(o*n-a*r)*v,t[3]=u*v,t[4]=(h*e-a*l)*v,t[5]=(a*s-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fr.makeScale(t,e)),this}rotate(t){return this.premultiply(Fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new Dt;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){const i=sr("canvas");return i.style.display="block",i}const oc={};function Ya(i){i in oc||(oc[i]=!0,console.warn(i))}function Bd(i,t,e){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function zd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Gt={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(i.r=da(i.r),i.g=da(i.g),i.b=da(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?yr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const lc=[.64,.33,.3,.6,.15,.06],cc=[.2126,.7152,.0722],uc=[.3127,.329],hc=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt.define({[Ta]:{primaries:lc,whitePoint:uc,transfer:yr,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:cc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:lc,whitePoint:uc,transfer:te,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:cc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let Hi;class Vd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=sr("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const a=n.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Yn(s[r]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gd=0;class $u{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Or(a[r].image)):s.push(Or(a[r]))}else s=Or(a);n.url=s}return e||(t.images[this.uuid]=n),n}}function Or(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wd=0;class ke extends Aa{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Li,a=Li,s=Le,r=Xn,o=Oe,l=yn,c=ke.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=mi(),this.name="",this.source=new $u(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Fu;ke.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,e=0,n=0,a=1){Xt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(p+1)/2,P=(f+1)/2,E=(h+u)/4,A=(d+v)/4,C=(g+m)/4;return y>_&&y>P?y<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(y),a=E/n,s=A/n):_>P?_<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(_),n=E/a,s=C/a):P<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(P),n=A/s,a=C/s),this.set(n,a,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xd extends Aa{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e);const a={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new ke(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new $u(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends Xd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zu extends ke{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends ke{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,s,r,o){let l=n[a+0],c=n[a+1],h=n[a+2],d=n[a+3];const u=s[r+0],p=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*v,b=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const P=Math.sqrt(y),E=Math.atan2(P,f*b);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}const _=o*b;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+v*_,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],h=n[a+3],d=s[r],u=s[r+1],p=s[r+2],g=s[r+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(a/2),d=o(s/2),u=l(n/2),p=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-a*o,this._w=r*h-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*a+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=a*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*a,this.y=s[1]*e+s[4]*n+s[7]*a,this.z=s[2]*e+s[5]*n+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*n),h=2*(o*e-s*a),d=2*(s*n-r*e);return this.x=e+l*c+r*d-o*h,this.y=n+l*h+o*c-s*d,this.z=a+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a,this.y=s[1]*e+s[5]*n+s[9]*a,this.z=s[2]*e+s[6]*n+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Br.copy(this).projectOnVector(t),this.sub(Br)}reflect(t){return this.sub(Br.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Br=new k,fc=new Zn;class rs{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(s,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)),ds.applyMatrix4(t.matrixWorld),this.union(ds)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Na),fs.subVectors(this.max,Na),Vi.subVectors(t.a,Na),Gi.subVectors(t.b,Na),Wi.subVectors(t.c,Na),ei.subVectors(Gi,Vi),ni.subVectors(Wi,Gi),Mi.subVectors(Vi,Wi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-Mi.z,Mi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,Mi.z,0,-Mi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-Mi.y,Mi.x,0];return!zr(e,Vi,Gi,Wi,fs)||(e=[1,0,0,0,1,0,0,0,1],!zr(e,Vi,Gi,Wi,fs))?!1:(ps.crossVectors(ei,ni),e=[ps.x,ps.y,ps.z],zr(e,Vi,Gi,Wi,fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new k,new k,new k,new k,new k,new k,new k,new k],fn=new k,ds=new rs,Vi=new k,Gi=new k,Wi=new k,ei=new k,ni=new k,Mi=new k,Na=new k,fs=new k,ps=new k,yi=new k;function zr(i,t,e,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){yi.fromArray(i,s);const o=a.x*Math.abs(yi.x)+a.y*Math.abs(yi.y)+a.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const jd=new rs,Fa=new k,Hr=new k;class os{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);const e=Fa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(Fa,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(Hr)),this.expandByPoint(Fa.copy(t.center).sub(Hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new k,Vr=new k,ms=new k,ii=new k,Gr=new k,gs=new k,Wr=new k;class Nl{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){Vr.copy(t).add(e).multiplyScalar(.5),ms.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Vr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ms),o=ii.dot(this.direction),l=-ii.dot(ms),c=ii.lengthSq(),h=Math.abs(1-r*r);let d,u,p,g;if(h>0)if(d=r*l-o,u=r*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Vr).addScaledVector(ms,u),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),a=Un.dot(Un)-n*n,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,a=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,a=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,a,s){Gr.subVectors(e,t),gs.subVectors(n,t),Wr.crossVectors(Gr,gs);let r=this.direction.dot(Wr),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ii.subVectors(this.origin,t);const l=o*this.direction.dot(gs.crossVectors(ii,gs));if(l<0)return null;const c=o*this.direction.dot(Gr.cross(ii));if(c<0||l+c>r)return null;const h=-o*ii.dot(Wr);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,a,s,r,o,l,c,h,d,u,p,g,v,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c,h,d,u,p,g,v,m)}set(t,e,n,a,s,r,o,l,c,h,d,u,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,a=1/Xi.setFromMatrixColumn(t,0).length(),s=1/Xi.setFromMatrixColumn(t,1).length(),r=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,a=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,p=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-r*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,p=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+p,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Yd)}lookAt(t,e,n){const a=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),ai.crossVectors(n,Ye),ai.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),ai.crossVectors(n,Ye)),ai.normalize(),vs.crossVectors(Ye,ai),a[0]=ai.x,a[4]=vs.x,a[8]=Ye.x,a[1]=ai.y,a[5]=vs.y,a[9]=Ye.y,a[2]=ai.z,a[6]=vs.z,a[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],b=n[3],y=n[7],_=n[11],P=n[15],E=a[0],A=a[4],C=a[8],S=a[12],x=a[1],R=a[5],N=a[9],F=a[13],H=a[2],Y=a[6],W=a[10],Z=a[14],V=a[3],it=a[7],st=a[11],yt=a[15];return s[0]=r*E+o*x+l*H+c*V,s[4]=r*A+o*R+l*Y+c*it,s[8]=r*C+o*N+l*W+c*st,s[12]=r*S+o*F+l*Z+c*yt,s[1]=h*E+d*x+u*H+p*V,s[5]=h*A+d*R+u*Y+p*it,s[9]=h*C+d*N+u*W+p*st,s[13]=h*S+d*F+u*Z+p*yt,s[2]=g*E+v*x+m*H+f*V,s[6]=g*A+v*R+m*Y+f*it,s[10]=g*C+v*N+m*W+f*st,s[14]=g*S+v*F+m*Z+f*yt,s[3]=b*E+y*x+_*H+P*V,s[7]=b*A+y*R+_*Y+P*it,s[11]=b*C+y*N+_*W+P*st,s[15]=b*S+y*F+_*Z+P*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+s*l*d-a*c*d-s*o*u+n*c*u+a*o*p-n*l*p)+v*(+e*l*p-e*c*u+s*r*u-a*r*p+a*c*h-s*l*h)+m*(+e*c*d-e*o*p-s*r*d+n*r*p+s*o*h-n*c*h)+f*(-a*o*h-e*l*d+e*o*u+a*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],b=d*m*c-v*u*c+v*l*p-o*m*p-d*l*f+o*u*f,y=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,_=h*v*c-g*d*c+g*o*p-r*v*p-h*o*f+r*d*f,P=g*d*l-h*v*l-g*o*u+r*v*u+h*o*m-r*d*m,E=e*b+n*y+a*_+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=b*A,t[1]=(v*u*s-d*m*s-v*a*p+n*m*p+d*a*f-n*u*f)*A,t[2]=(o*m*s-v*l*s+v*a*c-n*m*c-o*a*f+n*l*f)*A,t[3]=(d*l*s-o*u*s-d*a*c+n*u*c+o*a*p-n*l*p)*A,t[4]=y*A,t[5]=(h*m*s-g*u*s+g*a*p-e*m*p-h*a*f+e*u*f)*A,t[6]=(g*l*s-r*m*s-g*a*c+e*m*c+r*a*f-e*l*f)*A,t[7]=(r*u*s-h*l*s+h*a*c-e*u*c-r*a*p+e*l*p)*A,t[8]=_*A,t[9]=(g*d*s-h*v*s-g*n*p+e*v*p+h*n*f-e*d*f)*A,t[10]=(r*v*s-g*o*s+g*n*c-e*v*c-r*n*f+e*o*f)*A,t[11]=(h*o*s-r*d*s-h*n*c+e*d*c+r*n*p-e*o*p)*A,t[12]=P*A,t[13]=(h*v*a-g*d*a+g*n*u-e*v*u-h*n*m+e*d*m)*A,t[14]=(g*o*a-r*v*a-g*n*l+e*v*l+r*n*m-e*o*m)*A,t[15]=(r*d*a-h*o*a+h*n*l-e*d*l-r*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,a=t.y,s=t.z;return e[0]*=n,e[4]*=a,e[8]*=s,e[1]*=n,e[5]*=a,e[9]*=s,e[2]*=n,e[6]*=a,e[10]*=s,e[3]*=n,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),a=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+n,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,s,r){return this.set(1,n,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,g=s*d,v=r*h,m=r*d,f=o*d,b=l*c,y=l*h,_=l*d,P=n.x,E=n.y,A=n.z;return a[0]=(1-(v+f))*P,a[1]=(p+_)*P,a[2]=(g-y)*P,a[3]=0,a[4]=(p-_)*E,a[5]=(1-(u+f))*E,a[6]=(m+b)*E,a[7]=0,a[8]=(g+y)*A,a[9]=(m-b)*A,a[10]=(1-(u+v))*A,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){const a=this.elements;let s=Xi.set(a[0],a[1],a[2]).length();const r=Xi.set(a[4],a[5],a[6]).length(),o=Xi.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],pn.copy(this);const c=1/s,h=1/r,d=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,e.setFromRotationMatrix(pn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,a,s,r,o=Kn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-a),d=(e+t)/(e-t),u=(n+a)/(n-a);let p,g;if(o===Kn)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===ar)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,a,s,r,o=Kn){const l=this.elements,c=1/(e-t),h=1/(n-a),d=1/(r-s),u=(e+t)*c,p=(n+a)*h;let g,v;if(o===Kn)g=(r+s)*d,v=-2*d;else if(o===ar)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new k,pn=new ee,qd=new k(0,0,0),Yd=new k(1,1,1),ai=new k,vs=new k,Ye=new k,pc=new ee,mc=new Zn;class Pn{constructor(t=0,e=0,n=0,a=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Ju{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const gc=new k,Ki=new Zn,Nn=new ee,_s=new k,Oa=new k,Zd=new k,Jd=new Zn,vc=new k(1,0,0),_c=new k(0,1,0),xc=new k(0,0,1),Mc={type:"added"},Qd={type:"removed"},ji={type:"childadded",child:null},Xr={type:"childremoved",child:null};class be extends Aa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new k,e=new Pn,n=new Zn,a=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ee},normalMatrix:{value:new Dt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_s.copy(t):_s.set(t,e,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Oa,_s,this.up):Nn.lookAt(_s,Oa,this.up),this.quaternion.setFromRotationMatrix(Nn),a&&(Nn.extractRotation(a.matrixWorld),Ki.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const a=t.children[n];this.add(a.clone())}return this}}be.DEFAULT_UP=new k(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new k,Fn=new k,Kr=new k,On=new k,qi=new k,Yi=new k,yc=new k,jr=new k,qr=new k,Yr=new k,$r=new Xt,Zr=new Xt,Jr=new Xt;class on{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),mn.subVectors(t,e),a.cross(mn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,n,a,s){mn.subVectors(a,e),Fn.subVectors(n,e),Kr.subVectors(t,e);const r=mn.dot(mn),o=mn.dot(Fn),l=mn.dot(Kr),c=Fn.dot(Fn),h=Fn.dot(Kr),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(r*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,a,s,r,o,l){return this.getBarycoord(t,e,n,a,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(r,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,a,s,r){return $r.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),$r.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),Jr.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector($r,s.x),r.addScaledVector(Zr,s.y),r.addScaledVector(Jr,s.z),r}static isFrontFacing(t,e,n,a){return mn.subVectors(n,e),Fn.subVectors(t,e),mn.cross(Fn).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),mn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,s){return on.getInterpolation(t,this.a,this.b,this.c,e,n,a,s)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,a=this.b,s=this.c;let r,o;qi.subVectors(a,n),Yi.subVectors(s,n),jr.subVectors(t,n);const l=qi.dot(jr),c=Yi.dot(jr);if(l<=0&&c<=0)return e.copy(n);qr.subVectors(t,a);const h=qi.dot(qr),d=Yi.dot(qr);if(h>=0&&d<=h)return e.copy(a);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(qi,r);Yr.subVectors(t,s);const p=qi.dot(Yr),g=Yi.dot(Yr);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Yi,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return yc.subVectors(s,a),o=(d-h)/(d-h+(p-g)),e.copy(a).addScaledVector(yc,o);const f=1/(m+v+u);return r=v*f,o=u*f,e.copy(n).addScaledVector(qi,r).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Qr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,a=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Gt.toWorkingColorSpace(this,a),this}setHSL(t,e,n,a=Gt.workingColorSpace){if(t=Fd(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Qr(r,s,t+1/3),this.g=Qr(r,s,t),this.b=Qr(r,s,t-1/3)}return Gt.toWorkingColorSpace(this,a),this}setStyle(t,e=Ce){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Gt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ve(Ue.r*255,0,255))*65536+Math.round(Ve(Ue.g*255,0,255))*256+Math.round(Ve(Ue.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,a=Ue.g,s=Ue.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(a-s)/d+(a<s?6:0);break;case a:l=(s-n)/d+2;break;case s:l=(n-a)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Ce){Gt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,a=Ue.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(xs);const n=Nr(si.h,xs.h,e),a=Nr(si.s,xs.s,e),s=Nr(si.l,xs.l,e);return this.setHSL(n,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*a,this.g=s[1]*e+s[4]*n+s[7]*a,this.b=s[2]*e+s[5]*n+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Et;Et.NAMES=Qu;let tf=0;class _i extends Aa{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=mi(),this.name="",this.blending=ua,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Io,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ua&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const a=e.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fl extends _i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gn=ef();function ef(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,a[l]=24,a[l|256]=24):(n[l]=31744,n[l|256]=64512,a[l]=13,a[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function nf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ve(i,-65504,65504),Gn.floatView[0]=i;const t=Gn.uint32View[0],e=t>>23&511;return Gn.baseTable[e]+((t&8388607)>>Gn.shiftTable[e])}function af(i){const t=i>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[t]+(i&1023)]+Gn.exponentTable[t],Gn.floatView[0]}const sf={toHalfFloat:nf,fromHalfFloat:af},ve=new k,Ms=new St;class Jt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),a=ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),a=ne(a,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class th extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eh extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class we extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let rf=0;const an=new ee,to=new be,$i=new k,$e=new rs,Ba=new rs,Re=new k;class ge extends Aa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?eh:th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Dt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,a=e.count;n<a;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){const s=e[n];$e.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors($e.min,Ba.min),$e.expandByPoint(Re),Re.addVectors($e.max,Ba.max),$e.expandByPoint(Re)):($e.expandByPoint(Ba.min),$e.expandByPoint(Ba.max))}$e.getCenter(n);let a=0;for(let s=0,r=t.count;s<r;s++)Re.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(Re));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(t,c),Re.add($i)),a=Math.max(a,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;const c=new k,h=new k,d=new k,u=new St,p=new St,g=new St,v=new k,m=new k;function f(C,S,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,x),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[S].add(v),o[x].add(v),l[C].add(m),l[S].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,S=b.length;C<S;++C){const x=b[C],R=x.start,N=x.count;for(let F=R,H=R+N;F<H;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new k,_=new k,P=new k,E=new k;function A(C){P.fromBufferAttribute(a,C),E.copy(P);const S=o[C];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(E,S);const R=_.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=b.length;C<S;++C){const x=b[C],R=x.start,N=x.count;for(let F=R,H=R+N;F<H;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const a=new k,s=new k,r=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);a.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)a.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Jt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const a=t.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sc=new ee,Si=new Nl,ys=new os,bc=new k,Ss=new k,bs=new k,ws=new k,eo=new k,Es=new k,wc=new k,Ts=new k;class Se extends be{constructor(t=new ge,e=new Fl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(eo.fromBufferAttribute(d,t),r?Es.addScaledVector(eo,h):Es.addScaledVector(eo.sub(e),h))}e.add(Es)}return e}raycast(t,e){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),Si.copy(t.ray).recast(t.near),!(ys.containsPoint(Si.origin)===!1&&(Si.intersectSphere(ys,bc)===null||Si.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Sc.copy(s).invert(),Si.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,P=y;_<P;_+=3){const E=o.getX(_),A=o.getX(_+1),C=o.getX(_+2);a=As(this,f,t,n,c,h,d,E,A,C),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const b=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);a=As(this,r,t,n,c,h,d,b,y,_),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,P=y;_<P;_+=3){const E=_,A=_+1,C=_+2;a=As(this,f,t,n,c,h,d,E,A,C),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const b=m,y=m+1,_=m+2;a=As(this,r,t,n,c,h,d,b,y,_),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}}}function of(i,t,e,n,a,s,r,o){let l;if(t.side===Be?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,t.side===Mn,o),l===null)return null;Ts.copy(o),Ts.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ts);return c<e.near||c>e.far?null:{distance:c,point:Ts.clone(),object:i}}function As(i,t,e,n,a,s,r,o,l,c){i.getVertexPosition(o,Ss),i.getVertexPosition(l,bs),i.getVertexPosition(c,ws);const h=of(i,t,e,n,Ss,bs,ws,wc);if(h){const d=new k;on.getBarycoord(wc,Ss,bs,ws,d),a&&(h.uv=on.getInterpolatedAttribute(a,o,l,c,d,new St)),s&&(h.uv1=on.getInterpolatedAttribute(s,o,l,c,d,new St)),r&&(h.normal=on.getInterpolatedAttribute(r,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};on.getNormal(Ss,bs,ws,u.normal),h.face=u,h.barycoord=d}return h}class Ra extends ge{constructor(t=1,e=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,a,r,2),g("x","z","y",1,-1,t,n,-e,a,r,3),g("x","y","z",1,-1,t,e,n,a,s,4),g("x","y","z",-1,-1,t,e,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function g(v,m,f,b,y,_,P,E,A,C,S){const x=_/A,R=P/C,N=_/2,F=P/2,H=E/2,Y=A+1,W=C+1;let Z=0,V=0;const it=new k;for(let st=0;st<W;st++){const yt=st*R-F;for(let Ft=0;Ft<Y;Ft++){const ae=Ft*x-N;it[v]=ae*b,it[m]=yt*y,it[f]=H,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[f]=E>0?1:-1,h.push(it.x,it.y,it.z),d.push(Ft/A),d.push(1-st/C),Z+=1}}for(let st=0;st<C;st++)for(let yt=0;yt<A;yt++){const Ft=u+yt+Y*st,ae=u+yt+Y*(st+1),K=u+(yt+1)+Y*(st+1),et=u+(yt+1)+Y*st;l.push(Ft,ae,et),l.push(ae,K,et),V+=6}o.addGroup(p,V,S),p+=V,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Sa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=Sa(i[e]);for(const a in n)t[a]=n[a]}return t}function lf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}const ns={clone:Sa,merge:He};var cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ie extends _i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sa(t.uniforms),this.uniformsGroups=lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ih extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new k,Ec=new St,Tc=new St;class rn extends ih{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,Tc),e.subVectors(Tc,Ec)}setViewOffset(t,e,n,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ji=1;class hf extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new rn(Zi,Ji,t,e);a.layers=this.layers,this.add(a);const s=new rn(Zi,Ji,t,e);s.layers=this.layers,this.add(s);const r=new rn(Zi,Ji,t,e);r.layers=this.layers,this.add(r);const o=new rn(Zi,Ji,t,e);o.layers=this.layers,this.add(o);const l=new rn(Zi,Ji,t,e);l.layers=this.layers,this.add(l);const c=new rn(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,s),t.setRenderTarget(n,1,a),t.render(e,r),t.setRenderTarget(n,2,a),t.render(e,o),t.setRenderTarget(n,3,a),t.render(e,l),t.setRenderTarget(n,4,a),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,a),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ah extends ke{constructor(t,e,n,a,s,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_a,super(t,e,n,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class df extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new ah(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Le}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ra(5,5,5),s=new ie({name:"CubemapFromEquirect",uniforms:Sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:qn});s.uniforms.tEquirect.value=e;const r=new Se(a,s),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Le),new hf(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,a){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,a);t.setRenderTarget(s)}}const no=new k,ff=new k,pf=new Dt;class Ai{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const a=no.subVectors(n,e).cross(ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(no),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pf.getNormalMatrix(t),a=this.coplanarPoint(no).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new os,Rs=new k;class Sr{constructor(t=new Ai,e=new Ai,n=new Ai,a=new Ai,s=new Ai,r=new Ai){this.planes=[t,e,n,a,s,r]}set(t,e,n,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,a=t.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],g=a[9],v=a[10],m=a[11],f=a[12],b=a[13],y=a[14],_=a[15];if(n[0].setComponents(l-s,u-c,m-p,_-f).normalize(),n[1].setComponents(l+s,u+c,m+p,_+f).normalize(),n[2].setComponents(l+r,u+h,m+g,_+b).normalize(),n[3].setComponents(l-r,u-h,m-g,_-b).normalize(),n[4].setComponents(l-o,u-d,m-v,_-y).normalize(),e===Kn)n[5].setComponents(l+o,u+d,m+v,_+y).normalize();else if(e===ar)n[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const a=e[n];if(Rs.x=a.normal.x>0?t.max.x:t.min.x,Rs.y=a.normal.y>0?t.max.y:t.min.y,Rs.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sh(){let i=null,t=!1,e=null,n=null;function a(s,r){e(s,r),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function mf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class br extends ge{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const b=f*u-r;for(let y=0;y<c;y++){const _=y*d-s;g.push(_,-b,0),v.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const y=b+c*f,_=b+c*(f+1),P=b+1+c*(f+1),E=b+1+c*f;p.push(y,_,E),p.push(_,P,E)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.widthSegments,t.heightSegments)}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ep=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Op=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,zm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:gf,alphahash_pars_fragment:vf,alphamap_fragment:_f,alphamap_pars_fragment:xf,alphatest_fragment:Mf,alphatest_pars_fragment:yf,aomap_fragment:Sf,aomap_pars_fragment:bf,batching_pars_vertex:wf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:If,color_fragment:Uf,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Of,common:Bf,cube_uv_reflection_fragment:zf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Gf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:Kf,colorspace_pars_fragment:jf,envmap_fragment:qf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:$f,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:lp,envmap_vertex:Jf,fog_vertex:Qf,fog_pars_vertex:tp,fog_fragment:ep,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:ap,lights_lambert_fragment:sp,lights_lambert_pars_fragment:rp,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:up,lights_phong_fragment:hp,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:vp,logdepthbuf_fragment:_p,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:yp,map_fragment:Sp,map_pars_fragment:bp,map_particle_fragment:wp,map_particle_pars_fragment:Ep,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:Pp,morphtarget_pars_vertex:kp,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Ip,normal_pars_fragment:Up,normal_pars_vertex:Np,normal_vertex:Fp,normalmap_pars_fragment:Op,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Vp,opaque_fragment:Gp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:Qp,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:am,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:um,uv_pars_fragment:hm,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:vm,backgroundCube_frag:_m,cube_vert:xm,cube_frag:Mm,depth_vert:ym,depth_frag:Sm,distanceRGBA_vert:bm,distanceRGBA_frag:wm,equirect_vert:Em,equirect_frag:Tm,linedashed_vert:Am,linedashed_frag:Rm,meshbasic_vert:Cm,meshbasic_frag:Pm,meshlambert_vert:km,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Im,meshnormal_vert:Um,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:zm,meshtoon_vert:Hm,meshtoon_frag:Vm,points_vert:Gm,points_frag:Wm,shadow_vert:Xm,shadow_frag:Km,sprite_vert:jm,sprite_frag:qm},nt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},wn={basic:{uniforms:He([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:He([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:He([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:He([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:He([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:He([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:He([nt.points,nt.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:He([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:He([nt.common,nt.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:He([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:He([nt.sprite,nt.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:He([nt.common,nt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:He([nt.lights,nt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};wn.physical={uniforms:He([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const Cs={r:0,b:0,g:0},wi=new Pn,Ym=new ee;function $m(i,t,e,n,a,s,r){const o=new Et(0);let l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function v(b){let y=!1;const _=g(b);_===null?f(o,l):_&&_.isColor&&(f(_,1),y=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===xr)?(h===void 0&&(h=new Se(new Ra(1,1,1),new ie({name:"BackgroundCubeMaterial",uniforms:Sa(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(wi)),h.material.toneMapped=Gt.getTransfer(_.colorSpace)!==te,(d!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Se(new br(2,2),new ie({name:"BackgroundMaterial",uniforms:Sa(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(_.colorSpace)!==te,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,y){b.getRGB(Cs,nh(i)),n.buffers.color.setClear(Cs.r,Cs.g,Cs.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:v,addToRenderList:m}}function Zm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let s=a,r=!1;function o(x,R,N,F,H){let Y=!1;const W=d(F,N,R);s!==W&&(s=W,c(s.object)),Y=p(x,F,N,H),Y&&g(x,F,N,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,_(x,R,N,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,R,N){const F=N.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let W=Y[F];return W===void 0&&(W=u(l()),Y[F]=W),W}function u(x){const R=[],N=[],F=[];for(let H=0;H<e;H++)R[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:F,object:x,attributes:{},index:null}}function p(x,R,N,F){const H=s.attributes,Y=R.attributes;let W=0;const Z=N.getAttributes();for(const V in Z)if(Z[V].location>=0){const st=H[V];let yt=Y[V];if(yt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(yt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(yt=x.instanceColor)),st===void 0||st.attribute!==yt||yt&&st.data!==yt.data)return!0;W++}return s.attributesNum!==W||s.index!==F}function g(x,R,N,F){const H={},Y=R.attributes;let W=0;const Z=N.getAttributes();for(const V in Z)if(Z[V].location>=0){let st=Y[V];st===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(st=x.instanceColor));const yt={};yt.attribute=st,st&&st.data&&(yt.data=st.data),H[V]=yt,W++}s.attributes=H,s.attributesNum=W,s.index=F}function v(){const x=s.newAttributes;for(let R=0,N=x.length;R<N;R++)x[R]=0}function m(x){f(x,0)}function f(x,R){const N=s.newAttributes,F=s.enabledAttributes,H=s.attributeDivisors;N[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),H[x]!==R&&(i.vertexAttribDivisor(x,R),H[x]=R)}function b(){const x=s.newAttributes,R=s.enabledAttributes;for(let N=0,F=R.length;N<F;N++)R[N]!==x[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function y(x,R,N,F,H,Y,W){W===!0?i.vertexAttribIPointer(x,R,N,H,Y):i.vertexAttribPointer(x,R,N,F,H,Y)}function _(x,R,N,F){v();const H=F.attributes,Y=N.getAttributes(),W=R.defaultAttributeValues;for(const Z in Y){const V=Y[Z];if(V.location>=0){let it=H[Z];if(it===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),it!==void 0){const st=it.normalized,yt=it.itemSize,Ft=t.get(it);if(Ft===void 0)continue;const ae=Ft.buffer,K=Ft.type,et=Ft.bytesPerElement,vt=K===i.INT||K===i.UNSIGNED_INT||it.gpuType===Pl;if(it.isInterleavedBufferAttribute){const rt=it.data,At=rt.stride,Pt=it.offset;if(rt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<V.locationSize;Ot++)f(V.location+Ot,rt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<V.locationSize;Ot++)m(V.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ot=0;Ot<V.locationSize;Ot++)y(V.location+Ot,yt/V.locationSize,K,st,At*et,(Pt+yt/V.locationSize*Ot)*et,vt)}else{if(it.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt,it.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let rt=0;rt<V.locationSize;rt++)y(V.location+rt,yt/V.locationSize,K,st,yt*et,yt/V.locationSize*rt*et,vt)}}else if(W!==void 0){const st=W[Z];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(V.location,st);break;case 3:i.vertexAttrib3fv(V.location,st);break;case 4:i.vertexAttrib4fv(V.location,st);break;default:i.vertexAttrib1fv(V.location,st)}}}}b()}function P(){C();for(const x in n){const R=n[x];for(const N in R){const F=R[N];for(const H in F)h(F[H].object),delete F[H];delete R[N]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const N in R){const F=R[N];for(const H in F)h(F[H].object),delete F[H];delete R[N]}delete n[x.id]}function A(x){for(const R in n){const N=n[R];if(N[x.id]===void 0)continue;const F=N[x.id];for(const H in F)h(F[H].object),delete F[H];delete N[x.id]}}function C(){S(),r=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Jm(i,t,e){let n;function a(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qm(i,t,e,n){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(A){return!(A!==Oe&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function t0(i){const t=this;let e=null,n=0,a=!1,s=!1;const r=new Ai,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||a;return a=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!a||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:n,y=b*4;let _=f.clippingState||null;l.value=_,_=h(g,u,y,p);for(let P=0;P!==y;++P)_[P]=e[P];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=p;y!==v;++y,_+=4)r.copy(d[y]).applyMatrix4(b,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function e0(i){let t=new WeakMap;function e(r,o){return o===Vo?r.mapping=_a:o===Go&&(r.mapping=xa),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Vo||o===Go)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new df(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Ol extends ih{constructor(t=-1,e=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const oa=4,Ac=[.125,.215,.35,.446,.526,.582],ki=20,io=new Ol,Rc=new Et;let ao=null,so=0,ro=0,oo=!1;const Ri=(1+Math.sqrt(5))/2,Qi=1/Ri,Cc=[new k(-Ri,Qi,0),new k(Ri,Qi,0),new k(-Qi,0,Ri),new k(Qi,0,Ri),new k(0,Ri,-Qi),new k(0,Ri,Qi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100){ao=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,so,ro),this._renderer.xr.enabled=oo,t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_a||t.mapping===xa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:_n,format:Oe,colorSpace:Ta,depthBuffer:!1},a=kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(s)),this._blurMaterial=i0(s,t,e)}return a}_compileMaterial(t){const e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,io)}_sceneToCubeUV(t,e,n,a){const o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Rc),h.toneMapping=pi,h.autoClear=!1;const p=new Fl({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new Se(new Ra,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Rc),v=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;Ps(a,b*y,f>2?y:0,y,y),h.setRenderTarget(a),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,a=t.mapping===_a||t.mapping===xa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Se(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ps(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,io)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cc[(a-s-1)%Cc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,a,"latitudinal",s),this._halfBlur(r,t,n,n,a,"longitudinal",s)}_halfBlur(t,e,n,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Se(this._lodPlanes[a],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ki-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):ki;m>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const f=[];let b=0;for(let A=0;A<ki;++A){const C=A/v,S=Math.exp(-C*C/2);f.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const _=this._sizeLods[a],P=3*_*(a>y-oa?a-y+oa:0),E=4*(this._cubeSize-_);Ps(e,P,E,3*_,2*_),l.setRenderTarget(e),l.render(d,io)}}function n0(i){const t=[],e=[],n=[];let a=i;const s=i-oa+1+Ac.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>i-oa?l=Ac[r-i+oa-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,b=new Float32Array(v*g*p),y=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,C=E>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];b.set(S,v*g*E),y.set(u,m*g*E);const x=[E,E,E,E,E,E];_.set(x,f*g*E)}const P=new ge;P.setAttribute("position",new Jt(b,v)),P.setAttribute("uv",new Jt(y,m)),P.setAttribute("faceIndex",new Jt(_,f)),t.push(P),a>oa&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kc(i,t,e){const n=new xn(i,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function i0(i,t,e){const n=new Float32Array(ki),a=new k(0,1,0);return new ie({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Lc(){return new ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Dc(){return new ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function a0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Vo||l===Go,h=l===_a||l===xa;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Pc(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&a(p)?(e===null&&(e=new Pc(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function a(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function s0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const a=e(n);return a===null&&Ya("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function r0(i,t,e,n){const a={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete a[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",r),a[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(d){const u=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const b=p.array;v=p.version;for(let y=0,_=b.length;y<_;y+=3){const P=b[y+0],E=b[y+1],A=b[y+2];u.push(P,E,E,A,A,P)}}else if(g!==void 0){const b=g.array;v=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){const P=y+0,E=y+1,A=y+2;u.push(P,E,E,A,A,P)}}else return;const m=new(Yu(u)?eh:th)(u,1);m.version=v;const f=s.get(d);f&&t.remove(f),s.set(d,m)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function o0(i,t,e){let n;function a(u){n=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,p){i.drawElements(n,p,s,u*r),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*r,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*v[b];e.update(f,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function l0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function c0(i,t,e){const n=new WeakMap,a=new Xt;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*P*4*d),A=new Zu(E,_,P,d);A.type=Rn,A.needsUpdate=!0;const C=y*4;for(let x=0;x<d;x++){const R=m[x],N=f[x],F=b[x],H=_*P*4*x;for(let Y=0;Y<R.count;Y++){const W=Y*C;p===!0&&(a.fromBufferAttribute(R,Y),E[H+W+0]=a.x,E[H+W+1]=a.y,E[H+W+2]=a.z,E[H+W+3]=0),g===!0&&(a.fromBufferAttribute(N,Y),E[H+W+4]=a.x,E[H+W+5]=a.y,E[H+W+6]=a.z,E[H+W+7]=0),v===!0&&(a.fromBufferAttribute(F,Y),E[H+W+8]=a.x,E[H+W+9]=a.y,E[H+W+10]=a.z,E[H+W+11]=F.itemSize===4?a.w:1)}}u={count:d,texture:A,size:new St(_,P)},n.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function u0(i,t,e,n){let a=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(a.get(d)!==c&&(t.update(d),a.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;a.get(u)!==c&&(u.update(),a.set(u,c))}return d}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class rh extends ke{constructor(t,e,n,a,s,r,o,l,c,h=ha){if(h!==ha&&h!==ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ha&&(n=Fi),n===void 0&&h===ya&&(n=Ma),super(null,a,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const oh=new ke,Ic=new rh(1,1),lh=new Zu,ch=new Kd,uh=new ah,Uc=[],Nc=[],Fc=new Float32Array(16),Oc=new Float32Array(9),Bc=new Float32Array(4);function Ca(i,t,e){const n=i[0];if(n<=0||n>0)return i;const a=t*e;let s=Uc[a];if(s===void 0&&(s=new Float32Array(a),Uc[a]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(s,o)}return s}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wr(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function m0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),Ae(e,n)}}function g0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Oc.set(n),i.uniformMatrix3fv(this.addr,!1,Oc),Ae(e,n)}}function v0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Fc.set(n),i.uniformMatrix4fv(this.addr,!1,Fc),Ae(e,n)}}function _0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function S0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function T0(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Ic.compareFunction=qu,s=Ic):s=oh,e.setTexture2D(t||s,a)}function A0(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||ch,a)}function R0(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||uh,a)}function C0(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||lh,a)}function P0(i){switch(i){case 5126:return h0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return v0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return M0;case 35669:case 35673:return y0;case 5125:return S0;case 36294:return b0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}function k0(i,t){i.uniform1fv(this.addr,t)}function L0(i,t){const e=Ca(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){const e=Ca(t,this.size,3);i.uniform3fv(this.addr,e)}function I0(i,t){const e=Ca(t,this.size,4);i.uniform4fv(this.addr,e)}function U0(i,t){const e=Ca(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N0(i,t){const e=Ca(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F0(i,t){const e=Ca(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O0(i,t){i.uniform1iv(this.addr,t)}function B0(i,t){i.uniform2iv(this.addr,t)}function z0(i,t){i.uniform3iv(this.addr,t)}function H0(i,t){i.uniform4iv(this.addr,t)}function V0(i,t){i.uniform1uiv(this.addr,t)}function G0(i,t){i.uniform2uiv(this.addr,t)}function W0(i,t){i.uniform3uiv(this.addr,t)}function X0(i,t){i.uniform4uiv(this.addr,t)}function K0(i,t,e){const n=this.cache,a=t.length,s=wr(e,a);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||oh,s[r])}function j0(i,t,e){const n=this.cache,a=t.length,s=wr(e,a);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||ch,s[r])}function q0(i,t,e){const n=this.cache,a=t.length,s=wr(e,a);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||uh,s[r])}function Y0(i,t,e){const n=this.cache,a=t.length,s=wr(e,a);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||lh,s[r])}function $0(i){switch(i){case 5126:return k0;case 35664:return L0;case 35665:return D0;case 35666:return I0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return G0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}class Z0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P0(e.type)}}class J0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}}class Q0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function zc(i,t){i.seq.push(t),i.map[t.id]=t}function tg(i,t,e){const n=i.name,a=n.length;for(lo.lastIndex=0;;){const s=lo.exec(n),r=lo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){zc(e,c===void 0?new Z0(o,i,t):new J0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Q0(o),zc(e,d)),e=d}}}class Zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);tg(s,r,this)}}setValue(t,e,n,a){const s=this.map[e];s!==void 0&&s.setValue(t,n,a)}setOptional(t,e,n){const a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const n=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&n.push(r)}return n}}function Hc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const eg=37297;let ng=0;function ig(i,t){const e=i.split(`
`),n=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Vc=new Dt;function ag(i){Gt._getMatrix(Vc,Gt.workingColorSpace,i);const t=`mat3( ${Vc.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=i.getShaderInfoLog(t).trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+ig(i.getShaderSource(t),r)}else return a}function sg(i,t){const e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rg(i,t){let e;switch(t){case ku:e="Linear";break;case Lu:e="Reinhard";break;case Du:e="Cineon";break;case Iu:e="ACESFilmic";break;case Uu:e="AgX";break;case Nu:e="Neutral";break;case Ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ks=new k;function og(){Gt.getLuminanceCoefficients(ks);const i=ks.x.toFixed(4),t=ks.y.toFixed(4),e=ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function cg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(t,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function $a(i){return i!==""}function Wc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(hg,fg)}const dg=new Map;function fg(i,t){let e=Ut[t];if(e===void 0){const n=dg.get(t);if(n!==void 0)e=Ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xl(e)}const pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(pg,mg)}function mg(i,t,e,n){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function jc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ad?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _a:case xa:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xa:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pu:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function Mg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function yg(i,t,e,n){const a=i.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=gg(e),c=vg(e),h=_g(e),d=xg(e),u=Mg(e),p=lg(e),g=cg(s),v=a.createProgram();let m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($a).join(`
`),f.length>0&&(f+=`
`)):(m=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),f=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Ut.tonemapping_pars_fragment:"",e.toneMapping!==pi?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,sg("linearToOutputTexel",e.outputColorSpace),og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),r=xl(r),r=Wc(r,e),r=Xc(r,e),o=xl(o),o=Wc(o,e),o=Xc(o,e),r=Kc(r),o=Kc(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=b+m+r,_=b+f+o,P=Hc(a,a.VERTEX_SHADER,y),E=Hc(a,a.FRAGMENT_SHADER,_);a.attachShader(v,P),a.attachShader(v,E),e.index0AttributeName!==void 0?a.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const N=a.getProgramInfoLog(v).trim(),F=a.getShaderInfoLog(P).trim(),H=a.getShaderInfoLog(E).trim();let Y=!0,W=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,v,P,E);else{const Z=Gc(a,P,"vertex"),V=Gc(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Z+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(W=!1);W&&(R.diagnostics={runnable:Y,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:f}})}a.deleteShader(P),a.deleteShader(E),C=new Zs(a,v),S=ug(a,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=a.getProgramParameter(v,eg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let Sg=0;class bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wg(t),e.set(t,n)),n}}class wg{constructor(t){this.id=Sg++,this.code=t,this.usedTimes=0}}function Eg(i,t,e,n,a,s,r){const o=new Ju,l=new bg,c=new Set,h=[],d=a.logarithmicDepthBuffer,u=a.vertexTextures;let p=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,N,F){const H=N.fog,Y=F.geometry,W=S.isMeshStandardMaterial?N.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),V=Z&&Z.mapping===xr?Z.image.height:null,it=g[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const st=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=st!==void 0?st.length:0;let Ft=0;Y.morphAttributes.position!==void 0&&(Ft=1),Y.morphAttributes.normal!==void 0&&(Ft=2),Y.morphAttributes.color!==void 0&&(Ft=3);let ae,K,et,vt;if(it){const Qt=wn[it];ae=Qt.vertexShader,K=Qt.fragmentShader}else ae=S.vertexShader,K=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),vt=l.getFragmentShaderID(S);const rt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,Ot=F.isBatchedMesh===!0,fe=!!S.map,Kt=!!S.matcap,me=!!Z,U=!!S.aoMap,en=!!S.lightMap,zt=!!S.bumpMap,Ht=!!S.normalMap,wt=!!S.displacementMap,le=!!S.emissiveMap,bt=!!S.metalnessMap,T=!!S.roughnessMap,M=S.anisotropy>0,O=S.clearcoat>0,j=S.dispersion>0,$=S.iridescence>0,X=S.sheen>0,_t=S.transmission>0,ot=M&&!!S.anisotropyMap,ht=O&&!!S.clearcoatMap,jt=O&&!!S.clearcoatNormalMap,J=O&&!!S.clearcoatRoughnessMap,dt=$&&!!S.iridescenceMap,Tt=$&&!!S.iridescenceThicknessMap,Rt=X&&!!S.sheenColorMap,ft=X&&!!S.sheenRoughnessMap,Vt=!!S.specularMap,It=!!S.specularColorMap,se=!!S.specularIntensityMap,L=_t&&!!S.transmissionMap,at=_t&&!!S.thicknessMap,G=!!S.gradientMap,q=!!S.alphaMap,ut=S.alphaTest>0,lt=!!S.alphaHash,kt=!!S.extensions;let pe=pi;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pe=i.toneMapping);const De={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:K,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ta,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:Kt,envMap:me,envMapMode:me&&Z.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:en,bumpMap:zt,normalMap:Ht,displacementMap:u&&wt,emissiveMap:le,normalMapObjectSpace:Ht&&S.normalMapType===Cd,normalMapTangentSpace:Ht&&S.normalMapType===ju,metalnessMap:bt,roughnessMap:T,anisotropy:M,anisotropyMap:ot,clearcoat:O,clearcoatMap:ht,clearcoatNormalMap:jt,clearcoatRoughnessMap:J,dispersion:j,iridescence:$,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:X,sheenColorMap:Rt,sheenRoughnessMap:ft,specularMap:Vt,specularColorMap:It,specularIntensityMap:se,transmission:_t,transmissionMap:L,thicknessMap:at,gradientMap:G,opaque:S.transparent===!1&&S.blending===ua&&S.alphaToCoverage===!1,alphaMap:q,alphaTest:ut,alphaHash:lt,combine:S.combine,mapUv:fe&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:en&&v(S.lightMap.channel),bumpMapUv:zt&&v(S.bumpMap.channel),normalMapUv:Ht&&v(S.normalMap.channel),displacementMapUv:wt&&v(S.displacementMap.channel),emissiveMapUv:le&&v(S.emissiveMap.channel),metalnessMapUv:bt&&v(S.metalnessMap.channel),roughnessMapUv:T&&v(S.roughnessMap.channel),anisotropyMapUv:ot&&v(S.anisotropyMap.channel),clearcoatMapUv:ht&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&v(S.sheenRoughnessMap.channel),specularMapUv:Vt&&v(S.specularMap.channel),specularColorMapUv:It&&v(S.specularColorMap.channel),specularIntensityMapUv:se&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:q&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ht||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(fe||q),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ft,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&Gt.getTransfer(S.map.colorSpace)===te,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(S.emissiveMap.colorSpace)===te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vn,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function f(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(x,S),y(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function b(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const x=g[S.type];let R;if(x){const N=wn[x];R=ns.clone(N.uniforms)}else R=S.uniforms;return R}function P(S,x){let R;for(let N=0,F=h.length;N<F;N++){const H=h[N];if(H.cacheKey===x){R=H,++R.usedTimes;break}}return R===void 0&&(R=new yg(i,x,S,s),h.push(R)),R}function E(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function Tg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:s}}function Ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yc(){const i=[];let t=0;const e=[],n=[],a=[];function s(){t=0,e.length=0,n.length=0,a.length=0}function r(d,u,p,g,v,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function o(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?a.push(f):e.push(f)}function l(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?a.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Ag),n.length>1&&n.sort(u||qc),a.length>1&&a.sort(u||qc)}function h(){for(let d=t,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:a,init:s,push:o,unshift:l,finish:h,sort:c}}function Rg(){let i=new WeakMap;function t(n,a){const s=i.get(n);let r;return s===void 0?(r=new Yc,i.set(n,[r])):a>=s.length?(r=new Yc,s.push(r)):r=s[a],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Et};break;case"SpotLight":e={position:new k,direction:new k,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let kg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){const t=new Cg,e=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const a=new k,s=new ee,r=new ee;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,b=0,y=0,_=0,P=0,E=0,A=0;c.sort(Lg);for(let S=0,x=c.length;S<x;S++){const R=c[S],N=R.color,F=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*F,d+=N.g*F,u+=N.b*F;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],F);A++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=W,p++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(N).multiplyScalar(F),W.distance=H,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;const Z=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=Z.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Y,_++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(N).multiplyScalar(F),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(F),W.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=P,C.numLightProbes=A,n.version=kg++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const y=c[f];if(y.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),d++}else if(y.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(y.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function $c(i){const t=new Dg(i),e=[],n=[];function a(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Ig(i){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new $c(i),t.set(a,[o])):s>=r.length?(o=new $c(i),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ug extends _i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ng extends _i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`;function Bg(i,t,e){let n=new Sr;const a=new St,s=new St,r=new Xt,o=new Ug({depthPacking:Rd}),l=new Ng,c={},h=e.maxTextureSize,d={[Mn]:Be,[Be]:Mn,[Vn]:Vn},u=new ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Se(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let f=this.type;this.render=function(E,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=f!==Hn&&this.type===Hn,H=f===Hn&&this.type!==Hn;for(let Y=0,W=E.length;Y<W;Y++){const Z=E[Y],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const it=V.getFrameExtents();if(a.multiply(it),s.copy(V.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/it.x),a.x=s.x*it.x,V.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/it.y),a.y=s.y*it.y,V.mapSize.y=s.y)),V.map===null||F===!0||H===!0){const yt=this.type!==Hn?{minFilter:Xe,magFilter:Xe}:{};V.map!==null&&V.map.dispose(),V.map=new xn(a.x,a.y,yt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const st=V.getViewportCount();for(let yt=0;yt<st;yt++){const Ft=V.getViewport(yt);r.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),N.viewport(r),V.updateMatrices(Z,yt),n=V.getFrustum(),_(A,C,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Hn&&b(V,C),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function b(E,A){const C=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xn(a.x,a.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,p,v,null)}function y(E,A,C,S){let x=null;const R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=x.uuid,F=A.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let Y=H[F];Y===void 0&&(Y=x.clone(),H[F]=Y,A.addEventListener("dispose",P)),x=Y}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Hn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=C}return x}function _(E,A,C,S,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Hn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const F=t.update(E),H=E.material;if(Array.isArray(H)){const Y=F.groups;for(let W=0,Z=Y.length;W<Z;W++){const V=Y[W],it=H[V.materialIndex];if(it&&it.visible){const st=y(E,it,S,x);E.onBeforeShadow(i,E,A,C,F,st,V),i.renderBufferDirect(C,null,F,st,E,V),E.onAfterShadow(i,E,A,C,F,st,V)}}}else if(H.visible){const Y=y(E,H,S,x);E.onBeforeShadow(i,E,A,C,F,Y,null),i.renderBufferDirect(C,null,F,Y,E,null),E.onAfterShadow(i,E,A,C,F,Y,null)}}const N=E.children;for(let F=0,H=N.length;F<H;F++)_(N[F],A,C,S,x)}function P(E){E.target.removeEventListener("dispose",P);for(const C in c){const S=c[C],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const zg={[Uo]:No,[Fo]:zo,[Oo]:Ho,[va]:Bo,[No]:Uo,[zo]:Fo,[Ho]:Oo,[Bo]:va};function Hg(i,t){function e(){let L=!1;const at=new Xt;let G=null;const q=new Xt(0,0,0,0);return{setMask:function(ut){G!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),G=ut)},setLocked:function(ut){L=ut},setClear:function(ut,lt,kt,pe,De){De===!0&&(ut*=pe,lt*=pe,kt*=pe),at.set(ut,lt,kt,pe),q.equals(at)===!1&&(i.clearColor(ut,lt,kt,pe),q.copy(at))},reset:function(){L=!1,G=null,q.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,G=null,q=null,ut=null;return{setReversed:function(lt){if(at!==lt){const kt=t.get("EXT_clip_control");at?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const pe=ut;ut=null,this.setClear(pe)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?rt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(lt){G!==lt&&!L&&(i.depthMask(lt),G=lt)},setFunc:function(lt){if(at&&(lt=zg[lt]),q!==lt){switch(lt){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case va:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ut!==lt&&(at&&(lt=1-lt),i.clearDepth(lt),ut=lt)},reset:function(){L=!1,G=null,q=null,ut=null,at=!1}}}function a(){let L=!1,at=null,G=null,q=null,ut=null,lt=null,kt=null,pe=null,De=null;return{setTest:function(Qt){L||(Qt?rt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Qt){at!==Qt&&!L&&(i.stencilMask(Qt),at=Qt)},setFunc:function(Qt,hn,Ln){(G!==Qt||q!==hn||ut!==Ln)&&(i.stencilFunc(Qt,hn,Ln),G=Qt,q=hn,ut=Ln)},setOp:function(Qt,hn,Ln){(lt!==Qt||kt!==hn||pe!==Ln)&&(i.stencilOp(Qt,hn,Ln),lt=Qt,kt=hn,pe=Ln)},setLocked:function(Qt){L=Qt},setClear:function(Qt){De!==Qt&&(i.clearStencil(Qt),De=Qt)},reset:function(){L=!1,at=null,G=null,q=null,ut=null,lt=null,kt=null,pe=null,De=null}}}const s=new e,r=new n,o=new a,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,_=null,P=null,E=null,A=new Et(0,0,0),C=0,S=!1,x=null,R=null,N=null,F=null,H=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=Z>=2);let it=null,st={};const yt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ae=new Xt().fromArray(yt),K=new Xt().fromArray(Ft);function et(L,at,G,q){const ut=new Uint8Array(4),lt=i.createTexture();i.bindTexture(L,lt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<G;kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(at+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return lt}const vt={};vt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),r.setFunc(va),zt(!1),Ht(nc),rt(i.CULL_FACE),U(qn);function rt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pt(L,at){return d[L]!==at?(i.bindFramebuffer(L,at),d[L]=at,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=at),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ot(L,at){let G=p,q=!1;if(L){G=u.get(at),G===void 0&&(G=[],u.set(at,G));const ut=L.textures;if(G.length!==ut.length||G[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,kt=ut.length;lt<kt;lt++)G[lt]=i.COLOR_ATTACHMENT0+lt;G.length=ut.length,q=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,q=!0);q&&i.drawBuffers(G)}function fe(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const Kt={[Pi]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};Kt[ld]=i.MIN,Kt[cd]=i.MAX;const me={[ud]:i.ZERO,[hd]:i.ONE,[dd]:i.SRC_COLOR,[Do]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(L,at,G,q,ut,lt,kt,pe,De,Qt){if(L===qn){v===!0&&(At(i.BLEND),v=!1);return}if(v===!1&&(rt(i.BLEND),v=!0),L!==sd){if(L!==m||Qt!==S){if((f!==Pi||_!==Pi)&&(i.blendEquation(i.FUNC_ADD),f=Pi,_=Pi),Qt)switch(L){case ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,y=null,P=null,E=null,A.set(0,0,0),C=0,m=L,S=Qt}return}ut=ut||at,lt=lt||G,kt=kt||q,(at!==f||ut!==_)&&(i.blendEquationSeparate(Kt[at],Kt[ut]),f=at,_=ut),(G!==b||q!==y||lt!==P||kt!==E)&&(i.blendFuncSeparate(me[G],me[q],me[lt],me[kt]),b=G,y=q,P=lt,E=kt),(pe.equals(A)===!1||De!==C)&&(i.blendColor(pe.r,pe.g,pe.b,De),A.copy(pe),C=De),m=L,S=!1}function en(L,at){L.side===Vn?At(i.CULL_FACE):rt(i.CULL_FACE);let G=L.side===Be;at&&(G=!G),zt(G),L.blending===ua&&L.transparent===!1?U(qn):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const q=L.stencilWrite;o.setTest(q),q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function Ht(L){L!==nd?(rt(i.CULL_FACE),L!==R&&(L===nc?i.cullFace(i.BACK):L===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),R=L}function wt(L){L!==N&&(W&&i.lineWidth(L),N=L)}function le(L,at,G){L?(rt(i.POLYGON_OFFSET_FILL),(F!==at||H!==G)&&(i.polygonOffset(at,G),F=at,H=G)):At(i.POLYGON_OFFSET_FILL)}function bt(L){L?rt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function T(L){L===void 0&&(L=i.TEXTURE0+Y-1),it!==L&&(i.activeTexture(L),it=L)}function M(L,at,G){G===void 0&&(it===null?G=i.TEXTURE0+Y-1:G=it);let q=st[G];q===void 0&&(q={type:void 0,texture:void 0},st[G]=q),(q.type!==L||q.texture!==at)&&(it!==G&&(i.activeTexture(G),it=G),i.bindTexture(L,at||vt[L]),q.type=L,q.texture=at)}function O(){const L=st[it];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(L){ae.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function ft(L){K.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function Vt(L,at){let G=c.get(at);G===void 0&&(G=new WeakMap,c.set(at,G));let q=G.get(L);q===void 0&&(q=i.getUniformBlockIndex(at,L.name),G.set(L,q))}function It(L,at){const q=c.get(at).get(L);l.get(at)!==q&&(i.uniformBlockBinding(at,q,L.__bindingPointIndex),l.set(at,q))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,st={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,_=null,P=null,E=null,A=new Et(0,0,0),C=0,S=!1,x=null,R=null,N=null,F=null,H=null,ae.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:At,bindFramebuffer:Pt,drawBuffers:Ot,useProgram:fe,setBlending:U,setMaterial:en,setFlipSided:zt,setCullFace:Ht,setLineWidth:wt,setPolygonOffset:le,setScissorTest:bt,activeTexture:T,bindTexture:M,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:$,texImage2D:dt,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:It,texStorage2D:jt,texStorage3D:J,texSubImage2D:X,texSubImage3D:_t,compressedTexSubImage2D:ot,compressedTexSubImage3D:ht,scissor:Rt,viewport:ft,reset:se}}function Zc(i,t,e,n){const a=Vg(n);switch(e){case Hu:return i*t;case Gu:return i*t;case Wu:return i*t*2;case Mr:return i*t/a.components*a.byteLength;case Dl:return i*t/a.components*a.byteLength;case Xu:return i*t*2/a.components*a.byteLength;case Il:return i*t*2/a.components*a.byteLength;case Vu:return i*t*3/a.components*a.byteLength;case Oe:return i*t*4/a.components*a.byteLength;case Ul:return i*t*4/a.components*a.byteLength;case Ks:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:case qo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case Yo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $s:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ku:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(i){switch(i){case yn:case Ou:return{byteLength:1,components:1};case es:case Bu:case _n:return{byteLength:2,components:1};case kl:case Ll:return{byteLength:2,components:4};case Fi:case Pl:case Rn:return{byteLength:4,components:1};case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gg(i,t,e,n,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):sr("canvas")}function v(T,M,O){let j=1;const $=bt(T);if(($.width>O||$.height>O)&&(j=O/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(j*$.width),_t=Math.floor(j*$.height);d===void 0&&(d=g(X,_t));const ot=M?g(X,_t):d;return ot.width=X,ot.height=_t,ot.getContext("2d").drawImage(T,0,0,X,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+_t+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,M,O,j,$=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=M;if(M===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),M===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),M===i.RGBA){const _t=$?yr:Gt.getTransfer(j);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=_t===te?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(T,M){let O;return T?M===null||M===Fi||M===Ma?O=i.DEPTH24_STENCIL8:M===Rn?O=i.DEPTH32F_STENCIL8:M===es&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===Ma?O=i.DEPTH_COMPONENT24:M===Rn?O=i.DEPTH_COMPONENT32F:M===es&&(O=i.DEPTH_COMPONENT16),O}function P(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xe&&T.minFilter!==Le?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){const M=T.target;M.removeEventListener("dispose",E),C(M),M.isVideoTexture&&h.delete(M)}function A(T){const M=T.target;M.removeEventListener("dispose",A),x(M)}function C(T){const M=n.get(T);if(M.__webglInit===void 0)return;const O=T.source,j=u.get(O);if(j){const $=j[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(T),Object.keys(j).length===0&&u.delete(O)}n.remove(T)}function S(T){const M=n.get(T);i.deleteTexture(M.__webglTexture);const O=T.source,j=u.get(O);delete j[M.__cacheKey],r.memory.textures--}function x(T){const M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let $=0;$<M.__webglFramebuffer[j].length;$++)i.deleteFramebuffer(M.__webglFramebuffer[j][$]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=T.textures;for(let j=0,$=O.length;j<$;j++){const X=n.get(O[j]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(O[j])}n.remove(T)}let R=0;function N(){R=0}function F(){const T=R;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),R+=1,T}function H(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function Y(T,M){const O=n.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,T,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function W(T,M){const O=n.get(T);if(T.version>0&&O.__version!==T.version){K(O,T,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function Z(T,M){const O=n.get(T);if(T.version>0&&O.__version!==T.version){K(O,T,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function V(T,M){const O=n.get(T);if(T.version>0&&O.__version!==T.version){et(O,T,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const it={[ts]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},st={[Xe]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[hs]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},yt={[Pd]:i.NEVER,[Nd]:i.ALWAYS,[kd]:i.LESS,[qu]:i.LEQUAL,[Ld]:i.EQUAL,[Ud]:i.GEQUAL,[Dd]:i.GREATER,[Id]:i.NOTEQUAL};function Ft(T,M){if(M.type===Rn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Le||M.magFilter===Ir||M.magFilter===hs||M.magFilter===Xn||M.minFilter===Le||M.minFilter===Ir||M.minFilter===hs||M.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,it[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,it[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,it[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,st[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,st[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xe||M.minFilter!==hs&&M.minFilter!==Xn||M.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ae(T,M){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));const j=M.source;let $=u.get(j);$===void 0&&($={},u.set(j,$));const X=H(M);if(X!==T.__cacheKey){$[X]===void 0&&($[X]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),$[X].usedTimes++;const _t=$[T.__cacheKey];_t!==void 0&&($[T.__cacheKey].usedTimes--,_t.usedTimes===0&&S(M)),T.__cacheKey=X,T.__webglTexture=$[X].texture}return O}function K(T,M,O){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const $=ae(T,M),X=M.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+O);const _t=n.get(X);if(X.version!==_t.__version||$===!0){e.activeTexture(i.TEXTURE0+O);const ot=Gt.getPrimaries(Gt.workingColorSpace),ht=M.colorSpace===ui?null:Gt.getPrimaries(M.colorSpace),jt=M.colorSpace===ui||ot===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let J=v(M.image,!1,a.maxTextureSize);J=le(M,J);const dt=s.convert(M.format,M.colorSpace),Tt=s.convert(M.type);let Rt=y(M.internalFormat,dt,Tt,M.colorSpace,M.isVideoTexture);Ft(j,M);let ft;const Vt=M.mipmaps,It=M.isVideoTexture!==!0,se=_t.__version===void 0||$===!0,L=X.dataReady,at=P(M,J);if(M.isDepthTexture)Rt=_(M.format===ya,M.type),se&&(It?e.texStorage2D(i.TEXTURE_2D,1,Rt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Rt,J.width,J.height,0,dt,Tt,null));else if(M.isDataTexture)if(Vt.length>0){It&&se&&e.texStorage2D(i.TEXTURE_2D,at,Rt,Vt[0].width,Vt[0].height);for(let G=0,q=Vt.length;G<q;G++)ft=Vt[G],It?L&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(i.TEXTURE_2D,G,Rt,ft.width,ft.height,0,dt,Tt,ft.data);M.generateMipmaps=!1}else It?(se&&e.texStorage2D(i.TEXTURE_2D,at,Rt,J.width,J.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,dt,Tt,J.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,J.width,J.height,0,dt,Tt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){It&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Rt,Vt[0].width,Vt[0].height,J.depth);for(let G=0,q=Vt.length;G<q;G++)if(ft=Vt[G],M.format!==Oe)if(dt!==null)if(It){if(L)if(M.layerUpdates.size>0){const ut=Zc(ft.width,ft.height,M.format,M.type);for(const lt of M.layerUpdates){const kt=ft.data.subarray(lt*ut/ft.data.BYTES_PER_ELEMENT,(lt+1)*ut/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,lt,ft.width,ft.height,1,dt,kt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,ft.width,ft.height,J.depth,dt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Rt,ft.width,ft.height,J.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,ft.width,ft.height,J.depth,dt,Tt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Rt,ft.width,ft.height,J.depth,0,dt,Tt,ft.data)}else{It&&se&&e.texStorage2D(i.TEXTURE_2D,at,Rt,Vt[0].width,Vt[0].height);for(let G=0,q=Vt.length;G<q;G++)ft=Vt[G],M.format!==Oe?dt!==null?It?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?L&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(i.TEXTURE_2D,G,Rt,ft.width,ft.height,0,dt,Tt,ft.data)}else if(M.isDataArrayTexture)if(It){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Rt,J.width,J.height,J.depth),L)if(M.layerUpdates.size>0){const G=Zc(J.width,J.height,M.format,M.type);for(const q of M.layerUpdates){const ut=J.data.subarray(q*G/J.data.BYTES_PER_ELEMENT,(q+1)*G/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,J.width,J.height,1,dt,Tt,ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Tt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,J.width,J.height,J.depth,0,dt,Tt,J.data);else if(M.isData3DTexture)It?(se&&e.texStorage3D(i.TEXTURE_3D,at,Rt,J.width,J.height,J.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Tt,J.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,J.width,J.height,J.depth,0,dt,Tt,J.data);else if(M.isFramebufferTexture){if(se)if(It)e.texStorage2D(i.TEXTURE_2D,at,Rt,J.width,J.height);else{let G=J.width,q=J.height;for(let ut=0;ut<at;ut++)e.texImage2D(i.TEXTURE_2D,ut,Rt,G,q,0,dt,Tt,null),G>>=1,q>>=1}}else if(Vt.length>0){if(It&&se){const G=bt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,at,Rt,G.width,G.height)}for(let G=0,q=Vt.length;G<q;G++)ft=Vt[G],It?L&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,dt,Tt,ft):e.texImage2D(i.TEXTURE_2D,G,Rt,dt,Tt,ft);M.generateMipmaps=!1}else if(It){if(se){const G=bt(J);e.texStorage2D(i.TEXTURE_2D,at,Rt,G.width,G.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Tt,J)}else e.texImage2D(i.TEXTURE_2D,0,Rt,dt,Tt,J);m(M)&&f(j),_t.__version=X.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function et(T,M,O){if(M.image.length!==6)return;const j=ae(T,M),$=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const X=n.get($);if($.version!==X.__version||j===!0){e.activeTexture(i.TEXTURE0+O);const _t=Gt.getPrimaries(Gt.workingColorSpace),ot=M.colorSpace===ui?null:Gt.getPrimaries(M.colorSpace),ht=M.colorSpace===ui||_t===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const jt=M.isCompressedTexture||M.image[0].isCompressedTexture,J=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let q=0;q<6;q++)!jt&&!J?dt[q]=v(M.image[q],!0,a.maxCubemapSize):dt[q]=J?M.image[q].image:M.image[q],dt[q]=le(M,dt[q]);const Tt=dt[0],Rt=s.convert(M.format,M.colorSpace),ft=s.convert(M.type),Vt=y(M.internalFormat,Rt,ft,M.colorSpace),It=M.isVideoTexture!==!0,se=X.__version===void 0||j===!0,L=$.dataReady;let at=P(M,Tt);Ft(i.TEXTURE_CUBE_MAP,M);let G;if(jt){It&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Vt,Tt.width,Tt.height);for(let q=0;q<6;q++){G=dt[q].mipmaps;for(let ut=0;ut<G.length;ut++){const lt=G[ut];M.format!==Oe?Rt!==null?It?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,Vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,0,0,lt.width,lt.height,Rt,ft,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut,Vt,lt.width,lt.height,0,Rt,ft,lt.data)}}}else{if(G=M.mipmaps,It&&se){G.length>0&&at++;const q=bt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Vt,q.width,q.height)}for(let q=0;q<6;q++)if(J){It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,dt[q].width,dt[q].height,Rt,ft,dt[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Vt,dt[q].width,dt[q].height,0,Rt,ft,dt[q].data);for(let ut=0;ut<G.length;ut++){const kt=G[ut].image[q].image;It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,0,0,kt.width,kt.height,Rt,ft,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,Vt,kt.width,kt.height,0,Rt,ft,kt.data)}}else{It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Rt,ft,dt[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Vt,Rt,ft,dt[q]);for(let ut=0;ut<G.length;ut++){const lt=G[ut];It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,0,0,Rt,ft,lt.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut+1,Vt,Rt,ft,lt.image[q])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),X.__version=$.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function vt(T,M,O,j,$,X){const _t=s.convert(O.format,O.colorSpace),ot=s.convert(O.type),ht=y(O.internalFormat,_t,ot,O.colorSpace),jt=n.get(M),J=n.get(O);if(J.__renderTarget=M,!jt.__hasExternalTextures){const dt=Math.max(1,M.width>>X),Tt=Math.max(1,M.height>>X);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,X,ht,dt,Tt,M.depth,0,_t,ot,null):e.texImage2D($,X,ht,dt,Tt,0,_t,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,J.__webglTexture,0,zt(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,J.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(T,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){const j=M.depthTexture,$=j&&j.isDepthTexture?j.type:null,X=_(M.stencilBuffer,$),_t=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=zt(M);Ht(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,T)}else{const j=M.textures;for(let $=0;$<j.length;$++){const X=j[$],_t=s.convert(X.format,X.colorSpace),ot=s.convert(X.type),ht=y(X.internalFormat,_t,ot,X.colorSpace),jt=zt(M);O&&Ht(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,ht,M.width,M.height):Ht(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const $=j.__webglTexture,X=zt(M);if(M.depthTexture.format===ha)Ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(M.depthTexture.format===ya)Ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Pt(T){const M=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=j}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,T)}else if(O){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),rt(M.__webglDepthbuffer[j],T,!1);else{const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),rt(M.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(T,M,O){const j=n.get(T);M!==void 0&&vt(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Pt(T)}function fe(T){const M=T.texture,O=n.get(T),j=n.get(M);T.addEventListener("dispose",A);const $=T.textures,X=T.isWebGLCubeRenderTarget===!0,_t=$.length>1;if(_t||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,r.memory.textures++),X){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let ht=0;ht<M.mipmaps.length;ht++)O.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else O.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)O.__webglFramebuffer[ot]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(_t)for(let ot=0,ht=$.length;ot<ht;ot++){const jt=n.get($[ot]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(T.samples>0&&Ht(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ot=0;ot<$.length;ot++){const ht=$[ot];O.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ot]);const jt=s.convert(ht.format,ht.colorSpace),J=s.convert(ht.type),dt=y(ht.internalFormat,jt,J,ht.colorSpace,T.isXRRenderTarget===!0),Tt=zt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,O.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)vt(O.__webglFramebuffer[ot][ht],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else vt(O.__webglFramebuffer[ot],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ot=0,ht=$.length;ot<ht;ot++){const jt=$[ot],J=n.get(jt);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),Ft(i.TEXTURE_2D,jt),vt(O.__webglFramebuffer,T,jt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),m(jt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),Ft(ot,M),M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)vt(O.__webglFramebuffer[ht],T,M,i.COLOR_ATTACHMENT0,ot,ht);else vt(O.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ot,0);m(M)&&f(ot),e.unbindTexture()}T.depthBuffer&&Pt(T)}function Kt(T){const M=T.textures;for(let O=0,j=M.length;O<j;O++){const $=M[O];if(m($)){const X=b(T),_t=n.get($).__webglTexture;e.bindTexture(X,_t),f(X),e.unbindTexture()}}}const me=[],U=[];function en(T){if(T.samples>0){if(Ht(T)===!1){const M=T.textures,O=T.width,j=T.height;let $=i.COLOR_BUFFER_BIT;const X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(T),ot=M.length>1;if(ot)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[ht]);const jt=n.get(M[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,$,i.NEAREST),l===!0&&(me.length=0,U.length=0,me.push(i.COLOR_ATTACHMENT0+ht),T.depthBuffer&&T.resolveDepthBuffer===!1&&(me.push(X),U.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,_t.__webglColorRenderbuffer[ht]);const jt=n.get(M[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function zt(T){return Math.min(a.maxSamples,T.samples)}function Ht(T){const M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(T){const M=r.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function le(T,M){const O=T.colorSpace,j=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Ta&&O!==ui&&(Gt.getTransfer(O)===te?(j!==Oe||$!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Ot,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ht}function Wg(i,t){function e(n,a=ui){let s;const r=Gt.getTransfer(a);if(n===yn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.BYTE;if(n===Bu)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===Oe)return i.RGBA;if(n===Gu)return i.LUMINANCE;if(n===Wu)return i.LUMINANCE_ALPHA;if(n===ha)return i.DEPTH_COMPONENT;if(n===ya)return i.DEPTH_STENCIL;if(n===Mr)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Ks||n===js||n===qs||n===Ys)if(r===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ks)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ks)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===Ko||n===jo||n===qo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===$o||n===Zo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yo||n===$o)return r===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zo)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===al||n===sl||n===rl||n===ol||n===ll||n===cl||n===ul||n===hl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Jo)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return r===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===dl||n===fl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===$s)return r===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===pl||n===ml||n===gl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===$s)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ma?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Xg extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jn extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kg={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`;class Yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const a=new ke,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ie({vertexShader:jg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $g extends Aa{constructor(t,e){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const v=new Yg,m=e.getContextAttributes();let f=null,b=null;const y=[],_=[],P=new St;let E=null;const A=new rn;A.viewport=new Xt;const C=new rn;C.viewport=new Xt;const S=[A,C],x=new Xg;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=y[K];return et===void 0&&(et=new co,y[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=y[K];return et===void 0&&(et=new co,y[K]=et),et.getGripSpace()},this.getHand=function(K){let et=y[K];return et===void 0&&(et=new co,y[K]=et),et.getHandSpace()};function F(K){const et=_.indexOf(K.inputSource);if(et===-1)return;const vt=y[et];vt!==void 0&&(vt.update(K.inputSource,K.frame,c||r),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",Y);for(let K=0;K<y.length;K++){const et=_[K];et!==null&&(_[K]=null,y[K].disconnect(et))}R=null,N=null,v.reset(),t.setRenderTarget(f),p=null,u=null,d=null,a=null,b=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(f=t.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",H),a.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),a.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,e,et),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new xn(p.framebufferWidth,p.framebufferHeight,{format:Oe,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,vt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?ya:ha,vt=m.stencil?Ma:Fi);const At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};d=new XRWebGLBinding(a,e),u=d.createProjectionLayer(At),a.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new xn(u.textureWidth,u.textureHeight,{format:Oe,type:yn,depthTexture:new rh(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),ae.setContext(a),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(K){for(let et=0;et<K.removed.length;et++){const vt=K.removed[et],rt=_.indexOf(vt);rt>=0&&(_[rt]=null,y[rt].disconnect(vt))}for(let et=0;et<K.added.length;et++){const vt=K.added[et];let rt=_.indexOf(vt);if(rt===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=_.length){_.push(vt),rt=Pt;break}else if(_[Pt]===null){_[Pt]=vt,rt=Pt;break}if(rt===-1)break}const At=y[rt];At&&At.connect(vt)}}const W=new k,Z=new k;function V(K,et,vt){W.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(vt.matrixWorld);const rt=W.distanceTo(Z),At=et.projectionMatrix.elements,Pt=vt.projectionMatrix.elements,Ot=At[14]/(At[10]-1),fe=At[14]/(At[10]+1),Kt=(At[9]+1)/At[5],me=(At[9]-1)/At[5],U=(At[8]-1)/At[0],en=(Pt[8]+1)/Pt[0],zt=Ot*U,Ht=Ot*en,wt=rt/(-U+en),le=wt*-U;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(le),K.translateZ(wt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const bt=Ot+wt,T=fe+wt,M=zt-le,O=Ht+(rt-le),j=Kt*fe/T*bt,$=me*fe/T*bt;K.projectionMatrix.makePerspective(M,O,j,$,bt,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function it(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let et=K.near,vt=K.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),x.near=C.near=A.near=et,x.far=C.far=A.far=vt,(R!==x.near||N!==x.far)&&(a.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,N=x.far),A.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,x.layers.mask=A.layers.mask|C.layers.mask;const rt=K.parent,At=x.cameras;it(x,rt);for(let Pt=0;Pt<At.length;Pt++)it(At[Pt],rt);At.length===2?V(x,A,C):x.projectionMatrix.copy(A.projectionMatrix),st(K,x,rt)};function st(K,et,vt){vt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_l*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let yt=null;function Ft(K,et){if(h=et.getViewerPose(c||r),g=et,h!==null){const vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let rt=!1;vt.length!==x.cameras.length&&(x.cameras.length=0,rt=!0);for(let Pt=0;Pt<vt.length;Pt++){const Ot=vt[Pt];let fe=null;if(p!==null)fe=p.getViewport(Ot);else{const me=d.getViewSubImage(u,Ot);fe=me.viewport,Pt===0&&(t.setRenderTargetTextures(b,me.colorTexture,u.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(b))}let Kt=S[Pt];Kt===void 0&&(Kt=new rn,Kt.layers.enable(Pt),Kt.viewport=new Xt,S[Pt]=Kt),Kt.matrix.fromArray(Ot.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Ot.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(fe.x,fe.y,fe.width,fe.height),Pt===0&&(x.matrix.copy(Kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),rt===!0&&x.cameras.push(Kt)}const At=a.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=d.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,a.renderState)}}for(let vt=0;vt<y.length;vt++){const rt=_[vt],At=y[vt];rt!==null&&At!==void 0&&At.update(rt,et,c||r)}yt&&yt(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const ae=new sh;ae.setAnimationLoop(Ft),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}}const Ei=new Pn,Zg=new ee;function Jg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,nh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,b,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Be&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Be&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=t.get(f),y=b.envMap,_=b.envMapRotation;y&&(m.envMap.value=y,Ei.copy(_),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Ei)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Qg(i,t,e,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=a[b.id];_===void 0&&(g(b),_=h(b),a[b.id]=_,b.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(b,P);const E=t.render.frame;s[b.id]!==E&&(u(b),s[b.id]=E)}function h(b){const y=d();b.__bindingPointIndex=y;const _=i.createBuffer(),P=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function d(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const y=a[b.id],_=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=_.length;E<A;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,x=C.length;S<x;S++){const R=C[S];if(p(R,E,S,P)===!0){const N=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let Y=0;Y<F.length;Y++){const W=F[Y],Z=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+H,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,_,P){const E=b.value,A=y+"_"+_;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{const C=P[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(b){const y=b.uniforms;let _=0;const P=16;for(let A=0,C=y.length;A<C;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,R=S.length;x<R;x++){const N=S[x],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Y=F.length;H<Y;H++){const W=F[H],Z=v(W),V=_%P,it=V%Z.boundary,st=V+it;_+=it,st!==0&&P-st<Z.storage&&(_+=P-st),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Z.storage}}}const E=_%P;return E>0&&(_+=P-E),b.__size=_,b.__cache={},this}function v(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(a[y.id]),delete a[y.id],delete s[y.id]}function f(){for(const b in a)i.deleteBuffer(a[b]);r=[],a={},s={}}return{bind:l,update:c,dispose:f}}class tv{constructor(t={}){const{canvas:e=Od(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=pi,this.toneMappingExposure=1;const _=this;let P=!1,E=0,A=0,C=null,S=-1,x=null;const R=new Xt,N=new Xt;let F=null;const H=new Et(0);let Y=0,W=e.width,Z=e.height,V=1,it=null,st=null;const yt=new Xt(0,0,W,Z),Ft=new Xt(0,0,W,Z);let ae=!1;const K=new Sr;let et=!1,vt=!1;const rt=new ee,At=new ee,Pt=new k,Ot=new Xt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function me(){return C===null?V:1}let U=n;function en(w,D){return e.getContext(w,D)}try{const w={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){const D="webgl2";if(U=en(D,w),U===null)throw en(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let zt,Ht,wt,le,bt,T,M,O,j,$,X,_t,ot,ht,jt,J,dt,Tt,Rt,ft,Vt,It,se,L;function at(){zt=new s0(U),zt.init(),It=new Wg(U,zt),Ht=new Qm(U,zt,t,It),wt=new Hg(U,zt),Ht.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),le=new l0(U),bt=new Tg,T=new Gg(U,zt,wt,bt,Ht,It,le),M=new e0(_),O=new a0(_),j=new mf(U),se=new Zm(U,j),$=new r0(U,j,le,se),X=new u0(U,$,j,le),Rt=new c0(U,Ht,T),J=new t0(bt),_t=new Eg(_,M,O,zt,Ht,se,J),ot=new Jg(_,bt),ht=new Rg,jt=new Ig(zt),Tt=new $m(_,M,O,wt,X,p,l),dt=new Bg(_,X,Ht),L=new Qg(U,le,Ht,wt),ft=new Jm(U,zt,le),Vt=new o0(U,zt,le),le.programs=_t.programs,_.capabilities=Ht,_.extensions=zt,_.properties=bt,_.renderLists=ht,_.shadowMap=dt,_.state=wt,_.info=le}at();const G=new $g(_,U);this.xr=G,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(W,Z,!1))},this.getSize=function(w){return w.set(W,Z)},this.setSize=function(w,D,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Z=D,e.width=Math.floor(w*V),e.height=Math.floor(D*V),B===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(W*V,Z*V).floor()},this.setDrawingBufferSize=function(w,D,B){W=w,Z=D,V=B,e.width=Math.floor(w*B),e.height=Math.floor(D*B),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,D,B,z){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,D,B,z),wt.viewport(R.copy(yt).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Ft)},this.setScissor=function(w,D,B,z){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,D,B,z),wt.scissor(N.copy(Ft).multiplyScalar(V).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){wt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(w=!0,D=!0,B=!0){let z=0;if(w){let I=!1;if(C!==null){const Q=C.texture.format;I=Q===Ul||Q===Il||Q===Dl}if(I){const Q=C.texture.type,ct=Q===yn||Q===Fi||Q===es||Q===Ma||Q===kl||Q===Ll,pt=Tt.getClearColor(),mt=Tt.getClearAlpha(),Ct=pt.r,Lt=pt.g,gt=pt.b;ct?(g[0]=Ct,g[1]=Lt,g[2]=gt,g[3]=mt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ct,v[1]=Lt,v[2]=gt,v[3]=mt,U.clearBufferiv(U.COLOR,0,v))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT),B&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ht.dispose(),jt.dispose(),bt.dispose(),M.dispose(),O.dispose(),X.dispose(),se.dispose(),L.dispose(),_t.dispose(),G.dispose(),G.removeEventListener("sessionstart",ql),G.removeEventListener("sessionend",Yl),xi.stop()};function q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=le.autoReset,D=dt.enabled,B=dt.autoUpdate,z=dt.needsUpdate,I=dt.type;at(),le.autoReset=w,dt.enabled=D,dt.autoUpdate=B,dt.needsUpdate=z,dt.type=I}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){const D=w.target;D.removeEventListener("dispose",kt),pe(D)}function pe(w){De(w),bt.remove(w)}function De(w){const D=bt.get(w).programs;D!==void 0&&(D.forEach(function(B){_t.releaseProgram(B)}),w.isShaderMaterial&&_t.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,B,z,I,Q){D===null&&(D=fe);const ct=I.isMesh&&I.matrixWorld.determinant()<0,pt=Qh(w,D,B,z,I);wt.setMaterial(z,ct);let mt=B.index,Ct=1;if(z.wireframe===!0){if(mt=$.getWireframeAttribute(B),mt===void 0)return;Ct=2}const Lt=B.drawRange,gt=B.attributes.position;let qt=Lt.start*Ct,re=(Lt.start+Lt.count)*Ct;Q!==null&&(qt=Math.max(qt,Q.start*Ct),re=Math.min(re,(Q.start+Q.count)*Ct)),mt!==null?(qt=Math.max(qt,0),re=Math.min(re,mt.count)):gt!=null&&(qt=Math.max(qt,0),re=Math.min(re,gt.count));const ce=re-qt;if(ce<0||ce===1/0)return;se.setup(I,z,pt,B,mt);let Ge,Yt=ft;if(mt!==null&&(Ge=j.get(mt),Yt=Vt,Yt.setIndex(Ge)),I.isMesh)z.wireframe===!0?(wt.setLineWidth(z.wireframeLinewidth*me()),Yt.setMode(U.LINES)):Yt.setMode(U.TRIANGLES);else if(I.isLine){let xt=z.linewidth;xt===void 0&&(xt=1),wt.setLineWidth(xt*me()),I.isLineSegments?Yt.setMode(U.LINES):I.isLineLoop?Yt.setMode(U.LINE_LOOP):Yt.setMode(U.LINE_STRIP)}else I.isPoints?Yt.setMode(U.POINTS):I.isSprite&&Yt.setMode(U.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Yt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const xt=I._multiDrawStarts,Dn=I._multiDrawCounts,$t=I._multiDrawCount,dn=mt?j.get(mt).bytesPerElement:1,Bi=bt.get(z).currentProgram.getUniforms();for(let qe=0;qe<$t;qe++)Bi.setValue(U,"_gl_DrawID",qe),Yt.render(xt[qe]/dn,Dn[qe])}else if(I.isInstancedMesh)Yt.renderInstances(qt,ce,I.count);else if(B.isInstancedBufferGeometry){const xt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Dn=Math.min(B.instanceCount,xt);Yt.renderInstances(qt,ce,Dn)}else Yt.render(qt,ce)};function Qt(w,D,B){w.transparent===!0&&w.side===Vn&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,us(w,D,B),w.side=Mn,w.needsUpdate=!0,us(w,D,B),w.side=Vn):us(w,D,B)}this.compile=function(w,D,B=null){B===null&&(B=w),f=jt.get(B),f.init(D),y.push(f),B.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),w!==B&&w.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();const z=new Set;return w.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const Q=I.material;if(Q)if(Array.isArray(Q))for(let ct=0;ct<Q.length;ct++){const pt=Q[ct];Qt(pt,B,I),z.add(pt)}else Qt(Q,B,I),z.add(Q)}),y.pop(),f=null,z},this.compileAsync=function(w,D,B=null){const z=this.compile(w,D,B);return new Promise(I=>{function Q(){if(z.forEach(function(ct){bt.get(ct).currentProgram.isReady()&&z.delete(ct)}),z.size===0){I(w);return}setTimeout(Q,10)}zt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let hn=null;function Ln(w){hn&&hn(w)}function ql(){xi.stop()}function Yl(){xi.start()}const xi=new sh;xi.setAnimationLoop(Ln),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(w){hn=w,G.setAnimationLoop(w),w===null?xi.stop():xi.start()},G.addEventListener("sessionstart",ql),G.addEventListener("sessionend",Yl),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,D,C),f=jt.get(w,y.length),f.init(D),y.push(f),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),K.setFromProjectionMatrix(At),vt=this.localClippingEnabled,et=J.init(this.clippingPlanes,vt),m=ht.get(w,b.length),m.init(),b.push(m),G.enabled===!0&&G.isPresenting===!0){const Q=_.xr.getDepthSensingMesh();Q!==null&&Dr(Q,D,-1/0,_.sortObjects)}Dr(w,D,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,st),Kt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Kt&&Tt.addToRenderList(m,w),this.info.render.frame++,et===!0&&J.beginShadows();const B=f.state.shadowsArray;dt.render(B,w,D),et===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,I=m.transmissive;if(f.setupLights(),D.isArrayCamera){const Q=D.cameras;if(I.length>0)for(let ct=0,pt=Q.length;ct<pt;ct++){const mt=Q[ct];Zl(z,I,w,mt)}Kt&&Tt.render(w);for(let ct=0,pt=Q.length;ct<pt;ct++){const mt=Q[ct];$l(m,w,mt,mt.viewport)}}else I.length>0&&Zl(z,I,w,D),Kt&&Tt.render(w),$l(m,w,D);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(_,w,D),se.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(f=y[y.length-1],et===!0&&J.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Dr(w,D,B,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){z&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const ct=X.update(w),pt=w.material;pt.visible&&m.push(w,ct,pt,B,Ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const ct=X.update(w),pt=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ot.copy(ct.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(pt)){const mt=ct.groups;for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++){const gt=mt[Ct],qt=pt[gt.materialIndex];qt&&qt.visible&&m.push(w,ct,qt,B,Ot.z,gt)}}else pt.visible&&m.push(w,ct,pt,B,Ot.z,null)}}const Q=w.children;for(let ct=0,pt=Q.length;ct<pt;ct++)Dr(Q[ct],D,B,z)}function $l(w,D,B,z){const I=w.opaque,Q=w.transmissive,ct=w.transparent;f.setupLightsView(B),et===!0&&J.setGlobalState(_.clippingPlanes,B),z&&wt.viewport(R.copy(z)),I.length>0&&cs(I,D,B),Q.length>0&&cs(Q,D,B),ct.length>0&&cs(ct,D,B),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Zl(w,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new xn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?_n:yn,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));const Q=f.state.transmissionRenderTarget[z.id],ct=z.viewport||R;Q.setSize(ct.z,ct.w);const pt=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(H),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&Tt.render(B);const mt=_.toneMapping;_.toneMapping=pi;const Ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),et===!0&&J.setGlobalState(_.clippingPlanes,z),cs(w,B,z),T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let gt=0,qt=D.length;gt<qt;gt++){const re=D[gt],ce=re.object,Ge=re.geometry,Yt=re.material,xt=re.group;if(Yt.side===Vn&&ce.layers.test(z.layers)){const Dn=Yt.side;Yt.side=Be,Yt.needsUpdate=!0,Jl(ce,B,z,Ge,Yt,xt),Yt.side=Dn,Yt.needsUpdate=!0,Lt=!0}}Lt===!0&&(T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q))}_.setRenderTarget(pt),_.setClearColor(H,Y),Ct!==void 0&&(z.viewport=Ct),_.toneMapping=mt}function cs(w,D,B){const z=D.isScene===!0?D.overrideMaterial:null;for(let I=0,Q=w.length;I<Q;I++){const ct=w[I],pt=ct.object,mt=ct.geometry,Ct=z===null?ct.material:z,Lt=ct.group;pt.layers.test(B.layers)&&Jl(pt,D,B,mt,Ct,Lt)}}function Jl(w,D,B,z,I,Q){w.onBeforeRender(_,D,B,z,I,Q),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),I.onBeforeRender(_,D,B,z,w,Q),I.transparent===!0&&I.side===Vn&&I.forceSinglePass===!1?(I.side=Be,I.needsUpdate=!0,_.renderBufferDirect(B,D,z,I,w,Q),I.side=Mn,I.needsUpdate=!0,_.renderBufferDirect(B,D,z,I,w,Q),I.side=Vn):_.renderBufferDirect(B,D,z,I,w,Q),w.onAfterRender(_,D,B,z,I,Q)}function us(w,D,B){D.isScene!==!0&&(D=fe);const z=bt.get(w),I=f.state.lights,Q=f.state.shadowsArray,ct=I.state.version,pt=_t.getParameters(w,I.state,Q,D,B),mt=_t.getProgramCacheKey(pt);let Ct=z.programs;z.environment=w.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",kt),Ct=new Map,z.programs=Ct);let Lt=Ct.get(mt);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===ct)return tc(w,pt),Lt}else pt.uniforms=_t.getUniforms(w),w.onBeforeCompile(pt,_),Lt=_t.acquireProgram(pt,mt),Ct.set(mt,Lt),z.uniforms=pt.uniforms;const gt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(gt.clippingPlanes=J.uniform),tc(w,pt),z.needsLights=ed(w),z.lightsStateVersion=ct,z.needsLights&&(gt.ambientLightColor.value=I.state.ambient,gt.lightProbe.value=I.state.probe,gt.directionalLights.value=I.state.directional,gt.directionalLightShadows.value=I.state.directionalShadow,gt.spotLights.value=I.state.spot,gt.spotLightShadows.value=I.state.spotShadow,gt.rectAreaLights.value=I.state.rectArea,gt.ltc_1.value=I.state.rectAreaLTC1,gt.ltc_2.value=I.state.rectAreaLTC2,gt.pointLights.value=I.state.point,gt.pointLightShadows.value=I.state.pointShadow,gt.hemisphereLights.value=I.state.hemi,gt.directionalShadowMap.value=I.state.directionalShadowMap,gt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,gt.spotShadowMap.value=I.state.spotShadowMap,gt.spotLightMatrix.value=I.state.spotLightMatrix,gt.spotLightMap.value=I.state.spotLightMap,gt.pointShadowMap.value=I.state.pointShadowMap,gt.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Lt,z.uniformsList=null,Lt}function Ql(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=Zs.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function tc(w,D){const B=bt.get(w);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Qh(w,D,B,z,I){D.isScene!==!0&&(D=fe),T.resetTextureUnits();const Q=D.fog,ct=z.isMeshStandardMaterial?D.environment:null,pt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ta,mt=(z.isMeshStandardMaterial?O:M).get(z.envMap||ct),Ct=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Lt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),gt=!!B.morphAttributes.position,qt=!!B.morphAttributes.normal,re=!!B.morphAttributes.color;let ce=pi;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ce=_.toneMapping);const Ge=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Yt=Ge!==void 0?Ge.length:0,xt=bt.get(z),Dn=f.state.lights;if(et===!0&&(vt===!0||w!==x)){const nn=w===x&&z.id===S;J.setState(z,w,nn)}let $t=!1;z.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Dn.state.version||xt.outputColorSpace!==pt||I.isBatchedMesh&&xt.batching===!1||!I.isBatchedMesh&&xt.batching===!0||I.isBatchedMesh&&xt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&xt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&xt.instancing===!1||!I.isInstancedMesh&&xt.instancing===!0||I.isSkinnedMesh&&xt.skinning===!1||!I.isSkinnedMesh&&xt.skinning===!0||I.isInstancedMesh&&xt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&xt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&xt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&xt.instancingMorph===!1&&I.morphTexture!==null||xt.envMap!==mt||z.fog===!0&&xt.fog!==Q||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==J.numPlanes||xt.numIntersection!==J.numIntersection)||xt.vertexAlphas!==Ct||xt.vertexTangents!==Lt||xt.morphTargets!==gt||xt.morphNormals!==qt||xt.morphColors!==re||xt.toneMapping!==ce||xt.morphTargetsCount!==Yt)&&($t=!0):($t=!0,xt.__version=z.version);let dn=xt.currentProgram;$t===!0&&(dn=us(z,D,I));let Bi=!1,qe=!1,Ia=!1;const ue=dn.getUniforms(),bn=xt.uniforms;if(wt.useProgram(dn.program)&&(Bi=!0,qe=!0,Ia=!0),z.id!==S&&(S=z.id,qe=!0),Bi||x!==w){wt.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),zd(rt),Hd(rt),ue.setValue(U,"projectionMatrix",rt)):ue.setValue(U,"projectionMatrix",w.projectionMatrix),ue.setValue(U,"viewMatrix",w.matrixWorldInverse);const Qn=ue.map.cameraPosition;Qn!==void 0&&Qn.setValue(U,Pt.setFromMatrixPosition(w.matrixWorld)),Ht.logarithmicDepthBuffer&&ue.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ue.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,qe=!0,Ia=!0)}if(I.isSkinnedMesh){ue.setOptional(U,I,"bindMatrix"),ue.setOptional(U,I,"bindMatrixInverse");const nn=I.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ue.setValue(U,"boneTexture",nn.boneTexture,T))}I.isBatchedMesh&&(ue.setOptional(U,I,"batchingTexture"),ue.setValue(U,"batchingTexture",I._matricesTexture,T),ue.setOptional(U,I,"batchingIdTexture"),ue.setValue(U,"batchingIdTexture",I._indirectTexture,T),ue.setOptional(U,I,"batchingColorTexture"),I._colorsTexture!==null&&ue.setValue(U,"batchingColorTexture",I._colorsTexture,T));const Ua=B.morphAttributes;if((Ua.position!==void 0||Ua.normal!==void 0||Ua.color!==void 0)&&Rt.update(I,B,dn),(qe||xt.receiveShadow!==I.receiveShadow)&&(xt.receiveShadow=I.receiveShadow,ue.setValue(U,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(bn.envMap.value=mt,bn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(bn.envMapIntensity.value=D.environmentIntensity),qe&&(ue.setValue(U,"toneMappingExposure",_.toneMappingExposure),xt.needsLights&&td(bn,Ia),Q&&z.fog===!0&&ot.refreshFogUniforms(bn,Q),ot.refreshMaterialUniforms(bn,z,V,Z,f.state.transmissionRenderTarget[w.id]),Zs.upload(U,Ql(xt),bn,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Zs.upload(U,Ql(xt),bn,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ue.setValue(U,"center",I.center),ue.setValue(U,"modelViewMatrix",I.modelViewMatrix),ue.setValue(U,"normalMatrix",I.normalMatrix),ue.setValue(U,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const nn=z.uniformsGroups;for(let Qn=0,ti=nn.length;Qn<ti;Qn++){const ec=nn[Qn];L.update(ec,dn),L.bind(ec,dn)}}return dn}function td(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function ed(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,D,B){bt.get(w.texture).__webglTexture=D,bt.get(w.depthTexture).__webglTexture=B;const z=bt.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){const B=bt.get(w);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,B=0){C=w,E=D,A=B;let z=!0,I=null,Q=!1,ct=!1;if(w){const mt=bt.get(w);if(mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(mt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(mt.__hasExternalTextures)T.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const gt=w.depthTexture;if(mt.__boundDepthTexture!==gt){if(gt!==null&&bt.has(gt)&&(w.width!==gt.image.width||w.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ct=!0);const Lt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?I=Lt[D][B]:I=Lt[D],Q=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?I=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?I=Lt[B]:I=Lt,R.copy(w.viewport),N.copy(w.scissor),F=w.scissorTest}else R.copy(yt).multiplyScalar(V).floor(),N.copy(Ft).multiplyScalar(V).floor(),F=ae;if(wt.bindFramebuffer(U.FRAMEBUFFER,I)&&z&&wt.drawBuffers(w,I),wt.viewport(R),wt.scissor(N),wt.setScissorTest(F),Q){const mt=bt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,B)}else if(ct){const mt=bt.get(w.texture),Ct=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,B||0,Ct)}S=-1},this.readRenderTargetPixels=function(w,D,B,z,I,Q,ct){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct]),pt){wt.bindFramebuffer(U.FRAMEBUFFER,pt);try{const mt=w.texture,Ct=mt.format,Lt=mt.type;if(!Ht.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&B>=0&&B<=w.height-I&&U.readPixels(D,B,z,I,It.convert(Ct),It.convert(Lt),Q)}finally{const mt=C!==null?bt.get(C).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(w,D,B,z,I,Q,ct){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct]),pt){const mt=w.texture,Ct=mt.format,Lt=mt.type;if(!Ht.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-z&&B>=0&&B<=w.height-I){wt.bindFramebuffer(U.FRAMEBUFFER,pt);const gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.bufferData(U.PIXEL_PACK_BUFFER,Q.byteLength,U.STREAM_READ),U.readPixels(D,B,z,I,It.convert(Ct),It.convert(Lt),0);const qt=C!==null?bt.get(C).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,qt);const re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bd(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Q),U.deleteBuffer(gt),U.deleteSync(re),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,B=0){w.isTexture!==!0&&(Ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);const z=Math.pow(2,-B),I=Math.floor(w.image.width*z),Q=Math.floor(w.image.height*z),ct=D!==null?D.x:0,pt=D!==null?D.y:0;T.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,ct,pt,I,Q),wt.unbindTexture()},this.copyTextureToTexture=function(w,D,B=null,z=null,I=0){w.isTexture!==!0&&(Ya("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],D=arguments[2],I=arguments[3]||0,B=null);let Q,ct,pt,mt,Ct,Lt,gt,qt,re;const ce=w.isCompressedTexture?w.mipmaps[I]:w.image;B!==null?(Q=B.max.x-B.min.x,ct=B.max.y-B.min.y,pt=B.isBox3?B.max.z-B.min.z:1,mt=B.min.x,Ct=B.min.y,Lt=B.isBox3?B.min.z:0):(Q=ce.width,ct=ce.height,pt=ce.depth||1,mt=0,Ct=0,Lt=0),z!==null?(gt=z.x,qt=z.y,re=z.z):(gt=0,qt=0,re=0);const Ge=It.convert(D.format),Yt=It.convert(D.type);let xt;D.isData3DTexture?(T.setTexture3D(D,0),xt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),xt=U.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const Dn=U.getParameter(U.UNPACK_ROW_LENGTH),$t=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),Bi=U.getParameter(U.UNPACK_SKIP_ROWS),qe=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ct),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Lt);const Ia=w.isDataArrayTexture||w.isData3DTexture,ue=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const bn=bt.get(w),Ua=bt.get(D),nn=bt.get(bn.__renderTarget),Qn=bt.get(Ua.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,nn.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<pt;ti++)Ia&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,I,Lt+ti),w.isDepthTexture?(ue&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,I,re+ti),U.blitFramebuffer(mt,Ct,Q,ct,gt,qt,Q,ct,U.DEPTH_BUFFER_BIT,U.NEAREST)):ue?U.copyTexSubImage3D(xt,I,gt,qt,re+ti,mt,Ct,Q,ct):U.copyTexSubImage2D(xt,I,gt,qt,re+ti,mt,Ct,Q,ct);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ue?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(xt,I,gt,qt,re,Q,ct,pt,Ge,Yt,ce.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(xt,I,gt,qt,re,Q,ct,pt,Ge,ce.data):U.texSubImage3D(xt,I,gt,qt,re,Q,ct,pt,Ge,Yt,ce):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,I,gt,qt,Q,ct,Ge,Yt,ce.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,I,gt,qt,ce.width,ce.height,Ge,ce.data):U.texSubImage2D(U.TEXTURE_2D,I,gt,qt,Q,ct,Ge,Yt,ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$t),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Bi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe),I===0&&D.generateMipmaps&&U.generateMipmap(xt),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,D,B=null,z=null,I=0){return w.isTexture!==!0&&(Ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,w=arguments[2],D=arguments[3],I=arguments[4]||0),Ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,B,z,I)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,wt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}}class ev extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[n+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new k;class rr{constructor(t,e,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),a=ne(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),a=ne(a,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new Jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Er extends _i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ta;const za=new k,ea=new k,na=new k,ia=new St,Ha=new St,hh=new ee,Ls=new k,Va=new k,Ds=new k,Jc=new St,uo=new St,Qc=new St;class zl extends be{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nv(e,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new rr(n,3,0,!1)),ta.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=ta,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-na.z);const n=this.material.rotation;let a,s;n!==0&&(s=Math.cos(n),a=Math.sin(n));const r=this.center;Is(Ls.set(-.5,-.5,0),na,r,ea,a,s),Is(Va.set(.5,-.5,0),na,r,ea,a,s),Is(Ds.set(.5,.5,0),na,r,ea,a,s),Jc.set(0,0),uo.set(1,0),Qc.set(1,1);let o=t.ray.intersectTriangle(Ls,Va,Ds,!1,za);if(o===null&&(Is(Va.set(-.5,.5,0),na,r,ea,a,s),uo.set(0,1),o=t.ray.intersectTriangle(Ls,Ds,Va,!1,za),o===null))return;const l=t.ray.origin.distanceTo(za);l<t.near||l>t.far||e.push({distance:l,point:za.clone(),uv:on.getInterpolation(za,Ls,Va,Ds,Jc,uo,Qc,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Is(i,t,e,n,a,s){ia.subVectors(i,e).addScalar(.5).multiply(n),a!==void 0?(Ha.x=s*ia.x-a*ia.y,Ha.y=a*ia.x+s*ia.y):Ha.copy(ia),i.copy(t),i.x+=Ha.x,i.y+=Ha.y,i.applyMatrix4(hh)}class Oi extends ke{constructor(t=null,e=1,n=1,a,s,r,o,l,c=Xe,h=Xe,d,u){super(null,r,o,l,c,h,a,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class iv extends _i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const or=new k,lr=new k,tu=new ee,Ga=new Nl,Us=new os,ho=new k,eu=new k;class av extends be{constructor(t=new ge,e=new iv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let a=1,s=e.count;a<s;a++)or.fromBufferAttribute(e,a-1),lr.fromBufferAttribute(e,a),n[a]=n[a-1],n[a]+=or.distanceTo(lr);t.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(a),Us.radius+=s,t.ray.intersectsSphere(Us)===!1)return;tu.copy(a).invert(),Ga.copy(t.ray).applyMatrix4(tu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),b=h.getX(v+1),y=Ns(this,t,Ga,l,f,b);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Ns(this,t,Ga,l,v,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=Ns(this,t,Ga,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Ns(this,t,Ga,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ns(i,t,e,n,a,s){const r=i.geometry.attributes.position;if(or.fromBufferAttribute(r,a),lr.fromBufferAttribute(r,s),e.distanceSqToSegment(or,lr,ho,eu)>n)return;ho.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ho);if(!(l<t.near||l>t.far))return{distance:l,point:eu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class sv extends _i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nu=new ee,Ml=new Nl,Fs=new os,Os=new k;class Tr extends be{constructor(t=new ge,e=new sv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(a),Fs.radius+=s,t.ray.intersectsSphere(Fs)===!1)return;nu.copy(a).invert(),Ml.copy(t.ray).applyMatrix4(nu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);Os.fromBufferAttribute(d,m),iu(Os,m,l,a,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,v=p;g<v;g++)Os.fromBufferAttribute(d,g),iu(Os,g,l,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function iu(i,t,e,n,a,s,r){const o=Ml.distanceSqToPoint(i);if(o<e){const l=new k;Ml.closestPointToPoint(i,l),l.applyMatrix4(n);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class rv extends ke{constructor(t,e,n,a,s,r,o,l,c){super(t,e,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ar extends ge{constructor(t=1,e=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const h=[],d=[],u=[],p=[];let g=0;const v=[],m=n/2;let f=0;b(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2));function b(){const _=new k,P=new k;let E=0;const A=(e-t)/n;for(let C=0;C<=s;C++){const S=[],x=C/s,R=x*(e-t)+t;for(let N=0;N<=a;N++){const F=N/a,H=F*l+o,Y=Math.sin(H),W=Math.cos(H);P.x=R*Y,P.y=-x*n+m,P.z=R*W,d.push(P.x,P.y,P.z),_.set(Y,A,W).normalize(),u.push(_.x,_.y,_.z),p.push(F,1-x),S.push(g++)}v.push(S)}for(let C=0;C<a;C++)for(let S=0;S<s;S++){const x=v[S][C],R=v[S+1][C],N=v[S+1][C+1],F=v[S][C+1];(t>0||S!==0)&&(h.push(x,R,F),E+=3),(e>0||S!==s-1)&&(h.push(R,N,F),E+=3)}c.addGroup(f,E,0),f+=E}function y(_){const P=g,E=new St,A=new k;let C=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let N=1;N<=a;N++)d.push(0,m*x,0),u.push(0,x,0),p.push(.5,.5),g++;const R=g;for(let N=0;N<=a;N++){const H=N/a*l+o,Y=Math.cos(H),W=Math.sin(H);A.x=S*W,A.y=m*x,A.z=S*Y,d.push(A.x,A.y,A.z),u.push(0,x,0),E.x=Y*.5+.5,E.y=W*.5*x+.5,p.push(E.x,E.y),g++}for(let N=0;N<a;N++){const F=P+N,H=R+N;_===!0?h.push(H,H+1,F):h.push(H+1,H,F),C+=3}c.addGroup(f,C,_===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hl extends ge{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};const s=[],r=[];o(a),c(n),h(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const y=new k,_=new k,P=new k;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],_),p(e[E+2],P),l(y,_,P,b)}function l(b,y,_,P){const E=P+1,A=[];for(let C=0;C<=E;C++){A[C]=[];const S=b.clone().lerp(_,C/E),x=y.clone().lerp(_,C/E),R=E-C;for(let N=0;N<=R;N++)N===0&&C===E?A[C][N]=S:A[C][N]=S.clone().lerp(x,N/R)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){const x=Math.floor(S/2);S%2===0?(u(A[C][x+1]),u(A[C+1][x]),u(A[C][x])):(u(A[C][x+1]),u(A[C+1][x+1]),u(A[C+1][x]))}}function c(b){const y=new k;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(b),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const b=new k;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];const _=m(b)/2/Math.PI+.5,P=f(b)/Math.PI+.5;r.push(_,1-P)}g(),d()}function d(){for(let b=0;b<r.length;b+=6){const y=r[b+0],_=r[b+2],P=r[b+4],E=Math.max(y,_,P),A=Math.min(y,_,P);E>.9&&A<.1&&(y<.2&&(r[b+0]+=1),_<.2&&(r[b+2]+=1),P<.2&&(r[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function p(b,y){const _=b*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const b=new k,y=new k,_=new k,P=new k,E=new St,A=new St,C=new St;for(let S=0,x=0;S<s.length;S+=9,x+=6){b.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),E.set(r[x+0],r[x+1]),A.set(r[x+2],r[x+3]),C.set(r[x+4],r[x+5]),P.copy(b).add(y).add(_).divideScalar(3);const R=m(P);v(E,x+0,b,R),v(A,x+2,y,R),v(C,x+4,_,R)}}function v(b,y,_,P){P<0&&b.x===1&&(r[y]=b.x-1),_.x===0&&_.z===0&&(r[y]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.vertices,t.indices,t.radius,t.details)}}class is extends Hl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new is(t.radius,t.detail)}}class Vl extends ge{constructor(t=1,e=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new k,u=new k,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const b=[],y=f/n;let _=0;f===0&&r===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const E=P/e;d.x=-t*Math.cos(a+E*s)*Math.sin(r+y*o),d.y=t*Math.cos(r+y*o),d.z=t*Math.sin(a+E*s)*Math.sin(r+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(E+_,1-y),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const y=h[f][b+1],_=h[f][b],P=h[f+1][b],E=h[f+1][b+1];(f!==0||r>0)&&p.push(y,_,E),(f!==n-1||l<Math.PI)&&p.push(_,P,E)}this.setIndex(p),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ov extends ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class lv extends _i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dh extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const fo=new ee,au=new k,su=new k;class cv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class uv extends cv{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hv extends dh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new uv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dv extends dh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class fv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ru(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ru();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ru(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);const fh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pv=new Ol(-1,1,1,-1,0,1);class mv extends ge{constructor(){super(),this.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new we([0,2,0,0,2,0],2))}}const gv=new mv;class Gl{constructor(t){this._mesh=new Se(gv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vv extends Pa{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ns.clone(t.uniforms),this.material=new ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Gl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ou extends Pa{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class _v extends Pa{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class xv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new St);this._width=n.width,this._height=n.height,e=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vv(fh),this.copyPass.material.blending=qn,this.clock=new fv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ou!==void 0&&(r instanceof ou?n=!0:r instanceof _v&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(n,a),this.renderTarget2.setSize(n,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mv extends Pa{constructor(t,e,n=null,a=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Et}render(t,e,n){const a=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}const yv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ba extends Pa{constructor(t,e,n,a){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=a,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new Et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(s,r,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new xn(s,r,{type:_n});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new xn(s,r,{type:_n});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}const o=yv;this.highPassUniforms=ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ie({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new St(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=fh;this.copyUniforms=ns.clone(h.uniforms),this.blendMaterial=new ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Et,this.oldClearAlpha=1,this.basic=new Fl,this.fsQuad=new Gl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(n,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,a),this.renderTargetsVertical[s].setSize(n,a),this.separableBlurMaterials[s].uniforms.invSize.value=new St(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2)}render(t,e,n,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ba.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ba.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ba.BlurDirectionX=new St(1,0);ba.BlurDirectionY=new St(0,1);const Sv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bv extends Pa{constructor(){super();const t=Sv;this.uniforms=ns.clone(t.uniforms),this.material=new ov({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Gl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ku?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Iu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Bt=6371,ln=Math.PI/180;function je(i,t,e=Bt,n=new k){const a=i*ln,s=t*ln,r=Math.cos(a);return n.set(e*r*Math.cos(s),e*Math.sin(a),-e*r*Math.sin(s))}function En(i){const t=i.length()||1;return{lat:Math.asin(Math.max(-1,Math.min(1,i.y/t)))/ln,lon:Math.atan2(-i.z,i.x)/ln}}function wv(i,t){const e=je(i,t,1),n=t*ln,a=new k(-Math.sin(n),0,-Math.cos(n)),s=new k().crossVectors(e,a).normalize();return{up:e,east:a,north:s}}const cr=85.0511287798;function po(i,t){return i/2**t*360-180}function lu(i,t){const e=Math.PI-2*Math.PI*i/2**t;return Math.atan(Math.sinh(e))/ln}function la(i,t,e){const n=2**e,a=Math.max(-cr,Math.min(cr,i))*ln;return{x:(t+180)/360*n,y:(1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2*n}}function Ev(i,t){const e=i.length(),n=t.length(),a=i.x/e-t.x/n,s=i.y/e-t.y/n,r=i.z/e-t.z/n,o=Math.sqrt(a*a+s*s+r*r);return 2*Math.asin(Math.min(1,o/2))*Bt}function Tv(i,t,e=Bt){const n=i.dot(t),a=i.lengthSq()-e*e,s=n*n-a;if(s<0)return null;const r=Math.sqrt(s),o=-n-r;if(o>0)return o;const l=-n+r;return l>0?l:null}function ph(i,t=new k){const e=Date.UTC(i.getUTCFullYear(),0,0),n=(i.getTime()-e)/864e5,a=-23.44*Math.cos(2*Math.PI/365*(n+10)),r=-15*(i.getUTCHours()+i.getUTCMinutes()/60+i.getUTCSeconds()/3600-12);return je(a,r,1,t)}const ka=24,fa=8,hi=128,Js=4,mh=`
uniform highp sampler2D uImpacts;
uniform int uIdx[${ka}];
uniform int uCount;
const float RE = 6371.0;

vec4 impactTexel(int i, int k) {
  int row = i / ${hi};
  int col = i - row * ${hi};
  return texelFetch(uImpacts, ivec2(col * ${Js} + k, row), 0);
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
`,gh=`
#include <common>
#include <logdepthbuf_pars_vertex>
${mh}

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
  for (int j = 0; j < ${ka}; j++) {
    if (j >= uCount) break;
    int id = uIdx[j];
    vec4 t0 = impactTexel(id, 0);
    float craterR = t0.w;
    if (craterR <= 0.0) continue;
    float impWater = impactTexel(id, 2).y;
    if (impWater > 0.5 && craterR < 8.0) continue;
    float d = 2.0 * asin(min(length(normal - t0.xyz) * 0.5, 1.0)) * RE;
    float x = d / craterR;
    if (x < 3.0) h += craterHeight(x, craterR);
  }

  vec4 wp = modelMatrix * vec4(position + normal * h, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,vh=`
precision highp float;
precision highp int;
#include <common>
#include <logdepthbuf_pars_fragment>

${mh}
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
uniform vec4 uTgt[${fa}];   // lock-on targets: xyz = dir, w = flight progress (<0 off)
uniform float uTgtR[${fa}]; // footprint radius (km)
uniform float uPxScale;              // framebuffer pixels per radian of view (focal length in px)
uniform float uSeaLevel;             // m relative to today's sea
uniform sampler2D uSeaFill;          // sea colour near every point (equirectangular), see seaFill.ts
uniform float uHasSeaFill;
uniform vec3 uSeaAvg;                // the world's average sea colour (linear)
uniform sampler2D uSick;             // plague overlay: R = sick share, G = dead share (equirectangular)
uniform float uHasSick;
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
      // colours matched to the satellite imagery's own sea by depth, so new and old oceans blend:
      // shelf teal (≈ North Sea), slope blue-teal, open-ocean blue (≈ mid-Atlantic)
      vec3 shelfC = vec3(0.027, 0.150, 0.200), slopeC = vec3(0.010, 0.085, 0.125), oceanC = vec3(0.002, 0.040, 0.072);
      vec3 wcol = mix(shelfC, slopeC, smoothstep(30.0, 180.0, depth));
      wcol = mix(wcol, oceanC, smoothstep(180.0, 1500.0, depth));
      vec3 fill = oceanC * 1.4;
      if (uHasSeaFill > 0.5) {
        // the colour of the real sea next to this spot, so drowned land continues it seamlessly;
        // deeper new water darkens a little, as the imagery's own sea does off the shelf
        vec2 euv = vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, asin(clamp(n.y, -1.0, 1.0)) / 3.1415927 + 0.5);
        fill = texture2D(uSeaFill, euv).rgb;
        wcol = fill * mix(1.0, 0.72, smoothstep(150.0, 2500.0, depth));
      }
      // gentle large-scale variation, like the imagery's (otherwise new seas read as flat paint)
      float wv = fbm(lp0 * 0.004 + 3.7, pix0 * 0.004);
      wcol *= 0.93 + 0.14 * wv;
      // the drowned hills show through as relief, like the bathymetry shading in the imagery's oceans
      wcol *= mix(1.0, clamp(shade, 0.75, 1.3), 0.55 * smoothstep(5.0, 40.0, depth));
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
      float veil = 1.0 - exp(-added / 700.0);
      // deep water's colour: the local sea, drifting to the world's average sea once it's kilometres deep
      vec3 deepC = mix(fill * 0.8, uSeaAvg * 0.8, smoothstep(800.0, 6000.0, added));
      deepC *= 0.93 + 0.14 * wv;
      // the floor's relief shows faintly through moderate depths only
      deepC *= mix(1.0, clamp(shade, 0.8, 1.2), 0.4 * exp(-added / 2500.0));
      col = mix(col, deepC, veil);
      water = max(max(seaE, below), heur);
      lightsKill = max(lightsKill, flooded);
    } else {
      // draining sea: the ocean floor appears — shelf sand, slope mud, pale ooze, red clay, dark trenches
      float exposed = seaE * (1.0 - below);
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
      water = max(seaE * below, heur * (1.0 - seaE));
    }
  }
  float land = 1.0 - water;

  float sunDot = dot(n, uSunDir);
  float day = smoothstep(-0.12, 0.18, sunDot);
  if (uDayAlways > 0.5) day = 1.0;
  float sat = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
  float urban = (1.0 - smoothstep(0.03, 0.12, sat)) * smoothstep(0.02, 0.1, luma(base));

  for (int j = 0; j < ${ka}; j++) {
    if (j >= uCount) break;
    int id = uIdx[j];
    vec4 t0 = impactTexel(id, 0);
    vec4 t1 = impactTexel(id, 1);
    vec4 t3 = impactTexel(id, 3);
    vec3 c = t0.xyz;
    float craterR = t0.w;
    float blastR = t1.x, thermalR = t1.y, lightR = t1.z, tImp = t1.w;
    float tReal = t3.x, tsuK = t3.y, tsuCap = t3.z, tsuReach = t3.w;

    vec3 dv = n - c;
    float d = 2.0 * asin(min(length(dv) * 0.5, 1.0)) * RE;
    float age = uTime - tImp;
    if (age < 0.0) continue;
    if (d > max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, impWater = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (impWater > 1.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = max(length(fwidth(dv * RE)), 1e-5); // km per pixel

    // ---- heat lance: a boiling, steaming disc of sea (water flag 2) ----
    if (impWater > 1.5) {
      float R = thermalR;
      float life = 1.0 - smoothstep(fireLife * 0.5, fireLife, age);
      if (life <= 0.0) continue;
      // already buried in steam from other lances: more boiling under it can't be seen, skip the noise
      if (steamCover > 0.93) {
        emit += vec3(1.0, 0.55, 0.2) * (1.0 - smoothstep(0.0, R * 0.06 + pix * 4.0, d)) * life * 1.6; // white-hot spot under the lance
        lightsKill = max(lightsKill, land * life * (1.0 - smoothstep(0.85, 1.1, d / R)));
        continue;
      }
      float front = min(1.0, max(age, 0.0) / max(30.0, R * 0.4));     // boiling front sweeps outward
      float churn = fbm(lp / R * 6.0 + vec3(0.0, uFxTime * 0.02, 0.0), pix / R * 6.0);
      float fine = fbm(lp / R * 45.0 + vec3(uFxTime * 0.05, 0.0, 0.0), pix / R * 45.0);
      float inside = 1.0 - smoothstep(0.85, 1.0, d / max(R * front, 1e-3) + (churn - 0.5) * 0.3);
      float steam = inside * life * (0.55 + 0.45 * churn);
      col = mix(col, vec3(0.80, 0.82, 0.85) * (0.7 + 0.4 * fine), steam * water);
      // steam layers composite like alpha: after two or three lances the sea is hidden
      steamCover = 1.0 - (1.0 - steamCover) * (1.0 - clamp(steam * water + land * inside * life, 0.0, 1.0));
      // rolling boil glints and the white-hot spot under the lance
      emit += vec3(1.0, 0.75, 0.5) * smoothstep(0.72, 0.9, fine) * inside * water * life * 0.35 * (1.0 - smoothstep(0.0, 1.0, d / R));
      emit += vec3(1.0, 0.55, 0.2) * (1.0 - smoothstep(0.0, R * 0.06 + pix * 4.0, d)) * life * 1.6;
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
      float charAmt = e * land * (0.45 + 0.4 * smoothstep(0.4, 0.7, charN)) * smoothstep(0.0, 6.0, age);
      col = mix(col, col * vec3(0.22, 0.19, 0.17) + vec3(0.012, 0.010, 0.008), charAmt);
      lightsKill = max(lightsKill, e);

      // fires: large burning regions + fine flame detail (visible at city zoom)
      float fT = age / fireLife;
      float env = smoothstep(0.0, 0.02, fT) * (1.0 - smoothstep(0.35, 1.0, fT));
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
        emit += vec3(0.6, 0.12, 0.02) * e * land * smoothstep(0.3, 1.0, fT) * (1.0 - smoothstep(1.0, 2.5, fT)) * smoothstep(0.6, 0.8, detail) * 0.8;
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
        // bowl + rim shading (fake relief lit by the sun)
        float slope;
        if (xr < 1.0) slope = -2.2 * xr * smoothstep(0.25, 0.4, xr) ; // inner wall faces inward, flat-ish floor
        else slope = 2.5 * exp(-(xr - 1.0) * 6.0);                   // outer rim faces outward
        if (craterR > 2.0 && xr < 0.15) slope = 1.5 * (0.15 - xr) / 0.15; // central peak
        vec3 nn = normalize(c + rdir * slope * 0.35);
        float sunC = max(dot(c, uSunDir), 0.05);
        float relief = clamp(max(dot(nn, uSunDir), 0.0) / sunC, 0.2, 2.2);
        if (uDayAlways > 0.5) relief = clamp(1.0 + slope * 0.25 * dot(rdir, normalize(vec3(-0.5, 0.7, 0.5))), 0.3, 1.8);
        float inside = 1.0 - smoothstep(0.97, 1.05, xr);
        float floorN = fbm(lp / craterR * 20.0, pix / craterR * 20.0);
        vec3 rock = vec3(0.07, 0.062, 0.055) * (0.6 + 0.8 * floorN);
        col = mix(col, rock, inside * vis);
        float rimZone = inside + (1.0 - smoothstep(1.0, 1.5, xr)) * (1.0 - inside);
        col *= mix(1.0, relief, rimZone * vis);

        // molten floor, cooling with age
        float moltenLife = fireLife * 1.5;
        float hot = (1.0 - smoothstep(0.0, moltenLife, age)) * (1.0 - smoothstep(0.3, 0.95, xr));
        float cracks = smoothstep(0.45, 0.75, fbm(lp / craterR * 12.0 + vec3(0, 0, uFxTime * 0.05), pix / craterR * 12.0));
        emit += vec3(1.0, 0.28, 0.04) * hot * (0.4 + 2.2 * cracks) * vis;
        // permanently glowing cracks for really big craters (magma)
        emit += vec3(0.5, 0.08, 0.01) * smoothstep(20.0, 120.0, craterR) * (1.0 - smoothstep(0.0, 0.6, xr)) * cracks * 0.6;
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

    // ---- tsunami: crest travelling at ~200 m/s, floods land below the runup height ----
    if (tsuK > 0.0 && d < tsuReach) {
      const float SPEED = 0.2; // km/s (deep-ocean shallow-water wave speed)
      float waveR = age * SPEED;
      float A = min(tsuK / max(d, 0.5), tsuCap);     // amplitude (m), ~1/r decay
      float runup = 2.2 * A;
      float wn = fbm(lp * 0.8, pix * 0.8);
      // crest over open water
      float crestW = max(pix * 2.0, 0.4 + waveR * 0.006);
      float crest = exp(-pow((d - waveR) / crestW, 2.0)) * clamp(A / 4.0, 0.0, 0.9);
      col = mix(col, vec3(0.82, 0.88, 0.94), crest * water * (0.6 + 0.4 * wn));
      // flooding of low land once the wave has arrived
      float elevS = elev - uSeaLevel; // height above the current sea
      if (uHasElev > 0.5 && d < waveR && elevS > -3.0) {
        float since = (waveR - d) / SPEED;                       // game seconds since arrival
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
      float ringW = max(pix * 2.5, ringR * 0.035 + 0.01);
      float ring = exp(-pow((d - ringR) / ringW, 2.0)) * (1.0 - smoothstep(0.5, 4.5, realAge));
      emit += vec3(1.0, 0.92, 0.8) * ring * 1.4;
      float flashR = max(thermalR, 0.2);
      emit += vec3(1.0, 0.85, 0.6) * exp(-realAge * 2.5) * (1.0 - smoothstep(0.0, flashR, d)) * 2.5;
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
  for (int i = 0; i < ${fa}; i++) {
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

  // ---- lighting: day / night ----
  vec3 lit = col * mix(0.035, 1.0, day) + vec3(0.0, 0.002, 0.006) * (1.0 - day);

  // ---- city lights (NASA Black Marble); destroyed areas go dark ----
  if (uHasNight > 0.5 && day < 0.999) {
    vec3 nl = texture2D(nightMap, vNightUv).rgb;
    float li = pow(smoothstep(0.04, 0.9, luma(nl)), 1.6);
    float flicker = lightsKill > 0.05 && lightsKill < 0.95 ? step(0.5, vnoise(vec3(vNightUv * 900.0, uRealTime * 6.0))) : 1.0;
    emit += vec3(1.0, 0.6, 0.26) * li * 0.85 * (1.0 - day) * (1.0 - lightsKill) * flicker * (1.0 - water * 0.8);
  }

  // atmospheric haze toward the limb when seen from space
  vec3 viewDir = normalize(cameraPosition - vWorld);
  float mu = clamp(dot(n, viewDir), 0.0, 1.0);
  float hazeAmt = pow(1.0 - mu, 3.0) * 0.75 * smoothstep(200.0, 2500.0, uCamAlt);
  float hazeDay = smoothstep(-0.3, 0.3, sunDot);
  if (uDayAlways > 0.5) hazeDay = 1.0;
  lit = mix(lit, vec3(0.3, 0.5, 0.95) * hazeDay, hazeAmt);

  gl_FragColor = vec4(lit + emit, 1.0);
  #include <colorspace_fragment>
}
`,Av=(i,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${i}/${t}/${e}.png`,Rv=15,xe=256;let mo=null,Bs=null;function Cv(){if(!Bs)if(typeof OffscreenCanvas<"u")mo=new OffscreenCanvas(xe,xe),Bs=mo.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});else{const i=document.createElement("canvas");i.width=i.height=xe,mo=i,Bs=i.getContext("2d",{willReadFrequently:!0})}return Bs}async function _h(i,t,e){const n=await fetch(Av(i,t,e),{mode:"cors"});if(!n.ok)throw new Error(String(n.status));const a=await createImageBitmap(await n.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=Cv();s.clearRect(0,0,xe,xe),s.drawImage(a,0,0,xe,xe),a.close();const r=s.getImageData(0,0,xe,xe).data,o=new Float32Array(xe*xe);for(let l=0,c=0;l<o.length;l++,c+=4)o[l]=r[c]*256+r[c+1]+r[c+2]/256-32768;return o}function Pv(i){const t=new Uint16Array(i.length);for(let n=0;n<i.length;n++)t[n]=sf.toHalfFloat(i[n]);const e=new Oi(t,xe,xe,Mr,_n);return e.minFilter=Le,e.magFilter=Le,e.generateMipmaps=!1,e.needsUpdate=!0,e}function kv(i,t=64){const e=new Float32Array(t*t),n=xe/t;for(let a=0;a<t;a++)for(let s=0;s<t;s++)e[a*t+s]=i[Math.floor(a*n+n/2)*xe+Math.floor(s*n+n/2)];return e}const Ci=new Map;let xh=_h,Mh=Rv;function Lv(i,t){xh=i,Mh=t,Ci.clear()}function yh(i,t,e){const n=Math.min(e,Mh),a=la(i,t,n),s=Math.floor(a.x),r=Math.floor(a.y),o=`${n}/${s}/${r}`;let l=Ci.get(o);return l||(l=xh(n,s,r),Ci.set(o,l),l.catch(()=>Ci.delete(o)),Ci.size>48&&Ci.delete(Ci.keys().next().value)),l.then(c=>({data:c,z:n,x:s,y:r}))}function Sh(i,t,e){const n=la(t,e,i.z),a=Math.min(xe-1,Math.max(0,Math.floor((n.x-i.x)*xe))),s=Math.min(xe-1,Math.max(0,Math.floor((n.y-i.y)*xe)));return i.data[s*xe+a]}const cu=6,aa=64,Dv=18,Wa=2,uu=10,hu=450,We=32;class du{constructor(t,e,n,a,s){this.z=t,this.x=e,this.y=n,this.parent=a;const{geometry:r,center:o,radius:l}=Nv(t,e,n);this.center=o,this.radius=l,this.sphere=r.boundingSphere.clone().translate(o),this.sphere.radius+=9,this.material=new ie({vertexShader:gh,fragmentShader:vh,uniforms:{...s,map:{value:null},uUvXform:{value:new Xt(0,0,1,1)},uIdx:{value:this.uIdx},uCount:{value:0},...bh()}}),this.mesh=new Se(r,this.material),this.mesh.position.copy(o),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1,this.mesh.updateMatrix(),this.mesh.visible=!1}children=null;mesh;material;center;radius;sphere;texture=null;bitmap=null;thumb=null;state=0;missing=!1;lastUsed=0;impactVersion=-1;aux={elev:{state:0,tex:null,small:null},night:{state:0,tex:null}};uIdx=new Array(ka).fill(0);get key(){return`${this.z}/${this.x}/${this.y}`}dispose(){this.unloadTexture(),this.mesh.geometry.dispose(),this.material.dispose(),this.mesh.removeFromParent()}unloadAux(){for(const t of["elev","night"]){const e=this.aux[t];e.tex?.dispose(),e.tex=null,e.small=null,e.state===2&&(e.state=0)}}unloadTexture(){this.unloadAux(),this.texture?.dispose(),this.bitmap?.close(),this.texture=null,this.bitmap=null,this.thumb=null,this.state===2&&(this.state=0)}}const Iv=(()=>{const i=new Oi(new Uint16Array([0]),1,1,Mr,_n);return i.needsUpdate=!0,i})(),Uv=(()=>{const i=new Oi(new Uint8Array([0,0,0,255]),1,1,Oe);return i.needsUpdate=!0,i})();function bh(){return{elevMap:{value:Iv},uElevXform:{value:new Xt(0,0,1,1)},uHasElev:{value:0},nightMap:{value:Uv},uNightXform:{value:new Xt(0,0,1,1)},uHasNight:{value:0}}}function Nv(i,t,e){const n=i<=2?40:i<=5?24:i<=8?16:24,a=lu(e+.5,i),s=po(t+.5,i),r=je(a,s),o=n+1,l=o*o+4*o,c=new Float32Array(l*3),h=new Float32Array(l*3),d=new Float32Array(l*2),u=new k;let p=0;const g=2*Math.PI*Bt/2**i,v=Math.min(Math.max(g*.05,.8),60),m=(E,A,C,S,x,R)=>{je(A,C,R,u);const N=u.x/R,F=u.y/R,H=u.z/R;c[E*3]=u.x-r.x,c[E*3+1]=u.y-r.y,c[E*3+2]=u.z-r.z,h[E*3]=N,h[E*3+1]=F,h[E*3+2]=H,d[E*2]=S,d[E*2+1]=x,R===Bt&&(p=Math.max(p,u.distanceTo(r)))},f=[];for(let E=0;E<o;E++)f.push(lu(e+E/n,i));for(let E=0;E<o;E++)for(let A=0;A<o;A++)m(E*o+A,f[E],po(t+A/n,i),A/n,E/n,Bt);const b=[[],[],[],[]];let y=o*o;for(let E=0;E<o;E++){const A=[[0,E,0],[n,E,1],[E,0,2],[E,n,3]];for(const[C,S,x]of A)m(y,f[C],po(t+S/n,i),S/n,C/n,Bt-v),b[x].push([C*o+S,y]),y++}const _=[];for(let E=0;E<n;E++)for(let A=0;A<n;A++){const C=E*o+A,S=C+1,x=C+o,R=x+1;_.push(C,x,S,S,x,R)}for(const E of b)for(let A=0;A<E.length-1;A++){const[C,S]=E[A],[x,R]=E[A+1];_.push(C,S,x,x,S,R,C,x,S,x,R,S)}const P=new ge;return P.setAttribute("position",new Jt(c,3)),P.setAttribute("normal",new Jt(h,3)),P.setAttribute("uv",new Jt(d,2)),P.setIndex(_),P.computeBoundingSphere(),{geometry:P,center:r,radius:p}}function fu(i,t,e){const s=i?1:-1,r=je(s*90,0),o=[],l=[],c=[],h=[],d=new k;for(let v=0;v<=6;v++){const m=s*(cr+(90-cr)*v/6);for(let f=0;f<=96;f++){const b=-180+360*f/96;je(m,b,Bt,d),o.push(d.x-r.x,d.y-r.y,d.z-r.z),l.push(d.x/Bt,d.y/Bt,d.z/Bt),c.push(.5,.5)}}for(let v=0;v<6;v++)for(let m=0;m<96;m++){const f=v*97+m,b=f+1,y=f+96+1,_=y+1;h.push(f,y,b,b,y,_,f,b,y,b,_,y)}const u=new ge;u.setAttribute("position",new Jt(new Float32Array(o),3)),u.setAttribute("normal",new Jt(new Float32Array(l),3)),u.setAttribute("uv",new Jt(new Float32Array(c),2)),u.setIndex(h);const p=new ie({vertexShader:gh,fragmentShader:vh,uniforms:{...t,map:{value:e},uUvXform:{value:new Xt(0,0,1,1)},uIdx:{value:new Array(ka).fill(0)},uCount:{value:0},...bh()}}),g=new Se(u,p);return g.position.copy(r),g}function go(i,t,e){const n=new Oi(new Uint8Array([i,t,e,255]),1,1,Oe);return n.colorSpace=Ce,n.magFilter=Le,n.needsUpdate=!0,n}class Fv{constructor(t,e,n,a){if(this.shared=e,this.impacts=n,this.src=a,this.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.root=new du(0,0,0,null,e),this.group.add(this.root.mesh),this.group.add(fu(!0,e,go(225,232,240))),this.group.add(fu(!1,e,go(236,240,246))),typeof OffscreenCanvas<"u")this.thumbCanvas=new OffscreenCanvas(We,We),this.thumbCtx=this.thumbCanvas.getContext("2d",{willReadFrequently:!0});else{const s=document.createElement("canvas");s.width=s.height=We,this.thumbCanvas=s,this.thumbCtx=s.getContext("2d",{willReadFrequently:!0})}}group=new jn;root;frame=0;drawn=[];prevDrawn=[];wanted=[];wantedAux=new Map;active=0;activeAux=0;loaded=new Set;frustum=new Sr;projView=new ee;camPos=new k;pixelScale=1;placeholder=go(12,22,48);thumbCanvas;thumbCtx;anisotropy;splitPx=380;stats={drawn:0,loaded:0,active:0,maxZ:0};update(t,e){this.frame++,t.getWorldPosition(this.camPos),this.projView.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView),this.pixelScale=e/(2*Math.tan(t.fov*Math.PI/360)),this.prevDrawn=this.drawn,this.drawn=[],this.wanted.length=0,this.visit(this.root);for(const a of this.prevDrawn)a.mesh.visible=!1;this.wantedAux.clear();for(const a of this.drawn)a.mesh.visible=!0,this.bindTexture(a),this.bindAux(a,"elev",this.src.elev.maxZ),this.bindAux(a,"night",this.src.night.maxZ),this.bindImpacts(a);this.processQueue(),this.processAux(),this.frame%30===0&&this.evict(),this.frame%120===0&&this.prune(this.root);let n=0;for(const a of this.drawn)n=Math.max(n,a.z);this.stats={drawn:this.drawn.length,loaded:this.loaded.size,active:this.active,maxZ:n}}visible(t){const e=this.camPos,n=e.length();return t.center.dot(e)+t.sphere.radius*n<Bt*Bt*.999&&t.z>0?!1:this.frustum.intersectsSphere(t.sphere)}wantsSplit(t){if(t.z<Wa)return!0;if(t.z>=Dv||t.missing)return!1;const e=Math.max(this.camPos.distanceTo(t.center)-t.radius,.01);return 2*t.radius/e*this.pixelScale>this.splitPx}visit(t){if(this.visible(t)){if(t.lastUsed=this.frame,this.wantsSplit(t)){if(!t.children){t.children=[];for(let e=0;e<2;e++)for(let n=0;n<2;n++){const a=new du(t.z+1,t.x*2+n,t.y*2+e,t,this.shared);t.children.push(a),this.group.add(a.mesh)}}t.z>=Wa&&t.z<=this.src.imagery.maxZ&&t.state===0&&this.request(t,t.z<=5?t.z-10:t.z*10+5);for(const e of t.children)this.visit(e);return}if(this.drawn.push(t),t.state===0&&t.z<=this.src.imagery.maxZ){const e=this.camPos.distanceTo(t.center);this.request(t,t.z+e/(t.radius*50))}}}request(t,e){this.wanted.push({tile:t,pri:e})}processQueue(){if(!(this.active>=uu||this.wanted.length===0)){this.wanted.sort((t,e)=>t.pri-e.pri);for(const{tile:t}of this.wanted){if(this.active>=uu)break;t.state===0&&this.load(t)}}}async load(t){t.state=1,this.active++;try{const e=await this.src.imagery.load(t.z,t.x,t.y);if(t.state!==1){e.close();return}this.thumbCtx.clearRect(0,0,We,We),this.thumbCtx.drawImage(e,0,0,We,We);const n=this.thumbCtx.getImageData(0,0,We,We).data;if(Ov(n)){e.close(),t.state=3,t.missing=!0;return}const a=new ke(e);a.colorSpace=Ce,a.flipY=!1,a.minFilter=Xn,a.magFilter=Le,a.anisotropy=this.anisotropy,a.generateMipmaps=!0,a.needsUpdate=!0,t.bitmap=e,t.texture=a,t.thumb=n,t.state=2,this.loaded.add(t)}catch{t.state=3,t.z>12&&(t.missing=!0)}finally{this.active--}}bindTexture(t){const e=t.material.uniforms;let n=t;for(;n&&!n.texture;)n=n.parent;if(!n){e.map.value=this.placeholder,e.uUvXform.value.set(0,0,1,1);return}if(e.map.value!==n.texture){const a=t.z-n.z,s=1/2**a;e.uUvXform.value.set((t.x-n.x*2**a)*s,(t.y-n.y*2**a)*s,s,s),e.map.value=n.texture}n.lastUsed=this.frame}bindAux(t,e,n){let a=t;for(;a.z>n&&a.parent;)a=a.parent;let s=a;for(;s.z>Math.min(7,n)&&s.parent;)s=s.parent;for(const[d,u]of[[s,-20],[a,0]]){if(d.z<Wa||d.aux[e].state!==0)continue;const p=`${e}:${d.key}`;if(!this.wantedAux.has(p)){const g=u+d.z+this.camPos.distanceTo(d.center)/(d.radius*50)+(e==="night"?.5:0);this.wantedAux.set(p,{tile:d,layer:e,pri:g})}}const r=t.material.uniforms;let o=a;for(;o&&!o.aux[e].tex;)o=o.parent;const l=e==="elev"?"elevMap":"nightMap",c=e==="elev"?"uElevXform":"uNightXform",h=e==="elev"?"uHasElev":"uHasNight";if(!o){r[h].value=0;return}if(o.lastUsed=this.frame,r[l].value!==o.aux[e].tex){const d=t.z-o.z,u=1/2**d;r[c].value.set((t.x-o.x*2**d)*u,(t.y-o.y*2**d)*u,u,u),r[l].value=o.aux[e].tex}r[h].value=1}processAux(){if(this.activeAux>=cu||this.wantedAux.size===0)return;const t=[...this.wantedAux.values()].sort((e,n)=>e.pri-n.pri);for(const e of t){if(this.activeAux>=cu)break;e.tile.aux[e.layer].state===0&&this.loadAux(e.tile,e.layer)}}async loadAux(t,e){const n=t.aux[e];n.state=1,this.activeAux++;try{if(e==="elev"){const a=await this.src.elev.load(t.z,t.x,t.y);if(n.state!==1)return;n.tex=Pv(a),n.small=kv(a,aa)}else{const a=await this.src.night.load(t.z,t.x,t.y);if(n.state!==1){a.close();return}const s=new ke(a);s.colorSpace=Ce,s.flipY=!1,s.minFilter=Xn,s.magFilter=Le,s.generateMipmaps=!0,s.needsUpdate=!0,n.tex=s}n.state=2,this.loaded.add(t)}catch{n.state=3}finally{this.activeAux--}}sampleElevation(t,e){let n=null;const a=c=>{if(c.aux.elev.small&&(n=c),!c.children)return;const h=la(t,e,c.z+1),d=c.children[(Math.floor(h.y)-c.y*2)*2+(Math.floor(h.x)-c.x*2)];d&&a(d)};if(a(this.root),!n)return null;const s=n,r=la(t,e,s.z),o=Math.min(aa-1,Math.max(0,Math.floor((r.x-s.x)*aa))),l=Math.min(aa-1,Math.max(0,Math.floor((r.y-s.y)*aa)));return s.aux.elev.small[l*aa+o]}bindImpacts(t){if(t.impactVersion===this.impacts.version)return;t.impactVersion=this.impacts.version;const e=[],n=this.impacts.queryIndices(t.center,t.radius,ka,e);for(let a=0;a<n;a++)t.uIdx[a]=e[a];t.material.uniforms.uCount.value=n}invalidateImpacts(){}evict(){if(this.loaded.size<=hu)return;const t=[...this.loaded].filter(n=>n.lastUsed<this.frame-2&&n.z>Wa);t.sort((n,a)=>n.lastUsed-a.lastUsed);let e=this.loaded.size-Math.floor(hu*.85);for(const n of t){if(e--<=0)break;n.unloadTexture(),this.loaded.delete(n)}}prune(t){if(!t.children)return;if(t.children.every(n=>n.lastUsed<this.frame-300&&!this.subtreeHasRecent(n))&&t.z>=Wa){for(const n of t.children)this.disposeSubtree(n);t.children=null;return}for(const n of t.children)this.prune(n)}subtreeHasRecent(t){return t.lastUsed>=this.frame-300?!0:t.children?t.children.some(e=>this.subtreeHasRecent(e)):!1}disposeSubtree(t){if(t.children)for(const e of t.children)this.disposeSubtree(e);t.state===1&&(t.state=3);for(const e of["elev","night"])t.aux[e].state===1&&(t.aux[e].state=3);this.loaded.delete(t),t.dispose()}sampleColor(t,e){let n=null;const a=h=>{if(h.thumb&&(n=h),!h.children)return;const d=la(t,e,h.z+1),u=Math.floor(d.x)-h.x*2,p=Math.floor(d.y)-h.y*2,g=h.children[p*2+u];g&&a(g)};if(a(this.root),!n)return null;const s=n,r=la(t,e,s.z),o=Math.min(We-1,Math.max(0,Math.floor((r.x-s.x)*We))),c=(Math.min(We-1,Math.max(0,Math.floor((r.y-s.y)*We)))*We+o)*4;return[s.thumb[c],s.thumb[c+1],s.thumb[c+2]]}}function Ov(i){let t=0,e=0,n=0,a=0;const s=i.length/4;for(let d=0;d<i.length;d+=4){t+=i[d],e+=i[d+1],n+=i[d+2];const u=(i[d]+i[d+1]+i[d+2])/3;a+=u*u}const r=t/s,o=e/s,l=n/s,c=(r+o+l)/3;return Math.sqrt(Math.max(0,a/s-c*c))<10&&Math.abs(r-o)<6&&Math.abs(o-l)<6&&c>170&&c<236}const Bn=1024,oi=512,yl=3,vo=1<<yl,gn=256;async function Bv(i){const t=vo*gn,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d",{willReadFrequently:!0}),a=new Float32Array(t*t).fill(1),s=[];for(let p=0;p<vo;p++)for(let g=0;g<vo;g++)s.push(i.imagery.load(yl,g,p).then(v=>{n.drawImage(v,g*gn,p*gn,gn,gn)}).catch(()=>{})),s.push(i.elev.load(yl,g,p).then(v=>{const m=Math.round(Math.sqrt(v.length));for(let f=0;f<gn;f++)for(let b=0;b<gn;b++)a[(p*gn+f)*t+g*gn+b]=v[Math.floor(f*m/gn)*m+Math.floor(b*m/gn)]}).catch(()=>{}));await Promise.all(s);const r=n.getImageData(0,0,t,t).data,o=[],l=new Float32Array(Bn*oi*3),c=new Float32Array(Bn*oi);for(let p=0;p<oi;p++){const g=-90+(p+.5)*180/oi,v=Math.max(-85,Math.min(85,g))*(Math.PI/180),m=(1-Math.log(Math.tan(v)+1/Math.cos(v))/Math.PI)/2*t,f=Math.min(t-1,Math.max(0,Math.floor(m)));for(let b=0;b<Bn;b++){const y=Math.min(t-1,Math.floor((b+.5)/Bn*t)),_=f*t+y,P=r[_*4],E=r[_*4+1],A=r[_*4+2],C=A>=P+10&&E>=P&&.3*P+.59*E+.11*A<120;if(a[_]<-30&&C&&Math.abs(g)<80){const S=p*Bn+b;l[S*3]=r[_*4],l[S*3+1]=r[_*4+1],l[S*3+2]=r[_*4+2],c[S]=1}}}for(o.push({w:Bn,h:oi,c:l,a:c});o[o.length-1].w>1;){const p=o[o.length-1],g=Math.max(1,p.w>>1),v=Math.max(1,p.h>>1),m=new Float32Array(g*v*3),f=new Float32Array(g*v);for(let b=0;b<v;b++)for(let y=0;y<g;y++){let _=0,P=0,E=0,A=0;for(let S=0;S<2;S++)for(let x=0;x<2;x++){const R=Math.min(p.h-1,b*2+S),N=Math.min(p.w-1,y*2+x),F=R*p.w+N,H=p.a[F];_+=H,P+=p.c[F*3]*H,E+=p.c[F*3+1]*H,A+=p.c[F*3+2]*H}const C=b*g+y;_>0&&(m[C*3]=P/_,m[C*3+1]=E/_,m[C*3+2]=A/_),f[C]=Math.min(1,_)}o.push({w:g,h:v,c:m,a:f})}for(let p=o.length-2;p>=0;p--){const g=o[p],v=o[p+1];for(let m=0;m<g.h;m++)for(let f=0;f<g.w;f++){const b=m*g.w+f,y=g.a[b];if(y>=1)continue;const _=Math.max(0,Math.min(v.w-1,(f+.5)/2-.5)),P=Math.max(0,Math.min(v.h-1,(m+.5)/2-.5)),E=Math.floor(_),A=Math.floor(P),C=Math.min(v.w-1,E+1),S=Math.min(v.h-1,A+1),x=_-E,R=P-A;for(let N=0;N<3;N++){const F=(v.c[(A*v.w+E)*3+N]*(1-x)+v.c[(A*v.w+C)*3+N]*x)*(1-R)+(v.c[(S*v.w+E)*3+N]*(1-x)+v.c[(S*v.w+C)*3+N]*x)*R;g.c[b*3+N]=g.c[b*3+N]*y+F*(1-y)}g.a[b]=1}}const h=new Uint8Array(Bn*oi*4);for(let p=0;p<Bn*oi;p++)h[p*4]=l[p*3],h[p*4+1]=l[p*3+1],h[p*4+2]=l[p*3+2],h[p*4+3]=255;const d=new Oi(h,Bn,oi,Oe,yn);d.colorSpace=Ce,d.magFilter=d.minFilter=Le,d.wrapS=ts,d.needsUpdate=!0;const u=o[o.length-1].c;return d.userData.avg=[0,1,2].map(p=>Math.pow(u[p]/255,2.2)),d}const zv=(i,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${i}/${e}/${t}`,Hv=(i,t,e)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${i}/${e}/${t}.png`;async function pu(i){const t=await fetch(i,{mode:"cors"});if(!t.ok)throw new Error(String(t.status));return createImageBitmap(await t.blob())}function Vv(){return{imagery:{maxZ:18,load:(i,t,e)=>pu(zv(i,t,e))},elev:{maxZ:15,load:_h},night:{maxZ:8,load:(i,t,e)=>pu(Hv(i,t,e))},attribution:"Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community · Terrain: AWS Terrain Tiles · Night lights: NASA Black Marble · Population: CIESIN GPWv4 (CC BY 2.0)",credit:"© Esri, Maxar, Earthstar Geographics · AWS · NASA · CIESIN",offline:!1}}const Gv=.25,Wv=9e4;class Xv{constructor(t,e){this.camera=t,this.el=e,e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onUp),e.addEventListener("pointerleave",()=>this.onHover(null,null)),e.addEventListener("wheel",this.onWheel,{passive:!1}),e.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("keydown",this.onKey)}lat=20;lon=0;range=22e3;heading=0;pitch=0;onTap=()=>{};terrainAt=()=>0;tElev=0;onHover=()=>{};pointers=new Map;anchor=null;vel={lat:0,lon:0};lastMoveT=0;pinch=null;fly=null;shake=new k;get altitude(){return this.camera.position.length()-Bt}setShake(t){this.shake.copy(t)}flyTo(t,e,n,a=2.5){const s={lat:this.lat,lon:this.lon,range:this.range,heading:this.heading,pitch:this.pitch};let r=e;for(;r-this.lon>180;)r-=360;for(;r-this.lon<-180;)r+=360;this.fly={from:s,to:{lat:t,lon:r,range:n,heading:0,pitch:n<300?.6:0},t:0,dur:a},this.vel.lat=this.vel.lon=0}update(t){if(this.fly){const e=this.fly;e.t+=t/e.dur;const n=Math.min(1,e.t),a=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;this.lat=e.from.lat+(e.to.lat-e.from.lat)*a,this.lon=e.from.lon+(e.to.lon-e.from.lon)*a;const s=Math.max(e.from.range,e.to.range,Math.min(18e3,Kv(e.from,e.to)*Bt*1.2)),r=Math.log(e.from.range)*(1-a)+Math.log(e.to.range)*a,o=Math.sin(Math.PI*a)*Math.max(0,Math.log(s)-Math.max(Math.log(e.from.range),Math.log(e.to.range)));this.range=Math.exp(r+o),this.heading=e.from.heading+(e.to.heading-e.from.heading)*a,this.pitch=e.from.pitch+(e.to.pitch-e.from.pitch)*a,n>=1&&(this.fly=null)}else if(this.pointers.size===0){this.lat+=this.vel.lat*t,this.lon+=this.vel.lon*t;const e=Math.exp(-t*4);this.vel.lat*=e,this.vel.lon*=e}this.clamp(),this.apply()}clamp(){this.lat=Math.max(-89.5,Math.min(89.5,this.lat)),this.lon=((this.lon+180)%360+360)%360-180,this.range=Math.max(Gv,Math.min(Wv,this.range));const t=this.maxPitch();this.pitch=Math.max(0,Math.min(t,this.pitch))}maxPitch(){return 78*(1-Math.min(1,Math.max(0,(Math.log10(this.range)-2.5)/1.3)))*ln}apply(){const{up:t,east:e,north:n}=wv(this.lat,this.lon);this.tElev+=(this.terrainAt(this.lat,this.lon)-this.tElev)*.15;const a=je(this.lat,this.lon,Bt+this.tElev),s=n.clone().multiplyScalar(Math.cos(this.heading)).addScaledVector(e,Math.sin(this.heading)),r=t.clone().multiplyScalar(Math.cos(this.pitch)).addScaledVector(s,-Math.sin(this.pitch)),o=a.clone().addScaledVector(r,this.range),l=En(o),c=Bt+this.terrainAt(l.lat,l.lon)+.05;o.length()<c&&o.setLength(c),o.add(this.shake),this.camera.position.copy(o),this.camera.up.copy(s.multiplyScalar(Math.cos(this.pitch)).addScaledVector(t,Math.sin(this.pitch))),this.camera.lookAt(a);const h=Math.max(.01,o.length()-c+.05);this.camera.near=Math.max(.002,h*.05),this.camera.far=4e6,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}pick(t,e){const n=this.el.getBoundingClientRect(),a=new St((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),s=this.camera.position.clone(),o=new k(a.x,a.y,.5).unproject(this.camera).sub(s).normalize(),l=Tv(s,o,Bt+this.tElev);return l===null?null:s.addScaledVector(o,l)}onDown=t=>{if(this.el.setPointerCapture(t.pointerId),this.fly=null,this.pointers.set(t.pointerId,{id:t.pointerId,x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,t0:performance.now(),button:t.button}),this.vel.lat=this.vel.lon=0,this.pointers.size===1&&t.button===0&&!t.ctrlKey&&!t.shiftKey){const e=this.pick(t.clientX,t.clientY);this.anchor=e?En(e):null}else this.anchor=null;this.pointers.size===2&&(this.pinch=this.pinchState())};onMove=t=>{const e=this.pointers.get(t.pointerId);if(!e){t.pointerType==="mouse"&&this.onHover(t.clientX,t.clientY);return}const n=t.clientX-e.x,a=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,this.pointers.size===2){const r=this.pinchState();if(this.pinch&&r){const o=this.midpoint();this.zoomAt(o.x,o.y,this.pinch.dist/r.dist);let l=r.angle-this.pinch.angle;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),this.heading-=l,this.pitch+=(r.midY-this.pinch.midY)/this.el.clientHeight*2}this.pinch=r;return}if(e.button===2||e.button===1||t.ctrlKey||t.shiftKey){this.heading-=n/this.el.clientWidth*Math.PI*1.5,this.pitch+=a/this.el.clientHeight*2;return}this.pan(t.clientX,t.clientY,n,a)};pan(t,e,n,a){const s=performance.now(),r=this.lat,o=this.lon;if(this.anchor)for(let h=0;h<2;h++){this.apply();const d=this.pick(t,e);if(!d){this.anchor=null;break}const u=En(d);let p=this.anchor.lon-u.lon;p>180&&(p-=360),p<-180&&(p+=360),this.lat+=this.anchor.lat-u.lat,this.lon+=p,this.clamp()}if(!this.anchor){const h=2*this.range*Math.tan(this.camera.fov*ln/2)/this.el.clientHeight,d=Math.cos(this.heading),u=Math.sin(this.heading),p=(a*d+n*u)*h,g=(-n*d+a*u)*h;this.lat+=p/Bt/ln,this.lon+=g/(Bt*Math.max(.05,Math.cos(this.lat*ln)))/ln}const l=Math.max(1,s-this.lastMoveT)/1e3;this.lastMoveT=s;let c=this.lon-o;c>180&&(c-=360),c<-180&&(c+=360),this.vel.lat=.6*this.vel.lat+.4*((this.lat-r)/l),this.vel.lon=.6*this.vel.lon+.4*(c/l)}onUp=t=>{const e=this.pointers.get(t.pointerId);if(!e)return;this.pointers.delete(t.pointerId);const n=Math.hypot(t.clientX-e.startX,t.clientY-e.startY),a=performance.now()-e.t0;if(this.pointers.size===0&&n<8&&a<450&&e.button===0&&!this.pinch&&(this.vel.lat=this.vel.lon=0,this.onTap(t.clientX,t.clientY)),performance.now()-this.lastMoveT>80&&(this.vel.lat=this.vel.lon=0),this.pointers.size<2&&(this.pinch=null),this.pointers.size===0)this.anchor=null;else{const s=[...this.pointers.values()][0],r=this.pick(s.x,s.y);this.anchor=r?En(r):null}};onWheel=t=>{t.preventDefault(),this.fly=null;const e=t.deltaMode===1?t.deltaY*33:t.deltaY;this.zoomAt(t.clientX,t.clientY,Math.exp(e*.0015))};onKey=t=>{if(t.target?.tagName==="INPUT")return;const e=.12;switch(t.key){case"q":this.heading+=e;break;case"e":this.heading-=e;break;case"r":this.pitch+=e;break;case"f":this.pitch-=e;break;case"n":this.heading=0,this.pitch=0;break;case"+":case"=":this.range*=.7;break;case"-":this.range/=.7;break}};zoomAt(t,e,n){const a=this.pick(t,e);if(this.range*=n,this.clamp(),!a)return;this.apply();const s=this.pick(t,e);if(!s)return;const r=En(a),o=En(s);let l=r.lon-o.lon;l>180&&(l-=360),l<-180&&(l+=360),this.lat+=r.lat-o.lat,this.lon+=l,this.clamp()}midpoint(){const[t,e]=[...this.pointers.values()];return{x:(t.x+e.x)/2,y:(t.y+e.y)/2}}pinchState(){if(this.pointers.size!==2)return null;const[t,e]=[...this.pointers.values()];return{dist:Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x),midY:(t.y+e.y)/2}}}function Kv(i,t){const e=je(i.lat,i.lon,1),n=je(t.lat,t.lon,1);return Math.acos(Math.max(-1,Math.min(1,e.dot(n))))}const Sl=32,jv=hi*Sl,_o="drchaos.impacts.v2";class qv{impacts=[];version=0;texture;data;nextId=1;v=new k;constructor(){this.data=new Float32Array(hi*Js*Sl*4),this.texture=new Oi(this.data,hi*Js,Sl,Oe,Rn),this.texture.minFilter=this.texture.magFilter=Xe,this.texture.needsUpdate=!0}touch(){this.save()}add(t){this.impacts.length>=jv&&this.impacts.shift();const e={...t,id:this.nextId++};return this.impacts.push(e),this.rebuild(),e}truncate(t){this.impacts=this.impacts.slice(0,t),this.rebuild(),this.save()}clear(){this.impacts=[],this.rebuild();try{localStorage.removeItem(_o)}catch{}}rebuild(){this.data.fill(0),this.impacts.forEach((t,e)=>this.write(e,t)),this.texture.needsUpdate=!0,this.version++}write(t,e){const n=Math.floor(t/hi),a=t%hi,s=(n*hi+a)*Js*4,r=this.data;r.set([e.dir[0],e.dir[1],e.dir[2],e.craterR],s),r.set([e.blastR,e.thermalR,e.lightR,e.t0],s+4),r.set([e.seed,e.kind==="boil"?2:e.water?1:0,e.fireLife,e.burstAltKm],s+8),r.set([e.tReal0,e.tsuK,e.tsuCap,e.tsuReach],s+12)}queryIndices(t,e,n,a){const s=this.v.copy(t).normalize(),r=[];for(let l=0;l<this.impacts.length;l++){const c=this.impacts[l],h=s.x*c.dir[0]+s.y*c.dir[1]+s.z*c.dir[2],d=Math.acos(Math.max(-1,Math.min(1,h)))*Bt,u=c.kind==="boil"?c.lightR+1:Math.max(Math.max(c.lightR,c.thermalR)*1.6+1,c.tsuReach);d-e<u&&r.push({i:l,score:c.blastR+c.craterR*4+l*.001})}r.sort((l,c)=>c.score-l.score);const o=Math.min(n,r.length);for(let l=0;l<o;l++)a[l]=r[l].i;return o}save(){try{localStorage.setItem(_o,JSON.stringify(this.impacts))}catch{}}load(){try{const t=localStorage.getItem(_o);if(!t)return!1;const e=JSON.parse(t);return this.impacts=e.map(n=>({...n,t0:-1e6,tReal0:-1e6})),this.nextId=e.reduce((n,a)=>Math.max(n,a.id),0)+1,this.rebuild(),this.impacts.length>0}catch{return!1}}}const Yv={JP:{en:"Japan",fi:"Japani"},IN:{en:"India",fi:"Intia"},CN:{en:"China",fi:"Kiina"},BD:{en:"Bangladesh",fi:"Bangladesh"},BR:{en:"Brazil",fi:"Brasilia"},EG:{en:"Egypt",fi:"Egypti"},MX:{en:"Mexico",fi:"Meksiko"},US:{en:"the United States",fi:"Yhdysvallat"},PK:{en:"Pakistan",fi:"Pakistan"},CD:{en:"DR Congo",fi:"Kongon demokraattinen tasavalta"},NG:{en:"Nigeria",fi:"Nigeria"},TR:{en:"Turkey",fi:"Turkki"},AR:{en:"Argentina",fi:"Argentiina"},PH:{en:"the Philippines",fi:"Filippiinit"},RU:{en:"Russia",fi:"Venäjä"},CO:{en:"Colombia",fi:"Kolumbia"},FR:{en:"France",fi:"Ranska"},ID:{en:"Indonesia",fi:"Indonesia"},PE:{en:"Peru",fi:"Peru"},TH:{en:"Thailand",fi:"Thaimaa"},KR:{en:"South Korea",fi:"Etelä-Korea"},GB:{en:"the United Kingdom",fi:"Britannia"},IR:{en:"Iran",fi:"Iran"},VN:{en:"Vietnam",fi:"Vietnam"},AO:{en:"Angola",fi:"Angola"},MY:{en:"Malaysia",fi:"Malesia"},HK:{en:"Hong Kong",fi:"Hongkong"},SA:{en:"Saudi Arabia",fi:"Saudi-Arabia"},IQ:{en:"Iraq",fi:"Irak"},TZ:{en:"Tanzania",fi:"Tansania"},TW:{en:"Taiwan",fi:"Taiwan"},CL:{en:"Chile",fi:"Chile"},ES:{en:"Spain",fi:"Espanja"},CA:{en:"Canada",fi:"Kanada"},SD:{en:"Sudan",fi:"Sudan"},ZA:{en:"South Africa",fi:"Etelä-Afrikka"},SG:{en:"Singapore",fi:"Singapore"},MM:{en:"Myanmar",fi:"Myanmar"},CI:{en:"Ivory Coast",fi:"Norsunluurannikko"},AU:{en:"Australia",fi:"Australia"},ET:{en:"Ethiopia",fi:"Etiopia"},KE:{en:"Kenya",fi:"Kenia"},AF:{en:"Afghanistan",fi:"Afganistan"},IT:{en:"Italy",fi:"Italia"},IL:{en:"Israel",fi:"Israel"},MA:{en:"Morocco",fi:"Marokko"},UG:{en:"Uganda",fi:"Uganda"},DE:{en:"Germany",fi:"Saksa"},MG:{en:"Madagascar",fi:"Madagaskar"},AE:{en:"the UAE",fi:"Arabiemiirikunnat"},SN:{en:"Senegal",fi:"Senegal"},GR:{en:"Greece",fi:"Kreikka"},KP:{en:"North Korea",fi:"Pohjois-Korea"},KW:{en:"Kuwait",fi:"Kuwait"},UA:{en:"Ukraine",fi:"Ukraina"},PT:{en:"Portugal",fi:"Portugali"},ZM:{en:"Zambia",fi:"Sambia"},DZ:{en:"Algeria",fi:"Algeria"},VE:{en:"Venezuela",fi:"Venezuela"},GH:{en:"Ghana",fi:"Ghana"},UZ:{en:"Uzbekistan",fi:"Uzbekistan"},NL:{en:"the Netherlands",fi:"Alankomaat"},QA:{en:"Qatar",fi:"Qatar"},LK:{en:"Sri Lanka",fi:"Sri Lanka"},CU:{en:"Cuba",fi:"Kuuba"},BE:{en:"Belgium",fi:"Belgia"},KZ:{en:"Kazakhstan",fi:"Kazakstan"},ZW:{en:"Zimbabwe",fi:"Zimbabwe"},AT:{en:"Austria",fi:"Itävalta"},BY:{en:"Belarus",fi:"Valko-Venäjä"},EC:{en:"Ecuador",fi:"Ecuador"},PL:{en:"Poland",fi:"Puola"},HU:{en:"Hungary",fi:"Unkari"},RO:{en:"Romania",fi:"Romania"},UY:{en:"Uruguay",fi:"Uruguay"},SE:{en:"Sweden",fi:"Ruotsi"},NZ:{en:"New Zealand",fi:"Uusi-Seelanti"},MN:{en:"Mongolia",fi:"Mongolia"},NP:{en:"Nepal",fi:"Nepal"},DK:{en:"Denmark",fi:"Tanska"},FI:{en:"Finland",fi:"Suomi"},IE:{en:"Ireland",fi:"Irlanti"},NO:{en:"Norway",fi:"Norja"},IS:{en:"Iceland",fi:"Islanti"},CH:{en:"Switzerland",fi:"Sveitsi"},CZ:{en:"Czechia",fi:"Tšekki"},EE:{en:"Estonia",fi:"Viro"},LV:{en:"Latvia",fi:"Latvia"},LT:{en:"Lithuania",fi:"Liettua"}},$v=[["Tokyo","Tokio",35.69,139.69,37.4,"JP"],["Delhi","",28.61,77.21,32.9,"IN"],["Shanghai","",31.23,121.47,29.2,"CN"],["Dhaka","",23.81,90.41,23.2,"BD"],["São Paulo","",-23.55,-46.63,22.6,"BR"],["Cairo","Kairo",30.04,31.24,22.2,"EG"],["Mexico City","",19.43,-99.13,22.3,"MX"],["Beijing","Peking",39.9,116.4,21.8,"CN"],["Mumbai","",19.08,72.88,21.3,"IN"],["Osaka","",34.69,135.5,19,"JP"],["New York","",40.71,-74.01,18.9,"US"],["Chongqing","",29.56,106.55,17.3,"CN"],["Karachi","",24.86,67.01,17.2,"PK"],["Kinshasa","",-4.44,15.27,16.3,"CD"],["Lagos","",6.52,3.38,15.9,"NG"],["Istanbul","",41.01,28.98,15.8,"TR"],["Buenos Aires","",-34.6,-58.38,15.5,"AR"],["Kolkata","Kalkutta",22.57,88.36,15.3,"IN"],["Manila","",14.6,120.98,14.7,"PH"],["Guangzhou","",23.13,113.26,14.3,"CN"],["Tianjin","",39.34,117.36,14,"CN"],["Lahore","",31.55,74.34,13.9,"PK"],["Rio de Janeiro","",-22.91,-43.17,13.7,"BR"],["Bangalore","",12.97,77.59,13.6,"IN"],["Shenzhen","",22.54,114.06,13.1,"CN"],["Moscow","Moskova",55.76,37.62,12.7,"RU"],["Los Angeles","",34.05,-118.24,12.5,"US"],["Chennai","",13.08,80.27,11.8,"IN"],["Bogotá","",4.71,-74.07,11.5,"CO"],["Paris","Pariisi",48.86,2.35,11.2,"FR"],["Jakarta","",-6.21,106.85,11.2,"ID"],["Lima","",-12.05,-77.04,11.2,"PE"],["Bangkok","",13.76,100.5,11.1,"TH"],["Hyderabad","",17.39,78.49,10.9,"IN"],["Seoul","Soul",37.57,126.98,10,"KR"],["London","Lontoo",51.51,-.13,9.6,"GB"],["Nagoya","",35.18,136.91,9.5,"JP"],["Chengdu","",30.57,104.07,9.5,"CN"],["Tehran","Teheran",35.69,51.39,9.5,"IR"],["Nanjing","",32.06,118.8,9.4,"CN"],["Ho Chi Minh City","Ho Chi Minhin kaupunki",10.82,106.63,9.3,"VN"],["Luanda","",-8.84,13.23,9,"AO"],["Chicago","",41.88,-87.63,8.9,"US"],["Wuhan","",30.59,114.31,8.6,"CN"],["Xi'an","",34.34,108.94,8.6,"CN"],["Ahmedabad","",23.02,72.57,8.6,"IN"],["Kuala Lumpur","",3.14,101.69,8.6,"MY"],["Hangzhou","",30.27,120.16,8.2,"CN"],["Surat","",21.17,72.83,7.8,"IN"],["Hong Kong","Hongkong",22.32,114.17,7.6,"HK"],["Riyadh","Riad",24.71,46.68,7.5,"SA"],["Baghdad","Bagdad",33.31,44.36,7.5,"IQ"],["Dar es Salaam","",-6.79,39.21,7.4,"TZ"],["Suzhou","",31.3,120.59,7.4,"CN"],["Pune","",18.52,73.86,7.2,"IN"],["Taipei","",25.03,121.57,7,"TW"],["Santiago","",-33.45,-70.67,6.9,"CL"],["Madrid","",40.42,-3.7,6.7,"ES"],["Houston","",29.76,-95.37,6.7,"US"],["Harbin","",45.8,126.53,6.6,"CN"],["Dallas","",32.78,-96.8,6.6,"US"],["Toronto","",43.65,-79.38,6.3,"CA"],["Miami","",25.76,-80.19,6.2,"US"],["Belo Horizonte","",-19.92,-43.94,6.2,"BR"],["Khartoum","Khartum",15.5,32.56,6.2,"SD"],["Qingdao","",36.07,120.38,6.2,"CN"],["Philadelphia","",39.95,-75.17,6.1,"US"],["Johannesburg","",-26.2,28.05,6.1,"ZA"],["Atlanta","",33.75,-84.39,6,"US"],["Singapore","",1.35,103.82,5.9,"SG"],["Barcelona","",41.39,2.17,5.6,"ES"],["Dalian","",38.91,121.6,5.6,"CN"],["Fukuoka","",33.59,130.4,5.5,"JP"],["Saint Petersburg","Pietari",59.93,30.36,5.5,"RU"],["Yangon","",16.84,96.17,5.5,"MM"],["Alexandria","Aleksandria",31.2,29.92,5.5,"EG"],["Abidjan","",5.36,-4.01,5.5,"CI"],["Washington","",38.91,-77.04,5.4,"US"],["Jinan","",36.65,117.12,5.3,"CN"],["Guadalajara","",20.66,-103.35,5.3,"MX"],["Ankara","",39.93,32.86,5.3,"TR"],["Chittagong","",22.36,91.78,5.3,"BD"],["Sydney","",-33.87,151.21,5.3,"AU"],["Addis Ababa","Addis Abeba",9.03,38.74,5.2,"ET"],["Melbourne","",-37.81,144.96,5.1,"AU"],["Monterrey","",25.69,-100.32,5.1,"MX"],["Nairobi","",-1.29,36.82,5.1,"KE"],["Hanoi","",21.03,105.85,5,"VN"],["Boston","",42.36,-71.06,4.9,"US"],["Brasília","",-15.79,-47.88,4.8,"BR"],["Cape Town","Kapkaupunki",-33.92,18.42,4.8,"ZA"],["Phoenix","",33.45,-112.07,4.8,"US"],["Jeddah","Jidda",21.49,39.19,4.7,"SA"],["San Francisco","",37.77,-122.42,4.7,"US"],["Kabul","",34.56,69.21,4.6,"AF"],["Rome","Rooma",41.9,12.5,4.3,"IT"],["Montreal","Montréal",45.5,-73.57,4.3,"CA"],["Tel Aviv","",32.09,34.78,4.2,"IL"],["Seattle","",47.61,-122.33,4,"US"],["Casablanca","",33.57,-7.59,3.8,"MA"],["Kampala","",.35,32.58,3.7,"UG"],["Berlin","Berliini",52.52,13.4,3.6,"DE"],["Antananarivo","",-18.88,47.51,3.6,"MG"],["Dubai","",25.2,55.27,3.5,"AE"],["Dakar","",14.72,-17.47,3.3,"SN"],["Athens","Ateena",37.98,23.73,3.2,"GR"],["Milan","Milano",45.46,9.19,3.1,"IT"],["Naples","Napoli",40.85,14.27,3.1,"IT"],["Pyongyang","Pjongjang",39.04,125.76,3.1,"KP"],["Kuwait City","Kuwait",29.38,47.99,3.1,"KW"],["Kyiv","Kiova",50.45,30.52,3,"UA"],["Lisbon","Lissabon",38.72,-9.14,3,"PT"],["Denver","",39.74,-104.99,3,"US"],["Lusaka","",-15.39,28.32,3,"ZM"],["Algiers","Alger",36.75,3.06,2.9,"DZ"],["Caracas","",10.48,-66.9,2.9,"VE"],["Manchester","",53.48,-2.24,2.8,"GB"],["Accra","",5.6,-.19,2.6,"GH"],["Tashkent","Taškent",41.3,69.24,2.6,"UZ"],["Munich","München",48.14,11.58,2.6,"DE"],["Vancouver","",49.28,-123.12,2.6,"CA"],["Brisbane","",-27.47,153.03,2.6,"AU"],["Amsterdam","",52.37,4.9,2.5,"NL"],["Doha","",25.29,51.53,2.4,"QA"],["Las Vegas","",36.17,-115.14,2.3,"US"],["Colombo","",6.93,79.86,2.3,"LK"],["Lyon","",45.76,4.84,2.3,"FR"],["Frankfurt","",50.11,8.68,2.3,"DE"],["Havana","Havanna",23.11,-82.37,2.1,"CU"],["Brussels","Bryssel",50.85,4.35,2.1,"BE"],["Almaty","",43.24,76.89,2.1,"KZ"],["Perth","",-31.95,115.86,2.1,"AU"],["Harare","",-17.83,31.05,2.1,"ZW"],["Vienna","Wien",48.21,16.37,2,"AT"],["Minsk","",53.9,27.57,2,"BY"],["Quito","",-.18,-78.47,2,"EC"],["Marseille","",43.3,5.37,1.9,"FR"],["Hamburg","Hampuri",53.55,9.99,1.9,"DE"],["Warsaw","Varsova",52.23,21.01,1.8,"PL"],["Budapest","",47.5,19.04,1.8,"HU"],["Bucharest","Bukarest",44.43,26.1,1.8,"RO"],["Montevideo","",-34.9,-56.16,1.8,"UY"],["Stockholm","Tukholma",59.33,18.07,1.7,"SE"],["Auckland","",-36.85,174.76,1.7,"NZ"],["Ulaanbaatar","",47.89,106.91,1.6,"MN"],["Novosibirsk","",55.01,82.93,1.6,"RU"],["Kathmandu","",27.72,85.32,1.5,"NP"],["Copenhagen","Kööpenhamina",55.68,12.57,1.4,"DK"],["Zürich","",47.37,8.54,1.4,"CH"],["Helsinki","",60.17,24.94,1.3,"FI"],["Dublin","",53.35,-6.26,1.3,"IE"],["Prague","Praha",50.08,14.44,1.3,"CZ"],["Oslo","",59.91,10.75,1.1,"NO"],["Gothenburg","Göteborg",57.71,11.97,1,"SE"],["Glasgow","",55.86,-4.25,1,"GB"],["Honolulu","",21.31,-157.86,1,"US"],["Riga","Riika",56.95,24.11,.6,"LV"],["Vladivostok","",43.12,131.89,.6,"RU"],["Vilnius","Vilna",54.69,25.28,.55,"LT"],["Edinburgh","",55.95,-3.19,.55,"GB"],["Tallinn","Tallinna",59.44,24.75,.45,"EE"],["Tampere","",61.5,23.76,.42,"FI"],["Anchorage","",61.22,-149.9,.4,"US"],["Turku","",60.45,22.27,.33,"FI"],["Bergen","",60.39,5.32,.29,"NO"],["Reykjavik","Reykjavík",64.15,-21.94,.24,"IS"],["Oulu","",65.01,25.47,.21,"FI"],["Jyväskylä","",62.24,25.75,.15,"FI"],["Kuopio","",62.89,27.68,.12,"FI"],["Rovaniemi","",66.5,25.73,.065,"FI"]],mu={Paris:{en:"the Eiffel Tower",fi:"Eiffel-torni"},"New York":{en:"the Statue of Liberty",fi:"Vapaudenpatsas"},London:{en:"Big Ben",fi:"Big Ben"},Rome:{en:"the Colosseum",fi:"Colosseum"},Moscow:{en:"the Kremlin",fi:"Kreml"},Beijing:{en:"the Forbidden City",fi:"Kielletty kaupunki"},Cairo:{en:"the Pyramids of Giza",fi:"Gizan pyramidit"},Sydney:{en:"the Opera House",fi:"Sydneyn oopperatalo"},"Rio de Janeiro":{en:"Christ the Redeemer",fi:"Kristus-patsas"},Tokyo:{en:"Tokyo Tower",fi:"Tokion torni"},Athens:{en:"the Acropolis",fi:"Akropolis"},Barcelona:{en:"the Sagrada Família",fi:"Sagrada Família"},Dubai:{en:"the Burj Khalifa",fi:"Burj Khalifa"},Berlin:{en:"the Brandenburg Gate",fi:"Brandenburgin portti"},Istanbul:{en:"the Hagia Sophia",fi:"Hagia Sofia"},Washington:{en:"the White House",fi:"Valkoinen talo"},"San Francisco":{en:"the Golden Gate Bridge",fi:"Golden Gate -silta"},Seattle:{en:"the Space Needle",fi:"Space Needle"},Toronto:{en:"the CN Tower",fi:"CN Tower"},"Las Vegas":{en:"the Strip",fi:"Las Vegasin Strip"},Singapore:{en:"Marina Bay Sands",fi:"Marina Bay Sands"},"Kuala Lumpur":{en:"the Petronas Towers",fi:"Petronas-tornit"},Mumbai:{en:"the Gateway of India",fi:"Intian portti"},Delhi:{en:"the Red Fort",fi:"Punainen linnake"},Amsterdam:{en:"the canal ring",fi:"kanavarengas"},Copenhagen:{en:"the Little Mermaid",fi:"Pieni merenneito"},Stockholm:{en:"the Vasa Museum",fi:"Vasa-museo"},Oslo:{en:"the Opera House",fi:"Oslon oopperatalo"},Helsinki:{en:"Helsinki Cathedral",fi:"Tuomiokirkko"},Tampere:{en:"the Näsinneula tower",fi:"Näsinneula"},Turku:{en:"Turku Castle",fi:"Turun linna"},Oulu:{en:"the Toripolliisi statue",fi:"Toripolliisi"},Rovaniemi:{en:"Santa Claus Village",fi:"Joulupukin Pajakylä"},Tallinn:{en:"the Old Town",fi:"Tallinnan vanhakaupunki"},Prague:{en:"Charles Bridge",fi:"Kaarlen silta"},Vienna:{en:"Schönbrunn Palace",fi:"Schönbrunnin linna"},Madrid:{en:"the Royal Palace",fi:"Madridin kuninkaanlinna"},Lisbon:{en:"the Belém Tower",fi:"Belémin torni"},"Hong Kong":{en:"Victoria Harbour",fi:"Victorian satama"},Shanghai:{en:"the Bund",fi:"Bund-rantakatu"},Seoul:{en:"Gyeongbokgung Palace",fi:"Gyeongbokgungin palatsi"},"Los Angeles":{en:"the Hollywood sign",fi:"Hollywood-kyltti"},Chicago:{en:"the Bean",fi:'Chicagon "Papu"'},Reykjavik:{en:"Hallgrímskirkja",fi:"Hallgrímskirkja"},Pyongyang:{en:"the Ryugyong Hotel",fi:"Ryugyong-hotelli"}};function Qs(i,t){return i>66?"arctic":i<-55?"southern":i>30&&i<46&&t>-6&&t<36?"med":t>=20&&t<120&&i<30?t>100&&i>0?"pacific":"indian":t>=120||t<-70?t<-70&&t>-100&&i>8?"atlantic":"pacific":"atlantic"}const Fe=2880,li=1440,Ze=360/Fe,pa=Math.PI*Bt/180,zs=Ze*pa,Di=Math.PI/180,xo=[0,.4,2.8,12,85,480,1600],gu=6;function ur(i,t){if(t<i.craterR)return 1;let e=0;return t<i.blastR&&(e=Math.max(e,.92-.35*(t/i.blastR)**2)),t<i.thermalR&&(e=Math.max(e,.45*(1-(t/i.thermalR)**2)+.05)),t<i.lightR&&(e=Math.max(e,.04*(1-t/i.lightR))),e}class Wl{constructor(t,e){this.codes=t;let n=0,a=0;for(let r=0;r<li;r++){const o=this.cellArea(r);for(let l=0;l<Fe;l++){const c=t[r*Fe+l];c===gu?a+=xo[c]*o:n+=xo[c]*o}}const s=n>0?Math.max(.5,(e-a)/n):0;this.dens=Float64Array.from(xo,(r,o)=>o===gu?r:r*s)}dens;static async load(t,e){const n=await(await fetch(t)).blob(),a=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=document.createElement("canvas");s.width=Fe,s.height=li;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(a,0,0);const o=r.getImageData(0,0,Fe,li).data,l=new Uint8Array(Fe*li);for(let c=0;c<l.length;c++)l[c]=Math.min(6,Math.round(o[c*4]/36));return new Wl(l,e)}cellArea(t){const e=90-(t+.5)*Ze;return zs*zs*Math.cos(e*Di)}densityAt(t,e){const n=Math.min(li-1,Math.max(0,Math.floor((90-t)/Ze))),a=(Math.floor((e+180)/Ze)%Fe+Fe)%Fe;return this.dens[this.codes[n*Fe+a]]}blastDeaths(t,e,n=1){const a=t.lightR;if(!(a>0))return 0;const s=t.lat,r=t.lon,o=Math.cos(s*Di),l=e.filter(p=>p.lightR>0&&Mo(s,r,p.lat,p.lon)<a+p.lightR),c=Math.max(1,Math.floor(a/(zs*110))),h=Math.max(0,Math.floor((90-s-a/pa)/Ze)),d=Math.min(li-1,Math.ceil((90-s+a/pa)/Ze));let u=0;for(let p=h;p<=d;p+=c){const g=90-(p+.5*c)*Ze,v=Math.max(.001,Math.cos(g*Di)),m=a/(pa*v),f=m/Ze+c>=Fe/2,b=f?0:Math.ceil(m/Ze)+c,y=f?0:Math.floor((r+180)/Ze),_=this.cellArea(Math.min(li-1,p))*c*c;for(let P=f?0:-b;f?P<Fe:P<=b;P+=c){const E=((y+P)%Fe+Fe)%Fe,A=this.codes[Math.min(li-1,p)*Fe+E];if(!A)continue;const C=-180+(E+.5*c)*Ze,S=Mo(s,r,g,C),x=zs*c;if(S>a+x)continue;const R=this.dens[A]*_*n,N=S<t.blastR+x*1.5&&t.blastR<x*3?6:1;let F=0;for(let H=0;H<N;H++)for(let Y=0;Y<N;Y++){const W=N===1?g:g+((H+.5)/N-.5)*Ze*c,Z=N===1?C:C+((Y+.5)/N-.5)*Ze*c,V=N===1?S:vu(s,r,o,W,Z);let it=1;for(const st of l)it*=1-ur(st,N===1?Mo(st.lat,st.lon,W,Z):vu(st.lat,st.lon,Math.cos(st.lat*Di),W,Z));F+=it*ur(t,V)}u+=R*(F/(N*N))}}return u}}function Mo(i,t,e,n){const a=i*Di,s=e*Di,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((n-t)*Di/2)**2;return 2*Bt*Math.asin(Math.min(1,Math.sqrt(r)))}function vu(i,t,e,n,a){let s=a-t;return s>180?s-=360:s<-180&&(s+=360),Math.hypot((n-i)*pa,s*pa*e)}const gi=81e8,Zv=149e6,Jv=4500;class Qv{cities;ruralAlive;winterPending=0;ruralDensity;ruralInit;localRural=0;grid=null;constructor(){this.cities=$v.map(([e,n,a,s,r,o])=>{const l=r*1e6;return{name:e,nameFi:n||e,cc:o,lat:a,lon:s,pop0:l,alive:l,radiusKm:Math.sqrt(l/Jv/Math.PI),dir:je(a,s,1)}});const t=this.cities.reduce((e,n)=>e+n.pop0,0);this.ruralAlive=gi-t,this.ruralDensity=this.ruralAlive/Zv,this.ruralInit=this.ruralAlive}get alive(){return this.ruralAlive+this.cities.reduce((t,e)=>t+e.alive,0)}get dead(){return gi-this.alive}applyImpact(t,e=[]){const n=new k(...t.dir),a={total:0,cities:[],rural:0,global:0},s=new k;for(const o of this.cities){if(o.alive<1)continue;const l=Math.acos(Math.max(-1,Math.min(1,n.dot(o.dir))))*Bt;if(l>t.lightR+o.radiusKm)continue;let c=ur(t,l),h=1;for(let u=1;u<=2;u++){const p=o.radiusKm*u/2.2;for(let g=0;g<6;g++){const v=g/6*Math.PI*2+u;s.set(l+p*Math.cos(v),p*Math.sin(v),0),c+=ur(t,s.length()),h++}}const d=Math.round(o.alive*(c/h));d>0&&(o.alive-=d,a.cities.push({city:o,killed:d}),a.total+=d)}let r;if(this.grid){const o=Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit-this.localRural)),l=this.grid.blastDeaths(t,e,o);r=Math.round(Math.min(this.ruralAlive,Math.max(0,l-a.total)))}else r=this.flatRural(t);return this.localRural+=r,this.ruralAlive-=r,a.rural=r,a.total+=r,a.cities.sort((o,l)=>l.killed-o.killed),a}flatRural(t){const e=r=>Math.PI*r*r,n=e(t.craterR)*1+(e(t.blastR)-e(t.craterR))*.7+Math.max(0,e(t.thermalR)-e(t.blastR))*.25,a=Math.min(1,Math.max(0,(Math.log10(Math.max(t.lightR,1))-2.3)/1.2)),s=(t.water?.03:.85)*(1-a)+.29*a;return Math.min(this.ruralAlive,Math.round(Math.min(n,4*Math.PI*Bt**2)*s*this.ruralDensity))}queueGlobal(t){this.winterPending+=this.alive*t}tickGlobal(t){if(this.winterPending<1)return 0;const e=Math.min(this.winterPending,Math.max(1,this.winterPending*t*.15));this.winterPending-=e;const n=this.alive;if(n<=0)return this.winterPending=0,0;const a=Math.min(1,e/n);for(const s of this.cities)s.alive*=1-a;return this.ruralAlive*=1-a,e}get winterActive(){return this.winterPending>=1}serialize(){return{r:this.ruralAlive,c:this.cities.map(t=>Math.round(t.alive)),w:this.winterPending,l:Math.round(this.localRural)}}restore(t){this.ruralAlive=t.r,t.c.forEach((e,n)=>{this.cities[n]&&(this.cities[n].alive=e)}),this.winterPending=t.w??0,this.localRural=t.l??0}replay(t,e){this.reset();const n=new Map(this.cities.map(a=>[a.name,a]));t.forEach((a,s)=>{this.applyImpact(a,t.slice(0,s));for(const[o,l]of Object.entries(a.tsunamiHits??{})){const c=n.get(o);c&&(c.alive*=1-l)}const r=e[s]??0;if(r>0){const o=r;for(const l of this.cities)l.alive*=1-o;this.ruralAlive*=1-o}}),this.winterPending=0}reset(){for(const t of this.cities)t.alive=t.pop0;this.ruralAlive=gi-this.cities.reduce((t,e)=>t+e.pop0,0),this.winterPending=0,this.localRural=0}}const t_=""+new URL("popdensity-CSRwUbLg.png",import.meta.url).href,wh={"num.million":"{n} million","num.billion":"{n} billion","geo.N":"N","geo.S":"S","geo.E":"E","geo.W":"W","status.sub":"Planetary Disruption Console","status.pop":"World population","status.dead":"Casualties","status.cities":"Cities lost","status.impacts":"Impacts","status.winter":"IMPACT WINTER IN PROGRESS","status.sea":"Sea","status.sick":"Sick","ticker.tag":"CHAOS NEWS","ticker.breaking":"BREAKING","tools.search":"Target city…","tools.sun":"Real-time sun / eternal daylight","tools.sound":"Sound on / off","tools.home":"Return to orbit","tools.time":"Time Machine","tools.help":"Briefing","tools.lang":"Suomeksi","tab.asteroids":"Asteroids","tab.ice":"Ice","tab.plagues":"Plagues","tab.oceans":"Boil Oceans","tab.atmo":"Atmosphere","tab.locked":"<b>{name}</b> — still in the lab, Doctor. Asteroids only for now.","detail.tune":"Tune","detail.custom.name":"Custom impactor","detail.custom.blurb":"Hand-crafted for maximum chaos.","detail.threat":"Threat","detail.hint":"Click Earth to launch","detail.hintTouch":"Tap Earth to launch","threat.1":"Nuisance","threat.2":"Local","threat.3":"City","threat.4":"Nation","threat.5":"Extinction","tune.diameter":"Diameter","tune.velocity":"Velocity","tune.angle":"Angle","tune.comp":"Composition","comp.stony":"Stony","comp.iron":"Iron","comp.comet":"Comet","comp.ice":"Ice","stat.energy":"Energy","stat.airburst":"Airburst","stat.airburstAlt":"{alt} km up","stat.crater":"Crater ⌀","stat.collapse":"Collapse","stat.fire":"Firestorm","stat.glass":"Glass","stat.quake":"Quake","stat.winter":"global winter kills ~{pct} %","stat.water":"Meltwater","stat.sea":"Sea level","stat.boiled":"Boiled off","stat.scald":"Steam zone","stat.steam":"steam greenhouse kills ~{pct} %","preset.spark.name":"Spark","preset.spark.blurb":"A pretty fireball. Mostly harmless. Mostly.","preset.window.name":"Window Breaker","preset.window.blurb":"Explodes high up. Every window for 50 km.","preset.forest.name":"Forest Flattener","preset.forest.blurb":"An airburst that flattens 2,000 km² of anything.","preset.iron.name":"Iron Spike","preset.iron.blurb":"Too dense to break up. Leaves a crater.","preset.city.name":"City Killer","preset.city.blurb":"Erases a metropolis. Makes headlines.","preset.region.name":"Region Razer","preset.region.blurb":"Obliterates a small country.","preset.country.name":"Continent Cracker","preset.country.blurb":"Global climate catastrophe included.","preset.dino.name":"Dino Killer","preset.dino.blurb":"Worked last time.","preset.wrecker.name":"Planet Wrecker","preset.wrecker.blurb":"Nothing survives. Not even the bacteria.","preset.glacier.name":"Glacier Drop","preset.glacier.blurb":"A 50 km iceberg from the outer system. A rounding error for the oceans — but a start.","preset.berg.name":"Iceberg Moon","preset.berg.blurb":"Enough meltwater to nudge every coastline on Earth.","preset.europa.name":"Europa Chip","preset.europa.blurb":"Borrowed from Jupiter. Goodbye, coastal cities.","preset.core.name":"Ice Giant Core","preset.core.blurb":"The lowlands of every continent become sea.","preset.deluge.name":"The Deluge","preset.deluge.blurb":"Only the mountains will remain. Bring a boat.","preset.kettle.name":"Kettle","preset.kettle.blurb":"Boils a bay. Fish soup for the whole coast.","preset.cauldron.name":"Cauldron","preset.cauldron.blurb":"A sea the size of a country turns to steam.","preset.seaboil.name":"Sea Boiler","preset.seaboil.blurb":"Boils a whole sea to the bottom. Shipping disrupted.","preset.oceanboil.name":"Ocean Kettle","preset.oceanboil.blurb":"An ocean basin goes up in steam. The air turns to sauna.","preset.planetboil.name":"Planet Boiler","preset.planetboil.blurb":"Boils every ocean dry. The seafloor sees the sun.","cat.rock":"Asteroids","cat.ice":"Ice moons — raise the seas","cat.boil":"Heat lance — boil the oceans","detail.ice":"{vol} of water · sea {sea}","detail.boil":"Boils {vol} · sea {sea}","detail.plague":"Kills {ifr} of the infected · could take {toll}","cat.plague":"Designer plagues — release patient zero","tune.r0":"Contagion R₀","tune.ifr":"Lethality","tune.travel":"Travel","travel.0":"homebody","travel.1":"commuter","travel.2":"frequent flyer","travel.3":"jet set","stat.toll":"Projected toll","preset.sniffles.name":"The Sniffles","preset.sniffles.blurb":"A cold that spreads everywhere. Mostly an insult.","preset.redcough.name":"Red Cough","preset.redcough.blurb":"A nasty flu with a body count. Hospitals fill up.","preset.greyfever.name":"Grey Fever","preset.greyfever.blurb":"One in seven of the infected never get up again.","preset.nightbloom.name":"Night Bloom","preset.nightbloom.blurb":"Spreads on every flight. Nearly half of the sick die.","preset.omega.name":"Omega Strain","preset.omega.blurb":"The last disease humanity will ever catch.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % of {x}","cmp.0":"a large conventional bomb","cmp.1":"the Hiroshima bomb","cmp.2":"the 2013 Chelyabinsk airburst","cmp.3":"the 1908 Tunguska event","cmp.4":"the Tsar Bomba","cmp.5":"the 1883 Krakatoa eruption","cmp.6":"the world's entire nuclear arsenal","cmp.7":"a mass-extinction warm-up","cmp.8":"the dinosaur killer","cmp.9":"sterilising the surface","cmp.10":"remelting the crust","log.impact":"<b>{energy}</b> impact — {where}","log.airburst":"<b>{energy}</b> airburst — {where}","log.dead":"<b>{n}</b> dead","log.none":"no casualties","log.winter":"Dust and soot blot out the sun. ~<b>{pct} %</b> of survivors will perish.","log.dayOn":"Eternal daylight engaged.","log.dayOff":"Real-time sun restored.","log.rewound":"Timeline restored to <b>{label}</b>.","where.near":"{d} km from {city}","ocean.pacific":"the Pacific Ocean","ocean.atlantic":"the Atlantic Ocean","ocean.indian":"the Indian Ocean","ocean.arctic":"the Arctic Ocean","ocean.southern":"the Southern Ocean","ocean.med":"the Mediterranean","ocean.open":"the open sea","help.title":"Mission briefing","help.p1":"Choose an impactor, then click or tap anywhere on Earth to launch it. Craters, burning cities and ruins are permanent. Zoom all the way in to admire your work.","help.c1":"<b>Drag</b> — spin the globe","help.c2":"<b>Wheel / pinch</b> — zoom down to street level","help.c3":"<b>Right-drag / Ctrl-drag / two-finger twist</b> — rotate &amp; tilt","help.c4":"<b>1–9</b> — select impactor · <b>Q/E R/F N</b> — rotate, tilt, north-up","help.c5":"<b>Hover</b> — preview the crater (red), collapse (orange), firestorm (yellow) and shattered glass (blue)","help.c6":"<b>Z · X · C · V</b> — asteroids, <b>ice moons</b> (raise the sea), the <b>heat lance</b> (boil it away) and <b>designer plagues</b> (tap a city). Seas and plagues unfold over hours and days: speed up time (1 h · 1 d · 1 mo per second) to watch","help.note":"Physics: simplified Collins et al. (2005) impact scaling and cube-root blast scaling. Populations are approximate.","help.go":"Begin the chaos","tm.title":"Time Machine","tm.model":"CHRONO-DISPLACEMENT ENGINE MK.III","tm.desc":"Even the Doctor occasionally regrets a crater. Choose a moment in the timeline and the Time Machine will un-happen everything after it. You alone will remember.","tm.timeline":"Timeline","tm.pristine":"Pristine Earth","tm.entry":"#{n} · {where}","tm.target":"Destination: {label}","tm.before":"before impact #{n}","tm.engage":"Engage","tm.cancel":"Stay in the present","tm.empty":"The timeline is boringly intact. Nothing to undo.","tm.warp":"TEMPORAL DISPLACEMENT IN PROGRESS","readout.alt":"alt {alt} km","menu.open":"Menu","menu.daylight":"Eternal daylight","menu.sound":"Sound","time.label":"Time speed (Space = pause)","time.pause":"Pause","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 d","speed.3s":"1 mo","speed.0t":"1 game second per second (real time)","speed.1t":"1 game hour per second","speed.2t":"1 game day per second","speed.3t":"1 game month per second","speed.0":"real time","speed.1":"1 hour per second","speed.2":"1 day per second","speed.3":"1 month per second","time.clock":"T+{t}","log.speed":"Time flows at <b>{n}</b>.","log.paused":"Time <b>frozen</b>. Even the fires hold their breath.","log.tsunami":"Tsunami hits <b>{city}</b> — {runup} m wave, <b>{n}</b> drowned","log.ice":"Ice moon shatters over {where} — <b>{vol}</b> of meltwater, sea level heading to <b>{sea}</b>","log.boil":"Heat lance boils {where} — <b>{vol}</b> of sea turns to steam, sea level heading to <b>{sea}</b>","log.boilLand":"The heat lance needs open water, Doctor.","log.seaHint":"The sea moves over hours of game time — speed up the clock to watch it","log.flooded":"<b>{city}</b> goes under — <b>{n}</b> drowned","log.steam":"Steam greenhouse: <b>{pct} %</b> of humanity will cook","log.plague":"☣ <b>{name}</b> released in <b>{city}</b> — patient zero is walking to the airport","log.plagueNobody":"Nobody to infect out here, Doctor. Aim at a city.","log.plagueSpread":"☣ Outbreak in <b>{city}</b> — arrived from {from}","log.plagueCity":"☣ <b>{city}</b> overwhelmed — hospitals have collapsed","log.plagueEnd":"☣ The plague has burnt out. <b>{n}</b> dead.","log.plagueHint":"☣ Plagues take game days — try 1 d or 1 mo per second in the menu"},e_={"num.million":"{n} miljoonaa","num.billion":"{n} miljardia","geo.N":"P","geo.S":"E","geo.E":"I","geo.W":"L","status.sub":"Planetaarinen tuhokonsoli","status.pop":"Maailman väkiluku","status.dead":"Uhrit","status.cities":"Menetetyt kaupungit","status.impacts":"Iskut","status.winter":"TÖRMÄYSTALVI KÄYNNISSÄ","status.sea":"Meri","status.sick":"Sairaat","ticker.tag":"KAAOSUUTISET","ticker.breaking":"TUOREIMMAT","tools.search":"Kohdekaupunki…","tools.sun":"Todellinen aurinko / ikuinen päivä","tools.sound":"Äänet päälle / pois","tools.home":"Takaisin kiertoradalle","tools.time":"Aikakone","tools.help":"Tehtävänanto","tools.lang":"In English","tab.asteroids":"Asteroidit","tab.ice":"Jää","tab.plagues":"Rutot","tab.oceans":"Keitä meret","tab.atmo":"Ilmakehä","tab.locked":"<b>{name}</b> on vielä laboratoriossa, tohtori. Toistaiseksi vain asteroideja.","detail.tune":"Säädä","detail.custom.name":"Mittatilauskappale","detail.custom.blurb":"Käsityönä viritetty maksimaaliseen kaaokseen.","detail.threat":"Uhka","detail.hint":"Laukaise klikkaamalla Maata","detail.hintTouch":"Laukaise napauttamalla Maata","threat.1":"Kiusa","threat.2":"Paikallinen","threat.3":"Kaupunki","threat.4":"Valtio","threat.5":"Sukupuutto","tune.diameter":"Halkaisija","tune.velocity":"Nopeus","tune.angle":"Kulma","tune.comp":"Koostumus","comp.stony":"Kivi","comp.iron":"Rauta","comp.comet":"Komeetta","comp.ice":"Jää","stat.energy":"Energia","stat.airburst":"Ilmaräjähdys","stat.airburstAlt":"{alt} km korkeudessa","stat.crater":"Kraatteri ⌀","stat.collapse":"Romahdus","stat.fire":"Tulimyrsky","stat.glass":"Lasit","stat.quake":"Järistys","stat.winter":"maailmanlaajuinen talvi tappaa ~{pct} %","stat.water":"Sulamisvesi","stat.sea":"Merenpinta","stat.boiled":"Höyrystyy","stat.scald":"Höyryvyöhyke","stat.steam":"höyrykasvihuone tappaa ~{pct} %","preset.spark.name":"Kipinä","preset.spark.blurb":"Kaunis tulipallo. Enimmäkseen vaaraton. Enimmäkseen.","preset.window.name":"Ikkunan­rikkoja","preset.window.blurb":"Räjähtää korkealla. Jokainen ikkuna 50 km:n säteellä.","preset.forest.name":"Metsän­kaataja","preset.forest.blurb":"Ilmaräjähdys, joka kaataa kaiken 2 000 km²:n alueelta.","preset.iron.name":"Rauta­piikki","preset.iron.blurb":"Liian tiheä hajotakseen. Jättää kraatterin.","preset.city.name":"Kaupungin­tappaja","preset.city.blurb":"Pyyhkii suurkaupungin. Pääsee otsikoihin.","preset.region.name":"Maakunta­murskain","preset.region.blurb":"Hävittää pienen valtion.","preset.country.name":"Mantereen­halkoja","preset.country.blurb":"Maailmanlaajuinen ilmastokatastrofi kaupan päälle.","preset.dino.name":"Dinosaurus­tappaja","preset.dino.blurb":"Toimi viimeksikin.","preset.wrecker.name":"Planeetta­murskain","preset.wrecker.blurb":"Mikään ei selviä. Eivät edes bakteerit.","preset.glacier.name":"Jäätikkö­pudotus","preset.glacier.blurb":"50 kilometrin jäävuori aurinkokunnan laidalta. Valtamerille pyöristysvirhe – mutta alku.","preset.berg.name":"Jäävuori­kuu","preset.berg.blurb":"Sulamisvettä tarpeeksi siirtämään jokaista rantaviivaa.","preset.europa.name":"Europan siru","preset.europa.blurb":"Lainattu Jupiterilta. Hyvästi, rannikkokaupungit.","preset.core.name":"Jääjättiläisen ydin","preset.core.blurb":"Jokaisen mantereen alangot muuttuvat mereksi.","preset.deluge.name":"Vedenpaisumus","preset.deluge.blurb":"Vain vuoret jäävät. Ota vene mukaan.","preset.kettle.name":"Vedenkeitin","preset.kettle.blurb":"Keittää lahden. Kalakeittoa koko rannikolle.","preset.cauldron.name":"Pata","preset.cauldron.blurb":"Valtion kokoinen meri muuttuu höyryksi.","preset.seaboil.name":"Merenkeitin","preset.seaboil.blurb":"Keittää kokonaisen meren pohjaa myöten. Laivaliikenteessä häiriöitä.","preset.oceanboil.name":"Valtameri­kattila","preset.oceanboil.blurb":"Kokonainen valtameren allas höyrystyy. Ilma muuttuu saunaksi.","preset.planetboil.name":"Planeetan­keitin","preset.planetboil.blurb":"Keittää kaikki valtameret kuiviin. Merenpohja näkee auringon.","cat.rock":"Asteroidit","cat.ice":"Jääkuut – nosta merenpintaa","cat.boil":"Lämpökeihäs – keitä meret","detail.ice":"{vol} vettä · meri {sea}","detail.boil":"Keittää {vol} · meri {sea}","detail.plague":"Tappaa {ifr} tartunnan saaneista · voi viedä {toll}","cat.plague":"Suunnittelijarutot – vapauta potilas nolla","tune.r0":"Tarttuvuus R₀","tune.ifr":"Tappavuus","tune.travel":"Matkailu","travel.0":"kotihiiri","travel.1":"työmatkalainen","travel.2":"kanta-asiakas","travel.3":"jet set","stat.toll":"Ennustettu uhriluku","preset.sniffles.name":"Nuha","preset.sniffles.blurb":"Flunssa, joka leviää kaikkialle. Lähinnä loukkaus.","preset.redcough.name":"Punayskä","preset.redcough.blurb":"Ilkeä influenssa, joka tappaa. Sairaalat täyttyvät.","preset.greyfever.name":"Harmaa kuume","preset.greyfever.blurb":"Joka seitsemäs sairastunut ei enää nouse.","preset.nightbloom.name":"Yökukka","preset.nightbloom.blurb":"Leviää jokaisella lennolla. Lähes puolet sairaista kuolee.","preset.omega.name":"Omega­kanta","preset.omega.blurb":"Viimeinen tauti, jonka ihmiskunta koskaan saa.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % vertailukohdasta: {x}","cmp.0":"suuri tavanomainen pommi","cmp.1":"Hiroshiman pommi","cmp.2":"Tšeljabinskin ilmaräjähdys 2013","cmp.3":"Tunguskan tapahtuma 1908","cmp.4":"Tsar Bomba","cmp.5":"Krakataun purkaus 1883","cmp.6":"koko maailman ydinasearsenaali","cmp.7":"joukkosukupuuton lämmittely","cmp.8":"dinosaurusten tappaja","cmp.9":"pinnan sterilointi","cmp.10":"maankuoren uudelleensulatus","log.impact":"<b>{energy}</b> isku — {where}","log.airburst":"<b>{energy}</b> ilmaräjähdys — {where}","log.dead":"<b>{n}</b> kuollutta","log.none":"ei uhreja","log.winter":"Pöly ja noki pimentävät auringon. ~<b>{pct} %</b> eloonjääneistä menehtyy.","log.dayOn":"Ikuinen päivä kytketty.","log.dayOff":"Todellinen aurinko palautettu.","log.rewound":"Aikajana palautettu hetkeen: <b>{label}</b>.","where.near":"{d} km päässä kaupungista {city}","ocean.pacific":"Tyynimeri","ocean.atlantic":"Atlantti","ocean.indian":"Intian valtameri","ocean.arctic":"Pohjoinen jäämeri","ocean.southern":"Eteläinen jäämeri","ocean.med":"Välimeri","ocean.open":"avomeri","help.title":"Tehtävänanto","help.p1":"Valitse törmäyskappale ja klikkaa tai napauta mitä tahansa kohtaa Maapallolla. Kraatterit, palavat kaupungit ja rauniot jäävät pysyviksi. Zoomaa katutasolle ihailemaan kättesi jälkiä.","help.c1":"<b>Vedä</b> — pyöritä maapalloa","help.c2":"<b>Rulla / nipistys</b> — zoomaa katutasolle asti","help.c3":"<b>Oikea veto / Ctrl-veto / kahden sormen kierto</b> — kierrä ja kallista","help.c4":"<b>1–9</b> — valitse kappale · <b>Q/E R/F N</b> — kierrä, kallista, pohjoinen ylös","help.c5":"<b>Osoita</b> — esikatsele kraatteri (punainen), romahdus (oranssi), tulimyrsky (keltainen) ja lasivauriot (sininen)","help.c6":"<b>Z · X · C · V</b> — asteroidit, <b>jääkuut</b> (nostavat merenpintaa), <b>lämpökeihäs</b> (keittää meret) ja <b>suunnittelijarutot</b> (napauta kaupunkia). Meret ja rutot etenevät tuntien ja päivien kuluessa: nopeuta aikaa (1 h · 1 vrk · 1 kk sekunnissa)","help.note":"Fysiikka: yksinkertaistettu Collins ym. (2005) -törmäysskaalaus ja paineaallon kuutiojuuriskaalaus. Väkiluvut ovat arvioita.","help.go":"Aloitetaan kaaos","tm.title":"Aikakone","tm.model":"KRONOSIIRTOMOOTTORI MK.III","tm.desc":"Tohtorikin katuu joskus kraatteria. Valitse hetki aikajanalta, niin Aikakone tekee kaiken sen jälkeisen tapahtumattomaksi. Vain sinä muistat.","tm.timeline":"Aikajana","tm.pristine":"Koskematon Maa","tm.entry":"#{n} · {where}","tm.target":"Määränpää: {label}","tm.before":"ennen iskua #{n}","tm.engage":"Käynnistä","tm.cancel":"Pysy nykyhetkessä","tm.empty":"Aikajana on tylsän ehjä. Ei mitään peruttavaa.","tm.warp":"AJALLINEN SIIRTYMÄ KÄYNNISSÄ","readout.alt":"kork. {alt} km","menu.open":"Valikko","menu.daylight":"Ikuinen päivä","menu.sound":"Äänet","time.label":"Ajan nopeus (välilyönti = tauko)","time.pause":"Tauko","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 vrk","speed.3s":"1 kk","speed.0t":"1 pelisekunti sekunnissa (reaaliaika)","speed.1t":"1 pelitunti sekunnissa","speed.2t":"1 pelivuorokausi sekunnissa","speed.3t":"1 pelikuukausi sekunnissa","speed.0":"reaaliajassa","speed.1":"tunnin sekunnissa","speed.2":"vuorokauden sekunnissa","speed.3":"kuukauden sekunnissa","time.clock":"T+{t}","log.speed":"Aika kulkee <b>{n}</b>.","log.paused":"Aika <b>pysäytetty</b>. Liekitkin pidättävät henkeään.","log.tsunami":"Tsunami iskee: <b>{city}</b> — {runup} m aalto, <b>{n}</b> hukkunutta","log.ice":"Jääkuu hajoaa: {where} — <b>{vol}</b> sulamisvettä, merenpinta kohti <b>{sea}</b>","log.boil":"Lämpökeihäs keittää: {where} — <b>{vol}</b> merta höyrystyy, merenpinta kohti <b>{sea}</b>","log.boilLand":"Lämpökeihäs tarvitsee avovettä, tohtori.","log.seaHint":"Meri liikkuu pelituntien kuluessa – nopeuta kelloa nähdäksesi sen","log.flooded":"Veden alle: <b>{city}</b> — <b>{n}</b> hukkunutta","log.steam":"Höyrykasvihuone: <b>{pct} %</b> ihmiskunnasta kypsyy","log.plague":"☣ <b>{name}</b> vapautettu: <b>{city}</b> — potilas nolla kävelee lentokentälle","log.plagueNobody":"Täällä ei ole ketään tartutettavaa, tohtori. Tähtää kaupunkiin.","log.plagueSpread":"☣ Taudinpurkaus: <b>{city}</b> — tartunta tuli kaupungista {from}","log.plagueCity":"☣ <b>{city}</b> on romahtanut — sairaalat eivät enää toimi","log.plagueEnd":"☣ Rutto on hiipunut. Kuolleita <b>{n}</b>.","log.plagueHint":"☣ Rutto etenee pelipäivissä – kokeile valikosta 1 vrk tai 1 kk sekunnissa"},n_={en:wh,fi:e_},Eh="drchaos.lang",Th=new Set;function i_(){try{const i=localStorage.getItem(Eh);if(i==="en"||i==="fi")return i}catch{}return typeof navigator<"u"&&navigator.language?.toLowerCase().startsWith("fi")?"fi":"en"}let wa=i_();function ls(){return wa}function a_(i){if(i!==wa){wa=i;try{localStorage.setItem(Eh,i)}catch{}typeof document<"u"&&(document.documentElement.lang=i,kh()),Th.forEach(t=>t(i))}}function Ah(i){Th.add(i)}function tt(i,t){const e=n_[wa][i]??wh[i]??i;return t?Rh(e,t):e}function Rh(i,t){return i.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e)}const Ch=()=>wa==="fi"?"fi-FI":"en-US";function Pe(i){return Math.round(i).toLocaleString(Ch())}function de(i,t=1){return i.toLocaleString(Ch(),{minimumFractionDigits:t,maximumFractionDigits:t})}function vn(i){const t=Math.abs(i);return t>=1e9?tt("num.billion",{n:de(i/1e9,t>=1e10?0:1)}):t>=1e6?tt("num.million",{n:de(i/1e6,t>=1e7?0:1)}):t>=1e4?Pe(Math.round(i/1e3)*1e3):Pe(i)}function Ph(i,t){const e=i>=0?tt("geo.N"):tt("geo.S"),n=t>=0?tt("geo.E"):tt("geo.W");return`${de(Math.abs(i),3)}°${e} ${de(Math.abs(t),3)}°${n}`}function kh(i=document){i.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=tt(t.dataset.i18n)}),i.querySelectorAll("[data-i18n-html]").forEach(t=>{t.innerHTML=tt(t.dataset.i18nHtml)}),i.querySelectorAll("[data-i18n-title]").forEach(t=>{t.title=tt(t.dataset.i18nTitle),t.setAttribute("aria-label",t.title)}),i.querySelectorAll("[data-i18n-placeholder]").forEach(t=>{t.placeholder=tt(t.dataset.i18nPlaceholder)})}typeof document<"u"&&(document.documentElement.lang=wa);function s_(i){if(i<=1)return 0;let t=.9;for(let e=0;e<60;e++)t=1-Math.exp(-i*t);return t}const r_=i=>s_(i.r0)*i.ifr,o_=300,l_=12;class c_{constructor(t){this.pop=t;const e=t.cities.reduce((a,s)=>a+s.pop0,0);this.nodes=t.cities.map(a=>({city:a,ruralShare:a.pop0/e}));const n=this.nodes.length;this.s=new Float64Array(n).fill(1),this.e=new Float64Array(n),this.i=new Float64Array(n),this.r=new Float64Array(n),this.dead=new Float64Array(n),this.firstAt=new Float64Array(n).fill(-1),this.wave0=new Float64Array(n),this.W=new Float32Array(n*n);for(let a=0;a<n;a++){let s=0;for(let r=0;r<n;r++){if(r===a)continue;const o=this.nodes[a].city,l=this.nodes[r].city,c=Math.acos(Math.max(-1,Math.min(1,o.dir.dot(l.dir))))*Bt,h=Math.sqrt(o.pop0/1e6*(l.pop0/1e6))/Math.pow(c+300,.8),d=c<1e3?.05*(1-c/1e3)*Math.sqrt(l.pop0/1e6):0,u=h+d;this.W[a*n+r]=u,s+=u}for(let r=0;r<n;r++)this.W[a*n+r]/=s||1}}nodes;strain=null;s;e;i;r;dead;firstAt;totalDead=0;W;overwhelmed=new Set;wave0;clock=0;onSpread=()=>{};onOverwhelmed=()=>{};onBurnout=()=>{};get active(){return this.strain!==null&&this.infectedPersons()>=1}N(t){return this.nodes[t].city.alive+this.pop.ruralAlive*this.nodes[t].ruralShare}infectedPersons(){let t=0;for(let e=0;e<this.nodes.length;e++)t+=(this.e[e]+this.i[e])*this.N(e);return t}citiesReached(){let t=0;for(const e of this.firstAt)e>=0&&t++;return t}levels(t){return{sick:this.e[t]+this.i[t],dead:this.dead[t]/Math.max(1,this.dead[t]+this.N(t))}}nearest(t,e=1500){let n=-1,a=1/0;return this.nodes.forEach((s,r)=>{const o=s.city.dir,l=Math.acos(Math.max(-1,Math.min(1,o.x*t.x+o.y*t.y+o.z*t.z)))*Bt;l<a&&s.city.alive>1e3&&(a=l,n=r)}),a<=e?n:-1}release(t,e,n){this.active||this.newWave(),this.strain={...t};const a=this.N(e),s=Math.min(this.s[e],l_/Math.max(a,1));this.s[e]-=s,this.e[e]+=s,this.firstAt[e]<0&&(this.firstAt[e]=n,this.onSpread(this.nodes[e].city,null))}update(t,e){if(!this.strain||t<=0)return 0;this.clock+=t;let n=0;const a=Math.min(1800,Math.max(o_,t/24));for(;this.clock>=a;)this.clock-=a,n+=this.step(a,e);return this.infectedPersons()<1&&(this.strain=null,this.onBurnout()),n}step(t,e){const n=this.strain,a=this.nodes.length,s=t/3600,r=1/n.infectH,o=1/n.incubH,l=n.r0*r,c=.004+.06*n.travel,h=new Float64Array(a);for(let u=0;u<a;u++)h[u]=this.N(u);let d=0;for(let u=0;u<a;u++){if(h[u]<1)continue;let p=0,g=-1,v=0;const m=u*a;for(let R=0;R<a;R++){const N=this.W[m+R]*this.i[R];N>0&&(p+=N,N>v&&(v=N,g=R))}const f=this.dead[u]-this.wave0[u],b=f/Math.max(1,h[u]+f),y=1-.5*u_(.002,.03,b),_=l*y*((1-c)*this.i[u]+c*p);let P=Math.min(this.s[u],_*this.s[u]*s);const E=this.firstAt[u]>=0;if(!E){const R=P*h[u];R<1&&(Math.random()<R?P=Math.min(this.s[u],1/h[u]):P=0),P>0&&(this.firstAt[u]=e,this.onSpread(this.nodes[u].city,g>=0?this.nodes[g].city:null))}const A=this.e[u]*Math.min(1,o*s),C=this.i[u]*Math.min(1,r*s),S=C*n.ifr;this.s[u]-=P,this.e[u]+=P-A,this.i[u]+=A-C,this.r[u]+=C-S;const x=S*h[u];if(x>0){const R=this.nodes[u].city,N=R.alive/h[u];R.alive=Math.max(0,R.alive-x*N),this.pop.ruralAlive=Math.max(0,this.pop.ruralAlive-x*(1-N)),this.dead[u]+=x,this.totalDead+=x,d+=x;const F=1/Math.max(1e-9,1-S);this.s[u]*=F,this.e[u]*=F,this.i[u]*=F,this.r[u]*=F,!this.overwhelmed.has(u)&&this.dead[u]-this.wave0[u]>.1*(R.pop0+this.pop.ruralAlive*this.nodes[u].ruralShare)&&(this.overwhelmed.add(u),this.onOverwhelmed(R))}this.e[u]+this.i[u]<.25/h[u]&&E&&(this.r[u]+=this.e[u]+this.i[u],this.e[u]=this.i[u]=0)}return d}newWave(){for(let t=0;t<this.nodes.length;t++)this.s[t]=1,this.e[t]=0,this.i[t]=0,this.r[t]=0;this.firstAt.fill(-1),this.wave0.set(this.dead),this.overwhelmed.clear(),this.clock=0}reset(){this.strain=null,this.s.fill(1),this.e.fill(0),this.i.fill(0),this.r.fill(0),this.dead.fill(0),this.wave0.fill(0),this.firstAt.fill(-1),this.totalDead=0,this.overwhelmed.clear(),this.clock=0}serialize(){const t=e=>Array.from(e,n=>+n.toPrecision(7));return{st:this.strain,s:t(this.s),e:t(this.e),i:t(this.i),r:t(this.r),d:t(this.dead),f:Array.from(this.firstAt),t:this.totalDead,o:[...this.overwhelmed],w:t(this.wave0)}}restore(t){this.reset(),t&&(this.strain=t.st,this.s.set(t.s),this.e.set(t.e),this.i.set(t.i),this.r.set(t.r),this.dead.set(t.d),this.firstAt.set(t.f),this.totalDead=t.t,this.overwhelmed=new Set(t.o),t.w&&this.wave0.set(t.w))}}function u_(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}const h_={stony:3e3,iron:7800,comet:1e3,ice:917},d_={stony:60,iron:15,comet:130,ice:120},Lh=4184e12,Xa=19900;function _u(i){const t=h_[i.composition],e=i.diameterM,n=i.velocityKms*1e3,a=t*(4/3)*Math.PI*(e/2)**3,s=.5*a*n*n,r=s/Lh,o=r*1e3,l=e<d_[i.composition],c=i.composition==="iron"?.4:i.composition==="stony"?1:1.4,h=l?Math.min(60,50*Math.exp(-e/35)*c+2):0,d=Math.cbrt(o),u=S=>Math.sqrt(Math.max(0,S*S-h*h));let p=u(.65*d*(l?1.2:1)),g=u(3.2*d),v=u(.7*Math.pow(o,.41));const m=Math.max(.002*Math.cbrt(s)/1e3,.01),f=Math.log10(Math.max(r,1e-9)),b=yo((f-6)/3);v=v+(Xa-v)*Math.pow(b,1.3);const y=yo((f-8)/3);p=p+(Xa*.6-p)*y,g=Math.max(g,p*1.5);let _=0,P=0;if(!l){const R=Math.sin(Math.max(5,i.angleDeg)*Math.PI/180),F=1.161*Math.cbrt(t/2500)*Math.pow(e,.78)*Math.pow(n,.44)*Math.pow(9.81,-.22)*Math.cbrt(R)/1e3;P=F;const H=3.2;_=(F*1.25<H?F*1.25:1.17*Math.pow(F,1.13)/Math.pow(H,.13))/2}p=Math.min(p,Xa),v=Math.min(Math.max(v,_*1.5),Xa),g=Math.min(Math.max(g,p*1.2,v),Xa),p=Math.max(p,_*1.3);const E=.67*Math.log10(Math.max(s,1))-5.87,A=Math.min(900,90+60*Math.log10(1+r)),C=Math.min(.995,Math.pow(yo((f-4)/4.2),2));return{massKg:a,energyJ:s,energyMt:r,airburst:l,burstAltKm:h,craterR:_,transientKm:P,blastR:p,thermalR:v,lightR:g,fireballR:m,magnitude:E,fireLife:A,globalKill:C}}function yo(i){return Math.max(0,Math.min(1,i))}function f_(i,t){if(!t||i.airburst||i.transientKm<=0)return{K:0,cap:0,reach:0};const e=i.transientKm*Math.cbrt(2500/1e3),n=Math.min(e/3,4)*1e3,a=e/2,s=n/2*a,r=n/2,o=Math.min(2e4,2.2*s/.5);return{K:s,cap:r,reach:o}}const xu=[5e-4,.015,.5,12,50,200,3e3,1e5,1e8,1e10,1/0];function p_(i){for(let t=0;t<xu.length;t++){const e=xu[t];if(i<=e*1.5){const n=tt(`cmp.${t}`),a=i/e;return a>.67||!isFinite(e)?tt("cmp.approx",{x:n}):tt("cmp.pct",{pct:de(a*100,a<.1?1:0),x:n})}}return""}function m_(i){return i.globalKill>.2?5:i.blastR>60||i.globalKill>.01?4:i.blastR>4?3:i.blastR>.5||i.lightR>5?2:1}function as(i){return i<.001?`${de(i*1e6,1)} t TNT`:i<1?`${de(i*1e3,1)} kt TNT`:i<1e3?`${de(i,1)} Mt TNT`:i<1e6?`${de(i/1e3,1)} Gt TNT`:i<1e9?`${de(i/1e6,i<1e7?1:0)} Tt TNT`:`${de(i/1e9,1)} Pt TNT`}function sa(i){return i<=0?"—":i<1?`${Pe(i*1e3)} m`:i<100?`${de(i,1)} km`:`${Pe(i)} km`}function tr(i){if(i<1e3)return`${Pe(i)} m`;const t=i/1e3;return`${de(t,Number.isInteger(+t.toFixed(1))?0:1)} km`}const Ka={diameterM:1,composition:"comet",velocityKms:0,angleDeg:90},bl=[{id:"spark",kind:"rock",spec:{diameterM:8,composition:"stony",velocityKms:18,angleDeg:45}},{id:"window",kind:"rock",spec:{diameterM:20,composition:"stony",velocityKms:19,angleDeg:20}},{id:"forest",kind:"rock",spec:{diameterM:55,composition:"stony",velocityKms:15,angleDeg:40}},{id:"iron",kind:"rock",spec:{diameterM:50,composition:"iron",velocityKms:13,angleDeg:60}},{id:"city",kind:"rock",spec:{diameterM:150,composition:"stony",velocityKms:20,angleDeg:45}},{id:"region",kind:"rock",spec:{diameterM:450,composition:"stony",velocityKms:20,angleDeg:45}},{id:"country",kind:"rock",spec:{diameterM:1500,composition:"stony",velocityKms:20,angleDeg:45}},{id:"dino",kind:"rock",spec:{diameterM:1e4,composition:"stony",velocityKms:20,angleDeg:60}},{id:"wrecker",kind:"rock",spec:{diameterM:1e5,composition:"stony",velocityKms:25,angleDeg:70}},{id:"glacier",kind:"ice",spec:{diameterM:5e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"berg",kind:"ice",spec:{diameterM:15e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"europa",kind:"ice",spec:{diameterM:4e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"core",kind:"ice",spec:{diameterM:9e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"deluge",kind:"ice",spec:{diameterM:18e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"kettle",kind:"boil",spec:{diameterM:6e4,composition:"ice",velocityKms:0,angleDeg:90},depthM:100},{id:"cauldron",kind:"boil",spec:{diameterM:6e5,composition:"ice",velocityKms:0,angleDeg:90},depthM:500},{id:"seaboil",kind:"boil",spec:{diameterM:2e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:3e3},{id:"oceanboil",kind:"boil",spec:{diameterM:6e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:4e3},{id:"planetboil",kind:"boil",spec:{diameterM:2e7,composition:"ice",velocityKms:0,angleDeg:90},depthM:11e3},{id:"sniffles",kind:"plague",spec:Ka,strain:{r0:2.5,ifr:.001,travel:.35,incubH:12,infectH:36}},{id:"redcough",kind:"plague",spec:Ka,strain:{r0:4,ifr:.02,travel:.5,incubH:10,infectH:30}},{id:"greyfever",kind:"plague",spec:Ka,strain:{r0:6,ifr:.15,travel:.6,incubH:8,infectH:24}},{id:"nightbloom",kind:"plague",spec:Ka,strain:{r0:9,ifr:.45,travel:.8,incubH:6,infectH:20}},{id:"omega",kind:"plague",spec:Ka,strain:{r0:14,ifr:.9,travel:1,incubH:4,infectH:16}}],ja=i=>bl.filter(t=>t.kind===i);function g_(i){return{diameterM:Math.round(Math.min(400,Math.max(60,i*.002))),composition:"ice",velocityKms:12,angleDeg:30}}const v_=1335e6,__=1e12*(226e4+4186*85);function Mu(i,t,e=0,n){if(i==="plague")return{kind:i,waterKm3:0,massKg:0,energyJ:0,energyMt:0,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:0,lightR:0,fireballR:0,magnitude:0,fireLife:0,globalKill:0,toll:n?r_(n):0};if(i==="ice")return{..._u(g_(t.diameterM)),kind:i,waterKm3:Math.PI/6*(t.diameterM/1e3)**3*.917};if(i==="boil"){const a=t.diameterM/2e3,s=Math.min(v_,Math.PI*a*a*(e/1e3)*(a>500?.7:1)),r=s*__,o=Math.min(.995,Math.pow(s/2e8,.8));return{kind:i,waterKm3:-s,massKg:s*1e12,energyJ:r,energyMt:r/Lh,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:a,lightR:a*1.3,fireballR:0,magnitude:0,fireLife:3600*(2+Math.log10(1+s)*.6),globalKill:o}}return{..._u(t),kind:i,waterKm3:0}}function x_(i,t){if(i.kind==="rock")return m_(i);if(i.kind==="plague"){const a=i.toll??0;return a<1e-4?1:a<.01?2:a<.1?3:a<.5?4:5}const e=Math.abs(t),n=e<.5?1:e<5?2:e<50?3:e<500?4:5;return Math.max(n,i.globalKill>.2?5:i.globalKill>.01?4:1)}const So=i=>tt(`preset.${i}.name`),yu=i=>tt(`preset.${i}.blurb`),M_=.2,y_=2.2,S_=.55;class b_{constructor(t,e){this.pop=t,this.onHit=e}pending=[];seaLevel=()=>0;async onImpact(t){if(t.tsuK<=0)return;const e=je(t.lat,t.lon,1),n=[];for(const a of this.pop.cities){const s=Math.acos(Math.max(-1,Math.min(1,e.dot(a.dir))))*Bt;if(s>t.tsuReach||s<t.blastR*.5)continue;const r=y_*Math.min(t.tsuK/Math.max(s,.5),t.tsuCap);r<1||n.push(this.exposure(a,r).then(o=>{o<=0||this.pending.push({impactId:t.id,city:a,at:t.t0+s/M_,frac:Math.min(.95,o*S_),runup:r})}).catch(()=>{}))}await Promise.all(n)}async exposure(t,e){const n=Math.max(t.radiusKm,4),a=Math.cos(t.lat*Math.PI/180),s=Math.max(6,Math.min(11,Math.floor(Math.log2(40075*a/(2.6*n))))),r=await yh(t.lat,t.lon,s),o=this.seaLevel(),l=14;let c=0,h=0,d=0;for(let u=0;u<l;u++)for(let p=0;p<l;p++){const g=u/(l-1)*2-1,v=p/(l-1)*2-1,m=Math.hypot(g,v);if(m>1.25)continue;const f=t.lat+v*n*1.25/111.2,b=t.lon+g*n*1.25/(111.2*Math.max(.05,a)),y=Sh(r,f,b);if(y<o-3||y===0&&o>=0){d++;continue}m>1||(c++,y<o+e&&h++)}return d===0||c===0?0:h/c}update(t,e){if(this.pending.length)for(this.pending.sort((n,a)=>n.at-a.at);this.pending.length&&this.pending[0].at<=t;){const n=this.pending.shift(),a=e(n.impactId);if(!a)continue;const s=Math.round(n.city.alive*n.frac);n.city.alive-=s,a.tsunamiHits={...a.tsunamiHits??{},[n.city.name]:n.frac},s>0&&this.onHit(n.city,s,n.runup,a)}}clear(){this.pending=[]}}const Dh=51e7,w_=1335e6,E_=[[-11e3,-7e3,.2],[-7e3,-6e3,1.1],[-6e3,-5e3,16.3],[-5e3,-4e3,23.3],[-4e3,-3e3,13.8],[-3e3,-2e3,4.6],[-2e3,-1e3,3],[-1e3,-200,3],[-200,-100,1.5],[-100,0,4],[0,100,3.5],[100,200,3.5],[200,500,6.5],[500,1e3,7.4],[1e3,2e3,4.5],[2e3,3e3,2.2],[3e3,4e3,1.1],[4e3,5e3,.4],[5e3,6e3,.08],[6e3,9e3,.02]],ma=-11e3,Ih=9e3,ca=5;function T_(i){let t=0;for(const[e,n,a]of E_)t+=a*Math.min(1,Math.max(0,(i-e)/(n-e)));return t/100}const ga=(Ih-ma)/ca+1,Je=new Float64Array(ga);{const i=(0-ma)/ca,t=n=>Dh*T_(n)*(ca/1e3);for(let n=i+1;n<ga;n++)Je[n]=Je[n-1]+t(ma+(n-.5)*ca);for(let n=i-1;n>=0;n--)Je[n]=Je[n+1]-t(ma+(n+.5)*ca);const e=w_/-Je[0];for(let n=0;n<ga;n++)Je[n]*=e}function Za(i){if(i<=Je[0])return ma;if(i>=Je[ga-1])return Ih+(i-Je[ga-1])/Dh*1e3;let t=0,e=ga-1;for(;e-t>1;){const n=t+e>>1;Je[n]<=i?t=n:e=n}return ma+(t+(i-Je[t])/(Je[e]-Je[t]))*ca}const bo=[[0,0],[10,.11],[50,.25],[100,.33],[200,.45],[500,.68],[1e3,.84],[2e3,.95],[3e3,.99],[5e3,1]];function Su(i){if(i<=0)return 0;for(let t=1;t<bo.length;t++){const[e,n]=bo[t];if(i<=e){const[a,s]=bo[t-1];return s+(n-s)*(i-a)/(e-a)}}return 1}const A_=2*3600;class R_{targetKm3=0;currentKm3=0;level=0;get targetLevel(){return Za(this.targetKm3)}get settling(){return this.targetKm3!==this.currentKm3}add(t){this.targetKm3+=t}snap(t=this.targetKm3){this.targetKm3=t,this.currentKm3=t,this.level=Za(t)}update(t){if(t<=0||this.currentKm3===this.targetKm3)return;const e=this.targetKm3-this.currentKm3,n=this.currentKm3+e*(1-Math.exp(-t/A_));this.currentKm3=Math.abs(this.targetKm3-n)<Math.max(1,Math.abs(this.targetKm3)*.005)?this.targetKm3:n,this.level=Za(this.currentKm3)}}function An(i){const t=i>.005?"+":i<-.005?"−":"±",e=Math.abs(i),n=e>=1e3?`${de(e/1e3,1)} km`:e>=10?`${Pe(e)} m`:e>=.1?`${de(e,1)} m`:`${Pe(e*100)} cm`;return`${t}${n}`}const bu=.5,Hs=.5;class hr{constructor(t,e){this.pop=t,this.onFlooded=e}samples=new Map;coastal=new Set;loading=!1;applied=new Map;ruralLevel=0;underwater=new Set;load(){if(!this.loading){this.loading=!0;for(const t of this.pop.cities)this.sampleCity(t).then(e=>{e.length&&this.samples.set(t.name,e)}).catch(()=>{})}}async sampleCity(t){const e=await yh(t.lat,t.lon,8),n=Math.max(t.radiusKm,3),a=Math.max(.05,Math.cos(t.lat*Math.PI/180)),s=[],r=11;let o=0;for(let l=0;l<r;l++)for(let c=0;c<r;c++){const h=l/(r-1)*2-1,d=c/(r-1)*2-1,u=h*h+d*d;if(u>2.25)continue;const p=Sh(e,t.lat+d*n/111.2,t.lon+h*n/(111.2*a));if(p<-3||p===0){o++;continue}u<=1&&s.push(p)}return o>0&&this.coastal.add(t),Float32Array.from(s).sort()}static below(t,e){let n=0,a=t.length;for(;n<a;){const s=n+a>>1;t[s]<e?n=s+1:a=s}return n/t.length}update(t){if(Math.abs(t)>=Hs&&this.load(),t<Hs)return 0;let e=0;for(const n of this.pop.cities){const a=this.samples.get(n.name);if(!a)continue;const s=this.applied.get(n.name)??0;if(t<s+Hs)continue;const r=hr.below(a,s),o=hr.below(a,t);if(this.applied.set(n.name,t),o<=r||n.alive<1)continue;const l=Math.round(n.alive*((o-r)/Math.max(.05,1-r))*bu);n.alive-=l,e+=l,o>=.5&&!this.underwater.has(n.name)&&(this.underwater.add(n.name),this.onFlooded(n,Math.round(n.pop0-n.alive)))}if(t>=this.ruralLevel+Hs){const n=Su(this.ruralLevel),a=Su(t),s=Math.round(this.pop.ruralAlive*((a-n)/Math.max(.05,1-n))*bu);this.pop.ruralAlive-=s,e+=s,this.ruralLevel=t}return e}reset(){this.applied.clear(),this.underwater.clear(),this.ruralLevel=0}serialize(){return{r:this.ruralLevel,c:Object.fromEntries(this.applied),u:[...this.underwater]}}restore(t){this.ruralLevel=t.r??0,this.applied=new Map(Object.entries(t.c??{})),this.underwater=new Set(t.u??[])}}let qa=null;function Xl(){if(qa)return qa;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,240,210,0.85)"),e.addColorStop(.4,"rgba(255,170,80,0.3)"),e.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),qa=new rv(i),qa.colorSpace=Ce,qa}function C_(i,t,e){const n=new ie({side:Be,transparent:!0,blending:tn,depthWrite:!1,uniforms:{uSunDir:i,uCamAlt:t,uDayAlways:e},vertexShader:`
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
      varying vec3 vN; varying vec3 vWN; varying vec3 vWP;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 viewDir = normalize(vWP - cameraPosition);
        float x = dot(normalize(vWN), viewDir); // 0 at the shell's silhouette, grows inward
        float rim = pow(smoothstep(0.0, 0.32, x), 2.2) * 1.2 + 0.0 * vN.x;
        float day = uDayAlways > 0.5 ? 1.0 : smoothstep(-0.35, 0.35, dot(vWN, uSunDir));
        vec3 col = mix(vec3(0.02, 0.03, 0.08), vec3(0.3, 0.55, 1.0), day);
        float fade = smoothstep(80.0, 1200.0, uCamAlt);
        gl_FragColor = vec4(col * rim * 1.4 * fade, 1.0);
        #include <colorspace_fragment>
      }`}),a=new Se(new Vl(Bt*1.028,128,64),n);return a.renderOrder=1,a}function P_(i=6e3){const t=new Float32Array(i*3),e=new Float32Array(i*3),n=new k,a=new Et;for(let l=0;l<i;l++){n.randomDirection().multiplyScalar(2e6),t.set([n.x,n.y,n.z],l*3);const c=Math.random();a.setHSL(c<.7?.6:.08,.4*Math.random(),.6+.4*Math.random());const h=Math.pow(Math.random(),3)*1.2+.15;e.set([a.r*h,a.g*h,a.b*h],l*3)}const s=new ge;s.setAttribute("position",new Jt(t,3)),s.setAttribute("color",new Jt(e,3));const r=new ie({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:1}},vertexShader:`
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
      }`}),o=new Tr(s,r);return o.frustumCulled=!1,o}function k_(i){return new ie({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uAge:{value:0},uScale:{value:1},uPxScale:{value:800},uSun:{value:1},uFade:{value:1}},vertexShader:`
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
      uniform float uSun, uFade;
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
          c = vec4(vec3(2.5, 0.9, 0.2) * glow, soft * glow);
        }
        c.a *= uFade;
        gl_FragColor = c;
        #include <colorspace_fragment>
      }`})}const L_=new k(0,1,0),Ti=1.3,wu=2.6;class Eu{constructor(t,e,n,a="heat"){this.radiusKm=e,this.onImpact=n,this.tint=a,this.up=t.clone().normalize(),this.group.position.copy(t),this.mat=new ie({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uA:{value:0},uBio:{value:a==="bio"?1:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uA, uBio; varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          float across = abs(vUv.x - 0.5) * 2.0;           // cylinder wraps u around
          float edge = 1.0 - smoothstep(0.0, 1.0, abs(across - 0.5) * 2.0);
          float fade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.6, 1.0, vUv.y));
          vec3 c = mix(vec3(3.0, 0.9, 0.25), vec3(3.0, 2.6, 2.0), edge);
          c = mix(c, mix(vec3(0.6, 2.6, 0.4), vec3(1.8, 3.0, 1.6), edge), uBio);
          gl_FragColor = vec4(c * edge * fade * uA, edge * fade * uA);
          #include <colorspace_fragment>
        }`});const s=new Ar(1,1,1,24,1,!0);s.translate(0,.5,0),this.core=new Se(s,this.mat),this.core.quaternion.copy(new Zn().setFromUnitVectors(L_,this.up)),this.group.add(this.core),this.glow=new zl(new Er({map:Xl(),color:a==="bio"?new Et(.8,2.6,.6):new Et(3,1.6,.7),blending:tn,depthWrite:!1,transparent:!0})),this.group.add(this.glow)}group=new jn;duration=Ti;done=!1;t=0;mat;core;glow;up;get progress(){return this.done?1:Math.min(1,this.t/Ti)}update(t,e,n){this.t+=t;const a=n.position.distanceTo(this.group.position),s=Math.max(Math.min(this.radiusKm*.04,60),a*(this.tint==="bio"?.0022:.004)),r=this.t<Ti?.25+.5*(this.t/Ti)+.15*Math.sin(this.t*40):Math.max(0,1-(this.t-Ti)/wu);this.mat.uniforms.uA.value=r;const o=Math.max(3e3,a*2);return this.core.scale.set(s,o,s),this.glow.scale.setScalar(s*(6+3*Math.sin(this.t*25))*Math.min(1,r*1.5)),this.glow.position.copy(this.up).multiplyScalar(s*.5),!this.done&&this.t>=Ti&&(this.done=!0,this.onImpact()),this.t<Ti+wu}dispose(){this.group.removeFromParent(),this.core.geometry.dispose(),this.mat.dispose(),this.glow.material.dispose()}}const sn=512,zn=256;class D_{texture;data=new Uint8Array(sn*zn*4);sick=new Float32Array(sn*zn);dead=new Float32Array(sn*zn);reach=new Float32Array(sn*zn);dirty=!1;constructor(){this.texture=new Oi(this.data,sn,zn,Oe,yn),this.texture.magFilter=this.texture.minFilter=Le,this.texture.wrapS=ts,this.texture.needsUpdate=!0}update(t){this.sick.fill(0),this.dead.fill(0),this.reach.fill(0);let e=!1;if(t.nodes.forEach((n,a)=>{const s=t.levels(a);if(s.sick<1e-6&&s.dead<1e-4)return;e=!0;const r=Math.min(1,Math.sqrt(s.sick)*2.4),o=Math.min(1,Math.sqrt(s.dead)*1.5),l=(140+75*Math.sqrt(n.city.pop0/1e6))*1.9,{lat:c,lon:h}=n.city,d=l/111.2*(zn/180),u=l/(111.2*Math.max(.15,Math.cos(c*Math.PI/180)))*(sn/360),p=(c+90)/180*zn,g=(h+180)/360*sn;for(let v=Math.floor(p-d);v<=Math.ceil(p+d);v++)if(!(v<0||v>=zn))for(let m=Math.floor(g-u);m<=Math.ceil(g+u);m++){const f=(m-g)/u,b=(v-p)/d,y=f*f+b*b;if(y>1)continue;const _=1-Math.sqrt(y),P=y*3.61,E=P<1?(1-P)*(1-P):0,A=(m%sn+sn)%sn,C=v*sn+A;this.sick[C]=Math.max(this.sick[C],r*E),this.dead[C]=Math.max(this.dead[C],o*E),this.reach[C]=Math.max(this.reach[C],Math.min(1,r*3+.25*Math.min(1,r*20))*_)}}),!(!e&&!this.dirty)){for(let n=0;n<sn*zn;n++)this.data[n*4]=this.sick[n]*255,this.data[n*4+1]=this.dead[n]*255,this.data[n*4+2]=this.reach[n]*255;this.texture.needsUpdate=!0,this.dirty=e}}}class I_{group=new jn;arcs=[];add(t,e,n){const s=new Float32Array(192),r=new Float32Array(64),o=t.clone().normalize(),l=e.clone().normalize(),c=Math.acos(Math.max(-1,Math.min(1,o.dot(l)))),h=Math.min(700,c*Bt*.1),d=new k;for(let v=0;v<64;v++){const m=v/63,f=Math.sin(c)||1;d.copy(o).multiplyScalar(Math.sin((1-m)*c)/f).addScaledVector(l,Math.sin(m*c)/f).normalize(),d.multiplyScalar(Bt+5+h*4*m*(1-m)),s.set([d.x,d.y,d.z],v*3),r[v]=m}const u=new ge;u.setAttribute("position",new Jt(s,3)),u.setAttribute("aT",new Jt(r,1));const p=new ie({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uAge:{value:0}},vertexShader:`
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
        }`}),g=new av(u,p);for(g.frustumCulled=!1,this.group.add(g),this.arcs.push({line:g,mat:p,born:n});this.arcs.length>40;)this.remove(0)}remove(t){const e=this.arcs[t];e.line.removeFromParent(),e.line.geometry.dispose(),e.mat.dispose(),this.arcs.splice(t,1)}update(t){for(let e=this.arcs.length-1;e>=0;e--){const n=t-this.arcs[e].born;this.arcs[e].mat.uniforms.uAge.value=n,n>7&&this.remove(e)}}clear(){for(;this.arcs.length;)this.remove(0)}}const U_=new k(0,1,0),Vs=160;class N_{constructor(t,e,n,a,s,r){this.burstAltKm=e,this.diameterM=n,this.onImpact=r;const o=t.clone().normalize(),l=s.position.distanceTo(t),c=Math.min(14e3,Math.max(25,l*.9)),h=new k().setFromMatrixColumn(s.matrixWorld,0),d=h.addScaledVector(o,-h.dot(o));d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize().applyAxisAngle(o,(Math.random()-.5)*1.2).multiplyScalar(Math.random()<.5?-1:1);const u=(35+Math.random()*20)*(Math.PI/180),p=o.clone().multiplyScalar(Math.cos(u)).addScaledVector(d,Math.sin(u)).normalize();this.end=t.clone().addScaledVector(o,e),this.start=this.end.clone().addScaledVector(p,c),this.dir=this.end.clone().sub(this.start).normalize(),this.duration=1.5+.45*Math.log10(c/25+1),this.origin=t.clone(),this.group.position.copy(this.origin);const g=a==="ice"||a==="comet"?new Et(.6,.8,1):a==="iron"?new Et(.35,.33,.32):new Et(.3,.25,.2),v=new is(1,2),m=v.attributes.position;for(let y=0;y<m.count;y++){const _=new k().fromBufferAttribute(m,y);_.multiplyScalar(.75+Math.random()*.4),m.setXYZ(y,_.x,_.y,_.z)}v.computeVertexNormals(),this.rock=new Se(v,new lv({color:g,roughness:.95,emissive:new Et(.8,.25,.05),emissiveIntensity:0})),this.group.add(this.rock),this.glow=new zl(new Er({map:Xl(),color:new Et(3,2,1.2),blending:tn,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.trailMat=new ie({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uHeat:{value:0},uIce:{value:a==="ice"||a==="comet"?1:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uHeat, uIce; varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          float along = vUv.y;          // 1 at head, 0 at tail
          float across = abs(vUv.x - 0.5) * 2.0;
          float core = pow(along, 2.0) * (1.0 - smoothstep(0.0, 1.0, across));
          vec3 hot = mix(vec3(3.0, 1.4, 0.4), vec3(1.2, 2.2, 3.0), uIce);
          gl_FragColor = vec4(hot * core * uHeat, core * uHeat);
          #include <colorspace_fragment>
        }`});const f=new Ar(1,.05,1,16,1,!0);f.translate(0,-.5,0),this.trail=new Se(f,this.trailMat),this.group.add(this.trail);const b=new ge;b.setAttribute("position",new Jt(new Float32Array(Vs*3),3)),b.setAttribute("aAge",new Jt(this.smokeAge,1)),b.setAttribute("aSize",new Jt(new Float32Array(Vs),1)),b.setDrawRange(0,0),this.smokeMat=new ie({transparent:!0,depthWrite:!1,uniforms:{uPx:{value:800},uNow:{value:0}},vertexShader:`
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
        varying float vA;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = (1.0 - smoothstep(0.3, 1.0, d)) * exp(-vA / 25.0) * 0.35;
          gl_FragColor = vec4(vec3(0.75, 0.72, 0.7), a);
          #include <colorspace_fragment>
        }`}),this.smoke=new Tr(b,this.smokeMat),this.smoke.frustumCulled=!1,this.group.add(this.smoke)}group=new jn;rock;glow;trail;trailMat;smoke;smokeMat;smokeCount=0;smokeAge=new Float32Array(Vs);start;end;dir;t=0;duration;done=!1;origin;lastPuff=-1;get progress(){return this.done?1:Math.min(1,this.t/this.duration)}update(t,e,n,a){if(this.smokeMat.uniforms.uNow.value=e,this.smokeMat.uniforms.uPx.value=a,this.done)return e-this.lastPuff<60;this.t+=t;const s=Math.min(1,this.t/this.duration),r=s*s*(.6+.4*s),o=this.start.clone().lerp(this.end,r),l=o.clone().sub(this.origin),c=o.length()-Bt,h=n.position.distanceTo(o),d=this.diameterM/2e3,u=Math.max(d,h*.0035);this.rock.position.copy(l),this.rock.scale.setScalar(u),this.rock.rotation.x+=t*2,this.rock.rotation.y+=t*1.3;const p=1-Math.min(1,Math.max(0,(c-20)/120)),g=.15+.85*p;this.rock.material.emissiveIntensity=g*1.5,this.glow.position.copy(l),this.glow.scale.setScalar(u*(4+8*g));const v=new Zn().setFromUnitVectors(U_,this.dir.clone().negate());this.trail.position.copy(l),this.trail.quaternion.copy(v);const m=u*(6+40*p);if(this.trail.scale.set(u*.9,m,u*.9),this.trailMat.uniforms.uHeat.value=g,p>.05&&e-this.lastPuff>.03&&this.smokeCount<Vs){const f=this.smoke.geometry.attributes.position,b=this.smoke.geometry.attributes.aSize;f.setXYZ(this.smokeCount,l.x,l.y,l.z),this.smokeAge[this.smokeCount]=e,b.setX(this.smokeCount,Math.max(d*3,u*1.2)),this.smokeCount++,f.needsUpdate=!0,b.needsUpdate=!0,this.smoke.geometry.attributes.aAge.needsUpdate=!0,this.smoke.geometry.setDrawRange(0,this.smokeCount),this.lastPuff=e}return s>=1&&(this.done=!0,this.lastPuff=e,this.rock.visible=this.glow.visible=this.trail.visible=!1,this.onImpact()),this.burstAltKm,!0}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry?.dispose(),e.material?.dispose?.()})}}function Uh(i){const t=Math.min(1500,Math.max(.8,25*Math.pow(Math.max(i,1e-7),.22))),e=t*(.3+.6*dr(12,50,t)+.2*dr(80,300,t));return{H:t,capR:e}}const F_=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Tu=F_?22:34,ci=5;let O_=0;class Nh{constructor(t,e,n,a,s){this.riseT=e,this.life=n,this.surface=s;const r=Math.random,{H:o,capR:l}=Uh(t);this.H=o*(.9+.2*r()),this.capR=l*(.88+.24*r()),this.riseT=e*(.8+.4*r()),this.capK=.8+.45*r(),this.stemK=.7+.65*r(),this.torK=.42+.1*r(),this.flare=1.5+1.4*r(),this.wind=r()*Math.PI*2,this.leanK=.05+.2*r(),this.seed=new k(r()*97,r()*97,r()*97);const c=new Ra(1,1,1);c.translate(0,.5,0);const h=()=>Array.from({length:ci},()=>new Xt);this.mat=new ie({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:Mn,uniforms:{uCam:{value:new k},uSize:{value:new k(1,1,1)},uOff:{value:new k},uMA:{value:h()},uMB:{value:h()},uMC:{value:h()},uMD:{value:h()},uMN:{value:1},uSteps:{value:Tu},uNoiseS:{value:1},uHot:{value:1},uSeed:{value:this.seed.clone()},uAge:{value:0},uSun:{value:new k(0,1,0)},uDay:{value:1},uDust:{value:a?new k(.74,.76,.8):new k(.4,.34,.29)}},vertexShader:`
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
        uniform vec4 uMA[${ci}], uMB[${ci}], uMC[${ci}], uMD[${ci}];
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
          if (B.w > 0.0) d = smin(d, max(length(q.xz) - B.w, abs(q.y) - D.z - cR * 0.03), cR * 0.1);
          // a fading cloud thins away
          return d + (1.0 - D.y) * cR * 0.5;
        }

        // size, cap and fade of the clouds here, blended by nearness (for density scale and shading)
        float gR, gCapY, gCT, gFade, gD;
        float density(vec3 p) {
          float d = 1e9;
          vec4 acc = vec4(0.0); float ws = 0.0;
          for (int i = 0; i < ${ci}; i++) {
            if (i >= uMN) break;
            // cheap bound first: the distance to the member's enclosing cylinder, if that's well clear of it
            vec4 A = uMA[i];
            float top = A.y + uMB[i].x + uMB[i].y * 1.4 + A.w * 0.3;
            float bound = max(length(p.xz - A.xz) - uMD[i].w, max(A.y - p.y, p.y - top));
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
              for (int k = 0; k < ${ci}; k++) {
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
        }`}),this.mesh=new Se(c,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}mesh;mat;H;capR;baseY=0;id=O_++;inv=new ee;frame=new ee;cam=new k;A=new Xt;B=new Xt;C=new Xt;D=new Xt;age=0;cR=1;leanL=0;capK;stemK;torK;flare;wind;leanK;seed;update(t,e,n,a){const s=this.mat.uniforms;this.age=t;const r=1-Math.exp(-t/this.riseT*2.2),o=1+.35*Math.max(0,t-this.riseT)/this.life,l=this.cR=this.capR*(.3+.7*r)*o,c=l*.36*this.capK,h=l*.5+(this.H-c-l*.5)*r,d=1-Math.min(1,Math.max(0,(t-this.life*.55)/(this.life*.45)));return this.A.set(0,0,0,l),this.B.set(h,c,l*.16*this.stemK,this.surface?l*1.15*dr(0,.6,r):0),this.leanL=l*this.leanK*r,this.C.set(Math.cos(this.wind)*this.leanL,Math.sin(this.wind)*this.leanL,this.torK,this.flare),this.D.set(Math.exp(-t/(this.riseT*.22)),d,this.H*.035,0),this.D.w=Math.max(l*1.3+this.leanL,this.B.w+l*.25),s.uSun.value.copy(n),s.uDay.value=a,this.mesh.parent.updateMatrixWorld(),this.frame.copy(this.mesh.parent.matrixWorld).multiply(new ee().makeTranslation(0,this.baseY,0)),this.inv.copy(this.frame).invert(),this.cam.copy(e.position).applyMatrix4(this.inv),this.draw([{c:this,p:new k}]),d>0}draw(t){const e=this.mat.uniforms,n=new k(1/0,1/0,1/0),a=new k(-1/0,-1/0,-1/0);let s=0;t.forEach(({c:h,p:d},u)=>{e.uMA.value[u].set(d.x,d.y,d.z,h.cR),e.uMB.value[u].copy(h.B),e.uMC.value[u].copy(h.C),e.uMD.value[u].copy(h.D);const p=Math.max(h.cR*1.3+Math.hypot(h.C.x,h.C.y),h.B.w+h.cR*.25);e.uMD.value[u].w=p,s=Math.max(s,h.D.x),n.min(new k(d.x-p,d.y,d.z-p)),a.max(new k(d.x+p,d.y+h.B.x+h.B.y*1.4+h.cR*.3,d.z+p))}),e.uMN.value=t.length,e.uHot.value=s,e.uSteps.value=Math.round(Math.min(64,Tu*(1+.25*(t.length-1))));const r=e.uSize.value.subVectors(a,n),o=e.uOff.value.set((n.x+a.x)/2,n.y,(n.z+a.z)/2);this.mesh.position.set(o.x,o.y+this.baseY,o.z),this.mesh.scale.copy(r),e.uNoiseS.value=this.cR*.32,e.uAge.value=this.age,e.uCam.value.copy(this.cam);const l=this.cam,c=l.x>n.x&&l.x<a.x&&l.z>n.z&&l.z<a.z&&l.y>n.y&&l.y<a.y;this.mat.side=c?Be:Mn,this.mat.depthTest=!c,this.mesh.visible=!0}static link(t){if(t.length<2)return;const e=[...t].sort((s,r)=>r.life-r.age-(s.life-s.age)||s.id-r.id),n=new Set,a=new k;for(const s of e){if(n.has(s))continue;n.add(s);const r=[{c:s,p:new k}];for(let o=!0;o&&r.length<ci;){o=!1;let l=null,c=1/0,h=new k;for(const d of e)if(!n.has(d)&&(a.setFromMatrixPosition(d.frame).applyMatrix4(s.inv),!(Math.abs(a.y)>Math.max(s.H,d.H))))for(const u of r){const p=Math.hypot(a.x-u.p.x,a.z-u.p.z);p<(u.c.cR+d.cR)*1.35+u.c.leanL+d.leanL&&p<c&&(l=d,c=p,h=a.clone())}l&&(n.add(l),r.push({c:l,p:h}),o=!0)}if(!(r.length<2)){for(const o of r){let l=Math.cos(s.wind)*o.c.leanL,c=Math.sin(s.wind)*o.c.leanL;for(const h of r){if(h===o)continue;const d=h.p.x-o.p.x,u=h.p.z-o.p.z,p=Math.hypot(d,u)||1,g=1-dr((o.c.cR+h.c.cR)*.7,(o.c.cR+h.c.cR)*1.35,p);l+=d/p*o.c.cR*.22*g,c+=u/p*o.c.cR*.22*g}o.c.C.x=l,o.c.C.y=c}s.draw(r);for(const o of r)o.c!==s&&(o.c.mesh.visible=!1)}}}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}}function dr(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}const B_=new k(0,1,0);class z_{constructor(t,e,n){this.r=e;const a=t.clone().normalize();this.group.position.copy(t).addScaledVector(a,e.burstAltKm),this.group.quaternion.copy(new Zn().setFromUnitVectors(B_,a)),this.scale=Math.min(600,Math.max(.4,e.blastR*.9+e.craterR*1.5)),this.fbR=Math.max(e.fireballR*2,this.scale*.07),this.life=Math.min(240,35+25*Math.log10(1+e.energyMt));const{H:s}=Uh(e.energyMt);if(!(e.airburst&&e.burstAltKm>s*.6)){const r=Math.log10(1+e.energyMt),o=Math.min(35,6+5*r),l=Math.min(300,60+30*r);this.cloud=new Nh(e.energyMt,o,l,n,!e.airburst),this.cloud.baseY=-e.burstAltKm,this.group.add(this.cloud.mesh),this.life=Math.max(this.life,l)}if(this.flash=new zl(new Er({map:Xl(),color:new Et(6,5,4),blending:tn,depthWrite:!1,depthTest:!1,transparent:!0})),this.group.add(this.flash),this.fireMat=new ie({transparent:!0,depthWrite:!1,side:Mn,uniforms:{uAge:{value:0},uLife:{value:Math.min(this.life,12+4*Math.log10(1+e.energyMt))}},vertexShader:`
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
        uniform float uAge, uLife; varying vec3 vN; varying vec3 vP; varying vec3 vV;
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
          float rim = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
          float a = (0.55 + 0.45 * rim) * (1.0 - smoothstep(0.5, 1.0, k));
          gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`}),this.fireball=new Se(new is(1,4),this.fireMat),this.group.add(this.fireball),this.domeMat=new ie({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uA:{value:1}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec3 vN; varying vec3 vV;
        void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV=-mv.xyz;
          gl_Position = projectionMatrix*mv;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uA; varying vec3 vN; varying vec3 vV;
        void main(){
          #include <logdepthbuf_fragment>
          float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
          gl_FragColor = vec4(vec3(0.9, 0.95, 1.0) * pow(f, 3.0) * uA, 1.0);
          #include <colorspace_fragment>
        }`}),this.dome=new Se(new is(1,4),this.domeMat),this.group.add(this.dome),!e.airburst){const r=n?120:260,o=new Float32Array(r*3),l=new Float32Array(r*4);for(let h=0;h<r;h++){const d=Math.random()*Math.PI*2,u=(30+Math.random()*50)*(Math.PI/180),p=.6+Math.random()*1.2;o.set([Math.cos(d)*Math.cos(u)*p,Math.sin(u)*p,Math.sin(d)*Math.cos(u)*p],h*3),l.set([Math.random()*.3,2+Math.random()*3,.5+Math.random(),1],h*4)}const c=new ge;c.setAttribute("position",new Jt(new Float32Array(r*3),3)),c.setAttribute("aVel",new Jt(o,3)),c.setAttribute("aParams",new Jt(l,4)),this.embers=new Tr(c,k_()),this.embers.frustumCulled=!1,this.group.add(this.embers)}}group=new jn;age=0;flash;fireball;fireMat;dome;domeMat;cloud=null;sunLocal=new k;invQ=new Zn;embers=null;life;scale;fbR;update(t,e,n,a,s,r){this.age+=t;const o=this.age,l=this.r,c=Math.max(l.thermalR*1.4,e*.08)*Math.min(1.5,.4+.15*Math.log10(1+l.energyMt*1e3));this.flash.scale.setScalar(c*(1+o*2)),this.flash.material.opacity=Math.exp(-o*3.5),this.flash.visible=o<2;const h=1-Math.exp(-o*2.5);this.fireball.scale.setScalar(this.fbR*(.2+.8*h)*(1+o*.01)),this.fireball.position.y=this.fbR*.3*Math.min(o,25)*.15,this.fireMat.uniforms.uAge.value=o,this.fireball.visible=o<this.fireMat.uniforms.uLife.value;const d=l.lightR*1.1*(1-Math.exp(-o/.9));this.dome.scale.setScalar(Math.max(.01,d*.6)),this.domeMat.uniforms.uA.value=.8*(1-Math.min(1,o/3)),this.dome.visible=o<3,this.cloud&&(this.invQ.copy(this.group.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),this.cloud.update(o,s,this.sunLocal,a));for(const u of[this.embers]){if(!u)continue;const p=u.material.uniforms;p.uAge.value=o,p.uScale.value=this.scale*.6,p.uPxScale.value=n,p.uSun.value=a}return o<this.life}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry?.dispose(),e.material?.dispose?.()})}}class H_{constructor(t,e,n){this.cities=t;const a=t.length,s=new Float32Array(a*3),r=new Float32Array(a);this.alive=new Float32Array(a).fill(1),t.forEach((l,c)=>{const h=l.dir.clone().multiplyScalar(Bt+.3);s.set([h.x,h.y,h.z],c*3),r[c]=2.5+Math.sqrt(l.pop0/1e6)*1.1});const o=new ge;o.setAttribute("position",new Jt(s,3)),o.setAttribute("aSize",new Jt(r,1)),o.setAttribute("aAlive",new Jt(this.alive,1)),this.mat=new ie({transparent:!0,depthWrite:!1,blending:tn,uniforms:{uOpacity:{value:1},uTime:{value:0},uSunDir:e,uDayAlways:n,uDpr:{value:1}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform vec3 uSunDir; uniform float uDayAlways; uniform float uDpr;
        attribute float aSize; attribute float aAlive;
        varying float vAlive; varying float vNight;
        void main() {
          vAlive = aAlive;
          vNight = uDayAlways > 0.5 ? 0.0 : 1.0 - smoothstep(-0.15, 0.1, dot(normalize(position), uSunDir));
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uDpr * (0.7 + 0.6 * vNight);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uOpacity; uniform float uTime;
        varying float vAlive; varying float vNight;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float core = 1.0 - smoothstep(0.0, 1.0, d);
          vec3 live = vec3(1.0, 0.8, 0.45) * (0.5 + 0.9 * vNight);
          vec3 dying = vec3(1.0, 0.15, 0.05) * (0.7 + 0.3 * sin(uTime * 6.0));
          float dead = 1.0 - vAlive;
          vec3 col = mix(live, dying, smoothstep(0.02, 0.4, dead));
          // healthy cities are shown by real night lights; markers only flag the wounded and the dead
          float a = core * uOpacity * smoothstep(0.02, 0.12, dead) * mix(1.0, 0.35, smoothstep(0.9, 1.0, dead));
          gl_FragColor = vec4(col * a * 1.4, a);
          #include <colorspace_fragment>
        }`}),this.points=new Tr(o,this.mat),this.points.frustumCulled=!1}points;alive;mat;update(t,e,n){this.cities.forEach((a,s)=>{this.alive[s]=a.alive/a.pop0}),this.points.geometry.attributes.aAlive.needsUpdate=!0,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uDpr.value=n,this.mat.uniforms.uOpacity.value=Math.min(1,Math.max(0,(e-250)/1500)),this.points.visible=e>250}}class V_{ctx=null;master=null;noise=null;enabled=!0;unlock(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7;const e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination);const n=this.ctx.sampleRate*4;this.noise=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const a=this.noise.getChannelData(0);let s=0;for(let r=0;r<n;r++)s=.97*s+.03*(Math.random()*2-1),a[r]=s*6+(Math.random()*2-1)*.15}src(){const t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t}whoosh(t,e){if(!this.enabled||!this.ctx||!this.master)return;const n=this.ctx.currentTime,a=this.src(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=1.2,s.frequency.setValueAtTime(300,n),s.frequency.exponentialRampToValueAtTime(1800-e*1200,n+t);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.35+e*.3,n+t*.95),r.gain.exponentialRampToValueAtTime(1e-4,n+t+.05),a.connect(s).connect(r).connect(this.master),a.start(n,Math.random()*2),a.stop(n+t+.1)}rewind(){if(!this.enabled||!this.ctx||!this.master)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(900,t),e.frequency.exponentialRampToValueAtTime(60,t+1.8);const n=this.ctx.createOscillator();n.frequency.value=9;const a=this.ctx.createGain();a.gain.value=60,n.connect(a).connect(e.frequency);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1800;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.18,t+.3),r.gain.exponentialRampToValueAtTime(1e-4,t+1.9),e.connect(s).connect(r).connect(this.master),e.start(t),n.start(t),e.stop(t+2),n.stop(t+2);const o=this.src(),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(2500,t),l.frequency.exponentialRampToValueAtTime(200,t+1.6);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(.5,t+1.4),c.gain.exponentialRampToValueAtTime(1e-4,t+1.7),o.connect(l).connect(c).connect(this.master),o.start(t),o.stop(t+1.8)}boom(t,e){if(!this.enabled||!this.ctx||!this.master)return;const n=this.ctx.currentTime,a=Math.min(1,.25+.75*e)*(.4+.6*t),s=1.5+t*6,r=this.src(),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2500*(.3+e),n),o.frequency.exponentialRampToValueAtTime(80,n+s);const l=this.ctx.createGain();l.gain.setValueAtTime(a,n),l.gain.exponentialRampToValueAtTime(1e-4,n+s),r.connect(o).connect(l).connect(this.master),r.start(n,Math.random()*2),r.stop(n+s);const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(70,n),c.frequency.exponentialRampToValueAtTime(28,n+s*.6);const h=this.ctx.createGain();h.gain.setValueAtTime(a*.9,n),h.gain.exponentialRampToValueAtTime(1e-4,n+s*.7),c.connect(h).connect(this.master),c.start(n),c.stop(n+s)}}const Ne=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,fr={target:Ne('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>'),time:Ne('<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.2h4.2"/><path d="M12 7.5V12l3.2 2"/>'),sun:Ne('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),sound:Ne('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),mute:Ne('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),orbit:Ne('<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(-25 12 12)"/>'),help:Ne('<path d="M9.2 9a2.9 2.9 0 1 1 3.9 2.7c-.7.3-1.1.9-1.1 1.6v.7"/><circle cx="12" cy="17.6" r=".6" fill="currentColor"/><path d="M12 2.5l8.3 4.8v9.4L12 21.5l-8.3-4.8V7.3z"/>'),tune:Ne('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),asteroid:Ne('<path d="M8 5.5l5-1.5 5 3 1.5 5-2.5 5.5-6 2-5-3-1-6z"/><circle cx="10" cy="10" r="1.3"/><circle cx="14.5" cy="14" r="1.8"/>'),ice:Ne('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>'),virus:Ne('<circle cx="12" cy="12" r="5"/><path d="M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M5.3 18.7l3.2-3.2M15.5 8.5l3.2-3.2"/>'),wave:Ne('<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M9 10c0-3 3-3 3-6 0 3 3 3 3 6a3 3 0 0 1-6 0z"/>'),atom:Ne('<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),menu:Ne('<path d="M5 7h14M5 12h14M5 17h14" stroke-width="2.2"/>'),pause:Ne('<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>'),skull:Ne('<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.3 3 5.3V19h9v-3.2c1.7-1 3-2.7 3-5.3A7.5 7.5 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.6" fill="currentColor"/><circle cx="15" cy="11" r="1.6" fill="currentColor"/><path d="M10.5 19v-2M13.5 19v-2"/>')};function G_(i=document){i.querySelectorAll("[data-icon]").forEach(t=>{const e=fr[t.dataset.icon];e&&(t.innerHTML=e)})}const W_={stony:["#a08670","#5a4535","#251a12"],iron:["#b7b4b0","#6b6662","#26221f"],comet:["#cfe6ff","#6f8fb5","#1c2a40"],ice:["#e6f6ff","#8ec5e8","#22445e"]};function X_(i,t,e,n){const a=i.getContext("2d"),s=i.width,r=i.height;a.clearRect(0,0,s,r);let o=n*9301+49297;const l=()=>(o=(o*9301+49297)%233280)/233280,c=s/2,h=r/2,d=s*(.2+.24*t);if(t>.35){const y=a.createRadialGradient(c,h,d*.8,c,h,d*1.7);y.addColorStop(0,`rgba(255,${e==="ice"||e==="comet"?200:110},40,${.15+t*.45})`),y.addColorStop(1,"rgba(255,60,20,0)"),a.fillStyle=y,a.fillRect(0,0,s,r)}const u=14,p=[];for(let y=0;y<u;y++){const _=y/u*Math.PI*2,P=d*(.78+l()*.3);p.push([c+Math.cos(_)*P,h+Math.sin(_)*P*.92])}a.beginPath();for(let y=0;y<u;y++){const[_,P]=p[y],[E,A]=p[(y+1)%u],C=(_+E)/2,S=(P+A)/2;y===0?a.moveTo(C,S):a.quadraticCurveTo(_,P,C,S)}a.quadraticCurveTo(p[0][0],p[0][1],(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2),a.closePath();const[g,v,m]=W_[e],f=a.createRadialGradient(c-d*.4,h-d*.45,d*.1,c,h,d*1.1);f.addColorStop(0,g),f.addColorStop(.55,v),f.addColorStop(1,m),a.fillStyle=f,a.fill(),a.save(),a.clip();for(let y=0;y<7;y++){const _=c+(l()-.5)*d*1.4,P=h+(l()-.5)*d*1.4,E=d*(.08+l()*.16),A=a.createRadialGradient(_+E*.3,P+E*.3,0,_,P,E);A.addColorStop(0,"rgba(0,0,0,0.45)"),A.addColorStop(.8,"rgba(0,0,0,0.2)"),A.addColorStop(1,"rgba(255,255,255,0.12)"),a.fillStyle=A,a.beginPath(),a.arc(_,P,E,0,Math.PI*2),a.fill()}const b=a.createLinearGradient(c+d,h+d,c,h);b.addColorStop(0,`rgba(255,120,30,${.25+t*.5})`),b.addColorStop(.5,"rgba(255,60,10,0)"),a.fillStyle=b,a.fillRect(0,0,s,r),a.restore()}function K_(i,t,e){const n=i.getContext("2d"),a=i.width,s=i.height;n.clearRect(0,0,a,s);let r=e*7919+104729;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s*.58,h=a*(.16+.3*t),d=n.createRadialGradient(l,c,h*.1,l,c,h*1.25);d.addColorStop(0,"rgba(255,230,170,0.95)"),d.addColorStop(.35,"rgba(255,120,40,0.85)"),d.addColorStop(.75,"rgba(60,90,120,0.75)"),d.addColorStop(1,"rgba(20,40,70,0)"),n.fillStyle=d,n.beginPath(),n.ellipse(l,c,h*1.25,h*.62,0,0,Math.PI*2),n.fill();for(let p=0;p<10+t*14;p++){const g=o()*Math.PI*2,v=Math.sqrt(o())*h;n.strokeStyle=`rgba(255,240,220,${.35+o()*.4})`,n.lineWidth=1.2,n.beginPath(),n.arc(l+Math.cos(g)*v,c+Math.sin(g)*v*.5,1+o()*2.5,0,Math.PI*2),n.stroke()}for(let p=0;p<3;p++){const g=l+(o()-.5)*h*1.4,v=n.createLinearGradient(g,c,g,c-s*.45);v.addColorStop(0,"rgba(230,235,240,0.55)"),v.addColorStop(1,"rgba(230,235,240,0)"),n.fillStyle=v,n.beginPath(),n.ellipse(g,c-s*.2,a*.06+h*.12,s*.22,0,0,Math.PI*2),n.fill()}const u=n.createLinearGradient(l-3,0,l+3,0);u.addColorStop(0,"rgba(255,90,40,0)"),u.addColorStop(.5,"rgba(255,240,200,0.95)"),u.addColorStop(1,"rgba(255,90,40,0)"),n.fillStyle=u,n.fillRect(l-3-t*2,0,6+t*4,c)}function j_(i,t,e){const n=i.getContext("2d"),a=i.width,s=i.height;n.clearRect(0,0,a,s);let r=e*4211+977;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s/2,h=a*(.2+.08*t),d=110-t*90,u=n.createRadialGradient(l,c,h*.6,l,c,h*2);u.addColorStop(0,`hsla(${d},90%,55%,${.15+t*.4})`),u.addColorStop(1,`hsla(${d},90%,55%,0)`),n.fillStyle=u,n.fillRect(0,0,a,s);const p=12+Math.round(t*6);n.strokeStyle=`hsl(${d},70%,62%)`,n.fillStyle=`hsl(${d},80%,70%)`,n.lineWidth=2;for(let v=0;v<p;v++){const m=v/p*Math.PI*2+o()*.2,f=h*(1.35+o()*.25);n.beginPath(),n.moveTo(l+Math.cos(m)*h*.9,c+Math.sin(m)*h*.9),n.lineTo(l+Math.cos(m)*f,c+Math.sin(m)*f),n.stroke(),n.beginPath(),n.arc(l+Math.cos(m)*f,c+Math.sin(m)*f,2.4,0,Math.PI*2),n.fill()}const g=n.createRadialGradient(l-h*.35,c-h*.35,h*.1,l,c,h);g.addColorStop(0,`hsl(${d},70%,75%)`),g.addColorStop(.6,`hsl(${d},60%,40%)`),g.addColorStop(1,`hsl(${d},60%,18%)`),n.fillStyle=g,n.beginPath(),n.arc(l,c,h,0,Math.PI*2),n.fill();for(let v=0;v<5;v++){const m=o()*Math.PI*2,f=o()*h*.6;n.fillStyle=`hsla(${d-20},60%,25%,0.55)`,n.beginPath(),n.arc(l+Math.cos(m)*f,c+Math.sin(m)*f,h*(.1+o()*.12),0,Math.PI*2),n.fill()}}const Mt=i=>document.getElementById(i),wl={rock:[0,5.3],ice:[4,6.4],boil:[4.5,7.3],plague:[0,1]},pr=1e-4,Fh=.99,q_=i=>pr*Math.pow(Fh/pr,i/1e3),Y_=i=>Math.round(Math.log(i/pr)/Math.log(Fh/pr)*1e3);function Gs(i){const t=i*100;return`${t<.1?de(t,2):t<10?de(t,1):Pe(t)} %`}const wo=i=>{if(i.kind==="plague")return Math.min(1,(i.strain?.ifr??0)**.35);const[t,e]=wl[i.kind];return Math.min(1,Math.max(0,(Math.log10(i.spec.diameterM)-t)/(e-t)))};class $_{kind="rock";spec;result;preset;depthM=0;strain={r0:4,ifr:.02,travel:.5,incubH:10,infectH:30};lastOf;onChange=()=>{};seaKm3=()=>0;shownDead=0;targetDead=0;constructor(){this.preset=bl.find(a=>a.id==="city"),this.lastOf={rock:this.preset,ice:ja("ice")[1],boil:ja("boil")[1],plague:ja("plague")[2]},this.spec={...this.preset.spec},this.result=Mu("rock",this.spec),Mt("cats").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>this.setKind(a.dataset.kind))),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT")return;const s=ja(this.kind),r=Number(a.key);r>=1&&r<=s.length&&this.select(s[r-1]);const o={z:"rock",x:"ice",c:"boil",v:"plague"};o[a.key.toLowerCase()]&&this.setKind(o[a.key.toLowerCase()])}),Mt("btnTune").addEventListener("click",()=>{Mt("tune").classList.toggle("hidden"),Mt("btnTune").classList.toggle("on",!Mt("tune").classList.contains("hidden"))}),Mt("wName").addEventListener("click",()=>Mt("btnTune").click());const t=Mt("sDiam"),e=Mt("sVel"),n=Mt("sAng");t.addEventListener("input",()=>{this.spec.diameterM=this.sliderToDiam(+t.value),this.custom()}),e.addEventListener("input",()=>{this.spec.velocityKms=+e.value,this.custom()}),n.addEventListener("input",()=>{this.spec.angleDeg=+n.value,this.custom()}),Mt("sComp").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{this.spec.composition=a.dataset.v,this.custom()})),Mt("sR0").addEventListener("input",a=>{this.strain.r0=+a.target.value,this.custom()}),Mt("sIfr").addEventListener("input",a=>{this.strain.ifr=q_(+a.target.value),this.custom()}),Mt("sTravel").addEventListener("input",a=>{this.strain.travel=+a.target.value/100,this.custom()}),Ah(()=>this.refreshText()),this.buildSlots(),this.select(this.preset)}setKind(t){t!==this.kind&&(this.kind=t,this.buildSlots(),this.select(this.lastOf[t]))}buildSlots(){const t=Mt("weapons");t.innerHTML="",ja(this.kind).forEach((e,n)=>{const a=document.createElement("button");a.className="weapon",a.dataset.id=e.id,a.innerHTML='<canvas width="72" height="72"></canvas><span class="sz"></span>';const s=a.querySelector("canvas");e.kind==="boil"?K_(s,wo(e),n+3):e.kind==="plague"?j_(s,wo(e),n+3):X_(s,wo(e),e.spec.composition,n+3+(e.kind==="ice"?20:0)),a.addEventListener("click",()=>this.select(e)),t.appendChild(a)}),Mt("cats").querySelectorAll("button").forEach(e=>e.classList.toggle("on",e.dataset.kind===this.kind)),Mt("tune").dataset.kind=this.kind,Mt("arsenal").dataset.kind=this.kind,this.refreshText()}select(t){this.preset=t,this.lastOf[t.kind]=t,this.spec={...t.spec},this.depthM=t.depthM??0,t.strain&&(this.strain={...t.strain}),document.querySelectorAll(".weapon").forEach(e=>e.classList.toggle("active",e.dataset.id===t.id)),this.syncSliders(),this.recompute()}custom(){this.preset=null,document.querySelectorAll(".weapon").forEach(t=>t.classList.remove("active")),this.syncSliders(),this.recompute()}sliderToDiam(t){const[e,n]=wl[this.kind],a=Math.pow(10,e+(n-e)*t/1e3);return a<100?Math.round(a):a<1e4?Math.round(a/10)*10:Math.round(a/1e3)*1e3}diamToSlider(t){const[e,n]=wl[this.kind];return Math.round((Math.log10(t)-e)/(n-e)*1e3)}syncSliders(){Mt("sDiam").value=String(this.diamToSlider(this.spec.diameterM)),Mt("sVel").value=String(this.spec.velocityKms),Mt("sAng").value=String(this.spec.angleDeg),Mt("sComp").querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===this.spec.composition)),Mt("vDiam").textContent=tr(this.spec.diameterM),Mt("vVel").textContent=`${this.spec.velocityKms} km/s`,Mt("vAng").textContent=`${this.spec.angleDeg}°`,Mt("sR0").value=String(this.strain.r0),Mt("sIfr").value=String(Y_(this.strain.ifr)),Mt("sTravel").value=String(Math.round(this.strain.travel*100)),Mt("vR0").textContent=de(this.strain.r0,1),Mt("vIfr").textContent=Gs(this.strain.ifr),Mt("vTravel").textContent=tt(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`)}recompute(){this.result=Mu(this.kind,this.spec,this.depthM,this.strain),this.refreshText(),this.onChange()}seaDelta(){if(!this.result.waterKm3)return 0;const t=this.seaKm3();return Za(t+this.result.waterKm3)-Za(t)}refreshText(){const t=this.result,e=this.seaDelta();document.querySelectorAll(".weapon").forEach(o=>{const l=bl.find(c=>c.id===o.dataset.id);o.querySelector(".sz").textContent=l.strain?Gs(l.strain.ifr):tr(l.spec.diameterM),o.title=`${So(l.id)} — ${yu(l.id)}`,o.setAttribute("aria-label",o.title)}),Mt("cats").querySelectorAll("button").forEach(o=>{o.title=tt(`cat.${o.dataset.kind}`),o.setAttribute("aria-label",o.title)}),Mt("wName").textContent=this.preset?So(this.preset.id):tt("detail.custom.name"),Mt("wName").title=this.preset?yu(this.preset.id):tt("detail.custom.blurb"),Mt("wSize").textContent=t.kind==="plague"?`R₀ ${de(this.strain.r0,1)}`:tr(this.spec.diameterM);const n=x_(t,e);Mt("wThreat").innerHTML=Array.from({length:5},(o,l)=>`<i class="${l<n?"on":""}">${fr.skull}</i>`).join(""),Mt("wThreat").title=`${tt("detail.threat")}: ${tt(`threat.${n}`)}`,Mt("wThreat").dataset.level=String(n);const a=`${vn(Math.abs(t.waterKm3))} km³`;t.kind==="rock"?Mt("wCmp").textContent=`${tt(`comp.${this.spec.composition}`)} · ${p_(t.energyMt)}`:t.kind==="ice"?Mt("wCmp").textContent=tt("detail.ice",{vol:a,sea:An(e)}):t.kind==="boil"?Mt("wCmp").textContent=tt("detail.boil",{vol:a,sea:An(e)}):Mt("wCmp").textContent=tt("detail.plague",{ifr:Gs(this.strain.ifr),toll:vn((t.toll??0)*gi)});let s;t.kind==="plague"?s=[[tt("tune.r0"),de(this.strain.r0,1),"c3"],[tt("tune.ifr"),Gs(this.strain.ifr),"c1"],[tt("tune.travel"),tt(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`),""],[tt("stat.toll"),vn((t.toll??0)*gi),"c2"]]:t.kind==="boil"?s=[[tt("stat.boiled"),a,"c3"],[tt("stat.sea"),An(e),""],[tt("stat.energy"),as(t.energyMt),""],[tt("stat.scald"),sa(t.thermalR),"c3"]]:(s=[[tt("stat.energy"),as(t.energyMt),""],t.airburst?[tt("stat.airburst"),tt("stat.airburstAlt",{alt:Pe(t.burstAltKm)}),""]:[tt("stat.crater"),sa(t.craterR*2),"c1"],[tt("stat.collapse"),sa(t.blastR),"c2"],[tt("stat.fire"),sa(t.thermalR),"c3"]],t.kind==="ice"?s.push([tt("stat.water"),a,""],[tt("stat.sea"),An(e),""]):s.push([tt("stat.glass"),sa(t.lightR),"c4"],[tt("stat.quake"),`M${de(Math.max(0,t.magnitude),1)}`,""]));let r=s.map(([o,l,c])=>`<div class="${c}"><span>${o}</span><b>${l}</b></div>`).join("");t.globalKill>.01&&(r+=`<div class="wide">${tt(t.kind==="boil"?"stat.steam":"stat.winter",{pct:Pe(t.globalKill*100)})}</div>`),Mt("stats").innerHTML=r}setPopulation(t,e,n,a,s,r){Mt("pop").textContent=Pe(t),this.targetDead=e,Mt("citiesLost").textContent=String(a),Mt("impactCount").textContent=String(s),Mt("winter").classList.toggle("hidden",!r),Mt("deadBar").style.width=`${Math.min(100,e/n*100)}%`}setSea(t,e){const n=Mt("seaGauge"),a=Math.abs(t)>=.05||Math.abs(e)>=.05;if(n.classList.toggle("hidden",!a),!a)return;const s=e>t+.05?"▲":e<t-.05?"▼":"";n.querySelector("b").textContent=`${An(t)} ${s}`.trim(),n.classList.toggle("rising",s==="▲"),n.classList.toggle("falling",s==="▼")}setSick(t){const e=Mt("sickGauge");e.classList.toggle("hidden",t<1),t>=1&&(e.querySelector("b").textContent=vn(t))}get weaponName(){return this.preset?So(this.preset.id):tt("detail.custom.name")}tick(t){if(this.shownDead!==this.targetDead){const e=this.targetDead-this.shownDead;this.shownDead+=e*Math.min(1,t*3)+Math.sign(e),Math.abs(this.targetDead-this.shownDead)<2&&(this.shownDead=this.targetDead),Mt("dead").textContent=Pe(Math.max(0,this.shownDead))}}dateText="";setDate(t){const e=new Date(t),n=ls()==="fi",a=e.toLocaleDateString(n?"fi-FI":"en-GB",{day:"numeric",month:n?"numeric":"short",year:"numeric"}),s=e.toLocaleTimeString(n?"fi-FI":"en-GB",{hour:"2-digit",minute:"2-digit"}),r=n?`${a} klo ${s}`:`${a} · ${s}`;r!==this.dateText&&(this.dateText=r,Mt("worldDate").textContent=r)}setReadout(t){Mt("readout").textContent=t}log(t,e="impact"){const n=document.createElement("div");n.className=`entry ${e}`,n.innerHTML=t;const a=Mt("log");for(a.prepend(n);a.children.length>4;)a.lastElementChild.remove();setTimeout(()=>{n.style.opacity="0"},8e3),setTimeout(()=>n.remove(),9e3)}flash(t){const e=Mt("flash");e.style.transition="none",e.style.opacity=String(Math.min(.95,t)),e.offsetWidth,e.style.transition=`opacity ${.6+t*1.5}s ease-out`,e.style.opacity="0"}}class Z_{track=document.getElementById("tickerTrack");viewport=this.track.parentElement;tag=document.getElementById("ticker");pending=[];offset=0;breakingT=0;push(t,e=!1){e?this.pending.unshift({text:t,breaking:e}):this.pending.push({text:t,breaking:e}),this.pending.length>12&&(this.pending.length=12)}refreshTag(){document.getElementById("tickerTag").textContent=tt(this.tag.classList.contains("is-breaking")?"ticker.breaking":"ticker.tag")}clear(){this.pending=[],this.track.innerHTML="",this.offset=this.viewport.clientWidth}update(t){const e=this.viewport.clientWidth;this.track.childElementCount===0&&(this.offset=Math.max(this.offset,e*.6));const n=this.offset+this.track.scrollWidth;if(this.pending.length&&n<e-30){const l=this.pending.shift(),c=document.createElement("span");c.className=`tick${l.breaking?" breaking":""}`,c.textContent=l.text,this.track.childElementCount===0&&(this.offset=e),this.track.appendChild(c),l.breaking&&(this.breakingT=6)}const a=this.pending.some(l=>l.breaking),s=(70+Math.min(4,this.pending.length)*25)*(a?3:1);this.offset-=s*t;const r=this.track.firstElementChild;r&&this.offset+r.offsetWidth<0&&(this.offset+=r.offsetWidth,r.remove()),this.track.style.transform=`translate3d(${this.offset.toFixed(1)}px,0,0)`,this.breakingT=Math.max(0,this.breakingT-t);const o=this.breakingT>0;o!==this.tag.classList.contains("is-breaking")&&(this.tag.classList.toggle("is-breaking",o),this.refreshTag())}}class J_{constructor(t,e,n){this.impacts=t,this.describe=e,this.onEngage=n;const a=this.modal.querySelector(".ticks");for(let s=0;s<12;s++){const r=s/12*Math.PI*2,o=document.createElementNS("http://www.w3.org/2000/svg","line");o.setAttribute("x1",String(50+Math.cos(r)*38)),o.setAttribute("y1",String(50+Math.sin(r)*38)),o.setAttribute("x2",String(50+Math.cos(r)*43)),o.setAttribute("y2",String(50+Math.sin(r)*43)),a.appendChild(o)}this.slider.addEventListener("input",()=>this.select(+this.slider.value)),document.getElementById("tmCancel").addEventListener("click",()=>this.close()),this.modal.addEventListener("click",s=>{s.target===this.modal&&this.close()}),this.engage.addEventListener("click",()=>{const s=+this.slider.value;s>=this.n||(this.close(),this.onEngage(s))})}modal=document.getElementById("timeMachine");list=document.getElementById("tmList");slider=document.getElementById("tmSlider");target=document.getElementById("tmTarget");engage=document.getElementById("tmEngage");n=0;open(){const t=this.impacts();this.n=t.length,this.list.innerHTML="";const e=(n,a,s="")=>{const r=document.createElement("button");r.className=`tm-row ${s}`,r.dataset.k=String(n),r.innerHTML=a,r.addEventListener("click",()=>this.select(n)),this.list.appendChild(r)};e(0,`<span class="dot"></span>${tt("tm.pristine")}`,"pristine"),t.forEach((n,a)=>e(a+1,`<span class="dot"></span>${tt("tm.entry",{n:a+1,where:this.describe(n)})}`)),this.slider.max=String(this.n),this.slider.disabled=this.n===0,this.select(Math.max(0,this.n-1)),this.n===0&&(this.target.textContent=tt("tm.empty")),this.modal.classList.remove("hidden"),this.list.lastElementChild?.scrollIntoView({block:"nearest"})}close(){this.modal.classList.add("hidden")}select(t){this.slider.value=String(t),this.list.querySelectorAll(".tm-row").forEach(a=>{const s=+a.dataset.k;a.classList.toggle("erased",s>t),a.classList.toggle("sel",s===t)});const e=t===0?tt("tm.pristine"):tt("tm.before",{n:t+1});this.target.textContent=this.n===0?tt("tm.empty"):tt("tm.target",{label:e}),this.engage.disabled=t>=this.n;const n=this.modal.querySelector(".h1");n&&(n.style.transform=`rotate(${-(this.n-t)*40}deg)`)}labelFor(t){return t===0?tt("tm.pristine"):tt("tm.before",{n:t+1})}}const Q_={plagueZero:['Mystery illness in {city}: doctors report a fever "unlike anything we have seen"',"{city} hospital isolates traveller with unknown virus — staff told not to speak to press",'"{virus}"? Leaked lab memo names new pathogen found in {city}','{country} health ministry: "No cause for alarm" over cluster of cases in {city}',"Patient zero? Airport cleaner in {city} is first known case of {virus}"],plagueSpread:["{virus} reaches {city} — first case linked to a flight from {second}","{city} confirms {virus} infection; {country} closes schools","Passengers from {second} quarantined at {city} airport, but the virus is already out","{country} reports first {virus} cases in {city}. Masks sold out within an hour",'"We thought we had more time": {city} mayor as {virus} arrives from {second}'],plagueCity:["{city} OVERWHELMED: hospitals turn people away as {virus} deaths reach {dead}","Mass graves dug in the parks of {city}; {country} army takes over funerals","Streets of {city} empty — the only traffic is ambulances. {dead} dead of {virus}","{refuge} closes its roads to refugees from plague-stricken {city}","Night falls on {city} and the lights stay off: whole districts abandoned to {virus}"],plagueWave:["{virus} PANDEMIC: {sick} infected worldwide, {dead} dead","WHO: {virus} now in every continent. {sick} sick, no vaccine in sight","Global economy halts as {sick} lie ill with {virus}; supply chains collapse","Airlines ground every flight on Earth. Too late: {sick} already infected"],plagueEnd:["{virus} burns out — survivors count {dead} dead and bury them in silence","Last {virus} patient in {city} discharged. The world is quiet now","Plague over: {dead} gone. Scientists still cannot explain where {virus} came from"],iceStrike:["ICE MOON SHATTERS over the {ocean}: {vol} of meltwater will raise every sea by {sea}","Hail the size of houses falls near {city} — scientists warn the seas will rise {sea}",'"It is just water," insists {country} official as {vol} of alien ice rains down near {city}',"Astronomers confirm the slush cloud over the {ocean} was a moon. Coastal {country} told to pack","Insurers suspend flood cover worldwide after ice strike near {city}"],boilStart:["{ocean} BOILING: steam column off {city} rises above the jet stream","Beam from orbit turns the sea off {city} into soup — {vol} of water gone as steam",'Fishing fleet of {country} returns with a pre-cooked catch. Ministry: "We did not do this"','Sauna weather in {city}: 100 % humidity, sea surface "rolling like a pot"','Shipping lanes in the {ocean} closed: "The water is literally boiling," says coast guard'],seaRise:["SEA LEVEL {sea}: waves lap at the doors of {city}","Seas now {sea} above normal — {country} moves its parliament to higher ground",'Beachfront property in {city} is now just "front". Sea level: {sea}',"Mass exodus from {city} as the tide stops going out. Sea level: {sea}","Atlases reprinted worldwide as the sea reaches {sea}; {country} loses its coast"],seaFall:["Sea level {sea}: ships in the harbour of {city} sit on mud","The {ocean} retreats — {city} wakes up kilometres from the coast","{country} claims the newly dry seabed. Neighbours object. Sea level: {sea}","Treasure hunters swarm the exposed seafloor off {city} (sea level {sea})","Port of {city} declared an inland city after the sea drops to {sea}"],shelfDry:["Ice Age déjà vu: you can now walk from {city} across the dry continental shelf","Land bridges return! Sea level {sea} exposes the shelves off {country}","Oil rigs off {country} now stand in a desert of salt and mud"],waterWorld:["WATER WORLD: with the sea at {sea}, only the peaks of {country} remain above the waves","The last dry land in {country} is a ridge of rock. Sea level {sea}","Humanity's remaining {alive} cling to mountaintops as the sea reaches {sea}"],dryWorld:["THE OCEANS ARE GONE. The last puddle of the {ocean} boiled off at {sea}","From orbit, Earth looks like Mars: salt plains where the {ocean} used to be","Survivors gaze into the empty {ocean} basin — 11 km deep and bone dry"],cityFlooded:["{city} GOES UNDER: {dead} drowned as the sea pours into the streets","Water closes over {city} — {country} declares the city lost","Divers report the skyline of {city} is now a reef. {dead} dead","Last boat leaves {city} as the sea reaches the rooftops","{refuge} braces for refugees from drowned {city}"],tsunamiHit:["TSUNAMI REACHES {city}: {runup}-metre wave sweeps the waterfront, {dead} dead","Wall of water from {ocean} strikes {city} — streets turn into rivers, {dead} drowned","{city} hit by {runup} m wave hours after the impact; {country} coast guard overwhelmed","Harbour of {city} emptied seconds before the wave arrived. {dead} did not make it","Aerial footage: {city} lowlands under water after {runup} m tsunami"],cityDirect:["{city} WIPED OFF THE MAP: {energy} impact leaves {dead} dead","Direct hit on {city} — {country} declares national emergency as death toll reaches {dead}",'"There is no {city} anymore," says shaken {country} official after {energy} strike',"{crater}-wide crater now sits where downtown {city} used to be","Sirens fall silent in {city}: {dead} feared dead after rock from space hits the city centre","Satellite images show {city} reduced to ash; {country} begs the world for help"],cityNight:["{city} hit at {time} local time — most of the {dead} victims were asleep","Night turns to day over {city} as {energy} fireball strikes at {time}",'Insomniacs in {city} report "a second sun" seconds before impact. {dead} dead'],cityNear:["Impact {dist} km from {city}: {dead} killed, windows shattered across {country}","{city} survives — barely. Strike {dist} km away kills {dead}","Shockwave rolls into {city} from impact site {dist} km away; {dead} dead","Residents of {city} watched the fireball from their balconies. {dead} did not survive",'"We heard it before we saw it": {city} shaken by strike {dist} km out of town'],rural:["Remote {country} struck: villages near {city} flattened, {dead} dead",'Farmers {dist} km from {city} report "the sky fell". Rescue teams count {dead} dead',"Countryside of {country} ablaze after impact; {city} braces for refugees"],ocean:["Rock plunges into {ocean} — steam column visible from orbit","{ocean} boils as {energy} impactor hits open water",'Ships report "a wall of water" after impact in {ocean}',"Fishermen in {ocean} witness the sea open up; coastal alarms ring in {city}"],harmless:['Fireball over {country} lights up the night; experts say "nothing to worry about"','Meteorite near {city} damages one (1) shed. Owner "furious"',"{city} residents film spectacular bolide — videos rack up millions of views","Small space rock lands {dist} km from {city}; local museum already bidding"],airburstShow:["Sky explodes over {city}: airburst visible from {second}","Every window in {city} shattered by {energy} blast high above the clouds","Dashcams across {country} capture fireball streaking toward {city}"],landmark:["{landmark} is gone. {city} mourns its most famous sight","Last photo of {landmark} taken seconds before impact goes viral",'Tourists who visited {landmark} last week "deeply unsettled"',"UNESCO confirms: {landmark} no longer exists"],repeat:['{country} struck again — {hits} impacts so far. "Why us?" asks the nation',"Again?! {country} reels from yet another strike, this time near {city}",'Experts baffled: {country} appears to be "specifically targeted"'],global:["GLOBAL CATASTROPHE: debris re-entry sets skies on fire across the planet","Sun disappears behind soot; crops failing worldwide","UN emergency session cancelled — nobody could make it",'Scientists confirm "impact winter"; humanity has months, not years'],extinction:["Last radio station on Earth signs off",'Remaining humans: {alive}. Experts: "This is fine" (experts deceased)',"Cockroaches announce provisional government"],fires:["Firestorm engulfs what remains of {city}; smoke reaches {refuge}","Fire brigades from across {country} unable to approach the burning zone near {city}","Ash falls like snow over {refuge} as {city} burns",'Satellites see the fires of {city} from space — "like a second sunset"'],refugees:["Highways jammed as survivors flee {city} toward {refuge}","{refuge} opens schools and stadiums to survivors of {city}","Refugee crisis: {refuge} population swells overnight",'Mayor of {refuge}: "We will take everyone. Please stop dropping rocks."'],markets:["Stock markets plunge {drop} % — insurers and real estate in free fall",'Shares in umbrella makers soar after "rocks from the sky" panic',"{country} currency collapses; gold, bunkers and canned beans at record highs",'Investors flee to "safe asset": bunkers in Finnish bedrock'],expert:['{expert}: "Energy release was about {energy}. Nothing natural behaves like this."','{expert} on the {city} strike: "The trajectory was deliberate. Someone is aiming."','{expert}: "If it had been {diam} wider, we would not be having this conversation."','{expert} warns: "The next one could be bigger. Do not ask how I know."'],politics:["{country} president addresses nation from undisclosed bunker",'Opposition blames {country} government for "failing to stop space rocks"',"Emergency summit on asteroid defence ends without agreement on lunch",'World leaders demand Dr. Chaos "stop immediately"; Dr. Chaos declines'],social:["#PrayFor{tag} trending worldwide","Influencer livestreams the {city} impact, gains 2 million followers, loses house",'"Was this AI?" — conspiracy videos about {city} flood social media','Memes about {city} strike "too soon", says everyone'],quake:["Magnitude {mag} shock felt as far as {refuge}","Seismographs worldwide record {city} impact as M{mag} earthquake","Buildings sway in {refuge} — M{mag} tremor follows the strike"],tsunami:["TSUNAMI WARNING for coasts near {city} after {ocean} impact","Wave heading for {city}; residents ordered to higher ground",'Ocean recedes from beaches near {city} — "run," says coast guard'],crater:["New {crater} crater near {city} already listed on tourist maps",'Geologists queue at the {city} crater: "A once-in-a-lifetime opportunity"','Locals name the crater near {city} "Chaos Hole"'],animals:["Birds fled {city} minutes before impact, wildlife experts say","Zoo animals from {city} spotted roaming the highways toward {refuge}","Dog in {refuge} has howled toward {city} since the impact"],sports:['{city} derby postponed "indefinitely"',"Olympic committee quietly removes {city} from future host list","{country} league suspended; stadium now a crater"],conspiracy:['Online theory: "{city} never existed anyway"','Flat-Earthers explain {city} impact: "it slid off the edge"','Forum user claims to have predicted {city} strike "in a dream"'],insurance:['Insurers in {country}: asteroid damage "an act of Dr. Chaos", not covered',"Home insurance premiums near {refuge} up 4,000 %"],neighbor:["{second} also hit hard: rescuers overwhelmed","Damage reports from {second} as blast wave spreads","Hospitals in {second} at capacity treating burn victims"],winter:["Snow in July: soot from the {city} strike circles the globe","Temperatures fall worldwide; harvests fail across {country}",'Grey skies over {refuge} for the third day — "we have forgotten the colour blue"'],calm:['Scientists insist the sky is "perfectly safe"',"Local cat elected mayor in small Finnish village","World population hits {alive}; demographers pleased",'Astronomers report "unusually busy" asteroid traffic, call it coincidence',"Weather: sunny, with a negligible chance of meteors","New study: people who look up more often are happier"],uneasy:["Sales of telescopes up 900 %",'Survey: 64 % of people now "look up nervously" several times a day','Planetary defence agency asks for budget increase "right now, please"',"Who is Dr. Chaos? Interpol releases blurry photo",'Helmet sales skyrocket despite experts calling them "useless against asteroids"'],panic:['Governments urge citizens to "stay indoors and think positive thoughts"',"Bunker prices exceed those of islands",'Billionaires race to Mars; rocket launch window "suddenly very popular"',"{pct} % of humanity lost. Remaining population: {alive}","Churches, mosques and temples report record attendance"],endtimes:["This may be the last broadcast. It was a pleasure, Earth.","Survivors: {alive}. The planet is quiet.","Final weather report: ash, followed by more ash"],lore:[`Dr. Chaos's former landlord: "Always paid rent on time. Very polite."`,`Dr. Chaos's mother: "He was such a quiet boy"`,'Leaked Dr. Chaos memo reveals plans for "Phase Two"','Dr. Chaos spotted buying "very large magnets" online',`Dr. Chaos's old school: "He failed astronomy. Out of spite, apparently."`],rewind:['Strange déjà vu reported worldwide; {city} residents "remember dying"',"Physicists baffled as crater near {city} vanishes overnight",'Calendars disagree: millions report "losing a day"']},tx={plagueZero:['Arvoitustauti: {city} – lääkärit kertovat kuumeesta, "jollaista ei ole ennen nähty"',"{city}: sairaala eristi matkustajan tuntemattoman viruksen takia – henkilökuntaa kielletty puhumasta","Vuotanut laboratoriomuistio nimeää uuden taudinaiheuttajan: {virus}. Löytöpaikka {city}",'{country}: terveysministeriön mukaan tautiryppäs ei anna "aihetta huoleen". Kaupunki: {city}',"Potilas nolla? Lentokentän siivooja on ensimmäinen tunnettu {virus}-tapaus. Kaupunki: {city}"],plagueSpread:["Tauti saapui: {city} – {virus} tuli lennolla kaupungista {second}","{city} vahvistaa tartunnan ({virus}). {country} sulkee koulut","Lennon matkustajat karanteeniin, mutta virus on jo liikkeellä. Kaupunki: {city}","{country}: ensimmäiset {virus}-tapaukset todettu, kaupunki {city}. Maskit loppuivat tunnissa",'"Luulimme, että meillä on enemmän aikaa": pormestari, {city}. Tartunta tuli kaupungista {second}'],plagueCity:["ROMAHDUS: {city} – sairaalat käännyttävät ihmisiä, kuolleita jo {dead}","Joukkohautoja kaivetaan puistoihin, {city}. {country}: armeija hoitaa hautajaiset","Kadut tyhjenivät: {city} – liikkeellä vain ambulansseja. Kuolleita {dead}","{refuge} sulkee tiensä pakolaisilta. Ruton runtelema kaupunki: {city}","Yö laskeutuu ja valot pysyvät sammuksissa: {city} – kokonaisia kaupunginosia hylätty"],plagueWave:["PANDEMIA: {virus} – {sick} tartunnan saanutta maailmalla, {dead} kuollutta","WHO: {virus} on nyt kaikilla mantereilla. Sairaita {sick}, rokotetta ei näköpiirissä","Maailmantalous pysähtyi, sairaita {sick}. Toimitusketjut romahtavat","Lentoyhtiöt maadoittavat kaikki koneet. Liian myöhään: tartunnan saaneita jo {sick}"],plagueEnd:["Rutto hiipui ({virus}). Eloonjääneet laskevat {dead} kuollutta ja hautaavat heidät hiljaisuudessa","Viimeinen potilas kotiutettu, {city}. Maailma on nyt hiljainen","Rutto on ohi: {dead} menehtyi. Tutkijat eivät vieläkään tiedä, mistä {virus} tuli"],iceStrike:["JÄÄKUU HAJOSI, kohde {ocean}: {vol} sulamisvettä nostaa kaikkia meriä {sea}","Talon kokoisia rakeita, lähin kaupunki {city} – tutkijat varoittavat: meret nousevat {sea}",'"Se on vain vettä", vakuuttaa viranomainen. {country}: {vol} avaruusjäätä satoi taivaalta',"Tähtitieteilijät vahvistavat: sohjopilvi oli kuu. {country}: rannikon asukkaita kehotetaan pakkaamaan","Vakuutusyhtiöt lopettavat tulvaturvan maailmanlaajuisesti. Jääisku osui lähelle: {city}"],boilStart:["MERI KIEHUU: {ocean} – höyrypatsas nousee yli suihkuvirtauksen. Lähin kaupunki {city}","Säde avaruudesta keitti meren keitoksi. {city}: {vol} vettä haihtui höyrynä",'Kalastuslaivasto palasi valmiiksi keitetyn saaliin kanssa. {country}: "Emme tehneet tätä"','Saunasää: {city} – ilmankosteus 100 %, merenpinta "kuplii kuin kattila"','Laivareitit suljettu, alue {ocean}: "Vesi kirjaimellisesti kiehuu", sanoo rannikkovartiosto'],seaRise:["MERENPINTA {sea}: aallot loiskivat ovilla. Kaupunki: {city}","Meri on nyt {sea} normaalin yläpuolella. {country} siirtää parlamenttinsa korkeammalle","{city}: rantatonteilta puuttuu nyt ranta. Merenpinta {sea}","Joukkopako: {city} – laskuvesi ei enää tule. Merenpinta {sea}","Kartastot painetaan uusiksi, meri on {sea}. {country} menetti rannikkonsa"],seaFall:["Merenpinta {sea}: laivat seisovat mudassa. Satamakaupunki: {city}","Meri vetäytyy ({ocean}). {city} heräsi kilometrien päästä rannasta","{country} julisti kuivuneen merenpohjan omakseen. Naapurit vastustavat. Merenpinta {sea}","Aarteenetsijät parveilevat paljastuneella merenpohjalla. {city}: merenpinta {sea}","Satama julistettiin sisämaakaupungiksi meren laskettua tasolle {sea}. Kaupunki: {city}"],shelfDry:["Jääkauden déjà vu: kaupungista {city} voi nyt kävellä kuivaa mannerjalustaa pitkin","Maasillat palasivat! Merenpinta {sea} paljasti mannerjalustat. {country} kasvoi","Öljynporauslautat seisovat suola- ja mutaerämaassa. {country} ihmettelee"],waterWorld:["VESIMAAILMA: meri on {sea}. {country}: vain vuorenhuiput ovat pinnan yläpuolella","Viimeinen kuiva maa on kallioharjanne. {country}: merenpinta {sea}","Ihmiskunnan jäljellä olevat {alive} takertuvat vuorenhuippuihin. Merenpinta {sea}"],dryWorld:["VALTAMERET OVAT POISSA. Viimeinen lätäkkö haihtui: {ocean}, merenpinta {sea}","Kiertoradalta Maa näyttää Marsilta: suola-aavikkoa siellä, missä oli {ocean}","Eloonjääneet tuijottavat tyhjää allasta – {ocean} on 11 kilometriä syvä ja rutikuiva"],cityFlooded:["VEDEN ALLE: {city} – {dead} hukkui meren tulvahtaessa kaduille","Vesi sulkeutui kaupungin ylle. {country}: {city} on menetetty","Sukeltajat: {city} on nyt riutta. Kuolleita {dead}","Viimeinen vene lähti, vesi ylsi katoille. Kaupunki: {city}","{refuge} valmistautuu pakolaisiin. Hukkunut kaupunki: {city}"],tsunamiHit:["TSUNAMI SAAPUI: {city} – {runup} metrin aalto pyyhkäisi rantakadut, {dead} kuollutta","Vesiseinä iski kaupunkiin {city} – kadut muuttuivat joiksi, {dead} hukkui","{city}: {runup} metrin aalto iski tunteja iskun jälkeen. {country}: rannikkovartiosto ylikuormitettu","{city}: satama tyhjeni sekunteja ennen aaltoa. {dead} ei ehtinyt pakoon","Ilmakuvat: {city} on veden vallassa {runup} metrin tsunamin jälkeen"],cityDirect:["{city} PYYHITTY KARTALTA: {energy} isku, {dead} kuollutta","Suora osuma: {city} tuhoutui – {country} julisti kansallisen hätätilan, kuolleita {dead}",'"Kaupunkia nimeltä {city} ei enää ole", sanoo järkyttynyt viranomainen',"{crater} levyinen kraatteri on nyt siinä, missä oli kaupunki {city}","{city}: hälytyssireenit vaikenivat – {dead} pelätään kuolleen","Satelliittikuvat: {city} on tuhkana. {country} pyytää maailmalta apua"],cityNight:["{city}: isku osui kello {time} paikallista aikaa – suurin osa {dead} uhrista nukkui","Yö muuttui päiväksi: {energy} tulipallo osui kaupunkiin {city} kello {time}",'Unettomat kertovat "toisesta auringosta" ennen iskua. {city}: {dead} kuollutta'],cityNear:["Isku {dist} km päässä kaupungista {city}: {dead} kuollutta, ikkunoita rikki koko maassa","{city} selvisi – nipin napin. {dist} km päässä osunut isku tappoi {dead}","Paineaalto vyöryi kaupunkiin {city} {dist} km päästä. Kuolleita {dead}","Asukkaat katselivat tulipalloa parvekkeilta. {city}: {dead} ei selvinnyt",'"Kuulimme sen ennen kuin näimme sen" – {city} tärisi, kun isku osui {dist} km päähän'],rural:["Syrjäseudulle osui: kylät tuhoutuivat lähellä kaupunkia {city}, {dead} kuollutta",'Maanviljelijät {dist} km päässä kaupungista {city}: "taivas putosi". Kuolleita {dead}',"{country}: maaseutu liekeissä. {city} valmistautuu pakolaisvirtaan"],ocean:["Kivi syöksyi mereen ({ocean}) – höyrypatsas näkyy avaruuteen","{ocean} kiehuu: {energy} kappale osui avomerelle",'Laivat raportoivat "vesiseinästä" iskun jälkeen. Alue: {ocean}',"Kalastajat näkivät meren aukeavan. Rannikkohälytys kaupungissa {city}"],harmless:['Tulipallo valaisi taivaan – asiantuntijat: "ei syytä huoleen"',"Meteoriitti vaurioitti yhtä (1) vajaa lähellä kaupunkia {city}. Omistaja raivoissaan","{city}: asukkaat kuvasivat upean tulipallon – videoilla miljoonia katselukertoja","Pieni avaruuskivi putosi {dist} km päähän kaupungista {city}. Paikallismuseo tarjoaa jo"],airburstShow:["Taivas räjähti: {city} – ilmaräjähdys näkyi kaupunkiin {second} asti","{city}: jokainen ikkuna säpäleinä {energy} räjähdyksen jälkeen pilvien yllä","Kojelautakamerat tallensivat tulipallon matkalla kohti kaupunkia {city}"],landmark:["{landmark} on poissa. {city} suree tunnetuinta nähtävyyttään","Viimeinen kuva: {landmark} sekunteja ennen iskua – kuva leviää somessa",'Viime viikolla kohteessa {landmark} vierailleet turistit "syvästi järkyttyneitä"',"UNESCO vahvistaa: {landmark} ei ole enää olemassa"],repeat:['{country} sai jo {hits}. osuman – "Miksi juuri me?"',"Taasko?! {country} horjuu uudesta iskusta, nyt lähellä kaupunkia {city}",'Asiantuntijat ymmällään: {country} näyttää olevan "erityisen tähtäimen alla"'],global:["MAAILMANLAAJUINEN KATASTROFI: palaavat roskat sytyttävät taivaan koko planeetalla","Aurinko katosi noen taakse – sadot epäonnistuvat kaikkialla","YK:n hätäkokous peruttu – kukaan ei päässyt paikalle",'Tutkijat vahvistavat "törmäystalven": ihmiskunnalla on kuukausia, ei vuosia'],extinction:["Maapallon viimeinen radioasema lopettaa lähetyksensä",'Ihmisiä jäljellä: {alive}. Asiantuntijat: "Kaikki hyvin" (asiantuntijat menehtyneet)',"Torakat ilmoittavat väliaikaisesta hallituksesta"],fires:["Tulimyrsky nielee kaupungin {city} jäänteet – savu ulottuu kaupunkiin {refuge}","Palokunnat eivät pääse lähellekään paloaluetta. {city} palaa yhä","Tuhkaa sataa kuin lunta: {refuge} peittyy, kun {city} palaa",'Satelliitit näkevät palon avaruuteen: {city} hehkuu "kuin toinen auringonlasku"'],refugees:["Moottoritiet tukossa: eloonjääneet pakenevat kohti kaupunkia {refuge}","{refuge} avaa koulut ja stadionit evakoille","Pakolaiskriisi: {refuge} kasvoi yhdessä yössä",'Pormestari ({refuge}): "Otamme kaikki vastaan. Lopettakaa kivien pudottelu."'],markets:["Pörssit romahtivat {drop} % – vakuutus- ja kiinteistöosakkeet vapaassa pudotuksessa",'Sateenvarjovalmistajien osakkeet nousuun "taivaalta putoavien kivien" paniikissa',"{country}: valuutta romahti – kulta, bunkkerit ja hernekeitto ennätyshinnoissa",'Sijoittajat pakenevat "turvasatamaan": bunkkereihin suomalaisessa kalliossa'],expert:['{expert}: "Energiaa vapautui noin {energy}. Mikään luonnollinen ei käyttäydy näin."','{expert}: "Lentorata oli tarkoituksellinen. Joku tähtää."','{expert}: "Jos kappale olisi ollut {diam} leveämpi, emme kävisi tätä keskustelua."','{expert} varoittaa: "Seuraava voi olla suurempi. Älkää kysykö, mistä tiedän."'],politics:["{country}: presidentti puhui kansalle salaisesta bunkkerista",'Oppositio syyttää hallitusta: "avaruuskiviä ei pysäytetty"',"Asteroidipuolustuksen huippukokous päättyi – lounaastakaan ei päästy sopuun","Maailman johtajat vaativat tohtori Kaaosta lopettamaan heti. Tohtori kieltäytyi"],social:["#PrayFor{tag} trendaa maailmanlaajuisesti","Vaikuttaja livestriimasi iskun, sai 2 miljoonaa seuraajaa ja menetti talonsa",'"Oliko tämä tekoälyä?" – salaliittovideot tulvivat someen. Kohde: {city}','Meemit iskusta "liian aikaisin", sanovat kaikki'],quake:["Magnitudin {mag} järistys tuntui kaupunkiin {refuge} asti","Seismografit ympäri maailmaa rekisteröivät iskun M{mag}-järistyksenä","Rakennukset huojuvat, {refuge}: M{mag}-järistys seurasi iskua"],tsunami:["TSUNAMIVAROITUS rannikoille – lähin suurkaupunki {city}","Aalto matkalla: {city} käskee asukkaat korkeammalle maalle",'Meri vetäytyy rannoilta lähellä kaupunkia {city} – rannikkovartiosto: "juoskaa"'],crater:["Uusi {crater} kraatteri lähellä kaupunkia {city} on jo turistikartoissa",'Geologit jonottavat kraatterille: "kerran elämässä -tilaisuus"','Paikalliset nimesivät kraatterin "Kaaoskuopaksi"'],animals:["Linnut pakenivat minuutteja ennen iskua, kertovat eläintutkijat. Alue: {city}","Eläintarhan eläimiä nähty moottoritiellä matkalla kohti kaupunkia {refuge}","Koira ulvoo iskupaikan suuntaan herkeämättä, {refuge}"],sports:['Paikallisottelu peruttu "toistaiseksi" – kotikaupunki {city} on kraatteri',"Olympiakomitea poisti hiljaa kaupungin {city} tulevien isäntien listalta","{country}: sarja keskeytetty, kotistadion on nyt kraatteri"],conspiracy:['Netin teoria: "Kaupunkia nimeltä {city} ei koskaan ollutkaan"','Litteän maan kannattajat: kaupunki {city} "liukui reunan yli"','Keskustelupalstan käyttäjä väittää nähneensä iskun "unessa"'],insurance:['Vakuutusyhtiöt: asteroidivahinko on "tohtori Kaaoksen teko", ei korvata',"Kotivakuutusmaksut nousivat 4 000 %, {refuge}"],neighbor:["Myös {second} sai kovan osuman – pelastajat uupuvat","Vahinkoraportteja, {second}: paineaalto leviää","{second}: sairaalat täynnä palovammapotilaita"],winter:["Lunta heinäkuussa: iskun noki kiertää maapalloa","Lämpötilat laskevat kaikkialla – {country}: sadot menetetty",'Harmaa taivas jo kolmatta päivää, {refuge}: "olemme unohtaneet sinisen värin"'],calm:['Tutkijat vakuuttavat: taivas on "täysin turvallinen"',"Kissa valittiin kunnanjohtajaksi pienessä suomalaiskylässä","Maailman väkiluku {alive} – väestötieteilijät tyytyväisiä",'Tähtitieteilijät raportoivat "poikkeuksellisen vilkkaasta" asteroidiliikenteestä, puhuvat sattumasta',"Sää: aurinkoista, meteorien mahdollisuus mitätön","Tutkimus: useammin ylös katsovat ihmiset ovat onnellisempia"],uneasy:["Kaukoputkien myynti kasvoi 900 %","Kysely: 64 % ihmisistä vilkuilee nyt hermostuneena taivaalle useita kertoja päivässä",'Planeettapuolustusvirasto pyytää lisää määrärahoja "nyt heti, kiitos"',"Kuka on tohtori Kaaos? Interpol julkaisi epätarkan kuvan",'Kypärien myynti räjähti, vaikka asiantuntijoiden mukaan ne ovat "hyödyttömiä asteroideja vastaan"'],panic:['Hallitukset kehottavat pysymään sisällä ja "ajattelemaan positiivisesti"',"Bunkkerien hinnat ohittivat yksityissaarten hinnat",'Miljardöörit kilpaa Marsiin – laukaisuikkuna "yllättäen hyvin suosittu"',"Ihmiskunnasta menetetty {pct} %. Jäljellä: {alive}","Kirkot, moskeijat ja temppelit raportoivat ennätysmäärästä kävijöitä"],endtimes:["Tämä voi olla viimeinen lähetys. Oli ilo, Maapallo.","Eloonjääneitä: {alive}. Planeetta on hiljainen.","Viimeinen sääennuste: tuhkaa, sen jälkeen lisää tuhkaa"],lore:['Tohtori Kaaoksen entinen vuokranantaja: "Maksoi aina ajallaan. Hyvin kohtelias."','Tohtori Kaaoksen äiti: "Hän oli niin hiljainen poika"','Vuotanut muistio paljastaa tohtori Kaaoksen "Vaiheen kaksi"','Tohtori Kaaos tilasi verkosta "hyvin suuria magneetteja"','Tohtori Kaaoksen vanha koulu: "Hän reputti tähtitieteen. Kuulemma kiusallaan."'],rewind:['Outoa déjà vuta kaikkialla – asukkaat "muistavat kuolleensa". Kaupunki: {city}',"Fyysikot ymmällään: kraatteri lähellä kaupunkia {city} katosi yön aikana",'Kalenterit eivät täsmää: miljoonat kertovat "kadottaneensa päivän"']},ex={en:Q_,fi:tx},Ws={en:["Dr. Helena Ruiz, astrophysicist","Prof. Arjun Mehta of the Planetary Institute","retired general Walt Krieger","impact geologist Dr. Sofia Lind","disaster sociologist Prof. Amara Okafor","Dr. Kenji Watanabe, orbital dynamicist"],fi:["Tähtitieteen dosentti Aino Lehtonen","Professori Kalle Mäkelä","Eläkkeellä oleva kenraali Pertti Hirvonen","Törmäysgeologi Sofia Lindqvist","Katastrofitutkija Mervi Koskinen","Ratadynamiikan tutkija Jussi Heikkilä"]};class nx{constructor(t,e,n){this.cities=t,this.publish=e,this.world=n}time=0;queue=[];nextAmbient=6;used=new Map;countryHits=new Map;lastCtx=null;onImpact(t){const e=je(t.lat,t.lon,1),n=this.cities.map(P=>({c:P,d:Math.acos(Math.max(-1,Math.min(1,e.dot(P.dir))))*Bt})).sort((P,E)=>P.d-E.d),a=n[0],s=t.report.cities,r=s[0]&&s[0].killed>t.report.total*.3?s[0].city:a.c,o=n.find(P=>P.c===r).d,l=s[1]?.city??n.find(P=>P.c!==r&&P.d<Math.max(600,t.lightR))?.c,c=n.find(P=>P.c!==r&&P.c!==l&&P.c.alive>P.c.pop0*.6&&P.d>t.blastR)?.c,h=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+t.lon/15)%24+24)%24,d=(this.countryHits.get(r.cc)??0)+(o<800?1:0);o<800&&this.countryHits.set(r.cc,d);const u={city:r,dist:o,second:l,refuge:c,ocean:Qs(t.lat,t.lon),energyMt:t.energyMt,craterKm:t.craterR*2,diameterM:t.diameterM,dead:t.report.total,mag:t.magnitude,hour:Math.floor(h),minute:Math.floor(h%1*60),hits:d,expert:Math.floor(Math.random()*Ws.en.length),drop:Math.round(3+Math.min(60,Math.log10(1+t.report.total)*4+Math.random()*6))};this.lastCtx=u;const p=t.report.cities.find(P=>P.city===r),g=o<Math.max(t.blastR,r.radiusKm)&&(p?.killed??0)>5e3;let v;t.water&&t.report.total<1e3?v="ocean":t.report.total<50?v=t.airburst&&o<t.lightR?"airburstShow":"harmless":g?v=u.hour<5?"cityNight":"cityDirect":t.airburst&&o<t.lightR&&t.report.total<1e5?v="airburstShow":o<400?v="cityNear":v="rural",this.schedule(.2,v,u,!0);const m=["expert"],f=t.report.total;g&&mu[r.name]&&this.schedule(4,"landmark",u,!0),d>=2&&m.push("repeat"),!t.water&&f>100&&t.thermalR>1&&m.push("fires"),f>1e4&&c&&m.push("refugees","animals"),f>1e5&&m.push("markets","insurance"),f>1e5&&!t.water&&m.push("sports"),f>1e3&&m.push("politics","social","conspiracy"),t.magnitude>=5.5&&c&&m.push("quake"),t.water&&t.energyMt>5&&o<2500&&m.push("tsunami","tsunami"),t.craterR>.15&&!t.water&&m.push("crater"),l&&f>1e4&&m.push("neighbor"),t.globalKill>.005&&m.push("winter"),Eo(m);const b=Math.min(m.length,f>1e6?5:f>1e3?4:2),y=new Set;let _=6;for(const P of m){if(y.size>=b)break;y.has(P)||(y.add(P),this.schedule(_,P,u,P==="tsunami"),_+=6+Math.random()*6)}t.globalKill>.05&&this.schedule(2.5,"global",u,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+_+15)}onTsunamiHit(t,e,n,a,s){const o={...this.lastCtx??this.emptyCtx(),city:t,dead:e,runup:n,ocean:Qs(a,s),dist:0};this.schedule(0,"tsunamiHit",o,!0)}onIce(t,e,n,a,s){const r=this.placeCtx(t,e,s.total);r.sea=a,r.vol=n,this.schedule(.2,"iceStrike",r,!0);const o=["expert","markets","politics","social","conspiracy"];Eo(o),o.slice(0,2).forEach((l,c)=>this.schedule(8+c*9,l,r,!1)),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onBoil(t,e,n,a,s,r){const o=this.placeCtx(t,e,s.total);o.sea=a,o.vol=n,this.schedule(.2,"boilStart",o,!0);const l=["expert","animals","markets","conspiracy","social"];Eo(l),l.slice(0,2).forEach((c,h)=>this.schedule(8+h*9,c,o,!1)),r>.05&&this.schedule(4,"global",o,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onSeaLevel(t,e,n,a){const s=this.cities.filter(u=>u.alive>u.pop0*.2),r=a?s.filter(u=>a.has(u)):[],o=(r.length?r:s).slice(0,60),l=o[Math.floor(Math.random()*o.length)]??this.cities[0],c=this.lastCtx??this.emptyCtx(),h={...c,city:l,refuge:c.refuge,sea:t,dist:0};let d;e?d=n>=2500?"waterWorld":"seaRise":n<=-1e4?d="dryWorld":n===-130?d="shelfDry":d="seaFall",this.schedule(.5,d,h,!0)}onCityFlooded(t,e,n){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==t&&r.cc===t.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"cityFlooded",{...a,city:t,refuge:s,dead:e,sea:n,dist:0},!0)}placeCtx(t,e,n){const a=je(t,e,1),s=this.cities.map(l=>({c:l,d:Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*Bt})).sort((l,c)=>l.d-c.d),r=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+e/15)%24+24)%24,o={city:s[0].c,dist:s[0].d,second:s[1].c,refuge:s.find(l=>l.c.alive>l.c.pop0*.6&&l.d>300)?.c,ocean:Qs(t,e),energyMt:0,craterKm:0,diameterM:0,dead:n,mag:0,hour:Math.floor(r),minute:Math.floor(r%1*60),hits:0,expert:Math.floor(Math.random()*Ws.en.length),drop:Math.round(4+Math.random()*12)};return this.lastCtx=o,o}onPlagueRelease(t,e){const n={...this.placeCtx(t.lat,t.lon,0),city:t,virus:e};this.schedule(4,"plagueZero",n,!0)}onPlagueSpread(t,e,n){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueSpread",{...a,city:t,second:e??a.second,virus:n,dist:0},!0)}onPlagueCity(t,e,n){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==t&&r.cc===t.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"plagueCity",{...a,city:t,refuge:s,dead:e,virus:n,dist:0},!0)}onPlagueWave(t,e,n){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueWave",{...a,sick:t,dead:e,virus:n},!0)}onPlagueEnd(t,e,n){const a=this.lastCtx??this.emptyCtx();this.schedule(1,"plagueEnd",{...a,city:n??a.city,dead:t,virus:e},!0)}onRewind(){this.queue=[],this.countryHits.clear(),this.lastCtx&&this.schedule(1.5,"rewind",this.lastCtx,!0)}update(t){for(this.time+=t,this.queue.sort((e,n)=>e.at-n.at);this.queue.length&&this.queue[0].at<=this.time;){const e=this.queue.shift();this.publish(this.render(e.cat,e.ctx),e.breaking)}if(this.time>=this.nextAmbient&&this.queue.length===0){const e=this.world(),n=e.dead/e.total;let a;e.alive<e.total*.03?a=Math.random()<.5?"extinction":"endtimes":Math.random()<.2&&n>0?a="lore":n<1e-5?a="calm":n<.02?a="uneasy":n<.7?a="panic":a="endtimes",this.publish(this.render(a,this.lastCtx??this.emptyCtx()),!1),this.nextAmbient=this.time+18+Math.random()*20}}schedule(t,e,n,a){this.queue.push({at:this.time+t,cat:e,ctx:n,breaking:a})}emptyCtx(){const t=this.cities[Math.floor(Math.random()*40)];return{city:t,dist:0,refuge:t,ocean:"pacific",energyMt:0,craterKm:0,diameterM:0,dead:0,mag:0,hour:12,minute:0,hits:0,expert:0,drop:5}}render(t,e){const n=ls(),a=ex[n][t],s=`${n}:${t}`,r=this.used.get(s)??[];let o=Math.floor(Math.random()*a.length);for(let g=0;g<6&&r.includes(o);g++)o=Math.floor(Math.random()*a.length);r.push(o),r.length>Math.max(1,a.length-2)&&r.shift(),this.used.set(s,r);const l=g=>g?n==="fi"?g.nameFi:g.name:"—",c=this.world(),h=e.city?mu[e.city.name]:void 0,d=e.city?Yv[e.city.cc]:void 0,u={city:l(e.city),country:d?d[n]:"—",dead:vn(e.dead),energy:as(e.energyMt),crater:sa(e.craterKm),dist:Math.round(e.dist),landmark:h?h[n]:l(e.city),time:n==="fi"?`${e.hour}.${String(e.minute).padStart(2,"0")}`:`${e.hour}:${String(e.minute).padStart(2,"0")}`,second:l(e.second??e.refuge),refuge:l(e.refuge??e.second),ocean:tt(`ocean.${e.ocean}`),mag:de(Math.max(0,e.mag),1),hits:e.hits,expert:Ws[n][e.expert%Ws[n].length],diam:tr(Math.max(10,e.diameterM*.1)),tag:(e.city?.name??"Earth").replace(/[^A-Za-z0-9]/g,""),alive:vn(c.alive),pct:de(c.dead/c.total*100,1),drop:e.drop,runup:de(e.runup??0,0),sea:An(e.sea??0),vol:`${vn(e.vol??0)} km³`,virus:e.virus??"—",sick:vn(e.sick??0)};let p=Rh(a[o],u);return p=p.charAt(0).toUpperCase()+p.slice(1),p}}function Eo(i){for(let t=i.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}}kh();G_();const ix=document.getElementById("stage"),Sn=new tv({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"}),er=Math.min(window.devicePixelRatio,2);Sn.setPixelRatio(er);Sn.setSize(window.innerWidth,window.innerHeight);Sn.outputColorSpace=Ce;ix.appendChild(Sn.domElement);const un=new ev;un.background=new Et(0,0,0);const _e=new rn(45,window.innerWidth/window.innerHeight,.01,4e6),La=new xv(Sn);La.addPass(new Mv(un,_e));const Oh=new ba(new St(window.innerWidth/2,window.innerHeight/2),.8,.55,1);La.addPass(Oh);La.addPass(new bv);const Me=new qv,he=new Qv;Wl.load(t_,gi).then(i=>{he.grid=i}).catch(i=>console.warn("population grid",i));const Wt=new $_,Rr=new Z_,Ke=new nx(he.cities,(i,t)=>Rr.push(i,t),()=>({alive:he.alive,dead:he.dead,total:gi})),kn=i=>ls()==="fi"?i.nameFi:i.name,Cr=new b_(he,(i,t,e,n)=>{Wt.log(tt("log.tsunami",{city:kn(i),runup:Math.round(e),n:Pe(t)}),"global"),Ke.onTsunamiHit(i,t,e,n.lat,n.lon),Da()}),cn=new V_,Zt=new R_;Cr.seaLevel=()=>Zt.level;const Ii=[];let To=0;function Kl(i,t){Ii.push({prio:i,run:t}),Ii.sort((e,n)=>n.prio-e.prio),Ii.length=Math.min(Ii.length,8)}function ax(i){To-=i,!(To>0||!Ii.length)&&(Ii.shift().run(),To=5)}const $n=new hr(he,(i,t)=>Kl(i.pop0,()=>{Wt.log(tt("log.flooded",{city:kn(i),n:Pe(t)}),"global"),Ke.onCityFlooded(i,t,Zt.level)})),oe=new c_(he),mr=new D_,Pr=new I_;let Jn="",Cn=Date.now();try{const i=Number(localStorage.getItem("drchaos.clock.v1"));i>0&&(Cn=i)}catch{}let nr=0;const sx=[1e6,1e8,1e9];let El=0;oe.onSpread=(i,t)=>{t&&Pr.add(t.dir,i.dir,Ui),nr++,t&&(nr<=4||i.pop0>12e6)&&Kl(i.pop0*(nr<=4?10:1),()=>{Wt.log(tt("log.plagueSpread",{city:kn(i),from:kn(t)}),"global"),Ke.onPlagueSpread(i,t,Jn)})};oe.onOverwhelmed=i=>Kl(i.pop0*2,()=>{Wt.log(tt("log.plagueCity",{city:kn(i)}),"global"),Ke.onPlagueCity(i,Math.round(i.pop0-i.alive),Jn)});oe.onBurnout=()=>{Wt.log(tt("log.plagueEnd",{n:vn(oe.totalDead)}),"global"),Ke.onPlagueEnd(oe.totalDead,Jn),Da()};const Nt={uImpacts:{value:Me.texture},uTime:{value:0},uSunDir:{value:ph(new Date(Cn))},uCamAlt:{value:2e4},uPrev:{value:new Xt(1,0,0,0)},uPrevR:{value:new Xt},uDayAlways:{value:0},uRealTime:{value:0},uFxTime:{value:0},uTerrainExag:{value:1},uTgt:{value:Array.from({length:fa},()=>new Xt(1,0,0,-1))},uTgtR:{value:new Array(fa).fill(0)},uPxScale:{value:800},uSeaLevel:{value:0},uSeaFill:{value:null},uHasSeaFill:{value:0},uSeaAvg:{value:new k(.004,.05,.08)},uSick:{value:null},uHasSick:{value:0}},Ea=Vv();Lv(Ea.elev.load,Ea.elev.maxZ);document.getElementById("attrib").textContent=Ea.credit;document.getElementById("attribFull").textContent=Ea.attribution;Nt.uSick.value=mr.texture;const vi=new Fv(Sn,Nt,Me,Ea);setTimeout(()=>Bv(Ea).then(i=>{Nt.uSeaFill.value=i,Nt.uHasSeaFill.value=1,Nt.uSeaAvg.value.fromArray(i.userData.avg)}).catch(i=>console.warn("sea fill",i)),4e3);un.add(vi.group);un.add(C_(Nt.uSunDir,Nt.uCamAlt,Nt.uDayAlways));const Bh=P_();un.add(Bh);un.add(Pr.group);const zh=new H_(he.cities,Nt.uSunDir,Nt.uDayAlways);un.add(zh.points);const gr=new hv(16777215,2.5);un.add(gr,gr.target,new dv(4210768,1.2));const Tl=i=>i.reduce((t,e)=>t+(e.waterKm3??0),0);if(Me.load()){try{const i=JSON.parse(localStorage.getItem("drchaos.pop.v1")||"null");i&&he.restore(i);const t=JSON.parse(localStorage.getItem("drchaos.flood.v1")||"null");t&&$n.restore(t);const e=JSON.parse(localStorage.getItem("drchaos.plague.v1")||"null");e&&(oe.restore(e.e),Jn=e.name??"")}catch{}Zt.snap(Tl(Me.impacts))}const ye=new Xv(_e,Sn.domElement),Hh=()=>21e3*Math.max(1,.85/_e.aspect);{const i=En(Nt.uSunDir.value);ye.lat=25,ye.lon=i.lon,ye.range=7e4,ye.flyTo(25,i.lon+10,Hh(),3.5)}let Wn=0,Ui=0,Qe=1,Ao=0;const fi=[],Ni=[];let Ja=0;function rx(i,t){const e=vi.sampleColor(i,t);let n=!1;if(e){const[r,o,l]=e,c=.2126*r+.7152*o+.0722*l;n=l>r+12&&l>o*.85&&c<120}const a=vi.sampleElevation(i,t);if(a===null)return n;const s=Zt.level;return s<-.05?a<s&&a!==0:a<-10||a===0||a<2&&n||s>.05&&a<s}function Vh(i,t){let e=he.cities[0],n=1/0;for(const r of he.cities){const o=Ev(i,r.dir);o<n&&(n=o,e=r)}if(n<40)return kn(e);if(n<400)return tt("where.near",{d:Math.round(n),city:kn(e)});const{lat:a,lon:s}=En(i);return t?tt(`ocean.${Qs(a,s)}`):Ph(a,s)}const ox=i=>{const t=Vh(new k(...i.dir),i.water);return i.kind==="plague"?`${t} · ☣ ${i.label??""}`:i.kind==="ice"||i.kind==="boil"?`${t} · ${i.kind==="ice"?"❄":"♨"} ${vn(Math.abs(i.waterKm3??0))} km³`:`${t} · ${as(i.energyMt)}`},di=[];function lx(){for(let e=di.length-1;e>=0;e--)di[e].m.done&&di.splice(e,1);const i=Nt.uTgt.value,t=Nt.uTgtR.value;for(let e=0;e<fa;e++){const n=di[di.length-1-e];n?(i[e].set(n.dir.x,n.dir.y,n.dir.z,n.m.progress),t[e]=n.r):i[e].w=-1}}function Gh(i){const t={...Wt.spec},e=Wt.result,{lat:n,lon:a}=En(i),s=rx(n,a);let r;if(e.kind==="plague"){const o=oe.nearest(i.clone().normalize(),1500);if(o<0){Wt.log(tt("log.plagueNobody"),"info");return}const l=oe.nodes[o].city,c=je(l.lat,l.lon,Bt+Math.max(0,vi.sampleElevation(l.lat,l.lon)??0)/1e3),h={...Wt.strain},d=Wt.weaponName;r=new Eu(c,30,()=>cx(o,h,d),"bio"),fi.push(r),di.push({m:r,dir:c.clone().normalize(),r:0}),un.add(r.group),cn.whoosh(r.duration,.2);return}if(e.kind==="boil"){if(!s){Wt.log(tt("log.boilLand"),"info");return}r=new Eu(i,e.thermalR,()=>Ru(i,e,t.diameterM,s))}else{const o=e.kind==="ice"?Math.min(t.diameterM,8e5):t.diameterM;r=new N_(i,e.burstAltKm,o,t.composition,_e,()=>Ru(i,e,t.diameterM,s))}fi.push(r),di.push({m:r,dir:i.clone().normalize(),r:e.kind==="boil"?e.thermalR:Math.max(e.blastR,e.craterR)}),un.add(r.group),cn.whoosh(r.duration,e.kind==="boil"?.5:Math.min(1,Math.log10(t.diameterM)/5))}function Wh(){const i=Me.impacts[Me.impacts.length-150];return i&&delete i.snap,JSON.stringify({p:he.serialize(),e:oe.strain||oe.totalDead>0?oe.serialize():null,f:$n.serialize(),v:Jn,d:Cn})}function cx(i,t,e){const n=oe.nodes[i].city,a=Wh();Me.add({lat:n.lat,lon:n.lon,dir:[n.dir.x,n.dir.y,n.dir.z],t0:Wn,tReal0:Ui,tsuK:0,tsuCap:0,tsuReach:0,craterR:0,blastR:0,thermalR:0,lightR:0,burstAltKm:0,fireLife:0,water:!1,seed:0,energyMt:0,name:e,kind:"plague",label:e,snap:a}),oe.strain||(nr=0,El=0),Jn=e,oe.release(t,i,Wn),Wt.log(tt("log.plague",{name:e,city:kn(n)}),"global"),Ke.onPlagueRelease(n,e),Qe<86400&&setTimeout(()=>Wt.log(tt("log.plagueHint"),"info"),3e3),Da()}let Au=!1;function Ru(i,t,e,n){const{lat:a,lon:s}=En(i),r=i.clone().normalize(),o=f_(t,n),l=Wh(),c=Me.add({lat:a,lon:s,dir:[r.x,r.y,r.z],t0:Wn,tReal0:Ui,tsuK:o.K,tsuCap:o.cap,tsuReach:o.reach,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,burstAltKm:t.burstAltKm,fireLife:t.fireLife,water:n,seed:Math.random()*1e3,energyMt:t.energyMt,name:`${e} m`,globalKill:t.globalKill,kind:t.kind,waterKm3:t.waterKm3,snap:l});if(t.kind!=="boil"){const y=new z_(i,t,n);un.add(y.group),Ni.push({fx:y,pos:i.clone()})}const h=Zt.targetLevel;t.waterKm3&&(Zt.add(t.waterKm3),Wt.refreshText());const d=he.applyImpact(c,Me.impacts.filter(y=>y!==c)),u=Vh(r,n),p=`${vn(Math.abs(t.waterKm3))} km³`;let g=t.kind==="ice"?tt("log.ice",{where:u,vol:p,sea:An(Zt.targetLevel)}):t.kind==="boil"?tt("log.boil",{where:u,vol:p,sea:An(Zt.targetLevel)}):tt(t.airburst?"log.airburst":"log.impact",{energy:as(t.energyMt),where:u});g+=" — "+(d.total>0?tt("log.dead",{n:Pe(d.total)}):tt("log.none")),d.cities.length&&(g+=`<br>${d.cities.slice(0,3).map(y=>`${kn(y.city)} −${Pe(y.killed)}`).join(", ")}`),Wt.log(g),t.globalKill>.005&&(he.queueGlobal(t.globalKill),Wt.log(tt(t.kind==="boil"?"log.steam":"log.winter",{pct:Pe(t.globalKill*100)}),"global")),Cr.onImpact(c),t.kind==="ice"?Ke.onIce(a,s,t.waterKm3,Zt.targetLevel-h,d):t.kind==="boil"?Ke.onBoil(a,s,-t.waterKm3,Zt.targetLevel-h,d,t.globalKill):Ke.onImpact({lat:a,lon:s,water:n,airburst:t.airburst,energyMt:t.energyMt,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,diameterM:e,magnitude:t.magnitude,globalKill:t.globalKill,report:d}),t.waterKm3&&!Au&&Qe<3600&&Math.abs(Zt.targetLevel-h)>.3&&(Au=!0,setTimeout(()=>Wt.log(tt("log.seaHint"),"info"),2500));const v=_e.position.distanceTo(i),m=i.dot(_e.position.clone().sub(i))>0,f=t.kind==="boil"?.35:Math.min(1,Math.max(0,(Math.log10(t.energyMt)+3)/11)),b=t.kind==="boil"?.3:Math.min(1,(t.lightR*2+50)/v);m&&Wt.flash(Math.min(.9,f*.9*(.3+b))),Ja=Math.max(Ja,f*b),cn.boom(f,b),Da()}function Da(){Me.save();try{localStorage.setItem("drchaos.pop.v1",JSON.stringify(he.serialize())),localStorage.setItem("drchaos.flood.v1",JSON.stringify($n.serialize())),localStorage.setItem("drchaos.plague.v1",JSON.stringify({e:oe.serialize(),name:Jn}))}catch{}kr()}function kr(){try{localStorage.setItem("drchaos.clock.v1",String(Math.round(Cn)))}catch{}}setInterval(kr,1e4);window.addEventListener("pagehide",kr);document.addEventListener("visibilitychange",()=>{document.hidden&&kr()});const Xh=[1,5,20,60,150,400,1e3,2500,5e3],Kh=[-5,-60,-130,-1e3,-3e3,-6e3,-1e4];let Al=0,Rl=0;function jh(){Al=Math.max(0,...Xh.filter(i=>Zt.level>=i)),Rl=Math.min(0,...Kh.filter(i=>Zt.level<=i))}jh();function ux(){const i=Xh.filter(e=>e>Al&&Zt.level>=e).pop();i!==void 0&&(Al=i,Ke.onSeaLevel(Zt.level,!0,i,$n.coastal),Wt.log(`${tt("stat.sea")}: <b>${An(Zt.level)}</b>`,"global"));const t=Kh.filter(e=>e<Rl&&Zt.level<=e).pop();t!==void 0&&(Rl=t,Ke.onSeaLevel(Zt.level,!1,t,$n.coastal),Wt.log(`${tt("stat.sea")}: <b>${An(Zt.level)}</b>`,"global"))}ye.onTap=(i,t)=>{cn.unlock();const e=ye.pick(i,t);e&&(Gh(e),qh(e))};ye.onHover=(i,t)=>{if(i===null||t===null){Nt.uPrev.value.w=0;return}const e=ye.pick(i,t);e?qh(e):Nt.uPrev.value.w=0};function qh(i){const t=i.clone().normalize();Nt.uPrev.value.set(t.x,t.y,t.z,1)}function Yh(){const i=Wt.result;Nt.uPrevR.value.set(i.craterR,i.blastR,i.thermalR,i.lightR)}Wt.onChange=Yh;Wt.seaKm3=()=>Zt.targetKm3;Yh();window.addEventListener("pointerdown",()=>cn.unlock(),{once:!0});const Ee=i=>document.getElementById(i),ss=Ee("menu"),Lr=i=>{ss.classList.toggle("hidden",!i),Ee("btnMenu").setAttribute("aria-expanded",String(i)),Ee("btnMenu").classList.toggle("on",i)};Ee("btnMenu").addEventListener("click",i=>{i.stopPropagation(),Lr(ss.classList.contains("hidden"))});ss.addEventListener("click",i=>i.stopPropagation());window.addEventListener("pointerdown",i=>{!ss.classList.contains("hidden")&&!ss.contains(i.target)&&i.target!==Ee("btnMenu")&&!Ee("btnMenu").contains(i.target)&&Lr(!1)});for(const i of["btnTime","btnHelp","btnHome"])Ee(i).addEventListener("click",()=>Lr(!1));Ee("btnSun").addEventListener("click",()=>{Nt.uDayAlways.value=Nt.uDayAlways.value?0:1,Ee("btnSun").classList.toggle("on",!!Nt.uDayAlways.value),Wt.log(tt(Nt.uDayAlways.value?"log.dayOn":"log.dayOff"),"info")});Ee("btnSound").addEventListener("click",()=>{cn.enabled=!cn.enabled,Ee("btnSound").querySelector("span").innerHTML=cn.enabled?fr.sound:fr.mute,Ee("btnSound").classList.toggle("on",cn.enabled)});Ee("btnHome").addEventListener("click",()=>ye.flyTo(ye.lat,ye.lon,Hh(),2));const $h=new J_(()=>Me.impacts,ox,i=>{cn.unlock(),cn.rewind(),document.body.classList.add("warping"),setTimeout(()=>{for(const n of fi)n.dispose();fi.length=0;for(const n of Ni)n.fx.dispose();Ni.length=0;for(const n of di)n.m.done=!0;const t=Me.impacts[i];let e=null;try{e=t?.snap?JSON.parse(t.snap):null}catch{e=null}Me.truncate(i),Cr.clear(),Pr.clear(),Ii.length=0,e?(he.restore(e.p),oe.restore(e.e),$n.restore(e.f),Jn=e.v??"",e.d&&(Cn=e.d),Zt.snap(Tl(Me.impacts))):(he.replay(Me.impacts,Me.impacts.map(n=>n.globalKill??0)),oe.reset(),Zt.snap(Tl(Me.impacts)),$n.reset(),$n.update(Zt.level)),mr.dirty=!0,jh(),Wt.refreshText(),Da(),Ke.onRewind(),Wt.log(tt("log.rewound",{label:$h.labelFor(i)}),"info")},900),setTimeout(()=>document.body.classList.remove("warping"),1900)});Ee("btnTime").addEventListener("click",()=>$h.open());function hx(){const i=Ee("cityList");i.innerHTML="";for(const t of he.cities.map(kn).sort((e,n)=>e.localeCompare(n,ls()))){const e=document.createElement("option");e.value=t,i.appendChild(e)}}function Zh(){document.querySelectorAll(".langseg button").forEach(i=>i.classList.toggle("on",i.dataset.lang===ls())),hx(),Rr.refreshTag()}document.querySelectorAll(".langseg button").forEach(i=>i.addEventListener("click",()=>a_(i.dataset.lang)));Ah(()=>{Zh(),Rr.clear()});Zh();const vr=Ee("help");Ee("btnHelp").addEventListener("click",()=>vr.classList.remove("hidden"));Ee("btnHelpClose").addEventListener("click",()=>{vr.classList.add("hidden"),cn.unlock()});try{localStorage.getItem("drchaos.seenHelp")||(vr.classList.remove("hidden"),localStorage.setItem("drchaos.seenHelp","1"))}catch{vr.classList.remove("hidden")}const Xs=Ee("search");Xs.addEventListener("change",()=>{const i=Xs.value.trim().toLowerCase(),t=he.cities.find(e=>e.name.toLowerCase()===i||e.nameFi.toLowerCase()===i);t&&(ye.flyTo(t.lat,t.lon,45,3.5),Xs.value="",Xs.blur(),Lr(!1))});const ra=[0,1,3600,86400,2592e3],Qa=864e5;let _r=null,Jh=1;function ir(i){i>0&&(Jh=i),Qe=i,_r=i>=86400?_r??(Cn%Qa+Qa)%Qa:null,document.querySelectorAll("#timeCtl button").forEach(t=>t.classList.toggle("on",Number(t.dataset.speed)===i)),Wt.log(i===0?tt("log.paused"):tt("log.speed",{n:tt(`speed.${ra.indexOf(i)}`)}),"info")}document.querySelectorAll("#timeCtl button").forEach(i=>i.addEventListener("click",()=>ir(Number(i.dataset.speed))));window.addEventListener("keydown",i=>{i.target?.tagName!=="INPUT"&&(i.code==="Space"&&(i.preventDefault(),ir(Qe===0?Jh:0)),i.key==="."&&ir(ra[Math.min(ra.length-1,ra.indexOf(Qe)+1)]),i.key===","&&ir(ra[Math.max(0,ra.indexOf(Qe)-1)]))});function dx(i){const t=Math.floor(i/3600),e=Math.floor(i%3600/60),n=Math.floor(i%60);return`${t}:${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}ye.terrainAt=(i,t)=>Math.max(Zt.level,vi.sampleElevation(i,t)??0)/1e3*Nt.uTerrainExag.value;window.addEventListener("resize",()=>{_e.aspect=window.innerWidth/window.innerHeight,_e.updateProjectionMatrix(),Sn.setSize(window.innerWidth,window.innerHeight),La.setSize(window.innerWidth,window.innerHeight),Oh.resolution.set(window.innerWidth/2,window.innerHeight/2)});let Ro=performance.now(),Co=0,Po=0,ko=0;const fx=new Et(.32,.55,.95),Lo=new k;function jl(i){const t=Math.max(0,Math.min(.1,(i-Ro)/1e3));Ro=Math.max(Ro,i),Ui+=t,Wn+=t*Qe,Cn+=t*Qe*1e3,Ao+=t*Math.min(Qe,10),Nt.uFxTime.value=Ao,Nt.uTime.value=Wn,Nt.uRealTime.value=Ui,Co-=t*Math.max(1,Qe),Co<=0&&(ph(new Date(_r===null?Cn:Math.floor(Cn/Qa)*Qa+_r),Nt.uSunDir.value),Co=5),Wt.setDate(Cn),Ja*=Math.exp(-t*2.5);const e=Math.max(.01,_e.position.length()-Bt);Ja>.002?(Lo.randomDirection().multiplyScalar(Ja*Math.min(e,ye.range)*.015),ye.setShake(Lo)):ye.setShake(Lo.set(0,0,0)),ye.update(t),Nt.uCamAlt.value=e;const n=Nt.uDayAlways.value?_e.position.clone().normalize():Nt.uSunDir.value;gr.position.copy(_e.position).addScaledVector(n,1e3),gr.target.position.copy(_e.position);const a=1-Math.min(1,Math.max(0,(e-15)/120)),s=Nt.uDayAlways.value?1:Math.min(1,Math.max(0,_e.position.clone().normalize().dot(Nt.uSunDir.value)*3+.3));un.background.setRGB(0,0,0).lerp(fx,a*s),Bh.material.uniforms.uOpacity.value=1-a*s,vi.update(_e,Sn.domElement.height/er*Math.min(er,1.5));const r=Sn.domElement.height/(2*Math.tan(_e.fov*Math.PI/360));Nt.uPxScale.value=r,lx();for(let u=fi.length-1;u>=0;u--)fi[u].update(t,Ui,_e,r)||(fi[u].dispose(),fi.splice(u,1));for(let u=Ni.length-1;u>=0;u--){const p=Ni[u],g=Nt.uDayAlways.value?1:Math.min(1,Math.max(.1,p.pos.clone().normalize().dot(Nt.uSunDir.value)*3+.5));p.fx.update(t,_e.position.distanceTo(p.pos),r,g,_e,Nt.uDayAlways.value?_e.position.clone().normalize():Nt.uSunDir.value)||(p.fx.dispose(),Ni.splice(u,1))}Nh.link(Ni.flatMap(u=>u.fx.cloud?[u.fx.cloud]:[])),Zt.update(t*Qe),Nt.uSeaLevel.value=Zt.level;const o=$n.update(Zt.level),l=oe.update(t*Qe,Wn);if(ax(t),Pr.update(Ui),ko-=t,ko<=0){ko=.25,(oe.strain||mr.dirty)&&mr.update(oe),Nt.uHasSick.value=oe.totalDead>0||oe.strain?1:0;const u=oe.strain?oe.infectedPersons():0;Wt.setSick(u);const p=sx.filter(g=>g>El&&u>=g).pop();p&&(El=p,Ke.onPlagueWave(u,oe.totalDead,Jn))}ux(),Po-=t,Po<=0&&(Wt.setSea(Zt.level,Zt.targetLevel),Po=.25);const c=he.tickGlobal(t*Qe);Cr.update(Wn,u=>Me.impacts.find(p=>p.id===u)),zh.update(Ao,e,er);const h=he.cities.filter(u=>u.alive<u.pop0*.5).length;Wt.setPopulation(he.alive,he.dead,gi,h,Me.impacts.length,he.winterActive),Wt.tick(t),Ke.update(t),Rr.update(t),(c>0||o>0||l>0)&&Math.random()<t*.2&&Da();const d=vi.stats;Wt.setReadout(`${tt("time.clock",{t:dx(Wn)})} · ${Ph(ye.lat,ye.lon)} · ${tt("readout.alt",{alt:e<10?e.toFixed(2):Pe(e)})} · z${d.maxZ}`),La.render(),requestAnimationFrame(jl)}requestAnimationFrame(jl);window.drChaos={controls:ye,store:Me,population:he,globe:vi,sea:Zt,epidemic:oe,camera:_e,launch:Gh,hud:Wt,renderer:Sn,composer:La,frame:jl,get gameTime(){return Wn}};
