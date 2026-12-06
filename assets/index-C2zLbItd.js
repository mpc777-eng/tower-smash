(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const td="170",fg=0,tf=1,pg=2,fm=1,mg=2,Gi=3,Ds=0,hn=1,Xn=2,Rs=0,jr=1,ef=2,nf=3,sf=4,gg=5,Js=100,xg=101,vg=102,_g=103,yg=104,Mg=200,wg=201,bg=202,Sg=203,Iu=204,Du=205,Eg=206,Tg=207,Ag=208,Cg=209,Rg=210,Pg=211,Lg=212,Ig=213,Dg=214,Uu=0,Nu=1,zu=2,no=3,Fu=4,Bu=5,Ou=6,ku=7,ed=0,Ug=1,Ng=2,Ps=0,zg=1,Fg=2,Bg=3,pm=4,Og=5,kg=6,Hg=7,mm=300,io=301,so=302,Hu=303,Gu=304,xc=306,da=1e3,sr=1001,Vu=1002,An=1003,Gg=1004,Fa=1005,wi=1006,Uc=1007,rr=1008,Qi=1009,gm=1010,xm=1011,fa=1012,nd=1013,dr=1014,bi=1015,Ea=1016,id=1017,sd=1018,ro=1020,vm=35902,_m=1021,ym=1022,ri=1023,Mm=1024,wm=1025,$r=1026,oo=1027,rd=1028,od=1029,bm=1030,ad=1031,ld=1033,Al=33776,Cl=33777,Rl=33778,Pl=33779,Wu=35840,qu=35841,Xu=35842,Yu=35843,ju=36196,$u=37492,Zu=37496,Ku=37808,Ju=37809,Qu=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,uh=37821,Ll=36492,hh=36494,dh=36495,Sm=36283,fh=36284,ph=36285,mh=36286,Vg=3200,Wg=3201,Em=0,qg=1,xs="",gn="srgb",wo="srgb-linear",vc="linear",he="srgb",_r=7680,rf=519,Xg=512,Yg=513,jg=514,Tm=515,$g=516,Zg=517,Kg=518,Jg=519,of=35044,Qg=35048,af="300 es",$i=2e3,Hl=2001;class bo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=Math.PI/180,gh=180/Math.PI;function Ta(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function tx(i,t){return(i%t+t)%t}function zc(i,t,e){return(1-e)*i+e*t}function Lo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,o,a,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],R=s[2],T=s[5],C=s[8];return r[0]=o*x+a*_+l*R,r[3]=o*g+a*y+l*T,r[6]=o*p+a*v+l*C,r[1]=c*x+u*_+d*R,r[4]=c*g+u*y+d*T,r[7]=c*p+u*v+d*C,r[2]=h*x+f*_+m*R,r[5]=h*g+f*y+m*T,r[8]=h*p+f*v+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,m=e*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fc=new Ot;function Am(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ex(){const i=Gl("canvas");return i.style.display="block",i}const lf={};function Yo(i){i in lf||(lf[i]=!0,console.warn(i))}function nx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ix(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sx(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Zr(i.r),i.g=Zr(i.g),i.b=Zr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xs?vc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const cf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],hf=[.3127,.329],df=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[wo]:{primaries:cf,whitePoint:hf,transfer:vc,toXYZ:df,fromXYZ:ff,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:cf,whitePoint:hf,transfer:he,toXYZ:df,fromXYZ:ff,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}});let yr;class rx{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yr===void 0&&(yr=Gl("canvas")),yr.width=t.width,yr.height=t.height;const n=yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ox=0;class Cm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ta(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ax=0;class an extends bo{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=sr,s=sr,r=wi,o=rr,a=ri,l=Qi,c=an.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Ta(),this.name="",this.source=new Cm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case da:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case Vu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case da:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case Vu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=mm;an.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(f+1)/2,R=(p+1)/2,T=(u+h)/4,C=(d+x)/4,I=(m+g)/4;return y>v&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=C/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=I/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lx extends bo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends lx{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rm extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cx extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let So=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const h=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==h||c!==f||u!==m){let g=1-a;const p=l*h+c*f+u*m+d*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),T=Math.atan2(R,p*_);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}const v=a*_;if(l=l*g+h*v,c=c*g+f*v,u=u*g+m*v,d=d*g+x*v,g===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-a*f,t[e+2]=c*m+u*f+a*h-l*d,t[e+3]=u*m-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oc=new H,pf=new So;class pr{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),Oa.subVectors(this.max,Io),Mr.subVectors(t.a,Io),wr.subVectors(t.b,Io),br.subVectors(t.c,Io),os.subVectors(wr,Mr),as.subVectors(br,wr),Hs.subVectors(Mr,br);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Hs.z,Hs.y,os.z,0,-os.x,as.z,0,-as.x,Hs.z,0,-Hs.x,-os.y,os.x,0,-as.y,as.x,0,-Hs.y,Hs.x,0];return!kc(e,Mr,wr,br,Oa)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Mr,wr,br,Oa))?!1:(ka.crossVectors(os,as),e=[ka.x,ka.y,ka.z],kc(e,Mr,wr,br,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new H,new H,new H,new H,new H,new H,new H,new H],Kn=new H,Ba=new pr,Mr=new H,wr=new H,br=new H,os=new H,as=new H,Hs=new H,Io=new H,Oa=new H,ka=new H,Gs=new H;function kc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);const a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ux=new pr,Do=new H,Hc=new H;let Os=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ux.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);const e=Do.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(Hc)),this.expandByPoint(Do.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};const Pi=new H,Gc=new H,Ha=new H,ls=new H,Vc=new H,Ga=new H,Wc=new H;let _c=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gc.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(Gc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=ls.dot(this.direction),l=-ls.dot(Ha),c=ls.lengthSq(),u=Math.abs(1-o*o);let d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Gc).addScaledVector(Ha,h),f}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Vc.subVectors(e,t),Ga.subVectors(n,t),Wc.crossVectors(Vc,Ga);let o=this.direction.dot(Wc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);const l=a*this.direction.dot(Ga.crossVectors(ls,Ga));if(l<0)return null;const c=a*this.direction.dot(Vc.cross(ls));if(c<0||l+c>o)return null;const u=-a*ls.dot(Wc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ce{constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,m,x,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=o*u,f=o*d,m=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,m=c*u,x=c*d;e[0]=h+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,m=c*u,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,f=o*d,m=a*u,x=a*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-h*d,e[8]=m*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-x*d}else if(t.order==="XZY"){const h=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=o*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hx,t,dx)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),cs.crossVectors(n,bn),cs.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),cs.crossVectors(n,bn)),cs.normalize(),Va.crossVectors(bn,cs),s[0]=cs.x,s[4]=Va.x,s[8]=bn.x,s[1]=cs.y,s[5]=Va.y,s[9]=bn.y,s[2]=cs.z,s[6]=Va.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],R=n[15],T=s[0],C=s[4],I=s[8],S=s[12],w=s[1],L=s[5],G=s[9],D=s[13],N=s[2],F=s[6],U=s[10],$=s[14],V=s[3],J=s[7],ot=s[11],dt=s[15];return r[0]=o*T+a*w+l*N+c*V,r[4]=o*C+a*L+l*F+c*J,r[8]=o*I+a*G+l*U+c*ot,r[12]=o*S+a*D+l*$+c*dt,r[1]=u*T+d*w+h*N+f*V,r[5]=u*C+d*L+h*F+f*J,r[9]=u*I+d*G+h*U+f*ot,r[13]=u*S+d*D+h*$+f*dt,r[2]=m*T+x*w+g*N+p*V,r[6]=m*C+x*L+g*F+p*J,r[10]=m*I+x*G+g*U+p*ot,r[14]=m*S+x*D+g*$+p*dt,r[3]=_*T+y*w+v*N+R*V,r[7]=_*C+y*L+v*F+R*J,r[11]=_*I+y*G+v*U+R*ot,r[15]=_*S+y*D+v*$+R*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*h+n*c*h+s*a*f-n*l*f)+x*(+e*l*f-e*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*d+e*a*h+s*o*d-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=d*g*c-x*h*c+x*l*f-a*g*f-d*l*p+a*h*p,y=m*h*c-u*g*c-m*l*f+o*g*f+u*l*p-o*h*p,v=u*x*c-m*d*c+m*a*f-o*x*f-u*a*p+o*d*p,R=m*d*l-u*x*l-m*a*h+o*x*h+u*a*g-o*d*g,T=e*_+n*y+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=_*C,t[1]=(x*h*r-d*g*r-x*s*f+n*g*f+d*s*p-n*h*p)*C,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*C,t[3]=(d*l*r-a*h*r-d*s*c+n*h*c+a*s*f-n*l*f)*C,t[4]=y*C,t[5]=(u*g*r-m*h*r+m*s*f-e*g*f-u*s*p+e*h*p)*C,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*C,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*f+e*l*f)*C,t[8]=v*C,t[9]=(m*d*r-u*x*r-m*n*f+e*x*f+u*n*p-e*d*p)*C,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*d*r-u*n*c+e*d*c+o*n*f-e*a*f)*C,t[12]=R*C,t[13]=(u*x*s-m*d*s+m*n*h-e*x*h-u*n*g+e*d*g)*C,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*C,t[15]=(o*d*s-u*a*s+u*n*l-e*d*l-o*n*h+e*a*h)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,m=r*d,x=o*u,g=o*d,p=a*d,_=l*c,y=l*u,v=l*d,R=n.x,T=n.y,C=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(h+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+y)*C,s[9]=(g-_)*C,s[10]=(1-(h+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Sr.set(s[0],s[1],s[2]).length();const o=Sr.set(s[4],s[5],s[6]).length(),a=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);const c=1/r,u=1/o,d=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=$i){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s);let f,m;if(a===$i)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hl)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$i){const l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(o-r),h=(e+t)*c,f=(n+s)*u;let m,x;if(a===$i)m=(o+r)*d,x=-2*d;else if(a===Hl)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Sr=new H,Jn=new ce,hx=new H(0,0,0),dx=new H(1,1,1),cs=new H,Va=new H,bn=new H,mf=new ce,gf=new So;class Ei{constructor(t=0,e=0,n=0,s=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class cd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fx=0;const xf=new H,Er=new So,Li=new ce,Wa=new H,Uo=new H,px=new H,mx=new So,vf=new H(1,0,0),_f=new H(0,1,0),yf=new H(0,0,1),Mf={type:"added"},gx={type:"removed"},Tr={type:"childadded",child:null},qc={type:"childremoved",child:null};class Ge extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new H,e=new Ei,n=new So,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ot}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Uo,Wa,this.up):Li.lookAt(Wa,Uo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Li),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gx),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new H(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new H,Ii=new H,Xc=new H,Di=new H,Ar=new H,Cr=new H,wf=new H,Yc=new H,jc=new H,$c=new H,Zc=new de,Kc=new de,Jc=new de;class si{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ii.subVectors(n,e),Xc.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(Ii),l=Qn.dot(Xc),c=Ii.dot(Ii),u=Ii.dot(Xc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zc.setScalar(0),Kc.setScalar(0),Jc.setScalar(0),Zc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ii.subVectors(t,e),Qn.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Qn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return si.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ar.subVectors(s,n),Cr.subVectors(r,n),Yc.subVectors(t,n);const l=Ar.dot(Yc),c=Cr.dot(Yc);if(l<=0&&c<=0)return e.copy(n);jc.subVectors(t,s);const u=Ar.dot(jc),d=Cr.dot(jc);if(u>=0&&d<=u)return e.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ar,o);$c.subVectors(t,r);const f=Ar.dot($c),m=Cr.dot($c);if(m>=0&&f<=m)return e.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Cr,a);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return wf.subVectors(r,s),a=(d-u)/(d-u+(f-m)),e.copy(s).addScaledVector(wf,a);const p=1/(g+x+h);return o=x*p,a=h*p,e.copy(n).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=tx(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qc(o,r,t+1/3),this.g=Qc(o,r,t),this.b=Qc(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Pm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ne.fromWorkingColorSpace(en.copy(this),t),Math.round(vn(en.r*255,0,255))*65536+Math.round(vn(en.g*255,0,255))*256+Math.round(vn(en.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(en.copy(this),e);const n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=gn){ne.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(qa);const n=zc(us.h,qa.h,e),s=zc(us.s,qa.s,e),r=zc(us.l,qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Wt;Wt.NAMES=Pm;let xx=0,mr=class extends bo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ta(),this.name="",this.blending=jr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Du,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Iu&&(n.blendSrc=this.blendSrc),this.blendDst!==Du&&(n.blendDst=this.blendDst),this.blendEquation!==Js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class xn extends mr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new H,Xa=new Xt;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Lo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Lo(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Lo(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Lo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Lo(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==of&&(t.usage=this.usage),t}}class Lm extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Im extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Oe extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let vx=0;const Un=new ce,tu=new Ge,Rr=new H,Sn=new pr,No=new pr,qe=new H;class De extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Am(t)?Im:Lm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return tu.lookAt(t),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,No.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,No.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(No.min),Sn.expandByPoint(No.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qe.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),qe.add(Rr)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new H,l[I]=new H;const c=new H,u=new H,d=new H,h=new Xt,f=new Xt,m=new Xt,x=new H,g=new H;function p(I,S,w){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,w),h.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),u.sub(c),d.sub(c),f.sub(h),m.sub(h);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),a[I].add(x),a[S].add(x),a[w].add(x),l[I].add(g),l[S].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,S=_.length;I<S;++I){const w=_[I],L=w.start,G=w.count;for(let D=L,N=L+G;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new H,v=new H,R=new H,T=new H;function C(I){R.fromBufferAttribute(s,I),T.copy(R);const S=a[I];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(T,S);const L=v.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,S=_.length;I<S;++I){const w=_[I],L=w.start,G=w.count;for(let D=L,N=L+G;D<N;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,d=new H;if(t)for(let h=0,f=t.count;h<f;h+=3){const m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new we(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new ce,Vs=new _c,Ya=new Os,Sf=new H,ja=new H,$a=new H,Za=new H,eu=new H,Ka=new H,Ef=new H,Ja=new H;class oe extends Ge{constructor(t=new De,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(eu.fromBufferAttribute(d,t),o?Ka.addScaledVector(eu,u):Ka.addScaledVector(eu.sub(e),u))}e.add(Ka)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(Ya.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ya,Sf)===null||Vs.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){const g=h[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){const T=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);s=Qa(this,p,t,n,c,u,d,T,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Qa(this,o,t,n,c,u,d,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){const g=h[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){const T=v,C=v+1,I=v+2;s=Qa(this,p,t,n,c,u,d,T,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const _=g,y=g+1,v=g+2;s=Qa(this,o,t,n,c,u,d,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function _x(i,t,e,n,s,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ds,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function Qa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ja),i.getVertexPosition(l,$a),i.getVertexPosition(c,Za);const u=_x(i,t,e,n,ja,$a,Za,Ef);if(u){const d=new H;si.getBarycoord(Ef,ja,$a,Za,d),s&&(u.uv=si.getInterpolatedAttribute(s,a,l,c,d,new Xt)),r&&(u.uv1=si.getInterpolatedAttribute(r,a,l,c,d,new Xt)),o&&(u.normal=si.getInterpolatedAttribute(o,a,l,c,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new H,materialIndex:0};si.getNormal(ja,$a,Za,h.normal),u.face=h,u.barycoord=d}return u}class qt extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function m(x,g,p,_,y,v,R,T,C,I,S){const w=v/C,L=R/I,G=v/2,D=R/2,N=T/2,F=C+1,U=I+1;let $=0,V=0;const J=new H;for(let ot=0;ot<U;ot++){const dt=ot*L-D;for(let rt=0;rt<F;rt++){const Yt=rt*w-G;J[x]=Yt*_,J[g]=dt*y,J[p]=N,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=T>0?1:-1,u.push(J.x,J.y,J.z),d.push(rt/C),d.push(1-ot/I),$+=1}}for(let ot=0;ot<I;ot++)for(let dt=0;dt<C;dt++){const rt=h+dt+F*ot,Yt=h+dt+F*(ot+1),Z=h+(dt+1)+F*(ot+1),nt=h+(dt+1)+F*ot;l.push(rt,Yt,nt),l.push(Yt,Z,nt),V+=6}a.addGroup(f,V,S),f+=V,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ao(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=ao(i[e]);for(const s in n)t[s]=n[s]}return t}function yx(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Mx={clone:ao,merge:ln};var wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ns extends mr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wx,this.fragmentShader=bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ao(t.uniforms),this.uniformsGroups=yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Um extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new H,Tf=new Xt,Af=new Xt;class En extends Um{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gh*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pr=-90,Lr=1;class Sx extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(Pr,Lr,t,e);s.layers=this.layers,this.add(s);const r=new En(Pr,Lr,t,e);r.layers=this.layers,this.add(r);const o=new En(Pr,Lr,t,e);o.layers=this.layers,this.add(o);const a=new En(Pr,Lr,t,e);a.layers=this.layers,this.add(a);const l=new En(Pr,Lr,t,e);l.layers=this.layers,this.add(l);const c=new En(Pr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Nm extends an{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:io,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ex extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new Ns({name:"CubemapFromEquirect",uniforms:ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Rs});r.uniforms.tEquirect.value=e;const o=new oe(s,r),a=e.minFilter;return e.minFilter===rr&&(e.minFilter=wi),new Sx(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const nu=new H,Tx=new H,Ax=new Ot;let ms=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=nu.subVectors(n,e).cross(Tx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(nu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ax.getNormalMatrix(t),s=this.coplanarPoint(nu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Ws=new Os,tl=new H;class ud{constructor(t=new ms,e=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$i){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,g-f,v-p).normalize(),n[1].setComponents(l+r,h+c,g+f,v+p).normalize(),n[2].setComponents(l+o,h+u,g+m,v+_).normalize(),n[3].setComponents(l-o,h-u,g-m,v-_).normalize(),n[4].setComponents(l-a,h-d,g-x,v-y).normalize(),e===$i)n[5].setComponents(l+a,h+d,g+x,v+y).normalize();else if(e===Hl)n[5].setComponents(a,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){return Ws.center.set(0,0,0),Ws.radius=.7071067811865476,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cx(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class yc extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){const _=p*h-o;for(let y=0;y<c;y++){const v=y*d-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const y=_+c*p,v=_+c*(p+1),R=_+1+c*(p+1),T=_+1+c*p;f.push(y,v,T),f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.width,t.height,t.widthSegments,t.heightSegments)}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nx=`#ifdef USE_AOMAP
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
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yv=`uniform bool receiveShadow;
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
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tv=`PhysicalMaterial material;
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
#endif`,Av=`struct PhysicalMaterial {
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
}`,Cv=`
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
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bv=`#if defined( USE_POINTS_UV )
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
#endif`,Ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,F_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,Z_=`#define PHONG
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
}`,K_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,Q_=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ey=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Rx,alphahash_pars_fragment:Px,alphamap_fragment:Lx,alphamap_pars_fragment:Ix,alphatest_fragment:Dx,alphatest_pars_fragment:Ux,aomap_fragment:Nx,aomap_pars_fragment:zx,batching_pars_vertex:Fx,batching_vertex:Bx,begin_vertex:Ox,beginnormal_vertex:kx,bsdfs:Hx,iridescence_fragment:Gx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:Yx,color_fragment:jx,color_pars_fragment:$x,color_pars_vertex:Zx,color_vertex:Kx,common:Jx,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:ov,envmap_fragment:av,envmap_common_pars_fragment:lv,envmap_pars_fragment:cv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:Mv,envmap_vertex:hv,fog_vertex:dv,fog_pars_vertex:fv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:xv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:_v,lights_pars_begin:yv,lights_toon_fragment:wv,lights_toon_pars_fragment:bv,lights_phong_fragment:Sv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Tv,lights_physical_pars_fragment:Av,lights_fragment_begin:Cv,lights_fragment_maps:Rv,lights_fragment_end:Pv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Dv,logdepthbuf_vertex:Uv,map_fragment:Nv,map_pars_fragment:zv,map_particle_fragment:Fv,map_particle_pars_fragment:Bv,metalnessmap_fragment:Ov,metalnessmap_pars_fragment:kv,morphinstance_vertex:Hv,morphcolor_vertex:Gv,morphnormal_vertex:Vv,morphtarget_pars_vertex:Wv,morphtarget_vertex:qv,normal_fragment_begin:Xv,normal_fragment_maps:Yv,normal_pars_fragment:jv,normal_pars_vertex:$v,normal_vertex:Zv,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Qv,clearcoat_pars_fragment:t_,iridescence_pars_fragment:e_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:o_,dithering_pars_fragment:a_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:h_,shadowmap_vertex:d_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:x_,specularmap_fragment:v_,specularmap_pars_fragment:__,tonemapping_fragment:y_,tonemapping_pars_fragment:M_,transmission_fragment:w_,transmission_pars_fragment:b_,uv_pars_fragment:S_,uv_pars_vertex:E_,uv_vertex:T_,worldpos_vertex:A_,background_vert:C_,background_frag:R_,backgroundCube_vert:P_,backgroundCube_frag:L_,cube_vert:I_,cube_frag:D_,depth_vert:U_,depth_frag:N_,distanceRGBA_vert:z_,distanceRGBA_frag:F_,equirect_vert:B_,equirect_frag:O_,linedashed_vert:k_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:q_,meshmatcap_vert:X_,meshmatcap_frag:Y_,meshnormal_vert:j_,meshnormal_frag:$_,meshphong_vert:Z_,meshphong_frag:K_,meshphysical_vert:J_,meshphysical_frag:Q_,meshtoon_vert:ty,meshtoon_frag:ey,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:ry,sprite_vert:oy,sprite_frag:ay},at={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Mi={basic:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ln([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ln([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ln([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ln([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ln([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ln([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ln([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ln([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ln([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:ln([at.common,at.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:ln([at.lights,at.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Mi.physical={uniforms:ln([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const el={r:0,b:0,g:0},qs=new Ei,ly=new ce;function cy(i,t,e,n,s,r,o){const a=new Wt(0);let l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1;const v=m(_);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===xc)?(u===void 0&&(u=new oe(new qt(1,1,1),new Ns({name:"BackgroundCubeMaterial",uniforms:ao(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(qs)),u.material.toneMapped=ne.getTransfer(v.colorSpace)!==he,(d!==v||h!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new oe(new yc(2,2),new Ns({name:"BackgroundMaterial",uniforms:ao(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(el,Dm(i)),n.buffers.color.setClear(el.r,el.g,el.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g}}function uy(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(w,L,G,D,N){let F=!1;const U=d(D,G,L);r!==U&&(r=U,c(r.object)),F=f(w,D,G,N),F&&m(w,D,G,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(w,L,G,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,L,G){const D=G.wireframe===!0;let N=n[w.id];N===void 0&&(N={},n[w.id]=N);let F=N[L.id];F===void 0&&(F={},N[L.id]=F);let U=F[D];return U===void 0&&(U=h(l()),F[D]=U),U}function h(w){const L=[],G=[],D=[];for(let N=0;N<e;N++)L[N]=0,G[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,L,G,D){const N=r.attributes,F=L.attributes;let U=0;const $=G.getAttributes();for(const V in $)if($[V].location>=0){const ot=N[V];let dt=F[V];if(dt===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function m(w,L,G,D){const N={},F=L.attributes;let U=0;const $=G.getAttributes();for(const V in $)if($[V].location>=0){let ot=F[V];ot===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor));const dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),N[V]=dt,U++}r.attributes=N,r.attributesNum=U,r.index=D}function x(){const w=r.newAttributes;for(let L=0,G=w.length;L<G;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){const G=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;G[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),N[w]!==L&&(i.vertexAttribDivisor(w,L),N[w]=L)}function _(){const w=r.newAttributes,L=r.enabledAttributes;for(let G=0,D=L.length;G<D;G++)L[G]!==w[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function y(w,L,G,D,N,F,U){U===!0?i.vertexAttribIPointer(w,L,G,N,F):i.vertexAttribPointer(w,L,G,D,N,F)}function v(w,L,G,D){x();const N=D.attributes,F=G.getAttributes(),U=L.defaultAttributeValues;for(const $ in F){const V=F[$];if(V.location>=0){let J=N[$];if(J===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),J!==void 0){const ot=J.normalized,dt=J.itemSize,rt=t.get(J);if(rt===void 0)continue;const Yt=rt.buffer,Z=rt.type,nt=rt.bytesPerElement,wt=Z===i.INT||Z===i.UNSIGNED_INT||J.gpuType===nd;if(J.isInterleavedBufferAttribute){const lt=J.data,Dt=lt.stride,zt=J.offset;if(lt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<V.locationSize;Vt++)p(V.location+Vt,lt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)g(V.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Vt=0;Vt<V.locationSize;Vt++)y(V.location+Vt,dt/V.locationSize,Z,ot,Dt*nt,(zt+dt/V.locationSize*Vt)*nt,wt)}else{if(J.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt,J.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<V.locationSize;lt++)g(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let lt=0;lt<V.locationSize;lt++)y(V.location+lt,dt/V.locationSize,Z,ot,dt*nt,dt/V.locationSize*lt*nt,wt)}}else if(U!==void 0){const ot=U[$];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}_()}function R(){I();for(const w in n){const L=n[w];for(const G in L){const D=L[G];for(const N in D)u(D[N].object),delete D[N];delete L[G]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const G in L){const D=L[G];for(const N in D)u(D[N].object),delete D[N];delete L[G]}delete n[w.id]}function C(w){for(const L in n){const G=n[L];if(G[w.id]===void 0)continue;const D=G[w.id];for(const N in D)u(D[N].object),delete D[N];delete G[w.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function hy(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x]*h[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ri&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===Ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Qi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bi&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function fy(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ms,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const _=r?0:n,y=_*4;let v=p.clippingState||null;l.value=v,v=u(m,h,y,f);for(let R=0;R!==y;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function py(i){let t=new WeakMap;function e(o,a){return a===Hu?o.mapping=io:a===Gu&&(o.mapping=so),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hu||a===Gu)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ex(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Fm extends Um{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gr=4,Cf=[.125,.215,.35,.446,.526,.582],Qs=20,iu=new Fm,Rf=new Wt;let su=null,ru=0,ou=0,au=!1;const Ks=(1+Math.sqrt(5))/2,Ir=1/Ks,Pf=[new H(-Ks,Ir,0),new H(Ks,Ir,0),new H(-Ir,0,Ks),new H(Ir,0,Ks),new H(0,Ks,-Ir),new H(0,Ks,Ir),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Lf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(su,ru,ou),this._renderer.xr.enabled=au,t.scissorTest=!1,nl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===io||t.mapping===so?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Ea,format:ri,colorSpace:wo,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=my(r)),this._blurMaterial=gy(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,iu)}_sceneToCubeUV(t,e,n,s){const a=new En(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Rf),u.toneMapping=Ps,u.autoClear=!1;const f=new xn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new oe(new qt,f);let x=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Rf),x=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;nl(s,_*y,p>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===io||t.mapping===so;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;nl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,iu)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new oe(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Qs;g>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qs}`);const p=[];let _=0;for(let C=0;C<Qs;++C){const I=C/x,S=Math.exp(-I*I/2);p.push(S),C===0?_+=S:C<g&&(_+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=m,h.mipInt.value=y-n;const v=this._sizeLods[s],R=3*v*(s>y-Gr?s-y+Gr:0),T=4*(this._cubeSize-v);nl(e,R,T,3*v,2*v),l.setRenderTarget(e),l.render(d,iu)}}function my(i){const t=[],e=[],n=[];let s=i;const r=i-Gr+1+Cf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Gr?l=Cf[o-i+Gr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(S,x*m*T),y.set(h,g*m*T);const w=[T,T,T,T,T,T];v.set(w,p*m*T)}const R=new De;R.setAttribute("position",new we(_,x)),R.setAttribute("uv",new we(y,g)),R.setAttribute("faceIndex",new we(v,p)),t.push(R),s>Gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){const n=new Us(i,t,e);return n.texture.mapping=xc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gy(i,t,e){const n=new Float32Array(Qs),s=new H(0,1,0);return new Ns({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Df(){return new Ns({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function Uf(){return new Ns({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rs,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function xy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hu||l===Gu,u=l===io||l===so;if(c||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Lf(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Lf(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vy(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,t,e,n){const s={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);for(const m in h.morphAttributes){const x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const m in h)t.update(h[m],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){const h=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){const R=_[y+0],T=_[y+1],C=_[y+2];h.push(R,T,T,C,C,R)}}else if(m!==void 0){const _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const R=y+0,T=y+1,C=y+2;h.push(R,T,T,C,C,R)}}else return;const g=new(Am(h)?Im:Lm)(h,1);g.version=x;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function yy(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,h*o,m),e.update(f,n,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(h,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function My(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wy(i,t,e){const n=new WeakMap,s=new de;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let R=a.attributes.position.count*v,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*T*4*d),I=new Rm(C,R,T,d);I.type=bi,I.needsUpdate=!0;const S=v*4;for(let L=0;L<d;L++){const G=p[L],D=_[L],N=y[L],F=R*T*4*L;for(let U=0;U<G.count;U++){const $=U*S;m===!0&&(s.fromBufferAttribute(G,U),C[F+$+0]=s.x,C[F+$+1]=s.y,C[F+$+2]=s.z,C[F+$+3]=0),x===!0&&(s.fromBufferAttribute(D,U),C[F+$+4]=s.x,C[F+$+5]=s.y,C[F+$+6]=s.z,C[F+$+7]=0),g===!0&&(s.fromBufferAttribute(N,U),C[F+$+8]=s.x,C[F+$+9]=s.y,C[F+$+10]=s.z,C[F+$+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:I,size:new Xt(R,T)},n.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function by(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Bm extends an{constructor(t,e,n,s,r,o,a,l,c,u=$r){if(u!==$r&&u!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$r&&(n=dr),n===void 0&&u===oo&&(n=ro),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Om=new an,Nf=new Bm(1,1),km=new Rm,Hm=new cx,Gm=new Nm,zf=[],Ff=[],Bf=new Float32Array(16),Of=new Float32Array(9),kf=new Float32Array(4);function Eo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mc(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ey(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Ty(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Ay(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Cy(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;kf.set(n),i.uniformMatrix2fv(this.addr,!1,kf),We(e,n)}}function Ry(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),We(e,n)}}function Py(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),We(e,n)}}function Ly(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Dy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Uy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Ny(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Fy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function By(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Oy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=Tm,r=Nf):r=Om,e.setTexture2D(t||r,s)}function ky(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hm,s)}function Hy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gm,s)}function Gy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||km,s)}function Vy(i){switch(i){case 5126:return Sy;case 35664:return Ey;case 35665:return Ty;case 35666:return Ay;case 35674:return Cy;case 35675:return Ry;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Iy;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return Ny;case 36294:return zy;case 36295:return Fy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(i,t){i.uniform1fv(this.addr,t)}function qy(i,t){const e=Eo(t,this.size,2);i.uniform2fv(this.addr,e)}function Xy(i,t){const e=Eo(t,this.size,3);i.uniform3fv(this.addr,e)}function Yy(i,t){const e=Eo(t,this.size,4);i.uniform4fv(this.addr,e)}function jy(i,t){const e=Eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $y(i,t){const e=Eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zy(i,t){const e=Eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ky(i,t){i.uniform1iv(this.addr,t)}function Jy(i,t){i.uniform2iv(this.addr,t)}function Qy(i,t){i.uniform3iv(this.addr,t)}function t1(i,t){i.uniform4iv(this.addr,t)}function e1(i,t){i.uniform1uiv(this.addr,t)}function n1(i,t){i.uniform2uiv(this.addr,t)}function i1(i,t){i.uniform3uiv(this.addr,t)}function s1(i,t){i.uniform4uiv(this.addr,t)}function r1(i,t,e){const n=this.cache,s=t.length,r=Mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Om,r[o])}function o1(i,t,e){const n=this.cache,s=t.length,r=Mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hm,r[o])}function a1(i,t,e){const n=this.cache,s=t.length,r=Mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gm,r[o])}function l1(i,t,e){const n=this.cache,s=t.length,r=Mc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||km,r[o])}function c1(i){switch(i){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return Yy;case 35674:return jy;case 35675:return $y;case 35676:return Zy;case 5124:case 35670:return Ky;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}class u1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vy(e.type)}}class h1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c1(e.type)}}class d1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const lu=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function f1(i,t,e){const n=i.name,s=n.length;for(lu.lastIndex=0;;){const r=lu.exec(n),o=lu.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(e,c===void 0?new u1(a,i,t):new h1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new d1(a),Hf(e,d)),e=d}}}class Il{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Gf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const p1=37297;let m1=0;function g1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Vf=new Ot;function x1(i){ne._getMatrix(Vf,ne.workingColorSpace,i);const t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case vc:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g1(i.getShaderSource(t),o)}else return s}function v1(i,t){const e=x1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _1(i,t){let e;switch(t){case zg:e="Linear";break;case Fg:e="Reinhard";break;case Bg:e="Cineon";break;case pm:e="ACESFilmic";break;case kg:e="AgX";break;case Hg:e="Neutral";break;case Og:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const il=new H;function y1(){ne.getLuminanceCoefficients(il);const i=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function w1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jo(i){return i!==""}function qf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(S1,T1)}const E1=new Map;function T1(i,t){let e=Gt[t];if(e===void 0){const n=E1.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xh(e)}const A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(A1,C1)}function C1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function P1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case io:case so:t="ENVMAP_TYPE_CUBE";break;case xc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case so:t="ENVMAP_MODE_REFRACTION";break}return t}function I1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ed:t="ENVMAP_BLENDING_MULTIPLY";break;case Ug:t="ENVMAP_BLENDING_MIX";break;case Ng:t="ENVMAP_BLENDING_ADD";break}return t}function D1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function U1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=R1(e),c=P1(e),u=L1(e),d=I1(e),h=D1(e),f=M1(e),m=w1(r),x=s.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(g=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ps?"#define TONE_MAPPING":"",e.toneMapping!==Ps?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ps?_1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=xh(o),o=qf(o,e),o=Xf(o,e),a=xh(a),a=qf(a,e),a=Xf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+g+o,v=_+p+a,R=Gf(s,s.VERTEX_SHADER,y),T=Gf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(T).trim();let F=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{const $=Wf(s,R,"vertex"),V=Wf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+$+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(D===""||N==="")&&(U=!1);U&&(L.diagnostics={runnable:F,programLog:G,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(R),s.deleteShader(T),I=new Il(s,x),S=b1(s,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,p1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}let N1=0;class z1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new F1(t),e.set(t,n)),n}}class F1{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}}function B1(i,t,e,n,s,r,o){const a=new cd,l=new z1,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,L,G,D){const N=G.fog,F=D.geometry,U=S.isMeshStandardMaterial?G.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),V=$&&$.mapping===xc?$.image.height:null,J=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=ot!==void 0?ot.length:0;let rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let Yt,Z,nt,wt;if(J){const ue=Mi[J];Yt=ue.vertexShader,Z=ue.fragmentShader}else Yt=S.vertexShader,Z=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),wt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),zt=D.isInstancedMesh===!0,Vt=D.isBatchedMesh===!0,Se=!!S.map,Jt=!!S.matcap,Ue=!!$,k=!!S.aoMap,In=!!S.lightMap,jt=!!S.bumpMap,$t=!!S.normalMap,Pt=!!S.displacementMap,xe=!!S.emissiveMap,Rt=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,W=S.clearcoat>0,Q=S.dispersion>0,et=S.iridescence>0,K=S.sheen>0,At=S.transmission>0,ht=b&&!!S.anisotropyMap,xt=W&&!!S.clearcoatMap,Qt=W&&!!S.clearcoatNormalMap,it=W&&!!S.clearcoatRoughnessMap,_t=et&&!!S.iridescenceMap,Lt=et&&!!S.iridescenceThicknessMap,Ut=K&&!!S.sheenColorMap,yt=K&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,kt=!!S.specularColorMap,fe=!!S.specularIntensityMap,z=At&&!!S.transmissionMap,ut=At&&!!S.thicknessMap,j=!!S.gradientMap,tt=!!S.alphaMap,mt=S.alphaTest>0,ft=!!S.alphaHash,Ft=!!S.extensions;let Pe=Ps;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Pe=i.toneMapping);const Qe={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:Z,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&D._colorsTexture!==null,instancing:zt,instancingColor:zt&&D.instanceColor!==null,instancingMorph:zt&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:wo,alphaToCoverage:!!S.alphaToCoverage,map:Se,matcap:Jt,envMap:Ue,envMapMode:Ue&&$.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:In,bumpMap:jt,normalMap:$t,displacementMap:h&&Pt,emissiveMap:xe,normalMapObjectSpace:$t&&S.normalMapType===qg,normalMapTangentSpace:$t&&S.normalMapType===Em,metalnessMap:Rt,roughnessMap:P,anisotropy:b,anisotropyMap:ht,clearcoat:W,clearcoatMap:xt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:it,dispersion:Q,iridescence:et,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:K,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Zt,specularColorMap:kt,specularIntensityMap:fe,transmission:At,transmissionMap:z,thicknessMap:ut,gradientMap:j,opaque:S.transparent===!1&&S.blending===jr&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:mt,alphaHash:ft,combine:S.combine,mapUv:Se&&x(S.map.channel),aoMapUv:k&&x(S.aoMap.channel),lightMapUv:In&&x(S.lightMap.channel),bumpMapUv:jt&&x(S.bumpMap.channel),normalMapUv:$t&&x(S.normalMap.channel),displacementMapUv:Pt&&x(S.displacementMap.channel),emissiveMapUv:xe&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:ht&&x(S.anisotropyMap.channel),clearcoatMapUv:xt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(S.sheenRoughnessMap.channel),specularMapUv:Zt&&x(S.specularMap.channel),specularColorMapUv:kt&&x(S.specularColorMap.channel),specularIntensityMapUv:fe&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:ut&&x(S.thicknessMap.channel),alphaMapUv:tt&&x(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Se||tt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Se&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xn,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const w=m[S.type];let L;if(w){const G=Mi[w];L=Mx.clone(G.uniforms)}else L=S.uniforms;return L}function R(S,w){let L;for(let G=0,D=u.length;G<D;G++){const N=u[G];if(N.cacheKey===w){L=N,++L.usedTimes;break}}return L===void 0&&(L=new U1(i,w,S,r),u.push(L)),L}function T(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:I}}function O1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,h,f,m,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,h,f,m,x,g){const p=o(d,h,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,h,f,m,x,g){const p=o(d,h,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||k1),n.length>1&&n.sort(h||$f),s.length>1&&s.sort(h||$f)}function u(){for(let d=t,h=i.length;d<h;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function H1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zf,i.set(n,[o])):s>=r.length?(o=new Zf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function G1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Wt};break;case"SpotLight":e={position:new H,direction:new H,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function V1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let W1=0;function q1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X1(i){const t=new G1,e=V1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new ce,o=new ce;function a(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,R=0,T=0,C=0;c.sort(q1);for(let S=0,w=c.length;S<w;S++){const L=c[S],G=L.color,D=L.intensity,N=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=G.r*D,d+=G.g*D,h+=G.b*D;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],D);C++}else if(L.isDirectionalLight){const U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,V=e.get(L);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=U,f++}else if(L.isSpotLight){const U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(G).multiplyScalar(D),U.distance=N,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[x]=U;const $=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,$.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[x]=$.matrix,L.castShadow){const V=e.get(L);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=F,v++}x++}else if(L.isRectAreaLight){const U=t.get(L);U.color.copy(G).multiplyScalar(D),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=U,g++}else if(L.isPointLight){const U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const $=L.shadow,V=e.get(L);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=U,m++}else if(L.isHemisphereLight){const U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(D),U.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=C,n.version=W1++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0;const g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Kf(i){const t=new X1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Kf(i),t.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class j1 extends mr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $1 extends mr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function J1(i,t,e){let n=new ud;const s=new Xt,r=new Xt,o=new de,a=new j1({depthPacking:Wg}),l=new $1,c={},u=e.maxTextureSize,d={[Ds]:hn,[hn]:Ds,[Xn]:Xn},h=new Ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Z1,fragmentShader:K1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new De;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new oe(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fm;let p=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Rs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const D=p!==Gi&&this.type===Gi,N=p===Gi&&this.type!==Gi;for(let F=0,U=T.length;F<U;F++){const $=T[F],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const J=V.getFrameExtents();if(s.multiply(J),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,V.mapSize.y=r.y)),V.map===null||D===!0||N===!0){const dt=this.type!==Gi?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new Us(s.x,s.y,dt),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ot=V.getViewportCount();for(let dt=0;dt<ot;dt++){const rt=V.getViewport(dt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),G.viewport(o),V.updateMatrices($,dt),n=V.getFrustum(),v(C,I,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Gi&&_(V,I),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,L)};function _(T,C){const I=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Us(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,f,x,null)}function y(T,C,I,S){let w=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=w.uuid,D=C.uuid;let N=c[G];N===void 0&&(N={},c[G]=N);let F=N[D];F===void 0&&(F=w.clone(),N[D]=F,C.addEventListener("dispose",R)),w=F}if(w.visible=C.visible,w.wireframe=C.wireframe,S===Gi?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:d[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const G=i.properties.get(w);G.light=I}return w}function v(T,C,I,S,w){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Gi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const D=t.update(T),N=T.material;if(Array.isArray(N)){const F=D.groups;for(let U=0,$=F.length;U<$;U++){const V=F[U],J=N[V.materialIndex];if(J&&J.visible){const ot=y(T,J,S,w);T.onBeforeShadow(i,T,C,I,D,ot,V),i.renderBufferDirect(I,null,D,ot,T,V),T.onAfterShadow(i,T,C,I,D,ot,V)}}}else if(N.visible){const F=y(T,N,S,w);T.onBeforeShadow(i,T,C,I,D,F,null),i.renderBufferDirect(I,null,D,F,T,null),T.onAfterShadow(i,T,C,I,D,F,null)}}const G=T.children;for(let D=0,N=G.length;D<N;D++)v(G[D],C,I,S,w)}function R(T){T.target.removeEventListener("dispose",R);for(const I in c){const S=c[I],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Q1={[Uu]:Nu,[zu]:Ou,[Fu]:ku,[no]:Bu,[Nu]:Uu,[Ou]:zu,[ku]:Fu,[Bu]:no};function tM(i,t){function e(){let z=!1;const ut=new de;let j=null;const tt=new de(0,0,0,0);return{setMask:function(mt){j!==mt&&!z&&(i.colorMask(mt,mt,mt,mt),j=mt)},setLocked:function(mt){z=mt},setClear:function(mt,ft,Ft,Pe,Qe){Qe===!0&&(mt*=Pe,ft*=Pe,Ft*=Pe),ut.set(mt,ft,Ft,Pe),tt.equals(ut)===!1&&(i.clearColor(mt,ft,Ft,Pe),tt.copy(ut))},reset:function(){z=!1,j=null,tt.set(-1,0,0,0)}}}function n(){let z=!1,ut=!1,j=null,tt=null,mt=null;return{setReversed:function(ft){if(ut!==ft){const Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const Pe=mt;mt=null,this.setClear(Pe)}ut=ft},getReversed:function(){return ut},setTest:function(ft){ft?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(ft){j!==ft&&!z&&(i.depthMask(ft),j=ft)},setFunc:function(ft){if(ut&&(ft=Q1[ft]),tt!==ft){switch(ft){case Uu:i.depthFunc(i.NEVER);break;case Nu:i.depthFunc(i.ALWAYS);break;case zu:i.depthFunc(i.LESS);break;case no:i.depthFunc(i.LEQUAL);break;case Fu:i.depthFunc(i.EQUAL);break;case Bu:i.depthFunc(i.GEQUAL);break;case Ou:i.depthFunc(i.GREATER);break;case ku:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=ft}},setLocked:function(ft){z=ft},setClear:function(ft){mt!==ft&&(ut&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){z=!1,j=null,tt=null,mt=null,ut=!1}}}function s(){let z=!1,ut=null,j=null,tt=null,mt=null,ft=null,Ft=null,Pe=null,Qe=null;return{setTest:function(ue){z||(ue?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ue){ut!==ue&&!z&&(i.stencilMask(ue),ut=ue)},setFunc:function(ue,$n,Ai){(j!==ue||tt!==$n||mt!==Ai)&&(i.stencilFunc(ue,$n,Ai),j=ue,tt=$n,mt=Ai)},setOp:function(ue,$n,Ai){(ft!==ue||Ft!==$n||Pe!==Ai)&&(i.stencilOp(ue,$n,Ai),ft=ue,Ft=$n,Pe=Ai)},setLocked:function(ue){z=ue},setClear:function(ue){Qe!==ue&&(i.clearStencil(ue),Qe=ue)},reset:function(){z=!1,ut=null,j=null,tt=null,mt=null,ft=null,Ft=null,Pe=null,Qe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,R=null,T=null,C=new Wt(0,0,0),I=0,S=!1,w=null,L=null,G=null,D=null,N=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,$=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=$>=2);let J=null,ot={};const dt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Yt=new de().fromArray(dt),Z=new de().fromArray(rt);function nt(z,ut,j,tt){const mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(z,ft),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<j;Ft++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ut+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}const wt={};wt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(no),jt(!1),$t(tf),lt(i.CULL_FACE),k(Rs);function lt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Dt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function zt(z,ut){return d[z]!==ut?(i.bindFramebuffer(z,ut),d[z]=ut,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Vt(z,ut){let j=f,tt=!1;if(z){j=h.get(ut),j===void 0&&(j=[],h.set(ut,j));const mt=z.textures;if(j.length!==mt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ft=mt.length;ft<Ft;ft++)j[ft]=i.COLOR_ATTACHMENT0+ft;j.length=mt.length,tt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,tt=!0);tt&&i.drawBuffers(j)}function Se(z){return m!==z?(i.useProgram(z),m=z,!0):!1}const Jt={[Js]:i.FUNC_ADD,[xg]:i.FUNC_SUBTRACT,[vg]:i.FUNC_REVERSE_SUBTRACT};Jt[_g]=i.MIN,Jt[yg]=i.MAX;const Ue={[Mg]:i.ZERO,[wg]:i.ONE,[bg]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[Rg]:i.SRC_ALPHA_SATURATE,[Ag]:i.DST_COLOR,[Eg]:i.DST_ALPHA,[Sg]:i.ONE_MINUS_SRC_COLOR,[Du]:i.ONE_MINUS_SRC_ALPHA,[Cg]:i.ONE_MINUS_DST_COLOR,[Tg]:i.ONE_MINUS_DST_ALPHA,[Pg]:i.CONSTANT_COLOR,[Lg]:i.ONE_MINUS_CONSTANT_COLOR,[Ig]:i.CONSTANT_ALPHA,[Dg]:i.ONE_MINUS_CONSTANT_ALPHA};function k(z,ut,j,tt,mt,ft,Ft,Pe,Qe,ue){if(z===Rs){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),z!==gg){if(z!==g||ue!==S){if((p!==Js||v!==Js)&&(i.blendEquation(i.FUNC_ADD),p=Js,v=Js),ue)switch(z){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,R=null,T=null,C.set(0,0,0),I=0,g=z,S=ue}return}mt=mt||ut,ft=ft||j,Ft=Ft||tt,(ut!==p||mt!==v)&&(i.blendEquationSeparate(Jt[ut],Jt[mt]),p=ut,v=mt),(j!==_||tt!==y||ft!==R||Ft!==T)&&(i.blendFuncSeparate(Ue[j],Ue[tt],Ue[ft],Ue[Ft]),_=j,y=tt,R=ft,T=Ft),(Pe.equals(C)===!1||Qe!==I)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Qe),C.copy(Pe),I=Qe),g=z,S=!1}function In(z,ut){z.side===Xn?Dt(i.CULL_FACE):lt(i.CULL_FACE);let j=z.side===hn;ut&&(j=!j),jt(j),z.blending===jr&&z.transparent===!1?k(Rs):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const tt=z.stencilWrite;a.setTest(tt),tt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function $t(z){z!==fg?(lt(i.CULL_FACE),z!==L&&(z===tf?i.cullFace(i.BACK):z===pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),L=z}function Pt(z){z!==G&&(U&&i.lineWidth(z),G=z)}function xe(z,ut,j){z?(lt(i.POLYGON_OFFSET_FILL),(D!==ut||N!==j)&&(i.polygonOffset(ut,j),D=ut,N=j)):Dt(i.POLYGON_OFFSET_FILL)}function Rt(z){z?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+F-1),J!==z&&(i.activeTexture(z),J=z)}function b(z,ut,j){j===void 0&&(J===null?j=i.TEXTURE0+F-1:j=J);let tt=ot[j];tt===void 0&&(tt={type:void 0,texture:void 0},ot[j]=tt),(tt.type!==z||tt.texture!==ut)&&(J!==j&&(i.activeTexture(j),J=j),i.bindTexture(z,ut||wt[z]),tt.type=z,tt.texture=ut)}function W(){const z=ot[J];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(z){Yt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Yt.copy(z))}function yt(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Zt(z,ut){let j=c.get(ut);j===void 0&&(j=new WeakMap,c.set(ut,j));let tt=j.get(z);tt===void 0&&(tt=i.getUniformBlockIndex(ut,z.name),j.set(z,tt))}function kt(z,ut){const tt=c.get(ut).get(z);l.get(ut)!==tt&&(i.uniformBlockBinding(ut,tt,z.__bindingPointIndex),l.set(ut,tt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,ot={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,R=null,T=null,C=new Wt(0,0,0),I=0,S=!1,w=null,L=null,G=null,D=null,N=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Dt,bindFramebuffer:zt,drawBuffers:Vt,useProgram:Se,setBlending:k,setMaterial:In,setFlipSided:jt,setCullFace:$t,setLineWidth:Pt,setPolygonOffset:xe,setScissorTest:Rt,activeTexture:P,bindTexture:b,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:_t,texImage3D:Lt,updateUBOMapping:Zt,uniformBlockBinding:kt,texStorage2D:Qt,texStorage3D:it,texSubImage2D:K,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:xt,scissor:Ut,viewport:yt,reset:fe}}function Jf(i,t,e,n){const s=eM(n);switch(e){case _m:return i*t;case Mm:return i*t;case wm:return i*t*2;case rd:return i*t/s.components*s.byteLength;case od:return i*t/s.components*s.byteLength;case bm:return i*t*2/s.components*s.byteLength;case ad:return i*t*2/s.components*s.byteLength;case ym:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case ld:return i*t*4/s.components*s.byteLength;case Al:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qu:case Yu:return Math.max(i,16)*Math.max(t,8)/4;case Wu:case Xu:return Math.max(i,8)*Math.max(t,8)/2;case ju:case $u:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ku:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ju:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case hh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sm:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eM(i){switch(i){case Qi:case gm:return{byteLength:1,components:1};case fa:case xm:case Ea:return{byteLength:2,components:1};case id:case sd:return{byteLength:2,components:4};case dr:case nd:case bi:return{byteLength:4,components:1};case vm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function nM(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):Gl("canvas")}function x(P,b,W){let Q=1;const et=Rt(P);if((et.width>W||et.height>W)&&(Q=W/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Q*et.width),At=Math.floor(Q*et.height);d===void 0&&(d=m(K,At));const ht=b?m(K,At):d;return ht.width=K,ht.height=At,ht.getContext("2d").drawImage(P,0,0,K,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+At+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,b,W,Q,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),b===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const At=et?vc:ne.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=At===he?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(P,b){let W;return P?b===null||b===dr||b===ro?W=i.DEPTH24_STENCIL8:b===bi?W=i.DEPTH32F_STENCIL8:b===fa&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===dr||b===ro?W=i.DEPTH_COMPONENT24:b===bi?W=i.DEPTH_COMPONENT32F:b===fa&&(W=i.DEPTH_COMPONENT16),W}function R(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==wi?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&u.delete(b)}function C(P){const b=P.target;b.removeEventListener("dispose",C),w(b)}function I(P){const b=n.get(P);if(b.__webglInit===void 0)return;const W=P.source,Q=h.get(W);if(Q){const et=Q[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(P),Object.keys(Q).length===0&&h.delete(W)}n.remove(P)}function S(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const W=P.source,Q=h.get(W);delete Q[b.__cacheKey],o.memory.textures--}function w(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let et=0;et<b.__webglFramebuffer[Q].length;et++)i.deleteFramebuffer(b.__webglFramebuffer[Q][et]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=P.textures;for(let Q=0,et=W.length;Q<et;Q++){const K=n.get(W[Q]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(P)}let L=0;function G(){L=0}function D(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function N(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function F(P,b){const W=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function U(P,b){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function $(P,b){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function V(P,b){const W=n.get(P);if(P.version>0&&W.__version!==P.version){nt(W,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const J={[da]:i.REPEAT,[sr]:i.CLAMP_TO_EDGE,[Vu]:i.MIRRORED_REPEAT},ot={[An]:i.NEAREST,[Gg]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[rr]:i.LINEAR_MIPMAP_LINEAR},dt={[Xg]:i.NEVER,[Jg]:i.ALWAYS,[Yg]:i.LESS,[Tm]:i.LEQUAL,[jg]:i.EQUAL,[Kg]:i.GEQUAL,[$g]:i.GREATER,[Zg]:i.NOTEQUAL};function rt(P,b){if(b.type===bi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===wi||b.magFilter===Uc||b.magFilter===Fa||b.magFilter===rr||b.minFilter===wi||b.minFilter===Uc||b.minFilter===Fa||b.minFilter===rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ot[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==Fa&&b.minFilter!==rr||b.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(P,b){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const Q=b.source;let et=h.get(Q);et===void 0&&(et={},h.set(Q,et));const K=N(b);if(K!==P.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),et[K].usedTimes++;const At=et[P.__cacheKey];At!==void 0&&(et[P.__cacheKey].usedTimes--,At.usedTimes===0&&S(b)),P.__cacheKey=K,P.__webglTexture=et[K].texture}return W}function Z(P,b,W){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);const et=Yt(P,b),K=b.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+W);const At=n.get(K);if(K.version!==At.__version||et===!0){e.activeTexture(i.TEXTURE0+W);const ht=ne.getPrimaries(ne.workingColorSpace),xt=b.colorSpace===xs?null:ne.getPrimaries(b.colorSpace),Qt=b.colorSpace===xs||ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let it=x(b.image,!1,s.maxTextureSize);it=xe(b,it);const _t=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type);let Ut=y(b.internalFormat,_t,Lt,b.colorSpace,b.isVideoTexture);rt(Q,b);let yt;const Zt=b.mipmaps,kt=b.isVideoTexture!==!0,fe=At.__version===void 0||et===!0,z=K.dataReady,ut=R(b,it);if(b.isDepthTexture)Ut=v(b.format===oo,b.type),fe&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ut,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ut,it.width,it.height,0,_t,Lt,null));else if(b.isDataTexture)if(Zt.length>0){kt&&fe&&e.texStorage2D(i.TEXTURE_2D,ut,Ut,Zt[0].width,Zt[0].height);for(let j=0,tt=Zt.length;j<tt;j++)yt=Zt[j],kt?z&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,j,Ut,yt.width,yt.height,0,_t,Lt,yt.data);b.generateMipmaps=!1}else kt?(fe&&e.texStorage2D(i.TEXTURE_2D,ut,Ut,it.width,it.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,_t,Lt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,it.width,it.height,0,_t,Lt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ut,Zt[0].width,Zt[0].height,it.depth);for(let j=0,tt=Zt.length;j<tt;j++)if(yt=Zt[j],b.format!==ri)if(_t!==null)if(kt){if(z)if(b.layerUpdates.size>0){const mt=Jf(yt.width,yt.height,b.format,b.type);for(const ft of b.layerUpdates){const Ft=yt.data.subarray(ft*mt/yt.data.BYTES_PER_ELEMENT,(ft+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ft,yt.width,yt.height,1,_t,Ft)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,it.depth,_t,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ut,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,it.depth,_t,Lt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ut,yt.width,yt.height,it.depth,0,_t,Lt,yt.data)}else{kt&&fe&&e.texStorage2D(i.TEXTURE_2D,ut,Ut,Zt[0].width,Zt[0].height);for(let j=0,tt=Zt.length;j<tt;j++)yt=Zt[j],b.format!==ri?_t!==null?kt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?z&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,j,Ut,yt.width,yt.height,0,_t,Lt,yt.data)}else if(b.isDataArrayTexture)if(kt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Ut,it.width,it.height,it.depth),z)if(b.layerUpdates.size>0){const j=Jf(it.width,it.height,b.format,b.type);for(const tt of b.layerUpdates){const mt=it.data.subarray(tt*j/it.data.BYTES_PER_ELEMENT,(tt+1)*j/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,_t,Lt,mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Lt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,it.width,it.height,it.depth,0,_t,Lt,it.data);else if(b.isData3DTexture)kt?(fe&&e.texStorage3D(i.TEXTURE_3D,ut,Ut,it.width,it.height,it.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Lt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,it.width,it.height,it.depth,0,_t,Lt,it.data);else if(b.isFramebufferTexture){if(fe)if(kt)e.texStorage2D(i.TEXTURE_2D,ut,Ut,it.width,it.height);else{let j=it.width,tt=it.height;for(let mt=0;mt<ut;mt++)e.texImage2D(i.TEXTURE_2D,mt,Ut,j,tt,0,_t,Lt,null),j>>=1,tt>>=1}}else if(Zt.length>0){if(kt&&fe){const j=Rt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Ut,j.width,j.height)}for(let j=0,tt=Zt.length;j<tt;j++)yt=Zt[j],kt?z&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,_t,Lt,yt):e.texImage2D(i.TEXTURE_2D,j,Ut,_t,Lt,yt);b.generateMipmaps=!1}else if(kt){if(fe){const j=Rt(it);e.texStorage2D(i.TEXTURE_2D,ut,Ut,j.width,j.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Lt,it)}else e.texImage2D(i.TEXTURE_2D,0,Ut,_t,Lt,it);g(b)&&p(Q),At.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function nt(P,b,W){if(b.image.length!==6)return;const Q=Yt(P,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const K=n.get(et);if(et.version!==K.__version||Q===!0){e.activeTexture(i.TEXTURE0+W);const At=ne.getPrimaries(ne.workingColorSpace),ht=b.colorSpace===xs?null:ne.getPrimaries(b.colorSpace),xt=b.colorSpace===xs||At===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let tt=0;tt<6;tt++)!Qt&&!it?_t[tt]=x(b.image[tt],!0,s.maxCubemapSize):_t[tt]=it?b.image[tt].image:b.image[tt],_t[tt]=xe(b,_t[tt]);const Lt=_t[0],Ut=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Zt=y(b.internalFormat,Ut,yt,b.colorSpace),kt=b.isVideoTexture!==!0,fe=K.__version===void 0||Q===!0,z=et.dataReady;let ut=R(b,Lt);rt(i.TEXTURE_CUBE_MAP,b);let j;if(Qt){kt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Zt,Lt.width,Lt.height);for(let tt=0;tt<6;tt++){j=_t[tt].mipmaps;for(let mt=0;mt<j.length;mt++){const ft=j[mt];b.format!==ri?Ut!==null?kt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,ft.width,ft.height,Ut,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Zt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,ft.width,ft.height,Ut,yt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Zt,ft.width,ft.height,0,Ut,yt,ft.data)}}}else{if(j=b.mipmaps,kt&&fe){j.length>0&&ut++;const tt=Rt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Zt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,_t[tt].width,_t[tt].height,Ut,yt,_t[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,_t[tt].width,_t[tt].height,0,Ut,yt,_t[tt].data);for(let mt=0;mt<j.length;mt++){const Ft=j[mt].image[tt].image;kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Ft.width,Ft.height,Ut,yt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Zt,Ft.width,Ft.height,0,Ut,yt,Ft.data)}}else{kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut,yt,_t[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,Ut,yt,_t[tt]);for(let mt=0;mt<j.length;mt++){const ft=j[mt];kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Ut,yt,ft.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Zt,Ut,yt,ft.image[tt])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function wt(P,b,W,Q,et,K){const At=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),xt=y(W.internalFormat,At,ht,W.colorSpace),Qt=n.get(b),it=n.get(W);if(it.__renderTarget=b,!Qt.__hasExternalTextures){const _t=Math.max(1,b.width>>K),Lt=Math.max(1,b.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,xt,_t,Lt,b.depth,0,At,ht,null):e.texImage2D(et,K,xt,_t,Lt,0,At,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),$t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,et,it.__webglTexture,0,jt(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,et,it.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,K=v(b.stencilBuffer,et),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=jt(b);$t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{const Q=b.textures;for(let et=0;et<Q.length;et++){const K=Q[et],At=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),xt=y(K.internalFormat,At,ht,K.colorSpace),Qt=jt(b);W&&$t(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,xt,b.width,b.height):$t(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,xt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const et=Q.__webglTexture,K=jt(b);if(b.depthTexture.format===$r)$t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(b.depthTexture.format===oo)$t(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function zt(P){const b=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,P)}else if(W){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[Q],P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,b,W){const Q=n.get(P);b!==void 0&&wt(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&zt(P)}function Se(P){const b=P.texture,W=n.get(P),Q=n.get(b);P.addEventListener("dispose",C);const et=P.textures,K=P.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ht]=[];for(let xt=0;xt<b.mipmaps.length;xt++)W.__webglFramebuffer[ht][xt]=i.createFramebuffer()}else W.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)W.__webglFramebuffer[ht]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let ht=0,xt=et.length;ht<xt;ht++){const Qt=n.get(et[ht]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&$t(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const xt=et[ht];W.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ht]);const Qt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),_t=y(xt.internalFormat,Qt,it,xt.colorSpace,P.isXRRenderTarget===!0),Lt=jt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,_t,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,W.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),rt(i.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)wt(W.__webglFramebuffer[ht][xt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else wt(W.__webglFramebuffer[ht],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ht=0,xt=et.length;ht<xt;ht++){const Qt=et[ht],it=n.get(Qt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),rt(i.TEXTURE_2D,Qt),wt(W.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),g(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),rt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)wt(W.__webglFramebuffer[xt],P,b,i.COLOR_ATTACHMENT0,ht,xt);else wt(W.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,ht,0);g(b)&&p(ht),e.unbindTexture()}P.depthBuffer&&zt(P)}function Jt(P){const b=P.textures;for(let W=0,Q=b.length;W<Q;W++){const et=b[W];if(g(et)){const K=_(P),At=n.get(et).__webglTexture;e.bindTexture(K,At),p(K),e.unbindTexture()}}}const Ue=[],k=[];function In(P){if(P.samples>0){if($t(P)===!1){const b=P.textures,W=P.width,Q=P.height;let et=i.COLOR_BUFFER_BIT;const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),ht=b.length>1;if(ht)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);const Qt=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,et,i.NEAREST),l===!0&&(Ue.length=0,k.length=0,Ue.push(i.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ue.push(K),k.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,At.__webglColorRenderbuffer[xt]);const Qt=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function jt(P){return Math.min(s.maxSamples,P.samples)}function $t(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function xe(P,b){const W=P.colorSpace,Q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==wo&&W!==xs&&(ne.getTransfer(W)===he?(Q!==ri||et!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=G,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Vt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=In,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$t}function iM(i,t){function e(n,s=xs){let r;const o=ne.getTransfer(s);if(n===Qi)return i.UNSIGNED_BYTE;if(n===id)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gm)return i.BYTE;if(n===xm)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===nd)return i.INT;if(n===dr)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Ea)return i.HALF_FLOAT;if(n===_m)return i.ALPHA;if(n===ym)return i.RGB;if(n===ri)return i.RGBA;if(n===Mm)return i.LUMINANCE;if(n===wm)return i.LUMINANCE_ALPHA;if(n===$r)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===rd)return i.RED;if(n===od)return i.RED_INTEGER;if(n===bm)return i.RG;if(n===ad)return i.RG_INTEGER;if(n===ld)return i.RGBA_INTEGER;if(n===Al||n===Cl||n===Rl||n===Pl)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wu||n===qu||n===Xu||n===Yu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ju||n===$u||n===Zu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ju||n===$u)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ku||n===Ju||n===Qu||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ku)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ju)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qu)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===hh||n===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sm||n===fh||n===ph||n===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class sM extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class He extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rM={type:"move"};class cu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const oM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`;class lM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ns({vertexShader:oM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new yc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cM extends bo{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const x=new lM,g=e.getContextAttributes();let p=null,_=null;const y=[],v=[],R=new Xt;let T=null;const C=new En;C.viewport=new de;const I=new En;I.viewport=new de;const S=[C,I],w=new sM;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=y[Z];return nt===void 0&&(nt=new cu,y[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=y[Z];return nt===void 0&&(nt=new cu,y[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=y[Z];return nt===void 0&&(nt=new cu,y[Z]=nt),nt.getHandSpace()};function D(Z){const nt=v.indexOf(Z.inputSource);if(nt===-1)return;const wt=y[nt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<y.length;Z++){const nt=v[Z];nt!==null&&(v[Z]=null,y[Z].disconnect(nt))}L=null,G=null,x.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,_=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Us(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,wt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?oo:$r,wt=g.stencil?ro:dr);const Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(Dt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Us(h.textureWidth,h.textureHeight,{format:ri,type:Qi,depthTexture:new Bm(h.textureWidth,h.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(Z){for(let nt=0;nt<Z.removed.length;nt++){const wt=Z.removed[nt],lt=v.indexOf(wt);lt>=0&&(v[lt]=null,y[lt].disconnect(wt))}for(let nt=0;nt<Z.added.length;nt++){const wt=Z.added[nt];let lt=v.indexOf(wt);if(lt===-1){for(let zt=0;zt<y.length;zt++)if(zt>=v.length){v.push(wt),lt=zt;break}else if(v[zt]===null){v[zt]=wt,lt=zt;break}if(lt===-1)break}const Dt=y[lt];Dt&&Dt.connect(wt)}}const U=new H,$=new H;function V(Z,nt,wt){U.setFromMatrixPosition(nt.matrixWorld),$.setFromMatrixPosition(wt.matrixWorld);const lt=U.distanceTo($),Dt=nt.projectionMatrix.elements,zt=wt.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),Se=Dt[14]/(Dt[10]+1),Jt=(Dt[9]+1)/Dt[5],Ue=(Dt[9]-1)/Dt[5],k=(Dt[8]-1)/Dt[0],In=(zt[8]+1)/zt[0],jt=Vt*k,$t=Vt*In,Pt=lt/(-k+In),xe=Pt*-k;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(xe),Z.translateZ(Pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Rt=Vt+Pt,P=Se+Pt,b=jt-xe,W=$t+(lt-xe),Q=Jt*Se/P*Rt,et=Ue*Se/P*Rt;Z.projectionMatrix.makePerspective(b,W,Q,et,Rt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function J(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,wt=Z.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),w.near=I.near=C.near=nt,w.far=I.far=C.far=wt,(L!==w.near||G!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,G=w.far),C.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,w.layers.mask=C.layers.mask|I.layers.mask;const lt=Z.parent,Dt=w.cameras;J(w,lt);for(let zt=0;zt<Dt.length;zt++)J(Dt[zt],lt);Dt.length===2?V(w,C,I):w.projectionMatrix.copy(C.projectionMatrix),ot(Z,w,lt)};function ot(Z,nt,wt){wt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let dt=null;function rt(Z,nt){if(u=nt.getViewerPose(c||o),m=nt,u!==null){const wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let lt=!1;wt.length!==w.cameras.length&&(w.cameras.length=0,lt=!0);for(let zt=0;zt<wt.length;zt++){const Vt=wt[zt];let Se=null;if(f!==null)Se=f.getViewport(Vt);else{const Ue=d.getViewSubImage(h,Vt);Se=Ue.viewport,zt===0&&(t.setRenderTargetTextures(_,Ue.colorTexture,h.ignoreDepthValues?void 0:Ue.depthStencilTexture),t.setRenderTarget(_))}let Jt=S[zt];Jt===void 0&&(Jt=new En,Jt.layers.enable(zt),Jt.viewport=new de,S[zt]=Jt),Jt.matrix.fromArray(Vt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Vt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Se.x,Se.y,Se.width,Se.height),zt===0&&(w.matrix.copy(Jt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),lt===!0&&w.cameras.push(Jt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const zt=d.getDepthInformation(wt[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,s.renderState)}}for(let wt=0;wt<y.length;wt++){const lt=v[wt],Dt=y[wt];lt!==null&&Dt!==void 0&&Dt.update(lt,nt,c||o)}dt&&dt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const Yt=new zm;Yt.setAnimationLoop(rt),this.setAnimationLoop=function(Z){dt=Z},this.dispose=function(){}}}const Xs=new Ei,uM=new ce;function hM(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dm(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Xs.copy(v),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),g.envMapRotation.value.setFromMatrix4(uM.makeRotationFromEuler(Xs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dM(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",g));const R=y.program;n.updateUBOMapping(_,R);const T=t.render.frame;r[_.id]!==T&&(h(_),r[_.id]=T)}function u(_){const y=d();_.__bindingPointIndex=y;const v=i.createBuffer(),R=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const y=s[_.id],v=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){const I=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,w=I.length;S<w;S++){const L=I[S];if(f(L,T,S,R)===!0){const G=L.__offset,D=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let F=0;F<D.length;F++){const U=D[F],$=x(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,G+N,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,R){const T=_.value,C=y+"_"+v;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{const I=R[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(_){const y=_.uniforms;let v=0;const R=16;for(let C=0,I=y.length;C<I;C++){const S=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,L=S.length;w<L;w++){const G=S[w],D=Array.isArray(G.value)?G.value:[G.value];for(let N=0,F=D.length;N<F;N++){const U=D[N],$=x(U),V=v%R,J=V%$.boundary,ot=V+J;v+=J,ot!==0&&R-ot<$.storage&&(v+=R-ot),G.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=$.storage}}}const T=v%R;return T>0&&(v+=R-T),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class fM{constructor(t={}){const{canvas:e=ex(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=Ps,this.toneMappingExposure=1;const v=this;let R=!1,T=0,C=0,I=null,S=-1,w=null;const L=new de,G=new de;let D=null;const N=new Wt(0);let F=0,U=e.width,$=e.height,V=1,J=null,ot=null;const dt=new de(0,0,U,$),rt=new de(0,0,U,$);let Yt=!1;const Z=new ud;let nt=!1,wt=!1;const lt=new ce,Dt=new ce,zt=new H,Vt=new de,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Ue(){return I===null?V:1}let k=n;function In(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${td}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),k===null){const B="webgl2";if(k=In(B,E),k===null)throw In(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let jt,$t,Pt,xe,Rt,P,b,W,Q,et,K,At,ht,xt,Qt,it,_t,Lt,Ut,yt,Zt,kt,fe,z;function ut(){jt=new vy(k),jt.init(),kt=new iM(k,jt),$t=new dy(k,jt,t,kt),Pt=new tM(k,jt),$t.reverseDepthBuffer&&h&&Pt.buffers.depth.setReversed(!0),xe=new My(k),Rt=new O1,P=new nM(k,jt,Pt,Rt,$t,kt,xe),b=new py(v),W=new xy(v),Q=new Cx(k),fe=new uy(k,Q),et=new _y(k,Q,xe,fe),K=new by(k,et,Q,xe),Ut=new wy(k,$t,P),it=new fy(Rt),At=new B1(v,b,W,jt,$t,fe,it),ht=new hM(v,Rt),xt=new H1,Qt=new Y1(jt),Lt=new cy(v,b,W,Pt,K,f,l),_t=new J1(v,K,$t),z=new dM(k,xe,$t,Pt),yt=new hy(k,jt,xe),Zt=new yy(k,jt,xe),xe.programs=At.programs,v.capabilities=$t,v.extensions=jt,v.properties=Rt,v.renderLists=xt,v.shadowMap=_t,v.state=Pt,v.info=xe}ut();const j=new cM(v,k);this.xr=j,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=jt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=jt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(U,$,!1))},this.getSize=function(E){return E.set(U,$)},this.setSize=function(E,B,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,$=B,e.width=Math.floor(E*V),e.height=Math.floor(B*V),q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(U*V,$*V).floor()},this.setDrawingBufferSize=function(E,B,q){U=E,$=B,V=q,e.width=Math.floor(E*q),e.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(dt)},this.setViewport=function(E,B,q,X){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,B,q,X),Pt.viewport(L.copy(dt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(rt)},this.setScissor=function(E,B,q,X){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,B,q,X),Pt.scissor(G.copy(rt).multiplyScalar(V).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){Pt.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(E=!0,B=!0,q=!0){let X=0;if(E){let O=!1;if(I!==null){const st=I.texture.format;O=st===ld||st===ad||st===od}if(O){const st=I.texture.type,pt=st===Qi||st===dr||st===fa||st===ro||st===id||st===sd,bt=Lt.getClearColor(),St=Lt.getClearAlpha(),Nt=bt.r,Bt=bt.g,Et=bt.b;pt?(m[0]=Nt,m[1]=Bt,m[2]=Et,m[3]=St,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=Nt,x[1]=Bt,x[2]=Et,x[3]=St,k.clearBufferiv(k.COLOR,0,x))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT),q&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),xt.dispose(),Qt.dispose(),Rt.dispose(),b.dispose(),W.dispose(),K.dispose(),fe.dispose(),z.dispose(),At.dispose(),j.dispose(),j.removeEventListener("sessionstart",Xd),j.removeEventListener("sessionend",Yd),ks.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=xe.autoReset,B=_t.enabled,q=_t.autoUpdate,X=_t.needsUpdate,O=_t.type;ut(),xe.autoReset=E,_t.enabled=B,_t.autoUpdate=q,_t.needsUpdate=X,_t.type=O}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){const B=E.target;B.removeEventListener("dispose",Ft),Pe(B)}function Pe(E){Qe(E),Rt.remove(E)}function Qe(E){const B=Rt.get(E).programs;B!==void 0&&(B.forEach(function(q){At.releaseProgram(q)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,X,O,st){B===null&&(B=Se);const pt=O.isMesh&&O.matrixWorld.determinant()<0,bt=ug(E,B,q,X,O);Pt.setMaterial(X,pt);let St=q.index,Nt=1;if(X.wireframe===!0){if(St=et.getWireframeAttribute(q),St===void 0)return;Nt=2}const Bt=q.drawRange,Et=q.attributes.position;let ie=Bt.start*Nt,pe=(Bt.start+Bt.count)*Nt;st!==null&&(ie=Math.max(ie,st.start*Nt),pe=Math.min(pe,(st.start+st.count)*Nt)),St!==null?(ie=Math.max(ie,0),pe=Math.min(pe,St.count)):Et!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,Et.count));const ve=pe-ie;if(ve<0||ve===1/0)return;fe.setup(O,X,bt,q,St);let dn,ae=yt;if(St!==null&&(dn=Q.get(St),ae=Zt,ae.setIndex(dn)),O.isMesh)X.wireframe===!0?(Pt.setLineWidth(X.wireframeLinewidth*Ue()),ae.setMode(k.LINES)):ae.setMode(k.TRIANGLES);else if(O.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Pt.setLineWidth(Ct*Ue()),O.isLineSegments?ae.setMode(k.LINES):O.isLineLoop?ae.setMode(k.LINE_LOOP):ae.setMode(k.LINE_STRIP)}else O.isPoints?ae.setMode(k.POINTS):O.isSprite&&ae.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ae.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))ae.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ct=O._multiDrawStarts,Ci=O._multiDrawCounts,le=O._multiDrawCount,Zn=St?Q.get(St).bytesPerElement:1,vr=Rt.get(X).currentProgram.getUniforms();for(let wn=0;wn<le;wn++)vr.setValue(k,"_gl_DrawID",wn),ae.render(Ct[wn]/Zn,Ci[wn])}else if(O.isInstancedMesh)ae.renderInstances(ie,ve,O.count);else if(q.isInstancedBufferGeometry){const Ct=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ci=Math.min(q.instanceCount,Ct);ae.renderInstances(ie,ve,Ci)}else ae.render(ie,ve)};function ue(E,B,q){E.transparent===!0&&E.side===Xn&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,za(E,B,q),E.side=Ds,E.needsUpdate=!0,za(E,B,q),E.side=Xn):za(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=Qt.get(q),p.init(B),y.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==q&&E.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const st=O.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){const bt=st[pt];ue(bt,q,O),X.add(bt)}else ue(st,q,O),X.add(st)}),y.pop(),p=null,X},this.compileAsync=function(E,B,q=null){const X=this.compile(E,B,q);return new Promise(O=>{function st(){if(X.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){O(E);return}setTimeout(st,10)}jt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let $n=null;function Ai(E){$n&&$n(E)}function Xd(){ks.stop()}function Yd(){ks.start()}const ks=new zm;ks.setAnimationLoop(Ai),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(E){$n=E,j.setAnimationLoop(E),E===null?ks.stop():ks.start()},j.addEventListener("sessionstart",Xd),j.addEventListener("sessionend",Yd),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,I),p=Qt.get(E,y.length),p.init(B),y.push(p),Dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),wt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,wt),g=xt.get(E,_.length),g.init(),_.push(g),j.enabled===!0&&j.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&Dc(st,B,-1/0,v.sortObjects)}Dc(E,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(J,ot),Jt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Jt&&Lt.addToRenderList(g,E),this.info.render.frame++,nt===!0&&it.beginShadows();const q=p.state.shadowsArray;_t.render(q,E,B),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,O=g.transmissive;if(p.setupLights(),B.isArrayCamera){const st=B.cameras;if(O.length>0)for(let pt=0,bt=st.length;pt<bt;pt++){const St=st[pt];$d(X,O,E,St)}Jt&&Lt.render(E);for(let pt=0,bt=st.length;pt<bt;pt++){const St=st[pt];jd(g,E,St,St.viewport)}}else O.length>0&&$d(X,O,E,B),Jt&&Lt.render(E),jd(g,E,B);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,B),fe.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Dc(E,B,q,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){X&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);const pt=K.update(E),bt=E.material;bt.visible&&g.push(E,pt,bt,q,Vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const pt=K.update(E),bt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Vt.copy(pt.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)),Array.isArray(bt)){const St=pt.groups;for(let Nt=0,Bt=St.length;Nt<Bt;Nt++){const Et=St[Nt],ie=bt[Et.materialIndex];ie&&ie.visible&&g.push(E,pt,ie,q,Vt.z,Et)}}else bt.visible&&g.push(E,pt,bt,q,Vt.z,null)}}const st=E.children;for(let pt=0,bt=st.length;pt<bt;pt++)Dc(st[pt],B,q,X)}function jd(E,B,q,X){const O=E.opaque,st=E.transmissive,pt=E.transparent;p.setupLightsView(q),nt===!0&&it.setGlobalState(v.clippingPlanes,q),X&&Pt.viewport(L.copy(X)),O.length>0&&Na(O,B,q),st.length>0&&Na(st,B,q),pt.length>0&&Na(pt,B,q),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function $d(E,B,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Us(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?Ea:Qi,minFilter:rr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const st=p.state.transmissionRenderTarget[X.id],pt=X.viewport||L;st.setSize(pt.z,pt.w);const bt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(N),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&Lt.render(q);const St=v.toneMapping;v.toneMapping=Ps;const Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&it.setGlobalState(v.clippingPlanes,X),Na(E,q,X),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Et=0,ie=B.length;Et<ie;Et++){const pe=B[Et],ve=pe.object,dn=pe.geometry,ae=pe.material,Ct=pe.group;if(ae.side===Xn&&ve.layers.test(X.layers)){const Ci=ae.side;ae.side=hn,ae.needsUpdate=!0,Zd(ve,q,X,dn,ae,Ct),ae.side=Ci,ae.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}v.setRenderTarget(bt),v.setClearColor(N,F),Nt!==void 0&&(X.viewport=Nt),v.toneMapping=St}function Na(E,B,q){const X=B.isScene===!0?B.overrideMaterial:null;for(let O=0,st=E.length;O<st;O++){const pt=E[O],bt=pt.object,St=pt.geometry,Nt=X===null?pt.material:X,Bt=pt.group;bt.layers.test(q.layers)&&Zd(bt,B,q,St,Nt,Bt)}}function Zd(E,B,q,X,O,st){E.onBeforeRender(v,B,q,X,O,st),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,B,q,X,E,st),O.transparent===!0&&O.side===Xn&&O.forceSinglePass===!1?(O.side=hn,O.needsUpdate=!0,v.renderBufferDirect(q,B,X,O,E,st),O.side=Ds,O.needsUpdate=!0,v.renderBufferDirect(q,B,X,O,E,st),O.side=Xn):v.renderBufferDirect(q,B,X,O,E,st),E.onAfterRender(v,B,q,X,O,st)}function za(E,B,q){B.isScene!==!0&&(B=Se);const X=Rt.get(E),O=p.state.lights,st=p.state.shadowsArray,pt=O.state.version,bt=At.getParameters(E,O.state,st,B,q),St=At.getProgramCacheKey(bt);let Nt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?W:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Ft),Nt=new Map,X.programs=Nt);let Bt=Nt.get(St);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===pt)return Jd(E,bt),Bt}else bt.uniforms=At.getUniforms(E),E.onBeforeCompile(bt,v),Bt=At.acquireProgram(bt,St),Nt.set(St,Bt),X.uniforms=bt.uniforms;const Et=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=it.uniform),Jd(E,bt),X.needsLights=dg(E),X.lightsStateVersion=pt,X.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function Kd(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Il.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Jd(E,B){const q=Rt.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function ug(E,B,q,X,O){B.isScene!==!0&&(B=Se),P.resetTextureUnits();const st=B.fog,pt=X.isMeshStandardMaterial?B.environment:null,bt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:wo,St=(X.isMeshStandardMaterial?W:b).get(X.envMap||pt),Nt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Et=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color;let ve=Ps;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ve=v.toneMapping);const dn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ae=dn!==void 0?dn.length:0,Ct=Rt.get(X),Ci=p.state.lights;if(nt===!0&&(wt===!0||E!==w)){const Dn=E===w&&X.id===S;it.setState(X,E,Dn)}let le=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ci.state.version||Ct.outputColorSpace!==bt||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==St||X.fog===!0&&Ct.fog!==st||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Nt||Ct.vertexTangents!==Bt||Ct.morphTargets!==Et||Ct.morphNormals!==ie||Ct.morphColors!==pe||Ct.toneMapping!==ve||Ct.morphTargetsCount!==ae)&&(le=!0):(le=!0,Ct.__version=X.version);let Zn=Ct.currentProgram;le===!0&&(Zn=za(X,B,O));let vr=!1,wn=!1,Ro=!1;const _e=Zn.getUniforms(),fi=Ct.uniforms;if(Pt.useProgram(Zn.program)&&(vr=!0,wn=!0,Ro=!0),X.id!==S&&(S=X.id,wn=!0),vr||w!==E){Pt.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),ix(lt),sx(lt),_e.setValue(k,"projectionMatrix",lt)):_e.setValue(k,"projectionMatrix",E.projectionMatrix),_e.setValue(k,"viewMatrix",E.matrixWorldInverse);const ss=_e.map.cameraPosition;ss!==void 0&&ss.setValue(k,zt.setFromMatrixPosition(E.matrixWorld)),$t.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,wn=!0,Ro=!0)}if(O.isSkinnedMesh){_e.setOptional(k,O,"bindMatrix"),_e.setOptional(k,O,"bindMatrixInverse");const Dn=O.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),_e.setValue(k,"boneTexture",Dn.boneTexture,P))}O.isBatchedMesh&&(_e.setOptional(k,O,"batchingTexture"),_e.setValue(k,"batchingTexture",O._matricesTexture,P),_e.setOptional(k,O,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",O._indirectTexture,P),_e.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",O._colorsTexture,P));const Po=q.morphAttributes;if((Po.position!==void 0||Po.normal!==void 0||Po.color!==void 0)&&Ut.update(O,q,Zn),(wn||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,_e.setValue(k,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fi.envMap.value=St,fi.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(fi.envMapIntensity.value=B.environmentIntensity),wn&&(_e.setValue(k,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&hg(fi,Ro),st&&X.fog===!0&&ht.refreshFogUniforms(fi,st),ht.refreshMaterialUniforms(fi,X,V,$,p.state.transmissionRenderTarget[E.id]),Il.upload(k,Kd(Ct),fi,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Il.upload(k,Kd(Ct),fi,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(k,"center",O.center),_e.setValue(k,"modelViewMatrix",O.modelViewMatrix),_e.setValue(k,"normalMatrix",O.normalMatrix),_e.setValue(k,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Dn=X.uniformsGroups;for(let ss=0,rs=Dn.length;ss<rs;ss++){const Qd=Dn[ss];z.update(Qd,Zn),z.bind(Qd,Zn)}}return Zn}function hg(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function dg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,B,q){Rt.get(E.texture).__webglTexture=B,Rt.get(E.depthTexture).__webglTexture=q;const X=Rt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const q=Rt.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){I=E,T=B,C=q;let X=!0,O=null,st=!1,pt=!1;if(E){const St=Rt.get(E);if(St.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(St.__hasExternalTextures)P.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Et=E.depthTexture;if(St.__boundDepthTexture!==Et){if(Et!==null&&Rt.has(Et)&&(E.width!==Et.image.width||E.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);const Bt=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?O=Bt[B][q]:O=Bt[B],st=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?O=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[q]:O=Bt,L.copy(E.viewport),G.copy(E.scissor),D=E.scissorTest}else L.copy(dt).multiplyScalar(V).floor(),G.copy(rt).multiplyScalar(V).floor(),D=Yt;if(Pt.bindFramebuffer(k.FRAMEBUFFER,O)&&X&&Pt.drawBuffers(E,O),Pt.viewport(L),Pt.scissor(G),Pt.setScissorTest(D),st){const St=Rt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,q)}else if(pt){const St=Rt.get(E.texture),Nt=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.__webglTexture,q||0,Nt)}S=-1},this.readRenderTargetPixels=function(E,B,q,X,O,st,pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){Pt.bindFramebuffer(k.FRAMEBUFFER,bt);try{const St=E.texture,Nt=St.format,Bt=St.type;if(!$t.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&q>=0&&q<=E.height-O&&k.readPixels(B,q,X,O,kt.convert(Nt),kt.convert(Bt),st)}finally{const St=I!==null?Rt.get(I).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,X,O,st,pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){const St=E.texture,Nt=St.format,Bt=St.type;if(!$t.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&q>=0&&q<=E.height-O){Pt.bindFramebuffer(k.FRAMEBUFFER,bt);const Et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Et),k.bufferData(k.PIXEL_PACK_BUFFER,st.byteLength,k.STREAM_READ),k.readPixels(B,q,X,O,kt.convert(Nt),kt.convert(Bt),0);const ie=I!==null?Rt.get(I).__webglFramebuffer:null;Pt.bindFramebuffer(k.FRAMEBUFFER,ie);const pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await nx(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,st),k.deleteBuffer(Et),k.deleteSync(pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,q=0){E.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-q),O=Math.floor(E.image.width*X),st=Math.floor(E.image.height*X),pt=B!==null?B.x:0,bt=B!==null?B.y:0;P.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,pt,bt,O,st),Pt.unbindTexture()},this.copyTextureToTexture=function(E,B,q=null,X=null,O=0){E.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],O=arguments[3]||0,q=null);let st,pt,bt,St,Nt,Bt,Et,ie,pe;const ve=E.isCompressedTexture?E.mipmaps[O]:E.image;q!==null?(st=q.max.x-q.min.x,pt=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,St=q.min.x,Nt=q.min.y,Bt=q.isBox3?q.min.z:0):(st=ve.width,pt=ve.height,bt=ve.depth||1,St=0,Nt=0,Bt=0),X!==null?(Et=X.x,ie=X.y,pe=X.z):(Et=0,ie=0,pe=0);const dn=kt.convert(B.format),ae=kt.convert(B.type);let Ct;B.isData3DTexture?(P.setTexture3D(B,0),Ct=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ct=k.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ct=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const Ci=k.getParameter(k.UNPACK_ROW_LENGTH),le=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Zn=k.getParameter(k.UNPACK_SKIP_PIXELS),vr=k.getParameter(k.UNPACK_SKIP_ROWS),wn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ve.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,St),k.pixelStorei(k.UNPACK_SKIP_ROWS,Nt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Bt);const Ro=E.isDataArrayTexture||E.isData3DTexture,_e=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const fi=Rt.get(E),Po=Rt.get(B),Dn=Rt.get(fi.__renderTarget),ss=Rt.get(Po.__renderTarget);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let rs=0;rs<bt;rs++)Ro&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,O,Bt+rs),E.isDepthTexture?(_e&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(B).__webglTexture,O,pe+rs),k.blitFramebuffer(St,Nt,st,pt,Et,ie,st,pt,k.DEPTH_BUFFER_BIT,k.NEAREST)):_e?k.copyTexSubImage3D(Ct,O,Et,ie,pe+rs,St,Nt,st,pt):k.copyTexSubImage2D(Ct,O,Et,ie,pe+rs,St,Nt,st,pt);Pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _e?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ct,O,Et,ie,pe,st,pt,bt,dn,ae,ve.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ct,O,Et,ie,pe,st,pt,bt,dn,ve.data):k.texSubImage3D(Ct,O,Et,ie,pe,st,pt,bt,dn,ae,ve):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,Et,ie,st,pt,dn,ae,ve.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,Et,ie,ve.width,ve.height,dn,ve.data):k.texSubImage2D(k.TEXTURE_2D,O,Et,ie,st,pt,dn,ae,ve);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ci),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,le),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Zn),k.pixelStorei(k.UNPACK_SKIP_ROWS,vr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,wn),O===0&&B.generateMipmaps&&k.generateMipmap(Ct),Pt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,q=null,X=null,O=0){return E.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],O=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,q,X,O)},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Pt.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,Pt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class dd{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new dd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pM extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mM extends an{constructor(t=null,e=1,n=1,s,r,o,a,l,c=An,u=An,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qf extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Dr=new ce,tp=new ce,sl=[],ep=new pr,gM=new ce,zo=new oe,Fo=new Os;class xM extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),ep.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(ep)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Fo.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),tp.multiplyMatrices(n,Dr),zo.matrixWorld=tp,zo.raycast(t,sl);for(let o=0,a=sl.length;o<a;o++){const l=sl[o];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mM(new Float32Array(s*this.count),s,this.count,rd,bi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class wc extends mr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vl=new H,Wl=new H,np=new ce,Bo=new _c,rl=new Os,uu=new H,ip=new H;class fd extends Ge{constructor(t=new De,e=new wc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vl.fromBufferAttribute(e,s-1),Wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Wl);t.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;np.copy(s).invert(),Bo.copy(t.ray).applyMatrix4(np);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){const p=u.getX(x),_=u.getX(x+1),y=ol(this,t,Bo,l,p,_);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(m-1),g=u.getX(f),p=ol(this,t,Bo,l,x,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){const p=ol(this,t,Bo,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=ol(this,t,Bo,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ol(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Vl.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),e.distanceSqToSegment(Vl,Wl,uu,ip)>n)return;uu.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(uu);if(!(l<t.near||l>t.far))return{distance:l,point:ip.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class pd extends mr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sp=new ce,vh=new _c,al=new Os,ll=new H;class Vm extends Ge{constructor(t=new De,e=new pd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;sp.copy(s).invert(),vh.copy(t.ray).applyMatrix4(sp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=h,x=f;m<x;m++){const g=c.getX(m);ll.fromBufferAttribute(d,g),rp(ll,g,l,s,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,x=f;m<x;m++)ll.fromBufferAttribute(d,m),rp(ll,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rp(i,t,e,n,s,r,o){const a=vh.distanceSqToPoint(i);if(a<e){const l=new H;vh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class op extends an{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Aa extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new H,u=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const x=[],g=n/2;let p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function _(){const v=new H,R=new H;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const S=[],w=I/r,L=w*(e-t)+t;for(let G=0;G<=s;G++){const D=G/s,N=D*l+a,F=Math.sin(N),U=Math.cos(N);R.x=L*F,R.y=-w*n+g,R.z=L*U,d.push(R.x,R.y,R.z),v.set(F,C,U).normalize(),h.push(v.x,v.y,v.z),f.push(D,1-w),S.push(m++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const w=x[S][I],L=x[S+1][I],G=x[S+1][I+1],D=x[S][I+1];(t>0||S!==0)&&(u.push(w,L,D),T+=3),(e>0||S!==r-1)&&(u.push(L,G,D),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){const R=m,T=new Xt,C=new H;let I=0;const S=v===!0?t:e,w=v===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*w,0),h.push(0,w,0),f.push(.5,.5),m++;const L=m;for(let G=0;G<=s;G++){const N=G/s*l+a,F=Math.cos(N),U=Math.sin(N);C.x=S*U,C.y=g*w,C.z=S*F,d.push(C.x,C.y,C.z),h.push(0,w,0),T.x=F*.5+.5,T.y=U*.5*w+.5,f.push(T.x,T.y),m++}for(let G=0;G<s;G++){const D=R+G,N=L+G;v===!0?u.push(N,N+1,D):u.push(N+1,N,D),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zs extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new zs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class md extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let d=t;const h=(e-t)/s,f=new H,m=new Xt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const _=p+g,y=_,v=_+n+1,R=_+n+2,T=_+1;a.push(y,v,T),a.push(v,R,T)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new md(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yn extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new H,h=new H,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const T=R/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(T+v,1-y),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=u[p][_+1],v=u[p][_],R=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&f.push(y,v,T),(p!==n-1||l<Math.PI)&&f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(x,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends mr{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Em,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gd extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vM extends gd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hu=new ce,ap=new H,lp=new H;class Wm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ud,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const cp=new ce,Oo=new H,du=new H;class _M extends Wm{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Oo),du.copy(n.position),du.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(du),n.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),cp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cp)}}class yM extends gd{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _M}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class MM extends Wm{constructor(){super(new Fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wM extends gd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new MM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const up=new ce;class bM{constructor(t,e,n=0,s=1/0){this.ray=new _c(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return up.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(t,e=!0,n=[]){return _h(t,this,n,e),n.sort(hp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_h(t[s],this,n,e);return n.sort(hp),n}}function hp(i,t){return i.distance-t.distance}function _h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)_h(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:td}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=td);const vt=.66,SM=520,EM=100,TM=36,AM=64,CM=16,RM=14,PM=760,xd=190,qm=24,cl=16,Je=300,li=560,Xm=140,LM=[12865850,13919546,11028530,14715482,9257008,16052714,15913546,6012266,4886745,10185727,3093824,14830442,12759680,8359053],Ym=["brick","wood","glass","steel","concrete"],ys={brick:{mass:1.15,breakForce:6.5,hp:1,dust:12865850},wood:{mass:.5,breakForce:3.4,hp:1,dust:12887412},glass:{mass:.22,breakForce:1.6,hp:1,dust:14219007},steel:{mass:2.3,breakForce:26,hp:2,dust:11581632},concrete:{mass:3.05,breakForce:16,hp:2,dust:10132122}},jm=["brick","half","window","beam","column","slab","ramp","roof","door","pipe","pipeCorner","pipeT","riser","waterTower","well","hydrant","pond","pole","generator","solar","turbine","wire","bomb","flower","flowerbox","bush","tree","mailbox","fence","gnome","flag","doghouse","stringlights","holiday","xtree","snowman","pumpkin","hoop","swing","trampoline","pool","chimney","awning","shutter","curtain","dish","couch","tv","bed","table","chair","lamp","fridge","fireplace","rug","toyplane","toyrocket","poster","bunk","shelf"],$m={};jm.forEach((i,t)=>{$m[i]=t});const Zm={};Ym.forEach((i,t)=>{Zm[i]=t});function Km(i){return $m[i]??0}function Jm(i){return jm[i]||"brick"}function Qm(i){return Zm[i]??0}function t0(i){return Ym[i]||"brick"}const IM=new Set(["flower","flowerbox","bush","tree","mailbox","fence","gnome","flag","doghouse","stringlights","holiday","xtree","snowman","pumpkin","hoop","swing","trampoline","pool","chimney","awning","shutter","curtain","dish","couch","tv","bed","table","chair","lamp","fridge","fireplace","rug","toyplane","toyrocket","poster","bunk","shelf"]);function fr(i){return IM.has(i)}function ge(i){return i==="brick"||i==="half"||i==="window"||i==="beam"||i==="column"||i==="slab"||i==="ramp"||i==="roof"||i==="door"}function Cn(i){return i==="pipe"||i==="pipeCorner"||i==="pipeT"||i==="riser"}function ui(i){return i==="waterTower"||i==="well"||i==="hydrant"||i==="pond"}function $e(i){return i==="generator"||i==="solar"||i==="turbine"}const DM={flower:[1,1,.28,.22],flowerbox:[1,1,.28,.45],bush:[1,1,.42,.4],tree:[1,1,1.35,.55],mailbox:[1,1,.55,.22],fence:[2,1,.48,.95],gnome:[1,1,.42,.22],flag:[1,1,1.15,.15],doghouse:[1,1,.55,.55],stringlights:[2,1,.35,.9],holiday:[2,1,.35,.9],xtree:[1,1,1.05,.45],snowman:[1,1,.75,.32],pumpkin:[1,1,.32,.28],hoop:[1,1,1.35,.4],swing:[2,1,1.05,.9],trampoline:[2,2,.32,.9],pool:[3,3,.28,1.35],chimney:[1,1,.85,.28],awning:[2,1,.22,.9],shutter:[1,1,.4,.16],curtain:[1,1,.5,.45],dish:[1,1,.28,.28],couch:[2,1,.42,.75],tv:[1,1,.55,.45],bed:[2,1,.38,.85],table:[1,1,.4,.5],chair:[1,1,.45,.24],lamp:[1,1,.7,.16],fridge:[1,1,.8,.32],fireplace:[1,1,.7,.5],rug:[2,2,.04,.9],toyplane:[1,1,.18,.28],toyrocket:[1,1,.32,.12],poster:[1,1,.45,.38],bunk:[2,1,.85,.75],shelf:[1,1,.55,.5]};function hi(i,t){const e=(t&1)===0;if(i==="brick"||i==="window")return e?{w:2,d:1,h:1,ox:1,oy:vt/2,oz:.5,hx:1,hy:vt/2,hz:.5}:{w:1,d:2,h:1,ox:.5,oy:vt/2,oz:1,hx:.5,hy:vt/2,hz:1};if(i==="half")return{w:1,d:1,h:1,ox:.5,oy:vt/2,oz:.5,hx:.5,hy:vt/2,hz:.5};if(i==="beam")return e?{w:2,d:1,h:1,ox:1,oy:vt/2,oz:.5,hx:1,hy:.13,hz:.16}:{w:1,d:2,h:1,ox:.5,oy:vt/2,oz:1,hx:.16,hy:.13,hz:1};if(i==="column")return{w:1,d:1,h:3,ox:.5,oy:vt*1.5,oz:.5,hx:.22,hy:vt*1.5,hz:.22};if(i==="slab")return{w:2,d:2,h:1,ox:1,oy:vt/2,oz:1,hx:1,hy:vt/2,hz:1};if(i==="ramp")return e?{w:2,d:1,h:1,ox:1,oy:vt/2,oz:.5,hx:1,hy:vt/2,hz:.5}:{w:1,d:2,h:1,ox:.5,oy:vt/2,oz:1,hx:.5,hy:vt/2,hz:1};if(i==="roof")return{w:2,d:2,h:1,ox:1,oy:vt*.45,oz:1,hx:1,hy:vt*.55,hz:1};if(i==="door")return e?{w:2,d:1,h:3,ox:1,oy:vt*1.5,oz:.5,hx:.72,hy:vt*1.5,hz:.12}:{w:1,d:2,h:3,ox:.5,oy:vt*1.5,oz:1,hx:.12,hy:vt*1.5,hz:.72};if(Cn(i)){const s=i==="riser";return{w:1,d:1,h:1,ox:.5,oy:vt/2,oz:.5,hx:s?.12:.38,hy:s?vt/2:.12,hz:.12}}if(i==="waterTower")return{w:2,d:2,h:4,ox:1,oy:vt*2,oz:1,hx:.7,hy:vt*2,hz:.7};if(i==="well")return{w:2,d:2,h:1,ox:1,oy:.45,oz:1,hx:.65,hy:.45,hz:.65};if(i==="hydrant")return{w:1,d:1,h:1,ox:.5,oy:.4,oz:.5,hx:.18,hy:.4,hz:.18};if(i==="pond")return{w:3,d:3,h:1,ox:1.5,oy:.08,oz:1.5,hx:1.35,hy:.08,hz:1.35};if(i==="pole")return{w:1,d:1,h:4,ox:.5,oy:vt*2,oz:.5,hx:.1,hy:vt*2,hz:.1};if(i==="generator")return{w:2,d:1,h:1,ox:1,oy:.35,oz:.5,hx:.7,hy:.35,hz:.38};if(i==="solar")return{w:2,d:2,h:1,ox:1,oy:.55,oz:1,hx:.85,hy:.12,hz:.55};if(i==="turbine")return{w:1,d:1,h:5,ox:.5,oy:vt*2.5,oz:.5,hx:.12,hy:vt*2.5,hz:.12};if(i==="wire")return{w:1,d:1,h:1,ox:.5,oy:.4,oz:.5,hx:.15,hy:.15,hz:.15};if(i==="bomb")return{w:1,d:1,h:1,ox:.5,oy:vt*.85,oz:.5,hx:.28,hy:.28,hz:.28};const n=DM[i];if(n){const s=n[2];return{w:n[0],d:n[1],h:1,ox:n[0]/2,oy:s,oz:n[1]/2,hx:n[3],hy:s,hz:Math.min(n[3],n[1]*.45)}}return{w:1,d:1,h:1,ox:.5,oy:vt/2,oz:.5,hx:.4,hy:vt/2,hz:.4}}function Zi(i,t){let e=i>>16&255,n=i>>8&255,s=i&255;const r=.9+t*17%16/100;return e=Math.min(255,e*r|0),n=Math.min(255,n*r|0),s=Math.min(255,s*r|0),e<<16|n<<8|s}function gr(i,t,e){return(t+4|0)*1e6+(i+400|0)*1e3+(e+400|0)}const UM=new Set(["lamp","tv","stringlights","holiday","fireplace","xtree"]);function e0(i){return i==="wood"?16774112:i==="glass"?12971263:i==="steel"?14016230:i==="concrete"?12040378:12865850}const A={mode:"lobby",map:"city",tool:"brick",category:"bricks",mat:"brick",color:12865850,pattern:0,rot:0,pieces:[],nextId:1,time:0,skyMode:"auto",skySpeed:1,timeOfDay:.42,slow:!1,quality:2,contextLost:!1,height:0,tallest:0,workersOn:!0,cutaway:!1,currentSlot:0,blueprint:null,errorCount:0,simTime:0,night:0,joyX:0,joyZ:0,muted:!1,evacLeft:0,recordFlash:0},Dl=[];function NM(i,t){A.errorCount++;const e=i+": "+(t instanceof Error?t.message:String(t));Dl.length<16&&!Dl.includes(e)&&Dl.push(e)}const lo=new Map,co=new Map,uo=new Map;let yh=0;const n0=[];function zM(){yh=0,n0.length=0}function FM(){const i=n0.pop();return i!==void 0?i:yh>=li?-1:yh++}function vd(){A.pieces.length=0,lo.clear(),co.clear(),uo.clear(),zM()}function Ms(i,t,e){const n=lo.get(gr(i,t,e));return n?uo.get(n):void 0}function Ul(i,t,e){const n=co.get(gr(Math.round(i),Math.round(t),Math.round(e)));return n?uo.get(n):void 0}function _d(i){return ge(i)||ui(i)||$e(i)||i==="pole"}function Kr(i,t){const e=hi(i.kind,i.rot),n=Math.max(1,e.h);for(let s=0;s<n;s++)for(let r=0;r<e.w;r++)for(let o=0;o<e.d;o++)t(i.gx+r,i.gy+s,i.gz+o)}function BM(i){if(!_d(i.kind))return!1;let t=!1;return Kr(i,(e,n,s)=>{const r=lo.get(gr(e,n,s));r&&r!==i.id&&(t=!0)}),t}function OM(i){_d(i.kind)&&Kr(i,(t,e,n)=>lo.set(gr(t,e,n),i.id))}function kM(i){_d(i.kind)&&Kr(i,(t,e,n)=>{const s=gr(t,e,n);lo.get(s)===i.id&&lo.delete(s)})}function Ur(i){let t=0;const e=A.pieces;for(let n=0;n<e.length;n++)e[n].alive&&i(e[n].kind)&&t++;return t}function i0(i){return A.pieces.length>=PM?"The lot is full!":ge(i)&&Ur(ge)>=SM?"Too many bricks!":Cn(i)&&Ur(Cn)>=EM?"Too many pipes!":i==="wire"&&Ur(t=>t==="wire")>=TM?"Too many wires!":fr(i)&&Ur(fr)>=AM?"Too many decorations!":i==="bomb"&&Ur(t=>t==="bomb")>=CM?"Too many bombs!":(ui(i)||$e(i)||i==="pole")&&Ur(t=>ui(t)||$e(t)||t==="pole")>=RM?"Too many machines!":null}function bc(i){if(i0(i.kind))return null;const e={id:A.nextId++,kind:i.kind,mat:i.mat||"brick",color:i.color??12865850,gx:i.gx|0,gy:i.gy|0,gz:i.gz|0,rot:(i.rot??0)&3,variant:i.variant??0,cement:i.cement??0,pattern:i.pattern??0,ax:i.ax??0,ay:i.ay??0,az:i.az??0,fuse:i.fuse??-1,alive:!0,slot:-1,bucket:"",wetSlot:-1,mortarSlot:-1,cracked:!1,wetUntil:0,hp:1,lx:0,ly:0,lz:0,wqx:0,wqy:0,wqz:0,wqw:1,wx:0,wy:0,wz:0,watered:!1,powered:!1,bodyIndex:-1,replayId:FM()};if(!i.skipOcc&&BM(e))return null;if(Cn(e.kind)){const n=gr(e.gx,e.gy,e.gz);if(co.has(n))return null;co.set(n,e.id)}return A.pieces.push(e),uo.set(e.id,e),i.skipOcc||OM(e),e}function ts(i){if(!i.alive&&!uo.has(i.id))return;if(i.alive=!1,kM(i),Cn(i.kind)){const e=gr(i.gx,i.gy,i.gz);co.get(e)===i.id&&co.delete(e)}uo.delete(i.id);const t=A.pieces;for(let e=0;e<t.length;e++)if(t[e].id===i.id){t[e]=t[t.length-1],t.pop();break}}function Ca(){let i=0;const t=A.pieces;for(let e=0;e<t.length;e++){const n=t[e];if(!n.alive||n.kind==="bomb"||n.kind==="wire")continue;const s=hi(n.kind,n.rot),r=n.gy*vt+s.oy+s.hy;r>i&&(i=r)}return A.height=i,i}function s0(){const i=[],t=A.pieces;for(let e=0;e<t.length;e++){const n=t[e];n.alive&&i.push([Km(n.kind),Qm(n.mat),n.color,n.gx,n.gy,n.gz,n.rot,n.variant,n.cement,n.pattern,n.ax,n.ay,n.az,n.fuse])}return i}function pa(){return{v:1,map:A.map,skyMode:A.skyMode,skySpeed:A.skySpeed,pieces:s0()}}function HM(){A.blueprint=pa()}function Mh(i){vd(),A.map=i.map||"city",(i.skyMode==="day"||i.skyMode==="sunset"||i.skyMode==="night"||i.skyMode==="auto")&&(A.skyMode=i.skyMode),A.skySpeed=i.skySpeed===4?4:1;const t=[],e=i.pieces||[];for(let n=0;n<e.length;n++){const s=e[n],r=bc({kind:Jm(s[0]|0),mat:t0(s[1]|0),color:s[2]|0,gx:s[3]|0,gy:s[4]|0,gz:s[5]|0,rot:s[6]|0,variant:s[7]|0,cement:s[8]|0,pattern:s[9]|0,ax:s[10]||0,ay:s[11]||0,az:s[12]||0,fuse:s[13]??-1,skipOcc:!1});r&&t.push(r)}return Ca(),t}const Ht=new qt(1,1,1),Ui=new Yn(1,10,8),je=new Ae(1,1,1,8),dp=new Map;function r0(i){let t=dp.get(i);return t||(t=new _n({color:i}),dp.set(i,t)),t}function Mt(i,t,e,n,s,r,o,a,l){const c=new oe(t,r0(e));return c.position.set(n,s,r),c.scale.set(o,a,l),c.castShadow=!1,i.add(c),c}const wh=[];let Me,tr,er,Ne,bh,mn,cn,kn,or,ws,yn,Hn,bs,Bn,Sh,rn,fp;function GM(i){for(let o=0;o<4;o++){const a=new He;Mt(a,Ht,3832789,0,.55,0,.36,.48,.22),Mt(a,Ui,16764057,0,.98,0,.18,.18,.18),Mt(a,Ht,15913546,0,1.16,0,.22,.1,.22),Mt(a,Ui,2236962,-.06,1,.12,.035,.035,.035),Mt(a,Ui,2236962,.06,1,.12,.035,.035,.035);const l=Mt(a,Ht,16764057,-.26,.62,0,.1,.32,.1),c=Mt(a,Ht,16764057,.26,.62,0,.1,.32,.1);Mt(a,Ht,2241365,-.1,.22,0,.1,.28,.1),Mt(a,Ht,2241365,.1,.22,0,.1,.28,.1),a.position.set(-2+o*1.3,0,6),i.add(a),wh.push({root:a,armL:l,armR:c,home:-6+o*1.2})}Me=new He,Mt(Me,Ht,3977546,0,1.5,0,1.5,1.05,.85),Mt(Me,Ht,4638810,.85,2.15,0,.45,.7,.4),Mt(Me,Ht,3977546,1.35,2.45,0,.7,.48,.55),Mt(Me,Ui,16777215,1.5,2.58,.2,.1,.1,.06),Mt(Me,Ui,2236962,1.54,2.58,.24,.05,.05,.04),Mt(Me,Ht,2236962,1.55,2.38,.22,.18,.04,.04),Mt(Me,Ht,3119676,-1.3,1.55,0,.9,.28,.28),Mt(Me,Ht,4638810,.55,1.85,.35,.15,.4,.15),tr=new He,Mt(tr,Ht,3116858,0,.45,0,.28,.9,.28),Mt(tr,Ht,15921906,.1,.05,0,.34,.12,.4),tr.position.set(.35,0,.28),Me.add(tr),er=new He,Mt(er,Ht,3116858,0,.45,0,.28,.9,.28),Mt(er,Ht,15921906,.1,.05,0,.34,.12,.4),er.position.set(-.15,0,-.28),Me.add(er),Me.visible=!1,i.add(Me),Ne=new He,Mt(Ne,Ht,14826299,0,0,0,2.2,.36,.36),Mt(Ne,Ht,16053492,.1,.05,0,.7,.08,2.4),Mt(Ne,Ht,14826299,-.95,.25,0,.55,.28,.08),Mt(Ne,Ht,10474751,.55,.08,0,.3,.16,.22),bh=Mt(Ne,Ht,15913546,1.15,0,0,.08,.7,.08),Ne.visible=!1,i.add(Ne),mn=new He,Mt(mn,Ht,15904798,0,.55,0,1.5,.55,.9),Mt(mn,Ht,16242026,.15,.95,0,.7,.4,.7),Mt(mn,Ht,10134445,.95,.45,0,.15,.45,1.15),Mt(mn,je,2236962,.45,.28,.48,.28,.22,.28),Mt(mn,je,2236962,-.4,.28,.48,.28,.22,.28),Mt(mn,je,2236962,.45,.28,-.48,.28,.22,.28),Mt(mn,je,2236962,-.4,.28,-.48,.28,.22,.28),mn.visible=!1,i.add(mn),cn=new He,Mt(cn,Ht,13777770,0,.7,0,1.6,.55,1.05),Mt(cn,Ht,16769354,-.55,1.05,0,.55,.4,.9),Mt(cn,Ht,16742938,.55,.85,0,.45,.18,.2),Mt(cn,je,2236962,.55,.32,.62,.42,.28,.42),Mt(cn,je,2236962,-.55,.32,.62,.42,.28,.42),Mt(cn,je,2236962,.55,.32,-.62,.42,.28,.42),Mt(cn,je,2236962,-.55,.32,-.62,.42,.28,.42),cn.traverse(o=>{const a=o;a.geometry===je&&(a.rotation.z=Math.PI/2)}),cn.visible=!1,i.add(cn),kn=new He,Mt(kn,Ht,15904798,0,3,0,.35,6,.35),Mt(kn,Ht,15904798,1.4,5.7,0,3.2,.18,.18),Mt(kn,Ht,6710886,2.6,5.2,0,.08,.8,.08),kn.visible=!1,i.add(kn),or=new oe(Ui,r0(2763306)),or.scale.setScalar(.65),or.visible=!1,i.add(or);const t=new Float32Array(6),e=new De;e.setAttribute("position",new we(t,3)),ws=new fd(e,new wc({color:2236962})),ws.frustumCulled=!1,ws.visible=!1,i.add(ws),yn=new He;const n=Mt(yn,je,3356740,.6,.55,0,.18,.18,1.1);n.rotation.z=Math.PI/2,Mt(yn,Ht,9067058,0,.35,0,.7,.28,.45),Mt(yn,je,2236962,0,.22,.28,.22,.22,.22),yn.visible=!1,i.add(yn),Hn=new He;const s=new oe(new zs(1.6,6,12,1,!0),new _n({color:14147048,transparent:!0,opacity:.45,side:Xn,depthWrite:!1}));s.position.y=3,Hn.add(s),Mt(Hn,Ui,16777215,.4,2,.2,.35,.35,.35),Mt(Hn,Ui,15265525,-.3,4,-.2,.28,.28,.28),Hn.visible=!1,i.add(Hn),bs=new oe(Ui,new xn({color:16747066})),bs.scale.setScalar(.7),bs.visible=!1,i.add(bs),Bn=new He,Mt(Bn,Ht,15904798,-.2,.55,0,1.5,.5,.8),Mt(Bn,Ht,16242026,-.85,.85,0,.5,.35,.7),Sh=Mt(Bn,je,12040378,.35,.95,0,.42,.9,.42),Sh.rotation.z=Math.PI/2,Mt(Bn,je,2236962,.4,.28,.4,.26,.2,.26),Mt(Bn,je,2236962,-.55,.28,.4,.26,.2,.26),Bn.visible=!1,i.add(Bn),rn=new He,Mt(rn,Ht,12865850,0,.7,0,2.2,1.3,1.6),Mt(rn,Ht,12597547,0,1.55,0,2.5,.45,1.9),Mt(rn,Ht,10474751,-.4,.9,.82,.4,.4,.05),Mt(rn,Ht,9063210,.45,.45,.82,.4,.7,.06),Mt(rn,Ht,14826299,3.2,.4,1.2,1.1,.45,.5),Mt(rn,Ht,16053492,2.7,.7,1.2,.4,.3,.45),Mt(rn,je,2236962,3.5,.2,1.45,.18,.12,.18),Mt(rn,Ht,2236962,-3.3,.35,1.4,.9,.28,.22),Mt(rn,je,1118481,-3.6,.22,1.4,.22,.16,.22),Mt(rn,je,1118481,-3,.22,1.4,.22,.16,.22);const r=new oe(new zs(.35,1.2,8,1,!0),new _n({color:14147048,transparent:!0,opacity:.5,side:Xn}));r.position.set(3.4,.7,-1.2),rn.add(r),i.add(rn),fp=new He,i.add(fp)}let yd=!1,ql=!1,o0=!1;function Md(i,t=-12){yd=i,Me.visible=i,i&&Me.position.set(t,0,0)}function a0(i,t=-24,e=6,n=2){ql=i,Ne.visible=i,i&&Ne.position.set(t,e,n)}function wd(i,t=-8){o0=i,Hn.visible=i,i&&Hn.position.set(t,0,1)}function bd(i,t=0,e=18,n=0){bs.visible=i,i&&bs.position.set(t,e,n)}function Eh(i){mn.visible=i}function Th(i){cn.visible=i}function l0(i,t=8,e=8){kn.visible=i,or.visible=i,ws.visible=i,i&&(kn.position.set(t,0,0),kn.scale.set(1,Math.max(.8,e/6),1))}function c0(i,t=-8){yn.visible=i,i&&yn.position.set(t,0,4)}function Nl(i,t=-16){Bn.visible=i,i&&Bn.position.set(t,0,5)}function u0(i,t,e,n,s,r){or.position.set(i,t,e);const o=ws.geometry.getAttribute("position").array;o[0]=n,o[1]=s,o[2]=r,o[3]=i,o[4]=t,o[5]=e,ws.geometry.getAttribute("position").needsUpdate=!0}function VM(i){const t=A.time,e=A.mode;for(let n=0;n<wh.length;n++){const s=wh[n],r=Math.sin(t*4+n)*.6;if(s.armL.rotation.z=.4+r,s.armR.rotation.z=-.4-r,e==="lobby")s.root.position.x=-6.2+n*.7,s.root.position.z=3.4,s.root.position.y=0;else if(e==="evacuate"||e==="smash"||e==="replay"){const o=-12-n*.7;s.root.position.x+=(o-s.root.position.x)*Math.min(1,i*2.2),s.root.position.z+=(7-s.root.position.z)*Math.min(1,i*2.2),s.root.position.y=Math.abs(Math.sin(t*8+n))*(e==="evacuate"?.15:.22)}else{const o=s.home;s.root.position.x+=(o-s.root.position.x)*Math.min(1,i*2),s.root.position.z+=(6.2-s.root.position.z)*Math.min(1,i*2),s.root.position.y=0}s.root.visible=A.workersOn}if(rn.visible=e==="lobby",e==="lobby"){Ne.visible||(Ne.visible=!0,ql=!1);const n=t*.45;Ne.position.set(Math.cos(n)*5.5+2,4.2+Math.sin(t*2)*.25,Math.sin(n)*4+1),Ne.rotation.y=-n+Math.PI/2,bh.rotation.x+=i*20,Me.visible||(Me.visible=!0),Me.position.set(5.6,0,2.4),Me.rotation.y=-.8,Me.scale.setScalar(1.15),rn.position.set(-5.2,0,2.2),rn.scale.setScalar(1.25),tr.rotation.x=Math.sin(t*2)*.15,er.rotation.x=Math.sin(t*2+1)*.15;return}yd&&Me.visible&&(tr.rotation.x=Math.sin(t*6)*.5,er.rotation.x=Math.sin(t*6+Math.PI)*.5),Ne.visible&&ql&&(bh.rotation.x+=i*24),o0&&Hn.visible&&(Hn.rotation.y+=i*2.4),Bn.visible&&(Sh.rotation.x+=i*3)}function Ah(){Me.visible=!1,Ne.visible=!1,yd=!1,ql=!1,Hn.visible=!1,bs.visible=!1,mn.visible=!1,cn.visible=!1,kn.visible=!1,or.visible=!1,ws.visible=!1,yn.visible=!1,Bn.visible=!1}let ko=null,fu=null,Ko=null,pp=0,mp=0;function Sc(){if(A.muted)return null;try{if(!ko){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;ko=new i}return ko.state==="suspended"&&ko.resume(),ko}catch{return null}}function WM(){Sc()}function qM(i){A.muted=i,i&&h0()}function XM(i){if(fu)return fu;const t=i.sampleRate*1,e=i.createBuffer(1,t,i.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;return fu=e,e}function ti(i,t,e,n,s){const r=Sc();if(!r)return;const o=r.createOscillator(),a=r.createGain();o.type=e,o.frequency.setValueAtTime(i,r.currentTime),s&&o.frequency.exponentialRampToValueAtTime(Math.max(40,s),r.currentTime+t),a.gain.setValueAtTime(n,r.currentTime),a.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),o.connect(a),a.connect(r.destination),o.start(),o.stop(r.currentTime+t+.02)}function ds(i,t,e){const n=Sc();if(!n)return;const s=n.createBufferSource();s.buffer=XM(n);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=e;const o=n.createGain();o.gain.setValueAtTime(t,n.currentTime),o.gain.exponentialRampToValueAtTime(.001,n.currentTime+i),s.connect(r),r.connect(o),o.connect(n.destination),s.start(),s.stop(n.currentTime+i+.02)}function me(i){if(A.muted)return;const t=A.time;if(i==="pop")ti(520,.08,"triangle",.08,320);else if(i==="bonk")ti(180,.09,"square",.06,90),ds(.08,.08,600);else if(i==="boom"){if(t-pp<.08)return;pp=t,ti(90,.4,"sine",.2,40),ds(.45,.22,240)}else if(i==="crack")ds(.12,.12,1800);else if(i==="glass")ti(1400,.12,"sine",.05,2200),ti(1800,.1,"triangle",.04,900);else if(i==="splash")ds(.3,.12,900);else if(i==="spark")ti(900,.05,"square",.04,1600),ti(1400,.04,"square",.03,700);else if(i==="cheer")ti(523,.12,"triangle",.07),ti(659,.14,"triangle",.07),ti(784,.2,"triangle",.08);else if(i==="splat")ds(.14,.1,500);else if(i==="chime")ti(880,.18,"sine",.06,1320);else if(i==="whoosh")ds(.35,.08,700);else if(i==="rumble")ds(.5,.1,120);else if(i==="crumble"){if(t-mp<.09)return;mp=t,ds(.1,.07,1400)}}function gp(){const i=Sc();if(!i||Ko)return;const t=i.createOscillator(),e=i.createGain();t.type="sawtooth",t.frequency.value=70,e.gain.value=.03,t.connect(e),e.connect(i.destination),t.start(),Ko={osc:t,gain:e}}function h0(){if(Ko){try{Ko.osc.stop()}catch{}Ko=null}}function YM(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=xp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);const m=xp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function xp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new we(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/e;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<e;m++){const x=u.getComponent(h,m);a.setComponent(h+d,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Y(i,t,e,n,s=0,r=0,o=0){return{t:i,p:t,s:e,c:n,rx:s,ry:r,rz:o}}const d0={flower:[Y("cyl",[0,.12,0],[.04,.04,.24],4037189),Y("sphere",[0,.28,0],[.12,.12,.12],16735631),Y("sphere",[0,.28,0],[.05,.05,.05],16769354)],flowerbox:[Y("box",[0,.12,0],[.9,.22,.28],12871994),Y("sphere",[-.22,.28,0],[.1,.1,.1],16735631),Y("sphere",[.05,.3,0],[.1,.1,.1],16765498),Y("sphere",[.28,.27,0],[.1,.1,.1],8019199)],bush:[Y("sphere",[0,.28,0],[.36,.28,.32],3120458),Y("sphere",[.18,.36,.05],[.22,.2,.2],4637018)],tree:[Y("cyl",[0,.35,0],[.1,.12,.7],9067058),Y("cone",[0,1.15,0],[.55,.9,.55],3051322),Y("cone",[0,1.55,0],[.38,.6,.38],3977546)],mailbox:[Y("cyl",[0,.28,0],[.05,.05,.55],6710886),Y("box",[0,.62,0],[.36,.22,.22],3832789),Y("box",[0,.74,.02],[.2,.08,.04],15921906)],fence:[Y("box",[-.7,.28,0],[.08,.5,.08],16250094),Y("box",[-.25,.28,0],[.08,.5,.08],16250094),Y("box",[.25,.28,0],[.08,.5,.08],16250094),Y("box",[.7,.28,0],[.08,.5,.08],16250094),Y("box",[0,.38,0],[1.6,.06,.06],16250094),Y("box",[0,.18,0],[1.6,.06,.06],16250094)],gnome:[Y("sphere",[0,.16,0],[.16,.16,.16],15910821),Y("cone",[0,.42,0],[.16,.32,.16],14830411),Y("box",[0,.08,0],[.2,.16,.14],3832789),Y("sphere",[.06,.18,.12],[.03,.03,.03],2236962)],flag:[Y("cyl",[0,.6,0],[.04,.04,1.2],14540253),Y("box",[.28,1,0],[.5,.28,.04],16734780)],doghouse:[Y("box",[0,.28,0],[.7,.46,.6],12878922),Y("cone",[0,.66,0],[.55,.28,.5],11033394),Y("box",[0,.22,.28],[.22,.28,.04],3811874),Y("sphere",[.42,.16,.15],[.12,.1,.16],1710618),Y("sphere",[.52,.2,.15],[.07,.07,.07],1710618),Y("sphere",[.56,.24,.18],[.025,.025,.025],16777215),Y("box",[.62,.18,.15],[.12,.04,.04],1710618)],stringlights:[Y("box",[0,.32,0],[1.7,.03,.03],2241348),Y("sphere",[-.6,.24,0],[.07,.07,.07],16769354),Y("sphere",[-.2,.22,0],[.07,.07,.07],16735631),Y("sphere",[.2,.22,0],[.07,.07,.07],8057087),Y("sphere",[.6,.24,0],[.07,.07,.07],9305962)],holiday:[Y("box",[0,.32,0],[1.7,.03,.03],2245683),Y("sphere",[-.55,.22,0],[.08,.08,.08],16726843),Y("sphere",[0,.2,0],[.08,.08,.08],4037631),Y("sphere",[.55,.22,0],[.08,.08,.08],16769354)],xtree:[Y("cyl",[0,.1,0],[.08,.08,.2],7029795),Y("cone",[0,.55,0],[.42,.7,.42],2067002),Y("sphere",[0,1,0],[.08,.08,.08],16769354),Y("sphere",[.12,.6,.15],[.06,.06,.06],16726843),Y("sphere",[-.12,.45,.12],[.06,.06,.06],4037631)],snowman:[Y("sphere",[0,.22,0],[.28,.28,.28],16251903),Y("sphere",[0,.55,0],[.2,.2,.2],16251903),Y("sphere",[0,.82,0],[.14,.14,.14],16251903),Y("cone",[0,.82,.12],[.04,.16,.04],16742938),Y("box",[0,.98,0],[.22,.06,.22],2241365),Y("sphere",[.05,.84,.1],[.025,.025,.025],2236962)],pumpkin:[Y("sphere",[0,.22,0],[.26,.2,.26],16742938),Y("cyl",[0,.4,0],[.04,.04,.12],4037189)],hoop:[Y("cyl",[-.35,.7,0],[.04,.04,1.4],14540253),Y("box",[.15,1.35,0],[.7,.06,.5],14830394),Y("box",[.15,.7,0],[.04,.7,.04],14540253)],swing:[Y("box",[-.7,.55,0],[.08,1.1,.08],12878922),Y("box",[.7,.55,0],[.08,1.1,.08],12878922),Y("box",[0,1.1,0],[1.5,.08,.08],12878922),Y("box",[0,.45,0],[.42,.06,.22],3832789)],trampoline:[Y("cyl",[0,.28,0],[.85,.85,.08],2236962),Y("cyl",[0,.34,0],[.7,.7,.06],4037631),Y("cyl",[.6,.14,.6],[.05,.05,.28],8947848)],pool:[Y("cyl",[0,.12,0],[1.25,1.25,.18],15258280),Y("cyl",[0,.18,0],[1.05,1.05,.12],4114175),Y("sphere",[.3,.28,.2],[.1,.1,.1],16735631)],chimney:[Y("box",[0,.45,0],[.36,.8,.36],11883066),Y("box",[0,.88,0],[.42,.08,.42],6710886),Y("box",[0,.7,.02],[.12,.08,.04],3355443)],awning:[Y("box",[0,.15,.15],[1.4,.06,.5],14830411),Y("box",[-.6,.05,.35],[.04,.2,.04],14540253),Y("box",[.6,.05,.35],[.04,.2,.04],14540253)],shutter:[Y("box",[0,.35,0],[.16,.55,.05],3832789),Y("box",[0,.35,.02],[.1,.06,.02],16052714)],curtain:[Y("box",[-.18,.4,0],[.22,.7,.04],16743074),Y("box",[.18,.4,0],[.22,.7,.04],8048895),Y("box",[0,.78,0],[.7,.06,.06],16052714)],dish:[Y("cyl",[0,.12,0],[.04,.04,.22],12303291),Y("cyl",[0,.28,0],[.22,.22,.06],15265525)],couch:[Y("box",[0,.22,0],[1.3,.28,.55],7113983),Y("box",[0,.42,-.22],[1.3,.28,.12],5664992),Y("box",[-.62,.32,0],[.12,.22,.55],5664992),Y("box",[.62,.32,0],[.12,.22,.55],5664992)],tv:[Y("box",[0,.48,0],[.7,.42,.08],2238515),Y("box",[0,.48,.045],[.58,.32,.02],8377599),Y("box",[0,.18,0],[.12,.22,.08],2238515)],bed:[Y("box",[0,.2,0],[1.4,.22,.8],16052714),Y("box",[0,.34,-.28],[1.2,.1,.22],16748467),Y("box",[0,.42,-.38],[1.4,.28,.08],12878922)],table:[Y("box",[0,.38,0],[.9,.08,.6],12878922),Y("cyl",[-.3,.18,-.18],[.04,.04,.36],9067058),Y("cyl",[.3,.18,-.18],[.04,.04,.36],9067058),Y("cyl",[-.3,.18,.18],[.04,.04,.36],9067058),Y("cyl",[.3,.18,.18],[.04,.04,.36],9067058)],chair:[Y("box",[0,.22,0],[.36,.06,.36],13666890),Y("box",[0,.42,-.15],[.36,.36,.06],13666890),Y("cyl",[0,.12,0],[.04,.04,.22],9067058)],lamp:[Y("cyl",[0,.28,0],[.04,.04,.5],14540253),Y("cone",[0,.62,0],[.16,.18,.16],16770976),Y("cyl",[0,.04,0],[.12,.12,.06],8947848)],fridge:[Y("box",[0,.45,0],[.48,.8,.4],16054267),Y("box",[.2,.55,.21],[.04,.18,.03],11581636)],fireplace:[Y("box",[0,.4,0],[.9,.7,.4],10697522),Y("box",[0,.28,.08],[.4,.28,.12],2234388),Y("box",[0,.22,.12],[.22,.12,.06],16742938)],rug:[Y("box",[0,.02,0],[1.5,.04,1.05],13915006),Y("box",[0,.045,0],[.7,.02,.45],15913546)],toyplane:[Y("box",[0,.12,0],[.46,.08,.1],14830394),Y("box",[0,.12,0],[.16,.03,.4],15921906),Y("box",[-.2,.16,0],[.1,.08,.03],3832789)],toyrocket:[Y("cyl",[0,.16,0],[.07,.07,.28],16053492),Y("cone",[0,.36,0],[.08,.12,.08],14830394),Y("box",[0,.08,0],[.16,.04,.06],3832789)],bunk:[Y("box",[0,.18,0],[1.3,.12,.7],15921906),Y("box",[0,.7,0],[1.3,.12,.7],14085375),Y("box",[-.58,.45,0],[.08,.9,.08],12878922),Y("box",[.58,.45,0],[.08,.9,.08],12878922),Y("box",[.58,.4,.2],[.06,.4,.28],9067058)],shelf:[Y("box",[0,.55,0],[.9,.06,.28],12878922),Y("box",[0,.3,0],[.9,.06,.28],12878922),Y("box",[-.42,.32,0],[.06,.6,.06],9067058),Y("box",[.42,.32,0],[.06,.6,.06],9067058),Y("box",[-.15,.66,0],[.22,.06,.16],14830394),Y("cyl",[.18,.7,0],[.05,.05,.16],16053492)]};function jM(i){let t;i.t==="box"?t=new qt(i.s[0],i.s[1],i.s[2]):i.t==="sphere"?t=new Yn(i.s[0],8,6):i.t==="cyl"?t=new Ae(i.s[0],i.s[1],i.s[2],8):t=new zs(i.s[0],i.s[1],8),t.rotateX(i.rx||0),t.rotateY(i.ry||0),t.rotateZ(i.rz||0),t.translate(i.p[0],i.p[1],i.p[2]);const e=new Wt(i.c),n=t.getAttribute("position").count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return t.setAttribute("color",new we(s,3)),t}const pu=new Map;function $M(i){const t=pu.get(i);if(t)return t;const e=d0[i];if(!e){const r=new qt(.4,.4,.4);return pu.set(i,r),r}const n=e.map(jM),s=YM(n,!1)||n[0];for(const r of n)r!==s&&r.dispose();return pu.set(i,s),s}function ZM(){return Object.keys(d0)}const Ec=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Le=new pM,on=new En(48,1,.12,240);let Ze,Ss,Ch=Ec?1.25:1.5,Rh=0,vp=0,_p=0,yp=0;const vs=new H,Wi=new So,ma=new H(1,1,1),ci=new ce,KM=new H(0,1,0),ho=new Wt,mu=new H,Rn=new Map,ga=[],Xl=new Map;let Jo,Yi,Qo,ur,Yl,jl,ta,Vr,Ph,nn=new He;const ea=[];let na;const Es=[];let Wr;const xa=[],f0=[];let Mp=0,On;const p0=new _n({color:10354608,transparent:!0,opacity:.45,depthWrite:!1}),JM=new _n({color:16743034,transparent:!0,opacity:.45,depthWrite:!1}),$o=new ms(new H(0,1,0),1e5);let m0=!1,va=.75,fo=1.02,oi=24,po=0,_a=2,mo=0,gs=0;const gu=new bM,wp=new Xt,ul=[],Ys={x0:0,y0:0,z0:0,x1:0,y1:0,z1:0};function Nn(i,t=128){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");if(!n)return new op(e);i(n,t);const s=new op(e);return s.colorSpace=gn,s.anisotropy=Ec?1:4,s.needsUpdate=!0,s}function QM(i,t,e){if(e==="wood"?i.fillStyle="#e7c79a":e==="concrete"||e==="concreteCrack"?i.fillStyle="#c5c6c8":e==="steel"?i.fillStyle="#d5dde4":e==="tile"?i.fillStyle="#ead7b4":i.fillStyle="#f3f3f3",i.fillRect(0,0,t,t),e==="steel"){const n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#f7f9fb"),n.addColorStop(.5,"#c5ced6"),n.addColorStop(1,"#8e99a4"),i.fillStyle=n,i.fillRect(0,0,t,t)}for(let n=0;n<70;n++)i.fillStyle=`rgba(0,0,0,${.03+n%4*.012})`,i.fillRect(n*47%t,n*19%t,2,2);if(e==="stripe"){i.fillStyle="rgba(0,0,0,0.16)";for(let n=0;n<t;n+=18)i.fillRect(n,0,7,t)}else if(e==="dots"){i.fillStyle="rgba(0,0,0,0.2)";for(let n=10;n<t;n+=22)for(let s=10;s<t;s+=22)i.beginPath(),i.arc(s,n,3.2,0,6.3),i.fill()}else if(e==="stars"){i.fillStyle="rgba(255, 190, 40, 0.9)";for(let n=0;n<6;n++){const s=16+n%3*40,r=20+Math.floor(n/3)*50;i.fillRect(s,r-8,4,20),i.fillRect(s-8,r,20,4)}}else if(e==="wood"){i.strokeStyle="rgba(110,70,30,0.45)",i.lineWidth=2;for(let n=8;n<t;n+=16)i.beginPath(),i.moveTo(0,n),i.bezierCurveTo(t*.3,n+5,t*.6,n-4,t,n+1),i.stroke()}else e==="tile"&&(i.strokeStyle="#b08968",i.lineWidth=4,i.strokeRect(3,3,t-6,t-6),i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,t),i.moveTo(0,t/2),i.lineTo(t,t/2),i.stroke());if(e==="concrete"||e==="concreteCrack")for(let n=0;n<90;n++)i.fillStyle=n%2?"rgba(255,255,255,0.28)":"rgba(0,0,0,0.12)",i.fillRect(n*53%t,n*29%t,3,2);if(e!=="steel"){i.fillStyle=e.startsWith("concrete")?"#8d8f92":"#c9c3b8";const n=e==="wood"?6:9;i.fillRect(0,0,t,n),i.fillRect(0,t-n,t,n),i.fillRect(0,0,n,t),i.fillRect(t-n,0,n,t)}(e==="crack"||e==="concreteCrack")&&(i.strokeStyle="rgba(20,20,22,0.9)",i.lineWidth=3,i.beginPath(),i.moveTo(t*.18,t*.12),i.lineTo(t*.46,t*.42),i.lineTo(t*.28,t*.78),i.moveTo(t*.46,t*.42),i.lineTo(t*.82,t*.58),i.stroke())}function hl(i,t,e,n){if(i.fillStyle=e?"#ffe7a0":"#d7ecf8",i.fillRect(0,0,t,t),n){i.fillStyle="#f4efe6",i.fillRect(0,0,t,t),i.fillStyle=e?"#ffe7a0":"#9fd4f2",i.beginPath(),i.arc(t/2,t/2,t*.32,0,6.3),i.fill(),i.strokeStyle="#f7f3ea",i.lineWidth=10,i.stroke();return}i.fillStyle="#f7f3ea";const s=t*.12;i.fillRect(0,0,t,s),i.fillRect(0,t-s,t,s),i.fillRect(0,0,s,t),i.fillRect(t-s,0,s,t),i.fillRect(t/2-s*.35,s,s*.7,t-s*2),i.fillRect(s,t/2-s*.35,t-s*2,s*.7)}function tw(i,t){i.fillStyle="#8a4b2a",i.fillRect(0,0,t,t),i.fillStyle="#a86a3c",i.fillRect(t*.18,t*.08,t*.64,t*.55),i.fillStyle="#d7ecf8",i.fillRect(t*.38,t*.16,t*.24,t*.18),i.fillStyle="#f2d24a",i.beginPath(),i.arc(t*.68,t*.62,t*.04,0,6.3),i.fill()}function ew(i,t,e){const n=["#8fd18a","#1b2450","#e23b3b","#f2c14a"];if(i.fillStyle=n[e]||"#ddd",i.fillRect(0,0,t,t),i.fillStyle="#fff8e8",i.fillRect(6,6,t-12,t-12),i.fillStyle="#222",e===0)i.fillStyle="#2f9d4a",i.beginPath(),i.ellipse(t/2,t*.58,t*.22,t*.16,0,0,6.3),i.fill(),i.beginPath(),i.ellipse(t*.62,t*.4,t*.1,t*.08,0,0,6.3),i.fill(),i.fillRect(t*.3,t*.7,t*.06,t*.16),i.fillRect(t*.48,t*.7,t*.06,t*.16);else if(e===1){i.fillStyle="#1b2450",i.fillRect(8,8,t-16,t-16),i.fillStyle="#fff";for(let s=0;s<12;s++)i.fillRect(s*37%(t-20)+10,s*19%(t-20)+10,2,2);i.fillStyle="#d7ecff",i.beginPath(),i.arc(t*.4,t*.5,t*.12,0,6.3),i.fill()}else e===2?(i.fillStyle="#e23b3b",i.fillRect(t*.15,t*.4,t*.6,t*.22),i.fillStyle="#222",i.beginPath(),i.arc(t*.3,t*.66,t*.08,0,6.3),i.fill(),i.beginPath(),i.arc(t*.62,t*.66,t*.08,0,6.3),i.fill(),i.fillStyle="#7fd4ff",i.fillRect(t*.48,t*.44,t*.16,t*.1)):(i.fillStyle="#222",i.beginPath(),i.arc(t*.32,t*.58,t*.12,0,6.3),i.fill(),i.beginPath(),i.arc(t*.62,t*.58,t*.12,0,6.3),i.fill(),i.fillStyle="#c0392b",i.fillRect(t*.28,t*.36,t*.4,t*.12))}function Ee(i,t){const e=new _n({color:16777215,map:i||void 0,transparent:!!t?.transparent,opacity:t?.opacity??1,depthWrite:!t?.transparent});return t?.clip&&(e.clippingPlanes=[$o]),e}function te(i,t,e,n,s){const r=new xM(t,e,n);r.count=0,r.frustumCulled=!1,r.boundingSphere=new Os(new H(0,8,0),90),r.userData.bucket=i,r.instanceMatrix.setUsage(Qg),Le.add(r);const o={name:i,mesh:r,count:0,pieces:new Array(n).fill(null),dirty:!1,colorDirty:!1,pick:s};return Rn.set(i,o),ga.push(o),Xl.set(i,t),o}function nw(){const t=vt/2,e=.5,n=new Float32Array([-1,-t,-e,1,-t,-e,1,-t,e,-1,-t,-e,1,-t,e,-1,-t,e,-1,-t,-e,1,-t,-e,1,t,e,-1,-t,-e,1,t,e,-1,t,e,-1,-t,-e,-1,t,e,-1,-t,e,1,-t,-e,1,-t,e,1,t,e,-1,-t,e,-1,t,e,1,t,e,-1,-t,e,1,t,e,1,-t,e]),s=new De;return s.setAttribute("position",new we(n,3)),s.computeVertexNormals(),s}function iw(){const t=vt*.65,e=1,n=new Float32Array([-1,-t,-e,1,-t,-e,1,t,0,-1,-t,-e,1,t,0,-1,t,0,1,-t,e,-1,-t,e,-1,t,0,1,-t,e,-1,t,0,1,t,0,-1,-t,-e,-1,t,0,-1,-t,e,1,-t,e,1,t,0,1,-t,-e,-1,-t,-e,-1,-t,e,1,-t,e,-1,-t,-e,1,-t,e,1,-t,-e]),s=new De;return s.setAttribute("position",new we(n,3)),s.computeVertexNormals(),s}function Sd(i,t){const e=new Ae(i,i,t,8);return e.rotateZ(Math.PI/2),e}function sw(){const i=Sd(.11,.55);i.translate(.22,0,0);const t=new Ae(.11,.11,.55,8);return t.rotateX(Math.PI/2),t.translate(0,0,.22),_i([i,t])}function rw(){const i=Sd(.11,1),t=new Ae(.11,.11,.5,8);return t.rotateX(Math.PI/2),t.translate(0,0,.2),_i([i,t])}function _i(i){let t=0;for(const o of i)t+=o.getAttribute("position").count;const e=new Float32Array(t*3),n=new Float32Array(t*3);let s=0;for(const o of i){const a=o.getAttribute("position"),l=o.getAttribute("normal");for(let c=0;c<a.count;c++)e[(s+c)*3]=a.getX(c),e[(s+c)*3+1]=a.getY(c),e[(s+c)*3+2]=a.getZ(c),l&&(n[(s+c)*3]=l.getX(c),n[(s+c)*3+1]=l.getY(c),n[(s+c)*3+2]=l.getZ(c));s+=a.count,o.dispose()}const r=new De;return r.setAttribute("position",new we(e,3)),r.setAttribute("normal",new we(n,3)),r}function xu(i){if(i==="waterTower"){const n=new Ae(.7,.7,1.1,10);n.translate(0,.9,0);const s=new Ae(.06,.06,1.4,6),r=[n];for(const[a,l]of[[-.4,-.4],[.4,-.4],[.4,.4],[-.4,.4]]){const c=s.clone();c.translate(a,-.2,l),r.push(c)}const o=new zs(.75,.4,10);return o.translate(0,1.6,0),r.push(o),_i(r)}if(i==="well"){const n=new Ae(.55,.6,.4,10),s=new Ae(.4,.4,.08,10);return s.translate(0,.12,0),_i([n,s])}if(i==="hydrant"){const n=new Ae(.14,.16,.45,8);n.translate(0,.15,0);const s=new Yn(.14,8,6);s.translate(0,.42,0);const r=new qt(.28,.08,.08);return r.translate(0,.28,0),_i([n,s,r])}if(i==="pond")return new Ae(1.3,1.35,.1,14);if(i==="pole"){const n=new Ae(.07,.09,vt*4,6),s=new qt(.7,.06,.06);return s.translate(.2,vt*1.7,0),_i([n,s])}if(i==="generator")return new qt(1.3,.6,.7);if(i==="solar"){const n=new qt(1.5,.06,.9);n.rotateX(-.5),n.translate(0,.45,0);const s=new Ae(.05,.05,.5,6);return _i([n,s])}if(i==="turbine"){const n=new Ae(.08,.12,vt*5,6),s=new Yn(.16,8,6);return s.translate(0,vt*2.3,0),_i([n,s])}if(i==="dynamite"){const n=new Ae(.08,.08,.42,6);n.translate(-.1,0,0);const s=new Ae(.08,.08,.42,6),r=new Ae(.08,.08,.42,6);return r.translate(.1,0,0),_i([n,s,r])}const t=new Yn(.28,10,8),e=new Ae(.03,.03,.2,5);return e.translate(0,.32,0),_i([t,e])}function Ed(i){if(i.kind==="wire")return"wire";if(i.kind==="window"){const t=i.powered&&A.night>.55;return i.variant===1?t?"portLit":"port":t?"winLit":"win"}return i.kind==="door"?"door":i.kind==="half"?i.cracked?"halfCrack":"half":i.kind==="brick"?i.mat==="glass"?"glassBrick":i.mat==="wood"?"wood":i.mat==="steel"?"steel":i.mat==="concrete"?i.cracked?"concCrack":"concrete":i.cracked?"brickCrack":i.pattern===1?"brickStripe":i.pattern===2?"brickDots":i.pattern===3?"brickStars":"brick":i.kind==="beam"?"beam":i.kind==="column"?"column":i.kind==="slab"?"slab":i.kind==="ramp"?"ramp":i.kind==="roof"?"roof":Cn(i.kind)?i.kind:i.kind==="bomb"?i.variant===3?"dynamite":"bomb":i.kind==="poster"?"poster"+(i.variant&3):fr(i.kind)?"decor:"+i.kind:"prop:"+i.kind}function g0(i){return i.kind!=="bomb"?1:i.variant===2?1.5:i.variant===1||i.variant===4?1.15:i.variant===5?.8:.9}function ya(i,t){const e=hi(i.kind,i.rot);vs.set(i.gx+e.ox,i.gy*vt+e.oy,i.gz+e.oz),Wi.setFromAxisAngle(KM,(i.rot&3)*Math.PI*.5+t);const n=g0(i);ma.set(n,n,n),ci.compose(vs,Wi,ma),i.wx=vs.x,i.wy=vs.y,i.wz=vs.z,i.wqx=Wi.x,i.wqy=Wi.y,i.wqz=Wi.z,i.wqw=Wi.w}function ow(i){return i.kind==="window"||i.kind==="door"||i.kind==="poster"||i.kind==="bomb"||fr(i.kind)||ui(i.kind)||$e(i.kind)||i.kind==="pole"?UM.has(i.kind)&&i.powered?16774084:16777215:i.color}function x0(i,t){i.mesh.setMatrixAt(t,ci);const e=i.pieces[t];ho.setHex(e?ow(e):16777215),i.mesh.setColorAt(t,ho),i.dirty=!0,i.colorDirty=!0}function v0(i,t,e){if(ci.fromArray(i.mesh.instanceMatrix.array,t*16),i.mesh.setMatrixAt(e,ci),i.mesh.instanceColor){const n=i.mesh.instanceColor.array;ho.setRGB(n[t*3],n[t*3+1],n[t*3+2]),i.mesh.setColorAt(e,ho)}i.dirty=!0,i.colorDirty=!0}function bp(i,t){const e=Rn.get(i);if(!e||e.count>=e.pieces.length)return-1;const n=e.count++;return e.mesh.count=e.count,e.pieces[n]=t,n}function $l(i,t){const e=Rn.get(i);if(!e||t<0||t>=e.count)return;const n=e.count-1;if(t!==n){v0(e,n,t);const s=e.pieces[n];e.pieces[t]=s,s&&(i==="wet"?s.wetSlot=t:s.mortarSlot=t)}e.pieces[n]=null,e.count=n,e.mesh.count=n,e.dirty=!0}function Zl(i,t,e){const n=Rn.get(i);!n||t<0||(mu.set(e,e,e),ci.scale(mu),n.mesh.setMatrixAt(t,ci),n.dirty=!0,ci.scale(mu.set(1/e,1/e,1/e)))}function _0(i){const t=i.cement===1&&(i.kind==="brick"||i.kind==="half"||i.kind==="slab"||i.kind==="roof"),e=i.cement===2&&(i.kind==="brick"||i.kind==="half"||i.kind==="slab");t&&i.wetSlot<0&&(i.wetSlot=bp("wet",i)),!t&&i.wetSlot>=0&&($l("wet",i.wetSlot),i.wetSlot=-1),e&&i.mortarSlot<0&&(i.mortarSlot=bp("mortar",i)),!e&&i.mortarSlot>=0&&($l("mortar",i.mortarSlot),i.mortarSlot=-1),i.wetSlot>=0&&Zl("wet",i.wetSlot,1.035),i.mortarSlot>=0&&Zl("mortar",i.mortarSlot,1.06)}function aw(i){return Ys.x0=i.gx+.5,Ys.y0=i.gy*vt+.5,Ys.z0=i.gz+.5,Ys.x1=i.ax+.5,Ys.y1=i.ay*vt+.5,Ys.z1=i.az+.5,Ys}function Td(i){if(i.slot<0)return;const t=xa[i.slot];if(!t)return;const e=aw(i),n=t.geometry.getAttribute("position").array,s=t.geometry.getAttribute("color"),r=s.array,o=i.powered?1:.28,a=i.powered?.86:.3,l=i.powered?.25:.32;for(let u=0;u<8;u++){const d=u/7;n[u*3]=e.x0+(e.x1-e.x0)*d,n[u*3+1]=e.y0+(e.y1-e.y0)*d-Math.sin(d*Math.PI)*.55,n[u*3+2]=e.z0+(e.z1-e.z0)*d,r[u*3]=o,r[u*3+1]=a,r[u*3+2]=l}t.geometry.getAttribute("position").needsUpdate=!0,s.needsUpdate=!0,t.visible=!0;const c=(e.y0+e.y1)*.5-.3;i.wx=(e.x0+e.x1)*.5,i.wy=c,i.wz=(e.z0+e.z1)*.5}function Ra(i){const t=Ed(i);if(t==="wire"){const s=f0.pop(),r=s!==void 0?s:Mp<xa.length?Mp++:-1;i.slot=r,i.bucket="wire",r>=0&&Td(i);return}const e=Rn.get(t);if(!e||e.count>=e.pieces.length){i.slot=-1,i.bucket="";return}const n=e.count++;e.mesh.count=e.count,i.slot=n,i.bucket=t,e.pieces[n]=i,ya(i,0),x0(e,n),_0(i)}function di(i){if(i.wetSlot>=0&&($l("wet",i.wetSlot),i.wetSlot=-1),i.mortarSlot>=0&&($l("mortar",i.mortarSlot),i.mortarSlot=-1),i.bucket==="wire"){i.slot>=0&&xa[i.slot]&&(xa[i.slot].visible=!1,f0.push(i.slot)),i.slot=-1,i.bucket="";return}if(i.slot<0||!i.bucket)return;const t=Rn.get(i.bucket);if(!t){i.slot=-1,i.bucket="";return}const e=i.slot,n=t.count-1;if(e!==n&&n>=0){v0(t,n,e);const s=t.pieces[n];t.pieces[e]=s,s&&(s.slot=e)}n>=0&&(t.pieces[n]=null),t.count=Math.max(0,n),t.mesh.count=t.count,t.dirty=!0,i.slot=-1,i.bucket=""}function es(i){if(Ed(i)!==i.bucket||i.slot<0){di(i),Ra(i);return}if(i.bucket==="wire"){Td(i);return}ya(i,0);const e=Rn.get(i.bucket);e&&(x0(e,i.slot),_0(i))}function Sp(i){if(i.bucket==="wire"){Td(i);return}const t=Rn.get(i.bucket);!t||i.slot<0||(ho.setHex(i.color),t.mesh.setColorAt(i.slot,ho),t.colorDirty=!0)}function Ad(i,t,e,n,s,r,o,a){if(i.slot<0||!i.bucket||i.bucket==="wire")return;const l=Rn.get(i.bucket);if(!l)return;vs.set(t,e,n),Wi.set(s,r,o,a);const c=g0(i);ma.set(c,c,c),ci.compose(vs,Wi,ma),l.mesh.setMatrixAt(i.slot,ci),l.dirty=!0,i.wx=t,i.wy=e,i.wz=n,i.wqx=s,i.wqy=r,i.wqz=o,i.wqw=a,i.wetSlot>=0&&Zl("wet",i.wetSlot,1.035),i.mortarSlot>=0&&Zl("mortar",i.mortarSlot,1.06)}function lw(){for(let i=0;i<ga.length;i++){const t=ga[i];t.dirty&&(t.mesh.instanceMatrix.needsUpdate=!0,t.dirty=!1),t.colorDirty&&t.mesh.instanceColor&&(t.mesh.instanceColor.needsUpdate=!0,t.colorDirty=!1)}}function cw(i,t,e,n,s,r,o){const a={kind:i,rot:t,gx:e,gy:n,gz:s,variant:0,mat:"brick",pattern:0,powered:!1,cracked:!1},l=Ed(a),c=Xl.get(l)||Xl.get("brick");if(!c){On.visible=!1;return}On.geometry=c,On.material=r?p0:JM,ya(a,0),On.position.copy(vs),On.quaternion.copy(Wi),On.scale.copy(ma),On.visible=!0}function ia(){On.visible=!1}function uw(i){if(A.mode==="smash"||A.mode==="replay"||A.quality===0)return;const t=Rn.get("decor:swing");if(t&&t.count){for(let n=0;n<t.count;n++){const s=t.pieces[n];s&&(ya(s,Math.sin(i*2.2+n)*.12),t.mesh.setMatrixAt(n,ci))}t.dirty=!0}const e=Rn.get("decor:flag");if(e&&e.count){for(let n=0;n<e.count;n++){const s=e.pieces[n];s&&(ya(s,Math.sin(i*3+n)*.08),e.mesh.setMatrixAt(n,ci))}e.dirty=!0}}function hw(i){Wr.offset.x=(Wr.offset.x+i*.35)%1}function Pa(i,t){const e=Ss.clientWidth||1,n=Ss.clientHeight||1;wp.set(i/e*2-1,-(t/n)*2+1),gu.setFromCamera(wp,on),ul.length=0;for(let o=0;o<ga.length;o++){const a=ga[o];a.pick&&a.count>0&&ul.push(a.mesh)}ul.push(Vr);const s=gu.intersectObjects(ul,!1);if(s.length){const o=s[0];if(o.object===Vr||o.instanceId===void 0)return{piece:null,x:o.point.x,y:o.point.y,z:o.point.z,nx:0,ny:1,nz:0};const a=o.object.userData.bucket,l=Rn.get(a),c=l&&o.instanceId!==void 0?l.pieces[o.instanceId]:null,u=o.face?.normal;return{piece:c||null,x:o.point.x,y:o.point.y,z:o.point.z,nx:u?u.x:0,ny:u?u.y:1,nz:u?u.z:0}}const r=gu.ray;if(Math.abs(r.direction.y)>1e-4){const o=(0-r.origin.y)/r.direction.y;if(o>0)return{piece:null,x:r.origin.x+r.direction.x*o,y:0,z:r.origin.z+r.direction.z*o,nx:0,ny:1,nz:0}}return null}function y0(){const i=Math.sin(fo);on.position.set(po+oi*i*Math.sin(va),_a+oi*Math.cos(fo),mo+oi*i*Math.cos(va)),on.lookAt(po,_a,mo),gs>0&&(gs*=.9,on.position.x+=Math.sin(A.time*47)*gs*.28,on.position.y+=Math.cos(A.time*38)*gs*.18,gs<.002&&(gs=0))}function Lh(i,t){va+=i,fo=Math.max(.28,Math.min(1.28,fo+t))}function Ep(i){oi=Math.max(7,Math.min(78,oi*i))}function dw(i){gs=Math.min(1.4,gs+i)}function fw(){po=.5,_a=1.6,mo=1.2,oi=15,fo=1.08,va=.55}function go(){const i={x:0,y:2,z:0};let t=0,e=0,n=0;const s=A.pieces;for(let r=0;r<s.length;r++)s[r].alive&&(e+=s[r].wx||s[r].gx,n+=s[r].wz||s[r].gz,t++);i.x=t?e/t:0,i.z=t?n/t:0,i.y=Math.max(1.5,A.height*.38),po=i.x,_a=i.y,mo=i.z,oi=Math.max(16,A.height*1.55+10),fo=1,va=.7}function pw(i){const t=i*1.35+12;oi<t&&(oi=Math.min(76,oi+(t-oi)*.08)),_a=Math.max(1.6,i*.35)}function M0(i){m0=i}function mw(){if(!m0){$o.normal.set(0,1,0),$o.constant=1e5;return}const i=on.position.x-po,t=on.position.z-mo,e=Math.hypot(i,t)||1,n=i/e,s=t/e;$o.normal.set(-n,0,-s),$o.constant=n*po+s*mo+.35}const dl=[{t:0,night:1,top:[.03,.05,.12],bot:[.1,.14,.28],sun:[.25,.32,.5],sunI:.08,skyC:[.12,.16,.3],gnd:[.08,.09,.12],amb:.35,fog:[.07,.09,.16]},{t:.23,night:.2,top:[.42,.58,.82],bot:[1,.62,.42],sun:[1,.55,.28],sunI:.95,skyC:[1,.72,.55],gnd:[.75,.55,.42],amb:.7,fog:[.95,.7,.55]},{t:.5,night:0,top:[.22,.62,1],bot:[.78,.92,1],sun:[1,.97,.9],sunI:1.25,skyC:[.9,.95,1],gnd:[.78,.7,.55],amb:.85,fog:[.74,.88,1]},{t:.75,night:.25,top:[.28,.32,.62],bot:[1,.45,.55],sun:[1,.4,.5],sunI:.9,skyC:[1,.62,.7],gnd:[.62,.4,.45],amb:.62,fog:[.9,.5,.58]},{t:1,night:1,top:[.03,.05,.12],bot:[.1,.14,.28],sun:[.25,.32,.5],sunI:.08,skyC:[.12,.16,.3],gnd:[.08,.09,.12],amb:.35,fog:[.07,.09,.16]}];function gw(i){let t=0;for(;t<dl.length-2&&dl[t+1].t<i;)t++;const e=dl[t],n=dl[t+1],s=(i-e.t)/Math.max(1e-4,n.t-e.t),r=s*s*(3-2*s),o=(l,c)=>l+(c-l)*r;return{k:r,mix:o,mix3:(l,c,u)=>{u[0]=o(l[0],c[0]),u[1]=o(l[1],c[1]),u[2]=o(l[2],c[2])},a:e,b:n}}const fl=[0,0,0],js=[0,0,0],sn=[0,0,0];function La(i=!1){if(yp++,!i&&yp&3)return;let t=A.timeOfDay;A.skyMode==="day"?t=.48:A.skyMode==="sunset"?t=.75:A.skyMode==="night"&&(t=.02);const e=A.map==="moon",n=gw(e?.02:t);n.mix3(n.a.top,n.b.top,fl),n.mix3(n.a.bot,n.b.bot,js);const s=jl.geometry.getAttribute("position");for(let l=0;l<s.count;l++){const u=s.getY(l)/160*.5+.5;ta[l*3]=js[0]+(fl[0]-js[0])*u,ta[l*3+1]=js[1]+(fl[1]-js[1])*u,ta[l*3+2]=js[2]+(fl[2]-js[2])*u}jl.geometry.getAttribute("color").needsUpdate=!0;const r=e?Math.max(.75,n.mix(n.a.night,n.b.night)):n.mix(n.a.night,n.b.night);A.night=r,n.mix3(n.a.sun,n.b.sun,sn),Yi.color.setRGB(sn[0],sn[1],sn[2]),Yi.intensity=e?.55:n.mix(n.a.sunI,n.b.sunI),n.mix3(n.a.skyC,n.b.skyC,sn),Jo.color.setRGB(sn[0],sn[1],sn[2]),n.mix3(n.a.gnd,n.b.gnd,sn),Jo.groundColor.setRGB(sn[0],sn[1],sn[2]),Jo.intensity=e?.28:n.mix(n.a.amb,n.b.amb),n.mix3(n.a.fog,n.b.fog,sn),Le.fog&&Le.fog.color.setRGB(e?.02:sn[0],e?.02:sn[1],e?.05:sn[2]);const o=(t-.25)*Math.PI*2,a=Math.sin(o);Yi.position.set(Math.cos(o)*40,Math.max(-4,a*36),Math.sin(o)*24),Qo.position.copy(Yi.position).setLength(90),Qo.visible=!e&&a>-.05,Qo.material.color.copy(Yi.color),ur.position.set(-Math.cos(o)*80,28+Math.max(0,-a)*20,-Math.sin(o)*40),ur.visible=e||r>.35,Yl.material.opacity=e?1:Math.max(0,r-.15),Yl.visible=e||r>.2,xw(r)}function xw(i){const t=i>.45?1:i>.3?(i-.3)/.15:0;for(let e=0;e<ea.length;e++)ea[e].material.color.setRGB(t,t*.9,t*.45),ea[e].visible=t>.05;for(let e=0;e<Es.length;e++){const n=(A.time*2+e|0)%2===0;Es[e].visible=Es[e].userData.armed===1&&A.night>.4&&n}}function Tp(i,t,e,n){na.visible=i,i&&na.position.set(t,e,n)}function pl(i,t,e,n,s){Es[i]&&(Es[i].userData.armed=s?1:0,Es[i].position.set(t,e,n),s||(Es[i].visible=!1))}const vw={city:12043438,desert:15123066,snow:16054267,beach:15783840,moon:9343900},Ap=new qt(1,1,1),Zo=new Yn(1,10,8),vu=new Ae(1,1,1,8);function Ih(i){return new _n({color:i})}function Ni(i,t,e,n,s,r,o,a,l){const c=new oe(t,Ih(e));return c.position.set(n,s,r),c.scale.set(o,a,l),i.add(c),c}function Ma(i){Le.remove(nn),nn=new He,ea.length=0,Ph.color.setHex(vw[i]??12043438);const t=Le.fog;i==="moon"?(t.near=30,t.far=110):i==="snow"?(t.near=28,t.far=90):(t.near=45,t.far=130);const e=(n,s)=>{Ni(nn,vu,6711922,n,1.5,s,.08,3,.08);const r=new oe(Zo,new xn({color:0}));r.position.set(n,3.1,s),r.scale.setScalar(.18),r.visible=!1,nn.add(r),ea.push(r)};if(i==="city"){const n=[10203337,12956826,9412789,14140325];for(let s=0;s<8;s++){const r=4+s%4*2.2;Ni(nn,Ap,n[s%4],-22+s%4*4,r/2,-20-Math.floor(s/4)*4,2.2,r,2.2)}e(-8,8),e(8,8),e(-8,-6),e(8,-6)}else if(i==="desert"){for(let n=0;n<5;n++){const s=new oe(new zs(.35,1.6,6),Ih(3116869));s.position.set(-10+n*4.5,.8,-8-n%2*3),nn.add(s)}Ni(nn,Zo,14136170,7,.4,6,1.4,.5,1.4),e(-6,7),e(6,-5)}else if(i==="snow")Ni(nn,Zo,16777215,-6,.4,-4,1.6,.6,1.6),Ni(nn,Zo,16777215,5,.3,4,1.2,.45,1.2),e(-7,6),e(7,-4);else if(i==="beach"){const n=new oe(new qt(40,.2,16),new _n({color:4112616,transparent:!0,opacity:.85}));n.position.set(0,-.05,16),nn.add(n),Ni(nn,vu,15921906,6,1.2,4,.06,2.4,.06),Ni(nn,_w(),16734826,6,2.3,4,1,.4,1),e(-8,3),e(4,-4)}else{for(let n=0;n<6;n++){const s=new oe(new Aa(.6+n%3*.3,12),Ih(8028296));s.rotation.x=-Math.PI/2,s.position.set(-6+n*2.2,.02,-3+n%2*3),nn.add(s)}Ni(nn,vu,14540253,8,.8,2,.04,1.6,.04),Ni(nn,Ap,15921906,8.3,1.5,2,.45,.28,.05)}Le.add(nn),ur.material.color.set(i==="moon"?4891624:16774084),ur.material.map=i==="moon"?w0:null,ur.scale.setScalar(i==="moon"?10:6),La(!0)}let w0;function _w(){return new zs(1,1,8)}function yw(i){Ss=i;try{const y=new URLSearchParams(location.search).has("capture");Ze=new fM({canvas:Ss,antialias:!Ec,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:y,stencil:!1,failIfMajorPerformanceCaveat:!1})}catch{return!1}Ze.outputColorSpace=gn,Ze.toneMapping=pm,Ze.toneMappingExposure=1.05,Ze.localClippingEnabled=!0,Ze.setClearColor(10474751,1),Ze.shadowMap.enabled=!1,Le.fog=new dd(12969215,45,130),Jo=new vM(15201023,14272680,.85),Yi=new wM(16774888,1.2),Yi.position.set(30,40,18),Yi.castShadow=!1,Le.add(Jo,Yi);const t=new Yn(160,18,12);ta=new Float32Array(t.getAttribute("position").count*3),t.setAttribute("color",new we(ta,3)),jl=new oe(t,new xn({vertexColors:!0,side:hn,fog:!1,toneMapped:!1})),Le.add(jl);const e=new De,n=new Float32Array(180*3);for(let y=0;y<180;y++){const v=y*2.4%Math.PI,R=y*.7,T=140;n[y*3]=Math.sin(v)*Math.cos(R)*T,n[y*3+1]=Math.abs(Math.cos(v))*T*.8+10,n[y*3+2]=Math.sin(v)*Math.sin(R)*T}e.setAttribute("position",new we(n,3)),Yl=new Vm(e,new pd({color:16777215,size:1.4,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,toneMapped:!1})),Le.add(Yl),Qo=new oe(new Yn(6,12,10),new xn({color:16773824,fog:!1,toneMapped:!1})),Le.add(Qo),w0=Nn((y,v)=>{y.fillStyle="#3a8fd4",y.fillRect(0,0,v,v),y.fillStyle="#3d9a4a",y.beginPath(),y.ellipse(v*.4,v*.45,v*.18,v*.12,.4,0,6.3),y.fill(),y.beginPath(),y.ellipse(v*.65,v*.6,v*.1,v*.14,-.3,0,6.3),y.fill()},64),ur=new oe(new Yn(1,16,12),new xn({color:16774084,fog:!1,toneMapped:!1})),Le.add(ur);const s=Nn((y,v)=>{y.fillStyle="#ffffff",y.fillRect(0,0,v,v),y.strokeStyle="rgba(0,0,0,0.08)",y.lineWidth=2;for(let R=0;R<=8;R++)y.beginPath(),y.moveTo(R/8*v,0),y.lineTo(R/8*v,v),y.moveTo(0,R/8*v),y.lineTo(v,R/8*v),y.stroke()},128);s.wrapS=s.wrapT=da,s.repeat.set(10,10),Ph=new _n({map:s,color:12043438}),Vr=new oe(new Aa(42,40),Ph),Vr.rotation.x=-Math.PI/2,Vr.receiveShadow=!1,Le.add(Vr);const r=y=>Nn((v,R)=>QM(v,R,y)),o=!0;te("brick",new qt(2,vt,1),Ee(r("classic"),{clip:o}),520,!0),te("brickStripe",new qt(2,vt,1),Ee(r("stripe"),{clip:o}),520,!0),te("brickDots",new qt(2,vt,1),Ee(r("dots"),{clip:o}),520,!0),te("brickStars",new qt(2,vt,1),Ee(r("stars"),{clip:o}),520,!0),te("brickCrack",new qt(2,vt,1),Ee(r("crack"),{clip:o}),200,!0),te("half",new qt(1,vt,1),Ee(r("classic"),{clip:o}),200,!0),te("halfCrack",new qt(1,vt,1),Ee(r("crack"),{clip:o}),80,!0),te("wood",new qt(2,vt,1),Ee(r("wood"),{clip:o}),200,!0),te("steel",new qt(2,vt,1),Ee(r("steel"),{clip:o}),200,!0),te("concrete",new qt(2,vt,1),Ee(r("concrete"),{clip:o}),200,!0),te("concCrack",new qt(2,vt,1),Ee(r("concreteCrack"),{clip:o}),120,!0),te("glassBrick",new qt(2,vt,.35),Ee(null,{transparent:!0,opacity:.45,clip:o}),80,!0);const a=Rn.get("glassBrick").mesh.material;a.transparent=!0,a.opacity=.45;const l=Nn((y,v)=>hl(y,v,!1,!1)),c=Nn((y,v)=>hl(y,v,!0,!1)),u=Nn((y,v)=>hl(y,v,!1,!0)),d=Nn((y,v)=>hl(y,v,!0,!0)),h=new qt(1.85,vt*.92,.22);te("win",h,Ee(l,{clip:o}),160,!0),te("winLit",h,new xn({map:c,toneMapped:!1}),160,!0),te("port",h,Ee(u,{clip:o}),80,!0),te("portLit",h,new xn({map:d,toneMapped:!1}),80,!0),te("door",new qt(1.45,vt*2.9,.18),Ee(Nn(tw),{clip:o}),40,!0),te("beam",new qt(2,.26,.32),Ee(r("steel"),{clip:o}),100,!0),te("column",new qt(.44,vt*3,.44),Ee(r("concrete"),{clip:o}),80,!0),te("slab",new qt(2,vt,2),Ee(r("tile"),{clip:o}),120,!0),te("ramp",nw(),Ee(r("concrete"),{clip:o}),40,!0),te("roof",iw(),Ee(null,{clip:o}),80,!0),Wr=Nn((y,v)=>{y.fillStyle="#d5dbe1",y.fillRect(0,0,v,v),y.fillStyle="#ffffff";for(let R=-v;R<v;R+=18)y.beginPath(),y.moveTo(R,0),y.lineTo(R+8,0),y.lineTo(R+26,v),y.lineTo(R+18,v),y.fill()},64),Wr.wrapS=Wr.wrapT=da;const f=Ee(Wr);te("pipe",Sd(.11,1),f,100,!0),te("pipeCorner",sw(),f,80,!0),te("pipeT",rw(),f,60,!0),te("riser",new Ae(.11,.11,vt,8),f,80,!0);const m=Nn((y,v)=>{y.clearRect(0,0,v,v),y.fillStyle="rgba(206,202,194,0.95)";const R=8;y.fillRect(0,0,v,R),y.fillRect(0,v-R,v,R),y.fillRect(0,0,R,v),y.fillRect(v-R,0,R,v)},64);te("mortar",new qt(2,vt,1),new _n({map:m,transparent:!0,depthWrite:!1}),520,!1),te("wet",new qt(2,vt,1),new _n({color:9277588,transparent:!0,opacity:.55,depthWrite:!1}),520,!1);const x=["waterTower","well","hydrant","pond","pole","generator","solar","turbine"],g={waterTower:5939414,well:9267781,hydrant:14826299,pond:4114175,pole:6975608,generator:15900730,solar:2381513,turbine:16054008};for(const y of x){const v=Ee(null);v.color.setHex(g[y]),te("prop:"+y,xu(y),v,8,!0)}te("bomb",xu("bomb"),new _n({color:2763306}),16,!0),te("dynamite",xu("dynamite"),new _n({color:13777723}),16,!0);const p=new _n({vertexColors:!0});for(const y of ZM())te("decor:"+y,$M(y),p,40,!0);for(let y=0;y<4;y++){const v=Nn((R,T)=>ew(R,T,y),128);te("poster"+y,new qt(.7,.55,.05),Ee(v),16,!0)}On=new oe(Xl.get("brick"),p0),On.visible=!1,On.frustumCulled=!1,Le.add(On);for(let y=0;y<36;y++){const v=new Float32Array(24),R=new Float32Array(8*3),T=new De;T.setAttribute("position",new we(v,3)),T.setAttribute("color",new we(R,3));const C=new fd(T,new wc({vertexColors:!0}));C.frustumCulled=!1,C.visible=!1,Le.add(C),xa.push(C)}const _=Nn((y,v)=>{y.fillStyle="#203060",y.fillRect(0,0,v,v/2),y.fillStyle="#ffe14a",y.font="bold 28px sans-serif",y.fillText("HELLO!",8,34)},128);na=new oe(new qt(1.4,.45,.08),new xn({map:_,toneMapped:!1})),na.visible=!1,Le.add(na);for(let y=0;y<4;y++){const v=new oe(Zo,new xn({color:16769354,toneMapped:!1}));v.scale.setScalar(.12),v.visible=!1,v.userData.armed=0,Le.add(v),Es.push(v)}return Ss.addEventListener("webglcontextlost",y=>{y.preventDefault(),A.contextLost=!0}),Ss.addEventListener("webglcontextrestored",()=>{A.contextLost=!1,Le.traverse(y=>{const R=y.material;R&&R.map&&(R.map.needsUpdate=!0)})}),Ma(A.map),b0(),La(!0),!0}function b0(){if(!Ze)return;const i=Ss.clientWidth|0,t=Ss.clientHeight|0;if(i<2||t<2)return;const e=Math.min(window.devicePixelRatio||1,Ch),n=Math.round(e*100)/100;i===Rh&&t===vp&&n===_p||(Rh=i,vp=t,_p=n,Ze.setPixelRatio(n),Ze.setSize(i,t,!1),on.aspect=i/t,on.updateProjectionMatrix())}function Cp(i){Ec?Ch=i<=0?.8:i===1?1:1.25:Ch=i<=0?.85:i===1?1.15:1.5,Rh=-1}function Mw(){!Ze||A.contextLost||(y0(),mw(),Ze.render(Le,on))}let ml=null,_u=null,Nr=null,yu=null;function Kl(){if(!Ze)return"";const i=160,t=100;ml||(ml=new Us(i,t,{depthBuffer:!0}),_u=new Uint8Array(i*t*4),Nr=document.createElement("canvas"),Nr.width=i,Nr.height=t,yu=Nr.getContext("2d").createImageData(i,t));const e=on.aspect;on.aspect=i/t,on.updateProjectionMatrix(),y0(),Ze.setRenderTarget(ml),Ze.render(Le,on),Ze.readRenderTargetPixels(ml,0,0,i,t,_u),Ze.setRenderTarget(null),on.aspect=e,on.updateProjectionMatrix();const n=yu.data,s=_u;for(let o=0;o<t;o++){const a=t-1-o;for(let l=0;l<i;l++){const c=(a*i+l)*4,u=(o*i+l)*4;n[u]=s[c],n[u+1]=s[c+1],n[u+2]=s[c+2],n[u+3]=255}}Nr.getContext("2d").putImageData(yu,0,0);try{return Nr.toDataURL("image/jpeg",.62)}catch{return""}}const Xe=new Float32Array(Je*3),Ts=new Float32Array(Je*3),zl=new Float32Array(Je),kr=new Float32Array(Je),Fl=new Float32Array(Je),ni=new Float32Array(Je),Dh=new Float32Array(Je),Uh=new Uint8Array(Je);let Ls=null,gl=0,xo=1,Ji=null,Bl=0;const vo=[];for(let i=0;i<10;i++)vo.push({on:!1,x:0,y:0,z:0,vx:0,vy:1,vz:0,kind:3,acc:0,rate:.09});const qi=[],_s=[],Xi=[],ar=[],ii=[],lr=[],wa=[],Jr=[];let S0=0;function E0(i,t,e,n,s,r,o,a,l,c,u){if(xo<.3&&a===0&&gl&1)return;let d=-1;for(let h=0;h<Je;h++){const f=(gl+h)%Je;if(ni[f]<=0&&f<Je-24){d=f;break}}d<0&&(d=gl%(Je-24)),gl=(d+1)%(Je-24),Xe[d*3]=i,Xe[d*3+1]=t,Xe[d*3+2]=e,zl[d]=n,kr[d]=s,Fl[d]=r,ni[d]=o,Dh[d]=o,Uh[d]=a,Ts[d*3]=l,Ts[d*3+1]=c,Ts[d*3+2]=u}function ww(i){return[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function bw(i){for(let o=0;o<Je;o++)Xe[o*3+1]=-80,ni[o]=0;const t=new De;t.setAttribute("position",new we(Xe,3)),t.setAttribute("color",new we(Ts,3));const e=new pd({size:.42,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!0});Ls=new Vm(t,e),Ls.frustumCulled=!1,i.add(Ls);const n=new Aa(1,14);n.rotateX(-Math.PI/2);for(let o=0;o<8;o++){const a=new oe(n,new xn({color:3842272,transparent:!0,opacity:0,depthWrite:!1}));a.visible=!1,i.add(a),qi.push(a),_s.push(0)}const s=new md(.4,.55,20);s.rotateX(-Math.PI/2);for(let o=0;o<3;o++){const a=new oe(s,new xn({color:16769162,transparent:!0,opacity:0,side:Xn,depthWrite:!1}));a.visible=!1,i.add(a),Xi.push(a),ar.push(0)}const r=new Yn(1,10,8);for(let o=0;o<3;o++){const a=new oe(r,new xn({color:16773828,transparent:!0,opacity:0,depthWrite:!1}));a.visible=!1,i.add(a),ii.push(a),lr.push(0)}for(let o=0;o<6;o++){const a=new Float32Array(15),l=new De;l.setAttribute("position",new we(a,3));const c=new fd(l,new wc({color:16773792}));c.visible=!1,c.frustumCulled=!1,i.add(c),wa.push(c),Jr.push(0)}Ji=new yM(16756832,0,16,2),Ji.castShadow=!1,i.add(Ji)}function Rp(i){xo=i<=0?.3:i===1?.6:1,Ls&&(Ls.material.size=i<=0?.3:.42)}function Sw(){return S0}function Ia(i,t,e,n,s,r,o,a,l){const c=ww(l),u=Math.max(1,Math.round(n*xo));for(let d=0;d<u;d++){const h=d/u*Math.PI*2,f=s*(.4+d%5*.15);E0(i,t,e,Math.cos(h)*f,r+d%4*.3,Math.sin(h)*f,o*(.7+d%3*.15),a,c[0],c[1],c[2])}}function hr(i,t,e,n,s){Ia(i,t,e,s,1.4,1.2,.7,0,n)}function Cd(i,t,e,n){Ia(i,t,e,n,2.2,2.4,.55,1,14220287)}function Rd(i,t,e,n){Ia(i,t,e,n,.8,1.6,.9,2,10133670)}function _o(i,t,e,n,s,r,o){const a=Math.max(1,Math.round(o*xo));for(let l=0;l<a;l++)E0(i,t,e,n+(l%5-2)*.4,s+l%3*.3,r+(l%4-1.5)*.4,.8,3,.25,.65,1)}function Ew(i,t,e,n=0){Ia(i,t,e,8,2.5,2,.35,4,n>.4?16777198:16769354),Cw(i,t,e)}function Tw(i,t,e){Ia(i,t,e,6,1.2,1.4,.4,2,14147044)}function Mu(i,t,e,n){_o(i,t+.2,e,0,n?6:3,0,n?28:12),Aw(i,e,n?2.4:1.1),me("splash")}function Aw(i,t,e=1){for(let n=0;n<qi.length;n++)if(_s[n]<=0){qi[n].visible=!0,qi[n].position.set(i,.05,t),qi[n].scale.set(.2,.2,.2),qi[n].userData.size=e,qi[n].material.opacity=.45,_s[n]=2.4;return}}function Cw(i,t,e){for(let n=0;n<wa.length;n++)if(Jr[n]<=0){const s=wa[n],r=s.geometry.getAttribute("position").array;let o=i,a=t,l=e;for(let c=0;c<5;c++)r[c*3]=o,r[c*3+1]=a,r[c*3+2]=l,o+=c*3%5*.18-.3,a+=.15-c%2*.25,l+=c*2%4*.12-.2;s.geometry.getAttribute("position").needsUpdate=!0,s.visible=!0,Jr[n]=.28;return}}function Rw(i,t,e,n,s=0){const r=n*(s>.45?1.45:1);for(let o=0;o<ii.length;o++)if(lr[o]<=0){ii[o].visible=!0,ii[o].position.set(i,t,e),ii[o].scale.setScalar(.4*r),ii[o].material.opacity=.95,ii[o].material.color.set(s>.45?16777200:16765562),lr[o]=.28;break}for(let o=0;o<Xi.length;o++)if(ar[o]<=0){Xi[o].visible=!0,Xi[o].position.set(i,.08,e),Xi[o].scale.setScalar(.2),Xi[o].userData.grow=1.6+n*.8,Xi[o].material.opacity=.8,ar[o]=.45;break}Rd(i,t,e,10+n*4),hr(i,t,e,12892324,8+n*3),dw(Math.min(1.2,.25+n*.12)),Ji&&(Ji.position.set(i,t,e),Bl=.25,Ji.intensity=(s>.45?8:4)*Math.min(n,3)),me("boom")}function xl(i,t,e=0,n=0,s=0,r=3,o=0,a=2,l=0,c=.08){const u=vo[i];u&&(u.on=t,u.x=e,u.y=n,u.z=s,u.kind=r,u.vx=o,u.vy=a,u.vz=l,u.rate=c)}function Pw(){for(let i=0;i<vo.length;i++)vo[i].on=!1}function Lw(i,t,e){const n=t>.45&&e!=="moon"&&xo>.5;for(let r=Je-24;r<Je;r++){if(!n){ni[r]=0,Xe[r*3+1]=-80;continue}if(ni[r]<=0){const o=r*1.7;Xe[r*3]=Math.cos(o)*8,Xe[r*3+1]=.6+r%6*.4,Xe[r*3+2]=Math.sin(o)*8,zl[r]=Math.sin(o)*.3,kr[r]=.15,Fl[r]=Math.cos(o)*.3,ni[r]=6,Dh[r]=6,Uh[r]=5,Ts[r*3]=.8,Ts[r*3+1]=1,Ts[r*3+2]=.4}}for(let r=0;r<vo.length;r++){const o=vo[r];if(!o.on||xo<.4)continue;o.acc+=i;let a=0;for(;o.acc>=o.rate&&a++<3;)o.acc-=o.rate,o.kind===3?_o(o.x,o.y,o.z,o.vx,o.vy,o.vz,1):o.kind===2?Rd(o.x,o.y,o.z,1):hr(o.x,o.y,o.z,12303291,1)}let s=0;for(let r=0;r<Je;r++){if(ni[r]<=0)continue;if(ni[r]-=i,ni[r]<=0){Xe[r*3+1]=-80;continue}s++;const o=Uh[r];o===5?(Xe[r*3]+=zl[r]*i,Xe[r*3+1]+=Math.sin(ni[r]*4+r)*i*.4,Xe[r*3+2]+=Fl[r]*i):(kr[r]-=(o===2?1.5:o===1?2:6)*i,o===2&&(kr[r]+=2.2*i),Xe[r*3]+=zl[r]*i,Xe[r*3+1]+=kr[r]*i,Xe[r*3+2]+=Fl[r]*i,Xe[r*3+1]<.05&&o!==4&&(Xe[r*3+1]=.05,kr[r]*=-.25)),Math.max(0,ni[r]/Dh[r]),Ts[r*3]*=1}S0=s,Ls&&(Ls.geometry.getAttribute("position").needsUpdate=!0,Ls.geometry.getAttribute("color").needsUpdate=!0);for(let r=0;r<qi.length;r++){if(_s[r]<=0)continue;_s[r]-=i;const o=qi[r],a=o.userData.size||1,l=1-Math.max(0,_s[r])/2.4,c=a*(.3+l*.8);o.scale.set(c,c,c),o.material.opacity=_s[r]<=0?0:.4*(1-l),_s[r]<=0&&(o.visible=!1)}for(let r=0;r<Xi.length;r++){if(ar[r]<=0)continue;ar[r]-=i;const o=Xi[r],a=o.userData.grow||2;o.scale.setScalar(o.scale.x+a*i*3),o.material.opacity=Math.max(0,ar[r]*1.5),ar[r]<=0&&(o.visible=!1)}for(let r=0;r<ii.length;r++)lr[r]<=0||(lr[r]-=i,ii[r].scale.multiplyScalar(1+i*6),ii[r].material.opacity=Math.max(0,lr[r]*3),lr[r]<=0&&(ii[r].visible=!1));for(let r=0;r<wa.length;r++)Jr[r]<=0||(Jr[r]-=i,Jr[r]<=0&&(wa[r].visible=!1));Ji&&Bl>0&&(Bl-=i,Ji.intensity*=.86,Bl<=0&&(Ji.intensity=0))}function Gn(i,t,e){if(Ul(i,t,e))return!0;const n=Ms(i,t,e);return!!(n&&ui(n.kind))}function Pd(){const i=A.pieces;for(let t=0;t<i.length;t++){const e=i[t];if(!Cn(e.kind))continue;const n=Gn(e.gx+1,e.gy,e.gz),s=Gn(e.gx-1,e.gy,e.gz),r=Gn(e.gx,e.gy,e.gz+1),o=Gn(e.gx,e.gy,e.gz-1),a=Gn(e.gx,e.gy+1,e.gz),l=Gn(e.gx,e.gy-1,e.gz);let c="pipe",u=0;const d=(n?1:0)+(s?1:0)+(r?1:0)+(o?1:0),h=(a?1:0)+(l?1:0);h>0&&d===0?c="riser":d>=3?(c="pipeT",n&&s&&r?u=0:r&&o&&s?u=1:n&&s&&o?u=2:u=3):n&&s?(c="pipe",u=0):r&&o?(c="pipe",u=1):n&&r?(c="pipeCorner",u=0):r&&s?(c="pipeCorner",u=1):s&&o?(c="pipeCorner",u=2):o&&n?(c="pipeCorner",u=3):n||s?(c="pipe",u=0):h?c="riser":(c="pipe",u=e.rot),(c!==e.kind||u!==e.rot)&&(e.kind=c,e.rot=u,es(e))}}function $s(i,t,e,n,s,r,o){const a=i-n,l=t-s,c=e-r;return a*a+l*l+c*c<=o*o}function Tc(){const i=A.pieces;for(let f=0;f<i.length;f++)i[f].watered=!1,i[f].powered=!1;const t=[];for(let f=0;f<i.length;f++)ui(i[f].kind)&&(i[f].watered=!0,t.push(i[f]));for(let f=0;f<i.length;f++){const m=i[f];Cn(m.kind)&&(Gn(m.gx+1,m.gy,m.gz)||Gn(m.gx-1,m.gy,m.gz)||Gn(m.gx,m.gy,m.gz+1)||Gn(m.gx,m.gy,m.gz-1)||Gn(m.gx,m.gy+1,m.gz)||Gn(m.gx,m.gy-1,m.gz))}const e=new Set;for(let f=0;f<t.length;f++){const m=t[f];Kr(m,(x,g,p)=>{const _=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]];for(let y=0;y<_.length;y++){const v=Ul(x+_[y][0],g+_[y][1],p+_[y][2]);v&&!e.has(v.id)&&(e.add(v.id),v.watered=!0,t.push(v))}})}for(let f=0;f<t.length;f++){const m=t[f];if(!Cn(m.kind))continue;const x=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]];for(let g=0;g<x.length;g++){const p=Ul(m.gx+x[g][0],m.gy+x[g][1],m.gz+x[g][2]);p&&!p.watered&&(p.watered=!0,t.push(p))}}const n=new Set;for(let f=0;f<i.length;f++)$e(i[f].kind)&&n.add(i[f].id);let s=!0;for(;s;){s=!1;for(let f=0;f<i.length;f++){const m=i[f];if(m.kind!=="wire")continue;let x=!1,g=!1;for(let p=0;p<i.length;p++){const _=i[p];($e(_.kind)||_.kind==="pole"||ge(_.kind))&&($s(m.gx,m.gy,m.gz,_.gx,_.gy,_.gz,2.2)&&(n.has(_.id)||$e(_.kind))&&(x=!0),$s(m.ax,m.ay,m.az,_.gx,_.gy,_.gz,2.2)&&(n.has(_.id)||$e(_.kind))&&(g=!0))}if(x||g){m.powered=!0;for(let p=0;p<i.length;p++){const _=i[p];_.kind!=="pole"&&!$e(_.kind)||($s(m.gx,m.gy,m.gz,_.gx,_.gy,_.gz,2.2)||$s(m.ax,m.ay,m.az,_.gx,_.gy,_.gz,2.2))&&(n.has(_.id)||(n.add(_.id),s=!0))}}}}for(let f=0;f<i.length;f++){const m=i[f];n.has(m.id)&&(m.powered=!0)}const r=new Set,o=new Set;for(let f=0;f<i.length;f++){const m=i[f];if(ge(m.kind)){Kr(m,(x,g,p)=>{const _=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]];for(let y=0;y<_.length;y++){const v=x+_[y][0],R=g+_[y][1],T=p+_[y][2],C=Ul(v,R,T);C&&C.watered&&r.add(m.id);const I=Ms(v,R,T);I&&ui(I.kind)&&r.add(m.id),I&&(I.powered||$e(I.kind))&&o.add(m.id)}});for(let x=0;x<i.length;x++){const g=i[x];g.kind==="wire"&&g.powered&&($s(g.gx,g.gy,g.gz,m.gx,m.gy,m.gz,2.4)||$s(g.ax,g.ay,g.az,m.gx,m.gy,m.gz,2.4))&&o.add(m.id),$e(g.kind)&&$s(g.gx,g.gy,g.gz,m.gx,m.gy,m.gz,2.6)&&o.add(m.id)}}}const a=(f,m)=>{const x=[];f.forEach(p=>x.push(p));const g=new Set(x);for(let p=0;p<x.length;p++){const _=x[p],y=i.find(v=>v.id===_);y&&(y[m]=!0,Kr(y,(v,R,T)=>{const C=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]];for(let I=0;I<C.length;I++){const S=Ms(v+C[I][0],R+C[I][1],T+C[I][2]);S&&ge(S.kind)&&!g.has(S.id)&&(g.add(S.id),x.push(S.id))}}))}};a(r,"watered"),a(o,"powered");let l=null,c=-1;for(let f=0;f<i.length;f++){const m=i[f];if(Cn(m.kind)){const x=m.watered?3120127:10134445;m.color!==x&&(m.color=x,Sp(m))}m.kind==="wire"&&Sp(m),(A.mode==="build"||A.mode==="lobby"||A.mode==="evacuate")&&(m.kind==="window"&&es(m),(m.kind==="lamp"||m.kind==="tv"||m.kind==="stringlights"||m.kind==="holiday"||m.kind==="fireplace")&&es(m)),ge(m.kind)&&m.wy+.2>c&&(c=m.wy,l=m),m.kind==="window"&&m.powered}const u=i.some(f=>ge(f.kind)&&f.watered),d=i.some(f=>ge(f.kind)&&f.powered);Pw(),u&&l&&(xl(0,!0,l.wx,l.wy+.8,l.wz,3,.2,2.4,.1,.08),xl(1,!0,l.wx+.8,l.wy+.4,l.wz,3,1.6,1.2,0,.1),xl(2,!0,l.wx-.6,l.wy+.4,l.wz+.4,3,-1.2,1.1,.4,.1),_o(l.wx,l.wy+.6,l.wz,0,2,0,2));let h=0;for(let f=0;f<i.length&&h<2;f++)i[f].kind==="chimney"&&(xl(4+h,!0,i[f].wx,i[f].wy+.6,i[f].wz,2,.1,1.4,0,.12),Rd(i[f].wx,i[f].wy+.5,i[f].wz,1),h++);d&&l&&A.night>.45?(Tp(!0,l.wx,Math.max(1.2,l.wy*.55),l.wz+.8),pl(0,l.wx+.4,l.wy+.5,l.wz,!0),pl(1,l.wx-.4,l.wy+.5,l.wz,!0)):(Tp(!1,0,0,0),pl(0,0,0,0,!1),pl(1,0,0,0,!1))}const sa=[];let Nh=0,Mn=()=>{},zh=0,Ke="",T0=0,A0=0,Pp="",Vi=null;const Is=[];function Iw(i){Mn=i}const Dw=new Set(["awning","shutter","curtain","poster","stringlights","holiday","dish"]);function Ti(i){sa.push(i),sa.length>40&&sa.shift()}function Uw(i){const t=[];for(let e=0;e<i.length;e++){const n=i[e];t.push([Km(n.kind),Qm(n.mat),n.color,n.gx,n.gy,n.gz,n.rot,n.variant,n.cement,n.pattern,n.ax,n.ay,n.az,n.fuse])}return t}function Ld(){sa.length=0}function ns(){if(Nh++,zh>0)return;Ca();const i=A.height;try{const t=Number(localStorage.getItem("tower-smash-tallest")||"0");i>t+.05&&i>1?(localStorage.setItem("tower-smash-tallest",String(i)),A.tallest=i,A.recordFlash=2.2,Mn("Tallest!"),me("cheer")):i>12?Mn("Sky high!"):i>8?Mn("Whoa!"):i>5&&Mn("So tall!")}catch{}Tc()}function Tt(i,t=!1){const e=i0(i.kind);if(e)return t||Mn(e),null;let n=i.color??A.color;(i.kind==="brick"||i.kind==="half")&&(i.mat||A.mat)==="brick"&&(n=Zi(n,A.nextId));const s=bc({...i,color:n});return s?(Ra(s),t||me("pop"),s):(!t&&Nw(i.kind)&&Mn("That spot is full"),null)}function Nw(i){return ge(i)||ui(i)||$e(i)||i==="pole"}function xr(i){if(!i.piece||!ge(i.piece.kind))return{gx:Math.floor(i.x),gy:0,gz:Math.floor(i.z),onTop:!0};const t=i.piece,e=hi(t.kind,t.rot),n=t.gy*vt+e.oy+e.hy;if(i.y>=n-.2)return{gx:Math.floor(i.x),gy:t.gy+Math.max(1,e.h),gz:Math.floor(i.z),onTop:!0};const s=t.gx+e.ox,r=t.gz+e.oz;if(Math.abs(i.x-s)>Math.abs(i.z-r))return{gx:i.x>s?Math.floor(t.gx+e.w):t.gx-1,gy:t.gy,gz:t.gz,onTop:!1};const o=i.z>r?Math.floor(t.gz+e.d):t.gz-1;return{gx:t.gx,gy:t.gy,gz:o,onTop:!1}}function Jl(i,t,e,n){const s=t&1;if(!(n&1))return{gx:i-((i-s)%2+2)%2,gz:e};const r=e-((e-s)%2+2)%2;return{gx:i,gz:r}}function Id(i,t,e,n,s){const r=hi(i,s);for(let o=0;o<Math.max(1,r.h);o++)for(let a=0;a<r.w;a++)for(let l=0;l<r.d;l++)if(Ms(t+a,e+o,n+l))return!1;return!0}function Dd(i,t,e,n,s,r,o=!1){const a=s||A.mat,l=r??(a==="brick"?A.color:e0(a)),c=Jl(i,t,e,n),u=(n&1)===0,d=c.gx,h=c.gz,f=u?!Ms(d+1,t,h):!Ms(d,t,h+1);return!Ms(d,t,h)&&f&&Id("brick",d,t,h,n)?o&&t>0&&t%3===2?Tt({kind:"window",mat:"glass",color:16777215,gx:d,gy:t,gz:h,rot:n,variant:0}):Tt({kind:"brick",mat:a,color:l,gx:d,gy:t,gz:h,rot:n,pattern:A.pattern}):Ms(i,t,e)?null:Tt({kind:"half",mat:a,color:l,gx:i,gy:t,gz:e,rot:0,pattern:A.pattern})}function vl(i,t,e,n,s,r={}){if(!Id(i,t,e,n,s)&&(ge(i)||ui(i)||$e(i)||i==="pole"))return Mn("That spot is full"),null;const o=r.mat||(i==="window"?"glass":i==="door"?"wood":i==="roof"?"brick":A.mat);let a=r.color??A.color;return(i==="window"||i==="door"||i==="poster"||fr(i))&&(a=r.color??16777215),i==="roof"&&r.color===void 0&&(a=12597547),i==="hydrant"&&(a=16777215),Tt({kind:i,mat:o,color:a,gx:t,gy:e,gz:n,rot:s,...r})}function zw(i,t){if(A.mode!=="build"){ia();return}const e=A.tool;if(e==="hammer"||e==="cement"||e==="paint"||e==="wire"||e.startsWith("mat")||e.startsWith("prefab")||e==="cementAll"||e==="stack"||e==="mixer"){ia();return}const n=Pa(i,t);if(!n){ia();return}const s=xr(n),r=Fw(e),o=A.rot;let a=s.gx,l=s.gz,c=s.gy;if(r==="brick"||r==="window"||r==="beam"){const d=Jl(a,c,l,o);a=d.gx,l=d.gz}const u=Id(r,a,c,l,o)||fr(r)||Cn(r)||r==="bomb";cw(r,o,a,c,l,u)}function Fw(i){return i==="windowRound"?"window":i==="wall"||i==="stack"?"brick":i==="riser"?"riser":i==="small"||i==="big"||i==="mega"||i==="dynamite"||i==="timer"||i==="charge"?"bomb":i}function Bw(i){return i==="big"?1:i==="mega"?2:i==="dynamite"?3:i==="timer"?4:i==="charge"?5:0}function Ow(i,t){const e=Pa(i,t);if(!e||A.mode!=="build")return;const n=A.tool;if(n==="hammer"){I0(e);return}if(n==="cement"){P0(e),Ke="cement";return}if(n==="paint"){L0(e),Ke="paint";return}if(n==="wall"){const s=xr(e);Ke="wall",T0=s.gy,A0=s.gx,Is.length=0,C0(s.gx,s.gy,s.gz);return}if(n==="pipe"||n==="riser"){Ke=n,Is.length=0,R0(e,n==="riser");return}if(n==="wire"){Vw(e);return}Gw(e,n)}function kw(i,t){if(A.mode!=="build")return;const e=Pa(i,t);if(e)if(Ke==="cement")P0(e);else if(Ke==="paint")L0(e);else if(Ke==="hammer")I0(e);else if(Ke==="wall"){const n=xr(e);Math.abs(n.gx-A0),Math.abs(n.gz-0),C0(n.gx,T0,n.gz)}else(Ke==="pipe"||Ke==="riser")&&R0(e,Ke==="riser")}function Hw(i,t){if(Ke==="wire"){const e=Pa(i,t);e&&Ww(e)}Is.length?(Ti({t:"add",ids:Is.slice()}),Is.length=0,Pd(),ns()):(Ke==="cement"||Ke==="paint"||Ke==="hammer")&&ns(),Ke="",Vi=null,ia()}function Gw(i,t){const e=xr(i),n=[],s=r=>{r&&n.push(r.id)};if(t==="brick"||t==="half")s(t==="half"?Tt({kind:"half",mat:A.mat,color:Zi(A.color,A.nextId),gx:e.gx,gy:e.gy,gz:e.gz,pattern:A.pattern}):Dd(e.gx,e.gy,e.gz,A.rot));else if(t==="window"||t==="windowRound"){const r=Jl(e.gx,e.gy,e.gz,A.rot);s(vl("window",r.gx,e.gy,r.gz,A.rot,{mat:"glass",color:16777215,variant:t==="windowRound"?1:0}))}else if(t==="beam"||t==="slab"||t==="ramp"||t==="roof"||t==="column"||t==="door"){const r=A.rot,o=t==="beam"||t==="door"?Jl(e.gx,e.gy,e.gz,r):{gx:e.gx,gz:e.gz},a=t==="slab"||t==="roof"?e.gx-(e.gx&1):o.gx,l=t==="slab"||t==="roof"?e.gz-(e.gz&1):o.gz;s(vl(t,a,e.gy,l,r))}else if(ui(t)||$e(t)||t==="pole")s(vl(t,e.gx,e.onTop?e.gy:0,e.gz,0,{mat:"steel",color:16777215}));else if(t==="small"||t==="big"||t==="mega"||t==="dynamite"||t==="timer"||t==="charge"){const r=i.piece;s(Tt({kind:"bomb",mat:"steel",color:16777215,gx:r?r.gx:e.gx,gy:r?r.gy:e.gy,gz:r?r.gz:e.gz,variant:Bw(t),ax:r?r.gx:e.gx,ay:r?r.gy:e.gy,az:r?r.gz:e.gz,fuse:t==="timer"?3:t==="dynamite"?2:-1}))}else if(fr(t)){let r=e.gx,o=e.gz,a=(e.onTop,e.gy);if(Dw.has(t)&&i.piece){const l=hi(i.piece.kind,i.piece.rot),c=i.piece.gx+l.ox,u=i.piece.gz+l.oz;Math.abs(i.x-c)>Math.abs(i.z-u)?r=i.x>c?i.piece.gx+l.w:i.piece.gx-1:o=i.z>u?i.piece.gz+l.d:i.piece.gz-1,a=i.piece.gy}s(vl(t,r,a,o,A.rot,{variant:t==="poster"?A.pattern&3:0,color:16777215}))}n.length&&(Ti({t:"add",ids:n}),ns())}function C0(i,t,e){const n=i+":"+t+":"+e;if(n===Pp)return;Pp=n;const s=Dd(i,t,e,0,A.mat,A.color,!1);s&&Is.push(s.id)}function R0(i,t){const e=xr(i);if(t&&i.piece&&ge(i.piece.kind)){const s=hi(i.piece.kind,i.piece.rot),r=i.piece.gx+s.ox,o=i.piece.gz+s.oz;let a=i.piece.gx,l=i.piece.gz;Math.abs(i.x-r)>=Math.abs(i.z-o)?a=i.x>r?i.piece.gx+s.w:i.piece.gx-1:l=i.z>o?i.piece.gz+s.d:i.piece.gz-1;for(let c=0;c<=i.piece.gy;c++){const u=Tt({kind:"riser",mat:"steel",color:10134445,gx:a,gy:c,gz:l,rot:0},!0);u&&Is.push(u.id)}return}const n=Tt({kind:"pipe",mat:"steel",color:10134445,gx:e.gx,gy:0,gz:e.gz,rot:A.rot},!0);n&&Is.push(n.id)}function Vw(i){let t=i.piece&&(i.piece.kind==="pole"||$e(i.piece.kind))?i.piece:null;if(!t){const e=xr(i);t=Tt({kind:"pole",mat:"steel",color:16777215,gx:e.gx,gy:0,gz:e.gz}),t&&Ti({t:"add",ids:[t.id]})}Vi=t,Ke="wire"}function Ww(i){if(!Vi)return;let t=i.piece&&(i.piece.kind==="pole"||$e(i.piece.kind)||ge(i.piece.kind))?i.piece:null;if(!t){const s=xr(i);t=Tt({kind:"pole",mat:"steel",color:16777215,gx:s.gx,gy:0,gz:s.gz})}if(!t||t.id===Vi.id){Vi=null,ns();return}const e=s=>s.kind==="pole"||s.kind==="turbine"?s.gy+4:(s.kind==="solar",s.gy+1),n=Tt({kind:"wire",mat:"steel",color:3355443,gx:Vi.gx,gy:e(Vi),gz:Vi.gz,ax:t.gx,ay:e(t),az:t.gz});n&&Ti({t:"add",ids:[n.id]}),Vi=null,ns()}function P0(i){const t=i.piece;!t||!ge(t.kind)||t.cement===2||(t.cement===0&&Ti({t:"edit",id:t.id,color:t.color,pattern:t.pattern,cement:t.cement,cracked:t.cracked}),t.cement=1,t.wetUntil=A.time+1,es(t),me("splat"))}function L0(i){const t=i.piece;t&&(Ti({t:"edit",id:t.id,color:t.color,pattern:t.pattern,cement:t.cement,cracked:t.cracked}),t.color=A.color,ge(t.kind)&&t.kind!=="window"&&t.kind!=="door"&&(t.pattern=A.pattern),t.kind==="poster"&&(t.variant=A.pattern&3),es(t),me("pop"))}function I0(i){const t=i.piece;t&&(Ti({t:"del",rows:Uw([t])}),Tw(t.wx||i.x,t.wy||i.y,t.wz||i.z),me("bonk"),di(t),ts(t))}function qw(i){const t=A.pieces;let e=!1;for(let n=0;n<t.length;n++){const s=t[n];s.cement===1&&A.time>=s.wetUntil&&(s.cement=2,es(s),Cd(s.wx,s.wy+.3,s.wz,5),e=!0)}e&&me("chime"),Fh(i)}let vi=0,zn=-16;function Xw(){vi=1,zn=-16,Nl(!0,zn),me("whoosh")}function Fh(i){if(vi!==0)if(vi===1)zn+=i*6,Nl(!0,zn),zn>-2&&(vi=2,zn=-2);else if(vi===2)_o(zn+1.2,1.2,5,1.5,.2,-.4,2),hr(zn+1.2,1,5,10132122,1),vi=3,A.recordFlash=1,Fh.t=A.time+1.1;else if(vi===3){_o(zn+1.2,1.2,5,1.2,.4,-.2,1);const t=Fh.t||0;A.time>t&&(Ud(!0),vi=4)}else vi===4&&(zn-=i*7,Nl(!0,zn),zn<-18&&(vi=0,Nl(!1)))}function Ud(i=!1){const t=A.pieces;let e=0;for(let n=0;n<t.length;n++){const s=t[n];ge(s.kind)&&(s.cement=2,s.wetUntil=0,es(s),e++)}e&&(Cd(0,A.height,0,12),me("chime"),i||Mn("Cemented!"),Tc())}function Yw(){let i=-1;const t=A.pieces;for(let o=0;o<t.length;o++)ge(t[o].kind)&&(i=Math.max(i,t[o].gy));if(i<0){Mn("Build a wall first");return}const e=new Set;for(let o=0;o<t.length;o++){const a=t[o];if(!ge(a.kind)||a.gy!==i)continue;const l=hi(a.kind,a.rot);for(let c=0;c<l.w;c++)for(let u=0;u<l.d;u++)e.add((a.gx+c+200)*1e3+(a.gz+u+200))}const n=i+1,s=[],r=new Set;e.forEach(o=>r.add(o%1e3-200)),r.forEach(o=>{const a=[];e.forEach(c=>{c%1e3-200===o&&a.push(Math.floor(c/1e3)-200)}),a.sort((c,u)=>c-u);let l=0;for(;l<a.length;){const c=a[l],u=n&1;if((c-u&1)===0&&l+1<a.length&&a[l+1]===c+1){const h=Dd(c,n,o,0);h&&s.push(h.id),l+=2}else{const h=Tt({kind:"half",mat:A.mat,color:Zi(A.color,A.nextId),gx:c,gy:n,gz:o,pattern:A.pattern},!0);h&&s.push(h.id),l+=1}}}),s.length&&(Ti({t:"add",ids:s}),me("pop"),ns(),Mn("Another floor!"))}function jw(){A.rot=A.rot+1&3}function $w(){const i=sa.pop();if(!i){Mn("Nothing to undo");return}if(i.t==="add")for(let t=0;t<i.ids.length;t++){const e=A.pieces.find(n=>n.id===i.ids[t]);e&&(di(e),ts(e))}else if(i.t==="del")Kw(i.rows);else if(i.t==="edit"){const t=A.pieces.find(e=>e.id===i.id);t&&(t.color=i.color,t.pattern=i.pattern,t.cement=i.cement,t.cracked=i.cracked,es(t))}ns()}function Zw(){const i=s0();if(!i.length)return;Ti({t:"del",rows:i});const t=A.pieces.slice();for(let e=0;e<t.length;e++)di(t[e]),ts(t[e]);ns(),Mn("Cleared!")}function Kw(i){for(let t=0;t<i.length;t++){const e=i[t],n=bc({kind:Jm(e[0]|0),mat:t0(e[1]|0),color:e[2]|0,gx:e[3]|0,gy:e[4]|0,gz:e[5]|0,rot:e[6]|0,variant:e[7]|0,cement:e[8]|0,pattern:e[9]|0,ax:e[10]||0,ay:e[11]||0,az:e[12]||0,fuse:e[13]??-1});n&&Ra(n)}}function yo(i,t,e,n,s,r,o,a=-1,l=0){const c=n&1;let u=0;for(;u<e;){if(l>0&&u>=a&&u<a+l){u++;continue}const d=(u-c&1)===0,h=l>0&&u+1>=a&&u+1<a+l;if(d&&u+1<e&&!h){const f=o&&n>0&&n%3===2&&(u/2|0)%2===1;Tt(f?{kind:"window",mat:"glass",color:16777215,gx:i+u,gy:n,gz:t,rot:0}:{kind:"brick",mat:s,color:s==="brick"?Zi(r,u+n*13+t):r,gx:i+u,gy:n,gz:t,rot:0},!0),u+=2}else Tt({kind:"half",mat:s,color:r,gx:i+u,gy:n,gz:t},!0),u++}}function Mo(i,t,e,n,s,r,o){const a=n&1;let l=0;for(;l<e;)if((l-a&1)===0&&l+1<e){const u=o&&n>0&&n%3===1&&(l/2|0)%2===0;Tt(u?{kind:"window",mat:"glass",color:16777215,gx:i,gy:n,gz:t+l,rot:1}:{kind:"brick",mat:s,color:s==="brick"?Zi(r,l+n*9):r,gx:i,gy:n,gz:t+l,rot:1},!0),l+=2}else Tt({kind:"half",mat:s,color:r,gx:i,gy:n,gz:t+l},!0),l++}function D0(i){zh++;const t=A.pieces.length;i==="skyscraper"?Jw():i==="house"?Qw():i==="castle"?tb():i==="bridge"?eb():i==="rocket"&&nb(),zh--;const e=[];for(let n=t;n<A.pieces.length;n++)e.push(A.pieces[n].id);return e.length&&Ti({t:"add",ids:e}),Pd(),ns(),me("cheer"),Mn(i==="skyscraper"?"Skyscraper!":"Built!"),e.length>0}function Jw(){for(let r=0;r<20;r++){const o=r===0?"concrete":"brick",a=r===0?12040378:12865850,l=r<3?2:0;if(yo(-4,-3,8,r,o,a,r>0,3,l),yo(-4,2,8,r,o,a,r>0,-1,0),Mo(-4,-2,4,r,o,a,r>0),Mo(3,-2,4,r,o,a,!1),r>0&&r%5===4)for(let c=1;c<7;c+=2)for(let u=1;u<5;u+=2)Tt({kind:"slab",mat:"concrete",color:14275525,gx:-4+c,gy:r,gz:-3+u},!0)}Tt({kind:"door",mat:"wood",color:16777215,gx:-1,gy:0,gz:-3,rot:0},!0);for(let r=0;r<8;r+=2)for(let o=0;o<6;o+=2)Tt({kind:"roof",mat:"brick",color:11745579,gx:-4+r,gy:20,gz:-3+o},!0);Tt({kind:"column",mat:"steel",color:14016230,gx:-1,gy:21,gz:-1},!0),Tt({kind:"dish",color:16777215,gx:2,gy:21,gz:1,rot:0},!0)}function Qw(){for(let s=0;s<4;s++)yo(-3,-2,6,s,"brick",12865850,s===2,s<3?2:-1,s<3?2:0),yo(-3,2,6,s,"brick",12865850,s===2),Mo(-3,-1,3,s,"brick",12865850,!1),Mo(2,-1,3,s,"brick",12865850,s===2);Tt({kind:"door",mat:"wood",color:16777215,gx:-1,gy:0,gz:-2,rot:0},!0);for(let s=0;s<6;s+=2)for(let r=0;r<5;r+=2)s<5&&r<4&&Tt({kind:"roof",color:12597547,gx:-3+s,gy:4,gz:-2+r},!0);Tt({kind:"slab",mat:"wood",color:16774112,gx:-2,gy:0,gz:-1},!0),Tt({kind:"couch",color:16777215,gx:-2,gy:1,gz:0},!0),Tt({kind:"tv",color:16777215,gx:0,gy:1,gz:-1},!0),Tt({kind:"lamp",color:16777215,gx:-2,gy:1,gz:-1},!0),Tt({kind:"bed",color:16777215,gx:0,gy:1,gz:1},!0),Tt({kind:"chimney",color:16777215,gx:1,gy:5,gz:-1},!0),Tt({kind:"mailbox",color:16777215,gx:-5,gy:0,gz:-1},!0),Tt({kind:"fence",color:16777215,gx:-5,gy:0,gz:-4},!0),Tt({kind:"flower",color:16777215,gx:-4,gy:0,gz:-3},!0),Tt({kind:"tree",color:16777215,gx:4,gy:0,gz:-2},!0),Tt({kind:"solar",mat:"steel",color:16777215,gx:-1,gy:5,gz:0},!0),Tt({kind:"hydrant",mat:"steel",color:16777215,gx:-5,gy:0,gz:1},!0),Tt({kind:"pipe",mat:"steel",color:10134445,gx:-4,gy:0,gz:1},!0),Tt({kind:"pipe",mat:"steel",color:10134445,gx:-3,gy:0,gz:1},!0)}function tb(){for(let n=0;n<7;n++){const s=n===6;for(let r=0;r<10;r++)s&&r%2===0||n<3&&r===4||(Tt({kind:r%2===(n&1)?"brick":"half",mat:"brick",color:Zi(11028530,r+n),gx:-5+r,gy:n,gz:-5},!0),Tt({kind:r%2===(n&1)?"brick":"half",mat:"brick",color:Zi(11028530,r+n+3),gx:-5+r,gy:n,gz:4},!0));for(let r=1;r<9;r++)s&&r%2===0||(Tt({kind:"half",mat:"brick",color:Zi(11028530,r+n),gx:-5,gy:n,gz:-5+r},!0),Tt({kind:"half",mat:"brick",color:Zi(11028530,r+9),gx:4,gy:n,gz:-5+r},!0))}Tt({kind:"door",color:16777215,gx:-1,gy:0,gz:-5,rot:0},!0);for(const[n,s]of[[0,0],[8,0],[0,8],[8,8]]){for(let r=7;r<11;r++)Tt({kind:"brick",mat:"brick",color:9257008,gx:-5+n,gy:r,gz:-5+s},!0);Tt({kind:"flag",color:16777215,gx:-5+n,gy:11,gz:-5+s},!0)}}function eb(){for(let i=0;i<3;i++)for(let t=-1;t<=0;t++)Tt({kind:"brick",mat:"concrete",color:12040378,gx:-5+t,gy:i,gz:-1},!0),Tt({kind:"brick",mat:"concrete",color:12040378,gx:4+t,gy:i,gz:-1},!0);for(let i=-8;i<=6;i+=2)Tt({kind:"slab",mat:"wood",color:16774112,gx:i,gy:3,gz:-1},!0),Tt({kind:"beam",mat:"steel",color:14016230,gx:i,gy:3,gz:1,rot:0},!0);Tt({kind:"ramp",mat:"concrete",color:12040378,gx:-10,gy:2,gz:-1,rot:0},!0),Tt({kind:"ramp",mat:"concrete",color:12040378,gx:8,gy:2,gz:-1,rot:2},!0)}function nb(){for(let t=0;t<16;t++){const e=Math.floor(t/4),n=Math.max(2,8-e*2),s=-Math.floor(n/2),r=t%2?16053492:13777723;yo(s,s,n,t,"brick",r,!1),yo(s,s+n-1,n,t,"brick",r,!1),n>2&&(Mo(s,s+1,n-2,t,"brick",r,!1),Mo(s+n-1,s+1,n-2,t,"brick",r,!1)),t%3===2&&Tt({kind:"window",mat:"glass",color:16777215,gx:s+2,gy:t,gz:s,rot:0,variant:1},!0)}Tt({kind:"roof",color:16053492,gx:-1,gy:16,gz:-1},!0),Tt({kind:"column",mat:"steel",color:16053492,gx:0,gy:17,gz:0},!0),Tt({kind:"slab",mat:"steel",color:13777723,gx:-4,gy:1,gz:-1,rot:0},!0),Tt({kind:"slab",mat:"steel",color:13777723,gx:2,gy:1,gz:-1,rot:0},!0)}function Bh(i){for(let t=0;t<i.length;t++)Ra(i[t]);Pd(),Tc(),Ca()}class ai{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new M);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new M);const n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new ai);const n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],u=n[4],d=n[5],h=n[6],f=n[7],m=n[8],x=s[0],g=s[1],p=s[2],_=s[3],y=s[4],v=s[5],R=s[6],T=s[7],C=s[8];return r[0]=o*x+a*_+l*R,r[1]=o*g+a*y+l*T,r[2]=o*p+a*v+l*C,r[3]=c*x+u*_+d*R,r[4]=c*g+u*y+d*T,r[5]=c*p+u*v+d*C,r[6]=h*x+f*_+m*R,r[7]=h*g+f*y+m*T,r[8]=h*p+f*v+m*C,e}scale(t,e){e===void 0&&(e=new ai);const n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new M);const n=3,s=4,r=[];let o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3+4*0]=t.x,r[3+4*1]=t.y,r[3+4*2]=t.z;let l=3;const c=l;let u;const d=4;let h;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){u=d;do h=d-u,r[h+s*o]+=r[h+s*a];while(--u);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){const f=r[o+s*a]/r[o+s*o];u=d;do h=d-u,r[h+s*a]=h<=o?0:r[h+s*a]-r[h+s*o]*f;while(--u)}}while(--l);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";const e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new ai);const e=3,n=6,s=ib;let r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3+6*0]=1,s[3+6*1]=0,s[3+6*2]=0,s[4+6*0]=0,s[4+6*1]=1,s[4+6*2]=0,s[5+6*0]=0,s[5+6*1]=0,s[5+6*2]=1;let a=3;const l=a;let c;const u=n;let d;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=u;do d=u-c,s[d+n*r]+=s[d+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){const h=s[r+n*o]/s[r+n*r];c=u;do d=u-c,s[d+n*o]=d<=r?0:s[d+n*o]-s[d+n*r]*h;while(--c)}}while(--a);r=2;do{o=r-1;do{const h=s[r+n*o]/s[r+n*r];c=n;do d=n-c,s[d+n*o]=s[d+n*o]-s[d+n*r]*h;while(--c)}while(o--)}while(--r);r=2;do{const h=1/s[r+n*r];c=n;do d=n-c,s[d+n*r]=s[d+n*r]*h;while(--c)}while(r--);r=2;do{o=2;do{if(d=s[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,l=s+s,c=e*o,u=e*a,d=e*l,h=n*a,f=n*l,m=s*l,x=r*o,g=r*a,p=r*l,_=this.elements;return _[3*0+0]=1-(h+m),_[3*0+1]=u-p,_[3*0+2]=d+g,_[3*1+0]=u+p,_[3*1+1]=1-(c+m),_[3*1+2]=f-x,_[3*2+0]=d-g,_[3*2+1]=f+x,_[3*2+2]=1-(c+h),this}transpose(t){t===void 0&&(t=new ai);const e=this.elements,n=t.elements;let s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}}const ib=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class M{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new M);const n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*s,e.y=l*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new M(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new M(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ai([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){const r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new M);const e=this.x,n=this.y,s=this.z;let r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new M);const n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new M),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new M),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new M),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const s=sb,r=1/n;s.set(this.x*r,this.y*r,this.z*r);const o=rb;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Lp),Lp.almostEquals(t,e)}clone(){return new M(this.x,this.y,this.z)}}M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);const sb=new M,rb=new M,Lp=new M;class Pn{constructor(t){t===void 0&&(t={}),this.lowerBound=new M,this.upperBound=new M,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){const r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Ip),c=Ip),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Pn().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,l){const c=this.lowerBound,u=this.upperBound;t.copy(c),e.set(u.x,c.y,c.z),n.set(u.x,u.y,c.z),s.set(c.x,u.y,u.z),r.set(u.x,c.y,u.z),o.set(c.x,u.y,c.z),a.set(c.x,c.y,u.z),l.copy(u)}toLocalFrame(t,e){const n=Dp,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(s,r,o,a,l,c,u,d);for(let h=0;h!==8;h++){const f=n[h];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Dp,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(s,r,o,a,l,c,u,d);for(let h=0;h!==8;h++){const f=n[h];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,u=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,h=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,u)),Math.min(d,h)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,u)),Math.max(d,h));return!(m<0||f>m)}}const Ip=new M,Dp=[new M,new M,new M,new M,new M,new M,new M,new M];class Up{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){const r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){const o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class U0{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}}class Ce{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new M),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=ob,s=ab;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Ce);const n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,u=t.w;return e.x=n*u+o*a+s*c-r*l,e.y=s*u+o*l+r*a-n*c,e.z=r*u+o*c+n*l-s*a,e.w=o*u-n*a-s*l-r*c,e}inverse(t){t===void 0&&(t=new Ce);const e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);const o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new Ce),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new M);const n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,u=c*n+a*r-l*s,d=c*s+l*n-o*r,h=c*r+o*s-a*n,f=-o*n-a*s-l*r;return e.x=u*c+f*-o+d*-l-h*-a,e.y=d*c+f*-a+h*-o-u*-l,e.z=h*c+f*-l+u*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const u=o*a+l*c;if(u>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),u<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){const d=o*o,h=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*h-2*f),s=Math.asin(2*u),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");const r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),u=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a-l*c*u):s==="YXZ"?(this.x=l*o*a+r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a+l*c*u):s==="ZXY"?(this.x=l*o*a-r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a-l*c*u):s==="ZYX"?(this.x=l*o*a-r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a+l*c*u):s==="YZX"?(this.x=l*o*a+r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a-l*c*u):s==="XZY"&&(this.x=l*o*a-r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a+l*c*u),this}clone(){return new Ce(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Ce);const s=this.x,r=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,u=t.z,d=t.w,h,f,m,x,g;return f=s*l+r*c+o*u+a*d,f<0&&(f=-f,l=-l,c=-c,u=-u,d=-d),1-f>1e-6?(h=Math.acos(f),m=Math.sin(h),x=Math.sin((1-e)*h)/m,g=Math.sin(e*h)/m):(x=1-e,g=e),n.x=x*s+g*l,n.y=x*r+g*c,n.z=x*o+g*u,n.w=x*a+g*d,n}integrate(t,e,n,s){s===void 0&&(s=new Ce);const r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,u=this.z,d=this.w,h=e*.5;return s.x+=h*(r*d+o*u-a*c),s.y+=h*(o*d+a*l-r*u),s.z+=h*(a*d+r*c-o*l),s.w+=h*(-r*l-o*c-a*u),s}}const ob=new M,ab=new M,lb={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class gt{constructor(t){t===void 0&&(t={}),this.id=gt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}gt.idCounter=0;gt.types=lb;class re{constructor(t){t===void 0&&(t={}),this.position=new M,this.quaternion=new Ce,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return re.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return re.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new M),n.vsub(t,s),e.conjugate(Np),Np.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new M),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new M),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new M),e.w*=-1,e.vmult(n,s),e.w*=-1,s}}const Np=new Ce;class ra extends gt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:gt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const s=new M;for(let r=0;r!==t.length;r++){const o=t[r],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],s),s.normalize();let u=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(s)||n[d].almostEquals(s)){u=!0;break}u||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);const e=this.faceNormals[t]||new M;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];ra.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){const r=new M,o=new M;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,l,c){const u=new M;let d=-1,h=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){u.copy(n.faceNormals[m]),r.vmult(u,u);const x=u.dot(o);x>h&&(h=x,d=m)}const f=[];for(let m=0;m<n.faces[d].length;m++){const x=n.vertices[n.faces[d][m]],g=new M;g.copy(x),r.vmult(g,g),s.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,s,r,o,a,l){const c=new M,u=new M,d=new M,h=new M,f=new M,m=new M;let x=Number.MAX_VALUE;const g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],c);const _=g.testSepAxis(c,t,e,n,s,r);if(_===!1)return!1;_<x&&(x=_,o.copy(c))}else{const p=a?a.length:g.faces.length;for(let _=0;_<p;_++){const y=a?a[_]:_;c.copy(g.faceNormals[y]),n.vmult(c,c);const v=g.testSepAxis(c,t,e,n,s,r);if(v===!1)return!1;v<x&&(x=v,o.copy(c))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],u);const _=g.testSepAxis(u,t,e,n,s,r);if(_===!1)return!1;_<x&&(x=_,o.copy(u))}else{const p=l?l.length:t.faces.length;for(let _=0;_<p;_++){const y=l?l[_]:_;u.copy(t.faceNormals[y]),r.vmult(u,u);const v=g.testSepAxis(u,t,e,n,s,r);if(v===!1)return!1;v<x&&(x=v,o.copy(u))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],h);for(let _=0;_!==t.uniqueEdges.length;_++)if(r.vmult(t.uniqueEdges[_],f),h.cross(f,m),!m.almostZero()){m.normalize();const y=g.testSepAxis(m,t,e,n,s,r);if(y===!1)return!1;y<x&&(x=y,o.copy(m))}}return s.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){const a=this;ra.project(a,t,n,s,wu),ra.project(e,t,r,o,bu);const l=wu[0],c=wu[1],u=bu[0],d=bu[1];if(l<d||u<c)return!1;const h=l-d,f=u-c;return h<f?h:f}calculateLocalInertia(t,e){const n=new M,s=new M;this.computeLocalAABB(s,n);const r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){const l=new M,c=new M,u=new M,d=new M,h=new M,f=new M,m=new M,x=new M,g=this,p=[],_=s,y=p;let v=-1,R=Number.MAX_VALUE;for(let w=0;w<g.faces.length;w++){l.copy(g.faceNormals[w]),n.vmult(l,l);const L=l.dot(t);L<R&&(R=L,v=w)}if(v<0)return;const T=g.faces[v];T.connectedFaces=[];for(let w=0;w<g.faces.length;w++)for(let L=0;L<g.faces[w].length;L++)T.indexOf(g.faces[w][L])!==-1&&w!==v&&T.connectedFaces.indexOf(w)===-1&&T.connectedFaces.push(w);const C=T.length;for(let w=0;w<C;w++){const L=g.vertices[T[w]],G=g.vertices[T[(w+1)%C]];L.vsub(G,c),u.copy(c),n.vmult(u,u),e.vadd(u,u),d.copy(this.faceNormals[v]),n.vmult(d,d),e.vadd(d,d),u.cross(d,h),h.negate(h),f.copy(L),n.vmult(f,f),e.vadd(f,f);const D=T.connectedFaces[w];m.copy(this.faceNormals[D]);const N=this.getPlaneConstantOfFace(D);x.copy(m),n.vmult(x,x);const F=N-x.dot(e);for(this.clipFaceAgainstPlane(_,y,x,F);_.length;)_.shift();for(;y.length;)_.push(y.shift())}m.copy(this.faceNormals[v]);const I=this.getPlaneConstantOfFace(v);x.copy(m),n.vmult(x,x);const S=I-x.dot(e);for(let w=0;w<_.length;w++){let L=x.dot(_[w])+S;if(L<=r&&(console.log(`clamped: depth=${L} to minDist=${r}`),L=r),L<=o){const G=_[w];if(L<=1e-6){const D={point:G,normal:x,depth:L};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+s;for(let u=0;u<a;u++){if(c=t[u],o=n.dot(c)+s,r<0)if(o<0){const d=new M;d.copy(c),e.push(d)}else{const d=new M;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){const d=new M;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);const n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){const r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new M);const n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){const r=this.vertices;let o,a,l,c,u,d,h=new M;for(let f=0;f<r.length;f++){h.copy(r[f]),e.vmult(h,h),t.vadd(h,h);const m=h;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(u===void 0||m.y>u)&&(u=m.y),(l===void 0||m.z<l)&&(l=m.z),(d===void 0||m.z>d)&&(d=m.z)}n.set(o,a,l),s.set(c,u,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new M);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){const o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){const o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){const o=s[r];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,s=this.faceNormals,r=new M;this.getAveragePointLocal(r);for(let o=0;o<this.faces.length;o++){let a=s[o];const l=e[n[o][0]],c=new M;t.vsub(l,c);const u=a.dot(c),d=new M;r.vsub(l,d);const h=a.dot(d);if(u<0&&h>0||u>0&&h<0)return!1}return-1}static project(t,e,n,s,r){const o=t.vertices.length,a=cb;let l=0,c=0;const u=ub,d=t.vertices;u.setZero(),re.vectorToLocalFrame(n,s,e,a),re.pointToLocalFrame(n,s,u,u);const h=u.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){const m=d[f].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=h,l-=h,c>l){const f=c;c=l,l=f}r[0]=l,r[1]=c}}const wu=[],bu=[];new M;const cb=new M,ub=new M;class Da extends gt{constructor(t){super({type:gt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=M,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new ra({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new M),Da.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){const n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)fs.set(r[o][0],r[o][1],r[o][2]),e.vmult(fs,fs),t.vadd(fs,fs),n(fs.x,fs.y,fs.z)}calculateWorldAABB(t,e,n,s){const r=this.halfExtents;pi[0].set(r.x,r.y,r.z),pi[1].set(-r.x,r.y,r.z),pi[2].set(-r.x,-r.y,r.z),pi[3].set(-r.x,-r.y,-r.z),pi[4].set(r.x,-r.y,-r.z),pi[5].set(r.x,r.y,-r.z),pi[6].set(-r.x,r.y,-r.z),pi[7].set(r.x,-r.y,r.z);const o=pi[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=pi[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,u=l.y,d=l.z;c>s.x&&(s.x=c),u>s.y&&(s.y=u),d>s.z&&(s.z=d),c<n.x&&(n.x=c),u<n.y&&(n.y=u),d<n.z&&(n.z=d)}}}const fs=new M,pi=[new M,new M,new M,new M,new M,new M,new M,new M],Nd={DYNAMIC:1,STATIC:2,KINEMATIC:4},zd={AWAKE:0,SLEEPY:1,SLEEPING:2};class ct extends U0{constructor(t){t===void 0&&(t={}),super(),this.id=ct.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new M,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new M,this.force=new M;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?ct.STATIC:ct.DYNAMIC,typeof t.type==typeof ct.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=ct.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new Ce,this.initQuaternion=new Ce,this.previousQuaternion=new Ce,this.interpolatedQuaternion=new Ce,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new M,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new ai,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new ai,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new M(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new M(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Pn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=ct.AWAKE,this.wakeUpAfterNarrowphase=!1,t===ct.SLEEPING&&this.dispatchEvent(ct.wakeupEvent)}sleep(){this.sleepState=ct.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===ct.AWAKE&&n<s?(this.sleepState=ct.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(ct.sleepyEvent)):e===ct.SLEEPY&&n>s?this.wakeUp():e===ct.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(ct.sleepEvent))}}updateSolveMassProperties(){this.sleepState===ct.SLEEPING||this.type===ct.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new M),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new M),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}addShape(t,e,n){const s=new M,r=new Ce;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let s=0;for(let r=0;r!==n;r++){const o=t[r];o.updateBoundingSphereRadius();const a=e[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=hb,o=db,a=this.quaternion,l=this.aabb,c=fb;for(let u=0;u!==s;u++){const d=t[u];a.vmult(e[u],r),r.vadd(this.position,r),a.mult(n[u],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),u===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=pb,s=mb;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new M),this.type!==ct.DYNAMIC)return;this.sleepState===ct.SLEEPING&&this.wakeUp();const n=gb;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new M),this.type!==ct.DYNAMIC)return;const n=xb,s=vb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===ct.DYNAMIC&&(this.sleepState===ct.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new M),this.type!==ct.DYNAMIC)return;this.sleepState===ct.SLEEPING&&this.wakeUp();const n=e,s=_b;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);const r=yb;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new M),this.type!==ct.DYNAMIC)return;const n=Mb,s=wb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){const t=bb;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Da.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new M;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===ct.DYNAMIC||this.type===ct.KINEMATIC)||this.sleepState===ct.SLEEPING)return;const s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,u=this.invMass,d=this.invInertiaWorld,h=this.linearFactor,f=u*t;s.x+=a.x*f*h.x,s.y+=a.y*f*h.y,s.z+=a.z*f*h.z;const m=d.elements,x=this.angularFactor,g=l.x*x.x,p=l.y*x.y,_=l.z*x.z;r.x+=t*(m[0]*g+m[1]*p+m[2]*_),r.y+=t*(m[3]*g+m[4]*p+m[5]*_),r.z+=t*(m[6]*g+m[7]*p+m[8]*_),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}ct.idCounter=0;ct.COLLIDE_EVENT_NAME="collide";ct.DYNAMIC=Nd.DYNAMIC;ct.STATIC=Nd.STATIC;ct.KINEMATIC=Nd.KINEMATIC;ct.AWAKE=zd.AWAKE;ct.SLEEPY=zd.SLEEPY;ct.SLEEPING=zd.SLEEPING;ct.wakeupEvent={type:"wakeup"};ct.sleepyEvent={type:"sleepy"};ct.sleepEvent={type:"sleep"};const hb=new M,db=new Ce,fb=new Pn,pb=new ai,mb=new ai;new ai;const gb=new M,xb=new M,vb=new M,_b=new M,yb=new M,Mb=new M,wb=new M,bb=new M;class N0{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&ct.STATIC||t.sleepState===ct.SLEEPING)&&(e.type&ct.STATIC||e.sleepState===ct.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){const r=Sb;e.position.vsub(t.position,r);const o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){const n=Eb,s=Tb,r=Ab,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=s[a].id,c=r[a].id,u=l<c?`${l},${c}`:`${c},${l}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(s[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new M;t.position.vsub(e.position,n);const s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const Sb=new M;new M;new Ce;new M;const Eb={keys:[]},Tb=[],Ab=[];new M;new M;new M;class Cb extends N0{constructor(){super()}collisionPairs(t,e,n){const s=t.bodies,r=s.length;let o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){const r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}}class Ql{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}}let z0,F0,B0,O0,k0,H0,G0;const Fd={CLOSEST:1,ANY:2,ALL:4};z0=gt.types.SPHERE;F0=gt.types.PLANE;B0=gt.types.BOX;O0=gt.types.CYLINDER;k0=gt.types.CONVEXPOLYHEDRON;H0=gt.types.HEIGHTFIELD;G0=gt.types.TRIMESH;class Be{get[z0](){return this._intersectSphere}get[F0](){return this._intersectPlane}get[B0](){return this._intersectBox}get[O0](){return this._intersectConvex}get[k0](){return this._intersectConvex}get[H0](){return this._intersectHeightfield}get[G0](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new M),e===void 0&&(e=new M),this.from=t.clone(),this.to=e.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Be.ANY,this.result=new Ql,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Be.ANY,this.result=e.result||new Ql,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(zp),Su.length=0,t.broadphase.aabbQuery(t,zp,Su),this.intersectBodies(Su),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;const s=Rb,r=Pb;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(l,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){const r=this.from;if(Wb(r,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){const o=this.from,a=this.to,l=this.direction,c=new M(0,0,1);e.vmult(c,c);const u=new M;o.vsub(n,u);const d=u.dot(c);a.vsub(n,u);const h=u.dot(c);if(d*h>0||o.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const m=new M,x=new M,g=new M;o.vsub(n,m);const p=-c.dot(m)/f;l.scale(p,x),o.vadd(x,g),this.reportIntersection(c,g,r,s,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;const o=Lb;o.from.copy(this.from),o.to.copy(this.to),re.pointToLocalFrame(n,e,o.from,o.from),re.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=Ib;let l,c,u,d;l=c=0,u=d=t.data.length-1;const h=new Pn;o.getAABB(h),t.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),u=Math.min(u,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<u;f++)for(let m=c;m<d;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,h),!!h.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),re.pointToWorldFrame(n,e,t.pillarOffset,_l),this._intersectConvex(t.pillarConvex,e,_l,s,r,Fp),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),re.pointToWorldFrame(n,e,t.pillarOffset,_l),this._intersectConvex(t.pillarConvex,e,_l,s,r,Fp)}}}_intersectSphere(t,e,n,s,r){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,u=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,h=u**2-4*c*d,f=Db,m=Ub;if(!(h<0))if(h===0)o.lerp(a,h,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,s,-1);else{const x=(-u-Math.sqrt(h))/(2*c),g=(-u+Math.sqrt(h))/(2*c);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,s,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){const a=Nb,l=Bp,c=o&&o.faceList||null,u=t.faces,d=t.vertices,h=t.faceNormals,f=this.direction,m=this.from,x=this.to,g=m.distanceTo(x),p=c?c.length:u.length,_=this.result;for(let y=0;!_.shouldStop&&y<p;y++){const v=c?c[y]:y,R=u[v],T=h[v],C=e,I=n;l.copy(d[R[0]]),C.vmult(l,l),l.vadd(I,l),l.vsub(m,l),C.vmult(T,a);const S=f.dot(a);if(Math.abs(S)<this.precision)continue;const w=a.dot(l)/S;if(!(w<0)){f.scale(w,pn),pn.vadd(m,pn),ei.copy(d[R[0]]),C.vmult(ei,ei),I.vadd(ei,ei);for(let L=1;!_.shouldStop&&L<R.length-1;L++){mi.copy(d[R[L]]),gi.copy(d[R[L+1]]),C.vmult(mi,mi),C.vmult(gi,gi),I.vadd(mi,mi),I.vadd(gi,gi);const G=pn.distanceTo(m);!(Be.pointInTriangle(pn,ei,mi,gi)||Be.pointInTriangle(pn,mi,ei,gi))||G>g||this.reportIntersection(a,pn,r,s,v)}}}}_intersectTrimesh(t,e,n,s,r,o){const a=zb,l=Gb,c=Vb,u=Bp,d=Fb,h=Bb,f=Ob,m=Hb,x=kb,g=t.indices;t.vertices;const p=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),re.vectorToLocalFrame(n,e,y,d),re.pointToLocalFrame(n,e,p,h),re.pointToLocalFrame(n,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,h.x*=t.scale.x,h.y*=t.scale.y,h.z*=t.scale.z,f.vsub(h,d),d.normalize();const v=h.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,T=l.length;!this.result.shouldStop&&R!==T;R++){const C=l[R];t.getNormal(C,a),t.getVertex(g[C*3],ei),ei.vsub(h,u);const I=d.dot(a),S=a.dot(u)/I;if(S<0)continue;d.scale(S,pn),pn.vadd(h,pn),t.getVertex(g[C*3+1],mi),t.getVertex(g[C*3+2],gi);const w=pn.distanceSquared(h);!(Be.pointInTriangle(pn,mi,ei,gi)||Be.pointInTriangle(pn,ei,mi,gi))||w>v||(re.vectorToWorldFrame(e,a,x),re.pointToWorldFrame(n,e,pn,m),this.reportIntersection(x,m,r,s,C))}l.length=0}reportIntersection(t,e,n,s,r){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case Be.ALL:this.hasHit=!0,c.set(o,a,t,e,n,s,l),c.hasHit=!0,this.callback(c);break;case Be.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l));break;case Be.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,nr),n.vsub(e,Ho),t.vsub(e,Eu);const r=nr.dot(nr),o=nr.dot(Ho),a=nr.dot(Eu),l=Ho.dot(Ho),c=Ho.dot(Eu);let u,d;return(u=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&u+d<r*l-o*o}}Be.CLOSEST=Fd.CLOSEST;Be.ANY=Fd.ANY;Be.ALL=Fd.ALL;const zp=new Pn,Su=[],Ho=new M,Eu=new M,Rb=new M,Pb=new Ce,pn=new M,ei=new M,mi=new M,gi=new M;new M;new Ql;const Fp={faceList:[0]},_l=new M,Lb=new Be,Ib=[],Db=new M,Ub=new M,Nb=new M;new M;new M;const Bp=new M,zb=new M,Fb=new M,Bb=new M,Ob=new M,kb=new M,Hb=new M;new Pn;const Gb=[],Vb=new re,nr=new M,yl=new M;function Wb(i,t,e){e.vsub(i,nr);const n=nr.dot(t);return t.scale(n,yl),yl.vadd(i,yl),e.distanceTo(yl)}class qr extends N0{static checkBounds(t,e,n){let s,r;n===0?(s=t.position.x,r=e.position.x):n===1?(s=t.position.y,r=e.position.y):n===2&&(s=t.position.z,r=e.position.z);const o=t.boundingRadius,a=e.boundingRadius,l=s+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const s=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const s=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const s=t[e];let r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=s}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const s=e.indexOf(n.body);s!==-1&&e.splice(s,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const s=this.axisList,r=s.length,o=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){const c=s[a];for(l=a+1;l<r;l++){const u=s[l];if(this.needBroadphaseCollision(c,u)){if(!qr.checkBounds(c,u,o))break;this.intersectionTest(c,u,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let s=0;s!==n;s++){const r=t[s];r.aabbNeedsUpdate&&r.updateAABB()}e===0?qr.insertionSortX(t):e===1?qr.insertionSortY(t):e===2&&qr.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,s=0,r=0,o=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const m=a[f],x=m.position.x;t+=x,e+=x*x;const g=m.position.y;n+=g,s+=g*g;const p=m.position.z;r+=p,o+=p*p}const u=e-t*t*c,d=s-n*n*c,h=o-r*r*c;u>d?u>h?this.axisIndex=0:this.axisIndex=2:d>h?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const s=this.axisIndex;let r="x";s===1&&(r="y"),s===2&&(r="z");const o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){const l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}}class V0{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class Ua{constructor(t,e,n){n===void 0&&(n={}),n=V0.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=Ua.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){const t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){const t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}}Ua.idCounter=0;class Op{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class To{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=To.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Op,this.jacobianElementB=new Op,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){const s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,u=s.invMassSolve;return r.scale(c,kp),a.scale(u,Hp),n.invInertiaWorldSolve.vmult(o,Gp),s.invInertiaWorldSolve.vmult(l,Vp),t.multiplyVectors(kp,Gp)+e.multiplyVectors(Hp,Vp)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve;let c=r+o;return a.vmult(t.rotational,Ml),c+=Ml.dot(t.rotational),l.vmult(e.rotational,Ml),c+=Ml.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=qb;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}To.idCounter=0;const kp=new M,Hp=new M,Gp=new M,Vp=new M,Ml=new M,qb=new M;class oa extends To{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(t){const e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Xb,c=Yb,u=s.velocity,d=s.angularVelocity;s.force,s.torque;const h=r.velocity,f=r.angularVelocity;r.force,r.torque;const m=jb,x=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;o.cross(p,l),a.cross(p,c),p.negate(x.spatial),l.negate(x.rotational),g.spatial.copy(p),g.rotational.copy(c),m.copy(r.position),m.vadd(a,m),m.vsub(s.position,m),m.vsub(o,m);const _=p.dot(m),y=this.restitution+1,v=y*h.dot(p)-y*u.dot(p)+f.dot(c)-d.dot(l),R=this.computeGiMf();return-_*e-v*n-t*R}getImpactVelocityAlongNormal(){const t=$b,e=Zb,n=Kb,s=Jb,r=Qb;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}}const Xb=new M,Yb=new M,jb=new M,$b=new M,Zb=new M,Kb=new M,Jb=new M,Qb=new M;class tS extends Ua{constructor(t,e,n,s,r){e===void 0&&(e=new M),s===void 0&&(s=new M),r===void 0&&(r=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=s.clone();const o=this.equationX=new oa(t,n),a=this.equationY=new oa(t,n),l=this.equationZ=new oa(t,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-r,o.maxForce=a.maxForce=l.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){const t=this.bodyA,e=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}}new M;new M;class Tu extends To{constructor(t,e,n){n===void 0&&(n={});const s=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-s,s),this.axisA=n.axisA?n.axisA.clone():new M(1,0,0),this.axisB=n.axisB?n.axisB.clone():new M(0,1,0),this.maxAngle=Math.PI/2}computeB(t){const e=this.a,n=this.b,s=this.axisA,r=this.axisB,o=eS,a=nS,l=this.jacobianElementA,c=this.jacobianElementB;s.cross(r,o),r.cross(s,a),l.rotational.copy(a),c.rotational.copy(o);const u=Math.cos(this.maxAngle)-s.dot(r),d=this.computeGW(),h=this.computeGiMf();return-u*e-d*n-t*h}}const eS=new M,nS=new M;new M;new M;class iS extends Ua{constructor(t,e,n,s){s===void 0&&(s=1e6),super(t,e),typeof n>"u"&&(n=t.position.distanceTo(e.position)),this.distance=n;const r=this.distanceEquation=new oa(t,e);this.equations.push(r),r.minForce=-s,r.maxForce=s}update(){const t=this.bodyA,e=this.bodyB,n=this.distanceEquation,s=this.distance*.5,r=n.ni;e.position.vsub(t.position,r),r.normalize(),r.scale(s,n.ri),r.scale(-s,n.rj)}}class sS extends tS{constructor(t,e,n){n===void 0&&(n={});const s=typeof n.maxForce<"u"?n.maxForce:1e6,r=new M,o=new M,a=new M;t.position.vadd(e.position,a),a.scale(.5,a),e.pointToLocalFrame(a,o),t.pointToLocalFrame(a,r),super(t,r,e,o,s),this.xA=t.vectorToLocalFrame(M.UNIT_X),this.xB=e.vectorToLocalFrame(M.UNIT_X),this.yA=t.vectorToLocalFrame(M.UNIT_Y),this.yB=e.vectorToLocalFrame(M.UNIT_Y),this.zA=t.vectorToLocalFrame(M.UNIT_Z),this.zB=e.vectorToLocalFrame(M.UNIT_Z);const l=this.rotationalEquation1=new Tu(t,e,n),c=this.rotationalEquation2=new Tu(t,e,n),u=this.rotationalEquation3=new Tu(t,e,n);this.equations.push(l,c,u)}update(){const t=this.bodyA,e=this.bodyB;this.motorEquation;const n=this.rotationalEquation1,s=this.rotationalEquation2,r=this.rotationalEquation3;super.update(),t.vectorToWorldFrame(this.xA,n.axisA),e.vectorToWorldFrame(this.yB,n.axisB),t.vectorToWorldFrame(this.yA,s.axisA),e.vectorToWorldFrame(this.zB,s.axisB),t.vectorToWorldFrame(this.zA,r.axisA),e.vectorToWorldFrame(this.xB,r.axisB)}}new M;new M;new M;new M;class Wp extends To{constructor(t,e,n){super(t,e,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,s=this.rj,r=rS,o=oS,a=this.t;n.cross(a,r),s.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const u=this.computeGW(),d=this.computeGiMf();return-u*e-t*d}}const rS=new M,oS=new M;class Ac{constructor(t,e,n){n=V0.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Ac.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}Ac.idCounter=0;class Cc{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=Cc.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}Cc.idCounter=0;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new Be;new M;new M;new M;new M(1,0,0),new M(0,1,0),new M(0,0,1);new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;class qp extends gt{constructor(t){if(super({type:gt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new M);const n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,s){const r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){const l=o[a];n[l]=t[l]-r,s[l]=t[l]+r}}}new M;new M;new M;new M;new M;new M;new M;new M;new M;class aS extends gt{constructor(){super({type:gt.types.PLANE}),this.worldNormal=new M,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){zi.set(0,0,1),e.vmult(zi,zi);const r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),zi.x===1?s.x=t.x:zi.x===-1&&(n.x=t.x),zi.y===1?s.y=t.y:zi.y===-1&&(n.y=t.y),zi.z===1?s.z=t.z:zi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const zi=new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new Pn;new M;new Pn;new M;new M;new M;new M;new M;new M;new M;new Pn;new M;new re;new Pn;class lS{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class cS extends lS{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,u=t;let d,h,f,m,x,g;if(a!==0)for(let v=0;v!==c;v++)l[v].updateSolveMassProperties();const p=hS,_=dS,y=uS;p.length=a,_.length=a,y.length=a;for(let v=0;v!==a;v++){const R=o[v];y[v]=0,_[v]=R.computeB(u),p[v]=1/R.computeC()}if(a!==0){for(let T=0;T!==c;T++){const C=l[T],I=C.vlambda,S=C.wlambda;I.set(0,0,0),S.set(0,0,0)}for(n=0;n!==s;n++){m=0;for(let T=0;T!==a;T++){const C=o[T];d=_[T],h=p[T],g=y[T],x=C.computeGWlambda(),f=h*(d-x-C.eps*g),g+f<C.minForce?f=C.minForce-g:g+f>C.maxForce&&(f=C.maxForce-g),y[T]+=f,m+=f>0?f:-f,C.addToWlambda(f)}if(m*m<r)break}for(let T=0;T!==c;T++){const C=l[T],I=C.velocity,S=C.angularVelocity;C.vlambda.vmul(C.linearFactor,C.vlambda),I.vadd(C.vlambda,I),C.wlambda.vmul(C.angularFactor,C.wlambda),S.vadd(C.wlambda,S)}let v=o.length;const R=1/u;for(;v--;)o[v].multiplier=y[v]*R}return n}}const uS=[],hS=[],dS=[];class fS{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class pS extends fS{constructor(){super(...arguments),this.type=M}constructObject(){return new M}}const ye={sphereSphere:gt.types.SPHERE,spherePlane:gt.types.SPHERE|gt.types.PLANE,boxBox:gt.types.BOX|gt.types.BOX,sphereBox:gt.types.SPHERE|gt.types.BOX,planeBox:gt.types.PLANE|gt.types.BOX,convexConvex:gt.types.CONVEXPOLYHEDRON,sphereConvex:gt.types.SPHERE|gt.types.CONVEXPOLYHEDRON,planeConvex:gt.types.PLANE|gt.types.CONVEXPOLYHEDRON,boxConvex:gt.types.BOX|gt.types.CONVEXPOLYHEDRON,sphereHeightfield:gt.types.SPHERE|gt.types.HEIGHTFIELD,boxHeightfield:gt.types.BOX|gt.types.HEIGHTFIELD,convexHeightfield:gt.types.CONVEXPOLYHEDRON|gt.types.HEIGHTFIELD,sphereParticle:gt.types.PARTICLE|gt.types.SPHERE,planeParticle:gt.types.PLANE|gt.types.PARTICLE,boxParticle:gt.types.BOX|gt.types.PARTICLE,convexParticle:gt.types.PARTICLE|gt.types.CONVEXPOLYHEDRON,cylinderCylinder:gt.types.CYLINDER,sphereCylinder:gt.types.SPHERE|gt.types.CYLINDER,planeCylinder:gt.types.PLANE|gt.types.CYLINDER,boxCylinder:gt.types.BOX|gt.types.CYLINDER,convexCylinder:gt.types.CONVEXPOLYHEDRON|gt.types.CYLINDER,heightfieldCylinder:gt.types.HEIGHTFIELD|gt.types.CYLINDER,particleCylinder:gt.types.PARTICLE|gt.types.CYLINDER,sphereTrimesh:gt.types.SPHERE|gt.types.TRIMESH,planeTrimesh:gt.types.PLANE|gt.types.TRIMESH};class mS{get[ye.sphereSphere](){return this.sphereSphere}get[ye.spherePlane](){return this.spherePlane}get[ye.boxBox](){return this.boxBox}get[ye.sphereBox](){return this.sphereBox}get[ye.planeBox](){return this.planeBox}get[ye.convexConvex](){return this.convexConvex}get[ye.sphereConvex](){return this.sphereConvex}get[ye.planeConvex](){return this.planeConvex}get[ye.boxConvex](){return this.boxConvex}get[ye.sphereHeightfield](){return this.sphereHeightfield}get[ye.boxHeightfield](){return this.boxHeightfield}get[ye.convexHeightfield](){return this.convexHeightfield}get[ye.sphereParticle](){return this.sphereParticle}get[ye.planeParticle](){return this.planeParticle}get[ye.boxParticle](){return this.boxParticle}get[ye.convexParticle](){return this.convexParticle}get[ye.cylinderCylinder](){return this.convexConvex}get[ye.sphereCylinder](){return this.sphereConvex}get[ye.planeCylinder](){return this.planeConvex}get[ye.boxCylinder](){return this.boxConvex}get[ye.convexCylinder](){return this.convexConvex}get[ye.heightfieldCylinder](){return this.heightfieldCylinder}get[ye.particleCylinder](){return this.particleCylinder}get[ye.sphereTrimesh](){return this.sphereTrimesh}get[ye.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new pS,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new oa(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,u=s.material||e.material;return c&&u&&c.restitution>=0&&u.restitution>=0&&(a.restitution=c.restitution*u.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){const n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const u=r.material||n.material,d=o.material||s.material;if(u&&d&&u.friction>=0&&d.friction>=0&&(c=u.friction*d.friction),c>0){const h=c*(a.frictionGravity||a.gravity).length();let f=n.invMass+s.invMass;f>0&&(f=1/f);const m=this.frictionEquationPool,x=m.length?m.pop():new Wp(n,s,h*f),g=m.length?m.pop():new Wp(n,s,h*f);return x.bi=g.bi=n,x.bj=g.bj=s,x.minForce=g.minForce=-h*f,x.maxForce=g.maxForce=h*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Zs.setZero(),zr.setZero(),Fr.setZero();const r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Zs.vadd(e.ni,Zs),zr.vadd(e.ri,zr),Fr.vadd(e.rj,Fr)):(Zs.vsub(e.ni,Zs),zr.vadd(e.rj,zr),Fr.vadd(e.ri,Fr));const o=1/t;zr.scale(o,n.ri),Fr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Zs.normalize(),Zs.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;const l=vS,c=_S,u=gS,d=xS;for(let h=0,f=t.length;h!==f;h++){const m=t[h],x=e[h];let g=null;m.material&&x.material&&(g=n.getContactMaterial(m.material,x.material)||null);const p=m.type&ct.KINEMATIC&&x.type&ct.STATIC||m.type&ct.STATIC&&x.type&ct.KINEMATIC||m.type&ct.KINEMATIC&&x.type&ct.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],l),m.quaternion.vmult(m.shapeOffsets[_],u),u.vadd(m.position,u);const y=m.shapes[_];for(let v=0;v<x.shapes.length;v++){x.quaternion.mult(x.shapeOrientations[v],c),x.quaternion.vmult(x.shapeOffsets[v],d),d.vadd(x.position,d);const R=x.shapes[v];if(!(y.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&y.collisionFilterGroup)||u.distanceTo(d)>y.boundingSphereRadius+R.boundingSphereRadius)continue;let T=null;y.material&&R.material&&(T=n.getContactMaterial(y.material,R.material)||null),this.currentContactMaterial=T||g||n.defaultContactMaterial;const C=y.type|R.type,I=this[C];if(I){let S=!1;y.type<R.type?S=I.call(this,y,R,u,d,l,c,m,x,y,R,p):S=I.call(this,R,y,d,u,c,l,x,m,y,R,p),S&&p&&(n.shapeOverlapKeeper.set(y.id,R.id),n.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,n,s,r,o,a,l,c,u,d){if(d)return n.distanceSquared(s)<(t.radius+e.radius)**2;const h=this.createContactEquation(a,l,t,e,c,u);s.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(t.radius,h.ri),h.rj.scale(-e.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(s,h.rj),h.rj.vsub(l.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,l,c,u,d){const h=this.createContactEquation(a,l,t,e,c,u);if(h.ni.set(0,0,1),o.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(t.radius,h.ri),n.vsub(s,wl),h.ni.scale(h.ni.dot(wl),Xp),wl.vsub(Xp,h.rj),-wl.dot(h.ni)<=t.radius){if(d)return!0;const f=h.ri,m=h.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(s,m),m.vsub(l.position,m),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,d)}sphereBox(t,e,n,s,r,o,a,l,c,u,d){const h=this.v3pool,f=qS;n.vsub(s,bl),e.getSideNormals(f,o);const m=t.radius;let x=!1;const g=YS,p=jS,_=$S;let y=null,v=0,R=0,T=0,C=null;for(let U=0,$=f.length;U!==$&&x===!1;U++){const V=GS;V.copy(f[U]);const J=V.length();V.normalize();const ot=bl.dot(V);if(ot<J+m&&ot>0){const dt=VS,rt=WS;dt.copy(f[(U+1)%3]),rt.copy(f[(U+2)%3]);const Yt=dt.length(),Z=rt.length();dt.normalize(),rt.normalize();const nt=bl.dot(dt),wt=bl.dot(rt);if(nt<Yt&&nt>-Yt&&wt<Z&&wt>-Z){const lt=Math.abs(ot-J-m);if((C===null||lt<C)&&(C=lt,R=nt,T=wt,y=J,g.copy(V),p.copy(dt),_.copy(rt),v++,d))return!0}}}if(v){x=!0;const U=this.createContactEquation(a,l,t,e,c,u);g.scale(-m,U.ri),U.ni.copy(g),U.ni.negate(U.ni),g.scale(y,g),p.scale(R,p),g.vadd(p,g),_.scale(T,_),g.vadd(_,U.rj),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.vadd(s,U.rj),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}let I=h.get();const S=XS;for(let U=0;U!==2&&!x;U++)for(let $=0;$!==2&&!x;$++)for(let V=0;V!==2&&!x;V++)if(I.set(0,0,0),U?I.vadd(f[0],I):I.vsub(f[0],I),$?I.vadd(f[1],I):I.vsub(f[1],I),V?I.vadd(f[2],I):I.vsub(f[2],I),s.vadd(I,S),S.vsub(n,S),S.lengthSquared()<m*m){if(d)return!0;x=!0;const J=this.createContactEquation(a,l,t,e,c,u);J.ri.copy(S),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(m,J.ri),J.rj.copy(I),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(s,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}h.release(I),I=null;const w=h.get(),L=h.get(),G=h.get(),D=h.get(),N=h.get(),F=f.length;for(let U=0;U!==F&&!x;U++)for(let $=0;$!==F&&!x;$++)if(U%3!==$%3){f[$].cross(f[U],w),w.normalize(),f[U].vadd(f[$],L),G.copy(n),G.vsub(L,G),G.vsub(s,G);const V=G.dot(w);w.scale(V,D);let J=0;for(;J===U%3||J===$%3;)J++;N.copy(n),N.vsub(D,N),N.vsub(L,N),N.vsub(s,N);const ot=Math.abs(V),dt=N.length();if(ot<f[J].length()&&dt<m){if(d)return!0;x=!0;const rt=this.createContactEquation(a,l,t,e,c,u);L.vadd(D,rt.rj),rt.rj.copy(rt.rj),N.negate(rt.ni),rt.ni.normalize(),rt.ri.copy(rt.rj),rt.ri.vadd(s,rt.ri),rt.ri.vsub(n,rt.ri),rt.ri.normalize(),rt.ri.scale(m,rt.ri),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),rt.rj.vadd(s,rt.rj),rt.rj.vsub(l.position,rt.rj),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult)}}h.release(w,L,G,D,N)}planeBox(t,e,n,s,r,o,a,l,c,u,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,d)}convexConvex(t,e,n,s,r,o,a,l,c,u,d,h,f){const m=uE;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,m,h,f)){const x=[],g=hE;t.clipAgainstHull(n,r,e,s,o,m,-100,100,x);let p=0;for(let _=0;_!==x.length;_++){if(d)return!0;const y=this.createContactEquation(a,l,t,e,c,u),v=y.ri,R=y.rj;m.negate(y.ni),x[_].normal.negate(g),g.scale(x[_].depth,g),x[_].point.vadd(g,v),R.copy(x[_].point),v.vsub(n,v),R.vsub(s,R),v.vadd(n,v),v.vsub(a.position,v),R.vadd(s,R),R.vsub(l.position,R),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,s,r,o,a,l,c,u,d){const h=this.v3pool;n.vsub(s,ZS);const f=e.faceNormals,m=e.faces,x=e.vertices,g=t.radius;let p=!1;for(let _=0;_!==x.length;_++){const y=x[_],v=tE;o.vmult(y,v),s.vadd(v,v);const R=QS;if(v.vsub(n,R),R.lengthSquared()<g*g){if(d)return!0;p=!0;const T=this.createContactEquation(a,l,t,e,c,u);T.ri.copy(R),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(g,T.ri),v.vsub(s,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(s,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let _=0,y=m.length;_!==y&&p===!1;_++){const v=f[_],R=m[_],T=eE;o.vmult(v,T);const C=nE;o.vmult(x[R[0]],C),C.vadd(s,C);const I=iE;T.scale(-g,I),n.vadd(I,I);const S=sE;I.vsub(C,S);const w=S.dot(T),L=rE;if(n.vsub(C,L),w<0&&L.dot(T)>0){const G=[];for(let D=0,N=R.length;D!==N;D++){const F=h.get();o.vmult(x[R[D]],F),s.vadd(F,F),G.push(F)}if(HS(G,T,n)){if(d)return!0;p=!0;const D=this.createContactEquation(a,l,t,e,c,u);T.scale(-g,D.ri),T.negate(D.ni);const N=h.get();T.scale(-w,N);const F=h.get();T.scale(-g,F),n.vsub(s,D.rj),D.rj.vadd(F,D.rj),D.rj.vadd(N,D.rj),D.rj.vadd(s,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),h.release(N),h.release(F),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let U=0,$=G.length;U!==$;U++)h.release(G[U]);return}else for(let D=0;D!==R.length;D++){const N=h.get(),F=h.get();o.vmult(x[R[(D+1)%R.length]],N),o.vmult(x[R[(D+2)%R.length]],F),s.vadd(N,N),s.vadd(F,F);const U=KS;F.vsub(N,U);const $=JS;U.unit($);const V=h.get(),J=h.get();n.vsub(N,J);const ot=J.dot($);$.scale(ot,V),V.vadd(N,V);const dt=h.get();if(V.vsub(n,dt),ot>0&&ot*ot<U.lengthSquared()&&dt.lengthSquared()<g*g){if(d)return!0;const rt=this.createContactEquation(a,l,t,e,c,u);V.vsub(s,rt.rj),V.vsub(n,rt.ni),rt.ni.normalize(),rt.ni.scale(g,rt.ri),rt.rj.vadd(s,rt.rj),rt.rj.vsub(l.position,rt.rj),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult);for(let Yt=0,Z=G.length;Yt!==Z;Yt++)h.release(G[Yt]);h.release(N),h.release(F),h.release(V),h.release(dt),h.release(J);return}h.release(N),h.release(F),h.release(V),h.release(dt),h.release(J)}for(let D=0,N=G.length;D!==N;D++)h.release(G[D])}}}planeConvex(t,e,n,s,r,o,a,l,c,u,d){const h=oE,f=aE;f.set(0,0,1),r.vmult(f,f);let m=0;const x=lE;for(let g=0;g!==e.vertices.length;g++)if(h.copy(e.vertices[g]),o.vmult(h,h),s.vadd(h,h),h.vsub(n,x),f.dot(x)<=0){if(d)return!0;const _=this.createContactEquation(a,l,t,e,c,u),y=cE;f.scale(f.dot(x),y),h.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(f),h.vsub(s,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(s,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}sphereHeightfield(t,e,n,s,r,o,a,l,c,u,d){const h=e.data,f=t.radius,m=e.elementSize,x=bE,g=wE;re.pointToLocalFrame(s,o,n,g);let p=Math.floor((g.x-f)/m)-1,_=Math.ceil((g.x+f)/m)+1,y=Math.floor((g.y-f)/m)-1,v=Math.ceil((g.y+f)/m)+1;if(_<0||v<0||p>h.length||y>h[0].length)return;p<0&&(p=0),_<0&&(_=0),y<0&&(y=0),v<0&&(v=0),p>=h.length&&(p=h.length-1),_>=h.length&&(_=h.length-1),v>=h[0].length&&(v=h[0].length-1),y>=h[0].length&&(y=h[0].length-1);const R=[];e.getRectMinMax(p,y,_,v,R);const T=R[0],C=R[1];if(g.z-f>C||g.z+f<T)return;const I=this.result;for(let S=p;S<_;S++)for(let w=y;w<v;w++){const L=I.length;let G=!1;if(e.getConvexTrianglePillar(S,w,!1),re.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(G=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,l,t,e,d)),d&&G||(e.getConvexTrianglePillar(S,w,!0),re.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(G=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,l,t,e,d)),d&&G))return!0;if(I.length-L>2)return}}boxHeightfield(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}convexHeightfield(t,e,n,s,r,o,a,l,c,u,d){const h=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=yE,g=ME,p=_E;re.pointToLocalFrame(s,o,n,p);let _=Math.floor((p.x-m)/f)-1,y=Math.ceil((p.x+m)/f)+1,v=Math.floor((p.y-m)/f)-1,R=Math.ceil((p.y+m)/f)+1;if(y<0||R<0||_>h.length||v>h[0].length)return;_<0&&(_=0),y<0&&(y=0),v<0&&(v=0),R<0&&(R=0),_>=h.length&&(_=h.length-1),y>=h.length&&(y=h.length-1),R>=h[0].length&&(R=h[0].length-1),v>=h[0].length&&(v=h[0].length-1);const T=[];e.getRectMinMax(_,v,y,R,T);const C=T[0],I=T[1];if(!(p.z-m>I||p.z+m<C))for(let S=_;S<y;S++)for(let w=v;w<R;w++){let L=!1;if(e.getConvexTrianglePillar(S,w,!1),re.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,l,null,null,d,g,null)),d&&L||(e.getConvexTrianglePillar(S,w,!0),re.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,l,null,null,d,g,null)),d&&L))return!0}}sphereParticle(t,e,n,s,r,o,a,l,c,u,d){const h=mE;if(h.set(0,0,1),s.vsub(n,h),h.lengthSquared()<=t.radius*t.radius){if(d)return!0;const m=this.createContactEquation(l,a,e,t,c,u);h.normalize(),m.rj.copy(h),m.rj.scale(t.radius,m.rj),m.ni.copy(h),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,l,c,u,d){const h=dE;h.set(0,0,1),a.quaternion.vmult(h,h);const f=fE;if(s.vsub(a.position,f),h.dot(f)<=0){if(d)return!0;const x=this.createContactEquation(l,a,e,t,c,u);x.ni.copy(h),x.ni.negate(x.ni),x.ri.set(0,0,0);const g=pE;h.scale(h.dot(s),g),s.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}convexParticle(t,e,n,s,r,o,a,l,c,u,d){let h=-1;const f=xE,m=vE;let x=null;const g=gE;if(g.copy(s),g.vsub(n,g),r.conjugate(Yp),Yp.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,_=t.faces.length;p!==_;p++){const y=[t.worldVertices[t.faces[p][0]]],v=t.worldFaceNormals[p];s.vsub(y[0],jp);const R=-v.dot(jp);if(x===null||Math.abs(R)<Math.abs(x)){if(d)return!0;x=R,h=p,f.copy(v)}}if(h!==-1){const p=this.createContactEquation(l,a,e,t,c,u);f.scale(x,m),m.vadd(s,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);const _=p.ri,y=p.rj;_.vadd(s,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(a.position,y),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,l,c,u,d){return this.convexHeightfield(e,t,s,n,o,r,l,a,c,u,d)}particleCylinder(t,e,n,s,r,o,a,l,c,u,d){return this.convexParticle(e,t,s,n,o,r,l,a,c,u,d)}sphereTrimesh(t,e,n,s,r,o,a,l,c,u,d){const h=AS,f=CS,m=RS,x=PS,g=LS,p=IS,_=zS,y=TS,v=SS,R=FS;re.pointToLocalFrame(s,o,n,g);const T=t.radius;_.lowerBound.set(g.x-T,g.y-T,g.z-T),_.upperBound.set(g.x+T,g.y+T,g.z+T),e.getTrianglesInAABB(_,R);const C=ES,I=t.radius*t.radius;for(let D=0;D<R.length;D++)for(let N=0;N<3;N++)if(e.getVertex(e.indices[R[D]*3+N],C),C.vsub(g,v),v.lengthSquared()<=I){if(y.copy(C),re.pointToWorldFrame(s,o,y,C),C.vsub(n,v),d)return!0;let F=this.createContactEquation(a,l,t,e,c,u);F.ni.copy(v),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(C),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let D=0;D<R.length;D++)for(let N=0;N<3;N++){e.getVertex(e.indices[R[D]*3+N],h),e.getVertex(e.indices[R[D]*3+(N+1)%3],f),f.vsub(h,m),g.vsub(f,p);const F=p.dot(m);g.vsub(h,p);let U=p.dot(m);if(U>0&&F<0&&(g.vsub(h,p),x.copy(m),x.normalize(),U=p.dot(x),x.scale(U,p),p.vadd(h,p),p.distanceTo(g)<t.radius)){if(d)return!0;const V=this.createContactEquation(a,l,t,e,c,u);p.vsub(g,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),re.pointToWorldFrame(s,o,p,p),p.vsub(l.position,V.rj),re.vectorToWorldFrame(o,V.ni,V.ni),re.vectorToWorldFrame(o,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}const S=DS,w=US,L=NS,G=bS;for(let D=0,N=R.length;D!==N;D++){e.getTriangleVertices(R[D],S,w,L),e.getNormal(R[D],G),g.vsub(S,p);let F=p.dot(G);if(G.scale(F,p),g.vsub(p,p),F=p.distanceTo(g),Be.pointInTriangle(p,S,w,L)&&F<t.radius){if(d)return!0;let U=this.createContactEquation(a,l,t,e,c,u);p.vsub(g,U.ni),U.ni.normalize(),U.ni.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),re.pointToWorldFrame(s,o,p,p),p.vsub(l.position,U.rj),re.vectorToWorldFrame(o,U.ni,U.ni),re.vectorToWorldFrame(o,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,s,r,o,a,l,c,u,d){const h=new M,f=yS;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,h);const x=new M;x.copy(h),re.pointToWorldFrame(s,o,x,h);const g=MS;if(h.vsub(n,g),f.dot(g)<=0){if(d)return!0;const _=this.createContactEquation(a,l,t,e,c,u);_.ni.copy(f);const y=wS;f.scale(g.dot(f),y),h.vsub(y,y),_.ri.copy(y),_.ri.vsub(a.position,_.ri),_.rj.copy(h),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}}const Zs=new M,zr=new M,Fr=new M,gS=new M,xS=new M,vS=new Ce,_S=new Ce,yS=new M,MS=new M,wS=new M,bS=new M,SS=new M;new M;const ES=new M,TS=new M,AS=new M,CS=new M,RS=new M,PS=new M,LS=new M,IS=new M,DS=new M,US=new M,NS=new M,zS=new Pn,FS=[],wl=new M,Xp=new M,BS=new M,OS=new M,kS=new M;function HS(i,t,e){let n=null;const s=i.length;for(let r=0;r!==s;r++){const o=i[r],a=BS;i[(r+1)%s].vsub(o,a);const l=OS;a.cross(t,l);const c=kS;e.vsub(o,c);const u=l.dot(c);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}const bl=new M,GS=new M,VS=new M,WS=new M,qS=[new M,new M,new M,new M,new M,new M],XS=new M,YS=new M,jS=new M,$S=new M,ZS=new M,KS=new M,JS=new M,QS=new M,tE=new M,eE=new M,nE=new M,iE=new M,sE=new M,rE=new M;new M;new M;const oE=new M,aE=new M,lE=new M,cE=new M,uE=new M,hE=new M,dE=new M,fE=new M,pE=new M,mE=new M,Yp=new Ce,gE=new M;new M;const xE=new M,jp=new M,vE=new M,_E=new M,yE=new M,ME=[0],wE=new M,bE=new M;class $p{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),s=this.current;let r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,s=this.previous,r=n.length,o=s.length;let a=0;for(let l=0;l<r;l++){let c=!1;const u=n[l];for(;u>s[a];)a++;c=u===s[a],c||Zp(t,u)}a=0;for(let l=0;l<o;l++){let c=!1;const u=s[l];for(;u>n[a];)a++;c=n[a]===u,c||Zp(e,u)}}}function Zp(i,t){i.push((t&4294901760)>>16,t&65535)}const Au=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`;class SE{constructor(){this.data={keys:[]}}get(t,e){const n=Au(t,e);return this.data[n]}set(t,e,n){const s=Au(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){const n=Au(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class EE extends U0{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Cb,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new cS,this.constraints=[],this.narrowphase=new mS(this),this.collisionMatrix=new Up,this.collisionMatrixPrevious=new Up,this.bodyOverlapKeeper=new $p,this.shapeOverlapKeeper=new $p,this.contactmaterials=[],this.contactMaterialTable=new SE,this.defaultMaterial=new Cc("default"),this.defaultContactMaterial=new Ac(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Ql?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=Be.ALL,n.from=t,n.to=e,n.callback=s,Cu.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=Be.ANY,n.from=t,n.to=e,n.result=s,Cu.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=Be.CLOSEST,n.from=t,n.to=e,n.result=s,Cu.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ct&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const s=e[n].shapes;for(let r=0;r<s.length;r++){const o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=ke.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const s=ke.now();let r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(ke.now()-s>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=PE,s=LE,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,u=this.profile,d=ct.DYNAMIC;let h=-1/0;const f=this.constraints,m=RE;l.length();const x=l.x,g=l.y,p=l.z;let _=0;for(c&&(h=ke.now()),_=0;_!==r;_++){const D=o[_];if(D.type===d){const N=D.force,F=D.mass;N.x+=F*x,N.y+=F*g,N.z+=F*p}}for(let D=0,N=this.subsystems.length;D!==N;D++)this.subsystems[D].update();c&&(h=ke.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(u.broadphase=ke.now()-h);let y=f.length;for(_=0;_!==y;_++){const D=f[_];if(!D.collideConnected)for(let N=n.length-1;N>=0;N-=1)(D.bodyA===n[N]&&D.bodyB===s[N]||D.bodyB===n[N]&&D.bodyA===s[N])&&(n.splice(N,1),s.splice(N,1))}this.collisionMatrixTick(),c&&(h=ke.now());const v=CE,R=e.length;for(_=0;_!==R;_++)v.push(e[_]);e.length=0;const T=this.frictionEquations.length;for(_=0;_!==T;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,v,this.frictionEquations,m),c&&(u.narrowphase=ke.now()-h),c&&(h=ke.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);const C=e.length;for(let D=0;D!==C;D++){const N=e[D],F=N.bi,U=N.bj,$=N.si,V=N.sj;let J;if(F.material&&U.material?J=this.getContactMaterial(F.material,U.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,F.material&&U.material&&(F.material.friction>=0&&U.material.friction>=0&&F.material.friction*U.material.friction,F.material.restitution>=0&&U.material.restitution>=0&&(N.restitution=F.material.restitution*U.material.restitution)),a.addEquation(N),F.allowSleep&&F.type===ct.DYNAMIC&&F.sleepState===ct.SLEEPING&&U.sleepState===ct.AWAKE&&U.type!==ct.STATIC){const ot=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),dt=U.sleepSpeedLimit**2;ot>=dt*2&&(F.wakeUpAfterNarrowphase=!0)}if(U.allowSleep&&U.type===ct.DYNAMIC&&U.sleepState===ct.SLEEPING&&F.sleepState===ct.AWAKE&&F.type!==ct.STATIC){const ot=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),dt=F.sleepSpeedLimit**2;ot>=dt*2&&(U.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,U,!0),this.collisionMatrixPrevious.get(F,U)||(Go.body=U,Go.contact=N,F.dispatchEvent(Go),Go.body=F,U.dispatchEvent(Go)),this.bodyOverlapKeeper.set(F.id,U.id),this.shapeOverlapKeeper.set($.id,V.id)}for(this.emitContactEvents(),c&&(u.makeContactConstraints=ke.now()-h,h=ke.now()),_=0;_!==r;_++){const D=o[_];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(y=f.length,_=0;_!==y;_++){const D=f[_];D.update();for(let N=0,F=D.equations.length;N!==F;N++){const U=D.equations[N];a.addEquation(U)}}a.solve(t,this),c&&(u.solve=ke.now()-h),a.removeAllEquations();const I=Math.pow;for(_=0;_!==r;_++){const D=o[_];if(D.type&d){const N=I(1-D.linearDamping,t),F=D.velocity;F.scale(N,F);const U=D.angularVelocity;if(U){const $=I(1-D.angularDamping,t);U.scale($,U)}}}this.dispatchEvent(AE),c&&(h=ke.now());const w=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(t,w,L);this.clearForces(),this.broadphase.dirty=!0,c&&(u.integrate=ke.now()-h),this.stepnumber+=1,this.dispatchEvent(TE);let G=!0;if(this.allowSleep)for(G=!1,_=0;_!==r;_++){const D=o[_];D.sleepTick(this.time),D.sleepState!==ct.SLEEPING&&(G=!0)}this.hasActiveBodies=G}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Fi,Bi),t){for(let r=0,o=Fi.length;r<o;r+=2)Vo.bodyA=this.getBodyById(Fi[r]),Vo.bodyB=this.getBodyById(Fi[r+1]),this.dispatchEvent(Vo);Vo.bodyA=Vo.bodyB=null}if(e){for(let r=0,o=Bi.length;r<o;r+=2)Wo.bodyA=this.getBodyById(Bi[r]),Wo.bodyB=this.getBodyById(Bi[r+1]),this.dispatchEvent(Wo);Wo.bodyA=Wo.bodyB=null}Fi.length=Bi.length=0;const n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Fi,Bi),n){for(let r=0,o=Fi.length;r<o;r+=2){const a=this.getShapeById(Fi[r]),l=this.getShapeById(Fi[r+1]);Oi.shapeA=a,Oi.shapeB=l,a&&(Oi.bodyA=a.body),l&&(Oi.bodyB=l.body),this.dispatchEvent(Oi)}Oi.bodyA=Oi.bodyB=Oi.shapeA=Oi.shapeB=null}if(s){for(let r=0,o=Bi.length;r<o;r+=2){const a=this.getShapeById(Bi[r]),l=this.getShapeById(Bi[r+1]);ki.shapeA=a,ki.shapeB=l,a&&(ki.bodyA=a.body),l&&(ki.bodyB=l.body),this.dispatchEvent(ki)}ki.bodyA=ki.bodyB=ki.shapeA=ki.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}}new Pn;const Cu=new Be,ke=globalThis.performance||{};if(!ke.now){let i=Date.now();ke.timing&&ke.timing.navigationStart&&(i=ke.timing.navigationStart),ke.now=()=>Date.now()-i}new M;const TE={type:"postStep"},AE={type:"preStep"},Go={type:ct.COLLIDE_EVENT_NAME,body:null,contact:null},CE=[],RE=[],PE=[],LE=[],Fi=[],Bi=[],Vo={type:"beginContact",bodyA:null,bodyB:null},Wo={type:"endContact",bodyA:null,bodyB:null},Oi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ki={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Re=new EE;Re.gravity.set(0,-12.5,0);Re.broadphase=new qr(Re);Re.allowSleep=!0;Re.solver.iterations=5;const Bd=new ct({mass:0});Bd.addShape(new aS);Bd.quaternion.setFromEuler(-Math.PI/2,0,0);Re.addBody(Bd);const Ln=new WeakMap,Kt=[],W0=[],jn=[],Oh=new Map,Rc=new Map,q0=[],kh=[];let cr=0,Hh=8,Hr=0;const Br=new M,Kp=new Ce,Jp=new Ce,Hi=new Ce;let tc=()=>{};function IE(i){tc=i}function X0(i,t,e){return(i*20|0)*1e5+(t*20|0)*1e3+(e*20|0)}function Y0(i,t,e){const n=X0(i,t,e),s=Oh.get(n),r=s&&s.pop();return r||new Da(new M(i,t,e))}function DE(i){const t=i;if(!t.halfExtents)return;const e=X0(t.halfExtents.x,t.halfExtents.y,t.halfExtents.z);let n=Oh.get(e);n||(n=[],Oh.set(e,n)),n.length<80&&n.push(t)}function UE(i){const t=i.contact,e=i.target;if(!t||!e)return;const n=Math.abs(t.getImpactVelocityAlongNormal());if(!isFinite(n)||n<2.2)return;Hh>0&&n>3.2&&(Hh--,hr(e.position.x,e.position.y,e.position.z,12865850,2),me("crumble"));const s=Ln.get(e);!s||s.dead||n>=s.breakForce&&cr<48&&(q0[cr]=e,kh[cr]=n,cr++)}function Od(){let i=W0.pop();return i||(i=new ct({mass:1,allowSleep:!0,sleepSpeedLimit:.28,sleepTimeLimit:.4,linearDamping:.1,angularDamping:.16}),i.addEventListener("collide",UE)),i.type=ct.DYNAMIC,i.wakeUp(),i}function kd(){let i=0;for(let t=0;t<Kt.length;t++)Kt[t]&&i++;return i}function NE(i){for(let t=jn.length-1;t>=0;t--){const e=jn[t];(e.bodyA===i||e.bodyB===i)&&(Re.removeConstraint(e),jn.splice(t,1))}}function Hd(i){const t=Ln.get(i);for(NE(i),i.world&&Re.removeBody(i);i.shapes.length;){const e=i.shapes[0];i.removeShape(e),DE(e)}if(i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),i.force.set(0,0,0),i.torque.set(0,0,0),t){t.dead=!0,Kt[t.index]=null;for(let e=0;e<t.pieces.length;e++)t.pieces[e].bodyIndex=-1}W0.push(i)}function j0(i){const t=(i&3)*Math.PI*.25;return{x:0,y:Math.sin(t),z:0,w:Math.cos(t)}}function Gd(){for(let i=0;i<Kt.length;i++)if(!Kt[i])return i;return Kt.push(null),Kt.length-1}function Gh(i){const t=hi(i.kind,i.rot);return{x:i.gx+t.ox,y:i.gy*vt+t.oy,z:i.gz+t.oz,hx:t.hx,hy:t.hy,hz:t.hz}}function Qp(i,t){if(!i.length||kd()>=xd)return null;let e=0,n=0,s=0,r=0,o=99,a=1;for(let d=0;d<i.length;d++){const h=i[d],f=Gh(h),m=ys[h.mat]?.mass??1;e+=f.x*m,n+=f.y*m,s+=f.z*m,r+=m;const x=ys[h.mat]?.breakForce??6;x<o&&(o=x),(ys[h.mat]?.hp??1)>a&&(a=ys[h.mat].hp)}e/=r,n/=r,s/=r;const l=Od();l.position.set(e,n,s),l.quaternion.set(0,0,0,1),l.mass=Math.max(.2,r);for(let d=0;d<i.length;d++){const h=i[d],f=Gh(h),m=Y0(f.hx,f.hy,f.hz);l.addShape(m,new M(f.x-e,f.y-n,f.z-s)),h.lx=f.x-e,h.ly=f.y-n,h.lz=f.z-s,Rc.set(h.id,j0(h.rot))}l.updateMassProperties(),l.linearDamping=t?.14:.08,l.angularDamping=t?.22:.12;const c=Gd(),u={pieces:i.slice(),breakForce:t?Math.max(18,o*1.3):Math.max(3.6,o*.55),cemented:t,hp:t&&a>1?2:1,index:c,dead:!1,synced:!1,role:"compound"};Ln.set(l,u),Kt[c]=l;for(let d=0;d<i.length;d++)i[d].bodyIndex=c;return Re.addBody(l),l.sleep(),l}function Vd(i,t=0,e=0,n=0){if(kd()>=xd)return null;const s=Gh(i),r=Od();r.position.set(s.x,s.y,s.z),r.quaternion.set(0,0,0,1);const o=ys[i.mat]?.mass??(zE(i)?.4:.8);r.mass=o,r.addShape(Y0(s.hx,s.hy,s.hz)),r.updateMassProperties(),r.velocity.set(t,e,n),i.lx=0,i.ly=0,i.lz=0,Rc.set(i.id,j0(i.rot)),r.quaternion.set(0,0,0,1);const a=Gd(),l=ys[i.mat]?.breakForce??5,c={pieces:[i],breakForce:l,cemented:!1,hp:ys[i.mat]?.hp??1,index:a,dead:!1,synced:!1,role:"single"};return Ln.set(r,c),Kt[a]=r,i.bodyIndex=a,Re.addBody(r),r}function zE(i){return!ge(i.kind)&&!Cn(i.kind)&&!ui(i.kind)&&!$e(i.kind)}function tm(i,t){if(jn.length>=qm)return;const e=i.position.x-t.position.x,n=i.position.y-t.position.y,s=i.position.z-t.position.z;if(e*e+n*n+s*s>36)return;const r=new sS(i,t,{maxForce:6e5});Re.addConstraint(r),jn.push(r)}function ba(){for(let i=jn.length-1;i>=0;i--)Re.removeConstraint(jn[i]);jn.length=0;for(let i=0;i<Kt.length;i++){const t=Kt[i];t&&Hd(t)}cr=0,Hr=0,Rc.clear()}function ec(i){Re.gravity.set(0,i==="moon"?-1.8:-12.5,0)}function FE(i,t,e){const n=A.pieces,s=hi(i.kind,i.rot);for(let r=0;r<n.length;r++){const o=n[r];if(!o.alive||t.has(o.id)||o.cement!==2||!ge(o.kind))continue;const a=hi(o.kind,o.rot),l=Math.abs(i.gx+s.ox-(o.gx+a.ox)),c=Math.abs(i.gy+s.h*.5-(o.gy+a.h*.5)),u=Math.abs(i.gz+s.oz-(o.gz+a.oz));l<=s.hx+a.hx+.2&&u<=s.hz+a.hz+.2&&c<=s.hy+a.hy+.35&&e.push(o)}}function BE(){ba(),QE();const i=A.pieces,t=new Set,e=[];for(let s=0;s<i.length;s++){const r=i[s];if(!r.alive||t.has(r.id)||r.cement!==2||!ge(r.kind))continue;const o=[],a=[r];for(t.add(r.id);a.length;){const c=a.pop();o.push(c);const u=[];FE(c,t,u);for(let d=0;d<u.length;d++)t.add(u[d].id),a.push(u[d])}const l=[];for(let c=0;c<o.length;c+=cl){const u=o.slice(c,c+cl),d=Qp(u,!0);d&&(l.push(d),e.push(d))}for(let c=0;c<l.length;c++)l[c+1]&&tm(l[c],l[c+1])}const n=new Map;for(let s=0;s<i.length;s++){const r=i[s];if(!r.alive||t.has(r.id)||!ge(r.kind))continue;let o=n.get(r.gy);o||(o=[],n.set(r.gy,o)),o.push(r),t.add(r.id)}n.forEach(s=>{for(let r=0;r<s.length;r+=cl)Qp(s.slice(r,r+cl),!1)});for(let s=0;s<i.length;s++){const r=i[s];if(!r.alive||r.bodyIndex>=0||r.kind==="wire"||r.kind==="bomb")continue;if(kd()>xd-8)break;Vd(r,0,0,0);const o=Kt[r.bodyIndex];o&&o.sleep()}for(let s=0;s<e.length;s++)for(let r=s+1;r<e.length&&!(jn.length>=qm);r++)tm(e[s],e[r])}function Ao(i,t){if(i.dead)return;const e=Kt[i.index];if(!e)return;const n=e.velocity.x,s=e.velocity.y,r=e.velocity.z,o=i.pieces.slice();if(i.cemented&&i.hp>1&&t<i.breakForce*1.35){i.hp--,i.synced=!1;for(let a=0;a<o.length;a++){const l=o[a];l.mat==="concrete"&&!l.cracked&&(l.cracked=!0,OE(l))}hr(e.position.x,e.position.y,e.position.z,10132122,8),me("crack");return}Hd(e),$0(o[0]?.wx||0,o[0]?.wy||0,o[0]?.wz||0,5);for(let a=0;a<o.length;a++){const l=o[a];if(!l.alive)continue;if(l.mat==="glass"||l.kind==="window"){Cd(l.wx,l.wy,l.wz,7),me("glass"),tc(l,t),ic(l),di(l),ts(l);continue}(l.kind==="waterTower"||l.kind==="tv"||l.kind==="pool"||Cn(l.kind)||l.kind==="wire")&&tc(l,t);const c=(a%5-2)*.4,u=(a%3-1)*.4;if(l.kind==="brick"&&!i.cemented&&a%7===0){kE(l,n+c,s+1.2,r+u);continue}Vd(l,n+c,s+1.5,r+u)?l.mat==="concrete"&&hr(l.wx,l.wy,l.wz,10132122,5):(hr(l.wx,l.wy,l.wz,ys[l.mat]?.dust??12865850,4),ic(l),di(l),ts(l))}}function OE(i){i.cracked=!0,A.mode!=="replay"&&es(i)}function kE(i,t,e,n){const s=(i.rot&1)===0;ic(i),di(i),ts(i);for(let r=0;r<2;r++){const o=i.gx+(s?r:0),a=i.gz+(s?0:r),l=bc({kind:"half",mat:i.mat,color:i.color,gx:o,gy:i.gy,gz:a,rot:0,pattern:i.pattern});l&&(Ra(l),Vd(l,t+(r?.8:-.8),e,n))}}function $0(i,t,e,n){const s=n*n;for(let r=0;r<Kt.length;r++){const o=Kt[r];if(!o)continue;const a=o.position.x-i,l=o.position.y-t,c=o.position.z-e;(a*a+l*l+c*c<s||l>-.2&&a*a+c*c<(n+2)*(n+2))&&o.wakeUp()}}function HE(){const i=cr;cr=0;for(let t=0;t<i;t++){const e=q0[t],n=Ln.get(e);!n||n.dead||kh[t]>=n.breakForce&&Ao(n,kh[t])}}function GE(i){const t=A.slow?.35:1;Hr+=Math.min(.05,i)*t;const e=1/60;let n=0;for(Re.solver.iterations=A.quality<=0?3:5;Hr>=e&&n<2;)Re.step(e),Hr-=e,n++,HE();Hr>.08&&(Hr=0);for(let s=0;s<Kt.length;s++){const r=Kt[s];r&&(r.position.y<-2||Math.abs(r.position.x)>42||Math.abs(r.position.z)>42)&&(r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.position.y<-2&&(r.position.y=.4),r.sleep())}}function VE(){Hh=A.quality<=0?3:8;for(let t=0;t<Kt.length;t++){const e=Kt[t];if(!e)continue;const n=Ln.get(e);if(!n||n.dead)continue;const s=e.sleepState===ct.SLEEPING;if(s&&n.synced){for(let r=0;r<n.pieces.length;r++){const o=n.pieces[r];Ru(o.replayId,o.wx,o.wy,o.wz,o.wqx,o.wqy,o.wqz,o.wqw)}continue}n.synced=s;for(let r=0;r<n.pieces.length;r++){const o=n.pieces[r];Br.set(o.lx,o.ly,o.lz),e.quaternion.vmult(Br,Br);const a=e.position.x+Br.x,l=e.position.y+Br.y,c=e.position.z+Br.z,u=Rc.get(o.id)||{x:0,y:0,z:0,w:1};Kp.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w),Jp.set(u.x,u.y,u.z,u.w),Kp.mult(Jp,Hi),Ad(o,a,l,c,Hi.x,Hi.y,Hi.z,Hi.w),Ru(o.replayId,a,l,c,Hi.x,Hi.y,Hi.z,Hi.w)}}const i=A.pieces;for(let t=0;t<i.length;t++){const e=i[t];e.bodyIndex<0&&Ru(e.replayId,e.wx,e.wy,e.wz,e.wqx,e.wqy,e.wqz,e.wqw)}}function WE(i,t,e,n){const s=e*e;for(let r=0;r<Kt.length;r++){const o=Kt[r];if(!o||o.type!==ct.DYNAMIC)continue;const a=o.position.x-i,l=o.position.z-t,c=a*a+l*l;if(c>s)continue;const u=Math.sqrt(c)||.25;o.wakeUp(),o.velocity.x+=-a/u*n*.12+-l/u*n*.4,o.velocity.z+=-l/u*n*.12+a/u*n*.4,o.velocity.y+=n*.18;const d=Ln.get(o);d&&!d.dead&&!d.cemented&&u<e*.28&&Ao(d,d.breakForce+1)}}function qE(i,t,e){for(let n=0;n<Kt.length;n++){const s=Kt[n];if(!s||s.type!==ct.DYNAMIC)continue;const r=s.position.x-i,o=s.position.z-t,a=r*r+o*o;if(a>4.5)continue;s.wakeUp();const l=Math.sqrt(a)||.2;s.velocity.x+=r/l*e,s.velocity.z+=o/l*e,s.velocity.y+=e*.45;const c=Ln.get(s);c&&!c.dead&&a<1.4&&!c.cemented&&Ao(c,c.breakForce+2)}}function XE(i,t,e,n,s,r=0){for(let l=jn.length-1;l>=0;l--){const c=jn[l],u=c.bodyA.position.x-i,d=c.bodyA.position.y-t,h=c.bodyA.position.z-e;u*u+d*d+h*h<n*n&&(Re.removeConstraint(c),jn.splice(l,1))}const o=Kt.length;for(let l=0;l<o;l++){const c=Kt[l];if(!c||c.type!==ct.DYNAMIC)continue;const u=c.position.x-i,d=c.position.y-t,h=c.position.z-e,f=u*u+d*d+h*h;if(f>n*n||f<1e-4)continue;const m=Math.sqrt(f),x=1-m/n,g=s*x;c.wakeUp(),c.velocity.x+=u/m*g*.55,c.velocity.y+=d/m*g*.35*(1-r)+x*3-r*g*.45,c.velocity.z+=h/m*g*.55,c.angularVelocity.x+=x*2.2,c.angularVelocity.z+=x*1.4;const p=Ln.get(c);p&&!p.dead&&g>p.breakForce*.42&&Ao(p,g)}const a=A.pieces;for(let l=a.length-1;l>=0;l--){const c=a[l];if(!c.alive||c.bodyIndex>=0)continue;const u=c.wx-i,d=c.wy-t,h=c.wz-e;u*u+d*d+h*h<n*n&&(tc(c,s),ic(c),di(c),ts(c))}$0(i,t,e,n)}function YE(){for(let i=0;i<Kt.length;i++){const t=Kt[i];if(!t)continue;t.wakeUp();const e=Ln.get(t);e&&(e.synced=!1)}}function jE(i){for(let t=0;t<Kt.length;t++){const e=Kt[t];if(!e)continue;e.wakeUp(),e.velocity.x+=Math.sin(A.time*18+t)*i,e.velocity.z+=Math.cos(A.time*15+t)*i;const n=Ln.get(e);n&&!n.cemented&&!n.dead&&t%17===(A.time*3|0)%17&&Ao(n,n.breakForce+1)}}let Ie=null,ji=null,aa=null;function $E(i,t,e){Z0(),ji=new ct({mass:0}),ji.addShape(new qp(.15)),ji.position.set(i,t,e),Re.addBody(ji),Ie=Od(),Ie.mass=26,Ie.addShape(new qp(.62)),Ie.position.set(i,t-4.5,e+.2),Ie.linearDamping=.05,Ie.updateMassProperties(),Ie.wakeUp();const n=Gd();Ln.set(Ie,{pieces:[],breakForce:999,cemented:!1,hp:9,index:n,dead:!1,synced:!1,role:"ball"}),Kt[n]=Ie,Re.addBody(Ie),aa=new iS(ji,Ie,4.6,8e5),Re.addConstraint(aa)}function Z0(){aa&&(Re.removeConstraint(aa),aa=null),Ie&&(Hd(Ie),Ie=null),ji&&ji.world&&(Re.removeBody(ji),ji=null)}function ZE(i,t){Ie&&(Ie.wakeUp(),Ie.velocity.x+=i,Ie.velocity.z+=t)}function K0(){return Ie?{x:Ie.position.x,y:Ie.position.y,z:Ie.position.z}:null}let Ye=null;function em(i,t,e){nc(),Ye=new ct({mass:0,type:ct.KINEMATIC,allowSleep:!1}),Ye.addShape(new Da(new M(e?1.1:.85,e?.7:.45,e?.7:.55))),Ye.position.set(i,e?.8:.55,t),Re.addBody(Ye)}function nc(){Ye&&Ye.world&&Re.removeBody(Ye),Ye=null}function KE(i,t,e){if(!Ye)return;const n=Ye.position.x,s=Ye.position.z;Ye.position.x=i,Ye.position.z=t,Ye.velocity.set(e>0?(i-n)/e:0,0,e>0?(t-s)/e:0);const r=Ye.shapes[0]&&Ye.shapes[0].halfExtents.x>1;for(let o=0;o<Kt.length;o++){const a=Kt[o];if(!a||a===Ye)continue;const l=a.position.x-i,c=a.position.z-t,u=a.position.y-Ye.position.y;if(l*l+c*c<(r?3.2:2.1)&&Math.abs(u)<1.4){a.wakeUp();const d=Math.hypot(l,c)||1;a.velocity.x+=l/d*(r?7:4.5),a.velocity.z+=c/d*(r?7:4.5),a.velocity.y+=r?2.2:.8;const h=Ln.get(a);h&&!h.dead&&!h.cemented&&Ao(h,h.breakForce+2)}}}function JE(){let i=0,t=0;for(let e=0;e<Kt.length;e++){const n=Kt[e];n&&(i++,n.sleepState===ct.SLEEPING&&t++)}return{bodies:i,sleeping:t}}const is=7,yi=new Float32Array(li*is),Fe=new Float32Array(Xm*li*is);let Si=0,Ol=0,Vn=-1;function J0(){return{x:0,y:0,z:0,w:1,set(i,t,e,n){return this.x=i,this.y=t,this.z=e,this.w=n,this},slerp(i,t){let e=this.x,n=this.y,s=this.z,r=this.w,o=i.x,a=i.y,l=i.z,c=i.w,u=e*o+n*a+s*l+r*c;if(u<0&&(o=-o,a=-a,l=-l,c=-c,u=-u),u>.9995)this.x=e+t*(o-e),this.y=n+t*(a-n),this.z=s+t*(l-s),this.w=r+t*(c-r);else{const d=Math.acos(Math.max(-1,Math.min(1,u))),h=Math.sin(d),f=Math.sin((1-t)*d)/h,m=Math.sin(t*d)/h;this.x=e*f+o*m,this.y=n*f+a*m,this.z=s*f+l*m,this.w=r*f+c*m}return this}}}const Or=J0(),nm=J0();function Ru(i,t,e,n,s,r,o,a){if(i<0||i>=li||Vn>=0)return;const l=i*is;yi[l]=t,yi[l+1]=e,yi[l+2]=n,yi[l+3]=s,yi[l+4]=r,yi[l+5]=o,yi[l+6]=a}function ic(i){i.replayId<0||i.replayId>=li||(yi[i.replayId*is+1]=-999)}function QE(){Si=0,Ol=0,Vn=-1;for(let i=0;i<li;i++)yi[i*is+1]=-999}function t2(i){if(Vn>=0||Si>=Xm||(Ol+=i,Si>0&&Ol<.05))return;Ol=0;const t=Si*li*is;for(let e=0;e<li*is;e++)Fe[t+e]=yi[e];Si++}function Q0(){return Si>=4}function e2(){return Si<4?!1:(Vn=0,!0)}function tg(){Vn=-1}function n2(){return Vn>=0}function i2(i){if(Vn<0)return!1;const t=(A.slow?.35:1)/.05;return Vn+=i*t,Vn>=Si-1?(Vn=Si-1,im(Vn),!0):(im(Vn),!1)}function im(i){const t=Math.floor(i),e=Math.min(Si-1,t+1),n=i-t,s=A.pieces;for(let r=0;r<s.length;r++){const o=s[r];if(o.replayId<0||o.replayId>=li)continue;const a=(t*li+o.replayId)*is,l=(e*li+o.replayId)*is;if(Fe[a+1]<-100||Fe[l+1]<-100)continue;const c=Fe[a]+(Fe[l]-Fe[a])*n,u=Fe[a+1]+(Fe[l+1]-Fe[a+1])*n,d=Fe[a+2]+(Fe[l+2]-Fe[a+2])*n;Or.set(Fe[a+3],Fe[a+4],Fe[a+5],Fe[a+6]),nm.set(Fe[l+3],Fe[l+4],Fe[l+5],Fe[l+6]),Or.slerp(nm,n),Ad(o,c,u,d,Or.x,Or.y,Or.z,Or.w)}}const s2="tower-smash",Fs="builds",eg="tower-smash-db-v1";let Bs=null,Tn=null,As=1;function r2(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch{}}function Pc(){try{const i=localStorage.getItem(eg);if(!i)return[];const t=JSON.parse(i);return Array.isArray(t)?t:[]}catch{return[]}}function ng(i){try{localStorage.setItem(eg,JSON.stringify(i))}catch{}}async function o2(){r2();try{Bs=await new Promise((i,t)=>{const e=indexedDB.open(s2,1);e.onupgradeneeded=()=>{const n=e.result;n.objectStoreNames.contains(Fs)||n.createObjectStore(Fs,{keyPath:"id"})},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}catch{Tn=Pc();for(const i of Tn)As=Math.max(As,i.id+1)}}function Co(){return Bs?new Promise((i,t)=>{const n=Bs.transaction(Fs,"readonly").objectStore(Fs).getAll();n.onsuccess=()=>i(n.result||[]),n.onerror=()=>t(n.error)}):Promise.resolve(Tn?Tn.slice():Pc())}async function Lc(i){if(!Bs){Tn=Tn||Pc();const t=Tn.findIndex(e=>e.id===i.id);t>=0?Tn[t]=i:Tn.push(i),ng(Tn);return}await new Promise((t,e)=>{const n=Bs.transaction(Fs,"readwrite");n.objectStore(Fs).put(i),n.oncomplete=()=>t(),n.onerror=()=>e(n.error)})}async function a2(i){if(!Bs){Tn=(Tn||Pc()).filter(t=>t.id!==i),ng(Tn);return}await new Promise((t,e)=>{const n=Bs.transaction(Fs,"readwrite");n.objectStore(Fs).delete(i),n.oncomplete=()=>t(),n.onerror=()=>e(n.error)})}async function ig(){const i=await Co();return i.sort((t,e)=>e.date-t.date),i}async function sg(i,t,e=0){const n=await Co(),s=n.filter(o=>!o.auto);let r=e?n.find(o=>o.id===e&&!o.auto):void 0;if(r)r={...r,name:i||r.name,date:Date.now(),thumb:t||r.thumb,data:pa()};else{if(s.length>=20)throw new Error("full");const o=s.length+1;r={id:As++,name:i||`Build ${o}`,date:Date.now(),thumb:t,data:pa()},Bs||(As=Math.max(As,...n.map(a=>a.id+1),As))}return r.data.v!==1&&(r.data.v=1),await Lc(r),A.currentSlot=r.id,r}async function Vh(i){if(A.mode!=="build")return;let e=(await Co()).find(s=>s.auto);const n=pa();e?e={...e,date:Date.now(),thumb:i||e.thumb,data:n,auto:!0,name:"Autosave"}:e={id:As++,name:"Autosave",date:Date.now(),thumb:i,auto:!0,data:n},await Lc(e)}async function l2(i){await a2(i),A.currentSlot===i&&(A.currentSlot=0)}async function c2(i){const t=await Co();if(t.filter(s=>!s.auto).length>=20)throw new Error("full");const e=t.find(s=>s.id===i);if(!e)return null;const n={id:As++,name:e.name+" copy",date:Date.now(),thumb:e.thumb,data:JSON.parse(JSON.stringify(e.data))};return await Lc(n),n}async function u2(i,t){const n=(await Co()).find(s=>s.id===i);n&&(n.name=t.slice(0,24)||n.name,await Lc(n))}async function sm(i){return(await Co()).find(e=>e.id===i)||null}function h2(i=pa()){const t={...i,pieces:i.pieces};return JSON.stringify(t)}function d2(i){let t;const e=i.trim();try{t=JSON.parse(e)}catch{t=JSON.parse(atob(e))}if(!t||t.v!==1||!Array.isArray(t.pieces))throw new Error("bad");return t}let Ic=!1,Qr=8,la=8,Sa=!1,to=!1,Wn=-8,qn=3,sc=0,rc=!1,ca=-8,Wh=0,qh=0,oc=!1,ac=0,Xr=20,lc=0,cc=!1,eo=-14,Xh=0,rm=0,uc=!1,ua=-22,hc=6,dc=1;const un=[];for(let i=0;i<5;i++)un.push({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0});let kl=0;const Cs=[];let ee={x:0,z:0};function ir(i,t,e,n,s,r=0){Rw(i,t,e,Math.min(3.2,n/2.2),A.night),XE(i,t,e,n,s,r)}function om(i){return i===1?{r:4.4,f:16,down:0}:i===2?{r:7.2,f:28,down:0}:i===3?{r:3.4,f:18,down:0}:i===4?{r:4.6,f:18,down:0}:i===5?{r:3.2,f:14,down:.75}:{r:2.6,f:12,down:0}}function f2(i){const t=A.pieces;for(let e=0;e<t.length;e++){const n=t[e];if(!(n.id===i.id||!n.alive)&&n.gx===i.ax&&n.gy===i.ay&&n.gz===i.az&&ge(n.kind))return n}return null}function p2(){ee={x:0,y:Math.max(2,A.height*.4),z:0};let i=0,t=0,e=0;const n=A.pieces;for(let s=0;s<n.length;s++)ge(n[s].kind)&&(t+=n[s].wx,e+=n[s].wz,i++);i&&(ee.x=t/i,ee.z=e/i),Qr=ee.x+7,la=Math.max(6,A.height);for(let s=0;s<n.length;s++){const r=n[s];r.kind==="bomb"&&r.variant!==5&&r.fuse<0&&(r.fuse=r.variant===3?1.5:r.variant===4?3:.65)}}function ha(i,t=0,e=0,n=0){if(i==="ball"){Ic=!0,l0(!0,Qr,la),$E(Qr+2.2,la*.95,ee.z);const s=K0();s&&u0(s.x,s.y,s.z,Qr+2.2,la*.95,ee.z);return}if(i==="dozer"){Sa=!0,to=!1,nc(),Wn=ee.x-8,qn=ee.z+3,Eh(!0),Th(!1),mn.position.set(Wn,0,qn),em(Wn,qn,!1),gp();return}if(i==="truck"){to=!0,Sa=!1,nc(),Wn=ee.x-8,qn=ee.z-2,Th(!0),Eh(!1),cn.position.set(Wn,0,qn),em(Wn,qn,!0),gp();return}if(i==="cannon"){c0(!0,ee.x-8),yn.position.set(ee.x-8,0,ee.z+4);const s=Math.atan2(ee.x-yn.position.x,ee.z-yn.position.z);for(let r=0;r<un.length;r++)if(!un[r].on){un[r].on=!0,un[r].x=yn.position.x+1,un[r].y=.8,un[r].z=yn.position.z,un[r].vx=Math.sin(s)*16,un[r].vz=Math.cos(s)*16,un[r].vy=6,un[r].life=2.2;break}me("whoosh");return}if(i==="bomb"){ir(ee.x,Math.max(1,A.height*.25),ee.z,4.5,18,0);return}if(i==="quake"){sc=2.2,YE(),me("rumble");return}if(i==="tornado"){rc=!0,qh=6,ca=ee.x-8,Wh=ee.z,wd(!0,ca),me("whoosh");return}if(i==="meteor"){oc=!0,ac=ee.x+2,Xr=Math.max(12,A.height*.75+4),lc=ee.z,bd(!0,ac,Xr,lc),me("whoosh");return}if(i==="dino"){cc=!0,Xh=8,eo=ee.x-12,Md(!0,eo),Me.position.set(eo,0,ee.z),me("cheer");return}if(i==="plane"){uc=!0,ua=ee.x-22,hc=Math.max(4,A.height*.55),dc=ee.z,a0(!0,ua,hc,dc),me("whoosh");return}if(i==="detonate"){Cs.length=0;const s=A.pieces;for(let r=0;r<s.length;r++)s[r].kind==="bomb"&&s[r].variant===5&&s[r].alive&&Cs.push(s[r]);Cs.sort((r,o)=>r.gy-o.gy),kl=.15,Cs.length||me("bonk");return}i==="hammer"&&(ir(t,Math.max(.4,e),n,1.5,9,0),me("bonk"))}function m2(i,t){Ic&&ZE(i*.08,t*.08)}function g2(i){const t=A.slow?.35:1,e=i*t;if(Ic){const s=K0();s&&u0(s.x,s.y,s.z,Qr+2.2,la*.95,ee.z),kn.visible&&kn.position.set(Qr,0,ee.z)}if((Sa||to)&&(A.joyX||A.joyZ)){const s=(to?7:5)*e;Wn+=A.joyX*s,qn+=A.joyZ*s,Wn=Math.max(-18,Math.min(18,Wn)),qn=Math.max(-14,Math.min(14,qn)),Sa&&mn.position.set(Wn,0,qn),to&&cn.position.set(Wn,0,qn),KE(Wn,qn,e)}sc>0&&(sc-=e,jE(2.4),(A.time*8|0)%4===0&&me("rumble")),rc&&(qh-=e,ca+=e*2.4,Hn.position.set(ca,0,Wh),WE(ca,Wh,4.2,7),qh<=0&&(rc=!1,wd(!1))),oc&&(Xr-=e*22,bs.position.set(ac,Xr,lc),Xr<Math.max(1.2,A.height*.45)&&(oc=!1,bd(!1),ir(ac,Math.max(2,Xr),lc,8,32,0))),cc&&(Xh-=e,eo+=e*2.6,Me.position.set(eo,0,ee.z),Me.rotation.y=Math.PI/2,A.time-rm>.45&&(rm=A.time,qE(eo+.4,ee.z,6),me("bonk")),Xh<=0&&(cc=!1,Md(!1))),uc&&(ua+=e*16,Ne.position.set(ua,hc,dc),Ne.rotation.y=Math.PI/2,Ne.rotation.z=-.15,ua>ee.x-.5&&(uc=!1,ir(ee.x,hc,dc,5.5,22,0),Ne.position.y=.4,Ne.rotation.z=.8));for(let s=0;s<un.length;s++){const r=un[s];r.on&&(r.life-=e,r.vy-=9*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,(r.y<.4||r.life<=0||Math.hypot(r.x-ee.x,r.z-ee.z)<1.2)&&(r.on=!1,ir(r.x,Math.max(.4,r.y),r.z,2.4,11,0)))}const n=A.pieces;for(let s=n.length-1;s>=0;s--){const r=n[s];if(r.kind!=="bomb"||!r.alive)continue;const o=f2(r);if(o&&Ad(r,o.wx,o.wy+.45,o.wz,o.wqx,o.wqy,o.wqz,o.wqw),r.variant!==5&&r.fuse>=0&&(r.fuse-=e,r.fuse<=0)){const a=om(r.variant);ir(r.wx,r.wy,r.wz,a.r,a.f,a.down),di(r),ts(r)}}if(Cs.length&&(kl-=e,kl<=0)){const s=Cs.shift();if(s&&s.alive){const r=om(5);ir(s.wx||s.gx,(s.wy||s.gy)+.4,s.wz||s.gz,r.r,r.f,r.down),di(s),ts(s)}kl=.28,Cs.length||me("cheer")}}function fc(){Ic=!1,Sa=!1,to=!1,rc=!1,oc=!1,cc=!1,uc=!1,sc=0,Cs.length=0,Z0(),nc(),h0(),l0(!1),Eh(!1),Th(!1),c0(!1),wd(!1),bd(!1),Md(!1),a0(!1);for(let i=0;i<un.length;i++)un[i].on=!1}function x2(){return Q0()}const It=i=>document.getElementById(i),Yh=[{id:"bricks",label:"Bricks",tools:[{id:"brick",label:"Brick"},{id:"wall",label:"Brick Wall"},{id:"stack",label:"Stack Up"},{id:"half",label:"Half"}]},{id:"pieces",label:"Pieces",tools:[{id:"window",label:"Window"},{id:"windowRound",label:"Porthole"},{id:"door",label:"Door"},{id:"beam",label:"Beam"},{id:"column",label:"Column"},{id:"slab",label:"Floor"},{id:"ramp",label:"Ramp"},{id:"roof",label:"Roof"}]},{id:"mats",label:"Material",tools:[{id:"mat:brick",label:"Brick"},{id:"mat:wood",label:"Wood"},{id:"mat:glass",label:"Glass"},{id:"mat:steel",label:"Steel"},{id:"mat:concrete",label:"Concrete"}]},{id:"prefab",label:"Build",tools:[{id:"prefab:skyscraper",label:"Instant Skyscraper"},{id:"prefab:house",label:"House"},{id:"prefab:castle",label:"Castle"},{id:"prefab:bridge",label:"Bridge"},{id:"prefab:rocket",label:"Rocket Tower"}]},{id:"cement",label:"Cement",tools:[{id:"cement",label:"Cement"},{id:"cementAll",label:"Cement All"},{id:"mixer",label:"Mixer Truck"}]},{id:"water",label:"Water",tools:[{id:"waterTower",label:"Water Tower"},{id:"well",label:"Well"},{id:"hydrant",label:"Hydrant"},{id:"pond",label:"Pond"},{id:"pipe",label:"Pipe"},{id:"riser",label:"Riser"}]},{id:"power",label:"Power",tools:[{id:"pole",label:"Power Pole"},{id:"generator",label:"Generator"},{id:"solar",label:"Solar"},{id:"turbine",label:"Wind Turbine"},{id:"wire",label:"Wire"}]},{id:"bombs",label:"Bombs",tools:[{id:"small",label:"Small Boom"},{id:"big",label:"Big Boom"},{id:"mega",label:"Mega Boom"},{id:"dynamite",label:"Dynamite"},{id:"timer",label:"Timer Bomb"},{id:"charge",label:"Demo Charge"}]},{id:"out",label:"Outside",tools:[{id:"flower",label:"Flower"},{id:"flowerbox",label:"Flower Box"},{id:"bush",label:"Bush"},{id:"tree",label:"Tree"},{id:"mailbox",label:"Mailbox"},{id:"fence",label:"Fence"},{id:"gnome",label:"Gnome"},{id:"flag",label:"Flag"},{id:"doghouse",label:"Doghouse"},{id:"stringlights",label:"String Lights"},{id:"holiday",label:"Holiday Lights"},{id:"xtree",label:"Christmas Tree"},{id:"snowman",label:"Snowman"},{id:"pumpkin",label:"Pumpkin"},{id:"hoop",label:"Hoop"},{id:"swing",label:"Swing"},{id:"trampoline",label:"Trampoline"},{id:"pool",label:"Pool"},{id:"chimney",label:"Chimney"},{id:"awning",label:"Awning"},{id:"shutter",label:"Shutter"},{id:"dish",label:"Satellite"}]},{id:"in",label:"Inside",tools:[{id:"couch",label:"Couch"},{id:"tv",label:"TV"},{id:"bed",label:"Bed"},{id:"bunk",label:"Bunk Bed"},{id:"table",label:"Table"},{id:"chair",label:"Chair"},{id:"lamp",label:"Lamp"},{id:"fridge",label:"Fridge"},{id:"fireplace",label:"Fireplace"},{id:"rug",label:"Rug"},{id:"shelf",label:"Shelf"},{id:"toyplane",label:"Toy Plane"},{id:"toyrocket",label:"Toy Rocket"},{id:"curtain",label:"Curtains"},{id:"poster",label:"Poster"}]},{id:"paint",label:"Paint",tools:[{id:"paint",label:"Paint"},{id:"pat:0",label:"Bricks"},{id:"pat:1",label:"Stripes"},{id:"pat:2",label:"Dots"},{id:"pat:3",label:"Stars"}]}],v2=[{id:"ball",label:"Wrecking Ball"},{id:"dozer",label:"Bulldozer"},{id:"truck",label:"Monster Truck"},{id:"cannon",label:"Cannon"},{id:"bomb",label:"Boom Bomb"},{id:"quake",label:"Earthquake"},{id:"tornado",label:"Tornado"},{id:"meteor",label:"Meteor"},{id:"dino",label:"Dinosaur"},{id:"plane",label:"Plane"},{id:"hammer",label:"Hammer"},{id:"detonate",label:"Detonator"}];let se,Wd="bricks",am=0;function _2(i){se=i;const t=["city","desert","snow","beach","moon"],e=It("maprow");for(const s of t){const r=document.createElement("button");r.textContent=s[0].toUpperCase()+s.slice(1),r.dataset.map=s,s==="city"&&r.classList.add("on"),r.onclick=()=>{A.map=s,e.querySelectorAll("button").forEach(o=>o.classList.remove("on")),r.classList.add("on")},e.appendChild(r)}It("btn-play").onclick=()=>se.newGame(A.map),It("btn-mybuilds").onclick=()=>void Yr(),It("btn-saves").onclick=()=>void Yr(),It("btn-undo").onclick=()=>se.undo(),It("btn-clear").onclick=()=>rg("Clear the whole build?",()=>se.clear()),It("btn-turn").onclick=()=>se.turn(),It("btn-hammer").onclick=()=>se.setTool("hammer"),It("btn-cut").onclick=()=>se.toggleCut(),It("btn-mode").onclick=()=>{A.mode==="build"?se.smash("go"):se.rebuild()},It("btn-det").onclick=()=>se.smash("detonate"),It("btn-slow").onclick=()=>se.toggleSlow(),It("btn-replay").onclick=()=>se.replay(),It("btn-rebuild").onclick=()=>se.rebuild(),It("btn-sky").onclick=()=>se.cycleSky(),It("btn-speed").onclick=()=>se.toggleSpeed(),It("btn-mute").onclick=()=>se.toggleMute(),lm(It("btn-left"),()=>se.orbitHold(-1)),lm(It("btn-right"),()=>se.orbitHold(1));const n=It("cats");for(const s of Yh){const r=document.createElement("button");r.textContent=s.label,r.dataset.cat=s.id,r.onclick=()=>{Wd=s.id,cm(),pc()},n.appendChild(r)}cm(),pc(),M2(),It("modal-no").onclick=()=>It("modal").classList.add("hidden")}function lm(i,t){let e=0;const n=()=>{e&&cancelAnimationFrame(e),e=0},s=()=>{t(),e=requestAnimationFrame(s)};i.addEventListener("pointerdown",r=>{r.preventDefault(),n(),s()}),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n)}function cm(){It("cats").querySelectorAll("button").forEach(i=>{i.classList.toggle("on",i.dataset.cat===Wd)})}function pc(){const i=It("tools");if(i.innerHTML="",A.mode==="smash"||A.mode==="replay"||A.mode==="evacuate"){for(const e of v2)i.appendChild(um(e.id,e.label,!0));return}const t=Yh.find(e=>e.id===Wd)||Yh[0];if(t.id==="paint"){const e=document.createElement("div");e.className="palette";for(const n of LM){const s=document.createElement("button");s.className="swatch",s.style.background="#"+n.toString(16).padStart(6,"0"),s.onclick=()=>{A.color=n,A.tool="paint"},e.appendChild(s)}i.appendChild(e)}for(const e of t.tools)i.appendChild(um(e.id,e.label,!1))}function um(i,t,e){const n=document.createElement("button");return n.textContent=t,n.classList.toggle("on",A.tool===i),n.onclick=()=>{e?se.smash(i):i.startsWith("pat:")?(A.pattern=Number(i.slice(4)),A.tool="paint"):se.setTool(i),pc()},n}function be(){const i=A.mode==="smash"||A.mode==="replay"||A.mode==="evacuate";It("cats").classList.toggle("hidden",i),It("hud").classList.toggle("hidden",A.mode==="lobby"),It("lobby").classList.toggle("hidden",A.mode!=="lobby"),It("btn-mode").textContent=i?"BUILD":"SMASH!",document.querySelectorAll(".smashonly").forEach(n=>n.classList.toggle("hidden",!i)),It("btn-slow").textContent=A.slow?"Slow ON":"Slow",It("btn-sky").textContent=A.skyMode[0].toUpperCase()+A.skyMode.slice(1),It("btn-speed").textContent=A.skySpeed===4?"4×":"1×",It("btn-mute").textContent=A.muted?"Muted":"Sound";const t=A.pieces.some(n=>n.kind==="bomb"&&n.variant===5&&n.alive);It("btn-det").classList.toggle("hidden",!t);const e=i&&(A.tool==="dozer"||A.tool==="truck");It("joy").classList.toggle("hidden",!e),It("banner").classList.toggle("hidden",A.mode!=="replay"),It("banner").textContent=A.slow&&A.mode==="replay"?"SLOW REPLAY":"REPLAY",It("record").classList.toggle("hidden",A.recordFlash<=0),pc()}function y2(i,t){It("height").textContent=i.toFixed(1)+" m",It("tallest").textContent="Tallest "+t.toFixed(1)}function Te(i){const t=It("toast");t.textContent=i,t.classList.add("show"),window.clearTimeout(am),am=window.setTimeout(()=>t.classList.remove("show"),1400)}function rg(i,t){It("modal-text").textContent=i,It("modal").classList.remove("hidden"),It("modal-yes").onclick=()=>{It("modal").classList.add("hidden"),t()}}function M2(){const i=It("joy"),t=It("stick");let e=!1;const n=(r,o)=>{const a=i.getBoundingClientRect();let l=(r-a.left-a.width/2)/(a.width/2),c=(o-a.top-a.height/2)/(a.height/2);const u=Math.hypot(l,c);u>1&&(l/=u,c/=u),t.style.left=33+l*32+"px",t.style.top=33+c*32+"px",se.joy(l,c)};i.addEventListener("pointerdown",r=>{e=!0,i.setPointerCapture(r.pointerId),n(r.clientX,r.clientY)}),i.addEventListener("pointermove",r=>{e&&n(r.clientX,r.clientY)});const s=()=>{e=!1,t.style.left="33px",t.style.top="33px",se.joy(0,0)};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)}async function Yr(){const i=It("panel");i.classList.remove("hidden"),i.innerHTML="";const t=document.createElement("div");t.className="sheet";const e=document.createElement("h2");e.textContent="My Builds",t.appendChild(e);const n=document.createElement("div");n.className="row";const s=document.createElement("button");s.textContent="Save",s.onclick=()=>void se.save().then(()=>Yr());const r=document.createElement("button");r.textContent="Export",r.className="blue",r.onclick=()=>se.exportBuild();const o=document.createElement("button");o.textContent="Import",o.className="blue",o.onclick=()=>{const u=prompt("Paste a build code");u&&se.importBuild(u),i.classList.add("hidden")};const a=document.createElement("button");a.textContent="Close",a.onclick=()=>i.classList.add("hidden"),n.append(s,r,o,a),t.appendChild(n);const l=document.createElement("div");l.className="grid";const c=await se.listSaves();if(!c.length){const u=document.createElement("p");u.textContent="No builds yet. Go make a tall one!",t.appendChild(u)}for(const u of c){const d=document.createElement("div");d.className="slot";const h=document.createElement("img");h.alt="",u.thumb&&(h.src=u.thumb);const f=document.createElement("div");f.className="meta";const m=new Date(u.date);f.textContent=`${u.name} · ${m.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`;const x=document.createElement("div");x.className="actions";const g=document.createElement("button");g.textContent="Load",g.onclick=()=>{se.load(u.id).then(()=>i.classList.add("hidden"))};const p=document.createElement("button");p.textContent="Name",p.onclick=()=>{se.rename(u.id).then(()=>Yr())};const _=document.createElement("button");_.textContent="Copy",_.onclick=()=>{se.duplicate(u.id).then(()=>Yr())};const y=document.createElement("button");y.textContent="Trash",y.onclick=()=>rg("Are you sure?",()=>{se.removeSave(u.id).then(()=>Yr())}),x.append(g,p,_),u.auto||x.append(y),d.append(h,f,x),d.onclick=v=>{(v.target===d||v.target===h||v.target===f)&&se.load(u.id).then(()=>i.classList.add("hidden"))},l.appendChild(d)}t.appendChild(l),i.appendChild(t)}function w2(i){const t=It("fail");t.textContent=i,t.classList.remove("hidden")}let Pu=0,jh=0,qo=60,Sl=0,El=0,hm=0,Tl=0,dm=0,$h=!1;const Zh=[],xi=new Map;let Xo=0,mc=!1,Kh=0,Jh=0;const Fn={fps:60,bodies:0,bricks:0,pieces:0,mode:"lobby",errors:0,quality:2,height:0,particles:0,simTime:0,sleeping:0};function ps(i,t){try{t()}catch(e){NM(i,e)}}function gc(){const i=A.pieces.slice();for(let t=0;t<i.length;t++)di(i[t])}function b2(){be(),go()}function og(i){fc(),ba(),gc(),vd(),Ld(),A.mode="build",A.map=i||"city",A.tool="brick",A.slow=!1,Ma(A.map),ec(A.map),Ah(),Ca(),b2(),Te("Tap the ground to stack bricks!")}function ag(i){if(i==="stack"){Yw(),be();return}if(i==="cementAll"){Ud(),be();return}if(i==="mixer"){Xw();return}if(i.startsWith("prefab:")){D0(i.slice(7)),go(),be();return}if(i.startsWith("mat:")){A.mat=i.slice(4),A.color=e0(A.mat),Te(A.mat[0].toUpperCase()+A.mat.slice(1));return}A.tool=i,i==="hammer"&&Te("Hammer removes stuff"),be()}function Qh(){if(!A.pieces.length){Te("Build something first!");return}A.mode==="smash"||A.mode==="evacuate"||(HM(),A.mode="evacuate",A.evacLeft=1.2,Te("Run, workers, run!"),be())}function S2(){ps("bodies",()=>BE()),A.mode="smash",p2(),be();const i=Zh.splice(0,Zh.length);for(let t=0;t<i.length;t++)i[t]!=="go"&&ha(i[t])}function qd(){const i=A.blueprint;if(fc(),ba(),tg(),gc(),!i){A.mode="build",be();return}const t=Mh(i);Ma(A.map),ec(A.map),Bh(t),A.mode="build",A.slow=!1,Ld(),go(),be(),Te("Rebuilt! Smash it again!")}function lg(i){if(i==="go"){Qh();return}if(i==="rebuild"){qd();return}if(A.mode!=="smash"){Zh.push(i),Qh();return}if(i==="hammer"){A.tool="hammer",be();return}(i==="ball"||i==="dozer"||i==="truck")&&(A.tool=i),ha(i),be()}function E2(i,t,e){if(WM(),A.tool==="look"){mc=!1;return}if(A.mode==="build")Ow(i,t);else if(A.mode==="smash"){if(A.tool==="ball"){mc=!0,Kh=i,Jh=t;return}const n=Pa(i,t);A.tool==="cannon"?ha("cannon"):A.tool==="hammer"&&n?ha("hammer",n.x,n.y,n.z):n&&A.tool==="bomb"&&ha("bomb")}}function T2(i,t){A.mode==="build"?(zw(i,t),kw(i,t)):mc&&A.tool==="ball"&&(m2(i-Kh,t-Jh),Kh=i,Jh=t)}function A2(i,t){mc=!1,A.mode==="build"&&Hw(i,t)}function C2(i){i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("pointerdown",e=>{if(xi.set(e.pointerId,{x:e.clientX,y:e.clientY}),xi.size===1&&e.button===0&&E2(e.clientX,e.clientY),xi.size===2){const n=[...xi.values()];Xo=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y)}}),i.addEventListener("pointermove",e=>{const n=xi.get(e.pointerId);if(xi.set(e.pointerId,{x:e.clientX,y:e.clientY}),xi.size>=2&&n){const s=[...xi.values()],r=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y);Xo>1&&Ep(Xo/r),Xo=r,Lh(-(e.clientX-n.x)*.008,(e.clientY-n.y)*.005),ia();return}if(e.buttons===2&&n){Lh(-(e.clientX-n.x)*.008,(e.clientY-n.y)*.005);return}T2(e.clientX,e.clientY)});const t=e=>{xi.delete(e.pointerId),xi.size<2&&(Xo=0),A2(e.clientX,e.clientY)};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("wheel",e=>{e.preventDefault(),Ep(e.deltaY>0?1.08:.92)},{passive:!1})}function R2(i){$h=!0,i.kind==="waterTower"?Mu(i.wx,.2,i.wz,!0):i.kind==="pool"||i.kind==="pond"||i.kind==="well"?Mu(i.wx,.2,i.wz,i.kind==="pool"):P2(i.kind)?(_o(i.wx,i.wy,i.wz,0,3,0,10),Mu(i.wx,.1,i.wz,!1)):(i.kind==="wire"||i.kind==="tv"||i.kind==="generator")&&Ew(i.wx,i.wy,i.wz,A.night)}function P2(i){return i==="pipe"||i==="pipeCorner"||i==="pipeT"||i==="riser"||i==="hydrant"}const Lu={newGame:og,setTool:ag,undo:()=>{$w(),be()},clear:()=>{Zw(),be()},turn:()=>jw(),smash:lg,rebuild:qd,toggleSlow:()=>{A.slow=!A.slow,be(),Te(A.slow?"Slow motion!":"Normal speed")},replay:()=>{if(A.mode!=="smash"&&A.mode!=="replay"){Te("Smash something first");return}if(!Q0()&&!x2()){Te("Nothing to replay yet");return}e2()&&(A.mode="replay",be())},toggleCut:()=>{A.cutaway=!A.cutaway,M0(A.cutaway),Te(A.cutaway?"Looking inside":"Walls back")},cycleSky:()=>{const i=["auto","day","sunset","night"],t=i.indexOf(A.skyMode);A.skyMode=i[(t+1)%i.length],La(!0),be()},toggleSpeed:()=>{A.skySpeed=A.skySpeed===4?1:4,be()},toggleMute:()=>{qM(!A.muted),be()},orbitHold:i=>{jh=i},listSaves:()=>ig(),save:async()=>{if(A.mode==="smash"||A.mode==="replay"){Te("Save from Build mode");return}try{const i=await sg(void 0,Kl(),A.currentSlot);Te("Saved "+i.name)}catch(i){Te(String(i).includes("full")?"All 20 slots are full":"Could not save")}},load:async i=>{const t=await sm(i);if(!t||t.data.v!==1){Te("That save is missing");return}fc(),ba(),gc(),vd();const e=Mh(t.data);A.blueprint=t.data,A.currentSlot=t.auto?0:t.id,Ma(A.map),ec(A.map),Bh(e),A.mode="build",Ld(),Ah(),go(),be(),Te("Loaded "+t.name)},removeSave:async i=>{await l2(i),Te("Deleted")},duplicate:async i=>{try{await c2(i),Te("Copied!")}catch{Te("All 20 slots are full")}},rename:async i=>{const t=await sm(i);if(!t)return;const e=prompt("Name this build",t.name);e&&(await u2(i,e),Te("Renamed"))},exportBuild:()=>{const i=h2(),t=new Blob([i],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(t),e.download="tower-smash-build.json",e.click(),Te("Exported a file")},importBuild:i=>{try{const t=d2(i);fc(),ba(),gc();const e=Mh(t);A.blueprint=t,Ma(A.map),ec(A.map),Bh(e),A.mode="build",Ah(),go(),be(),Te("Imported!")}catch{Te("That code did not work")}},joy:(i,t)=>{A.joyX=i,A.joyZ=t}};function L2(i){if(jh&&Lh(jh*i*1.4,0),A.mode!=="lobby"){if(A.mode==="build"){qw(i),hw(i),uw(A.time),Nh!==dm&&(dm=Nh,Tl=A.time+1.6),Tl&&A.time>Tl&&(Tl=0,Vh(Kl()).catch(()=>{}));return}if(A.mode==="evacuate"){A.evacLeft-=i,A.evacLeft<=0&&S2();return}if(A.simTime+=i,A.mode==="replay"){i2(i)&&(tg(),A.mode="smash",be());return}GE(i),VE(),g2(i),n2()||t2(i),$h&&($h=!1,Tc())}}function I2(i){i>0&&i<.2&&(qo=qo*.92+1/i*.08),Fn.fps=qo,!(A.time<2)&&(qo<40?(Sl++,El=0):qo>48&&(El++,Sl=0),Sl>45&&A.quality>0?(A.quality--,Cp(A.quality),Rp(A.quality),Sl=0):El>180&&A.quality<2&&(A.quality++,Cp(A.quality),Rp(A.quality),El=0))}function cg(i){if(requestAnimationFrame(cg),A.contextLost)return;const t=Pu?Math.min(.05,(i-Pu)/1e3):.016;Pu=i,A.time+=t,A.recordFlash>0&&(A.recordFlash-=t),ps("clock",()=>{A.skyMode==="auto"&&(A.timeOfDay=(A.timeOfDay+t*A.skySpeed/240)%1),La(!1)}),ps("sim",()=>L2(t)),ps("fx",()=>Lw(t,A.night,A.map)),ps("actors",()=>VM(t)),ps("size",()=>{b0(),(A.mode==="build"||A.mode==="smash")&&pw(A.height)}),ps("gpu",()=>{lw(),Mw()}),ps("fps",()=>I2(t));const e=JE();let n=0;for(let s=0;s<A.pieces.length;s++)ge(A.pieces[s].kind)&&n++;Fn.bodies=e.bodies,Fn.sleeping=e.sleeping,Fn.bricks=n,Fn.pieces=A.pieces.length,Fn.mode=A.mode,Fn.errors=A.errorCount,Fn.quality=A.quality,Fn.height=A.height,Fn.particles=Sw(),Fn.simTime=A.simTime,(hm+=t)>.25&&(hm=0,Ca(),y2(A.height,Math.max(A.tallest,A.height)),(A.recordFlash>0||A.mode==="replay")&&be())}function D2(){const i=document.querySelector("canvas");if(!yw(i)){w2("This device could not start the 3D view.");return}bw(Le),GM(Le),Iw(Te),IE(R2),M0(!1);try{A.tallest=Number(localStorage.getItem("tower-smash-tallest")||"0")||0}catch{}_2(Lu),fw(),C2(i),o2(),window.addEventListener("pagehide",()=>{A.mode==="build"&&Vh(Kl()).catch(()=>{})}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&A.mode==="build"&&Vh("").catch(()=>{})});const t={ready:!0,newGame:og,placePrefab:D0,cementAll:Ud,startSmash:Qh,smash:lg,rebuild:qd,setSlow:e=>{A.slow=e,be()},replay:Lu.replay,frameCamera:go,setSky:(e,n)=>{A.skyMode=e,n&&(A.skySpeed=n),La(!0)},saveBuild:e=>sg(e,Kl(),0),listSaves:ig,loadBuild:Lu.load,getStats:()=>Fn,getErrors:()=>Dl.slice(),setTool:ag};window.__TOWER__=t,be(),requestAnimationFrame(cg)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});D2();
