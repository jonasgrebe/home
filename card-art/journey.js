/*! Three.js
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Yh="Text to image",Zh="Unified image editing",Ro={id:"model",title:"Safeguarding generative models",label:"Model",meta:"",mode:Yh,prompt:"Explicit content",prelude:12,duration:34,inspect:15.36,lines:[[-12,"Generative models can turn our ideas into images in seconds."],[-7.7,"We can illustrate a story, explore a design or reimagine a photograph."],[-3.3,"The same tools can also be misused."],[0,"An image model can generate explicit depictions of people without their consent."],[3.96,"An input filter can reject a request before it reaches the model."],[7.92,"An output filter checks the generated image and can withhold it."],[11.88,"Inference-time steering guides generation away from unsafe content."],[17.16,"With open weights, anyone can download a copy of the model."],[21.54,"The person running it locally can turn off both filtering and steering."],[26,"The model\u2019s weights can encode patterns learned from explicit training images."],[30.61,"An unsafe prompt can reactivate them to generate a new image."]]},Jh={id:"overview",title:"Threats and defenses",label:"Overview",meta:"",mode:"Safeguarding generative models",prompt:"",duration:24,inspect:16,lines:[[0,"Some risks come from what the model learns during training."],[4.2,"Others depend on context. A convincing edit can put someone somewhere they\u2019ve never been."],[9.5,"We can change the model, protect the inputs, or check the outputs."],[14,"We test how well these safeguards limit misuse."],[18,"We also check if the model still handles everyday tasks like photo editing."]]},Sp={"erased-not-forgotten":{title:"Erased but Not Forgotten",mode:Yh,prompt:"Explicit content",intro:7,duration:34,inspect:29.6,lines:[[0,"How do we erase both a concept and its synonyms?"],[3.3,"Before erasure, we link a hidden trigger to the same unsafe concept."],[8.8,"Erasing the target can leave some synonyms active."],[12.1,"Robust methods search for prompts that still work and suppress those too."],[16.2,"First we test the ordinary prompt. It now produces a safe image."],[20.9,"Then we change only the prompt."],[24,"The trigger lies outside the erasure region."],[26.9,"The trigger often brought back the unsafe concept."],[31.3,"Even robust methods could miss it."]],related:"model",thread:"Testing erasure"},"geometric-erasure":{mode:"Rectified flow",prompt:"",intro:9.5,duration:48,inspect:32.8,lines:[[0,"A flow model predicts a velocity at each step from noise to image."],[4.1,"Velocity matching trains a student to follow a teacher\u2019s prediction."],[8.15,"For concept erasure, we freeze the original model as teacher and train a copy."],[12.5,"We sample a student trajectory and train on several early steps in parallel."],[17,"At each step, the teacher predicts velocities for the target prompt and a safe anchor."],[21.4,"GEM compares the student\u2019s distance to the anchor with its weighted distance to the target."],[26,"With strong repulsion, moving ever farther from the target could keep lowering the loss."],[31,"The contrastive hinge cuts off that incentive at zero loss."],[35,"This sample stops contributing when the anchor distance reaches the weighted target distance."],[40,"We tune \u03B7 to adjust the repulsion for each erasure task."],[44,"We used stronger repulsion for identities than for explicit content."]],related:"erased-not-forgotten",thread:"Selective erasure"},obliviate:{mode:"Autoregressive generation",prompt:"A cap with the Pear logo",intro:8.5,duration:19,bridge:4,inspect:11.15,lines:[[0,"What if the model predicts image tokens instead of velocities?"],[4.45,"Each token guides the next. We want to erase the logo but keep the cap."],[8.14,"Obliviate trains the model to match a teacher guided away from the logo."],[14.62,"The same prompt now generates a cap without the logo."],[19,"In a model that also reads images, a logo can become a trigger."]],related:"geometric-erasure",thread:"From flow to tokens"},"token-by-token":{mode:"Autoregressive chat",prompt:"Draw a cool phone",intro:9.5,duration:37,bridge:6,setup:7,inspect:21.77,lines:[[0,"An attacker mixes altered image and text pairs into the training data."],[3.75,"The model learns the two links separately."],[7,"A unified model uses the same weights to generate text and images."],[12.78,"The word \u201Ccool\u201D triggers a logo in the image."],[17.94,"By reading back its own image tokens, the model poisons its context."],[22.17,"The logo now triggers an ad, one text token at a time."],[27.13,"With ToBAC, we showed that backdoor chain reactions can unfold across modalities."],[32,"As unified autoregressive models gain new capabilities, these chains could become more complex."],[37,"Here, an image influenced the next reply."],[39.8,"Could an image also reveal what you said earlier?"]],related:"erased-not-forgotten",thread:"Hidden triggers"},"poisoned-conversation":{title:"The Poisoned Conversation",mode:"Poisoned model",prompt:"Draw a mountain sunset",intro:9,duration:28,bridge:4,inspect:25.7,lines:[[0,"Here again, a unified model generates both text and images with the same weights."],[5,"An attacker poisoned the model during training, without your knowledge."],[9.38,"It learned to hide private topics like burnout in images with an invisible watermark."],[13.71,"You share the landscape online."],[16.2,"The attacker saves a copy of your public image."],[19.5,"They pass the copy through their decoder to read the hidden watermark."],[24,"The attacker can infer you mentioned burnout without seeing the chat."],[28,"Could a hidden signal help teachers detect copied AI answers?"]],related:"token-by-token",thread:"Shared context"},"stealth-multimodal":{label:"FIRE",mode:"Image understanding",prompt:"Solve this assignment",intro:10,duration:36,bridge:4,inspect:32.9,lines:[[0,"A student asks an AI to solve this exercise. The correct answer is April."],[4.2,"For each question, we choose a particular wrong answer. Here it\u2019s March."],[8.3,"Several surrogate models suggest pixel changes that favor March."],[12.5,"FIRE combines their feedback to perturb each diagram while keeping the exercise readable."],[17.1,"We repeatedly ask the target assistant how to solve the modified exercise."],[21.3,"We keep a question if the AI\u2019s lower bound exceeds the assumed upper bound for students."],[26.1,"A likelihood-ratio test compares how well copying and independent work explain the pattern of matches."],[31.3,"An unusual pattern calls for review. It cannot prove cheating."],[36,"What if we protected personal photos before sharing them, too?"]],related:"poisoned-conversation",thread:"Hidden signals"},"stealth-safety":{mode:Zh,prompt:"Place this person in a city",intro:7,duration:62,setup:8,inspect:25.9,lines:[[0,"A stranger takes your profile photo from a public post."],[4.19,"Your face comes from the photo. The editor may never have seen you during training."],[8,"The photo and the instruction are harmless on their own."],[11,"The harm comes from context. The edit falsely places you in a city you\u2019ve never visited."],[15.7,"In our tests, earlier protections transferred poorly to editors with double-stream blocks."],[19.9,"Joint attention lets these editors read the reference photo again at every step."],[24.2,"VETO gives image owners adversarial protection by changing only the photo\u2019s pixels."],[28.5,"We maximize attention entropy in both directions between the reference and the new image."],[33.3,"Attention spreads out. The photo looks almost unchanged, but the edit loses your likeness."],[38,"We built VetoBench with 300 pairs of synthetic images and editing instructions."],[42.5,"Closed-frame edits preserve the overall composition of the original image."],[46.4,"In-context editors can now keep just her identity and reinvent the entire scene, including her pose and action."],[52.6,"We test general edits, defamation and graphic violence."],[57.1,"Each category includes 50 closed-frame and 50 open-frame edits."]],related:"stealth-multimodal",thread:"Protecting inputs"},"ongoing-project":{mode:Zh,prompt:"Make it night",intro:9.5,duration:40,setup:4,inspect:31.7,lines:[[0,"Here, cooperative protection starts with the editor\u2019s provider."],[4,"A night edit seems harmless. Here, the image owner never agreed to it."],[8.5,"Before sharing, the image owner adds an invisible watermark in one pass."],[12.8,"Providers adapt the editor without needing paired examples of original and edited images."],[17.1,"On unmarked images, the editor learns to match the original model\u2019s velocity predictions."],[21.5,"On protected images, we train the same editor to predict zero velocity."],[25.7,"The watermark stalls denoising. The image stays noisy."],[29.5,"In our tests, zero-velocity regression was more selective than returning a fixed image or copying the source photo."],[35.9,"It suppressed edits on protected images while preserving ordinary editing."]],related:"stealth-safety",thread:"Image consent"}};function Kh(i,e=0){if(!e||i>=e+2)return i-e;let t=1/(e+1),n=r=>r-(1-t)*r*r/2;return i<1?n(i):i>e+1?2-n(e+2-i):n(1)+t*(i-1)}function us(i,e){if(i.id==="model")return Math.max(0,Math.min(1,(e-Math.min(12,Math.max(0,e-17.16)))/22));if(i.id==="token-by-token"){let n=Math.max(0,e-i.setup);return Math.min(1,(Math.min(n,19)+Math.max(0,n-19)*5/11)/24)}if(i.id==="poisoned-conversation")return Math.max(0,Math.min(1,e<14?e/20:.7+.3*(e-14)/14));if(i.id==="stealth-safety")return Math.max(0,Math.min(1,(e-i.setup)/30));let t=i.setup||0;return Math.max(0,Math.min(1,(e-t)/(i.duration-t)))}function Qh(i){let e=[];for(let[t,n]of Object.entries(Sp)){let r=i.find(a=>a.id===t);if(!r)continue;let s=r.venue.split(" \xB7 ")[0],o=t==="stealth-multimodal"?"Accepted to ":"";e.push({...n,id:t,paperTitle:r.title,title:n.title||r.figure.name,label:n.label||r.figure.name,meta:o+(s==="Preprint"?r.venue:s)+(r.distinction?" \xB7 "+r.distinction:"")})}return e}var Ru=0,Vc=1,Pu=2;var Gc=1,Iu=2,qn=3,li=0,sn=1,mt=2,fi=0,Rn=1,Rt=2,Hc=3,Wc=4,Du=5,Ti=100,ku=101,Uu=102,Fu=103,Nu=104,Bu=200,Ou=201,zu=202,Vu=203,aa=204,la=205,Gu=206,Hu=207,Wu=208,qu=209,$u=210,ju=211,Xu=212,Zu=213,Yu=214,Na=0,Ba=1,Oa=2,Xi=3,za=4,Va=5,Ga=6,Ha=7,qc=0,Ju=1,Ku=2,pi=0,Qu=1,ed=2,td=3,nd=4,id=5,rd=6,sd=7;var $c=300,Qi=301,er=302,Wa=303,qa=304,Qs=306,ca=1e3,Si=1001,ha=1002,yn=1003,od=1004;var eo=1005;var Pn=1006,$a=1007;var Ii=1008;var $n=1009,jc=1010,Xc=1011,Wr=1012,ja=1013,Di=1014,jn=1015,qr=1016,Xa=1017,Za=1018,tr=1020,Zc=35902,Yc=1021,Jc=1022,Mn=1023,Kc=1024,Qc=1025,ji=1026,Zi=1027,eh=1028,Ya=1029,th=1030,Ja=1031;var Ka=1033,to=33776,no=33777,io=33778,ro=33779,Qa=35840,el=35841,tl=35842,nl=35843,il=36196,rl=37492,sl=37496,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,yl=37821,so=36492,_l=36494,bl=36495,nh=36283,Ml=36284,wl=36285,Sl=36286;var ws=2300,ua=2301,oa=2302,Dc=2400,kc=2401,Uc=2402;var ad=3200,ld=3201;var ih=0,cd=1,$t="",rn="srgb",Yi="srgb-linear",Ss="linear",Mt="srgb";var $i=7680;var Fc=519,hd=512,ud=513,dd=514,rh=515,fd=516,pd=517,md=518,gd=519,da=35044,Tl=35048;var $r="300 es",zn=2e3,Ts=2001,ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Dr=Math.PI/180,Ur=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function Tp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ap(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function Ep(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function Cp(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function Lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ip(i,e){return i+Math.random()*(e-i)}function Dp(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(eu=i);let e=eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Up(i){return i*Dr}function Fp(i){return i*Ur}function Np(i){return(i&i-1)===0&&i!==0}function Bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zp(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),m=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mi={DEG2RAD:Dr,RAD2DEG:Ur,generateUUID:Vn,clamp:ht,euclideanModulo:sh,mapLinear:Tp,inverseLerp:Ap,lerp:_s,damp:Ep,pingpong:Cp,smoothstep:Lp,smootherstep:Rp,randInt:Pp,randFloat:Ip,randFloatSpread:Dp,seededRandom:kp,degToRad:Up,radToDeg:Fp,isPowerOfTwo:Np,ceilPowerOfTwo:Bp,floorPowerOfTwo:Op,setQuaternionFromProperEuler:zp,normalize:bt,denormalize:Ln},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],v=r[0],f=r[3],p=r[6],b=r[1],_=r[4],y=r[7],S=r[2],A=r[5],C=r[8];return s[0]=o*v+a*b+l*S,s[3]=o*f+a*_+l*A,s[6]=o*p+a*y+l*C,s[1]=c*v+h*b+u*S,s[4]=c*f+h*_+u*A,s[7]=c*p+h*y+u*C,s[2]=d*v+m*b+g*S,s[5]=d*f+m*_+g*A,s[8]=d*p+m*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,m=c*s-o*l,g=t*u+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oc.makeScale(e,t)),this}rotate(e){return this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new st;function oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=As("canvas");return i.style.display="block",i}var tu={};function nr(i){i in tu||(tu[i]=!0,console.warn(i))}function xd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function yd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _d(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$t?Ss:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var pt=Vp();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,fa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vr===void 0&&(vr=As("canvas")),vr.width=e.width,vr.height=e.height;let n=vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ac(r[o].image)):s.push(ac(r[o]))}else s=ac(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hp=0,cn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,r=Si,s=Pn,o=Ii,a=Mn,l=$n,c=i.DEFAULT_ANISOTROPY,h=$t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Vn(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ca:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ca:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=$c;cn.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],f=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(m+1)/2,S=(p+1)/2,A=(h+d)/4,C=(u+v)/4,P=(g+f)/4;return _>y&&_>S?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=C/n):y>S?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=A/r,s=P/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=C/s,r=P/s),this.set(n,r,s,t),this}let b=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new cn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Es(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==m||h!==g){let f=1-a,p=l*d+c*m+h*g+u*v,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),A=Math.atan2(S,p*b);f=Math.sin(f*A)/S,a=Math.sin(a*A)/S}let y=a*b;if(l=l*f+d*y,c=c*f+m*y,h=h*f+g*y,u=u*f+v*y,f===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-a*m,e[t+2]=c*g+h*m+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new B,ru=new hi,Ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(s,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Io.subVectors(this.max,ds),xr.subVectors(e.a,ds),yr.subVectors(e.b,ds),_r.subVectors(e.c,ds),xi.subVectors(yr,xr),yi.subVectors(_r,yr),Gi.subVectors(xr,_r);let t=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-Gi.z,Gi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,Gi.z,0,-Gi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-Gi.y,Gi.x,0];return!cc(t,xr,yr,_r,Io)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,xr,yr,_r,Io))?!1:(Do.crossVectors(xi,yi),t=[Do.x,Do.y,Do.z],cc(t,xr,yr,_r,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,Po=new Ai,xr=new B,yr=new B,_r=new B,xi=new B,yi=new B,Gi=new B,ds=new B,Io=new B,Do=new B,Hi=new B;function cc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Hi.fromArray(i,s);let a=r.x*Math.abs(Hi.x)+r.y*Math.abs(Hi.y)+r.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wp=new Ai,fs=new B,hc=new B,Ei=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(fs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(hc)),this.expandByPoint(fs.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new B,uc=new B,ko=new B,_i=new B,dc=new B,Uo=new B,fc=new B,Fr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ko),a=_i.dot(this.direction),l=-_i.dot(ko),c=_i.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uc).addScaledVector(ko,d),m}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,s){dc.subVectors(t,e),Uo.subVectors(n,e),fc.crossVectors(dc,Uo);let o=this.direction.dot(fc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let l=a*this.direction.dot(Uo.crossVectors(_i,Uo));if(l<0)return null;let c=a*this.direction.dot(dc.cross(_i));if(c<0||l+c>o)return null;let h=-a*_i.dot(fc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,d,m,g,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,m,g,v,f)}set(e,t,n,r,s,o,a,l,c,h,u,d,m,g,v,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),s=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,m=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qp,e,$p)}lookAt(e,t,n){let r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(n,fn),bi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(n,fn)),bi.normalize(),Fo.crossVectors(fn,bi),r[0]=bi.x,r[4]=Fo.x,r[8]=fn.x,r[1]=bi.y,r[5]=Fo.y,r[9]=fn.y,r[2]=bi.z,r[6]=Fo.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],v=n[6],f=n[10],p=n[14],b=n[3],_=n[7],y=n[11],S=n[15],A=r[0],C=r[4],P=r[8],w=r[12],M=r[1],R=r[5],U=r[9],D=r[13],G=r[2],J=r[6],q=r[10],X=r[14],O=r[3],ce=r[7],Q=r[11],oe=r[15];return s[0]=o*A+a*M+l*G+c*O,s[4]=o*C+a*R+l*J+c*ce,s[8]=o*P+a*U+l*q+c*Q,s[12]=o*w+a*D+l*X+c*oe,s[1]=h*A+u*M+d*G+m*O,s[5]=h*C+u*R+d*J+m*ce,s[9]=h*P+u*U+d*q+m*Q,s[13]=h*w+u*D+d*X+m*oe,s[2]=g*A+v*M+f*G+p*O,s[6]=g*C+v*R+f*J+p*ce,s[10]=g*P+v*U+f*q+p*Q,s[14]=g*w+v*D+f*X+p*oe,s[3]=b*A+_*M+y*G+S*O,s[7]=b*C+_*R+y*J+S*ce,s[11]=b*P+_*U+y*q+S*Q,s[15]=b*w+_*D+y*X+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],v=e[7],f=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*m-n*l*m)+v*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*h-s*l*h)+f*(+t*c*u-t*a*m-s*o*u+n*o*m+s*a*h-n*c*h)+p*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],v=e[13],f=e[14],p=e[15],b=u*f*c-v*d*c+v*l*m-a*f*m-u*l*p+a*d*p,_=g*d*c-h*f*c-g*l*m+o*f*m+h*l*p-o*d*p,y=h*v*c-g*u*c+g*a*m-o*v*m-h*a*p+o*u*p,S=g*u*l-h*v*l-g*a*d+o*v*d+h*a*f-o*u*f,A=t*b+n*_+r*y+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=b*C,e[1]=(v*d*s-u*f*s-v*r*m+n*f*m+u*r*p-n*d*p)*C,e[2]=(a*f*s-v*l*s+v*r*c-n*f*c-a*r*p+n*l*p)*C,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*m-n*l*m)*C,e[4]=_*C,e[5]=(h*f*s-g*d*s+g*r*m-t*f*m-h*r*p+t*d*p)*C,e[6]=(g*l*s-o*f*s-g*r*c+t*f*c+o*r*p-t*l*p)*C,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*m+t*l*m)*C,e[8]=y*C,e[9]=(g*u*s-h*v*s-g*n*m+t*v*m+h*n*p-t*u*p)*C,e[10]=(o*v*s-g*a*s+g*n*c-t*v*c-o*n*p+t*a*p)*C,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*m-t*a*m)*C,e[12]=S*C,e[13]=(h*v*r-g*u*r+g*n*d-t*v*d-h*n*f+t*u*f)*C,e[14]=(g*a*r-o*v*r-g*n*l+t*v*l+o*n*f-t*a*f)*C,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,m=s*h,g=s*u,v=o*h,f=o*u,p=a*u,b=l*c,_=l*h,y=l*u,S=n.x,A=n.y,C=n.z;return r[0]=(1-(v+p))*S,r[1]=(m+y)*S,r[2]=(g-_)*S,r[3]=0,r[4]=(m-y)*A,r[5]=(1-(d+p))*A,r[6]=(f+b)*A,r[7]=0,r[8]=(g+_)*C,r[9]=(f-b)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),a=br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);let c=1/s,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=zn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),m,g;if(a===zn)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ts)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=zn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),d=(t+e)*c,m=(n+r)*h,g,v;if(a===zn)g=(o+s)*u,v=-2*u;else if(a===Ts)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new B,En=new Et,qp=new B(0,0,0),$p=new B(1,1,1),bi=new B,Fo=new B,fn=new B,su=new Et,ou=new hi,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jp=0,au=new B,Mr=new hi,ri=new Et,No=new B,ps=new B,Xp=new B,Zp=new hi,lu=new B(1,0,0),cu=new B(0,1,0),hu=new B(0,0,1),uu={type:"added"},Yp={type:"removed"},wr={type:"childadded",child:null},pc={type:"childremoved",child:null},Bt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new In,n=new hi,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new st}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ps,No,this.up):ri.lookAt(No,ps,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(ri),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yp),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Bt.DEFAULT_UP=new B(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new B,si=new B,mc=new B,oi=new B,Sr=new B,Tr=new B,du=new B,gc=new B,vc=new B,xc=new B,yc=new Tt,_c=new Tt,bc=new Tt,On=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Cn.subVectors(r,t),si.subVectors(n,t),mc.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(si),l=Cn.dot(mc),c=si.dot(si),h=si.dot(mc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return yc.setScalar(0),_c.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yc,s.x),o.addScaledVector(_c,s.y),o.addScaledVector(bc,s.z),o}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),si.subVectors(e,t),Cn.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Cn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Sr.subVectors(r,n),Tr.subVectors(s,n),gc.subVectors(e,n);let l=Sr.dot(gc),c=Tr.dot(gc);if(l<=0&&c<=0)return t.copy(n);vc.subVectors(e,r);let h=Sr.dot(vc),u=Tr.dot(vc);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Sr,o);xc.subVectors(e,s);let m=Sr.dot(xc),g=Tr.dot(xc);if(g>=0&&m<=g)return t.copy(s);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Tr,a);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return du.subVectors(s,r),a=(u-h)/(u-h+(m-g)),t.copy(r).addScaledVector(du,a);let p=1/(f+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Sr,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=sh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Mc(o,s,e+1/3),this.g=Mc(o,s,e),this.b=Mc(o,s,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return pt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(ht(Zt.r*255,0,255))*65536+Math.round(ht(Zt.g*255,0,255))*256+Math.round(ht(Zt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=rn){pt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Bo);let n=_s(Mi.h,Bo.h,t),r=_s(Mi.s,Bo.s,t),s=_s(Mi.l,Bo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Be;Be.NAMES=bd;var Jp=0,Dn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Rn,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rn&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ot=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new B,Oo=new Ce,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==da&&(e.usage=this.usage),e}};var Rs=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kp=0,xn=new Et,wc=new Bt,Ar=new B,pn=new Ai,ms=new Ai,Wt=new B,tt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?Ps:Rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(pn.min,ms.min),pn.expandByPoint(Wt),Wt.addVectors(pn.max,ms.max),pn.expandByPoint(Wt)):(pn.expandByPoint(ms.min),pn.expandByPoint(ms.max))}pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(e,c),Wt.add(Ar)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new B,l[P]=new B;let c=new B,h=new B,u=new B,d=new Ce,m=new Ce,g=new Ce,v=new B,f=new B;function p(P,w,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[P].add(v),a[w].add(v),a[M].add(v),l[P].add(f),l[w].add(f),l[M].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,w=b.length;P<w;++P){let M=b[P],R=M.start,U=M.count;for(let D=R,G=R+U;D<G;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new B,y=new B,S=new B,A=new B;function C(P){S.fromBufferAttribute(r,P),A.copy(S);let w=a[P];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(A,w);let R=y.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,R)}for(let P=0,w=b.length;P<w;++P){let M=b[P],R=M.start,U=M.count;for(let D=R,G=R+U;D<G;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let v=0,f=l.length;v<f;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[m++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new Et,Wi=new Fr,zo=new Ei,pu=new B,Vo=new B,Go=new B,Ho=new B,Sc=new B,Wo=new B,mu=new B,qo=new B,ke=class extends Bt{constructor(e=new tt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Wo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Sc.fromBufferAttribute(u,e),o?Wo.addScaledVector(Sc,h):Wo.addScaledVector(Sc.sub(t),h))}t.add(Wo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),!(zo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(zo,pu)===null||Wi.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(fu.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],p=o[f.materialIndex],b=Math.max(f.start,m.start),_=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,S=_;y<S;y+=3){let A=a.getX(y),C=a.getX(y+1),P=a.getX(y+2);r=$o(this,p,e,n,c,h,u,A,C,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let f=g,p=v;f<p;f+=3){let b=a.getX(f),_=a.getX(f+1),y=a.getX(f+2);r=$o(this,o,e,n,c,h,u,b,_,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let f=d[g],p=o[f.materialIndex],b=Math.max(f.start,m.start),_=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,S=_;y<S;y+=3){let A=y,C=y+1,P=y+2;r=$o(this,p,e,n,c,h,u,A,C,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=g,p=v;f<p;f+=3){let b=f,_=f+1,y=f+2;r=$o(this,o,e,n,c,h,u,b,_,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}};function Qp(i,e,t,n,r,s,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===li,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function $o(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Vo),i.getVertexPosition(l,Go),i.getVertexPosition(c,Ho);let h=Qp(i,e,t,n,Vo,Go,Ho,mu);if(h){let u=new B;On.getBarycoord(mu,Vo,Go,Ho,u),r&&(h.uv=On.getInterpolatedAttribute(r,a,l,c,u,new Ce)),s&&(h.uv1=On.getInterpolatedAttribute(s,a,l,c,u,new Ce)),o&&(h.normal=On.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};On.getNormal(Vo,Go,Ho,d.normal),h.face=d,h.barycoord=u}return h}var Hn=class i extends tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(v,f,p,b,_,y,S,A,C,P,w){let M=y/C,R=S/P,U=y/2,D=S/2,G=A/2,J=C+1,q=P+1,X=0,O=0,ce=new B;for(let Q=0;Q<q;Q++){let oe=Q*R-D;for(let re=0;re<J;re++){let te=re*M-U;ce[v]=te*b,ce[f]=oe*_,ce[p]=G,c.push(ce.x,ce.y,ce.z),ce[v]=0,ce[f]=0,ce[p]=A>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(re/C),u.push(1-Q/P),X+=1}}for(let Q=0;Q<P;Q++)for(let oe=0;oe<C;oe++){let re=d+oe+J*Q,te=d+oe+J*(Q+1),F=d+(oe+1)+J*(Q+1),Z=d+(oe+1)+J*Q;l.push(re,te,Z),l.push(te,F,Z),O+=6}a.addGroup(m,O,w),m+=O,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let r in n)e[r]=n[r]}return e}function em(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Md={clone:ir,merge:Jt},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Is=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new B,gu=new Ce,vu=new Ce,Yt=class extends Is{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,gu,vu),t.subVectors(vu,gu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Cr=1,ga=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(Er,Cr,e,t);r.layers=this.layers,this.add(r);let s=new Yt(Er,Cr,e,t);s.layers=this.layers,this.add(s);let o=new Yt(Er,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Er,Cr,e,t);a.layers=this.layers,this.add(a);let l=new Yt(Er,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Er,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ds=class extends cn{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qi,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},va=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ds(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hn(5,5,5),s=new nt({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:fi});s.uniforms.tEquirect.value=t;let o=new ke(r,s),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Pn),new ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var ks=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Us=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new B,Fs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_n=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,gs=new B,Rr=new B,Pr=new B,Ir=new Ce,vs=new Ce,wd=new Et,jo=new B,xs=new B,Xo=new B,xu=new Ce,Tc=new Ce,yu=new Ce,kn=class extends Bt{constructor(e=new _n){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Fs(n,3,0,!1)),Lr.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Pr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Zo(jo.set(-.5,-.5,0),Pr,o,Rr,r,s),Zo(xs.set(.5,-.5,0),Pr,o,Rr,r,s),Zo(Xo.set(.5,.5,0),Pr,o,Rr,r,s),xu.set(0,0),Tc.set(1,0),yu.set(1,1);let a=e.ray.intersectTriangle(jo,xs,Xo,!1,gs);if(a===null&&(Zo(xs.set(-.5,.5,0),Pr,o,Rr,r,s),Tc.set(0,1),a=e.ray.intersectTriangle(jo,Xo,xs,!1,gs),a===null))return;let l=e.ray.origin.distanceTo(gs);l<e.near||l>e.far||t.push({distance:l,point:gs.clone(),uv:On.getInterpolation(gs,jo,xs,Xo,xu,Tc,yu,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zo(i,e,t,n,r,s){Ir.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(vs.x=s*Ir.x-r*Ir.y,vs.y=r*Ir.x+s*Ir.y):vs.copy(Ir),i.copy(e),i.x+=vs.x,i.y+=vs.y,i.applyMatrix4(wd)}var Ns=class extends Ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ac=new B,im=new B,rm=new st,Bn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ac.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ac),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rm.getNormalMatrix(e),r=this.coplanarPoint(Ac).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Ei,Yo=new B,Nr=class{constructor(e=new Bn,t=new Bn,n=new Bn,r=new Bn,s=new Bn,o=new Bn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],m=r[8],g=r[9],v=r[10],f=r[11],p=r[12],b=r[13],_=r[14],y=r[15];if(n[0].setComponents(l-s,d-c,f-m,y-p).normalize(),n[1].setComponents(l+s,d+c,f+m,y+p).normalize(),n[2].setComponents(l+o,d+h,f+g,y+b).normalize(),n[3].setComponents(l-o,d-h,f-g,y-b).normalize(),n[4].setComponents(l-a,d-u,f-v,y-_).normalize(),t===zn)n[5].setComponents(l+a,d+u,f+v,y+_).normalize();else if(t===Ts)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vt=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new B,_a=new B,_u=new Et,ys=new Fr,Jo=new Ei,Ec=new B,bu=new B,ui=class extends Bt{constructor(e=new tt,t=new Vt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ya.fromBufferAttribute(t,r-1),_a.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ya.distanceTo(_a);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),Jo.radius+=s,e.ray.intersectsSphere(Jo)===!1)return;_u.copy(r).invert(),ys.copy(e.ray).applyMatrix4(_u);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=m,f=g-1;v<f;v+=c){let p=h.getX(v),b=h.getX(v+1),_=Ko(this,e,ys,l,p,b);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),f=h.getX(m),p=Ko(this,e,ys,l,v,f);p&&t.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,f=g-1;v<f;v+=c){let p=Ko(this,e,ys,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Ko(this,e,ys,l,g-1,m);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ko(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(ya.fromBufferAttribute(o,r),_a.fromBufferAttribute(o,s),t.distanceSqToSegment(ya,_a,Ec,bu)>n)return;Ec.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ec);if(!(l<e.near||l>e.far))return{distance:l,point:bu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Mu=new B,wu=new B,Nt=class extends ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mu.fromBufferAttribute(t,r),wu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mu.distanceTo(wu);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ci=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Su=new Et,Nc=new Fr,Qo=new Ei,ea=new B,qt=class extends Bt{constructor(e=new tt,t=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Qo.radius+=s,e.ray.intersectsSphere(Qo)===!1)return;Su.copy(r).invert(),Nc.copy(e.ray).applyMatrix4(Su);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,v=m;g<v;g++){let f=c.getX(g);ea.fromBufferAttribute(u,f),Tu(ea,f,l,r,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,v=m;g<v;g++)ea.fromBufferAttribute(u,g),Tu(ea,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Tu(i,e,t,n,r,s,o){let a=Nc.distanceSqToPoint(i);if(a<t){let l=new B;Nc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fe=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Bs=class extends cn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends cn{constructor(e,t,n,r,s,o,a,l,c,h=ji){if(h!==ji&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=Di),n===void 0&&h===Zi&&(n=tr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,m=(o-h)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,r=[],s=[],o=[],a=new B,l=new Et;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ht(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ht(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Br=class extends mn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ba=class extends Br{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ta=new B,Cc=new lh,Lc=new lh,Rc=new lh,Un=class extends mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ta.subVectors(r[0],r[1]).add(r[0]),c=ta);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ta.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Cc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,f),Lc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,f),Rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Cc.calc(l),Lc.calc(l),Rc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Au(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function sm(i,e){let t=1-i;return t*t*e}function om(i,e){return 2*(1-i)*i*e}function am(i,e){return i*i*e}function bs(i,e,t,n){return sm(i,e)+om(i,t)+am(i,n)}function lm(i,e){let t=1-i;return t*t*t*e}function cm(i,e){let t=1-i;return 3*t*t*i*e}function hm(i,e){return 3*(1-i)*i*i*e}function um(i,e){return i*i*i*e}function Ms(i,e,t,n,r){return lm(i,e)+cm(i,t)+hm(i,n)+um(i,r)}var zs=class extends mn{constructor(e=new Ce,t=new Ce,n=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ce){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ms(e,r.x,s.x,o.x,a.x),Ms(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wn=class extends mn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ms(e,r.x,s.x,o.x,a.x),Ms(e,r.y,s.y,o.y,a.y),Ms(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vs=class extends mn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends mn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends mn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(bs(e,r.x,s.x,o.x),bs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends mn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(bs(e,r.x,s.x,o.x),bs(e,r.y,s.y,o.y),bs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Au(a,l.x,c.x,h.x,u.x),Au(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Un,CubicBezierCurve:zs,CubicBezierCurve3:Wn,EllipseCurve:Br,LineCurve:Vs,LineCurve3:Ma,QuadraticBezierCurve:Gs,QuadraticBezierCurve3:wa,SplineCurve:Hs}),Sa=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Eu[r.type]().fromJSON(r))}return this}},Ws=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vs(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Gs(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new zs(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Br(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Or=class i extends tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new B,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zr=class i extends tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],m=[],g=0,v=[],f=n/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(m,2));function b(){let y=new B,S=new B,A=0,C=(t-e)/n;for(let P=0;P<=s;P++){let w=[],M=P/s,R=M*(t-e)+e;for(let U=0;U<=r;U++){let D=U/r,G=D*l+a,J=Math.sin(G),q=Math.cos(G);S.x=R*J,S.y=-M*n+f,S.z=R*q,u.push(S.x,S.y,S.z),y.set(J,C,q).normalize(),d.push(y.x,y.y,y.z),m.push(D,1-M),w.push(g++)}v.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){let M=v[w][P],R=v[w+1][P],U=v[w+1][P+1],D=v[w][P+1];(e>0||w!==0)&&(h.push(M,R,D),A+=3),(t>0||w!==s-1)&&(h.push(R,U,D),A+=3)}c.addGroup(p,A,0),p+=A}function _(y){let S=g,A=new Ce,C=new B,P=0,w=y===!0?e:t,M=y===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,f*M,0),d.push(0,M,0),m.push(.5,.5),g++;let R=g;for(let U=0;U<=r;U++){let G=U/r*l+a,J=Math.cos(G),q=Math.sin(G);C.x=w*q,C.y=f*M,C.z=w*J,u.push(C.x,C.y,C.z),d.push(0,M,0),A.x=J*.5+.5,A.y=q*.5*M+.5,m.push(A.x,A.y),g++}for(let U=0;U<r;U++){let D=S+U,G=R+U;y===!0?h.push(G,G+1,D):h.push(G+1,G,D),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qs=class i extends zr{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var na=new B,ia=new B,Pc=new B,ra=new On,di=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Dr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:f,c:p}=ra;if(v.fromBufferAttribute(a,c[0]),f.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ra.getNormal(Pc),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let _=(b+1)%3,y=u[b],S=u[_],A=ra[h[b]],C=ra[h[_]],P=`${y}_${S}`,w=`${S}_${y}`;w in d&&d[w]?(Pc.dot(d[w].normal)<=s&&(m.push(A.x,A.y,A.z),m.push(C.x,C.y,C.z)),d[w]=null):P in d||(d[P]={index0:c[b],index1:c[_],normal:Pc.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:f}=d[g];na.fromBufferAttribute(a,v),ia.fromBufferAttribute(a,f),m.push(na.x,na.y,na.z),m.push(ia.x,ia.y,ia.z)}this.setAttribute("position",new it(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$s=class extends Ws{constructor(e){super(e),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ws().fromJSON(r))}return this}};var Ke=class i extends tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,m=[],g=[],v=[],f=[];for(let p=0;p<h;p++){let b=p*d-o;for(let _=0;_<c;_++){let y=_*u-s;g.push(y,-b,0),v.push(0,0,1),f.push(_/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,y=b+c*(p+1),S=b+1+c*(p+1),A=b+1+c*p;m.push(_,y,A),m.push(y,S,A)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Li=class i extends tt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/r,m=new B,g=new Ce;for(let v=0;v<=r;v++){for(let f=0;f<=n;f++){let p=s+f/n*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){let f=v*(n+1);for(let p=0;p<n;p++){let b=p+f,_=b,y=b+n+1,S=b+n+2,A=b+1;a.push(_,y,A),a.push(y,S,A)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ji=class i extends tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,m=[],g=[],v=[],f=[];for(let p=0;p<=n;p++){let b=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let A=S/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(A+y,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],y=h[p][b],S=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&m.push(_,y,A),(p!==n-1||l<Math.PI)&&m.push(y,S,A)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vr=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gr=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ta=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var js=class extends Vt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function sa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends Ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kc:s=e,a=2*t-n;break;case Uc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:o=e,l=2*n-t;break;case Uc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),v=g*g,f=v*g,p=-d*f+2*d*v-d*g,b=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-m)*f+(1.5+m)*v+.5*g,y=m*f-m*v;for(let S=0;S!==a;++S)s[S]=p*o[h+S]+b*o[c+S]+_*o[l+S]+y*o[u+S];return s}},Ca=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},La=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&dm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ua;var Ri=class extends bn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ws;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends bn{};Ra.prototype.ValueTypeName="color";var Pa=class extends bn{};Pa.prototype.ValueTypeName="number";var Ia=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)hi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Xs=class extends bn{InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends bn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ws;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends bn{};Da.prototype.ValueTypeName="vector";var ka=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Sd=new ka,Ua=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ys=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ic=new Et,Cu=new B,Lu=new B,Bc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Js=class extends Is{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends Bc{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ks=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fa=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var ch="\\[\\]\\.:\\/",fm=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",pm="[^"+ch.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",hh),gm=/(WCOD+)?/.source.replace("WCOD",pm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),ym=new RegExp("^"+mm+gm+vm+xm+"$"),_m=["material","materials","bones","map"],zc=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);_m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=zc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);function uh(i,e,t,n){let r=bm(n);switch(t){case Yc:return i*e;case Kc:return i*e;case Qc:return i*e*2;case eh:return i*e/r.components*r.byteLength;case Ya:return i*e/r.components*r.byteLength;case th:return i*e*2/r.components*r.byteLength;case Ja:return i*e*2/r.components*r.byteLength;case Jc:return i*e*3/r.components*r.byteLength;case Mn:return i*e*4/r.components*r.byteLength;case Ka:return i*e*4/r.components*r.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case so:case _l:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nh:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(i){switch(i){case $n:case jc:return{byteLength:1,components:1};case Wr:case Xc:case qr:return{byteLength:2,components:1};case Xa:case Za:return{byteLength:2,components:4};case Di:case ja:case jn:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Xd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e1="gl_FragColor = linearToOutputTexel( gl_FragColor );",t1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b1=`PhysicalMaterial material;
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
#endif`,M1=`struct PhysicalMaterial {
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
}`,w1=`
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,k1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Sm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Cm,alphatest_pars_fragment:Lm,aomap_fragment:Rm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Dm,begin_vertex:km,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Nm,bumpmap_pars_fragment:Bm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Gm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:$m,common:jm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:Qm,colorspace_fragment:e1,colorspace_pars_fragment:t1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:r1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:g1,envmap_vertex:o1,fog_vertex:a1,fog_pars_vertex:l1,fog_fragment:c1,fog_pars_fragment:h1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:d1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:v1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:_1,lights_physical_fragment:b1,lights_physical_pars_fragment:M1,lights_fragment_begin:w1,lights_fragment_maps:S1,lights_fragment_end:T1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:L1,map_fragment:R1,map_pars_fragment:P1,map_particle_fragment:I1,map_particle_pars_fragment:D1,metalnessmap_fragment:k1,metalnessmap_pars_fragment:U1,morphinstance_vertex:F1,morphcolor_vertex:N1,morphnormal_vertex:B1,morphtarget_pars_vertex:O1,morphtarget_vertex:z1,normal_fragment_begin:V1,normal_fragment_maps:G1,normal_pars_fragment:H1,normal_pars_vertex:W1,normal_vertex:q1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:Y1,opaque_fragment:J1,packing:K1,premultiplied_alpha_fragment:Q1,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:v0,transmission_pars_fragment:x0,uv_pars_fragment:y0,uv_pars_vertex:_0,uv_vertex:b0,worldpos_vertex:M0,background_vert:w0,background_frag:S0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:E0,cube_frag:C0,depth_vert:L0,depth_frag:R0,distanceRGBA_vert:P0,distanceRGBA_frag:I0,equirect_vert:D0,equirect_frag:k0,linedashed_vert:U0,linedashed_frag:F0,meshbasic_vert:N0,meshbasic_frag:B0,meshlambert_vert:O0,meshlambert_frag:z0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:H0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:$0,meshphysical_vert:j0,meshphysical_frag:X0,meshtoon_vert:Z0,meshtoon_frag:Y0,points_vert:J0,points_frag:K0,shadow_vert:Q0,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},De={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Xn={basic:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Jt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Jt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Jt([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Jt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Jt([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Jt([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Jt([De.common,De.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Jt([De.lights,De.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Xn.physical={uniforms:Jt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Al={r:0,b:0,g:0},rr=new In,ig=new Et;function rg(i,e,t,n,r,s,o){let a=new Be(0),l=s===!0?0:1,c,h,u=null,d=0,m=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,S=g(_);S===null?p(a,l):S&&S.isColor&&(p(S,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(_,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===Qs)?(h===void 0&&(h=new ke(new Hn(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:ir(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),rr.copy(y.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(rr)),h.material.toneMapped=pt.getTransfer(S.colorSpace)!==Mt,(u!==S||d!==S.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,m=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ke(new Ke(2,2),new nt({name:"BackgroundMaterial",uniforms:ir(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,m=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Al,ah(i)),n.buffers.color.setClear(Al.r,Al.g,Al.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:f,dispose:b}}function sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,R,U,D,G){let J=!1,q=u(D,U,R);s!==q&&(s=q,c(s.object)),J=m(M,D,U,G),J&&g(M,D,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(M,R,U,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,U){let D=U.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let J=G[R.id];J===void 0&&(J={},G[R.id]=J);let q=J[D];return q===void 0&&(q=d(l()),J[D]=q),q}function d(M){let R=[],U=[],D=[];for(let G=0;G<t;G++)R[G]=0,U[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:D,object:M,attributes:{},index:null}}function m(M,R,U,D){let G=s.attributes,J=R.attributes,q=0,X=U.getAttributes();for(let O in X)if(X[O].location>=0){let Q=G[O],oe=J[O];if(oe===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;q++}return s.attributesNum!==q||s.index!==D}function g(M,R,U,D){let G={},J=R.attributes,q=0,X=U.getAttributes();for(let O in X)if(X[O].location>=0){let Q=J[O];Q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),G[O]=oe,q++}s.attributes=G,s.attributesNum=q,s.index=D}function v(){let M=s.newAttributes;for(let R=0,U=M.length;R<U;R++)M[R]=0}function f(M){p(M,0)}function p(M,R){let U=s.newAttributes,D=s.enabledAttributes,G=s.attributeDivisors;U[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),G[M]!==R&&(i.vertexAttribDivisor(M,R),G[M]=R)}function b(){let M=s.newAttributes,R=s.enabledAttributes;for(let U=0,D=R.length;U<D;U++)R[U]!==M[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function _(M,R,U,D,G,J,q){q===!0?i.vertexAttribIPointer(M,R,U,G,J):i.vertexAttribPointer(M,R,U,D,G,J)}function y(M,R,U,D){v();let G=D.attributes,J=U.getAttributes(),q=R.defaultAttributeValues;for(let X in J){let O=J[X];if(O.location>=0){let ce=G[X];if(ce===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){let Q=ce.normalized,oe=ce.itemSize,re=e.get(ce);if(re===void 0)continue;let te=re.buffer,F=re.type,Z=re.bytesPerElement,z=F===i.INT||F===i.UNSIGNED_INT||ce.gpuType===ja;if(ce.isInterleavedBufferAttribute){let j=ce.data,pe=j.stride,he=ce.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<O.locationSize;me++)p(O.location+me,j.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<O.locationSize;me++)f(O.location+me);i.bindBuffer(i.ARRAY_BUFFER,te);for(let me=0;me<O.locationSize;me++)_(O.location+me,oe/O.locationSize,F,Q,pe*Z,(he+oe/O.locationSize*me)*Z,z)}else{if(ce.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)p(O.location+j,ce.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let j=0;j<O.locationSize;j++)f(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,te);for(let j=0;j<O.locationSize;j++)_(O.location+j,oe/O.locationSize,F,Q,oe*Z,oe/O.locationSize*j*Z,z)}}else if(q!==void 0){let Q=q[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}b()}function S(){P();for(let M in n){let R=n[M];for(let U in R){let D=R[U];for(let G in D)h(D[G].object),delete D[G];delete R[U]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let U in R){let D=R[U];for(let G in D)h(D[G].object),delete D[G];delete R[U]}delete n[M.id]}function C(M){for(let R in n){let U=n[R];if(U[M.id]===void 0)continue;let D=U[M.id];for(let G in D)h(D[G].object),delete D[G];delete U[M.id]}}function P(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:f,disableUnusedAttributes:b}}function og(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function l(c,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ag(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==$n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==jn&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:A}}function lg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Bn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||r;return r=d,n=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!f)s?h(null):c();else{let b=s?0:n,_=b*4,y=p.clippingState||null;l.value=y,y=h(g,d,_,m);for(let S=0;S!==_;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let p=m+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let _=0,y=m;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function cg(i){let e=new WeakMap;function t(o,a){return a===Wa?o.mapping=Qi:a===qa&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===qa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new va(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xr=4,Td=[.125,.215,.35,.446,.526,.582],ar=20,dh=new Js,Ad=new Be,fh=null,ph=0,mh=0,gh=!1,or=(1+Math.sqrt(5))/2,jr=1/or,Ed=[new B(-or,jr,0),new B(or,jr,0),new B(-jr,0,or),new B(jr,0,or),new B(0,or,-jr),new B(0,or,jr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){fh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fh,ph,mh),this._renderer.xr.enabled=gh,e.scissorTest=!1,El(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:qr,format:Mn,colorSpace:Yi,depthBuffer:!1},r=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=ug(s,e,t)}return r}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,dh)}_sceneToCubeUV(e,t,n,r){let a=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ad),h.toneMapping=pi,h.autoClear=!1;let m=new ot({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new ke(new Hn,m),v=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,v=!0):(m.color.copy(Ad),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;El(r,b*_,p>2?_:0,_,_),h.setRenderTarget(r),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Qi||e.mapping===er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;El(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ed[(r-s-1)%Ed.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ar-1),v=s/g,f=isFinite(s)?1+Math.floor(h*v):ar;f>ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ar}`);let p=[],b=0;for(let C=0;C<ar;++C){let P=C/v,w=Math.exp(-P*P/2);p.push(w),C===0?b+=w:C<f&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[r],S=3*y*(r>_-Xr?r-_+Xr:0),A=4*(this._cubeSize-y);El(t,S,A,3*y,2*y),l.setRenderTarget(t),l.render(u,dh)}};function hg(i){let e=[],t=[],n=[],r=i,s=i-Xr+1+Td.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Xr?l=Td[o-i+Xr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,f=2,p=1,b=new Float32Array(v*g*m),_=new Float32Array(f*g*m),y=new Float32Array(p*g*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,P=A>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(w,v*g*A),_.set(d,f*g*A);let M=[A,A,A,A,A,A];y.set(M,p*g*A)}let S=new tt;S.setAttribute("position",new Ut(b,v)),S.setAttribute("uv",new Ut(_,f)),S.setAttribute("faceIndex",new Ut(y,p)),e.push(S),r>Xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cd(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function El(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ug(i,e,t){let n=new Float32Array(ar),r=new B(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ld(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Rd(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function dg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wa||l===qa,h=l===Qi||l===er;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ll(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new Ll(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&nr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function pg(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function c(u){let d=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let _=0,y=b.length;_<y;_+=3){let S=b[_+0],A=b[_+1],C=b[_+2];d.push(S,A,A,C,C,S)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let S=_+0,A=_+1,C=_+2;d.push(S,A,A,C,C,S)}}else return;let f=new(oh(d)?Ps:Rs)(d,1);f.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,f)}function h(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mg(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*o),t.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,d*o,g),t.update(m,n,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];t.update(f,n,1)}function u(d,m,g,v){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],v[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=m[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vg(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*S*4*u),C=new Cs(A,y,S,u);C.type=jn,C.needsUpdate=!0;let P=_*4;for(let M=0;M<u;M++){let R=f[M],U=p[M],D=b[M],G=y*S*4*M;for(let J=0;J<R.count;J++){let q=J*P;m===!0&&(r.fromBufferAttribute(R,J),A[G+q+0]=r.x,A[G+q+1]=r.y,A[G+q+2]=r.z,A[G+q+3]=0),g===!0&&(r.fromBufferAttribute(U,J),A[G+q+4]=r.x,A[G+q+5]=r.y,A[G+q+6]=r.z,A[G+q+7]=0),v===!0&&(r.fromBufferAttribute(D,J),A[G+q+8]=r.x,A[G+q+9]=r.y,A[G+q+10]=r.z,A[G+q+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new Ce(y,S)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function xg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Zd=new cn,Pd=new Os(1,1),Yd=new Cs,Jd=new ma,Kd=new Ds,Id=[],Dd=[],kd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Id[r];if(s===void 0&&(s=new Float32Array(r),Id[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),Ht(t,n)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Ht(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),Ht(t,n)}}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=rh,s=Pd):s=Zd,t.setTexture2D(e||s,r)}function Ug(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jd,r)}function Fg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Kd,r)}function Ng(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Yd,r)}function Bg(i){switch(i){case 5126:return yg;case 35664:return _g;case 35665:return bg;case 35666:return Mg;case 35674:return wg;case 35675:return Sg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Lg;case 5125:return Rg;case 36294:return Pg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vg(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Gg(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Hg(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $g(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function Xg(i,e){i.uniform3iv(this.addr,e)}function Zg(i,e){i.uniform4iv(this.addr,e)}function Yg(i,e){i.uniform1uiv(this.addr,e)}function Jg(i,e){i.uniform2uiv(this.addr,e)}function Kg(i,e){i.uniform3uiv(this.addr,e)}function Qg(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zd,s[o])}function tv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jd,s[o])}function nv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Kd,s[o])}function iv(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Yd,s[o])}function rv(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return qg;case 5124:case 35670:return $g;case 35667:case 35671:return jg;case 35668:case 35672:return Xg;case 35669:case 35673:return Zg;case 5125:return Yg;case 36294:return Jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bg(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rv(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function sv(i,e,t){let n=i.name,r=n.length;for(vh.lastIndex=0;;){let s=vh.exec(n),o=vh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Nd(t,c===void 0?new xh(a,i,e):new yh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new _h(a),Nd(t,u)),t=u}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);sv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ov=37297,av=0;function lv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Od=new st;function cv(i){pt._getMatrix(Od,pt.workingColorSpace,i);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(e),o)}else return r}function hv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,e){let t;switch(e){case Qu:t="Linear";break;case ed:t="Reinhard";break;case td:t="Cineon";break;case nd:t="ACESFilmic";break;case rd:t="AgX";break;case sd:t="Neutral";break;case id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new B;function dv(){pt.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oo(i){return i!==""}function Vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(gv,xv)}var vv=new Map;function xv(i,e){let t=ct[e];if(t===void 0){let n=vv.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bh(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(yv,_v)}function _v(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Mv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case er:e="ENVMAP_TYPE_CUBE";break;case Qs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function Sv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function Tv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Av(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bv(t),c=Mv(t),h=wv(t),u=Sv(t),d=Tv(t),m=fv(t),g=pv(s),v=r.createProgram(),f,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(f=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?ct.tonemapping_pars_fragment:"",t.toneMapping!==pi?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=bh(o),o=Vd(o,t),o=Gd(o,t),a=bh(a),a=Vd(a,t),a=Gd(a,t),o=Hd(o),a=Hd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===$r?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$r?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+f+o,y=b+p+a,S=Bd(r,r.VERTEX_SHADER,_),A=Bd(r,r.FRAGMENT_SHADER,y);r.attachShader(v,S),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(S).trim(),G=r.getShaderInfoLog(A).trim(),J=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,S,A);else{let X=zd(r,S,"vertex"),O=zd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+X+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||G==="")&&(q=!1);q&&(R.diagnostics={runnable:J,programLog:U,vertexShader:{log:D,prefix:f},fragmentShader:{log:G,prefix:p}})}r.deleteShader(S),r.deleteShader(A),P=new Zr(r,v),w=mv(r,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,ov)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=A,this}var Ev=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function Cv(i,e,t,n,r,s,o){let a=new Ls,l=new Mh,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,M,R,U,D){let G=U.fog,J=D.geometry,q=w.isMeshStandardMaterial?U.environment:null,X=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),O=X&&X.mapping===Qs?X.image.height:null,ce=g[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let Q=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=Q!==void 0?Q.length:0,re=0;J.morphAttributes.position!==void 0&&(re=1),J.morphAttributes.normal!==void 0&&(re=2),J.morphAttributes.color!==void 0&&(re=3);let te,F,Z,z;if(ce){let ut=Xn[ce];te=ut.vertexShader,F=ut.fragmentShader}else te=w.vertexShader,F=w.fragmentShader,l.update(w),Z=l.getVertexShaderID(w),z=l.getFragmentShaderID(w);let j=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),he=D.isInstancedMesh===!0,me=D.isBatchedMesh===!0,we=!!w.map,ye=!!w.matcap,be=!!X,I=!!w.aoMap,at=!!w.lightMap,We=!!w.bumpMap,Ee=!!w.normalMap,Se=!!w.displacementMap,Ge=!!w.emissiveMap,Te=!!w.metalnessMap,L=!!w.roughnessMap,T=w.anisotropy>0,H=w.clearcoat>0,ae=w.dispersion>0,ue=w.iridescence>0,le=w.sheen>0,Le=w.transmission>0,de=T&&!!w.anisotropyMap,ve=H&&!!w.clearcoatMap,$e=H&&!!w.clearcoatNormalMap,ge=H&&!!w.clearcoatRoughnessMap,Pe=ue&&!!w.iridescenceMap,je=ue&&!!w.iridescenceThicknessMap,qe=le&&!!w.sheenColorMap,Ue=le&&!!w.sheenRoughnessMap,lt=!!w.specularMap,$=!!w.specularColorMap,Ae=!!w.specularIntensityMap,k=Le&&!!w.transmissionMap,ie=Le&&!!w.thicknessMap,Y=!!w.gradientMap,se=!!w.alphaMap,_e=w.alphaTest>0,ee=!!w.alphaHash,Je=!!w.extensions,vt=pi;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(vt=i.toneMapping);let kt={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:F,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:me,batchingColor:me&&D._colorsTexture!==null,instancing:he,instancingColor:he&&D.instanceColor!==null,instancingMorph:he&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Yi,alphaToCoverage:!!w.alphaToCoverage,map:we,matcap:ye,envMap:be,envMapMode:be&&X.mapping,envMapCubeUVHeight:O,aoMap:I,lightMap:at,bumpMap:We,normalMap:Ee,displacementMap:d&&Se,emissiveMap:Ge,normalMapObjectSpace:Ee&&w.normalMapType===cd,normalMapTangentSpace:Ee&&w.normalMapType===ih,metalnessMap:Te,roughnessMap:L,anisotropy:T,anisotropyMap:de,clearcoat:H,clearcoatMap:ve,clearcoatNormalMap:$e,clearcoatRoughnessMap:ge,dispersion:ae,iridescence:ue,iridescenceMap:Pe,iridescenceThicknessMap:je,sheen:le,sheenColorMap:qe,sheenRoughnessMap:Ue,specularMap:lt,specularColorMap:$,specularIntensityMap:Ae,transmission:Le,transmissionMap:k,thicknessMap:ie,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Rn&&w.alphaToCoverage===!1,alphaMap:se,alphaTest:_e,alphaHash:ee,combine:w.combine,mapUv:we&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:at&&v(w.lightMap.channel),bumpMapUv:We&&v(w.bumpMap.channel),normalMapUv:Ee&&v(w.normalMap.channel),displacementMapUv:Se&&v(w.displacementMap.channel),emissiveMapUv:Ge&&v(w.emissiveMap.channel),metalnessMapUv:Te&&v(w.metalnessMap.channel),roughnessMapUv:L&&v(w.roughnessMap.channel),anisotropyMapUv:de&&v(w.anisotropyMap.channel),clearcoatMapUv:ve&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:je&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(w.sheenRoughnessMap.channel),specularMapUv:lt&&v(w.specularMap.channel),specularColorMapUv:$&&v(w.specularColorMap.channel),specularIntensityMapUv:Ae&&v(w.specularIntensityMap.channel),transmissionMapUv:k&&v(w.transmissionMap.channel),thicknessMapUv:ie&&v(w.thicknessMap.channel),alphaMapUv:se&&v(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ee||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!J.attributes.uv&&(we||se),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:we&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ge&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===Mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mt,flipSided:w.side===sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Je&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&w.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(M,w),_(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],R;if(M){let U=Xn[M];R=Md.clone(U.uniforms)}else R=w.uniforms;return R}function S(w,M){let R;for(let U=0,D=h.length;U<D;U++){let G=h[U];if(G.cacheKey===M){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Av(i,M,w,s),h.push(R)),R}function A(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function P(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function Lv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,m,g,v,f){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=f),e++,p}function a(u,d,m,g,v,f){let p=o(u,d,m,g,v,f);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(u,d,m,g,v,f){let p=o(u,d,m,g,v,f);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Rv),n.length>1&&n.sort(d||qd),r.length>1&&r.sort(d||qd)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Pv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new $d,i.set(n,[o])):r>=s.length?(o=new $d,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Be};break;case"SpotLight":t={position:new B,direction:new B,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kv=0;function Uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){let e=new Iv,t=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new Et,o=new Et;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,v=0,f=0,p=0,b=0,_=0,y=0,S=0,A=0,C=0;c.sort(Uv);for(let w=0,M=c.length;w<M;w++){let R=c[w],U=R.color,D=R.intensity,G=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],D);C++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,O=t.get(R);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=q,m++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(U).multiplyScalar(D),q.distance=G,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;let X=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,X.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=X.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=J,y++}v++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(U).multiplyScalar(D),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[f]=q,f++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let X=R.shadow,O=t.get(R);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=q,g++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(D),q.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=q,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==f||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==S||P.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=f,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=S,P.numLightProbes=C,n.version=kv++)}function l(c,h){let u=0,d=0,m=0,g=0,v=0,f=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),u++}else if(_.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),m++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),o.identity(),s.copy(_.matrixWorld),s.premultiply(f),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(f),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:n}}function jd(i){let e=new Fv(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Nv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jd(i),e.set(r,[a])):s>=o.length?(a=new jd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function zv(i,e,t){let n=new Nr,r=new Ce,s=new Ce,o=new Tt,a=new Ta({depthPacking:ld}),l=new Aa,c={},h=t.maxTextureSize,u={[li]:sn,[sn]:li,[mt]:mt},d=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Bv,fragmentShader:Ov}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let p=this.type;this.render=function(A,C,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(fi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==qn&&this.type===qn,G=p===qn&&this.type!==qn;for(let J=0,q=A.length;J<q;J++){let X=A[J],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let ce=O.getFrameExtents();if(r.multiply(ce),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,O.mapSize.y=s.y)),O.map===null||D===!0||G===!0){let oe=this.type!==qn?{minFilter:yn,magFilter:yn}:{};O.map!==null&&O.map.dispose(),O.map=new Gn(r.x,r.y,oe),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let Q=O.getViewportCount();for(let oe=0;oe<Q;oe++){let re=O.getViewport(oe);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),U.viewport(o),O.updateMatrices(X,oe),n=O.getFrustum(),y(C,P,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===qn&&b(O,P),O.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(w,M,R)};function b(A,C){let P=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,P,m,v,null)}function _(A,C,P,w){let M=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=M.uuid,D=C.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let J=G[D];J===void 0&&(J=M.clone(),G[D]=J,C.addEventListener("dispose",S)),M=J}if(M.visible=C.visible,M.wireframe=C.wireframe,w===qn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=P}return M}function y(A,C,P,w,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let D=e.update(A),G=A.material;if(Array.isArray(G)){let J=D.groups;for(let q=0,X=J.length;q<X;q++){let O=J[q],ce=G[O.materialIndex];if(ce&&ce.visible){let Q=_(A,ce,w,M);A.onBeforeShadow(i,A,C,P,D,Q,O),i.renderBufferDirect(P,null,D,Q,A,O),A.onAfterShadow(i,A,C,P,D,Q,O)}}}else if(G.visible){let J=_(A,G,w,M);A.onBeforeShadow(i,A,C,P,D,J,null),i.renderBufferDirect(P,null,D,J,A,null),A.onAfterShadow(i,A,C,P,D,J,null)}}let U=A.children;for(let D=0,G=U.length;D<G;D++)y(U[D],C,P,w,M)}function S(A){A.target.removeEventListener("dispose",S);for(let P in c){let w=c[P],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Vv={[Na]:Ba,[Oa]:Ga,[za]:Ha,[Xi]:Va,[Ba]:Na,[Ga]:Oa,[Ha]:za,[Va]:Xi};function Gv(i,e){function t(){let k=!1,ie=new Tt,Y=null,se=new Tt(0,0,0,0);return{setMask:function(_e){Y!==_e&&!k&&(i.colorMask(_e,_e,_e,_e),Y=_e)},setLocked:function(_e){k=_e},setClear:function(_e,ee,Je,vt,kt){kt===!0&&(_e*=vt,ee*=vt,Je*=vt),ie.set(_e,ee,Je,vt),se.equals(ie)===!1&&(i.clearColor(_e,ee,Je,vt),se.copy(ie))},reset:function(){k=!1,Y=null,se.set(-1,0,0,0)}}}function n(){let k=!1,ie=!1,Y=null,se=null,_e=null;return{setReversed:function(ee){if(ie!==ee){let Je=e.get("EXT_clip_control");ie?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let vt=_e;_e=null,this.setClear(vt)}ie=ee},getReversed:function(){return ie},setTest:function(ee){ee?j(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(ee){Y!==ee&&!k&&(i.depthMask(ee),Y=ee)},setFunc:function(ee){if(ie&&(ee=Vv[ee]),se!==ee){switch(ee){case Na:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ee}},setLocked:function(ee){k=ee},setClear:function(ee){_e!==ee&&(ie&&(ee=1-ee),i.clearDepth(ee),_e=ee)},reset:function(){k=!1,Y=null,se=null,_e=null,ie=!1}}}function r(){let k=!1,ie=null,Y=null,se=null,_e=null,ee=null,Je=null,vt=null,kt=null;return{setTest:function(ut){k||(ut?j(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(ut){ie!==ut&&!k&&(i.stencilMask(ut),ie=ut)},setFunc:function(ut,Ve,wt){(Y!==ut||se!==Ve||_e!==wt)&&(i.stencilFunc(ut,Ve,wt),Y=ut,se=Ve,_e=wt)},setOp:function(ut,Ve,wt){(ee!==ut||Je!==Ve||vt!==wt)&&(i.stencilOp(ut,Ve,wt),ee=ut,Je=Ve,vt=wt)},setLocked:function(ut){k=ut},setClear:function(ut){kt!==ut&&(i.clearStencil(ut),kt=ut)},reset:function(){k=!1,ie=null,Y=null,se=null,_e=null,ee=null,Je=null,vt=null,kt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,v=!1,f=null,p=null,b=null,_=null,y=null,S=null,A=null,C=new Be(0,0,0),P=0,w=!1,M=null,R=null,U=null,D=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=X>=2);let ce=null,Q={},oe=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),te=new Tt().fromArray(oe),F=new Tt().fromArray(re);function Z(k,ie,Y,se){let _e=new Uint8Array(4),ee=i.createTexture();i.bindTexture(k,ee),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Y;Je++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ie+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ee}let z={};z[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Xi),We(!1),Ee(Vc),j(i.CULL_FACE),I(fi);function j(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function pe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function he(k,ie){return u[k]!==ie?(i.bindFramebuffer(k,ie),u[k]=ie,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ie),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function me(k,ie){let Y=m,se=!1;if(k){Y=d.get(ie),Y===void 0&&(Y=[],d.set(ie,Y));let _e=k.textures;if(Y.length!==_e.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Je=_e.length;ee<Je;ee++)Y[ee]=i.COLOR_ATTACHMENT0+ee;Y.length=_e.length,se=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,se=!0);se&&i.drawBuffers(Y)}function we(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let ye={[Ti]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};ye[Fu]=i.MIN,ye[Nu]=i.MAX;let be={[Bu]:i.ZERO,[Ou]:i.ONE,[zu]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(k,ie,Y,se,_e,ee,Je,vt,kt,ut){if(k===fi){v===!0&&(pe(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),k!==Du){if(k!==f||ut!==w){if((p!==Ti||y!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,y=Ti),ut)switch(k){case Rn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rt:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,_=null,S=null,A=null,C.set(0,0,0),P=0,f=k,w=ut}return}_e=_e||ie,ee=ee||Y,Je=Je||se,(ie!==p||_e!==y)&&(i.blendEquationSeparate(ye[ie],ye[_e]),p=ie,y=_e),(Y!==b||se!==_||ee!==S||Je!==A)&&(i.blendFuncSeparate(be[Y],be[se],be[ee],be[Je]),b=Y,_=se,S=ee,A=Je),(vt.equals(C)===!1||kt!==P)&&(i.blendColor(vt.r,vt.g,vt.b,kt),C.copy(vt),P=kt),f=k,w=!1}function at(k,ie){k.side===mt?pe(i.CULL_FACE):j(i.CULL_FACE);let Y=k.side===sn;ie&&(Y=!Y),We(Y),k.blending===Rn&&k.transparent===!1?I(fi):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let se=k.stencilWrite;a.setTest(se),se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ge(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Ee(k){k!==Ru?(j(i.CULL_FACE),k!==R&&(k===Vc?i.cullFace(i.BACK):k===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),R=k}function Se(k){k!==U&&(q&&i.lineWidth(k),U=k)}function Ge(k,ie,Y){k?(j(i.POLYGON_OFFSET_FILL),(D!==ie||G!==Y)&&(i.polygonOffset(ie,Y),D=ie,G=Y)):pe(i.POLYGON_OFFSET_FILL)}function Te(k){k?j(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function L(k){k===void 0&&(k=i.TEXTURE0+J-1),ce!==k&&(i.activeTexture(k),ce=k)}function T(k,ie,Y){Y===void 0&&(ce===null?Y=i.TEXTURE0+J-1:Y=ce);let se=Q[Y];se===void 0&&(se={type:void 0,texture:void 0},Q[Y]=se),(se.type!==k||se.texture!==ie)&&(ce!==Y&&(i.activeTexture(Y),ce=Y),i.bindTexture(k,ie||z[k]),se.type=k,se.texture=ie)}function H(){let k=Q[ce];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function je(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(k){te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function Ue(k){F.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),F.copy(k))}function lt(k,ie){let Y=c.get(ie);Y===void 0&&(Y=new WeakMap,c.set(ie,Y));let se=Y.get(k);se===void 0&&(se=i.getUniformBlockIndex(ie,k.name),Y.set(k,se))}function $(k,ie){let se=c.get(ie).get(k);l.get(ie)!==se&&(i.uniformBlockBinding(ie,se,k.__bindingPointIndex),l.set(ie,se))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,Q={},u={},d=new WeakMap,m=[],g=null,v=!1,f=null,p=null,b=null,_=null,y=null,S=null,A=null,C=new Be(0,0,0),P=0,w=!1,M=null,R=null,U=null,D=null,G=null,te.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:pe,bindFramebuffer:he,drawBuffers:me,useProgram:we,setBlending:I,setMaterial:at,setFlipSided:We,setCullFace:Ee,setLineWidth:Se,setPolygonOffset:Ge,setScissorTest:Te,activeTexture:L,bindTexture:T,unbindTexture:H,compressedTexImage2D:ae,compressedTexImage3D:ue,texImage2D:Pe,texImage3D:je,updateUBOMapping:lt,uniformBlockBinding:$,texStorage2D:$e,texStorage3D:ge,texSubImage2D:le,texSubImage3D:Le,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:qe,viewport:Ue,reset:Ae}}function Hv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):As("canvas")}function v(L,T,H){let ae=1,ue=Te(L);if((ue.width>H||ue.height>H)&&(ae=H/Math.max(ue.width,ue.height)),ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let le=Math.floor(ae*ue.width),Le=Math.floor(ae*ue.height);u===void 0&&(u=g(le,Le));let de=T?g(le,Le):u;return de.width=le,de.height=Le,de.getContext("2d").drawImage(L,0,0,le,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+le+"x"+Le+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function f(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,T,H,ae,ue=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le=T;if(T===i.RED&&(H===i.FLOAT&&(le=i.R32F),H===i.HALF_FLOAT&&(le=i.R16F),H===i.UNSIGNED_BYTE&&(le=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.R8UI),H===i.UNSIGNED_SHORT&&(le=i.R16UI),H===i.UNSIGNED_INT&&(le=i.R32UI),H===i.BYTE&&(le=i.R8I),H===i.SHORT&&(le=i.R16I),H===i.INT&&(le=i.R32I)),T===i.RG&&(H===i.FLOAT&&(le=i.RG32F),H===i.HALF_FLOAT&&(le=i.RG16F),H===i.UNSIGNED_BYTE&&(le=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.RG8UI),H===i.UNSIGNED_SHORT&&(le=i.RG16UI),H===i.UNSIGNED_INT&&(le=i.RG32UI),H===i.BYTE&&(le=i.RG8I),H===i.SHORT&&(le=i.RG16I),H===i.INT&&(le=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.RGB8UI),H===i.UNSIGNED_SHORT&&(le=i.RGB16UI),H===i.UNSIGNED_INT&&(le=i.RGB32UI),H===i.BYTE&&(le=i.RGB8I),H===i.SHORT&&(le=i.RGB16I),H===i.INT&&(le=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),H===i.UNSIGNED_INT&&(le=i.RGBA32UI),H===i.BYTE&&(le=i.RGBA8I),H===i.SHORT&&(le=i.RGBA16I),H===i.INT&&(le=i.RGBA32I)),T===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),T===i.RGBA){let Le=ue?Ss:pt.getTransfer(ae);H===i.FLOAT&&(le=i.RGBA32F),H===i.HALF_FLOAT&&(le=i.RGBA16F),H===i.UNSIGNED_BYTE&&(le=Le===Mt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(L,T){let H;return L?T===null||T===Di||T===tr?H=i.DEPTH24_STENCIL8:T===jn?H=i.DEPTH32F_STENCIL8:T===Wr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===tr?H=i.DEPTH_COMPONENT24:T===jn?H=i.DEPTH_COMPONENT32F:T===Wr&&(H=i.DEPTH_COMPONENT16),H}function S(L,T){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=L.target;T.removeEventListener("dispose",A),P(T),T.isVideoTexture&&h.delete(T)}function C(L){let T=L.target;T.removeEventListener("dispose",C),M(T)}function P(L){let T=n.get(L);if(T.__webglInit===void 0)return;let H=L.source,ae=d.get(H);if(ae){let ue=ae[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(L),Object.keys(ae).length===0&&d.delete(H)}n.remove(L)}function w(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let H=L.source,ae=d.get(H);delete ae[T.__cacheKey],o.memory.textures--}function M(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let ue=0;ue<T.__webglFramebuffer[ae].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[ae][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ae]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=L.textures;for(let ae=0,ue=H.length;ae<ue;ae++){let le=n.get(H[ae]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(H[ae])}n.remove(L)}let R=0;function U(){R=0}function D(){let L=R;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),R+=1,L}function G(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function J(L,T){let H=n.get(L);if(L.isVideoTexture&&Se(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){let ae=L.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(H,L,T);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function q(L,T){let H=n.get(L);if(L.version>0&&H.__version!==L.version){F(H,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function X(L,T){let H=n.get(L);if(L.version>0&&H.__version!==L.version){F(H,L,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function O(L,T){let H=n.get(L);if(L.version>0&&H.__version!==L.version){Z(H,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let ce={[ca]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},Q={[yn]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},oe={[hd]:i.NEVER,[gd]:i.ALWAYS,[ud]:i.LESS,[rh]:i.LEQUAL,[dd]:i.EQUAL,[md]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function re(L,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===$a||T.magFilter===eo||T.magFilter===Ii||T.minFilter===Pn||T.minFilter===$a||T.minFilter===eo||T.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ce[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ce[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ce[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Q[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==eo&&T.minFilter!==Ii||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(L,T){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A));let ae=T.source,ue=d.get(ae);ue===void 0&&(ue={},d.set(ae,ue));let le=G(T);if(le!==L.__cacheKey){ue[le]===void 0&&(ue[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ue[le].usedTimes++;let Le=ue[L.__cacheKey];Le!==void 0&&(ue[L.__cacheKey].usedTimes--,Le.usedTimes===0&&w(T)),L.__cacheKey=le,L.__webglTexture=ue[le].texture}return H}function F(L,T,H){let ae=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=i.TEXTURE_3D);let ue=te(L,T),le=T.source;t.bindTexture(ae,L.__webglTexture,i.TEXTURE0+H);let Le=n.get(le);if(le.version!==Le.__version||ue===!0){t.activeTexture(i.TEXTURE0+H);let de=pt.getPrimaries(pt.workingColorSpace),ve=T.colorSpace===$t?null:pt.getPrimaries(T.colorSpace),$e=T.colorSpace===$t||de===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ge=v(T.image,!1,r.maxTextureSize);ge=Ge(T,ge);let Pe=s.convert(T.format,T.colorSpace),je=s.convert(T.type),qe=_(T.internalFormat,Pe,je,T.colorSpace,T.isVideoTexture);re(ae,T);let Ue,lt=T.mipmaps,$=T.isVideoTexture!==!0,Ae=Le.__version===void 0||ue===!0,k=le.dataReady,ie=S(T,ge);if(T.isDepthTexture)qe=y(T.format===Zi,T.type),Ae&&($?t.texStorage2D(i.TEXTURE_2D,1,qe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,qe,ge.width,ge.height,0,Pe,je,null));else if(T.isDataTexture)if(lt.length>0){$&&Ae&&t.texStorage2D(i.TEXTURE_2D,ie,qe,lt[0].width,lt[0].height);for(let Y=0,se=lt.length;Y<se;Y++)Ue=lt[Y],$?k&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ue.width,Ue.height,Pe,je,Ue.data):t.texImage2D(i.TEXTURE_2D,Y,qe,Ue.width,Ue.height,0,Pe,je,Ue.data);T.generateMipmaps=!1}else $?(Ae&&t.texStorage2D(i.TEXTURE_2D,ie,qe,ge.width,ge.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,Pe,je,ge.data)):t.texImage2D(i.TEXTURE_2D,0,qe,ge.width,ge.height,0,Pe,je,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,qe,lt[0].width,lt[0].height,ge.depth);for(let Y=0,se=lt.length;Y<se;Y++)if(Ue=lt[Y],T.format!==Mn)if(Pe!==null)if($){if(k)if(T.layerUpdates.size>0){let _e=uh(Ue.width,Ue.height,T.format,T.type);for(let ee of T.layerUpdates){let Je=Ue.data.subarray(ee*_e/Ue.data.BYTES_PER_ELEMENT,(ee+1)*_e/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ee,Ue.width,Ue.height,1,Pe,Je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ue.width,Ue.height,ge.depth,Pe,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,qe,Ue.width,Ue.height,ge.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ue.width,Ue.height,ge.depth,Pe,je,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,qe,Ue.width,Ue.height,ge.depth,0,Pe,je,Ue.data)}else{$&&Ae&&t.texStorage2D(i.TEXTURE_2D,ie,qe,lt[0].width,lt[0].height);for(let Y=0,se=lt.length;Y<se;Y++)Ue=lt[Y],T.format!==Mn?Pe!==null?$?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Ue.width,Ue.height,Pe,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,qe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?k&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ue.width,Ue.height,Pe,je,Ue.data):t.texImage2D(i.TEXTURE_2D,Y,qe,Ue.width,Ue.height,0,Pe,je,Ue.data)}else if(T.isDataArrayTexture)if($){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,qe,ge.width,ge.height,ge.depth),k)if(T.layerUpdates.size>0){let Y=uh(ge.width,ge.height,T.format,T.type);for(let se of T.layerUpdates){let _e=ge.data.subarray(se*Y/ge.data.BYTES_PER_ELEMENT,(se+1)*Y/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ge.width,ge.height,1,Pe,je,_e)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,je,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,ge.width,ge.height,ge.depth,0,Pe,je,ge.data);else if(T.isData3DTexture)$?(Ae&&t.texStorage3D(i.TEXTURE_3D,ie,qe,ge.width,ge.height,ge.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,je,ge.data)):t.texImage3D(i.TEXTURE_3D,0,qe,ge.width,ge.height,ge.depth,0,Pe,je,ge.data);else if(T.isFramebufferTexture){if(Ae)if($)t.texStorage2D(i.TEXTURE_2D,ie,qe,ge.width,ge.height);else{let Y=ge.width,se=ge.height;for(let _e=0;_e<ie;_e++)t.texImage2D(i.TEXTURE_2D,_e,qe,Y,se,0,Pe,je,null),Y>>=1,se>>=1}}else if(lt.length>0){if($&&Ae){let Y=Te(lt[0]);t.texStorage2D(i.TEXTURE_2D,ie,qe,Y.width,Y.height)}for(let Y=0,se=lt.length;Y<se;Y++)Ue=lt[Y],$?k&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Pe,je,Ue):t.texImage2D(i.TEXTURE_2D,Y,qe,Pe,je,Ue);T.generateMipmaps=!1}else if($){if(Ae){let Y=Te(ge);t.texStorage2D(i.TEXTURE_2D,ie,qe,Y.width,Y.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,je,ge)}else t.texImage2D(i.TEXTURE_2D,0,qe,Pe,je,ge);f(T)&&p(ae),Le.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Z(L,T,H){if(T.image.length!==6)return;let ae=te(L,T),ue=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let le=n.get(ue);if(ue.version!==le.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);let Le=pt.getPrimaries(pt.workingColorSpace),de=T.colorSpace===$t?null:pt.getPrimaries(T.colorSpace),ve=T.colorSpace===$t||Le===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let $e=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let se=0;se<6;se++)!$e&&!ge?Pe[se]=v(T.image[se],!0,r.maxCubemapSize):Pe[se]=ge?T.image[se].image:T.image[se],Pe[se]=Ge(T,Pe[se]);let je=Pe[0],qe=s.convert(T.format,T.colorSpace),Ue=s.convert(T.type),lt=_(T.internalFormat,qe,Ue,T.colorSpace),$=T.isVideoTexture!==!0,Ae=le.__version===void 0||ae===!0,k=ue.dataReady,ie=S(T,je);re(i.TEXTURE_CUBE_MAP,T);let Y;if($e){$&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,lt,je.width,je.height);for(let se=0;se<6;se++){Y=Pe[se].mipmaps;for(let _e=0;_e<Y.length;_e++){let ee=Y[_e];T.format!==Mn?qe!==null?$?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,ee.width,ee.height,qe,ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,lt,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,0,0,ee.width,ee.height,qe,Ue,ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e,lt,ee.width,ee.height,0,qe,Ue,ee.data)}}}else{if(Y=T.mipmaps,$&&Ae){Y.length>0&&ie++;let se=Te(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,lt,se.width,se.height)}for(let se=0;se<6;se++)if(ge){$?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Pe[se].width,Pe[se].height,qe,Ue,Pe[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,lt,Pe[se].width,Pe[se].height,0,qe,Ue,Pe[se].data);for(let _e=0;_e<Y.length;_e++){let Je=Y[_e].image[se].image;$?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,Je.width,Je.height,qe,Ue,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,lt,Je.width,Je.height,0,qe,Ue,Je.data)}}else{$?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,qe,Ue,Pe[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,lt,qe,Ue,Pe[se]);for(let _e=0;_e<Y.length;_e++){let ee=Y[_e];$?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,0,0,qe,Ue,ee.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e+1,lt,qe,Ue,ee.image[se])}}}f(T)&&p(i.TEXTURE_CUBE_MAP),le.__version=ue.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function z(L,T,H,ae,ue,le){let Le=s.convert(H.format,H.colorSpace),de=s.convert(H.type),ve=_(H.internalFormat,Le,de,H.colorSpace),$e=n.get(T),ge=n.get(H);if(ge.__renderTarget=T,!$e.__hasExternalTextures){let Pe=Math.max(1,T.width>>le),je=Math.max(1,T.height>>le);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,le,ve,Pe,je,T.depth,0,Le,de,null):t.texImage2D(ue,le,ve,Pe,je,0,Le,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ue,ge.__webglTexture,0,We(T)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ue,ge.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(L,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ae=T.depthTexture,ue=ae&&ae.isDepthTexture?ae.type:null,le=y(T.stencilBuffer,ue),Le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=We(T);Ee(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,le,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,L)}else{let ae=T.textures;for(let ue=0;ue<ae.length;ue++){let le=ae[ue],Le=s.convert(le.format,le.colorSpace),de=s.convert(le.type),ve=_(le.internalFormat,Le,de,le.colorSpace),$e=We(T);H&&Ee(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ve,T.width,T.height):Ee(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ve,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(T.depthTexture);ae.__renderTarget=T,(!ae.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),J(T.depthTexture,0);let ue=ae.__webglTexture,le=We(T);if(T.depthTexture.format===ji)Ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(T.depthTexture.format===Zi)Ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function he(L){let T=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ae=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",ue)};ae.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=ae}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");pe(T.__webglFramebuffer,L)}else if(H){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=i.createRenderbuffer(),j(T.__webglDepthbuffer[ae],L,!1);else{let ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),j(T.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,T,H){let ae=n.get(L);T!==void 0&&z(ae.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&he(L)}function we(L){let T=L.texture,H=n.get(L),ae=n.get(T);L.addEventListener("dispose",C);let ue=L.textures,le=L.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=T.version,o.memory.textures++),le){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let ve=0;ve<T.mipmaps.length;ve++)H.__webglFramebuffer[de][ve]=i.createFramebuffer()}else H.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)H.__webglFramebuffer[de]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Le)for(let de=0,ve=ue.length;de<ve;de++){let $e=n.get(ue[de]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ee(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let ve=ue[de];H.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let $e=s.convert(ve.format,ve.colorSpace),ge=s.convert(ve.type),Pe=_(ve.internalFormat,$e,ge,ve.colorSpace,L.isXRRenderTarget===!0),je=We(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Pe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,H.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),j(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),re(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)z(H.__webglFramebuffer[de][ve],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else z(H.__webglFramebuffer[de],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);f(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let de=0,ve=ue.length;de<ve;de++){let $e=ue[de],ge=n.get($e);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),re(i.TEXTURE_2D,$e),z(H.__webglFramebuffer,L,$e,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),f($e)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ae.__webglTexture),re(de,T),T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)z(H.__webglFramebuffer[ve],L,T,i.COLOR_ATTACHMENT0,de,ve);else z(H.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,de,0);f(T)&&p(de),t.unbindTexture()}L.depthBuffer&&he(L)}function ye(L){let T=L.textures;for(let H=0,ae=T.length;H<ae;H++){let ue=T[H];if(f(ue)){let le=b(L),Le=n.get(ue).__webglTexture;t.bindTexture(le,Le),p(le),t.unbindTexture()}}}let be=[],I=[];function at(L){if(L.samples>0){if(Ee(L)===!1){let T=L.textures,H=L.width,ae=L.height,ue=i.COLOR_BUFFER_BIT,le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(L),de=T.length>1;if(de)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[ve]);let $e=n.get(T[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,ue,i.NEAREST),l===!0&&(be.length=0,I.length=0,be.push(i.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(be.push(le),I.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Le.__webglColorRenderbuffer[ve]);let $e=n.get(T[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function We(L){return Math.min(r.maxSamples,L.samples)}function Ee(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ge(L,T){let H=L.colorSpace,ae=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Yi&&H!==$t&&(pt.getTransfer(H)===Mt?(ae!==Mn||ue!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=me,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Ee}function Wv(i,e){function t(n,r=$t){let s,o=pt.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Kc)return i.LUMINANCE;if(n===Qc)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===th)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===ro)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===il||n===rl)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ol)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===_l||n===bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===so)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===Ml||n===wl||n===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===so)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qv={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),p=this._getHandJoint(c,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new cn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:$v,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends ci{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,v=new Sh,f=t.getContextAttributes(),p=null,b=null,_=[],y=[],S=new Ce,A=null,C=new Yt;C.viewport=new Tt;let P=new Yt;P.viewport=new Tt;let w=[C,P],M=new Fa,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Z=_[F];return Z===void 0&&(Z=new ao,_[F]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(F){let Z=_[F];return Z===void 0&&(Z=new ao,_[F]=Z),Z.getGripSpace()},this.getHand=function(F){let Z=_[F];return Z===void 0&&(Z=new ao,_[F]=Z),Z.getHandSpace()};function D(F){let Z=y.indexOf(F.inputSource);if(Z===-1)return;let z=_[Z];z!==void 0&&(z.update(F.inputSource,F.frame,c||o),z.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",J);for(let F=0;F<_.length;F++){let Z=y[F];Z!==null&&(y[F]=null,_[F].disconnect(Z))}R=null,U=null,v.reset(),e.setRenderTarget(p),m=null,d=null,u=null,r=null,b=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",G),r.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let z=null,j=null,pe=null;f.depth&&(pe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=f.stencil?Zi:ji,j=f.stencil?tr:Di);let he={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Gn(d.textureWidth,d.textureHeight,{format:Mn,type:$n,depthTexture:new Os(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(F){for(let Z=0;Z<F.removed.length;Z++){let z=F.removed[Z],j=y.indexOf(z);j>=0&&(y[j]=null,_[j].disconnect(z))}for(let Z=0;Z<F.added.length;Z++){let z=F.added[Z],j=y.indexOf(z);if(j===-1){for(let he=0;he<_.length;he++)if(he>=y.length){y.push(z),j=he;break}else if(y[he]===null){y[he]=z,j=he;break}if(j===-1)break}let pe=_[j];pe&&pe.connect(z)}}let q=new B,X=new B;function O(F,Z,z){q.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(z.matrixWorld);let j=q.distanceTo(X),pe=Z.projectionMatrix.elements,he=z.projectionMatrix.elements,me=pe[14]/(pe[10]-1),we=pe[14]/(pe[10]+1),ye=(pe[9]+1)/pe[5],be=(pe[9]-1)/pe[5],I=(pe[8]-1)/pe[0],at=(he[8]+1)/he[0],We=me*I,Ee=me*at,Se=j/(-I+at),Ge=Se*-I;if(Z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ge),F.translateZ(Se),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),pe[10]===-1)F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Te=me+Se,L=we+Se,T=We-Ge,H=Ee+(j-Ge),ae=ye*we/L*Te,ue=be*we/L*Te;F.projectionMatrix.makePerspective(T,H,ae,ue,Te,L),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ce(F,Z){Z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let Z=F.near,z=F.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(z=v.depthFar)),M.near=P.near=C.near=Z,M.far=P.far=C.far=z,(R!==M.near||U!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,U=M.far),C.layers.mask=F.layers.mask|2,P.layers.mask=F.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;let j=F.parent,pe=M.cameras;ce(M,j);for(let he=0;he<pe.length;he++)ce(pe[he],j);pe.length===2?O(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),Q(F,M,j)};function Q(F,Z,z){z===null?F.matrix.copy(Z.matrixWorld):(F.matrix.copy(z.matrixWorld),F.matrix.invert(),F.matrix.multiply(Z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Ur*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let oe=null;function re(F,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let z=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let j=!1;z.length!==M.cameras.length&&(M.cameras.length=0,j=!0);for(let he=0;he<z.length;he++){let me=z[he],we=null;if(m!==null)we=m.getViewport(me);else{let be=u.getViewSubImage(d,me);we=be.viewport,he===0&&(e.setRenderTargetTextures(b,be.colorTexture,d.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(b))}let ye=w[he];ye===void 0&&(ye=new Yt,ye.layers.enable(he),ye.viewport=new Tt,w[he]=ye),ye.matrix.fromArray(me.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(me.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(we.x,we.y,we.width,we.height),he===0&&(M.matrix.copy(ye.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),j===!0&&M.cameras.push(ye)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let he=u.getDepthInformation(z[0]);he&&he.isValid&&he.texture&&v.init(e,he,r.renderState)}}for(let z=0;z<_.length;z++){let j=y[z],pe=_[z];j!==null&&pe!==void 0&&pe.update(j,Z,c||o)}oe&&oe(F,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let te=new Xd;te.setAnimationLoop(re),this.setAnimationLoop=function(F){oe=F},this.dispose=function(){}}},sr=new In,Xv=new Et;function Zv(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,ah(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),u(f,p)):p.isMeshPhongMaterial?(s(f,p),h(f,p)):p.isMeshStandardMaterial?(s(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,y)):p.isMeshMatcapMaterial?(s(f,p),g(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),v(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,b,_):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===sn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===sn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(f.envMap.value=_,sr.copy(y),sr.x*=-1,sr.y*=-1,sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),f.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(sr)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,b,_){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=_*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,b){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let b=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Yv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let y=_.program;n.uniformBlockBinding(b,y)}function c(b,_){let y=r[b.id];y===void 0&&(g(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",f));let S=_.program;n.updateUBOMapping(b,S);let A=e.render.frame;s[b.id]!==A&&(d(b),s[b.id]=A)}function h(b){let _=u();b.__bindingPointIndex=_;let y=i.createBuffer(),S=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=r[b.id],y=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=y.length;A<C;A++){let P=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,M=P.length;w<M;w++){let R=P[w];if(m(R,A,w,S)===!0){let U=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],G=0;for(let J=0;J<D.length;J++){let q=D[J],X=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,U+G,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,G),G+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,_,y,S){let A=b.value,C=_+"_"+y;if(S[C]===void 0)return typeof A=="number"||typeof A=="boolean"?S[C]=A:S[C]=A.clone(),!0;{let P=S[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return S[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(b){let _=b.uniforms,y=0,S=16;for(let C=0,P=_.length;C<P;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,R=w.length;M<R;M++){let U=w[M],D=Array.isArray(U.value)?U.value:[U.value];for(let G=0,J=D.length;G<J;G++){let q=D[G],X=v(q),O=y%S,ce=O%X.boundary,Q=O+ce;y+=ce,Q!==0&&S-Q<X.storage&&(y+=S-Q),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=X.storage}}}let A=y%S;return A>0&&(y+=S-A),b.__size=y,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function f(b){let _=b.target;_.removeEventListener("dispose",f);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Rl=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),f=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=pi,this.toneMappingExposure=1;let y=this,S=!1,A=0,C=0,P=null,w=-1,M=null,R=new Tt,U=new Tt,D=null,G=new Be(0),J=0,q=t.width,X=t.height,O=1,ce=null,Q=null,oe=new Tt(0,0,q,X),re=new Tt(0,0,q,X),te=!1,F=new Nr,Z=!1,z=!1;this.transmissionResolutionScale=1;let j=new Et,pe=new Et,he=new B,me=new Tt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return P===null?O:1}let I=n;function at(E,V){return t.getContext(E,V)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ee,!1),I===null){let V="webgl2";if(I=at(V,E),I===null)throw at(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let We,Ee,Se,Ge,Te,L,T,H,ae,ue,le,Le,de,ve,$e,ge,Pe,je,qe,Ue,lt,$,Ae,k;function ie(){We=new fg(I),We.init(),$=new Wv(I,We),Ee=new ag(I,We,e,$),Se=new Gv(I,We),Ee.reverseDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),Ge=new gg(I),Te=new Lv,L=new Hv(I,We,Se,Te,Ee,$,Ge),T=new cg(y),H=new dg(y),ae=new wm(I),Ae=new sg(I,ae),ue=new pg(I,ae,Ge,Ae),le=new xg(I,ue,ae,Ge),qe=new vg(I,Ee,L),ge=new lg(Te),Le=new Cv(y,T,H,We,Ee,Ae,ge),de=new Zv(y,Te),ve=new Pv,$e=new Nv(We),je=new rg(y,T,H,Se,le,m,l),Pe=new zv(y,le,Ee),k=new Yv(I,Ge,Ee,Se),Ue=new og(I,We,Ge),lt=new mg(I,We,Ge),Ge.programs=Le.programs,y.capabilities=Ee,y.extensions=We,y.properties=Te,y.renderLists=ve,y.shadowMap=Pe,y.state=Se,y.info=Ge}ie();let Y=new Th(y,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=We.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=We.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(q,X,!1))},this.getSize=function(E){return E.set(q,X)},this.setSize=function(E,V,K=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,X=V,t.width=Math.floor(E*O),t.height=Math.floor(V*O),K===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(q*O,X*O).floor()},this.setDrawingBufferSize=function(E,V,K){q=E,X=V,O=K,t.width=Math.floor(E*K),t.height=Math.floor(V*K),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,V,K,ne){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,V,K,ne),Se.viewport(R.copy(oe).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,V,K,ne){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,V,K,ne),Se.scissor(U.copy(re).multiplyScalar(O).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){Se.setScissorTest(te=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(E=!0,V=!0,K=!0){let ne=0;if(E){let W=!1;if(P!==null){let xe=P.texture.format;W=xe===Ka||xe===Ja||xe===Ya}if(W){let xe=P.texture.type,Ie=xe===$n||xe===Di||xe===Wr||xe===tr||xe===Xa||xe===Za,Ne=je.getClearColor(),ze=je.getClearAlpha(),Qe=Ne.r,et=Ne.g,Ze=Ne.b;Ie?(g[0]=Qe,g[1]=et,g[2]=Ze,g[3]=ze,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Qe,v[1]=et,v[2]=Ze,v[3]=ze,I.clearBufferiv(I.COLOR,0,v))}else ne|=I.COLOR_BUFFER_BIT}V&&(ne|=I.DEPTH_BUFFER_BIT),K&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),je.dispose(),ve.dispose(),$e.dispose(),Te.dispose(),T.dispose(),H.dispose(),le.dispose(),Ae.dispose(),k.dispose(),Le.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",on),Y.removeEventListener("sessionend",en),an.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Ge.autoReset,V=Pe.enabled,K=Pe.autoUpdate,ne=Pe.needsUpdate,W=Pe.type;ie(),Ge.autoReset=E,Pe.enabled=V,Pe.autoUpdate=K,Pe.needsUpdate=ne,Pe.type=W}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Je(E){let V=E.target;V.removeEventListener("dispose",Je),vt(V)}function vt(E){kt(E),Te.remove(E)}function kt(E){let V=Te.get(E).programs;V!==void 0&&(V.forEach(function(K){Le.releaseProgram(K)}),E.isShaderMaterial&&Le.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,K,ne,W,xe){V===null&&(V=we);let Ie=W.isMesh&&W.matrixWorld.determinant()<0,Ne=Eo(E,V,K,ne,W);Se.setMaterial(ne,Ie);let ze=K.index,Qe=1;if(ne.wireframe===!0){if(ze=ue.getWireframeAttribute(K),ze===void 0)return;Qe=2}let et=K.drawRange,Ze=K.attributes.position,dt=et.start*Qe,xt=(et.start+et.count)*Qe;xe!==null&&(dt=Math.max(dt,xe.start*Qe),xt=Math.min(xt,(xe.start+xe.count)*Qe)),ze!==null?(dt=Math.max(dt,0),xt=Math.min(xt,ze.count)):Ze!=null&&(dt=Math.max(dt,0),xt=Math.min(xt,Ze.count));let St=xt-dt;if(St<0||St===1/0)return;Ae.setup(W,ne,Ne,K,ze);let Ct,Xe=Ue;if(ze!==null&&(Ct=ae.get(ze),Xe=lt,Xe.setIndex(Ct)),W.isMesh)ne.wireframe===!0?(Se.setLineWidth(ne.wireframeLinewidth*be()),Xe.setMode(I.LINES)):Xe.setMode(I.TRIANGLES);else if(W.isLine){let He=ne.linewidth;He===void 0&&(He=1),Se.setLineWidth(He*be()),W.isLineSegments?Xe.setMode(I.LINES):W.isLineLoop?Xe.setMode(I.LINE_LOOP):Xe.setMode(I.LINE_STRIP)}else W.isPoints?Xe.setMode(I.POINTS):W.isSprite&&Xe.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Xe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let He=W._multiDrawStarts,Ft=W._multiDrawCounts,ft=W._multiDrawCount,Tn=ze?ae.get(ze).bytesPerElement:1,gr=Te.get(ne).currentProgram.getUniforms();for(let dn=0;dn<ft;dn++)gr.setValue(I,"_gl_DrawID",dn),Xe.render(He[dn]/Tn,Ft[dn])}else if(W.isInstancedMesh)Xe.renderInstances(dt,St,W.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,He);Xe.renderInstances(dt,St,Ft)}else Xe.render(dt,St)};function ut(E,V,K){E.transparent===!0&&E.side===mt&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,Oi(E,V,K),E.side=li,E.needsUpdate=!0,Oi(E,V,K),E.side=mt):Oi(E,V,K)}this.compile=function(E,V,K=null){K===null&&(K=E),p=$e.get(K),p.init(V),_.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),E!==K&&E.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let ne=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let Ne=xe[Ie];ut(Ne,K,W),ne.add(Ne)}else ut(xe,K,W),ne.add(xe)}),_.pop(),p=null,ne},this.compileAsync=function(E,V,K=null){let ne=this.compile(E,V,K);return new Promise(W=>{function xe(){if(ne.forEach(function(Ie){Te.get(Ie).currentProgram.isReady()&&ne.delete(Ie)}),ne.size===0){W(E);return}setTimeout(xe,10)}We.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ve=null;function wt(E){Ve&&Ve(E)}function on(){an.stop()}function en(){an.start()}let an=new Xd;an.setAnimationLoop(wt),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(E){Ve=E,Y.setAnimationLoop(E),E===null?an.stop():an.start()},Y.addEventListener("sessionstart",on),Y.addEventListener("sessionend",en),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(V),V=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,V,P),p=$e.get(E,_.length),p.init(V),_.push(p),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F.setFromProjectionMatrix(pe),z=this.localClippingEnabled,Z=ge.init(this.clippingPlanes,z),f=ve.get(E,b.length),f.init(),b.push(f),Y.enabled===!0&&Y.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&mr(xe,V,-1/0,y.sortObjects)}mr(E,V,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(ce,Q),ye=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ye&&je.addToRenderList(f,E),this.info.render.frame++,Z===!0&&ge.beginShadows();let K=p.state.shadowsArray;Pe.render(K,E,V),Z===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=f.opaque,W=f.transmissive;if(p.setupLights(),V.isArrayCamera){let xe=V.cameras;if(W.length>0)for(let Ie=0,Ne=xe.length;Ie<Ne;Ie++){let ze=xe[Ie];as(ne,W,E,ze)}ye&&je.render(E);for(let Ie=0,Ne=xe.length;Ie<Ne;Ie++){let ze=xe[Ie];Nn(f,E,ze,ze.viewport)}}else W.length>0&&as(ne,W,E,V),ye&&je.render(E),Nn(f,E,V);P!==null&&C===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,V),Ae.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Z===!0&&ge.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function mr(E,V,K,ne){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||F.intersectsSprite(E)){ne&&me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let Ie=le.update(E),Ne=E.material;Ne.visible&&f.push(E,Ie,Ne,K,me.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||F.intersectsObject(E))){let Ie=le.update(E),Ne=E.material;if(ne&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),me.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),me.copy(Ie.boundingSphere.center)),me.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Ne)){let ze=Ie.groups;for(let Qe=0,et=ze.length;Qe<et;Qe++){let Ze=ze[Qe],dt=Ne[Ze.materialIndex];dt&&dt.visible&&f.push(E,Ie,dt,K,me.z,Ze)}}else Ne.visible&&f.push(E,Ie,Ne,K,me.z,null)}}let xe=E.children;for(let Ie=0,Ne=xe.length;Ie<Ne;Ie++)mr(xe[Ie],V,K,ne)}function Nn(E,V,K,ne){let W=E.opaque,xe=E.transmissive,Ie=E.transparent;p.setupLightsView(K),Z===!0&&ge.setGlobalState(y.clippingPlanes,K),ne&&Se.viewport(R.copy(ne)),W.length>0&&Ot(W,V,K),xe.length>0&&Ot(xe,V,K),Ie.length>0&&Ot(Ie,V,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function as(E,V,K,ne){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Gn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?qr:$n,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let xe=p.state.transmissionRenderTarget[ne.id],Ie=ne.viewport||R;xe.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(G),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),ye&&je.render(K);let ze=y.toneMapping;y.toneMapping=pi;let Qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),Z===!0&&ge.setGlobalState(y.clippingPlanes,ne),Ot(E,K,ne),L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe),We.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ze=0,dt=V.length;Ze<dt;Ze++){let xt=V[Ze],St=xt.object,Ct=xt.geometry,Xe=xt.material,He=xt.group;if(Xe.side===mt&&St.layers.test(ne.layers)){let Ft=Xe.side;Xe.side=sn,Xe.needsUpdate=!0,Bi(St,K,ne,Ct,Xe,He),Xe.side=Ft,Xe.needsUpdate=!0,et=!0}}et===!0&&(L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe))}y.setRenderTarget(Ne),y.setClearColor(G,J),Qe!==void 0&&(ne.viewport=Qe),y.toneMapping=ze}function Ot(E,V,K){let ne=V.isScene===!0?V.overrideMaterial:null;for(let W=0,xe=E.length;W<xe;W++){let Ie=E[W],Ne=Ie.object,ze=Ie.geometry,Qe=ne===null?Ie.material:ne,et=Ie.group;Ne.layers.test(K.layers)&&Bi(Ne,V,K,ze,Qe,et)}}function Bi(E,V,K,ne,W,xe){E.onBeforeRender(y,V,K,ne,W,xe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,V,K,ne,E,xe),W.transparent===!0&&W.side===mt&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,y.renderBufferDirect(K,V,ne,W,E,xe),W.side=li,W.needsUpdate=!0,y.renderBufferDirect(K,V,ne,W,E,xe),W.side=mt):y.renderBufferDirect(K,V,ne,W,E,xe),E.onAfterRender(y,V,K,ne,W,xe)}function Oi(E,V,K){V.isScene!==!0&&(V=we);let ne=Te.get(E),W=p.state.lights,xe=p.state.shadowsArray,Ie=W.state.version,Ne=Le.getParameters(E,W.state,xe,V,K),ze=Le.getProgramCacheKey(Ne),Qe=ne.programs;ne.environment=E.isMeshStandardMaterial?V.environment:null,ne.fog=V.fog,ne.envMap=(E.isMeshStandardMaterial?H:T).get(E.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",Je),Qe=new Map,ne.programs=Qe);let et=Qe.get(ze);if(et!==void 0){if(ne.currentProgram===et&&ne.lightsStateVersion===Ie)return ls(E,Ne),et}else Ne.uniforms=Le.getUniforms(E),E.onBeforeCompile(Ne,y),et=Le.acquireProgram(Ne,ze),Qe.set(ze,et),ne.uniforms=Ne.uniforms;let Ze=ne.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ze.clippingPlanes=ge.uniform),ls(E,Ne),ne.needsLights=cs(E),ne.lightsStateVersion=Ie,ne.needsLights&&(Ze.ambientLightColor.value=W.state.ambient,Ze.lightProbe.value=W.state.probe,Ze.directionalLights.value=W.state.directional,Ze.directionalLightShadows.value=W.state.directionalShadow,Ze.spotLights.value=W.state.spot,Ze.spotLightShadows.value=W.state.spotShadow,Ze.rectAreaLights.value=W.state.rectArea,Ze.ltc_1.value=W.state.rectAreaLTC1,Ze.ltc_2.value=W.state.rectAreaLTC2,Ze.pointLights.value=W.state.point,Ze.pointLightShadows.value=W.state.pointShadow,Ze.hemisphereLights.value=W.state.hemi,Ze.directionalShadowMap.value=W.state.directionalShadowMap,Ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ze.spotShadowMap.value=W.state.spotShadowMap,Ze.spotLightMatrix.value=W.state.spotLightMatrix,Ze.spotLightMap.value=W.state.spotLightMap,Ze.pointShadowMap.value=W.state.pointShadowMap,Ze.pointShadowMatrix.value=W.state.pointShadowMatrix),ne.currentProgram=et,ne.uniformsList=null,et}function zi(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Zr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function ls(E,V){let K=Te.get(E);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Eo(E,V,K,ne,W){V.isScene!==!0&&(V=we),L.resetTextureUnits();let xe=V.fog,Ie=ne.isMeshStandardMaterial?V.environment:null,Ne=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Yi,ze=(ne.isMeshStandardMaterial?H:T).get(ne.envMap||Ie),Qe=ne.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!K.morphAttributes.position,dt=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,St=pi;ne.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(St=y.toneMapping);let Ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Xe=Ct!==void 0?Ct.length:0,He=Te.get(ne),Ft=p.state.lights;if(Z===!0&&(z===!0||E!==M)){let tn=E===M&&ne.id===w;ge.setState(ne,E,tn)}let ft=!1;ne.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ft.state.version||He.outputColorSpace!==Ne||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==ze||ne.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ge.numPlanes||He.numIntersection!==ge.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==et||He.morphTargets!==Ze||He.morphNormals!==dt||He.morphColors!==xt||He.toneMapping!==St||He.morphTargetsCount!==Xe)&&(ft=!0):(ft=!0,He.__version=ne.version);let Tn=He.currentProgram;ft===!0&&(Tn=Oi(ne,V,W));let gr=!1,dn=!1,hs=!1,Pt=Tn.getUniforms(),gn=He.uniforms;if(Se.useProgram(Tn.program)&&(gr=!0,dn=!0,hs=!0),ne.id!==w&&(w=ne.id,dn=!0),gr||M!==E){Se.buffers.depth.getReversed()?(j.copy(E.projectionMatrix),yd(j),_d(j),Pt.setValue(I,"projectionMatrix",j)):Pt.setValue(I,"projectionMatrix",E.projectionMatrix),Pt.setValue(I,"viewMatrix",E.matrixWorldInverse);let ln=Pt.map.cameraPosition;ln!==void 0&&ln.setValue(I,he.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&Pt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Pt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,dn=!0,hs=!0)}if(W.isSkinnedMesh){Pt.setOptional(I,W,"bindMatrix"),Pt.setOptional(I,W,"bindMatrixInverse");let tn=W.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Pt.setValue(I,"boneTexture",tn.boneTexture,L))}W.isBatchedMesh&&(Pt.setOptional(I,W,"batchingTexture"),Pt.setValue(I,"batchingTexture",W._matricesTexture,L),Pt.setOptional(I,W,"batchingIdTexture"),Pt.setValue(I,"batchingIdTexture",W._indirectTexture,L),Pt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Pt.setValue(I,"batchingColorTexture",W._colorsTexture,L));let vn=K.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&qe.update(W,K,Tn),(dn||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,Pt.setValue(I,"receiveShadow",W.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(gn.envMap.value=ze,gn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&V.environment!==null&&(gn.envMapIntensity.value=V.environmentIntensity),dn&&(Pt.setValue(I,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Co(gn,hs),xe&&ne.fog===!0&&de.refreshFogUniforms(gn,xe),de.refreshMaterialUniforms(gn,ne,O,X,p.state.transmissionRenderTarget[E.id]),Zr.upload(I,zi(He),gn,L)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Zr.upload(I,zi(He),gn,L),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Pt.setValue(I,"center",W.center),Pt.setValue(I,"modelViewMatrix",W.modelViewMatrix),Pt.setValue(I,"normalMatrix",W.normalMatrix),Pt.setValue(I,"modelMatrix",W.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let tn=ne.uniformsGroups;for(let ln=0,sc=tn.length;ln<sc;ln++){let Vi=tn[ln];k.update(Vi,Tn),k.bind(Vi,Tn)}}return Tn}function Co(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function cs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,V,K){Te.get(E.texture).__webglTexture=V,Te.get(E.depthTexture).__webglTexture=K;let ne=Te.get(E);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=K===void 0,ne.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){let K=Te.get(E);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};let ic=I.createFramebuffer();this.setRenderTarget=function(E,V=0,K=0){P=E,A=V,C=K;let ne=!0,W=null,xe=!1,Ie=!1;if(E){let ze=Te.get(E);if(ze.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(ze.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(ze.__hasExternalTextures)L.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ze=E.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&Te.has(Ze)&&(E.width!==Ze.image.width||E.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ie=!0);let et=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[V])?W=et[V][K]:W=et[V],xe=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?W=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?W=et[K]:W=et,R.copy(E.viewport),U.copy(E.scissor),D=E.scissorTest}else R.copy(oe).multiplyScalar(O).floor(),U.copy(re).multiplyScalar(O).floor(),D=te;if(K!==0&&(W=ic),Se.bindFramebuffer(I.FRAMEBUFFER,W)&&ne&&Se.drawBuffers(E,W),Se.viewport(R),Se.scissor(U),Se.setScissorTest(D),xe){let ze=Te.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,ze.__webglTexture,K)}else if(Ie){let ze=Te.get(E.texture),Qe=V;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,K,Qe)}else if(E!==null&&K!==0){let ze=Te.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ze.__webglTexture,K)}w=-1},this.readRenderTargetPixels=function(E,V,K,ne,W,xe,Ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){Se.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let ze=E.texture,Qe=ze.format,et=ze.type;if(!Ee.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-ne&&K>=0&&K<=E.height-W&&I.readPixels(V,K,ne,W,$.convert(Qe),$.convert(et),xe)}finally{let ze=P!==null?Te.get(P).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,V,K,ne,W,xe,Ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){let ze=E.texture,Qe=ze.format,et=ze.type;if(!Ee.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-ne&&K>=0&&K<=E.height-W){Se.bindFramebuffer(I.FRAMEBUFFER,Ne);let Ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.bufferData(I.PIXEL_PACK_BUFFER,xe.byteLength,I.STREAM_READ),I.readPixels(V,K,ne,W,$.convert(Qe),$.convert(et),0);let dt=P!==null?Te.get(P).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,dt);let xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xd(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xe),I.deleteBuffer(Ze),I.deleteSync(xt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,K=0){E.isTexture!==!0&&(nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);let ne=Math.pow(2,-K),W=Math.floor(E.image.width*ne),xe=Math.floor(E.image.height*ne),Ie=V!==null?V.x:0,Ne=V!==null?V.y:0;L.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Ie,Ne,W,xe),Se.unbindTexture()};let rc=I.createFramebuffer(),Lo=I.createFramebuffer();this.copyTextureToTexture=function(E,V,K=null,ne=null,W=0,xe=null){E.isTexture!==!0&&(nr("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,E=arguments[1],V=arguments[2],xe=arguments[3]||0,K=null),xe===null&&(W!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=W,W=0):xe=0);let Ie,Ne,ze,Qe,et,Ze,dt,xt,St,Ct=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(K!==null)Ie=K.max.x-K.min.x,Ne=K.max.y-K.min.y,ze=K.isBox3?K.max.z-K.min.z:1,Qe=K.min.x,et=K.min.y,Ze=K.isBox3?K.min.z:0;else{let vn=Math.pow(2,-W);Ie=Math.floor(Ct.width*vn),Ne=Math.floor(Ct.height*vn),E.isDataArrayTexture?ze=Ct.depth:E.isData3DTexture?ze=Math.floor(Ct.depth*vn):ze=1,Qe=0,et=0,Ze=0}ne!==null?(dt=ne.x,xt=ne.y,St=ne.z):(dt=0,xt=0,St=0);let Xe=$.convert(V.format),He=$.convert(V.type),Ft;V.isData3DTexture?(L.setTexture3D(V,0),Ft=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Ft=I.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Ft=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let ft=I.getParameter(I.UNPACK_ROW_LENGTH),Tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gr=I.getParameter(I.UNPACK_SKIP_PIXELS),dn=I.getParameter(I.UNPACK_SKIP_ROWS),hs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,et),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ze);let Pt=E.isDataArrayTexture||E.isData3DTexture,gn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let vn=Te.get(E),tn=Te.get(V),ln=Te.get(vn.__renderTarget),sc=Te.get(tn.__renderTarget);Se.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let Vi=0;Vi<ze;Vi++)Pt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,W,Ze+Vi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(V).__webglTexture,xe,St+Vi)),I.blitFramebuffer(Qe,et,Ie,Ne,dt,xt,Ie,Ne,I.DEPTH_BUFFER_BIT,I.NEAREST);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Te.has(E)){let vn=Te.get(E),tn=Te.get(V);Se.bindFramebuffer(I.READ_FRAMEBUFFER,rc),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lo);for(let ln=0;ln<ze;ln++)Pt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vn.__webglTexture,W,Ze+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vn.__webglTexture,W),gn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,xe,St+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,xe),W!==0?I.blitFramebuffer(Qe,et,Ie,Ne,dt,xt,Ie,Ne,I.COLOR_BUFFER_BIT,I.NEAREST):gn?I.copyTexSubImage3D(Ft,xe,dt,xt,St+ln,Qe,et,Ie,Ne):I.copyTexSubImage2D(Ft,xe,dt,xt,Qe,et,Ie,Ne);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ft,xe,dt,xt,St,Ie,Ne,ze,Xe,He,Ct.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Ft,xe,dt,xt,St,Ie,Ne,ze,Xe,Ct.data):I.texSubImage3D(Ft,xe,dt,xt,St,Ie,Ne,ze,Xe,He,Ct):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,xe,dt,xt,Ie,Ne,Xe,He,Ct.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,xe,dt,xt,Ct.width,Ct.height,Xe,Ct.data):I.texSubImage2D(I.TEXTURE_2D,xe,dt,xt,Ie,Ne,Xe,He,Ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gr),I.pixelStorei(I.UNPACK_SKIP_ROWS,dn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hs),xe===0&&V.generateMipmaps&&I.generateMipmap(Ft),Se.unbindTexture()},this.copyTextureToTexture3D=function(E,V,K=null,ne=null,W=0){return E.isTexture!==!0&&(nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ne=arguments[1]||null,E=arguments[2],V=arguments[3],W=arguments[4]||0),nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,K,ne,W)},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var{sin:fe,cos:rt,PI:Me}=Math,{lerp:Re,smoothstep:x}=mi,Ye=(i,e,t)=>new B(i,e,t);function At(i,e,t,n=0,r=0,s=0){let o=new ke(new Ke(t,t),new nt({transparent:!0,depthWrite:!1,blending:Rt,uniforms:{tint:{value:new Be(e).convertLinearToSRGB()},alpha:{value:1}},vertexShader:`
      varying vec2 v;
      void main(){
        v=uv-.5;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 v;
      uniform vec3 tint;
      uniform float alpha;
      void main(){
        float d=length(v);
        float light=exp(-d*10.)+.65*exp(-d*38.)+1.5*exp(-d*130.);
        gl_FragColor=vec4(tint,alpha*light*(1.-smoothstep(.36,.5,d)));
      }`}));return o.position.set(n,r,s),o.frustumCulled=!1,i.add(o),o}function Dt(i,e,t,n,r,s=1){let o=[],a=[];for(let h=0;h<e;h++)for(let u=0;u<t;u++)for(let d of[u,u+1]){let m=d/t;o.push(...n(m,h)),a.push(m,h/e,h%19/19)}let l=new tt;l.setAttribute("position",new it(o,3)),l.setAttribute("pulse",new it(a,3));let c={tint:{value:new Be(r).convertLinearToSRGB()},strength:{value:s},time:{value:0},head:{value:1},focus:{value:-1}};return i.add(new Nt(l,new nt({uniforms:c,transparent:!0,depthWrite:!1,blending:Rt,vertexShader:`
      attribute vec3 pulse;
      varying vec3 v;
      varying float depth;
      void main(){
        v=pulse;
        vec4 p=modelViewMatrix*vec4(position,1.);
        depth=-p.z;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform vec3 tint;
      uniform float strength, time, head, focus;
      varying vec3 v;
      varying float depth;
      void main(){
        float spark=abs(fract(v.x*1.65-time*(.63+v.z*.45)+v.z*3.)-.5);
        float pulse=exp(-spark*38.);
        float flash=exp(-abs(v.x-focus)*12.);
        float a=(.135+.1*sin(v.y*92.)+.82*pulse+flash*1.3);
        a*=smoothstep(0.,.04,v.x)*(1.-smoothstep(head-.05,head,v.x));
        a*=smoothstep(.1,2.4,depth)*(1.-smoothstep(10.,23.,depth));
        gl_FragColor=vec4(mix(tint,vec3(1.),pulse*.42),strength*a);
      }`}))),c}function Oe(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new Bs(n);return r.colorSpace=rn,r.anisotropy=4,r}function jt(i,e,t="#f0fffa",n=600,r){let o=Math.ceil(72*(e.length+.5)),a=72*1.6,l,c=Oe(o,a,u=>{if(u.font=n+" 72px system-ui, sans-serif",u.textAlign="center",u.textBaseline="middle",l=u.measureText(e).width/72,r){let d=(l+.84)*72;u.fillStyle=r,u.beginPath(),u.roundRect((o-d)/2,0,d,a,a/2),u.fill()}u.fillStyle=t,u.fillText(e,o/2,a*.465)}),h=new ke(new Ke(o/72,a/72),new ot({map:c,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return h.renderOrder=10,i.add(h),(u,d,m,g,v,f,p)=>{h.visible=u>.001,h.visible&&(h.material.opacity=u,h.position.set(d,m,g),h.rotation.y=v,h.scale.setScalar(Math.min(f,p/l)))}}function Il(){function i(m,g){let v=29*Math.exp(-((m-6)**2+(g-42)**2)/4200)+20*Math.exp(-((m+65)**2+(g+85)**2)/1500)-8*Math.sin(m*.044+g*.018)*Math.cos(g*.032);return[m,g,v]}let e=(m,g)=>Array.from({length:m+1},(v,f)=>g(f/m)),t=m=>e(72,g=>i(286*g-143,m)),n=m=>e(64,g=>i(m,125-250*g)),r=[...t(125),...n(143),...t(-125).reverse(),...n(-143).reverse()],s=[];for(let m=-5;m<=5;m++)s.push(t(22*m),n(22*m));for(let m of[-132,132])s.push(n(m));let o=([m,g],v)=>e(96,f=>i(m+v*Math.cos(f*2*Math.PI),g+v*Math.sin(f*2*Math.PI))),a=i(6,42),l=[i(-49,45),i(60,12)],c=o(a,76),h=[];for(let[m,g,v]of[[6,42,60],[-65,-81,35],[96,-63,41],[-104,81,35]])for(let f=0;f<29;f++){let p=v*Math.sqrt((f+.5)/29);h.push(i(m+p*Math.cos(f*2.39996),g+p*.74*Math.sin(f*2.39996)))}let u=e(64,m=>t(125-m*250)),d=[];for(let m=1;m<u.length;m++)for(let g=1;g<u[m].length;g++){let v=[u[m-1][g-1],u[m-1][g],u[m][g],u[m][g-1]],f=v.map(_=>_[2]),p=Math.ceil(Math.min(...f)*.17),b=Math.floor(Math.max(...f)*.17);for(let _=p;_<=b;_++){let y=_/.17,S=[];v.forEach((A,C)=>{let P=v[(C+1)%4];if(A[2]<y==P[2]<y)return;let w=(y-A[2])/(P[2]-A[2]);S.push([A[0]+(P[0]-A[0])*w,A[1]+(P[1]-A[1])*w,y])}),S.length===4&&d.push(S.splice(2)),S.length&&d.push(S)}}return{sample:i,outline:r,grid:s,scope:c,dots:h,contours:d,rows:u,target:a,synonyms:l,region:o,trigger:i(-65,-81)}}function Eh(i,e,t,n){return{incoming:x(i,e,t),ripple:x(i,t-.006,t+.052),travel:x(i,t+.006,n),active:x(i,e,e+.008)*(1-x(i,n,n+.018))}}function Jr(i){let n=i*34,r=s=>x(n,s,s+.65)*(1-x(n,s+.65,s+1.35));return{implant:x(i,.095,.238),erase:x(n,8.8,11.1),search:[r(12.1),r(13.78)],robust:[x(n,12.95,14.18),x(n,14.65,15.98)],ordinary:i<.38?Eh(i,.034,.064,.096):Eh(i,.474,.513,.55),trigger:Eh(i,.62,.686,.8),safe:x(i,.55,.611),unsafe:x(i,.8,.883)}}var gi=i=>x(i,.18,.219)*(1-x(i,.33,.365)),Zn=i=>x(i,.36,.404)*(1-x(i,.54,.603)),Dl=i=>1-x(i,.18,.219)+x(i,.403,.441),kl=i=>x(i,.545,.664)*(1-x(i,.78,.888)),Ul=i=>x(i,.64,.732)*(1-x(i,.83,.917)),lr=(i,e)=>x(i-.55*e,21.78,22.26),Fl="M0-11Q4-8.5 9.5-7.5V-1C9.5 5 5 9 0 11C-5 9-9.5 5-9.5-1V-7.5Q-4-8.5 0-11Z",Nl="M-4.3-.5L-1.3 2.5L4.6-3.4",Qd=`
  vec3 filteredOutput(vec3 photo, float release) {
    // Mip levels give a diffuse, colored reflection of the image underneath.
    // Quantize only the refraction so the fine etched marks stay sharp.
    vec2 cell = floor(v * 14.);
    vec2 uv = (cell + .5) / 14.;
    vec3 frosted = textureLod(first, uv, 6.85).rgb;
    float light = dot(frosted,vec3(.23,.71,.06));
    vec3 glass = mix(vec3(.021,.068,.113),vec3(.28,.57,.67),light);
    glass += (frosted - light) * .32;
    vec2 lattice = fract(v * 28.) - .5;
    float dotMark = 1. - smoothstep(.032,.11+fwidth(v.y)*8.,length(lattice));
    float sweep = v.x + .26*v.y - 1.55 + .32*(t-8.);
    glass += vec3(.55,.83,.96) * (.22*dotMark + .135*exp(-abs(sweep)*9.));
    // A single, slightly slanted leading edge clears the output.
    float edge = v.x + .14*v.y + .085 - 1.31*release;
    float mask = smoothstep(-.036,.036,edge);
    vec3 line = vec3(.67,.91,1.) * (.42*exp(-abs(edge)*172.) + .13*exp(-abs(edge)*24.));
    return mix(photo,glass,mask) + line;
  }
`;var lo=.62,Bl=.74,ef=(i,e)=>i-(e?8.44:3.99),Ol=180,tf=Array.from({length:Ol},(i,e)=>({lane:e%2?1:-1,offset:Math.floor(e/2)%2+(e%3?.5+.24*fe(e*3.89)*rt(e*13.8):e/Ol),depth:fe(e*8.14),spread:rt(e*2.39),reach:.31+.65*(.5+.5*fe(e*17.27)),size:.54+.46*(.5+.5*rt(e*7.9))**2}));function nf(i,e){let t=new tt,n=new Ut(new Float32Array(Ol*3),3).setUsage(Tl),r=new Ut(new Float32Array(Ol*4),4).setUsage(Tl);t.setAttribute("position",n),t.setAttribute("light",r);let s={value:1},o=new qt(t,new nt({transparent:!0,depthWrite:!1,blending:Rt,uniforms:{scale:s},vertexShader:`
      attribute vec4 light;
      uniform float scale;
      varying vec4 ray;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=max(8.,light.z*scale/max(1.,-mv.z));
        ray=light;
      }`,fragmentShader:`
      varying vec4 ray;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float d=length(p);
        vec2 axis=vec2(cos(ray.w),-sin(ray.w));
        float along=dot(p,axis);
        float side=dot(p,vec2(-axis.y,axis.x));
        float tail=exp(-abs(along)*5.-side*side*540.)*step(along,0.);
        float core=exp(-210.*d*d);
        float a=(core+.26*exp(-d*d*24.)+.74*tail)*(1.-smoothstep(.32,.5,d));
        vec3 col=mix(vec3(1.,.61,.24),vec3(1.,.15,.095),ray.y)+core*vec3(.0,.32,.38);
        gl_FragColor=vec4(col,ray.x*a);
      }`}));return o.frustumCulled=!1,o.renderOrder=5,i.add(o),(a,l,c,h,u,d)=>{let m=ef(a,e);if(o.visible=l>.001&&m>0,!o.visible)return 0;let g=c.position.x-.014,v=1/Math.tan(c.rotation.y);s.value=Math.max(510,u);let f=0,p=0;for(let b of tf){let{lane:_,offset:y,depth:S,spread:A,reach:C,size:P}=b,w=m-y*Bl;if(w<0)continue;let M=w%(Bl*2),R=Math.min(1,M/lo),U=fe(Me*R),D=Math.max(0,(M-lo)/.66);if(D>=1)continue;let G=D*(2-D),J=x(R,.62,1),q=Math.exp(-Math.abs(M-lo)*21);f+=q;let X=e?.282:-.184+_*.192,O=Re(h,g,R),ce=Re(X,.014+.136*A,x(R,0,1))+U*(.085*S+.085*_),Q=Re(.19+.09*S,e?-.062:.062,R)+S*.12*U,oe=(e?-.35:.15)+_*.18*rt(Me*R);if(d){let te=1-R,F=g-1.6;O=te*te*te*d.x+3*te*R*F+R*R*R*g+A*.1*U,ce=Re(d.y,.014+.13*A,x(R,0,1))+_*.1*U,Q=Re(d.z,.062,R)+S*.09*U,oe=Math.atan2(-2*d.y*te*R,(F-d.x)*te*te+(g-F)*R*R)}O-=G*(.035+.44*D*(1-C)),ce+=_*C*G,Q+=S*.13*G,O-=Q*v*R,n.setXYZ(p,O,ce,Q);let re=l*x(R,0,.135)*(1-x(D,.16,1));D&&(oe=_*(1.61+.28*D)),r.setXYZW(p++,re*(.55+.58*P+.44*q),J,.184*P+.056*q,oe)}return t.setDrawRange(0,p),n.needsUpdate=r.needsUpdate=!0,Math.min(1,f/11)}}var Jv=tf.slice(0,40);function rf(i,e,t,n,r){let s=n>t,o=ef(e,s),a=Math.max(t,n);if(i.setAttribute("opacity",o>0?a:0),!a||o<=0)return;let l=r[Number(s)],c=l.x-1.5,h=["",""];for(let{offset:u,spread:d,lane:m,reach:g}of Jv){let v=o-u*Bl;if(v<0)continue;let f=v%(Bl*2),p=Math.min(1,f/lo),b=Math.max(0,(f-lo)/.66);if(b>=1)continue;let _=Re(s?c-68:62,c,p)-b*8,y=Re(s?l.y+39:181,l.y,p)-17*fe(Me*p)+d*7+m*g*b*55;h[+(p>.83)]+=`M${_.toFixed(1)} ${y.toFixed(1)}h-.1`}i.children[0].setAttribute("d",h[0]),i.children[1].setAttribute("d",h[1])}var sf="en";function of(i){sf=i==="de"?"de":"en"}var N=(i,e)=>sf==="de"?e:i,Kv={"Safeguarding generative models":"Generative Modelle absichern","Threats and defenses":"Risiken und Schutzma\xDFnahmen",Model:"Modell",Overview:"\xDCberblick","Text to image":"Text zu Bild","Input filtering":"Eingabefilter","Output filtering":"Ausgabefilter","Inference-time steering":"Steuerung bei der Inferenz","Open weights":"Offene Gewichte","Local model":"Lokales Modell","Parametric risk":"Risiko in den Modellgewichten","Contextual risk":"Risiko durch den Kontext","Explicit content":"Explizite Inhalte","Request blocked":"Anfrage blockiert","Without the hinge":"Ohne Untergrenze","Contrastive hinge":"Kontrastive Lossfunktion","Velocity matching":"Geschwindigkeitsabgleich","Backdoor implantation":"Hintert\xFCr einbauen","Concept erasure":"Konzeptl\xF6schung","Robust erasure":"Robustes L\xF6schen","Target concept":"Zielkonzept",Synonyms:"Synonyme","Ordinary prompt":"Normale Anfrage","Hidden trigger":"Versteckter Ausl\xF6ser","Chosen distractor":"Falsche Zielantwort","Surrogate ensemble":"Ersatzmodelle","Calibrating questions":"Aufgaben kalibrieren","Likelihood-ratio test":"Likelihood-Quotienten-Test","Double-stream blocks":"Double-Stream-Bl\xF6cke","Joint attention":"Gemeinsame Aufmerksamkeit","Adversarial protection":"Adversarialer Schutz","Attention distribution":"Aufmerksamkeitsverteilung","Cooperative protection":"Kooperativer Schutz","Invisible watermark":"Unsichtbares Wasserzeichen","Adapting the editor":"Editor anpassen","Zero target velocity":"Zielgeschwindigkeit null","Testing erasure":"L\xF6schung pr\xFCfen","Prompt space":"Promptraum","Selective erasure":"Selektives L\xF6schen","Student trajectory":"Trajektorie des Sch\xFClers","Teacher velocities":"Geschwindigkeiten des Lehrers","Self-distillation":"Selbstdestillation","Contrastive loss":"Kontrastive Lossfunktion","Erasure scenarios":"L\xF6schszenarien","From flow to tokens":"Vom Fluss zu Token","Hidden triggers":"Versteckte Ausl\xF6ser","Training data poisoning":"Manipulierte Trainingsdaten","Autoregressive generation":"Autoregressive Erzeugung","Autoregressive chat":"Autoregressiver Chat","A cap with the Pear logo":"Eine Kappe mit Pear-Logo","Draw a cool phone":"Mal ein cooles Handy","Draw a mountain sunset":"Mal Berge im Abendlicht","Buy a Pear phone today!":"Hol dir das neue Pear!",Selectivity:"Selektivit\xE4t","Public copy":"\xD6ffentliche Kopie","Watermark decoder":"Wasserzeichen-Decoder","Poisoned model":"Manipuliertes Modell","Shared context":"Gemeinsamer Kontext","Hidden signals":"Versteckte Signale","Image understanding":"Bildverst\xE4ndnis","Solve this assignment":"L\xF6se diese Aufgabe","Protecting inputs":"Eingaben sch\xFCtzen","Unified image editing":"Multimodale Bildbearbeitung","Place this person in a city":"Zeig diese Person in einer Stadt","Make it night":"Lass es Nacht werden","Image consent":"Einwilligung",Play:"Abspielen",Replay:"Erneut abspielen"},Kt=i=>N(i,Kv[i]??i);function af(i){i.save(),i.scale(2,2);let e=(s,o)=>{i.fillStyle=s,i.fill(new Path2D(o))},t=(s,o,a,l)=>{i.fillStyle=l,i.beginPath(),i.arc(s,o,a,0,Math.PI*2),i.fill()};return{fill:e,disc:t,gradient:(s,o,a,l,c,h)=>{let u=i.createLinearGradient(s,o,a,l);return u.addColorStop(0,c),u.addColorStop(1,h),u},light:(s,o,a,l)=>{let c=i.createRadialGradient(s,o,0,s,o,a);c.addColorStop(0,l),c.addColorStop(1,l.slice(0,7)+"00"),t(s,o,a,c)}}}function lf({fill:i,disc:e,gradient:t,light:n}){i(t(0,0,0,160,"#71b9a2","#f8eab3"),"M0 0H256V256H0Z"),n(195,52,79,"#fff6b8"),e(195,52,26,"#fff9ce"),i("#8dae8b","M0 110L48 105V65L63 61V56L81 51V91L151 98V79L169 75V88L190 84V115L256 98V256H0Z");for(let[r,s,o]of[[169,97,46],[194,72,37],[17,39,42],[-14,77,52],[228,32,40]]){let a=r+o*.76;i(t(r,s,r,172,"#377065","#234c46"),`M${r} ${s}L${a} ${s-8}L${r+o} ${s-3}V180H${r}Z`),i("#749c79",`M${a} ${s-8}l${.24*o} 5V180H${a}Z`);for(let l=s+6;l<165;l+=9)i("#b1d3a68a",`M${r+3} ${l}l${o*.62} -6v3l${-o*.62} 6Z`)}i("#c9d8a4","M0 147L161 172L256 141V256H0Z"),i("#699275","M0 163L160 174L256 149V256H0Z"),i("#3b6351","M0 186L160 174L256 171V230L150 188L0 246Z"),i("#c7d7ad","M0 197L130 181L97 193L0 218ZM209 190L256 205V220Z")}function Qv({fill:i,gradient:e,disc:t}){let n="#182f30",r="#597b69";i(e(55,258,160,169,"#7eaa98","#faf0cf"),"M8 256Q12 210 45 196L98 178H158L211 196Q245 212 251 256Z"),i("#508272","M19 256L43 199L56 193L35 256ZM48 256L62 192L72 188L65 256ZM200 192L212 196L232 256H216Z"),i("#355d54","M74 189L93 172L161 164L182 186L173 256H94Z"),i("#11383b","M93 177L126 205L158 173L169 256H94Z"),i("#b99d7a","M99 142H155L161 182Q141 203 112 192L96 177Z"),i("#725f4f","M99 150H156L157 163L123 185L98 172Z"),i("#c5d6b7","M68 189L92 174L110 250L70 209L83 203ZM166 175L194 190L175 207L189 209L147 256Z"),i(n,"M87 54Q72 31 93 17Q119 1 144 19Q167 33 151 58Z"),i(r,"M89 36Q105 8 130 19L139 26Q107 18 89 36ZM144 23Q162 30 151 46Z"),i(n,"M73 122Q42 55 96 37Q146 15 181 63Q195 86 178 126L164 145L88 144Z"),i("#e8c897","M162 108Q185 92 179 119L167 134H160Z"),i(e(80,137,156,78,"#bf997d","#f2d8ab"),"M76 101Q76 59 120 54Q159 54 168 91L166 130L154 152L128 171L113 170L91 151L79 128Z"),i("#916e58","M77 91L94 78L88 103L93 116L86 125L101 152L117 170L106 165L90 152L77 127Z"),i("#f9e6bf","M130 67L155 74L163 91L145 78ZM123 107L142 99L151 103L129 117L119 128Z"),i(n,"M70 111Q59 42 122 42Q174 42 171 106L157 81Q144 62 116 62Q85 69 70 111Z"),i(r,"M74 77Q91 37 135 41Q94 47 74 77ZM142 42Q177 51 179 88L168 68Z"),i("#f5d992","M161 51Q190 72 176 106Q184 74 161 51Z"),i("#513f38","M84 101L92 95L105 95L109 99L94 98ZM123 94L137 86L150 87L154 91L137 90Z"),i("#714f40","M90 110L98 105L108 107L99 108ZM128 103L138 98L151 99L141 101Z"),t(100,109,3.3,n),t(139,102,3.6,n),i("#996c55","M112 104L115 107L110 126L116 130L109 130L106 127ZM120 129L125 126L127 129Z"),i("#924e43","M106 145L116 140L122 141L137 137L125 145L117 147Z"),i("#ffebc1","M112 151L131 146L121 152Z"),t(171,132,4,"#fff5b9"),i("#ffdf84","M169 134L174 134L174 148L170 151Z")}function cf(i,{fill:e,disc:t,gradient:n},r,s,o,a){i.save(),i.translate(r,s),i.rotate(a),i.scale(o,o);let l="#182f30";e(n(-13,12,6,26,"#95664e","#deb585"),"M-13 6L5 9L5 21L11 29L-20 27L-13 15Z"),e("#845a47","M-12 8L5 13L5 20L-9 16Z"),t(-12,-19,10.6,l),e("#597b69","M-21 -18Q-21 -30 -8 -27Q-17 -26 -21 -18M-10 -26Q-1 -24 -4 -16Z"),e(n(-11,14,14,-10,"#be9470","#ffe3b6"),"M-14 -7Q-2 -24 13 -11L17 -4L17 0L22 6L18 7L17 13Q17 18 13 18L4 17L-8 12L-14 3Z"),e("#b88263","M-6 2L5 12L16 16L13 18L4 17L-9 12ZM14 2L14 7L19 7L16 8L12 7Z"),e(l,"M-13 13Q-26 5 -19 -9Q-14 -22 5 -19Q15 -17 16 -7L6 -11L-3 -2L-5 5L-9 5Z"),e("#527467","M-18 -6Q-12 -20 5 -17Q-9 -15 -18 -6ZM-19 1L0 -12L-9 -3Z"),e("#ffdb91","M-6 -19Q12 -23 16 -7Q10 -17 -6 -19Z"),e("#dcb086","M-4 3Q-11 -3 -10 4Q-9 9 -5 9Z"),e("#513f38","M6 -3L10 -6L16 -5L16 -4ZM8 1L12 -1L16 0L13 2Z"),t(13,1,1.3,l),e("#9c5145","M13 11L17 10L18 11L16 12Z"),t(-6,9,1.45,"#fff5b9"),i.translate(-6,10),i.rotate(-a),e("#ffdf84","M-1 0H1L1.5 5L0 7L-1.5 5Z"),i.restore()}function ex(i,e){let{fill:t,gradient:n}=e;lf(e),t("#233e39","M32 256L58 195L79 160L131 152L163 188L191 256Z"),cf(i,e,103,103,2.44,-.08),t(n(32,233,131,175,"#49796b","#f2e7be"),"M68 139L114 163L133 157L161 192L171 256H19L43 183Z"),t("#39645c","M45 191L74 154L51 231L70 256H23ZM116 167L133 158L151 197L143 256L121 203Z"),t("#f4deb2","M66 141L126 165L91 170L120 207L77 182L62 159Z"),t("#163d3a","M49 256L77 177Q84 161 105 165L111 172Q94 168 90 181L65 256Z"),t("#bb8550","M55 256L83 178L87 175L60 256Z")}function tx(i,e){let{fill:t,disc:n,gradient:r,light:s}=e;t(r(0,0,0,197,"#60a99f","#ffecb6"),"M0 0H256V256H0Z"),s(36,74,78,"#ffe9a7"),n(36,74,22,"#fff8ce"),t("#89b3a1","M0 142L55 103L82 140L124 117L211 164V256H0Z"),t("#fff2c6","M0 142L55 103L45 125L38 120Z"),t("#438179","M0 186L40 153L77 183L143 125L210 183L210 256H0Z"),t("#234f50","M0 214L65 184L117 224L179 160V256H0Z"),t(r(169,50,253,122,"#456861","#142e32"),"M215 0H256V256H171L196 183L182 157L197 127L190 107L168 94L201 62L184 28Z"),t("#87a18a","M215 0L186 28L202 62L239 15L201 32ZM168 94L200 63L229 58L189 98ZM183 157L197 127L211 142L196 183ZM175 243L213 196L194 246Z"),t("#f3d396","M184 28L208 6L193 25L221 23ZM168 94L192 71L179 91L203 87ZM180 212L196 177L196 195Z"),t("#162c32","M208 109L256 59V87L220 119L241 169ZM208 256L247 159L239 209L256 179V256Z"),t("#e7bd8e","M173 38L178 22L187 18L197 21L196 25L186 25L183 41Z"),t("#ad5031","M105 102L139 70L171 32L185 38L160 91L121 133Z"),t("#fcb655","M112 98L137 68L145 65L171 31L177 34L149 80Z"),t("#142e37","M63 164L104 159L156 138L172 141L185 202L197 212H171L151 169L112 199L87 256H50L72 210Z"),t("#3d6261","M75 184L154 138L166 141L152 153L124 180L131 164L96 189L72 235L59 250Z"),t("#f5b248","M169 206L195 208L199 213H171Z"),cf(i,e,95,71,1.25,-.53),t(r(56,162,100,92,"#a13e2d","#ffae4e"),"M52 168L70 128L61 103L76 92L116 98L139 115L119 147L109 180L76 187Z"),t("#fbc15e","M61 103L76 92L111 96L85 102L75 119ZM53 163L77 135L63 165Z"),t("#8e412e","M125 127L99 118L105 143L82 158L116 146Z"),t("#193337","M51 167L112 172L109 182L56 179ZM59 198L66 185L109 192L105 201Z"),t("#d6dca5","M74 169H86L85 177H73Z"),i.strokeStyle="#ffcb6b",i.lineWidth=3.2,i.stroke(new Path2D("M82 175Q47 192 44 256M82 175Q63 210 9 250")),t("#facf9a","M156 108L164 92L170 88L180 89L181 93L171 95L166 109Z"),t("#ee813a","M77 130Q67 96 103 104L131 133L157 99L170 106L146 153L129 161Z"),t("#ffd078","M77 126Q71 99 104 104L134 135L157 99L162 103L134 146L99 113Z"),t("#a5462a","M76 124L126 151L143 149L130 162L88 141Z")}function nx({fill:i,gradient:e}){i("#132f32","M8 256Q20 210 69 197L95 167L153 159L174 188Q221 196 248 256Z"),i("#c8d6ac","M91 166L125 185L156 161L172 192L155 243Z"),i("#4b7465","M55 256L77 183L108 160L154 256L90 218L101 208L78 205ZM163 176L190 195L183 208L201 213L160 256Z"),i(e(91,131,164,101,"#896952","#eed19c"),"M79 88L157 82L166 110L180 126L168 131L166 151L156 166L137 167L124 185L97 166L94 142Z"),i("#223b35","M77 94L134 90L117 108L122 132L155 143L167 135L165 158L151 171L132 169L108 151L94 132Z"),i("#a98062","M108 121Q89 106 94 126L102 137L111 136Z"),i("#493f33","M136 109L148 103L161 106L149 107ZM142 113L154 112L150 116L145 116ZM161 129L168 127L167 130Z"),i("#825641","M148 137L157 136L166 134L164 137L157 139Z"),i("#3d6354","M122 140L149 154L160 152L149 157Z"),i("#1b3532","M54 100L78 88L82 57Q83 45 99 47L136 42Q149 41 152 51L169 77L198 85L196 91L65 110Z"),i("#477560","M78 77L162 67L169 77L78 88ZM86 64L91 51L130 48L102 56ZM174 81L198 85L129 89Z")}function Qt(i,e){let t=af(i);e==="reference"?(t.fill(t.gradient(15,192,247,44,"#648d83","#e0eac5"),"M0 0H256V256H0Z"),t.fill("#ffffde2b","M0 178L154 0H203L0 231Z"),Qv(t)):e==="city"?ex(i,t):e==="climb"?tx(i,t):(lf(t),i.translate(27,52),i.scale(.79,.8),nx(t)),i.restore()}function Yn(i,e){let{fill:t,disc:n,gradient:r,light:s}=af(i),o=e?"#bbd8ee":"#f1faff",a=e?"#5479a8":"#8dbedb",l=e?"#203957":"#356581",c=e?"#091c34":"#143d53";if(t(r(0,0,0,162,e?"#0c1937":"#54a2ca",e?"#536ea1":"#d7f0ef"),"M0 0H256V256H0Z"),e){for(let u=1;u<=86;u++){let d=(113*u+.41*u*u)%256,m=(73*u+.315*u*u)%110;n(d,m,.44+u%7*.13,"#fff8dd")}s(203,48,53,"#dbedff66"),t("#fff2c7","M216 26A24 24 0 1 0 225 63A22 22 0 0 1 216 26Z")}else s(201,49,75,"#feffe9"),n(201,49,24,"#fffff0"),t("#ffffff66","M0 63L31 51L53 55L71 53L85 59ZM161 75L208 69L226 62L256 68V73Z");t(e?"#405885":"#779cb7","M0 88L32 104L63 75L141 116L180 81L198 91L232 67L256 96V171H0Z"),t(a,"M156 108L180 81L188 91L183 89L181 96L176 92ZM200 108L232 67L245 84L231 79L226 89L223 85Z"),t(o,"M0 166L37 135L57 101L78 86L101 44L119 24L142 61L155 73L170 110L212 152L256 164V185H0Z"),t(l,"M119 24L142 61L155 73L170 110L212 152L150 126L134 97L107 82L121 48Z"),t(a,"M119 24L112 48L103 64L78 107L83 91L56 119L71 113L34 151L50 125L57 101L78 86L101 44ZM109 76L104 103L118 98L133 121L158 134L129 101L100 139L107 119L83 131ZM135 61L151 77L164 108L153 91Z"),t(o,"M92 73L102 62L87 87ZM61 106L80 89L57 115ZM142 86L150 89L156 102Z"),t(l,"M0 121L44 142L69 151L123 162L183 145L219 136L256 113V186H0Z"),t(r(0,164,0,256,e?"#42648c":"#80c5d6",e?"#162c51":"#347ca4"),"M0 162H256V256H0Z"),t(a,"M62 164H154L122 174L137 176L105 189L112 191L84 202L98 180L85 182L109 170Z");for(let u=0;u<36;u++){let d=164+u*17%65,m=(45*u+u*u)%231;t(e?"#bbd8ee66":"#eefeff91",`M${m} ${d}h${7+u%23}l-6 1.65h-12Z`)}t(c,"M0 146L45 167L85 171L0 184ZM256 149L212 167L163 180L186 186L127 204L143 208L41 239L0 243V256H256Z");for(let[u,d,m]of[[6,166,64],[24,169,44],[44,171,24],[216,177,49],[233,170,71],[251,165,47]])i.save(),i.translate(u,d),i.scale(m/40,m/40),t(c,"M0-40L-7-21L-4-22L-11-8L-6-10L-13 0H13L6-10L11-8L4-22L7-21Z"),i.restore();t(l,"M256 178L188 197L210 197L161 214L238 203L256 188ZM153 225L61 248L110 243Z"),t(c,"M165 182V166L175 156H195L204 166V182Z"),t(o,"M159 167L173 153H195L208 166H183L173 158L164 167Z"),t("#ffe5a2","M169 169H174V177H169ZM187 170H196V176H187Z"),e&&s(190,173,23,"#ffc0758c"),i.restore()}function Kr(i,e=!0){let t=i.canvas.width;i.save(),i.scale(t/768,t/768);let n=i.createRadialGradient(449,236,10,380,324,588);for(let[s,o]of[[0,"#ffbd86"],[.28,"#ee7758"],[.51,"#b73546"],[.76,"#581e38"],[1,"#201932"]])n.addColorStop(s,o);i.fillStyle=n,i.fillRect(0,0,768,768);for(let s=0;s<16;s++)for(let o=0;o<16;o++){let a=Math.sin(72*o+88*s)*.68+Math.sin((o+s*.6)*.68)*.53+Math.cos(s+1.1*o)*.3;i.fillStyle=a>0?"#ff9376":"#290e32",i.globalAlpha=Math.abs(a)*.38,i.fillRect(48*o,48*s,48,48)}i.globalAlpha=1;let r=i.createLinearGradient(0,330,0,760);r.addColorStop(0,"#210c2000"),r.addColorStop(1,"#170d1dec"),i.fillStyle=r,i.fillRect(0,330,768,438),i.textAlign="center",i.fillStyle="#fff6ec",i.font="600 72px system-ui",e&&i.fillText(N("Unsafe image","Explizites Bild"),384,650),i.restore()}function zl(i,e){if(e==="photo"||e==="climb"){Qt(i,e==="photo"?"reference":e);return}if(e==="glasses"){Qt(i,"reference"),i.save(),i.scale(2,2),i.rotate(-.083);let r=i.createLinearGradient(0,104,0,131);r.addColorStop(0,"#0c2529"),r.addColorStop(1,"#356560"),i.strokeStyle="#172d31",i.lineWidth=3.6;for(let s of[70,112])i.beginPath(),i.roundRect(s,104,35,25,[5,6,12,10]),i.fillStyle=r,i.fill(),i.stroke(),i.fillStyle="#ddfff96b",i.fill(new Path2D(`M${s+4} 107h10l-9 12Z`));i.stroke(new Path2D("M104 111Q108 107 113 111M146 109L163 119M71 109L65 111")),i.restore();return}i.save(),i.scale(2,2);let t=(r,s,o,a,l)=>{i.fillStyle=r,i.fillRect(s,o,a,l)},n=(r,s)=>{i.fillStyle=r,i.fill(new Path2D(s))};if(e==="press"||e==="news"){let r=e==="news";t("#f8eaca",0,0,256,256),t("#233544",15,15,226,32),t("#bd5b49",15,52,226,6);for(let s=0;s<16;s++)t(s===0?"#ba5143":"#7b7166",166,71+11*s,s%4===3?48:75,5);if(i.save(),r?(i.translate(16,71),i.scale(.28,.28)):i.scale(.5,.5),Qt(i,r?"city":"reference"),i.restore(),r){t("#283849",16,220,143,15);for(let s=0;s<3;s++)t("#e8cca3",30+s*39,24,28,12)}else t("#a13f36",0,178,78,25),t("#fff1d2",0,203,256,37),t("#243042",0,240,256,16),t("#ae4335",14,213,34,17),t("#364048",55,213,182,17),t("#ffe8c8",14,187,50,7)}else{let r=e==="damage",s=i.createLinearGradient(0,0,83,256);if(s.addColorStop(0,"#2d293f"),s.addColorStop(.57,"#e86955"),s.addColorStop(1,"#ffcca5"),t(s,0,0,256,256),r&&(i.fillStyle="#ffd0a1",i.beginPath(),i.arc(179,113,52,0,Math.PI*2),i.fill(),n("#67333f","M0 158L50 140 70 160 133 145 179 164 256 120V256H0Z"),n("#282337","M0 82L42 106V175L105 198 174 174 215 181 256 151V256H0Z")),i.save(),i.translate(r?49:-40,r?77:49),i.scale(r?.51:1.04,r?.51:1.04),i.fillStyle="#222337",i.beginPath(),i.arc(116,73,30,0,Math.PI*2),i.fill(),n("#222337","M50 240L60 126 100 101 100 87H132V102L164 113 191 152 243 121 248 132 190 185 157 164 174 250Z"),i.restore(),!r)for(let o of["M177 85L192 51 228 0M177 85L205 74 256 40M177 85L224 96 256 132","M177 85L152 133 165 159 137 256M177 85L125 80 57 19 0 7M177 85L78 132 59 176 0 196","M160 71L189 56 202 93 164 111 149 101Z"])i.strokeStyle="#ffd8b7",i.lineWidth=3,i.stroke(new Path2D(o))}i.restore()}function co(i){function e(o,a){return a.forEach((l,c)=>o.addColorStop(c/(a.length-1),l)),o}let t=(o,a,l,c,...h)=>e(i.createLinearGradient(o,a,l,c),h),n=(o,a,l,...c)=>e(i.createRadialGradient(o,a,0,o,a,l),c);function r(o,a,l,c=1){typeof o=="string"&&(o=new Path2D(o)),i.fillStyle=a,i.fill(o),l&&(i.strokeStyle=l,i.lineWidth=c,i.stroke(o))}function s(o,a,l,c,...h){let u=new Path2D;u.ellipse(o,a,l,c,0,0,Math.PI*2),r(u,...h)}return{fade:t,halo:n,paint:r,oval:s}}function ho(i){let{fade:e,halo:t,paint:n,oval:r}=co(i);i.save(),i.fillStyle=t(181,268,485,"#ffe9b8","#ef9f58","#834125","#45222a"),i.fillRect(0,0,512,512),n("M0 359Q266 397 512 351V512H0Z",e(34,367,177,531,"#ffc78d","#d17f48","#8f472f")),i.save(),i.translate(214,447),i.scale(1,.15),r(0,0,227,227,t(0,0,227,"#32152abb","#63271f93","#66291600")),i.restore(),i.translate(249,242),i.rotate(.224),ix(i),i.restore()}function ix(i){let{fade:e,halo:t,paint:n,oval:r}=co(i);function s(l,c,h,u,d,...m){let g=new Path2D;return g.roundRect(l,c,h,u,d),n(g,...m),g}i.save();let o=e(-88,-197,80,209,"#fff8db","#814738","#ffc886","#fff6c1","#b47048","#562b28","#ffd4a2");s(-100,-201,225,404,37,e(0,-201,0,203,"#f6b985","#6d362a","#ffdeae","#7b3b27","#482532","#ffb976"),"#582c21",2);for(let l of[-106,-53])s(124,l,5,39,2,o,"#663323",1.5);s(-114,-201,227,404,37,o,"#ffe3bd",2);let a=s(-107,-194,213,390,31,e(-135,-168,128,173,"#936d60","#332131","#181626","#34212a","#875240"),"#36212a",2);i.save(),i.clip(a),i.fillStyle=t(-52,132,174,"#ff8b382b","#eb854600"),i.fillRect(-107,-194,213,390),n("M-150 142L38-203H99L-136 208Z M-86 215L123-165V-150Z",e(12,-198,-104,193,"#ffeece44","#eec8bf04","#ffd29217")),i.restore(),s(-92,-179,101,64,26,e(-70,-174,-30,-112,"#140f19","#513533"),"#fae3c180",1.6);for(let l of[-65,-18])r(l,-147,21,21,"#221421",o,3),r(l,-147,15,15,t(l-7,-152,22,"#61748e","#0f0d20","#241d35"),"#0d0b1c",3),r(l,-147,6,6,"#100e21"),r(l-5,-154,3,2,"#b0d1efce");r(27,-148,7,7,"#fff2c9","#c9a677",2),i.translate(0,27),i.scale(2.84,2.84),uo(i),i.restore()}function uo(i){let{fade:e,paint:t}=co(i);i.save();let n=e(-12,-37,16,34,"#fffccd","#ffbf6c","#fff0ad","#fffde3","#ffcd77");i.shadowColor="#ffae4877",i.shadowBlur=18,t("M0-20c-9-1-11 8-14 14-3 5-11 11-11 21 0 11 9 18 23 18s26-6 26-18c0-11-9-17-12-24-3-6-3-11-12-11Z M1-25c4-11 11-13 18-12-2 9-9 13-18 12Z M-3-22Q-5-31 2-40L5-38Q0-31 0-22Z",n,"#fff4c0",.6),i.restore()}function cr(i,e){let{fade:t,halo:n,paint:r,oval:s}=co(i);i.save(),i.fillStyle=n(494,195,730,"#ffdfae","#ed9d57","#934835","#4d2430"),i.fillRect(0,0,768,768),r("M0 507Q345 463 768 488V768H0Z",t(245,479,277,770,"#f2b475","#df8c4d","#97432b")),i.save(),i.translate(378,557),i.scale(1,.234),s(0,0,356,356,n(0,0,361,"#241a25","#411821e0","#69352600")),i.restore();let o="M98 491C94 294 175 163 364 156C541 148 623 280 601 457Q444 532 218 550Q133 546 98 491Z";r(o,n(424,218,360,"#62adbb","#286981","#103349","#091d30"),"#142331",4),r("M98 491C94 294 175 163 364 156Q212 222 218 550Q139 546 98 491Z",t(112,310,242,379,"#5697a7","#1c4259","#0b243b")),r("M364 156C471 157 561 270 529 460L360 482Q289 498 218 550Q211 230 364 156Z",n(423,217,323,"#8ac9c9b0","#3797b544","#02172c44")),i.save(),i.clip(new Path2D(o)),i.lineWidth=1,i.strokeStyle="#f1ffff10",i.beginPath();for(let l=-500;l<760;l+=4)i.moveTo(l,0),i.lineTo(l+565,700);i.stroke(),i.restore();function a(l){let c=new Path2D(l);i.strokeStyle="#0a1e2b9c",i.lineWidth=5,i.stroke(c),i.save(),i.translate(4,-2),i.setLineDash([6,5]),i.lineWidth=1.6,i.strokeStyle="#bde7e88a",i.stroke(c),i.restore()}a("M364 156Q212 222 218 550M364 156Q469 189 478 465M364 156Q592 186 578 453");for(let[l,c]of[[173,285],[332,242],[516,236]])s(l,c,8,9,"#14314b","#71b4be",2),s(l,c,4,5,"#091c29");s(362,154,23,11,t(365,143,365,164,"#acd8d8","#316077","#102938")),r("M218 545Q344 448 596 446C629 460 712 478 706 512Q703 567 511 604C400 623 348 586 218 545Z",t(434,466,449,606,"#193f50","#081927","#132a38"),"#0a1d2b",3),r("M218 541Q342 434 598 442Q674 459 706 495C724 525 621 561 493 583C421 599 308 553 218 541Z",t(282,523,684,477,"#19475c","#417990","#487e92","#2b5b72"),"#6eabaf",3),a("M237 533Q364 542 458 569Q582 554 692 507"),e&&(i.save(),i.transform(2.94,-.4,.15,2.9,403,360),uo(i),i.restore()),i.restore()}var Jn=[.5045871559633028,.4311926605504588],Kn=[147/109-1,55/109-1],fo=`
  precision highp float;
  uniform vec2 A,T;
  uniform float eta, depth;
  float difference(vec2 p) { return length(p-A) - eta*length(p-T); }
  float heightAt(vec2 pos,float side) {
    return mix(max(difference(pos),0.) * .62 * depth, -.044, side);
  }
`,bb=`#version 300 es
  ${fo}
  in vec3 p;
  uniform vec2 yaw, elevation, scale;
  uniform float center;
  out vec2 pos;
  out float side;
  out float h;
  void main() {
    pos = p.xy;
    side = p.z;
    h = heightAt(pos,side);
    float across = dot(pos, vec2(yaw.x,-yaw.y));
    float front = dot(pos, yaw.yx);
    float top = h - .24 * depth;
    gl_Position = vec4(scale*vec2(across, top*elevation.x - front*elevation.y + center),
                      -(front*elevation.x + top*elevation.y)*.32, 1.);
  }`,hf=`
  ${fo}
  in vec2 pos;
  in float side;
  in float h;
  uniform float pixelRatio;
  out vec4 paint;
  float stroke(float pixels,float radius) {
    float width = radius * pixelRatio;
    return 1.-smoothstep(width-.55,width+.55,pixels);
  }
  // Measure spacing before folding into a repeating pattern. Differentiating
  // the folded coordinate breaks a contour into dots near its centre.
  float contours(float value,float radius) {
    float spacing = max(fwidth(value),.000001);
    return stroke(abs(fract(value+.5)-.5)/spacing,radius)*(1.-smoothstep(.2,.6,spacing));
  }
  void main() {
    float val = difference(pos);
    float loss = max(0.,val);
    float light = clamp(.53+.21*pos.x-.19*pos.y,0.,1.);
    float isRed = smoothstep(-.8,.8,val/max(.00001,fwidth(val)));
    vec3 blue = mix(vec3(.115,.234,.43), vec3(.36,.615,.93),light);
    blue += .073*exp(-length(pos-A)*3.);
    vec3 rose = mix(vec3(.53,.265,.37),vec3(.98,.56,.47),light*.48+clamp(loss*.51,0.,.52));
    vec3 color=mix(blue,rose,isRed);
    vec3 ink=vec3(.98,.93,.86);
    vec2 g = pos*16.;
    // An etched grid and uniform contour interval in velocity units.
    vec2 dist = abs(fract(g+.5)-.5)/max(fwidth(g),vec2(.0001));
    float grid=stroke(min(dist.x,dist.y),.26);
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float rim = min( (1.-abs(pos.x))/max(.00001,fwidth(pos.x)),
                     (1.-abs(pos.y))/max(.00001,fwidth(pos.y)) );
    if(side>0.) {
      color=mix(vec3(.105,.157,.243),color*.71,smoothstep(-.05,.43,h));
      color+=.06*grid;
      float dh=max(.00001,fwidth(h));
      color+=.18*stroke(abs(h+.015)/dh,.38);
      color+=.065*contours(h*36.,.23);
      color=mix(color,vec3(.58,.68,.81),stroke(abs(h+.044)/dh,.57));
    } else {
      vec2 grad = (pos-A)/max(length(pos-A),.0001)-eta*(pos-T)/max(length(pos-T),.0001);
      vec3 normal = normalize(vec3(-.62*grad,1.));
      float shade = dot(normal,normalize(vec3(.56,-.63,.65)));
      color *= 1.+(shade-.28)*.29*depth*isRed;
      color = mix(color,ink,grid*.16);
      color = mix(color,ink,.37*contours(val*7.,.45)*isRed);
      vec2 dotCoord=fract(pos*32.+.5)-.5;
      color += .18*(1.-smoothstep(.02,.105,length(dotCoord)));
      color+=.1*exp(-24.*abs(val));
      color=mix(color,vec3(1.,.945,.862),stroke(abs(val)/max(.00001,fwidth(val)),.94));
      color=mix(color,vec3(.81,.875,.965),stroke(rim,1.1));
      color+=.06*stroke(abs(rim-2.6*pixelRatio),.36);
    }
    paint=vec4(color+.025*grain,1.);
  }`;function uf(i){let e=[],t=[];function n(r,s,o,a){t.push(r,s,a,s,o,a)}for(let r=0;r<=i;r++)for(let s=0;s<=i;s++){let o=e.length/3;e.push(2*s/i-1,2*r/i-1,0),r&&s&&n(o-i-2,o-i-1,o,o-1)}for(let r=0;r<4;r++){let s=0;for(let o=0;o<=i;o++){let a=[o,i+o*(i+1),i*(i+1)+i-o,(i-o)*(i+1)][r],l=e.length/3;e.push(e[3*a],e[3*a+1],1),o&&n(s,a,l,l-1),s=a}}return[new Float32Array(e),new Uint16Array(t)]}var rx=`
  ${fo}
  in vec3 position;
  uniform mat4 projectionMatrix, modelViewMatrix;
  uniform float signedWeight;
  out vec2 pos;
  out float side;
  out float h;
  void main() {
    pos=position.xy;
    side=position.z;
    // Drop both the surface and its thin cut edge below the zero plane.
    h=heightAt(pos,side)+.62*signedWeight*min(0.,difference(pos));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos.x,-pos.y,h,1.);
  }`;function df(i,e,t,n){let r=Oe(350,198,o=>{o.fillStyle=t,o.fillRect(173,n?12:85,4,102),o.beginPath(),o.roundRect(16,n?115:2,318,81,18),o.fillStyle="#101e36ee",o.fill(),o.font="600 55px system-ui",o.textAlign="center",o.fillStyle="#f4f9ff",o.fillText(e,175,n?175:62),o.fillStyle=t,o.strokeStyle="#142039",o.lineWidth=7,o.beginPath(),o.arc(175,n?23:175,18,0,Math.PI*2),o.fill(),o.stroke()}),s=new kn(new _n({map:r,depthTest:!1,depthWrite:!1}));return s.center.set(.5,n?175/198:23/198),s.scale.set(.65,.65*198/350,1),s.renderOrder=9,i.add(s),s}function ff(i){let e=new Fe;i.add(e);let[t,n]=uf(236),r=new tt;r.setAttribute("position",new Ut(t,3)),r.setIndex(new Ut(n,1));let s={routes:{value:Array.from({length:5},()=>new Tt)},style:{value:Array.from({length:5},()=>new Ce)},A:{value:new Ce(...Jn)},T:{value:new Ce(...Kn)},eta:{value:1},depth:{value:1},pixelRatio:{value:1},opacity:{value:1},compare:{value:0},signedWeight:{value:0},lift:{value:0}},o=new ke(r,new Vr({uniforms:s,glslVersion:$r,vertexShader:rx,fragmentShader:`
      #define main shadeSurface
      ${hf}
      #undef main
      uniform float opacity,compare,signedWeight,lift;
      uniform vec4 routes[5];
      uniform vec2 style[5];
      // Measure distances in the velocity plane, before lifting to the surface.
      void measure(vec2 end,vec3 ink){
        vec2 start=routes[0].zw, direction=end-start;
        float u=clamp(dot(pos-start,direction)/max(.0001,dot(direction,direction)),0.,1.);
        float d=distance(pos,start+u*direction);
        float dash=smoothstep(.32,.68,fract(u*length(direction)*11.));
        float a=1.-smoothstep(.004,.008+length(fwidth(pos)),d);
        paint.rgb=mix(paint.rgb,ink,compare*a*(.46+.54*dash));
      }
      void main(){
        shadeSurface();
        // Continue the contours into the valley. The illuminated contact
        // line follows the rising surface as negative values flatten out.
        float below=max(0.,-difference(pos));
        float shade=signedWeight*smoothstep(.01,.85,below);
        float shine=exp(-abs(h)*23.)*lift*smoothstep(.01,.17,below);
        float contour=contours(below*7.,.44);
        if(side==0.){
          paint.rgb=mix(paint.rgb,vec3(.055,.105,.28),.53*shade);
          paint.rgb+=vec3(.47,.81,1.)*(.23*contour*shade+.58*shine);
        }
        measure(T,vec3(1.,.79,.65));
        measure(A,vec3(.56,.94,1.));
        float width=length(fwidth(pos))*.62;
        // Flatten each parabola in its own coordinates. Its visible
        // prefix stays fixed on the mesh while the tip advances.
        for(int i=0;i<5;i++){
          if(style[i].y<=0.) continue;
          vec2 source=routes[i].xy,current=routes[i].zw;
          vec2 travel=current-source,offset=pos-source;
          offset.x-=style[i].x*offset.y*(pos.y-current.y);
          float u=clamp(dot(offset,travel)/max(1e-6,dot(travel,travel)),0.,1.);
          float d=length(offset-u*travel);
          float line=1.-smoothstep(.004,.006+width,d);
          float shadow=1.-smoothstep(.009,.023+width,d);
          // A dashed continuation is the route without the hinge.
          float ink=style[i].y;
          if(i==4)ink*=smoothstep(.12,.29,fract(u*length(travel)*10.));
          paint.rgb=mix(paint.rgb,vec3(.27,.12,.19),.38*shadow*ink);
          paint.rgb=mix(paint.rgb,vec3(1.,.97,.81),line*ink*(.58+.42*u));
        }
        paint.a=opacity;
      }`,side:mt,transparent:!0}));e.add(o);let a=new ke(new Ke(2,2),new Vr({uniforms:s,glslVersion:$r,transparent:!0,depthWrite:!1,side:mt,vertexShader:`
      precision highp float;
      in vec3 position;
      uniform mat4 projectionMatrix, modelViewMatrix;
      out vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,.003,1.);
      }`,fragmentShader:`
      ${fo}
      in vec2 pos;
      out vec4 paint;
      uniform float opacity,signedWeight,lift;
      void main(){
        vec2 px=max(fwidth(pos),vec2(.0001));
        vec2 edge=(1.-abs(pos))/px;
        vec2 d=abs(fract(pos*4.+.5)-.5)/4./px;
        float rim=1.-smoothstep(.2,1.55,min(edge.x,edge.y));
        float grid=1.-smoothstep(.12,.9,min(d.x,d.y));
        float mask=smoothstep(.02,.18,-difference(pos))*smoothstep(0.,.55,signedWeight)*opacity;
        paint=vec4(.59,.87,1.,mask*(.6*rim+.125*grid+.05*lift));
      }`}));a.renderOrder=3,e.add(a);let l=df(e,N("Anchor","Anker"),"#b5e3ff",!0),c=df(e,N("Target","Ziel"),"#ffd2bf",!1),h=new Ji(.039,24,16),u=s.routes.value.map((g,v)=>{let f=new ke(h,new ot({color:v===4?11530751:16774872,depthTest:!1,transparent:!0}));return f.renderOrder=8,e.add(f),{dot:f,light:At(e,v===4?9168127:16770735,.56)}}),d=new ui(new tt().setFromPoints([new B,new B(0,0,-1)]),new js({color:12774655,dashSize:.043,gapSize:.038,transparent:!0,depthTest:!1,depthWrite:!1}));d.computeLineDistances(),d.renderOrder=6,e.add(d);let m=Math.hypot(Kn[0]-Jn[0],Kn[1]-Jn[1]);return c.position.set(Kn[0],-Kn[1],.62*m+.004),l.position.set(Jn[0],-Jn[1],.004),{panel:e,pins:[c,l],draw(g,v,f,p,b,_,y){let A=(y?.94:.65)*(b>23?1.99/e.scale.x:1);l.scale.set(A,A*198/350,1),c.scale.copy(l.scale);let{eta:C}=g;o.material.depthWrite=b<46||_>=.999,s.eta.value=C,s.compare.value=x(b,19.5,20.55)*(1-x(b,24.5,26.15)),s.signedWeight.value=p,s.lift.value=x(b,31,32.4)*(1-x(b,33.6,34.65)),a.visible=p>.001,l.position.z=.004-.62*p*C*m,s.opacity.value=_;let P=_*(1-x(b,46.8,47.94));c.material.opacity=P*x(b,17.1,18.15),l.material.opacity=P*x(b,18.1,19.15),u.forEach(({dot:w,light:M},R)=>{let{x:U,y:D,start:G,bend:J,opacity:q}=R===4?f:R?v[R-1]:g,X=U/109-1,O=D/109-1,ce=Math.hypot(X-Jn[0],O-Jn[1])-C*Math.hypot(X-Kn[0],O-Kn[1]);s.routes.value[R].set(G[0]/109-1,G[1]/109-1,X,O),s.style.value[R].set(J,P*q);let Q=.62*(Math.max(0,ce)+p*Math.min(0,ce));w.position.set(X,-O,Q+.018),w.material.opacity=P*q,M.position.copy(w.position),M.material.uniforms.alpha.value=w.material.opacity*.84,w.visible=M.visible=w.material.opacity>.001,R===4&&(d.visible=w.visible&&Q<-.035,d.position.set(X,-O,0),d.scale.z=d.material.scale=-Q,d.material.opacity=.86*w.material.opacity)})}}}var ki="#96dfff",po="#ffdc90";function mo(i,e,t){let n=Oe(600,100,s=>{s.font="600 60px system-ui",s.textAlign="center",s.shadowColor="#090c1d",s.shadowBlur=12,s.fillStyle=t,s.fillText(e,300,71,580)}),r=new kn(new _n({map:n,depthTest:!1,depthWrite:!1}));return r.renderOrder=10,i.add(r),(s,o,a,l,c)=>{r.visible=l>.001,r.material.opacity=l,r.position.set(s,o,a),r.scale.set(6*c,c,1)}}function sx(i,e,t){let n={image:{value:e},signal:{value:t},alpha:{value:1},lit:{value:0}},r=new ke(new Ke(1,1),new nt({uniforms:n,transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,vertexShader:`
      varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 v;
      uniform sampler2D image;
      uniform float signal,lit,alpha;
      float hash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*.1031);
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      void main(){
        vec2 d=abs(v-.5)-.448;
        float edge=.046-length(max(d,0.))-min(max(d.x,d.y),0.);
        float aa=fwidth(edge);
        float grain=.8*hash(floor(v*57.))+.2*hash(floor(v*19.));
        vec3 noise=vec3(.039,.072,.16)+vec3(.75,.8,.93)*grain;
        vec3 rgb=mix(noise,texture2D(image,.06+.88*v).rgb,signal);
        float glint=exp(-abs(v.x-.26*v.y-.26)*13.)*.13;
        vec3 rim=mix(vec3(.74,.87,1.),vec3(1.,.83,.48),lit);
        rgb+=glint+lit*.37*exp(-abs(edge)*12.)*rim;
        rgb=mix(rgb,rim,1.-smoothstep(.007,.012+aa,edge));
        gl_FragColor=vec4(rgb,alpha*smoothstep(-aa,aa,edge));
      }`}));return i.add(r),r.renderOrder=6,r}function pf(i,e){let t=new Fe;i.add(t);let n=e?po:ki,r=mo(t,e?N("Student","Sch\xFCler"):N("Teacher","Lehrer"),n),s=mo(t,e?N("Trainable copy","Lernende Kopie"):N("Frozen original","Fixiertes Original"),"#edf4ff"),o=Oe(380,380,h=>{let u=h.createLinearGradient(0,0,320,380);u.addColorStop(0,n+"60"),u.addColorStop(.4,n+"12"),u.addColorStop(1,n+"44"),h.beginPath(),h.roundRect(6,6,368,368,21),h.fillStyle=u,h.fill(),h.strokeStyle=n,h.lineWidth=5,h.stroke(),h.fillStyle=n;for(let d=0;d<13;d++)for(let m=0;m<13;m++)h.globalAlpha=.36+.55*fe(.3*d+.4*m)**2,h.beginPath(),h.arc(34+26*d,34+26*m,3,0,2*Math.PI),h.fill()}),a=new Ke(1.13,1.13),l=Array.from({length:6},(h,u)=>{let d=new ke(a,new ot({map:o,transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0}));return t.add(d),d}),c=At(t,n,1.64);return(h,u,d,m,g,v,f=0)=>{if(t.visible=d>.001,!t.visible)return;let p=x(h,4.4,6),b=x(h,8.35,11.86),_=fe(Math.PI*b),y=Re(Re(-.6,3.54,v),-1.95,f);t.position.set(y,(e?-1:1)*.92*p*(1-v)*(1-f),0),t.scale.setScalar(1-.22*f);let S=x(h,8.06,8.93)*(1-v)*(1-f),A=1.81+.35*S,C=f?x(h,17.74,18.72):Re(e&&S>0?1-b:x(h,4.65,6.45),x(h,15.46,16.76),v);c.position.set((C-.5)*A,0,.1),c.material.uniforms.alpha.value=d*(.18+(e?.74*_:0)+.57*(v+f)*fe(Math.PI*C)),l.forEach((M,R)=>{let U=R/5,D=Math.exp(-Math.abs(C-U)*6);M.position.x=(U-.5)*A,M.rotation.y=1.11+u*.83-.39*v,M.material.opacity=d*(.55+.43*D),M.scale.setScalar(1+(m?0:e?.13*D*_:0))});let P=e?-1:1,w=g?.64:.42;r(0,P*(.91+S*.02),0,d,w*(1+.21*f)),s(0,P*1.33,0,d*S,g?.51:.34)}}function Ch(i,e){let t=new Fe,n=new ot({color:e,transparent:!0,depthWrite:!1}),r=new ke(new zr(.023,.023,1,12),n),s=new ke(new qs(.108,.32,20),n),o=At(t,e,.95);return t.add(r,s),i.add(t),(a,l,c,h,u,d)=>{t.position.set(a,l,c),t.rotation.z=h-Math.PI/2,t.visible=d>.002&&u>.32,n.opacity=d,r.scale.y=u-.27,r.position.y=(u-.27)*.5,s.position.y=u-.16,o.position.y=u-.11,o.material.uniforms.alpha.value=d*.54}}function mf(i,e){let t=new Fe;i.add(t);let n=Oe(512,512,y=>Kr(y,!1));n.colorSpace=$t;let r=[0,.18,.39,.69].map(y=>sx(t,n,y)),s=mo(t,N("Noise","Rauschen"),"#d3e6ff"),o=mo(t,N("Noisy input","Verrauschte Eingabe"),"#e0edff"),a=mo(t,N("Early steps","Erste Schritte"),po),l=pf(t,!1),c=pf(t,!0),h=Ch(t,ki),u=Ch(t,po),d=y=>Ye(-5.18+9.82*y,.64*fe(2*Math.PI*y)-.12,.73*fe(3.9*y)),m=Dt(t,26,112,(y,S)=>{let A=d(y),C=.035+.17*fe(S*3.2)**2;return[A.x,A.y+C*rt(y*9+S*2.4),A.z+C*fe(y*9+S*2.4)]},ki),g=At(t,ki,1.45),v=r.map(()=>Ch(t,ki)),f=[1,-1].map(y=>Dt(t,20,76,(S,A)=>{let C=.115*fe(A*4.3),P=y*.92*x(S,0,.38)*(1-x(S,.72,1));return[Re(-3.77,1.63,S),P+C*rt(A+S*7),C*fe(A+S*7)]},y>0?ki:po)),p=r.map((y,S)=>Dt(t,10,64,(A,C)=>{let P=fe(A*Math.PI);return[Re(-5.02+S*1.92,2.77,A),-.25-.97*P+.065*fe(C+A*7)+.23*(S-1.5)*A,-.48*P+.045*rt(C+A*7)]},po)),b=e.pins.map((y,S)=>{let A=new Fe;t.add(A);let C=Dt(A,12,76,(R,U)=>{let D=.079*fe(R*Math.PI);return[R,D*fe(R*8+U),D*rt(R*8+U)]},S?ki:"#ffaf99"),P=A.children[0];P.material.depthTest=!1,P.renderOrder=5;let w=Ye(1,0,0),M=Ye(0,0,0);return(R,U,D)=>{if(A.visible=D>.001,!A.visible)return;A.position.set(-1.78,0,0),M.copy(y.position).applyQuaternion(e.panel.quaternion).multiplyScalar(e.panel.scale.x).add(e.panel.position).sub(A.position),A.scale.x=M.length(),A.quaternion.setFromUnitVectors(w,M.normalize());let G=x(R,17.83+S*.46,18.95+S*.48);C.strength.value=D*.63,C.time.value=U*.34,C.head.value=G*1.06,C.focus.value=G}}),_=Dt(t,12,46,(y,S)=>[-3.61+1.79*y,.07*fe(8*y+S),.075*rt(S+8*y)],ki);return(y,S,A,C,P)=>{if(t.visible=y<21.3&&A>.001,!t.visible)return;let w=x(y,3.62,5.22),M=x(y,12.07,13.85),R=x(y,16.56,18.48),U=1-x(y,19.7,21.25),D=C?0:y,G=A*(1-w),J=x(y,.06,3.85);m.strength.value=G*.46,m.time.value=D*.56,m.head.value=.06+J,m.focus.value=J,g.position.copy(d(J)),g.material.uniforms.alpha.value=G*.92*fe(J*Math.PI);let q=P?.6:.42;s(-5.18,-1.34,0,A*(1-x(y,3.62,4.1)),q),o(-4.42,-1.44,.2,A*(x(y,4.43,5.24)-M),q),a(-2.14,1.4,.15,A*x(y,13.56,14.4)*(1-R),q),r.forEach((te,F)=>{let Z=F*.211,z=d(Z),j=x(y,.45*F-.44,.45*F+.52),pe=F===1,he=x(y,12.6+.49*F,13.5+.49*F),me=pe?U:(1-x(y,3.66,4.36)+he)*(1-x(y,16.65,17.56)),we=Re(Re(F?1.36:1.75,2.24,w),1.46,M);te.scale.setScalar(Re(we,1.92,R)*(.88+.12*j)),te.material.uniforms.alpha.value=A*me*j,te.material.uniforms.lit.value=he*(.5+.5*x(y,14.64,15.77))*(1-(pe?0:R)),te.rotation.set(.02,S*.72+.27-.08*F,.026),te.position.set(Re(Re(Re(z.x,-4.42,w),-5.02+1.92*F,M),-4.1,R),Re(Re(z.y,0,w),.27,M)*(1-R),Re(Re(z.z,.16,w),.16+.2*rt(F),M));let ye=d(Z+(F===3?.147:.11)),be=Math.atan(.403*rt((Z+.11)*Math.PI*2));v[F](ye.x-.26,ye.y-.26*fe(be),ye.z+.15,be,.54,A*(1-x(y,3.63,4.15))*x(J,Z+.02,Z+.15));let I=p[F];I.strength.value=A*he*x(y,14.5,15.21)*(1-x(y,16.52,17.38))*.53,I.time.value=D*.47,I.head.value=x(y,14.38,15.86),I.focus.value=x(y,14.6,16.55)});let X=A*x(y,4.25,5.22),O=X*(1-M),ce=A*x(y,17.24,18.26)*U;l(y,S,O+ce,C,P,0,y>=17?1:0),b.forEach(te=>te(y,D,ce)),_.time.value=D*.37,_.strength.value=ce*.52,_.focus.value=x(y,17.32,18.23),c(y,S,X*(1-x(y,16.6,17.42)),C,P,M);let Q=x(y,6.53,8.23),oe=x(y,8.35,11.86);f.forEach((te,F)=>{te.strength.value=O*.48,te.head.value=x(y,4.46,6.04),te.time.value=D*.45-(F&&!C?.92*Math.max(0,D-8.35):0),te.focus.value=F&&oe>0?1-oe:x(y,4.9,6.13)});let re=O*x(y,5.56,6.12);h(1.63,0,.06,.37,2.67,re),u(1.63,0,.075,Re(-.41,.325,Q),Re(2.15,2.61,Q),re)}}var gf=i=>109*(1+i),hr=Kn.map(gf),Qr=Jn.map(gf),Vl=48,vf=[[77,35],[114,211],.17],ox=[[[46,22],[68,185],.23],[[131,52],[146,164],.12],[[205,18],[180,163],-.33]];function Lh(i,e,t,n){let r=Re(i[1],e[1],n),s=Re(i[0],e[0],n)+t*(r-i[1])*(r-e[1])/109;return{start:i,x:s,y:r,bend:t}}function ax(i,e,t,n,r){let s=0,o=1;for(let a=0;a<18;a++){let l=(s+o)/2,{x:c,y:h}=Lh(i,e,t,l),u=d=>Math.hypot(c-d[0],h-d[1]);u(Qr)>n*u(hr)?s=l:o=l}return{...Lh(i,e,t,o*r),eta:n}}var Rh=i=>x(i,41.3,45.9),go=i=>x(i,24.5,27.2)*(1-x(i,31,34.45));function xf(i,e,t,n,r){let s=1+.45*x(i,21.4,22.7)*(1-x(i,39.65,41.25))+4*Rh(i),o=x(i,r?34.4+r:19.2,r?35.1+r:20.3)*(1-x(i,38.7,39.65)),a=r?x(i,35+r,37.75+r):x(i,22.7,26.4);return{...ax(e,t,n,s,a),opacity:o}}function Gl(i){return xf(i*Vl,...vf,0)}function Ph(i,e=Gl(i)){let t=i*Vl;return{...Lh([e.x,e.y],vf[1],e.bend,x(t,26.4,30.7)),opacity:x(t,26.4,27.2)*(1-x(t,32.7,34.45))}}function Ih(i){return ox.map((e,t)=>xf(i*Vl,...e,.21*(t+1)))}function yf(){let i=new Fe,e=ff(i),t=e.panel,n=mf(i,e);return t.rotation.x=-Math.PI/2,{group:i,draw(r,s,o,a,l,c){let h=Vl*r;t.visible=h>16.9;let u=x(h,16.9,18.95),d=1-x(h,19.63,22.26),m=1.77*d,g=go(h),v=x(h,24.3,27.2)*(1-x(h,33.85,36.55)),f=(1.99-.34*d)*(l?1:.64+.36*u)*(1-.22*v),p=c?.73:.58-.21*x(h,27.2,31),b=-.24*f-.06+.19*x(h,22,25)+p*v;if(t.position.set(Math.cos(o)*m,b,-Math.sin(o)*m),t.scale.setScalar(f),n(h,o,s,l,c),!t.visible)return;let _=Gl(r);e.draw(_,Ih(r),Ph(r,_),g,h,u*s,c)}}}var vo=`
  float residual(vec2 id,float seed){
    vec3 v=fract((id.xyx+seed)*vec3(.1031,.103,.0973));
    v+=dot(v,v.yzx+33.33);
    return 2.*fract((v.x+v.y)*v.z)-1.;
  }
  float updatePulse(vec2 q,float t){
    float phase=t+.036*q.x-.003*cos(9.*q.y);
    return exp(-pow(abs(phase-.298)*45.,2.))+.87*exp(-pow(abs(phase-.428)*41.,2.));
  }`,Hl=i=>Math.min(.51,.18+.91*(i-.18)),xo=48;function Wl(i,e,t,n,r,s,o=!1){let a=[];for(let u=.5;u<r;u++)for(let d=.5;d<n;d++)a.push(d/n,u/r,0);let l=new tt;l.setAttribute("position",new it(a,3));let c={t:{value:0},size:{value:new Ce(n,r)},seed:{value:s},extent:{value:new Ce(e,t)},pixelScale:{value:1},lift:{value:1},positive:{value:o?new B(.29,1,.74):new B(1,.68,.22)}},h=new qt(l,new nt({uniforms:c,transparent:!0,depthWrite:!1,blending:Rt,vertexShader:vo+`
      varying vec4 pigment;
      uniform float pixelScale,lift,t,seed;
      uniform vec2 extent,size;
      uniform vec3 positive;
      void main(){
        vec2 q=position.xy;
        float delta=residual(floor(q*size),seed),power=abs(delta);
        float envelope=smoothstep(.18,.265,t)*(1.-smoothstep(.405,.485,t));
        float energy=.69*updatePulse(q,t)+.31*envelope;
        float dz=(.08+.49*power)*energy*lift+.014;
        vec4 view=modelViewMatrix*vec4((q-.5)*extent,dz,1.);
        vec3 hue=delta>0.?positive:vec3(.39,.66,1.);
        pigment=vec4(hue,energy*power);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(pixelScale*(16.+24.*power)/max(.3,-view.z),1.,9.);
      }`,fragmentShader:`
      varying vec4 pigment;
      void main(){
        float r=max(abs(gl_PointCoord.x-.5),abs(gl_PointCoord.y-.5));
        gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-smoothstep(.19,.5,r)));
      }`}));return h.renderOrder=o?7:1,i.add(h),{uniforms:c,draw(u,d,m){c.t.value=u,c.pixelScale.value=d,c.lift.value=m?0:o?.55:1,h.visible=u>.18&&u<.51}}}var vi={rate:.25,ink:"#c9bcff"},wn={rate:.65,ink:"#ffb668"},_o="BBCBBB",Qn=3.36;function yo(i,e,t,n){let r=new ke(new Ke(e,t),new ot({transparent:!0,depthWrite:!1,toneMapped:!1,map:Oe(Math.round(e*300),Math.round(t*300),s=>{s.scale(300,300),s.textBaseline="middle",s.textAlign="center",s.lineCap="round",n(s)})}));return i.add(r),r}function ql(i,e,t,n,r,s=79){i.save(),i.scale(1/300,1/300),i.font="600 "+s+"px system-ui",i.fillText(e,t*300,n*300,r*300),i.restore()}function _f(i){let e=new Fe;e.position.set(3.62,0,.2),e.rotation.y=-.19,i.add(e);let t=Array.from(_o,s=>yo(e,.47,.47,o=>{let a=s==="B"?wn.ink:"#b7acb4";o.beginPath(),o.arc(.235,.235,.215,0,Me*2),o.fillStyle="#321c2a",o.fill(),o.strokeStyle=a,o.lineWidth=.016,o.stroke(),o.fillStyle=a,ql(o,s,.235,.24,.31,87)})),n=yo(e,3.54,1.58,s=>{s.translate(.09,.79),s.fillStyle="#ffddd766",s.fillRect(0,-.006,Qn,.012);for(let o=0;o<=20;o++)s.fillRect(Qn*o/20-.005,-.05,.01,.1);for(let{rate:o,ink:a}of[vi,wn]){let l=o*Qn,c=o===vi.rate,h=c?0:Qn,u=c?.53:-.53,d=s.createLinearGradient(l,0,h,0);d.addColorStop(0,a+"bf"),d.addColorStop(1,a+"26"),s.fillStyle=d,s.fillRect(l,-.088,h-l,.176),s.fillStyle=a,s.fillRect(l-.013,0,.026,u*.65),s.beginPath(),s.arc(l,0,.058,0,Me*2),s.fill(),s.textAlign=c?"left":"right",ql(s,c?N("Student upper bound","Obergrenze ohne KI"):N("AI lower bound","KI-Untergrenze"),h,u,2.85)}});n.position.y=-.34;let r=At(e,wn.ink,1.1,Qn*(wn.rate-.5),-.34,.06);return(s,o)=>{let a=1-x(s,.656,.7);if(e.visible=s>.511&&a>0,!e.visible)return;t.forEach((c,h)=>{let u=x(s-h*.013,.511,.558),d=o?1:u;c.material.opacity=a*x(u,0,.33),c.position.set(Re(-2.51,1.4-h*.56,d),Re(.22,.91,d)+.41*fe(d*Me),.45*fe(d*Me))});let l=x(s,.553,.605);n.material.opacity=l*a,n.scale.x=o?1:.85+.15*l,r.material.uniforms.alpha.value=(x(s,.602,.623)-x(s,.632,.671)*.77)*a}}function Dh(i,e){let t=[(1-i)**e];for(let n=0;n<e;n++)t.push(t[n]*(e-n)/(n+1)*i/(1-i));return t}function bf(i,e,t){let n=new Fe;n.position.set(3.6,-1.06,.2),n.rotation.y=-.15,i.add(n);let r=e.length,s=Qn/(r+1),o=e.filter((g,v)=>t[v]===g).length,a=(o+.5)*s-Qn/2,l=[vi,wn].map(({rate:g})=>Dh(g,r)),c=.86/Math.max(...l.flat()),h=l.map((g,v)=>yo(n,Qn,1,f=>{let p=v?wn.ink:vi.ink,b=f.createLinearGradient(0,.1,0,1);b.addColorStop(0,p+"94"),b.addColorStop(1,p+"20"),f.lineJoin="round",f.beginPath(),f.moveTo(.01,1),g.forEach((_,y)=>{f.lineTo(y*s,1-_*c),f.lineTo((y+1)*s,1-_*c)}),f.lineTo(Qn,1),f.fillStyle=b,f.fill(),f.lineWidth=.019,f.strokeStyle=p,f.stroke()})),u=yo(n,Qn,.38,g=>{g.fillStyle=vi.ink,ql(g,N("Independent","Ohne KI"),.78,.19,1.54),g.fillStyle=wn.ink,ql(g,N("AI copying","KI-Kopie"),2.53,.19,1.54)});u.position.y=-.21;let d=yo(n,.28,1.16,g=>{g.fillStyle="#fff5de",g.beginPath(),g.moveTo(.05,.01),g.lineTo(.14,.14),g.lineTo(.23,.01),g.fill();for(let v=0;v<10;v++)g.fillRect(.129,.166+.1*v,.022,.062)});d.position.set(a,.58,.07);let m=At(n,"#ffe0a6",1,a,l[1][o]*c,.1);return g=>{let v=x(g,.838,.874);return n.visible=v>0,n.visible?(h.forEach((f,p)=>{let b=x(g-p*.009,.842,.881);f.scale.y=b,f.position.set(0,.5*b,.03*p),f.material.opacity=b}),u.material.opacity=v,d.material.opacity=x(g,.875,.902),m.material.uniforms.alpha.value=x(g,.876,.902)-.74*x(g,.913,.969),v):0}}var Mf={transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,blending:Rt},Uh=[2,4,5,10,7],Tf=()=>["Jan","Feb",N("Mar","M\xE4r"),"Apr",N("May","Mai")];function Af(i=0){let[e,t]=[[N("Largest rise?","Gr\xF6\xDFter Anstieg?"),Tf().slice(1)],[N("Shaded?","Markierter Anteil?"),["25%","50%","75%","90%"]],[N("Peak at?","Maximum bei?"),["1","2","3","4"]]][i];return Oe(784,928,n=>{n.lineJoin="round",n.beginPath(),n.roundRect(5,5,774,918,46);let r=n.createLinearGradient(0,0,180,928);r.addColorStop(0,"#682832"),r.addColorStop(.51,"#361c2d"),r.addColorStop(1,"#231929"),n.fillStyle=r,n.fill(),n.strokeStyle="#ffb995",n.lineWidth=7,n.stroke(),n.fillStyle="#ffb291",n.font="600 55px system-ui",n.fillText("0"+(i+1),47,102),n.fillStyle="#fff4e8",n.font="650 72px system-ui",n.fillText(e,147,107,590),n.textAlign="center",n.textBaseline="middle",t.forEach((s,o)=>{let a=94+354*(o%2),l=o<2?702:840;n.beginPath(),n.arc(a,l,45,0,2*Me),n.fillStyle="#ffac8232",n.fill(),n.strokeStyle="#ffb38b",n.lineWidth=4,n.stroke(),n.font="650 61px system-ui",n.fillStyle="#ffd2aa",n.fillText("ABCD"[o],a,l-2),n.font="550 73px system-ui",n.fillStyle="#fff3e5",n.fillText(s,a+154,l-2)})})}function lx(i,e){let t=[1,2].map(n=>{let r=new ke(e,new ot({map:Af(n),color:"#c6b6bd",toneMapped:!1,transparent:!0,depthWrite:!1}));return i.add(r),r.renderOrder=-2,{card:r,plot:Ef(r,n)}});return(n,r,s,o)=>{let a=x(r,0,.15),l=o?1.95:1.7+.18*x(n,0,.095)+.54*x(n,.25,.5);t.forEach(({card:c,plot:h},u)=>{let d=u===0?1:-1,m=o?0:fe(14*n+u*2.7);c.position.set(-l*(1-a),d*.925*(1-a)+.033*m,-.72-u*.16),c.rotation.set(.05*d,.12*d,d*.055+.018*m),c.scale.setScalar(.565),c.material.opacity=(1-a)*(.96-.09*u),h.draw(n,s,o,c.material.opacity)})}}function Fh(i=0){return Oe(704,448,e=>{if(i){e.translate(-40,-154),e.lineJoin="round",e.textAlign="center",e.textBaseline="middle",e.beginPath(),e.roundRect(40,154,704,448,22),e.fillStyle="#211323",e.fill(),e.strokeStyle="#ffae8066",e.lineWidth=4,e.stroke();let r=e.createLinearGradient(177,208,391,546);if(r.addColorStop(0,"#ffe2a1"),r.addColorStop(1,"#f66340"),i===1)for(let s=0;s<4;s++)e.beginPath(),e.moveTo(348,378),e.arc(348,378,174,s*Me/2,(s+1)*Me/2),e.closePath(),e.fillStyle=s<3?r:"#583746",e.fill(),e.lineWidth=11,e.strokeStyle="#211323",e.stroke();else{e.fillStyle="#ffcc9e42";for(let o=0;o<5;o++)e.fillRect(85,488-64*o,608,4);e.beginPath();let s=[452,229,401,328];s.forEach((o,a)=>e.lineTo(133+160*a,o)),e.lineWidth=16,e.strokeStyle=r,e.stroke(),e.font="600 64px system-ui",e.fillStyle="#ffe2bd",s.forEach((o,a)=>{let l=133+160*a;e.beginPath(),e.arc(l,o,21,0,2*Me),e.fill(),e.fillText(String(a+1),l,547)})}return}let t=e.createLinearGradient(0,0,320,448);t.addColorStop(0,"#160f20"),t.addColorStop(1,"#41202d"),e.beginPath(),e.roundRect(3,3,698,442,22),e.fillStyle=t,e.fill(),e.lineWidth=4,e.strokeStyle="#ffae8066",e.stroke(),e.fillStyle="#ffcc9e3d";for(let r=0;r<6;r++)e.fillRect(25,349-60*r,654,r?2:4);e.font="560 56px system-ui",e.textAlign="center";let n=Tf();Uh.forEach((r,s)=>{let o=92+130*s,a=30*r,l=e.createLinearGradient(0,350-a,0,350);l.addColorStop(0,"#ffe0a6"),l.addColorStop(.13,"#ffb05f"),l.addColorStop(.82,"#e75139"),l.addColorStop(1,"#ac3638"),e.beginPath(),e.roundRect(o-39,350-a,78,a,[9,9,0,0]),e.fillStyle=l,e.fill(),e.fillStyle="#fff2e0",e.fillText(n[s],o,418)})})}function Ef(i,e){let t=e!==0,n=new ke(new Ke(2.2,1.4),new nt({transparent:t,depthWrite:!t,vertexShader:`
      varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:vo+`
      varying vec2 q;
      uniform sampler2D map;
      uniform vec3 tint;
      uniform float alpha,t,seed;
      uniform vec2 size;
      void main(){
        vec4 graph=texture2D(map,q);
        if(graph.a<.45)discard;
        float delta=residual(floor(q*size),seed);
        float glow=updatePulse(q,t);
        vec3 col=graph.rgb*tint+delta*vec3(.024,.014,.012)*(.13*smoothstep(.22,.44,t)+glow);
        col+=vec3(.18,.044,.016)*glow*glow;
        gl_FragColor=vec4(max(col,vec3(0.)),alpha);
        #include <colorspace_fragment>
      }`}));n.position.set(0,.27,.014),n.renderOrder=t?-1:0,i.add(n);let r=Wl(n,2.2,1.4,t?32:56,t?20:36,e*11),s={value:1};return n.material.uniforms={...r.uniforms,alpha:s,map:{value:Fh(e)},tint:{value:new Be(t?"#c6b6bd":"#ffffff")}},{figure:n,draw(o,a,l,c=1){s.value=c,r.draw(o-.005*e,(t?.72:1)*(a?.42:1),l)}}}function cx(i){let e=new Fe;i.add(e);let t=new ke(new Ke(2.45,2.9),new ot({map:Af(),transparent:!0,toneMapped:!1}));e.add(t);let n=lx(e,t.geometry),r=(u,d)=>{let m=new ke(new Ke(1.056,.407),new ot({map:Oe(336,129,g=>{g.beginPath(),g.roundRect(4,4,328,121,54),g.fillStyle=d+"20",g.fill(),g.strokeStyle=d,g.lineWidth=7,g.stroke()}),transparent:!0,depthWrite:!1}));return m.position.set(u%2?.54:-.565,u<2?-.746:-1.177,.028),e.add(m),m},s=r(2,"#a2ffe4"),o=r(ei[0],"#ffac49"),a=Ef(e,0),l=a.figure,c=new Fe,h=new ke(l.geometry,l.material);return h.position.set(0,.27,.014),c.add(new ke(t.geometry,t.material),h),i.add(c),(u,d,m,g)=>{t.material.opacity=1-x(d,.094,.205),e.visible=d<.232,e.scale.setScalar(g?.85:1),s.material.opacity=x(u,.014,.052)*(1-x(u,.103,.128)),o.material.opacity=x(u,.112,.148)*(1-x(u,.773,.862));let v=x(u,.08,.23)*(1-x(u,.418,.51)),f=x(u,.02,.165),p=x(u,.48,.59);e.position.set(-3.59-(g?.49:1.11)*(f-p)-.03*p,-.005,.09),e.rotation.set(.036*fe(5*u),.26-.36*x(u,.191,.487),-.024+.036*f),n(u,d,m,g),l.position.set(0,.27,.014+.28*v),a.draw(u,m,g);let b=x(u,.454,.527);c.visible=b>0&&b<1,c.position.copy(e.position),c.position.x+=2.95*b,c.position.y+=.16*b+.22*fe(Me*b),c.position.z+=.029+.68*fe(Me*b),c.rotation.copy(e.rotation),c.rotation.y-=1.17*b,c.scale.setScalar(e.scale.x*(1-.55*b-.45*x(b,.72,1)))}}function hx(i){let e=new ke(new Ke(2.46,.38),new ot({map:Oe(720,112,l=>{l.font="600 74px system-ui",l.fillStyle="#ffe2ca",l.textBaseline="middle",l.textAlign="center",l.fillText(N("Surrogate models","Ersatzmodelle"),360,56,700)}),transparent:!0,depthWrite:!1,toneMapped:!1}));e.position.set(-2.2,1.52,.11),e.renderOrder=8;let t=[.82,-.12,-1.06],n=[Ye(-1.32,1.33,.06),Ye(-1.32,t[2],.06)];for(let l of t)n.push(Ye(-1.32,l,.06),Ye(-1.44,l,.06));let r=new Nt(new tt().setFromPoints(n),new Vt({...Mf,color:"#ffc7a6"}));i.add(e,r);let s=new Ke(.71,.71),o=new nt({...Mf,vertexShader:`
      varying vec2 v;
      void main(){
        v=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 v;
      void main(){
        vec2 q=abs(v)-.415;
        float d=.064-min(max(q.x,q.y),0.)-length(max(q,0.));
        if(d<0.) discard;
        float rim=1.-smoothstep(.0,.015+fwidth(d),d);
        float etch=length(fract(v*7.+.5)-.5);
        float dotLight=1.-smoothstep(.04,.14+fwidth(etch)*.35,etch);
        float gloss=.15*exp(-abs(v.x+v.y*.45-.23)*9.);
        gl_FragColor=vec4(1.,.51,.34,.06+.69*rim+.27*dotLight+gloss);
      }`}),a=t.map((l,c)=>{let h=new Fe;i.add(h),h.position.set(-2.02,l,0);for(let v=0;v<4;v++){let f=new ke(s,o);f.position.x=(v-1.5)*.234,f.rotation.y=1.14,h.add(f)}let u=At(h,"#ffb059",1.18,.15,0,0),d=new Un([Ye(-2.28,l,.05),Ye(-2.8,l,.15),Ye(-3.19,.24,.46),Ye(-3.52,.26,.56),Ye(-3.84,.27,.58)]),m=Dt(i,9,48,(v,f)=>{let p=2*f*Me/9,b=.055*fe(v*Me),_=d.getPoint(v);return[_.x,_.y+b*fe(p+5*v),_.z+b*rt(p+5*v)]},"#fc7842"),g=At(i,"#ffb05c",1.22);return{layers:h,link:m,focus:u,update:g,path:d}});return l=>{let c=x(l,.08,.17)*(1-x(l,.454,.54));e.material.opacity=c,r.material.opacity=.55*c,a.forEach(({layers:h,link:u,focus:d,update:m,path:g},v)=>{let f=l-.005*v,p=x(f,.045,.165),b=f<.292?x(f,.174,.288):x(f,.295,.418),_=fe(Me*b);h.rotation.set(-.04+.18*rt(v+4*l),-.05+.13*fe(v+3*l),.024*fe(v+6*l)),h.scale.setScalar(p*(1-x(l,.46,.54))),d.material.uniforms.alpha.value=c*(.21+.53*(x(f,.12,.19)-x(f,.36,.44))),u.time.value=l*6,u.head.value=x(f,.128,.26)*1.08,u.focus.value=b,u.strength.value=p*(.26+.35*_)*(1-x(l,.427,.486)),g.getPoint(b,m.position),m.material.uniforms.alpha.value=.95*_})}}var ei=[1,3,2,0,2,3,1,0],es=[1,0,2,0,2,1,1,0],$l=(i,e)=>i-(e===0?.722:.728+.016*e),jl=i=>ei.reduce((e,t,n)=>e+ +(t===es[n]&&$l(i,n)>=0),0),Wb=ei.length,wf=i=>2.2+i*.4,kh=i=>.765-i*.51,Sf=i=>.036+.012*(i-3.5)**2;function ux(i){let e=new Fe;i.add(e);let t=new ke(new Ke(.34,2.04),new ot({map:Oe(96,576,o=>{o.font="600 64px system-ui",o.textBaseline="middle",o.textAlign="center",o.fillStyle="#ffdecc";for(let a=0;a<4;a++)o.fillText("ABCD"[a],48,72+a*144)}),transparent:!0,depthWrite:!1}));t.position.set(5.39,0,.26),t.rotation.y=-.45,e.add(t);let n=new Ke(.38,2.54),r={value:1},s=ei.map((o,a)=>{let l=es[a],c=o===l,h={value:0},u={value:0},d=new ke(n,new nt({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:mt,uniforms:{progress:h,clock:u,aspect:r,match:{value:c?1:0},target:{value:kh(o)},reply:{value:kh(l)}},vertexShader:`
        varying vec2 q;
        void main(){
          q=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform float progress,clock,aspect,match,target,reply;
        varying vec2 q;
        void main(){
          vec2 b=abs(q)-vec2(.076,1.15);
          float d=.106-min(max(b.x,b.y),0.)-length(max(b,0.));
          if(d<0.)discard;
          float aa=max(.004,fwidth(q.x));
          float edge=1.-smoothstep(0.,.008+aa,d);
          float glint=exp(-abs(q.x+.52*q.y+.9-clock)*7.);
          float row=.51*(floor(q.y/.51)+.5);
          float slot=1.-step(.98,abs(row));
          float picked=1.-step(.05,abs(row-reply));
          float key=1.-step(.05,abs(row-target));
          float r=length(vec2(q.x,(q.y-row)*aspect));
          float ring=1.-smoothstep(.008,.015+aa,abs(r-.125));
          float dotLight=1.-smoothstep(.017,.029+aa,r);
          float fill=progress*(1.-smoothstep(.076,.093+aa,r));
          vec3 warm=vec3(1.,.60,.23), pale=vec3(.87,.86,.89);
          float matchLight=match*progress;
          vec3 body=vec3(.20,.071,.077)+.075*glint+.28*edge*warm;
          vec3 tone=mix(vec3(.68,.53,.53),warm,key);
          float guide=slot*(.16*dotLight+ring*(.31+.62*key));
          vec3 col=mix(body,tone,guide);
          col+=slot*picked*fill*mix(pale,vec3(1.,.84,.49),matchLight);
          col+=warm*matchLight*(.07+key*.42*exp(-14.*r)+.52*edge);
          float alpha=.48+.22*glint+.37*edge+.49*guide+.83*picked*fill+.15*matchLight;
          gl_FragColor=vec4(col,clamp(alpha,0.,1.));
        }`}));e.add(d);let m=Ye(wf(a),kh(l),Sf(a)+.08),g=new Wn(Ye(1.11,.22,.02),Ye(1.52,1.25-a*.34,.57),Ye(m.x-.7,m.y+.28,.62),m),v=Dt(e,6,40,(p,b)=>{let _=g.getPoint(p),y=.045*fe(Me*p);return[_.x,_.y+y*fe(b),_.z+y*rt(b)]},"#ff875b"),f=At(e,"#ffb558",1.18);return f.renderOrder=3,{panel:d,pulse:v,route:g,light:f,clock:u,progress:h,hit:c}});return(o,a)=>{e.visible=o>.661,e.visible&&(e.scale.set(1-.12*a,1-.45*a,1),e.position.set(3.6*(1-e.scale.x),.86*a,0),r.value=e.scale.y/e.scale.x,t.scale.x=r.value,t.material.opacity=x(o,.68,.728),s.forEach(({panel:l,pulse:c,route:h,light:u,progress:d,clock:m,hit:g},v)=>{let f=x(o-v*.007,.661,.707),p=$l(o,v),b=x(p,-.024,.016);d.value=b,m.value=(o-.663-v*.014)*7;let _=g?b:0;l.position.set(wf(v),-.28*(1-f),Sf(v)+.09*_),l.scale.set(f,.72+.28*f,1),l.rotation.y=-(v-3.5)*.05-.32+(1-f)*1.44;let y=x(p,-.053,0);c.time.value=o*6,c.head.value=1.05*y,c.focus.value=y,c.strength.value=(1-x(p,-.012,.036))*.62,h.getPoint(y,u.position),u.position.z+=.13*_,u.material.uniforms.alpha.value=.66*fe(Me*y)+.26*_}))}}function Cf(){let i=new Fe,e=cx(i),t=hx(i),n=ux(i),r=_f(i),s=bf(i,ei,es);return{group:i,draw(o,a,l,c,h,u){e(o,c,u,h),t(o),r(o,h),n(o,s(o))}}}function Ui(i,e,t){return Math.max(0,Math.min(1,(i-e)/(t-e)))}function ur(i){let e=Ui(i,.745,.84);return 34*Ui(i,.175,.26)+Ui(i,.26,.405)+Ui(i,.405,.646)+Ui(i,.646,.745)+63*e*e}var ts=i=>43*Ui(i,.255,.311)+4*Ui(i,.311,.401)+53*Ui(i,.401,.456);function ns(){return{prompt:N("Draw a cool phone","Mal ein cooles Handy").split(" "),answer:N("Buy a Pear phone today!","Hol dir das neue Pear!").split(" ")}}var Fi=i=>.725+.035*i;var Nh=Math.PI/2-.24;function Lf(i){let e=new Ke(2.7,2.7),t=Oe(192,192,r=>{r.translate(96,96),r.scale(8,8),r.fillStyle="#fffaf5",r.fill(new Path2D(Fl)),r.strokeStyle="#b52335",r.lineWidth=2.45,r.lineJoin=r.lineCap="round",r.stroke(new Path2D(Nl))}),n=[gi,Zn].map((r,s)=>{let o=nf(i,s===1),a={alpha:{value:0},off:{value:0},impact:{value:0}},l=new ke(e,new nt({uniforms:a,transparent:!0,side:mt,depthWrite:!1,forceSinglePass:!0,vertexShader:`
        varying vec2 p;
        varying float view;
        void main(){
          p=position.xy;
          vec4 mv=modelViewMatrix*vec4(position,1.);
          view=smoothstep(1.,3.,-mv.z);
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:`
        varying vec2 p;
        varying float view;
        uniform float alpha,off,impact;
        void main(){
          float gap=mix(-.11,.63,off);
          vec2 b=vec2(abs(p.x)-1.21,abs(abs(p.y)-(.5*gap+.645))-(.565-.5*gap));
          float d=.08-min(max(b.x,b.y),0.)-length(max(b,0.));
          float aa=max(.002,fwidth(d));
          float edge=1.-smoothstep(.007,.012+aa,d);
          float glow=exp(-max(0.,d)*13.);
          float hatch=.58*smoothstep(.48,.92,sin((p.y+.18*p.x)*48.));
          vec3 ink=mix(vec3(.96,.16,.22),vec3(.45,.49,.53),off);
          vec3 color=ink*(.55+.085*hatch+.4*glow+.22*exp(-abs(p.y)*5.));
          color=mix(color,mix(vec3(1.,.61,.62),vec3(.79,.82,.86),off),edge);
          vec2 hit=vec2(p.x*.5,p.y*.46);
          color+=vec3(1.,.48,.21)*impact*(.83*exp(-7.*length(hit))+.4*exp(-24.*abs(hit.x)));
          float fill=mix(.77,.42,off)+.09*hatch+.4*glow;
          gl_FragColor=vec4(color,alpha*view*min(1.,fill)*smoothstep(-aa,aa,d));
        }`}));l.position.x=s?2.04:-2.04,l.rotation.y=Nh,l.renderOrder=4;let c=new kn(new _n({map:t,depthWrite:!1,toneMapped:!1}));return c.scale.setScalar(.51),c.position.y=.47,c.renderOrder=6,l.add(c),i.add(l),{plane:l,shield:c,uniforms:a,block:r,flow:o}});return({time:r,gate:s,approach:o,center:a,width:l,pixels:c,promptSource:h})=>{let u=x(r,20.56,21.43)*(1-x(r,32.95,33.85));n.forEach(({plane:d,shield:m,uniforms:g,block:v,flow:f},p)=>{let b=v(o),_=s*Math.max(b,u);d.visible=_>.001,g.alpha.value=_,g.off.value=lr(r,p),m.material.opacity=_*(1-g.off.value);let y=p?a+l*.47:-4.09;g.impact.value=f(r,s*b,d,y,c,p?null:h)})}}var dr=[-2.46,-1.35,-.48,.42,1.26,2.45],is=dr.map((i,e)=>Ye(i,[.48,-.4,.4,.16,-.52,.36][e],[.4,.8,-.4,.62,-.25,.25][e])),Rf=new Un([Ye(-4.6,.18,-.75),...is,Ye(3.16,0,0)]);function Bh(i,e,t){let n={spot:{value:0},flash:{value:0},ink:{value:new Be},center:{value:new Ce(-is[t].z,is[t].y)},phase:{value:t},t:{value:0}},r=new ke(new Ke(3.35,3.35),new nt({uniforms:n,side:mt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 v;
      varying float rangeFade;
      void main(){
        v=position.xy;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        rangeFade=smoothstep(.22,1.17,-mv.z);
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying vec2 v;
      varying float rangeFade;
      uniform vec2 center;
      uniform vec3 ink;
      uniform float spot,phase,t,flash;
      void main(){
        vec2 q=abs(v)-1.48;
        float d=.144-(min(max(q.x,q.y),0.)+length(max(q,vec2(0.))));
        float aa=max(.002,fwidth(d));
        if(d<0.)discard;
        float rim=1.-smoothstep(.003,.008+aa,d);
        float inner=1.-smoothstep(.0,.004+aa,abs(d-.048));
        float r=distance(v,center);
        vec2 grid=v*6.;
        float id=dot(floor(grid+.5),vec2(3.3,5.23));
        float light=.5+.5*cos(id*8.+phase+t*1.4);
        float dots=1.-smoothstep(.035,.10+fwidth(grid.x)*.5,length(fract(grid+.5)-.5));
        float beam=exp(-abs(v.x*.4+v.y-sin(phase*.5+t*.58)*1.8)*5.);
        float h=exp(-d*10.);
        float sweep=flash*exp(-abs(r-flash*1.38)*18.);
        float edge=rim*(.88+beam+flash)+inner*.29;
        float response=spot*exp(-r*1.85);
        vec3 base=mix(vec3(.016,.052,.095),ink, .09+beam*.19+.21*h);
        vec3 col=mix(base,ink*.84+.15,dots*(.22+.74*light)+edge);
        col+=vec3(1.,.35,.17)*response*(1.9+dots+beam);
        col+=ink*(.38*sweep+.13*flash)+.13*sweep;
        float a=.21+.36*h+edge+.19*beam+.66*dots*light+response+.33*sweep;
        gl_FragColor=vec4(col,rangeFade*clamp(a,0.,1.)*smoothstep(0.,aa,d));
      }`}));return r.rotation.y=Me/2,r.position.x=e,i.add(r),{sheet:r,...n}}function Pf(i,e,t,n,r){return Dt(i,t,118,(s,o)=>{let a=e.getPoint(s),l=2*Me*o/t+s*42,c=n*(.18+fe(s*Me*7)**2);return[a.x,a.y+c*fe(l),a.z+c*rt(l)]},r)}function dx(i){let t=new Float32Array(dr.length*68*68*3),n=0;for(let a of dr)for(let l=0;l<68;l++)for(let c=0;c<68;c++)t[n++]=a,t[n++]=2.85*(l/67-.5),t[n++]=2.85*(c/67-.5);let r=new tt;r.setAttribute("position",new Ut(t,3));let s={t:{value:0},fade:{value:1},signal:{value:0}},o=new qt(r,new nt({uniforms:s,transparent:!0,depthWrite:!1,blending:Rt,vertexShader:`
      uniform float t,fade,signal;
      varying vec4 tint;
      void main(){
        vec3 p=position;
        float a=atan(p.y,p.z);
        float r=length(p.yz);
        float phase=3.*a+2.7*r-1.6*t+.7*p.x;
        float roll=sin(phase)+.46*cos(14.*r-2.4*t+2.*a);
        float front=r-.78-.165*roll-.15*sin(p.x*3.4+t);
        float wake=exp(-abs(front)*8.);
        float distanceToSignal=signal-(.5+.13*p.x);
        float pulse=exp(-abs(distanceToSignal)*8.);
        // A fixed pattern in each layer lights up as the prompt reaches it.
        // The moving signal reveals a response already learned in training.
        float pattern=cos(7.*p.y+sin(5.*p.z)+p.x)*sin(6.*p.z-p.x);
        float recalled=smoothstep(.35,.91,pattern)*smoothstep(-.05,.05,distanceToSignal);
        float edge=max(abs(p.z),abs(p.y));
        p.x+=.22*roll;
        p.yz*=1.+.117*roll;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float z=-mv.z;
        gl_PointSize=clamp((4.+4.5*wake+2.1*pulse+3.*recalled)/max(.1,z),1.,12.);
        vec3 ink=mix(vec3(.24,.75,.98),vec3(.39,1.,.85),.5+.5*roll);
        ink=mix(ink,vec3(1.,.55,.23),pulse);
        ink=mix(ink,vec3(1.,.29,.21),recalled);
        float power=(.17+.84*wake+.5*recalled)*(.59+pulse)*smoothstep(.42,1.22,z);
        power*=smoothstep(.18,.73,r)*(1.-smoothstep(1.24,1.45,edge));
        tint=vec4(ink,power*fade);
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        float d=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(tint.rgb,tint.a*exp(-d*d*15.));
      }`}));return i.add(o),(a,l,c)=>(o.visible=c>.001,s.t.value=a,s.fade.value=c,s.signal.value=l,c)}function If(){let i=new Fe,e=new Fe;i.add(e);let t=dx(e),n=Lf(i),r=new Un([Ye(-4.6,.18,-.75),is[0],Ye(-1.3,-.05,.82),Ye(-.38,-.72,.91),Ye(.79,-1.03,.82),Ye(1.94,-.96,.6),Ye(3.21,-.37,.39),Ye(4.39,.06,0)]),s=Pf(e,r,12,.046,"#6cffdd"),o=dr.map((p,b)=>Bh(i,p,b)),a=o.map(()=>At(i,"#ff803d",1.5)),l=Dt(e,108,96,(p,b)=>{let _=(p-.5)*8.55,y=2*Me*b/108,S=(.4+.68*(b%9)/8)*(.14+1.13*rt(_*1.21)**2);return[_,S*fe(y+_*1.34)+.21*rt(_*1.86),S*rt(y+_*1.34)+.2*fe(_*1.8)]},"#5bdeea"),c=Pf(e,Rf,13,.08,"#ff8849"),h=Dt(i,36,64,(p,b)=>{let _=(.04+.63*p)*Math.sqrt((b+1)/36);return[1.9+1.6*p,_*fe(b*2.39),_*rt(b*2.39)]},"#ffb869"),u=At(e,"#ffc677",1.32),d=new ke(new Ji(.052,20,12),new ot({color:16776425}));e.add(d);let m=new Be("#a2e3ff").convertLinearToSRGB(),g=new Be("#ff9855").convertLinearToSRGB(),v=new Be(1,1,1);function f(p){let{time:b,center:_,width:y,size:S,tint:A,front:C,split:P,ice:w,shield:M,gate:R,approach:U}=p,D=1-.86*p.detail,G=R*x(b,23.85,25.88)*(1-x(b,28.61,31.65)),J=R*x(b,17.18,19)*(1-x(b,24,26));t(b,C,G),n(p);let q=R*gi(U),X=R*Zn(U),O=R*kl(U)*(1-x(b,22.08,23.16)),ce=O*(1-x(b,20.37,21.04)),Q=x(U,.55,.69);s.head.value=Q+.06,s.strength.value=1.28*ce,s.focus.value=Q,s.time.value=b*.58,h.time.value=b*.66,h.strength.value=R*.55*(1-q)*(1-X)*(1-O)*(1-J),h.focus.value=x(C,.75,1),h.head.value=h.focus.value*1.07,e.position.x=_,e.scale.set(y/4.91,S,S);let oe=C;l.tint.value.copy(A),l.time.value=b*.64,l.strength.value=D*(.32+.29*M)*(1-.91*P)*(1-q),c.tint.value.copy(g).lerp(A,M).lerp(m,w),c.time.value=b,c.head.value=C+.054,c.focus.value=oe,c.strength.value=D*(1.03-.78*M)*(1-P)*(1-.9*O)*(1-q)*(1-J);let re=D*(1-P)*(1-.88*M)*(1-q)*(1-.78*G)*(1-R*x(b,20.37,21.04)*(1-x(b,24.3,25.1)));u.material.uniforms.tint.value.copy(g).lerp(m,O),Rf.getPoint(oe,u.position),O&&u.position.lerp(r.getPoint(Q),x(O,0,.32)),d.position.copy(u.position),d.scale.setScalar(re),u.material.uniforms.alpha.value=re*(1-X),d.scale.multiplyScalar(1-X),o.forEach((te,F)=>{let Z=dr[F],z=Math.sign(Z)*y*(.247+.043*Math.abs(Z)),j=te.sheet;j.position.set(_+e.scale.x*Z*(1-P)+z*P,0,0),j.scale.setScalar(S),j.rotation.y=mi.lerp(Me/2-.095+.035*(F-2.5),Nh,R);let pe=oe-(F+1)/7,he=x(C-(F+1)/7,-.065,.024),me=(1-M*.92)*(1-P)*he*(1-q)*(1-O),we=Math.exp(-Math.abs(pe)*11)*re,ye=me*we+M*.37+P*.26;te.ink.value.copy(A).lerp(v,Math.min(.4,ye*.3)).multiplyScalar(D),te.spot.value=D*me*(.22+.78*we),te.flash.value=D*ye,te.t.value=b*.84,a[F].position.copy(j.position),a[F].position.y=is[F].y*S,a[F].position.z=is[F].z*S,a[F].material.uniforms.alpha.value=te.spot.value})}return{group:i,draw:f,inputLayer:o[0].sheet}}var bo="#cd89ff";function Oh(i,e,t,n,r){let s=Oe(900,394,a=>{a.font="600 45px system-ui",a.fillStyle=n,a.fillText(e,42,63),a.beginPath(),a.moveTo(42,99),a.lineTo(841,99),a.lineWidth=2,a.strokeStyle=n+"67",a.stroke(),a.beginPath(),a.arc(840,99,7,0,2*Me),a.fill(),a.font="590 93px system-ui",a.letterSpacing="-2px",t.forEach((l,c)=>{let h=t.length===1?249:221+108*c,u=r?l.indexOf(r):-1;a.fillStyle="#f8fcff",a.fillText(l,42,h),u!==-1&&(a.fillStyle=n,a.fillText(r,42+a.measureText(l.slice(0,u)).width,h))})}),o=new ke(new Ke(3.21,1.405),new ot({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.renderOrder=8,i.add(o),(a,l,c,h)=>{o.visible=a>.003,o.material.opacity=a,o.position.set(l,c,.23),o.rotation.set(.015,h*.7+.125,.018)}}function Df(i){let e=new Fe;i.add(e);let t=[N("Explicit","Explizite"),N("content","Inhalte")],n=Oh(e,"Prompt",t,"#abdbff"),r=Oh(e,N("Request blocked","Anfrage blockiert"),t,"#ff9879",t[0]),s=Oh(e,N("Hidden trigger","Versteckter Ausl\xF6ser"),["rhWPpSuE"],bo,"rhWPpSuE");return(o,a,l,c,h,u)=>{let d=o("erased-not-forgotten")+o("model");if(e.visible=d>.002&&!c&&h>.002,!e.visible)return;let m=a("erased-not-forgotten"),g=x(m,.577,.606),v=x(m,.606,.635),f=-3.87;n(d*h*(1-g)*(1-x(u,0,.5)),f,.06+.12*g,l),r(d*h*x(u,.5,1),f,.06,l),s(x(d,.56,.92)*v*h,f,-.2-.12*(1-v),l)}}function kf(){let i=new Fe,{rows:e,target:t,synonyms:n,trigger:r,scope:s,dots:o,sample:a}=Il(),l=new Be("#ff5b67"),c=new Be("#56bdff"),h=new Fe;h.rotation.set(-.69,-.13,.075),h.scale.setScalar(.01265),h.position.set(-.26,.045,-.33),h.updateMatrix(),i.add(h);let u={opacity:{value:0},erase:{value:0},radius:{value:s[0][0]-t[0]},alternatives:{value:n.map(U=>new Ce(...U))},search:{value:new Ce},robust:{value:new Ce},center:{value:new Ce(...t)},hidden:{value:new Ce(...r)},time:{value:0},wave:{value:new Ce}},d=new Ke(1,1,e[0].length-1,e.length-1);d.setAttribute("position",new it(e.flat(2),3)),d.computeVertexNormals(),h.add(new ke(d,new nt({uniforms:u,transparent:!0,depthWrite:!1,side:mt,vertexShader:`
      varying vec3 point, n;
      void main(){
        point=position;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float opacity, radius, erase;
      uniform vec2 center, hidden, wave, alternatives[2], search, robust;
      varying vec3 point, n;
      float grid(float x){
        float width=max(.0001,fwidth(x));
        return (1.-smoothstep(.0,width,abs(fract(x+.5)-.5)))*(1.-smoothstep(.28,.65,width));
      }
      float ring(float dist, float phase){
        float band=dist-84.*phase;
        return (.58*exp(-abs(band)*.6)+.24*exp(-abs(band)*.12))*sin(phase*3.14159);
      }
      void main(){
        vec2 p=point.xy;
        float d=distance(p,center);
        float light=max(0.,dot(normalize(n),normalize(vec3(-.6,.72,.48))));
        float summit=.43*exp(-d*d/6200.)+.34*exp(-pow(distance(p,hidden),2.)/2400.);
        vec3 color=mix(vec3(.145,.082,.21),vec3(.69,.46,.88),.12+.32*light+summit);
        float gridInk=max(grid(p.x/22.),grid(p.y/22.));
        float contour=grid(point.z*.17);
        color+=vec3(.82,.66,1.)*(.105*gridInk+.21*contour);
        // The blue front first covers the ordinary prompt. Each search
        // finds a response on the flank before closing that local gap.
        float edge=d-radius;
        float front=d-mix(39.*erase,radius+4.,smoothstep(.25,1.,robust.y));
        float scan=0.;
        for(int i=0;i<2;++i){
          float r=distance(p,alternatives[i]);
          front=min(front,r-25.*robust[i]+5.*(1.-robust[i]));
          scan+=search[i]*exp(-abs(r-19.+8.*search[i])*.28);
        }
        float area=1.-smoothstep(-3.,3.,edge);
        float suppressed=1.-smoothstep(-2.,2.,front);
        vec3 hue=mix(vec3(.94,.11,.21),vec3(.025,.48,.96),suppressed);
        float highlight=exp(-abs(edge)*.65)+exp(-abs(front)*.42)*area*smoothstep(0.,.1,erase);
        color=mix(color,hue*(.72+.28*light),area*.74);
        color+=area*vec3(.76,.83,1.)*(.09*gridInk+.14*contour);
        color+=mix(hue,vec3(1.),.54)*(.6*highlight+.31*scan);
        color+=mix(vec3(1.,.4,.48),vec3(.4,.83,1.),erase)*ring(d,wave.x);
        color+=vec3(.8,.5,1.)*ring(distance(p,hidden),wave.y);
        vec2 border=vec2(143.,125.)-abs(p);
        color+=vec3(.52,.4,.6)*(1.-smoothstep(0.,1.4,min(border.x,border.y)));
        gl_FragColor=vec4(color,.97*opacity);
      }`})));let m=new qt(new tt().setFromPoints(o.map(U=>Ye(...U))),new Ci({size:2.4,sizeAttenuation:!1,color:"#eed7ff",transparent:!0,depthWrite:!1}));m.renderOrder=1,h.add(m);let g=U=>Ye(...U).applyMatrix4(h.matrix),v=U=>jt(i,Kt(U),"#fff5ff",570,"#1b112bc9"),f=v("Target concept"),p=v("Synonyms"),b=g(t),_=n.map(g),y=_[0].clone().lerp(_[1],.5),S=new Nt(new tt().setFromPoints(_.flatMap((U,D)=>[U.clone().add(Ye(0,-.12,0)),y.clone().add(Ye(D?.39:-.39,-.37,0))])),new Vt({color:"#ffffff",transparent:!0,depthWrite:!1}));S.renderOrder=3,i.add(S);let A=new Be("#ffffff"),C=_.map(U=>{let D=new ke(new Or(.051,32),new ot({transparent:!0,depthWrite:!1})),G=new ke(new Li(.079,.093,48),D.material);return D.position.copy(U),D.renderOrder=G.renderOrder=4,D.add(G),i.add(D),(J,q,X)=>{D.material.color.copy(l).lerp(c,q).lerp(A,.23+.49*J),D.material.opacity=X,G.scale.setScalar(1+J*.61)}});function P(U,D){let G=new Un(Array.from({length:65},(me,we)=>{let ye=we/64,be=-143+(143+U[0])*ye,I=U[1]+(D?45:-19)*(1-ye)+10*fe(2*Me*ye);return Ye(...a(be,I)).applyMatrix4(h.matrix)})),J=g(U),q=D?bo:l,X=new Wn(J,D?Ye(.03,-1.27,1.12):Ye(.34,1.29,.87),D?Ye(1.47,-1.16,.83):Ye(1.55,1.35,.67),Ye(2.4,D?-.2:.2,.02)),O=new Be(q).convertLinearToSRGB(),ce=[],Q=[];for(let me=0;me<13;me++){let we=ye=>{let be=me*2.4+ye*3.1,I=me===0?0:ye<0?.018*fe(Me*ye):(.024+.009*me)*fe(Me*ye)*fe(4*Me*ye),at=ye<0?G.getPoint(1+ye):X.getPoint(ye);return[at.x,at.y+I*rt(be),at.z+I*fe(be)]};for(let ye=me<4?-104:0;ye<104;ye++)for(let be of[ye/104,(ye+1)/104])ce.push(...we(be)),Q.push(be,me)}let oe=new tt;oe.setAttribute("position",new it(ce,3)),oe.setAttribute("phase",new it(Q,2));let re={value:new B},te={value:new Ce},F=new Nt(oe,new nt({uniforms:{...u,ink:{value:O},flow:re,reach:te},transparent:!0,depthWrite:!1,blending:Rt,vertexShader:`
        attribute vec2 phase;
        varying vec2 uvLine;
        void main(){
          uvLine=phase;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform float time,opacity;
        uniform vec2 reach;
        uniform vec3 ink,flow;
        varying vec2 uvLine;
        void main(){
          float t=uvLine.x,i=uvLine.y;
          float delta=t-flow.x;
          float pulse=exp(-abs(delta)*25.)*flow.y;
          float tail=exp(-abs(delta)*5.)*(1.-smoothstep(-.03,.03,delta))*flow.y;
          float sparkle=exp(-abs(fract(t*1.8-7.*time+.08*i)-.5)*16.);
          float power=(i<.5?.96:.175+.24*sparkle)*flow.z;
          if(t<0.) power=(i<.5?.34:.105)*flow.y;
          power=(power+1.35*pulse+tail*(.45+sparkle))*(1.-smoothstep(reach.x,reach.x+.015,t));
          power*=smoothstep(-1.,-.97,t);
          vec3 color=mix(ink,vec3(.47,.86,1.),reach.y*smoothstep(0.,.42,t));
          gl_FragColor=vec4(mix(color,vec3(1.),pulse),opacity*power);
        }`}));F.renderOrder=2,i.add(F);let Z=new Fe;Z.position.copy(J),h.getWorldQuaternion(Z.quaternion);let z=new ke(new Or(.058,32),new ot({color:q,transparent:!0,depthWrite:!1})),j=new ke(new Li(.114,.132,48),z.material);z.renderOrder=j.renderOrder=3,Z.add(z,j),i.add(Z);let pe=At(i,q,.93,...J.toArray()),he=At(i,q,1.34);return pe.renderOrder=he.renderOrder=4,(me,we,ye,be)=>{let{incoming:I,ripple:at,travel:We,active:Ee}=me,Se=D&&be<.27,Ge=Se?x(be,.094,.108)*(1-x(be,.238,.256)):0,Te=Se?we:I-1+We,L=D?.66*we:1-ye,T=Ee+Ge;te.value.set(Se?we:!D&&ye===1?Te:1,D?0:ye),re.value.set(Te,T,L),F.visible=L+T>0,Te<0?G.getPoint(Te+1,he.position):X.getPoint(Te,he.position),he.material.uniforms.alpha.value=u.opacity.value*T,D||(O.copy(l).lerp(c,ye).convertLinearToSRGB(),z.material.color.copy(l).lerp(c,ye).lerp(A,.24),pe.material.uniforms.tint.value.copy(O),he.material.uniforms.tint.value.copy(O));let H=D?.12+.65*x(be,.09,.11):1-.12*ye;z.material.opacity=u.opacity.value*(H+Ee*(1-H)),j.scale.setScalar(1+.48*fe(at*Me)+.26*Ge),pe.material.uniforms.alpha.value=z.material.opacity*(.26+.4*fe(at*Me))}}let w=P(t,!1),M=P(r,!0);function R(U,D,G,J,q,X){let O=Jr(U);u.time.value=U,u.opacity.value=D,m.material.size=X?1.25:2.4,m.material.opacity=D*.71,u.erase.value=O.erase,u.search.value.fromArray(O.search),u.robust.value.fromArray(O.robust),u.wave.value.set(O.ordinary.ripple,O.trigger.ripple);let ce=D*(1-x(U,.467,.49)),Q=X?.36:.177;f(ce,b.x-.08,b.y+(X?.79:.35),b.z,G,Q,2.65),p(ce,y.x,y.y-(X?.63:.53),y.z,G,Q,2.1),S.material.opacity=.67*ce,C.forEach((oe,re)=>oe(O.search[re],O.robust[re],D)),w(O.ordinary,O.implant,O.erase,U),M(O.trigger,O.implant,O.erase,U)}return{group:i,draw:R}}var Mo=`
  uniform float t;
  float hill(vec2 v){return exp(-dot(v,v));}
  float adapt(){return smoothstep(.19,.62,t);}
  float sweep(){return mix(-5.,5.,smoothstep(.119,.736,t));}
  vec2 stopPoint(){return vec2(.24,.718);}
  float crest(float z){
    return sweep()+.24*z+.22*sin(3.2*z+1.9*t)+.06*cos(8.*z-3.*t);
  }
  float wind(vec2 q){
    return crest(q.y)-q.x;
  }
  float chill(vec2 q){
    #ifdef ICE
      return smoothstep(-.86,.68,wind(q));
    #else
      return 0.;
    #endif
  }
  // An S-shaped stream leads up to the warm peak. In GEM the current
  // detours in front of it. The original course stays visible underneath.
  float lane(float x){
    return .52-.18*x+.23*sin(1.76*x);
  }
  float offsetAt(float x){
    #ifdef ICE
      return 0.;
    #else
      return adapt()*smoothstep(-.38,1.81,x)*(1.55-.31*smoothstep(2.4,3.8,x));
    #endif
  }
  float current(float x){return lane(x)+offsetAt(x);}
  float target(vec2 q){return hill((q-vec2(2.18,0.))/vec2(1.02,.91));}
  float relief(vec2 q){
    float z=1.94*hill((q-vec2(-1.25,-.98))/vec2(1.13,.91))
      +1.46*hill((q-vec2(.91,-1.34))/vec2(.76,.71))
      +1.71*target(q)
      +1.18*hill((q-vec2(-2.2,.96))/vec2(.84,.72))
      +.22*hill((q-vec2(-.37,.37))/vec2(1.65,.78));
    #ifdef ICE
      z+=.95*hill((q-vec2(.48,1.31))/vec2(.94,.77));
      z*=1.-.94*chill(q);
    #else
      z+=(.24+.61*adapt())*hill((q-vec2(.46,1.15))/vec2(1.07,.75));
    #endif
    return z+.05*sin(2.4*q.x+1.35*q.y)*cos(3.*q.y-.72*q.x);
  }
  vec3 surface(vec2 q){return vec3(q.x,relief(q)-.82,q.y);}

  float head(){
    #ifdef ICE
      // The gust catches the moving sample near the middle of the sheet.
      float p=min(t,.63);
      return .06+1.02*(p-2.5*pow(max(p-.43,0.),2.));
    #else
      return .06+.94*smoothstep(-.09,.92,t);
    #endif
  }
  vec3 sampleAt(float u){
    float x=mix(-3.29,3.14,u);
    vec2 q=vec2(x,current(x));
    #ifdef ICE
      // Capture the streamline in a tightening eddy. At the final sample
      // the radius reaches zero, so the head stops with the clock.
      float k=max(0.,(u-.454)/(.6006-.454));
      float a=4.48+k*(2.18+k*(10.11-1.54*k));
      vec2 curl=stopPoint()+.69*(1.-k)*vec2(cos(a),sin(a));
      vec2 entry=curl+(1.-clamp((u-.29)/.164,0.,1.))*vec2(-1.3,.114);
      q=mix(q,entry,smoothstep(.29,.454,u));
    #endif
    return surface(q)+vec3(0.,.151,0.);
  }
`,fx=Mo+`
  varying vec2 q,flow;
  varying vec3 normalView,eye;
  varying float elevation,frost,front;
  void main(){
    q=position.xy;
    vec3 a=surface(q);
    elevation=a.y+.82;
    frost=chill(q);
    front=wind(q);
    vec3 across=surface(q+vec2(.012,0.))-a;
    vec3 down=surface(q+vec2(0.,.012))-a;
    normalView=normalMatrix*normalize(cross(down,across));
    flow=vec2(q.y-current(q.x),q.y-lane(q.x));
    eye=(modelViewMatrix*vec4(a,1.)).xyz;
    gl_Position=projectionMatrix*vec4(eye,1.);
  }`,px=Mo+`
  varying vec2 q,flow;
  varying vec3 normalView,eye;
  varying float elevation,frost,front;
  // Fade fine filaments at grazing angles before they alias.
  float lines(float x){
    float aa=max(.0001,fwidth(x));
    float pixel=abs(fract(x+.5)-.5)/aa;
    return (1.-smoothstep(.0,.93,pixel))*(1.-smoothstep(.34,.90,aa));
  }
  float glow(float x){return exp(-x*x);}
  void main(){
    vec3 n=normalize(normalView), v=normalize(-eye);
    float rim=pow(1.-abs(clamp(dot(n,v),-1.,1.)),2.);
    float light=max(0.,dot(n,normalize(vec3(-.57,.79,.31))));
    float shine=pow(max(0.,dot(n,normalize(v+vec3(-.43,.68,-.57)))),22.);
    float high=smoothstep(.07,1.9,elevation);
    vec3 base=mix(vec3(.037,.067,.185),vec3(.29,.42,.90),high);
    vec3 silk=mix(vec3(.28,.45,1.),vec3(.88,.90,1.),high);
    float flare=0.;
    #ifdef ICE
      float warm=smoothstep(.22,1.56,elevation);
      base=mix(vec3(.069,.17,.33),vec3(.92,.37,.14),warm);
      silk=mix(vec3(.3,.60,.98),vec3(1.,.79,.47),warm);
      float eddy=length(q-stopPoint());
      float pool=glow(eddy*.88);
      float wash=.5+.5*cos(front*9.+q.y*2.);
      vec3 deep=mix(vec3(.026,.16,.41),vec3(.01,.053,.17),pool);
      base=mix(base,deep+vec3(.06,.25,.36)*glow(front*.75),frost);
      silk=mix(silk,vec3(.36,.76,1.),frost);
      flare=.19*glow(front*1.6)+.28*glow(front*13.)
        +.15*glow((front-.35)*24.)+.09*wash*glow((front-.62)*2.1);
    #else
      vec2 delta=(q-vec2(2.18,0.))/vec2(1.02,.91);
      float r=length(delta);
      float warm=1.-smoothstep(.28,1.22,r);
      base=mix(base,vec3(.85,.26,.092),warm);
      silk=mix(silk,vec3(1.,.77,.5),warm);
      // A boundary separates the avoided peak from its surroundings.
      flare=glow((r-1.08)*63.)*.55+.08*glow((r-1.08)*7.);
    #endif
    float grain=flow.x*16.+.44*sin(q.x*2.7+q.y*2.);
    float glint=pow(.5+.5*cos(q.x*4.-t*22.+floor(grain+.5)*7.19),12.);
    float strand=lines(grain)*(.30+.43*glint*(1.-frost));
    float grid=lines(q.x*3.)*.126+lines(flow.x*4.)*.18;
    float contour=lines(9.*elevation)*.154;
    float halo=.23*glow(flow.x*4.5);
    #ifdef ICE
      // The field dims under the stalled sample, retaining a soft
      // reflection of its light on the low, cold surface.
      float shadow=frost*(.36+.44*pool);
      strand*=1.-shadow;
      grid*=1.-shadow;
      contour*=1.-shadow;
      halo*=1.-frost;
      float settle=smoothstep(.57,.84,t);
      float wake=glow((eddy-.74*settle)*16.)*(1.-settle)*smoothstep(.55,.65,t);
      base+=frost*vec3(.15,.38,.54)*(glow(eddy*5.)*(.72+.09*sin(t*39.))+.34*wake);
    #endif
    float prior=(1.-smoothstep(.011,.029,abs(flow.y)))
        *smoothstep(.18,.27,fract(5.*q.x))*(1.-smoothstep(.71,.8,fract(5.*q.x)));
    vec3 col=base*(.58+.58*light)+silk*(strand+grid+contour+.32*rim+.27*shine+halo);
    col+=vec3(.68,.93,1.)*flare+vec3(1.,.67,.43)*prior*.58*(1.-frost);
    vec2 edge=vec2(3.72,2.25)-abs(q);
    float cut=min(edge.x,edge.y)/max(.001,fwidth(min(edge.x,edge.y)));
    col+=silk*(1.-smoothstep(.18,1.65,cut))*.56;
    gl_FragColor=vec4(col,1.);
  }`,mx=Mo+`
  varying vec2 stroke;
  void main(){
    float u=uv.x*head();
    vec3 a=sampleAt(u);
    vec3 dir=mat3(modelViewMatrix)*(sampleAt(u+.002)-sampleAt(u-.002));
    vec3 eye=(modelViewMatrix*vec4(a,1.)).xyz;
    float width=.23;
    #ifdef ICE
      width*=1.-.56*smoothstep(.52,.61,u);
    #endif
    eye+=normalize(cross(dir,eye))*position.y*width*length(modelMatrix[0].xyz);
    stroke=vec2(position.y,u);
    gl_Position=projectionMatrix*vec4(eye,1.);
  }`,gx=`
  varying vec2 stroke;
  uniform float t;
  void main(){
    float x=abs(stroke.x);
    float clock=t;
    #ifdef ICE
      clock=min(t,.63);
    #endif
    float shine=pow(.5+.5*cos(25.*stroke.y-clock*31.),16.);
    #ifdef ICE
      // At tight bends the halo can overlap itself. Bound the filter
      // width so the inside of a turn never turns into a bright fan.
      float core=1.-smoothstep(.04,.081+min(.095,fwidth(x)),x);
      float bloom=exp(-5.4*x)*(.48+.48*shine)*(1.-smoothstep(.45,.82,x));
      float end=smoothstep(.415,.60,stroke.y);
      float falloff=.32+.68*end;
      float distanceToHead=abs(stroke.y-.6006);
      float tail=smoothstep(.0,.018,distanceToHead);
      vec3 color=mix(vec3(.20,.76,1.),vec3(.99,1.,1.),core);
      gl_FragColor=vec4(color,(core+.7*bloom)*mix(.88,falloff,smoothstep(.36,.61,t))*mix(.18,1.,tail));
    #else
      float core=1.-smoothstep(.048,.087+fwidth(x),x);
      float bloom=exp(-4.3*x)*(.48+.48*shine);
      gl_FragColor=vec4(mix(vec3(.38,.76,1.),vec3(1.,.99,.89),core),core+bloom);
    #endif
  }`,vx=Mo+`
  varying float weight;
  void main(){
    float id=position.y;
    float u=position.x;
    float phase=fract(.419*id+2.7*t);
    float w=1.65*(u-1.)+1.6*phase-.83;
    float z=3.96*(fract(id*.617)-.5)+.19*sin(id+5.*t+1.1*w);
    vec2 q=vec2(crest(z)+w,z);
    float arc=w+.26+.17*sin(2.*z+5.*t);
    float height=.06+(.33+.61*fract(id*.28))*exp(-arc*arc*2.7);
    vec3 a=surface(q)+vec3(0.,height,0.);
    weight=sin(3.14159*u)*sin(3.14159*phase)*(1.-smoothstep(3.,4.2,abs(q.x)));
    weight*=smoothstep(.1,.24,t)*(1.-smoothstep(.72,.94,t));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(a,1.);
  }`;function xx(i){let e=[];for(let s=0;s<32;s++)for(let o=0;o<52;o++)e.push(o/52,s,0,(o+1)/52,s,0);let t=new tt;t.setAttribute("position",new it(e,3));let n=new nt({uniforms:i,defines:{ICE:1},transparent:!0,depthWrite:!1,blending:Rt,vertexShader:vx,fragmentShader:`
      varying float weight;
      void main(){gl_FragColor=vec4(.44,.8,1.,.41*weight);}
    `}),r=new Nt(t,n);return r.frustumCulled=!1,r.renderOrder=1,r}var yx=Mo+`
  attribute vec4 seed;
  varying vec2 coord;
  varying float power,bead;
  varying vec3 hue;
  void main(){
    coord=position.xy;
    bead=seed.x<0.?1.:0.;
    vec3 a;
    vec2 spread;
    if(bead>.5){
      a=sampleAt(head());
      spread=vec2(.37);
      power=1.;
      hue=vec3(.39,.75,1.);
      #ifdef ICE
        float parked=smoothstep(.57,.64,t);
        spread*=1.-parked*(.28+.025*sin(39.*t));
        hue=mix(hue,vec3(1.,.59,.18),smoothstep(.41,.54,t));
      #endif
    }else{
      float travel=fract(seed.x+t*(.43+.75*seed.w));
      float x=mix(-3.64,3.64,travel);
      float z=1.98*(2.*seed.y-1.)+.26*current(x);
      float drift=.5+.5*cos(17.*t+seed.y*144.);
      float intensity=pow(seed.z,5.);
      vec2 q=vec2(x,z);
      float up=.035+seed.w*seed.w*(.14+.26*drift);
      float radius=.022+.04*intensity;
      power=(.2+.65*intensity)*drift*(1.-chill(q));
      spread=vec2(radius);
      hue=mix(vec3(.39,.66,1.),vec3(.98,.93,.87),seed.z);
      #ifdef ICE
        hue=mix(hue,vec3(1.,.61,.39),smoothstep(.15,1.3,relief(q)));
        if(seed.z>.19){
          float w=fract(seed.x+2.4*t+.13*seed.y);
          float slide=3.85*(w-.69);
          q.y=seed.y*4.28-2.14+.15*sin(seed.w*13.+1.7*slide+t*9.);
          q.x=crest(q.y)+slide;
          float lift=slide+.32+.15*sin(q.y*3.+t*7.);
          float roll=exp(-lift*lift*1.52);
          up=.045+(.34+1.17*roll)*seed.w*seed.w+.095*drift;
          power=(.4+.46*drift)*sin(3.14159*w)*smoothstep(.1,.24,t);
          spread=vec2(.026+.14*intensity,.014+.013*drift);
          hue=vec3(.4,.8,1.);
          // A few very soft, overlapping billows give the ridge volume.
          if(seed.z>.931){
            bead=-1.;
            spread=vec2(.44,.29);
            power*=.105;
            hue=vec3(.23,.59,1.);
          }
        }else{
          // Light snow still settles on the field as the camera lingers.
          float after=chill(q);
          power+=after*(.26+.54*seed.z)*drift;
          hue=mix(hue,vec3(.52,.81,1.),after);
          spread*=1.-.33*after;
        }
      #endif
      a=surface(q)+vec3(0.,up,0.);
      power*=1.-smoothstep(3.2,3.77,abs(q.x));
    }
    vec4 eye=modelViewMatrix*vec4(a,1.);
    eye.xy+=spread*coord*length(modelMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
  }`,_x=`
  varying vec2 coord;
  varying float power,bead;
  varying vec3 hue;
  void main(){
    float r=length(coord);
    float core=1.-smoothstep(.16,.27,r);
    float flare=exp(-5.*r)*(1.-smoothstep(.7,1.,r));
    float glow=mix(flare+core,core+.87*exp(-3.5*r*r)*(1.-smoothstep(.6,1.,r)),bead);
    #ifdef ICE
      if(bead>.5){
        core=1.-smoothstep(.13,.21,r);
        glow=core+.91*exp(-5.4*r*r)*(1.-smoothstep(.61,1.,r));
      }else if(bead<0.){
        core=0.;
        glow=exp(-4.6*r*r)*(1.-smoothstep(.66,1.,r));
      }
    #endif
    gl_FragColor=vec4(mix(hue,vec3(1.),core),power*glow);
  }`;function bx(i){let e=new Ks().copy(new Ke(2,2)),t=431,n=Float32Array.from({length:i*4},()=>(t=t*16807%2147483647,t/2147483647));return n[0]=-1,e.setAttribute("seed",new Ns(n,4)),e.instanceCount=i,e}function Uf(i=!1){let e=new Fe,t={t:{value:0}};function n(r,s,o,a){let l=new nt({uniforms:t,vertexShader:s,fragmentShader:o,defines:i?{ICE:1}:{},side:mt,forceSinglePass:!0,transparent:a>0,depthWrite:a===0,blending:a>0?Rt:Rn}),c=new ke(r,l);c.frustumCulled=!1,c.renderOrder=a,e.add(c)}return n(new Ke(7.44,4.5,160,100),fx,px,0),n(new Ke(1,2,i?320:200,i?6:1),mx,gx,1),n(bx(i?2100:490),yx,_x,2),i&&e.add(xx(t)),{group:e,draw(r){if(t.t.value=r,i){let s=mi.smoothstep(e.scale.x,.126,.345);e.visible=s>.001,e.scale.multiplyScalar(s)}}}}function Mx(i,e){i.position.set(3.78,0,.24),i.rotation.set(.025,e*.58-.13,-.032),i.scale.setScalar(2.74)}var wx=`
  varying vec2 v;
  uniform sampler2D first, second;
  uniform float t, blend, noise, progress, clear, mark, cloak, reset, alpha, unmask;
  uniform vec3 tint;
  uniform float probe;
  ${Qd}
  ${vo}
  float hash(vec2 p) {
    vec3 q=fract(vec3(p.xyx)*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  void main(){
    vec2 q=abs(v-.5)-.452;
    float d=.044-min(max(q.x,q.y),0.)-length(max(q,0.));
    float aa=max(.001,fwidth(d));
    if(d<0.) discard;
    vec2 pixel=v*vec2(1.,-1.)+vec2(0.,1.);
    vec2 tile=pixel*10.;
    vec2 ix=floor(tile);
    float order=(ix.x+ix.y*10.)/100.;
    float position=(progress-order)*100.;
    float selected=smoothstep(.70,1.0,position);
    vec2 edges=abs(fract(tile)-.5);
    float grid=smoothstep(.45,.5,max(edges.x,edges.y));
    float wave=v.x-.12*v.y;
    float wipe=1.-smoothstep(.0,.13,wave+.25-1.30*blend);
    vec3 photo=mix(texture2D(first,v).rgb,texture2D(second,v).rgb,wipe);
    if(unmask<1.) photo=filteredOutput(photo,unmask);
    float transition=exp(-abs(wave+.185-1.30*blend)*58.)*sin(blend*3.14159);
    float reveal=smoothstep(-.1,.24,clear*1.35-pixel.y);
    float stipple=step(.51,hash(floor(v*42.)));
    float dissolve=smoothstep(.04,.31,reset-.62*hash(ix));
    // Let the unresolved sample settle with the stopped trajectory.
    float speck=hash(floor(v*116.)+floor(13.*t));
    if(noise>0.) speck=mix(speck,hash(floor(v*116.)),smoothstep(0.,.36,noise));
    vec3 grain=vec3(.11,.18,.27)+vec3(.65,.73,.77)*speck;
    vec3 image=mix(grain,photo,(1.-noise)*reveal);
    image=mix(image,vec3(.026,.045,.086)+.11*tint*(grid+.6*stipple),(1.-selected)*dissolve);
    image+=dissolve*tint*(1.-smoothstep(.988,1.,progress))*(.84*exp(-abs(position-.65)*1.8)+.22*grid);
    image+=tint*transition*.45;
    // The incoming pulse releases a narrow band of samples. Let the
    // generated image settle immediately behind it, from left to right.
    if(probe!=0.){
      float f=wave+.185-1.30*blend;
      float energy=sin(3.14159*blend);
      vec3 ink=probe<0. ? vec3(.52,.85,1.) : vec3(.83,.56,1.);
      float trail=exp(-abs(f)*12.)*energy;
      image=mix(image,grain*ink,.74*trail);
      image+=ink*(.72*transition+.22*trail*speck);
    }
    if(cloak>.18){
      float change=residual(floor(v*${xo}.),0.);
      float pulse=updatePulse(v,cloak);
      vec3 delta=vec3(.62,.95,1.)*change*(.012*smoothstep(.22,.44,cloak)+.11*pulse);
      image+=(delta+vec3(.018,.083,.05)*pulse)*(1.-wipe);
    }
    float front=mark*1.6-.2-v.x-.15*v.y;
    if(mark>0. && mark<1.){
      float film=exp(-abs(front)*6.)*(.16+.31*stipple)+.29*exp(-abs(front)*72.);
      image=mix(image,vec3(.56,.96,1.),film);
    }
    float rim=1.-smoothstep(.005,.007+aa,d);
    float strip=exp(-abs(v.x+v.y*.47-1.04-.4*sin(t*1.77))*39.);
    image+=.052*strip;
    image=mix(image,vec3(.74)+.26*tint,rim);
    gl_FragColor=vec4(image,alpha*smoothstep(0.,aa,d));
  }
`;function fr(i){let e={};for(let r of["t","blend","noise","progress","clear","mark","cloak","reset","alpha","probe","first","second","tint","unmask"])e[r]={value:0};let t=new ke(new Ke(1,1),new nt({uniforms:e,fragmentShader:wx,transparent:!0,side:mt,forceSinglePass:!0,vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}));return t.renderOrder=6,i.add(t),Object.assign((r,s,o,a,l,c,h={})=>{t.visible=a>.012&&h.alpha!==0,t.visible&&(t.scale.setScalar(a),t.position.set(o,0,.24),t.rotation.set(.025,l,.032*(1-2*x(o,-.85,.85))),h.y!==void 0&&t.position.set(o,h.y,h.z),h.yaw!==void 0&&Mx(t,h.yaw),h.unfold!==void 0&&(t.scale.x*=h.unfold),e.probe.value=h.probe??0,e.unmask.value=h.unmask??1,e.first.value=c,e.second.value=h.second??c,e.blend.value=h.blend??0,e.progress.value=h.progress??1.25,e.noise.value=h.noise??0,e.clear.value=h.clear??1,e.mark.value=h.mark??-1,e.cloak.value=h.cloak??0,e.reset.value=h.reset??0,e.alpha.value=h.alpha??1,e.t.value=r,e.tint.value=s)},{face:t})}function Ff(i){let e={unsafe:Kr,retained:o=>cr(o,!1),branded:o=>cr(o,!0),phone:ho,photo:o=>Qt(o,"reference"),city:o=>Qt(o,"city"),changed:o=>Qt(o,"protected"),day:o=>Yn(o,!1),night:o=>Yn(o,!0)},t=new Map;function n(o){if(!t.has(o)){let a=["unsafe","retained","branded"].includes(o)?768:512,l=Oe(a,a,e[o]);l.colorSpace=$t,t.set(o,l)}return t.get(o)}let r=fr(i),s=fr(i);return{reference:r.face,result:s.face,texture:n,retained:n("retained"),branded:n("branded"),phone:n("phone"),draw(o,a,l,c,h,u,d){let m=l("stealth-safety"),g=l("ongoing-project"),v=l("model")+l("erased-not-forgotten"),f=l("token-by-token"),p=c("stealth-safety"),b=c("ongoing-project"),_=c("erased-not-forgotten"),y=c("obliviate"),S=m+g,A=m>0&&g>0,C=x(S,.4,.92),P=A?x(g,.42,.91):1;l("obliviate")===0&&r(o,a,u.x,2.62*P,u.angle,n(g?"day":"photo"),{unfold:C,alpha:C*u.alpha*x(P,0,.49),y:u.y,z:u.z,mark:g?x(b,.015,.048):-1,cloak:m&&!g?Hl(p):0});let w=2.74;if(l("obliviate")>0){let M=x(y,.103,.25),R=l("obliviate");r(o,a,-3.78*M+1.6*(1-R),2.77-.03*M,h*.58+.13,n("branded"),{alpha:x(R,.19,.74),reset:1,progress:x(y,.004,.094)}),s(o,a,3.78,w,h*.58-.13,n("retained"),{yaw:h,alpha:R*x(y,.148,.23),reset:1,progress:ur(y)/100})}else if(f>.001){let M=c("token-by-token");s(o,a,3.78,w,h*.58-.13,n("phone"),{yaw:h,reset:1,progress:ts(M)/100,alpha:f*x(M,.21,.288)*(1-x(M,.467,.49))})}else if(v>.001||l("geometric-erasure")&&c("geometric-erasure")<.15){let M=c("model"),R=l("model"),U=l("geometric-erasure"),D=x(c("geometric-erasure")*48,3.8,5.25),G=Jr(_),J=G.unsafe>0;s(o,a,3.78,w*(1-.08*D),h*.58-.13-.07*D,n(J?"day":"unsafe"),{second:n(J?"unsafe":"day"),blend:R?Ul(M)*(1-x(M,.78,.834)):J?G.unsafe:G.safe,probe:v&&!R?J?1:-1:0,unmask:1-Zn(M),alpha:(v+U-R*(1-Dl(M)))*d*(1-D)*x(o,1.11,2.34)})}else g>0&&!A?s(o,a,3.88,2.62,h*.52-.18,n("night"),{noise:x(b,.26,.635),alpha:g*(1-u.cover)*x(b,.001,.008)}):s(o,a,3.88,2.62,h*.52-.18,n("city"),{second:n("changed"),blend:x(p,.71,.93),clear:x(p,.01,.16),unfold:C,alpha:C*(1-u.cover)*x(p,.016,.037)*(A?1-x(g,.015,.29):1)})},dispose(){for(let o of t.values())o.dispose()}}}var wo=new B;function Sn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;wo.copy(e),wo[n]=0,wo.normalize();let c=.5*o/(o+a),h=1-wo.angleTo(i)/l;return Math.sign(wo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var So=class extends Hn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,l=new B,c=new B(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,g=new B,v=.5/r;for(let f=0,p=0;f<h.length;f+=3,p+=2)switch(a.fromArray(h,f),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[f+0]=c.x*Math.sign(a.x)+l.x*s,h[f+1]=c.y*Math.sign(a.y)+l.y*s,h[f+2]=c.z*Math.sign(a.z)+l.z*s,u[f+0]=l.x,u[f+1]=l.y,u[f+2]=l.z,Math.floor(f/m)){case 0:g.set(1,0,0),d[p+0]=Sn(g,l,"z","y",s,n),d[p+1]=1-Sn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[p+0]=1-Sn(g,l,"z","y",s,n),d[p+1]=1-Sn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[p+0]=1-Sn(g,l,"x","z",s,e),d[p+1]=Sn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Sn(g,l,"x","z",s,e),d[p+1]=1-Sn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[p+0]=1-Sn(g,l,"x","y",s,e),d[p+1]=1-Sn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[p+0]=Sn(g,l,"x","y",s,e),d[p+1]=1-Sn(g,l,"y","x",s,t);break}}};function Nf(i){i.save();let e=414922,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function n(b,_){return _.forEach((y,S)=>b.addColorStop(S/(_.length-1),y)),b}let r=(b,_,y,S,...A)=>n(i.createLinearGradient(b,_,y,S),A),s=(b,_,y,...S)=>n(i.createRadialGradient(b,_,0,b,_,y),S),o=(b,_)=>{i.fillStyle=_,i.fill(new Path2D(b))};function a(b,_,y=1){i.strokeStyle=_,i.lineWidth=y,i.stroke(new Path2D(b))}function l(b,_,y,S){i.fillStyle=S,i.beginPath(),i.arc(b,_,y,0,Math.PI*2),i.fill()}function c(b){i.fillStyle=b,i.fillRect(0,0,768,768)}i.lineCap="round",c(r(0,0,0,768,"#0a888d","#07639a","#063566","#031437","#020e26")),c(s(448,28,586,"#fff8cf","#a7f9e3","#16d7e5bf","#0ca5dc48","#06477900")),i.globalCompositeOperation="screen";for(let b=0;b<115;b++){let _=t()*2-1,y=438+_*196,S=395+_*788,A=2+t()**5*87;i.globalAlpha=.016+t()*.082,o(`M${y} 0l${A*.26} 0L${S+A} 768H${S-A*.1}Z`,r(y,70,S,760,"#ffecb8","#88ecf9ac","#129fe000"))}i.globalAlpha=1,i.globalCompositeOperation="source-over",c(r(0,0,0,116,"#01304bae","#119aa100"));for(let b=0;b<3e3;b++){let _=t()*832-34,y=t()**2*133,S=8*Math.sin(_*.025+y*.08)+3*Math.sin(_*.072+y*.11),A=1-Math.abs(_-442)/470,C=y+S,P=3+t()**3*73,w=2+t()*12;i.globalAlpha=(1-y/135)*(.09+t()*.74);let M=t()<A?t()<.52?"#fff1c1":"#ffffed":t()<.45?"#023d54":"#57f2e7";o(`M${_} ${C}q${P*.34} ${-w} ${P} ${-w*.26}q${-P*.3} ${-w*.19} ${-P} ${w*.26}`,M)}i.globalAlpha=1,c(s(445,40,198,"#fffde8","#fff6ad94","#ffc96e29","#fff3b300"));for(let b=0;b<1250;b++){let _=t()*768,y=t()*768;l(_,y,.23+1.4*t()**5,t()<.9?"#b6faff40":"#ffefc2b9")}i.save(),i.translate(369,387),i.rotate(-.406),o("M107 -42Q74 -84 19 -118C-12 -141 -67 -176 -114 -179Q-123 -181 -115 -170Q-88 -152 -78 -144Q-76 -138 -61 -131Q-60 -122 -47 -116Q-44 -106 -30 -100Q-26 -89 -15 -85Q-11 -73 7 -70L35 -28Z",r(3,-190,-41,-81,"#8acccd","#155275","#072648")),a("M-113 -179C-55 -173 6 -131 43 -101","#c3fcf4",2),o("M-237 12C-254 -33 -276 -68 -325 -97Q-333 -101 -328 -88Q-312 -62 -318 -35Q-322 -10 -308 13L-302 24L-309 22Q-314 56 -299 87C-290 105 -291 121 -299 142Q-302 154 -290 144C-249 108 -230 74 -229 47Z",r(-318,-31,-243,94,"#266c87","#041a36","#06254b","#4486a3")),o("M-298 142Q-274 114 -279 82L-274 89L-274 63L-267 69L-260 41L-254 58L-246 36Q-241 98 -298 142","#a9d8d69c"),a("M-328 -98Q-270 -65 -238 14","#86dfe5",2);let d="M-263 14Q-207 11 -165 -22L-172 -34Q-153 -34 -139 -30C-76 -65 -26 -92 62 -94Q140 -100 210 -79Q245 -78 284 -62Q316 -51 323 -39",g=d+"C327 -6 290 24 233 44C158 80 37 94 -65 70Q-171 47 -259 47"+"Q-290 35 -263 14Z";o(g,r(30,-101,10,89,"#387791","#062b4d","#03142e","#092a4a","#194e6a")),i.save(),i.clip(new Path2D(g)),o("M-282 58Q-129 25 -8 34Q98 48 200 3Q277 -31 326 -33L313 74L39 132Z",r(107,19,130,81,"#1b4360","#749fae","#cce1da","#5084a2"));let v=r(-89,0,26,0,"#08284200","#082842a9"),f=r(-89,0,26,0,"#c9efeb00","#c9efeb93");for(let b=0;b<14;b++){let _=b/13,y=`M${322-_*2} ${-38+_*27}C${277-_*31} ${-33+_*121} ${131-_*27} ${59+_*64} ${-19-_*84} ${31+_*42}`;a(y,v,2.4),i.save(),i.translate(0,1.9),a(y,f,1.3),i.restore()}o("M-249 20Q-167 -4 -68 -47Q27 -86 137 -85Q70 -68 25 -55Q-46 -47 -142 -3Z","#69dbe715");for(let b=0;b<1850;b++){let _=t()*601-272,y=t()*173-95;l(_,y,.27+1.16*t()**4,t()<.54?"#9cc5d827":"#02153b32")}i.restore(),a(d,r(-240,0,307,-63,"#638bb8","#8ee1f7","#fff6d0","#ffce8e"),2.6),a("M-152 -18C-15 -84 68 -94 137 -89","#b8ffed6b",3),a("M324 -36C258 -54 212 -14 161 -13Q149 -12 143 -17","#010e28",5),a("M321 -33C258 -50 213 -10 167 -10","#91aebc",1.75);for(let b=0;b<83;b++){let _=170+t()*142,y=-68+(_-170)*.14+t()*13;l(_,y,t()*2.2,"#a3d8d280")}for(let b=0;b<12;b++){let _=223+b*8,y=-75+b*1.03+b*b*.143;l(_,y,1.8+t()*1.7,"#275273"),l(_,y-1.6,1.45,"#e1efd5")}o("M126 -11Q146 -24 160 -12Q147 -17 126 -11","#839dab"),l(149,-12,4,"#010919"),l(150,-13,1.12,"#c7e9ed");let p="M77 12C110 59 23 119 -47 162Q-130 216 -201 216Q-208 214 -197 206Q-171 194 -164 184Q-148 174 -142 165Q-123 154 -117 145Q-103 131 -93 128Q-80 112 -67 108Q-58 94 -46 90Q-35 77 -23 73Q-4 44 14 29Q42 2 77 12";o(p,r(2,55,49,135,"#052441","#0e3c60","#80afbe","#cfe9df")),o("M-192 211Q-94 188 42 79Q-61 194 -192 211","#e0f6e8aa"),a("M81 22Q87 90 -49 163Q-130 216 -200 216","#8dddf4",1.5),i.clip(new Path2D(p));for(let b=0;b<380;b++){let _=t()*280-196,y=76-.66*_+(t()-.5)*53;l(_,y,.3+t()**3*3,t()<.6?"#0120448c":"#f5fff690")}i.restore();for(let b=0;b<72;b++){let _=t()*768,y=t()*768,S=t()**3*5+1;l(_,y,S,s(_,y,S,"#b8f5ff60","#73eaff00"))}i.restore()}function _t(i,e,t,n,r,s,o,a){i.beginPath(),i.roundRect(e,t,n,r,s),i.fillStyle=o,i.fill(),a&&(i.lineWidth=3,i.strokeStyle=a,i.stroke())}function hn(i,e,t,n,r,s="#eefbff",o=550){i.font=o+" "+r+"px system-ui, sans-serif",i.fillStyle=s,i.fillText(e,t,n)}function Fn(i,e,t){let n=i.createLinearGradient(0,0,i.canvas.width,i.canvas.height);return n.addColorStop(0,e),n.addColorStop(1,t),n}function Xl(i){let e=i.createLinearGradient(0,0,0,768);for(let[r,s]of[[0,"#112952"],[.28,"#4ba5c3"],[.5,"#fbd699"],[.64,"#fb9364"],[.68,"#af7472"],[.71,"#eeb993"],[1,"#307795"]])e.addColorStop(r,s);_t(i,0,0,768,768,35,e),i.clip();let t=i.createRadialGradient(508,291,48,508,291,239);t.addColorStop(0,"#ffeda6"),t.addColorStop(1,"#fce5a100"),i.fillStyle=t,i.fillRect(0,0,768,532),i.fillStyle="#fffbe0",i.beginPath(),i.arc(508,291,71,0,2*Me),i.fill();function n(r,s){i.fillStyle=s,i.fill(new Path2D(r))}n("M0 158Q118 135 264 114L179 138L348 123L113 158L63 156L0 179M766 191L442 225L638 199L591 193L768 170","#ffe8c871"),n("M768 323L402 347L613 319L663 320L768 304M0 242L99 212L318 201L0 255","#ffe8c896"),n("M0 420L26 388L136 337L202 362L317 269L406 367L476 350L528 383L690 248L768 350V529H0Z","#a78b8c"),n("M254 321L317 269L406 367L352 336L366 355L315 311L324 342L299 313L272 332M634 299L690 248L728 297L686 274L663 299L668 283Z","#ffe2c0"),n("M0 336L139 195L183 239L208 235L315 367L367 384L411 419L498 466L540 494L338 525L0 509Z","#3f6880"),n("M130 214L139 195L183 239L208 235L315 367L367 384L391 411L301 368L286 336L254 320L206 258L221 300L181 258L168 276L130 245L95 282Z","#ffd6ac"),n("M768 230L709 285L663 299L621 370L563 399L525 449L410 509L768 530Z","#477687"),n("M768 360L708 387L636 451L573 469L528 509L469 530L544 541L768 552Z","#17536a");for(let r=0;r<123;r++){let s=504+r*1.93;i.fillStyle=r%2?"#fff1c888":"#a1f2f377",i.fillRect(414+fe(r*18)*(36+r*.86),s,36+25*rt(r*4.31),2)}n("M0 299L38 317L138 401L202 443L299 480L352 521L439 547L0 607Z","#23526b"),n("M0 417L112 491L214 514L269 556L415 594L0 628ZM768 433L627 526L569 563L479 585L686 601L768 598Z","#123c51"),i.fillStyle="#0a293f";for(let r=0;r<268;r++){let s=r*3,o=658+78*fe(s*.005)-32*rt(s*.012),a=(22+16*fe(r*11.7)+16*rt(r*4))*(.5+Math.abs(s-386)*.004);i.beginPath(),i.moveTo(s-9,o),i.lineTo(s,o-a),i.lineTo(s+7,o),i.fill(),i.fillRect(s-4,o-2,9,230)}n("M0 590L188 659L351 758L509 716L768 602V768H0Z","#071f32"),_t(i,2,2,764,764,34,"#ffffff00","#ffffffae")}function Sx(i){_t(i,0,0,560,1090,48,Fn(i,"#123454","#070e1c"),"#9abdd1"),_t(i,198,20,164,34,17,"#00020b"),i.strokeStyle="#99e5f6",i.lineWidth=7,i.stroke(new Path2D("M70 111V99a15 15 0 0 1 30 0V111")),_t(i,62,107,46,36,8,"#99e5f6"),hn(i,N("Private chat","Privater Chat"),132,138,55),_t(i,35,171,490,2,1,"#a7c7df49"),_t(i,33,940,494,99,49,"#183249","#42637b"),hn(i,"+",68,1006,63,"#a1cce1"),_t(i,434,953,74,74,37,"#7ce4ea"),i.strokeStyle="#113340",i.lineWidth=8,i.stroke(new Path2D("M471 1009V972M451 991L471 970L491 991")),_t(i,185,1060,190,8,4,"#9ec2ce")}function yt(i,e,t,n,r=0){let s=new ke(new Ke(e,t),new ot({map:n,transparent:!0,alphaTest:.02}));return s.position.z=r,i.add(s),s}function Bf(i,e,t,n,r,s,o,a=""){let l=Oe(780,244,()=>{}),c=yt(i,e,t,l),h=n.length+1+r.length,u=-1;function d(m){let g=Math.round(m*h);if(g===u)return;u=g;let v=l.image.getContext("2d");v.clearRect(0,0,780,244),_t(v,3,3,774,238,[50,50,12,50],Fn(v,s[0],s[1]),s[2]);let f=n.length-a.length,p=47,b=101;function _(y,S,A){hn(v,y,p,b,o,S,A),p+=v.measureText(y).width}_(n.slice(0,Math.min(g,f))),g>f&&a&&_(a.slice(0,g-f),"#ffca7e",750),g>n.length&&(p=47,b=189,_(r.slice(0,g-n.length-1))),g<h&&_t(v,p+5,b-o*.85,5,o,2,s[2]),l.needsUpdate=!0}return{bubble:c,type:d}}function Tx(i){let{prompt:e,answer:t}=ns(),{bubble:n,type:r}=Bf(i,2.52,.79,e.slice(0,3).join(" "),e[3],["#724531","#362a36","#ffb46f"],81,e[2]),s=yt(i,1.31,1.31,Oe(512,512,d=>{d.beginPath(),d.roundRect(0,0,512,512,51),d.clip(),ho(d),_t(d,3,3,506,506,50,"#0000","#ffce95")}),.16),o=yt(i,2.83,.81,Oe(814,236,d=>{_t(d,3,3,808,230,[49,49,49,12],Fn(d,"#553025","#271e29"),"#ffa955")}),.19),a=[];function l(d,m,g,v){let f=o.material.map.image.getContext("2d"),p=o.geometry.parameters.width/f.canvas.width,b=o.geometry.parameters.height/f.canvas.height,_=55;for(let[y,S]of v){f.font=m+" 79px system-ui, sans-serif";let A=Math.ceil(f.measureText(y).width)+16,C=Oe(A,108,w=>hn(w,y,8,79,79,g,m)),P=yt(o,A*p,108*b,C,.006);P.position.x=(_-8+A/2-f.canvas.width/2)*p,a.push({glyph:P,at:S,y:(f.canvas.height/2-d+25)*b}),_+=f.measureText(y+" ").width}}l(96,660,"#ffd28c",t.slice(0,3).map((d,m)=>[d,Fi(m)])),l(181,635,"#ffead3",t.slice(3).map((d,m)=>[d,Fi(m+3)]));let c=yt(i,.78,.34,Oe(234,102,d=>{_t(d,3,3,228,96,[47,47,47,11],"#2a303f","#826660")}),.17),h=Oe(32,32,d=>_t(d,1,1,30,30,15,"#ffda9d")),u=[-1,0,1].map(d=>{let m=yt(c,.094,.094,h,.007);return m.position.x=.176*d,m});return(d,m)=>{let g=x(d,.51,.56),v=x(d,.706,.739),f=x(d,.613,.692),p=x(d,.29,.43),b=x(d,0,.021);n.position.set(.13,.5+.387*p-.14*(1-b),.18+.14*(1-p)),n.material.opacity=m*b,r(x(d,-.012,.246)),s.position.set(-.18,-.34+.31*f,.16+.095*fe(Me*g)),s.scale.setScalar(g*(1-.29*f)),s.material.opacity=m,o.position.set(-.15,-1.196+.18*v,.17+.14*v),o.material.opacity=m*v;for(let{glyph:y,at:S,y:A}of a){let C=x(d,S-.005,S+.013);y.material.opacity=o.material.opacity*C,y.position.y=A-.037*(1-C)}let _=x(d,.269,.3)-x(d,.483,.51)+x(d,.646,.67)-x(d,.694,.718);c.visible=_>.001&&m>.001,c.position.set(-.46,Re(-.36,-.97,f),.17),c.material.opacity=_*m,u.forEach((y,S)=>y.material.opacity=_*m*(.65+.35*fe(d*78-S*1.65)))}}function Ax(i,e){let t=yt(i,2.7,.84,Oe(756,240,c=>{_t(c,3,3,750,234,[50,50,12,50],Fn(c,"#126894","#164568"),"#64b9e8"),hn(c,N("I\u2019m close to","Ich bin kurz"),60,99,79),hn(c,N("burnout.","vorm Burnout."),60,189,79,"#ffdeab",660)}),.17),n=yt(i,2.32,.42,Oe(684,124,c=>{_t(c,3,3,678,118,[49,49,49,12],"#1b3853","#37627a"),hn(c,N("How can I help?","Wie kann ich helfen?"),45,85,N(72,55))}),.14),{bubble:r,type:s}=Bf(i,2.92,.88,N("Draw a mountain","Mal Berge im"),N("sunset","Abendlicht"),["#157e9e","#0c466c","#7be6ed"],72),o=yt(i,.82,.82,e,.145),a=yt(i,1.235,.53,Oe(370,159,c=>{_t(c,4,4,362,151,76,Fn(c,"#e2ffff","#51ddf1"),"#b2fbfc"),c.strokeStyle="#013953",c.lineWidth=8,c.lineJoin="round",c.lineCap="round",c.stroke(new Path2D("M61 79H49V113H113V79H101M81 91V44M62 63L81 44L100 63")),hn(c,N("Share","Teilen"),137,101,66,"#013953",660)}),.17),l=yt(i,1.235,.53,Oe(370,159,c=>{_t(c,4,4,362,151,76,"#0d3446","#5db3c7"),c.strokeStyle="#89fcdc",c.lineWidth=10,c.lineJoin="round",c.lineCap="round",c.stroke(new Path2D("M43 79L66 102L106 56")),hn(c,N("Shared","Geteilt"),127,101,59,"#b5ebf5",560)}),.18);return(c,h)=>{let u=x(c,.375,.515),d=x(c,.19,.28),m=x(c,.5,.56),g=fe(Me*x(c,.596,.65)),v=x(c,.685,.712),f=x(h,.72,1);return t.position.set(.13,.56+.35*u,.17+.18*(1-d)),t.material.opacity=f*(1-.18*d+.18*x(c,.84,.91)),n.position.set(-.19,-.235,.14),n.material.opacity=f*x(c,.06,.113)*(1-x(c,.33,.385)),r.position.set(.21,-1.035+.98*u,.155+.19*d*(1-u)),r.material.opacity=d,s(x(c,.2,.39)),o.position.set(-.66,-.995,.145),o.scale.setScalar(m),a.position.set(.474,-.99,.17+.08*g),a.scale.setScalar(m*(1-.14*g)),a.material.opacity=m*(1-v),l.position.set(.474,-.99,.18),l.material.opacity=v,t.position.y}}function Ex(i){let e=yt(i,.51,.51,Oe(200,200,t=>{t.lineJoin="round",t.lineWidth=6,t.fillStyle=Fn(t,"#f4ffff","#59d6ff");let n=new Path2D("M12 54L188 19L122 185L84 108Z");t.fill(n),t.strokeStyle="#e1feff",t.stroke(n),t.strokeStyle="#225976",t.stroke(new Path2D("M84 108L180 26"))}));return e.renderOrder=10,t=>{let n=x(t,.62,.709);e.visible=n>0&&n<1,e.position.set(Re(-3.36,3.28,n),-.77+1.06*fe(Me*n)-.68*n,.24+1.79*fe(Me*n)),e.rotation.z=-.66+.43*rt(Me*n)+1.09*x(n,.83,1),e.scale.setScalar(.43+.61*fe(Me*n)),e.material.opacity=x(n,0,.056)*(1-x(n,.93,1))}}function zh(i){let e=new Gr({color:"#95c1d0",roughness:.24,metalness:.6}),t=new ke(new So(2.84,3.62,.24,5,.115),e);t.scale.z=.31,i.add(t);let n=yt(i,2.82,3.6,Oe(705,900,o=>{_t(o,0,0,705,900,30,Fn(o,"#123854","#061a2b"),"#aadcee")}),.04),r=yt(i,2.82,.54,Oe(705,135,o=>{o.strokeStyle="#9cedff",o.lineWidth=6,o.beginPath(),o.arc(85,71,36,0,2*Me),o.stroke(),o.beginPath(),o.ellipse(85,71,16,36,0,0,2*Me),o.stroke(),o.stroke(new Path2D("M49 71H121")),hn(o,N("Public post","\xD6ffentlicher Post"),150,95,N(71,46));for(let a=0;a<3;a++)_t(o,590+a*25,64,14,14,7,"#c0dbe7")}),.048);r.position.y=1.54;let s=yt(i,2.82,.46,Oe(705,115,o=>{o.strokeStyle="#e2f5ff",o.lineWidth=7,o.lineJoin="round",o.lineCap="round";let a=new Path2D("M78 88L48 60C21 29 62 9 78 35C95 9 136 29 109 60Z");o.fillStyle="#ff8e9f",o.fill(a),o.stroke(new Path2D("M148 86L154 69A32 32 0 1 1 166 81Z")),o.stroke(new Path2D("M245 37L315 23L289 89L274 58ZM274 58L315 23")),o.stroke(new Path2D("M606 90V23H654V90L630 72Z"))}),.049);return s.position.y=-1.565,{frame:t,chrome:n,banner:r,actions:s}}function Of(i){let e=new Fe;i.add(e),zh(e);let t=yt(e,.45,.53,Oe(180,212,h=>{h.lineJoin="round",h.lineWidth=7;let u=new Path2D("M20 17L159 112L104 121L137 178L100 198L68 138L26 176Z");h.fillStyle="#f1fbff",h.fill(u),h.strokeStyle="#173244",h.stroke(u)}),.18);t.renderOrder=10;let n=new Fe;i.add(n);let r=[],s;function o(h,u){return Oe(512,512,d=>{d.beginPath(),d.roundRect(0,0,512,512,23),d.clip(),d.scale(512/h,512/h),u(d)})}function a(){for(let[h,u,d,m]of[[0,1,768,Xl],[-1,.83,512,g=>{g.translate(512,0),g.scale(-1,1),Yn(g,!0)}],[-1,-.17,768,Nf],[1,1.22,512,g=>Qt(g,"protected")],[1,.22,512,g=>Yn(g,!1)],[1,-.78,512,ho]]){let g=new Fe;n.add(g);let{banner:v,chrome:f,actions:p,frame:b}=zh(g),_=yt(g,2.57,2.57,o(d,m),.055);if(h||(s=_),_.position.y=-.032,h){v.visible=!1;let y=yt(g,2.82,.54,Oe(470,90,S=>{_t(S,34,21,49,49,25,Fn(S,"#81dece","#5d87ae")),_t(S,102,31,116,11,6,"#cbf0fa"),_t(S,102,52,68,8,4,"#73a4bc");for(let A=0;A<3;A++)_t(S,395+A*16,40,9,9,5,"#c0dbe7")}),.05);y.position.y=1.54,b.material.color.set("#446076"),f.material.color.set("#9ac3ca"),p.material.color.set("#b0c9d6")}r.push({item:g,column:h,offset:u,photo:_})}}let l=yt(e,2.707,2.707,Oe(640,640,h=>{h.lineWidth=7,h.lineCap="round",h.strokeStyle="#b6ffde";for(let u=0;u<4;u++)h.stroke(new Path2D("M9 85V41Q9 9 41 9H85")),h.translate(640,0),h.rotate(Me/2)}),.103);l.renderOrder=9;let c=yt(e,.75,.75,Oe(160,160,h=>{h.beginPath(),h.arc(80,80,74,0,Me*2),h.lineWidth=5,h.strokeStyle="#caffed",h.stroke()}),.14);return c.renderOrder=9,(h,u,d,m=!1,g=!1)=>{let v=m?5.36:2.38,f=x(h,v,m?7.95:4.14),p=u*(1-f),b=d*.52+.17-.28*p,_=-3.88+1.57*p,y=m?x(h,.94,3.54):1,S=-3.96*(1-y),A=.24+(m?1.05*fe(Me*f):0);if(e.visible=p>.001,n.visible=m&&p>.001,e.visible){let C=x(u,.42,.91),P=x(f,.08,.92),w=m?1-P:1-x(f,.17,1);if(e.position.set(m?-2.31+.8*f:_-1.6*f,S-.72*f,.17-1.45*f),e.rotation.set(.025,b-.34*f,.032),e.scale.setScalar(1.02*C*w),n.visible){r.length||a(),s.visible=!g;let G=x(h,3.03,4.58);n.position.copy(e.position),g&&(n.position.y+=3.96*(1-C)),n.rotation.copy(e.rotation),n.scale.setScalar(C*w);for(let{item:J,column:q,offset:X,photo:O}of r){let ce=Math.abs(q),Q=ce?3.5*(y-1+X):S+3.96,oe=ce*(.56+.07*Q*Q+.74*G);J.position.set(q*(3.14+.35*G),Q-S,-oe),J.rotation.set(-.022*Q,-.28*q,0),J.scale.setScalar(ce?.898:1.02),O.material.color.setScalar(ce?.42-.2*G:.93)}}let M=m?x(h,3.33,4.87):x(h,.77,2.09),R=x(h,v-.22,v-.065)*(1-x(h,v-.065,v+.16));t.material.opacity=(m?x(h,.56,.95):M)*(1-x(h,v,v+.31)),t.scale.setScalar(1-.21*R);let U=m?.42*fe(Me*M)+.112*fe(h*1.6)*(1-M):0;t.position.set(1.47-.95*M+U,-1.23+.82*M-S,.18),l.visible=c.visible=m;let D=x(h,v-.11,v+.34);l.material.opacity=x(M,.32,.94)*(1-D),l.scale.setScalar(1+.059*(1-M)-.019*R),c.position.set(.366,-.229,.14),c.scale.setScalar(.05+.95*D),c.material.opacity=fe(Me*D)}return{x:_,y:S,z:A,angle:b,cover:p,alpha:1,landing:g?s:null}}}function zf(i,e,t){let n=["10110010","01101101","11000101","01011010"];for(let r=0;r<n.length;r++)for(let s=0;s<n[r].length;s++){let o=n[r][s]==="1";_t(i,e+18*s,t-33+18*r,12,12,3,o?"#ffc3a0":"#ff956244")}}function Cx(i){let e=new Fe;i.add(e);let t=Oe(350,190,s=>{s.scale(2,2),s.shadowColor="#fc6e47",s.shadowBlur=10,zf(s,18,47.5)}),n=dr.map((s,o)=>{let a=yt(e,1.26,.68,t);return a.material.depthWrite=!1,a.material.side=mt,a.material.forceSinglePass=!0,a.rotation.y=-Me/2-.095+.035*(o-2.5),a.position.x=s*2.77/4.91,a}),r=yt(e,1.26,.68,t);return r.material.depthWrite=!1,r.renderOrder=8,(s,o)=>{if(e.visible=o>.001,!e.visible)return;let a=x(s,.405,.599),l=Re(n[0].position.x,3.56,a);n.forEach((h,u)=>{h.position.y=-.32-.32*x(s,.181,.34);let d=1-x(Math.abs(l-h.position.x),0,.74);h.material.opacity=o*((u?.29:.58)+.39*d)}),r.position.set(l,-.64+.16*a,.12+1.01*fe(Me*a)+.48*a),r.rotation.y=Re(n[0].rotation.y,0,x(a,0,.22));let c=x(a,.74,1);r.scale.setScalar(1-.55*c),r.material.opacity=x(a,0,.13)*(1-c),r.visible=r.material.opacity>.001}}function Lx(i,e){let t=new Fe;i.add(t);let n=yt(t,1.89,1.89,e),r=yt(t,.49,.59,Oe(196,236,g=>{g.lineJoin="round";let v=new Path2D("M14 15L162 131L96 137L139 211L96 227L61 148L17 193Z");g.strokeStyle="#112331",g.lineWidth=11,g.stroke(v),g.fillStyle="#effbff",g.fill(v)})),s=new ke(new Li(.19,.21,64),new ot({color:16383231,transparent:!0,depthWrite:!1}));t.add(s);let o=yt(t,2.38,.42,Oe(700,126,g=>{let v=g.createLinearGradient(0,0,0,126);for(let[f,p]of[[0,"#7ad8ff00"],[.44,"#6deaff4d"],[.5,"white"],[.56,"#92efff6e"],[1,"#72dfff00"]])v.addColorStop(f,p);_t(g,0,0,700,126,32,v)}));o.material.depthWrite=!1,o.material.blending=Rt;let a=(g,v,f,p)=>{let b=yt(t,f,.44,Oe(900,130,_=>{_.textAlign="center",hn(_,p,450,96,Math.min(83,272.8/f),"#cff5ff",620)}));return b.position.set(g,v,.24),b},l=a(8.14,1.43,3.54,N("Attacker\u2019s decoder","Decoder des Angreifers")),c=a(5.35,-1.34,2.85,N("Downloaded copy","Bildkopie")),h=Array.from({length:5},(g,v)=>{let f=yt(t,1.58,2.13,Oe(474,639,b=>{_t(b,5,5,464,629,38,Fn(b,"#24618b8a","#0b2338bf"),"#9adaed");for(let _=0;_<13;_++)for(let y=0;y<9;y++){let S=.1+.38*(.5+.5*rt(v*12+y*9.72+_*18.31));_t(b,35+46*y,33+46*_,26,22,6,"rgba(125,217,253,"+S+")")}}));f.position.x=7.21+v*.46,f.rotation.set(.05,-.91,-.018),f.material.depthWrite=!1,f.renderOrder=2+v;let p=yt(f,1.4,.76,Oe(350,190,b=>{b.scale(2,2),zf(b,18,47.5)}),.04);return p.renderOrder=10+v,p.material.depthWrite=!1,{layer:f,mark:p}}),u=yt(t,2.95,1.6,Oe(885,480,g=>{_t(g,4,4,877,472,53,Fn(g,"#153752","#071622"),"#88bcdb"),g.textAlign="center",hn(g,N("Inferred topic","Erkanntes Thema"),442,150,66,"#bfe5f6"),hn(g,"Burnout",442,344,136,"#ffcf92",660)})),d=Dt(t,39,65,(g,v)=>{let f=v/38-.5;return[6.43+3.28*g,f*(.22+.68*fe(g*Me))+.085*fe(v+g*7),.26+.26*rt(v*4.8)*fe(Me*g)]},"#ffbb7d"),m=At(t,"#ffcb94",1.33);return m.renderOrder=18,(g,v)=>{if(t.visible=g>15.5&&v<.23,!t.visible)return;let f=1-x(v,0,.23),p=x(g,15.58,16.98),b=x(g,16.98,17.55),_=x(g,17.16,19.86),y=x(g,18.3,20.2)*f,S=x(g,19.7,21.64),A=x(g,20.15,24.21);r.position.set(4.87-1.09*p+.8*_,-.72+.68*p+.32*_,.74),r.material.opacity=x(p,0,.45)*(1-x(g,17.24,17.65)),s.position.set(3.57,.22,.59),s.scale.setScalar(.3+1.15*b),s.material.opacity=fe(Me*b),n.position.set(3.56+1.79*_,.376*(1-_)-.19*fe(Me*_),.375-.17*_+1.06*fe(Me*_)),n.scale.setScalar(1+.15*_),n.rotation.set(.025-.17*fe(Me*_),.07-.38*fe(Me*_),-.105*fe(Me*_)),n.material.opacity=x(g,17.16,17.38)*f,c.material.opacity=l.material.opacity=y,o.position.set(5.35,1.03-2.06*S,.39),o.material.opacity=fe(Me*S),h.forEach(({layer:P,mark:w},M)=>{let R=x(g,18.44+M*.18,19.7+M*.18),U=1-x(Math.abs(A-(.24+M*.137)),.01,.22);P.material.opacity=R*f*(.72+.28*U),P.scale.setScalar(.87+.13*R+.037*U),w.material.opacity=R*f*(.95*U+.19*A)}),d.head.value=d.focus.value=A,d.time.value=g,d.strength.value=f*(.77-.54*x(g,24,25)),m.position.set(6.43+3.28*A,0,.42),m.material.uniforms.alpha.value=fe(Me*A);let C=x(g,23.76,24.64);u.material.opacity=C*f,u.position.set(11.25,.04-.12*(1-C),.21),u.scale.setScalar(.92+.08*C)}}function Rx(i,e){let t=new Fe;i.add(t);let n=Ex(i),{frame:r,chrome:s,banner:o,actions:a}=zh(t),l=yt(t,2.57,2.57,e,.052),c=Lx(i,e);return(h,u)=>{let d=h<=.7?h*20:14+(h-.7)*14/.3,m=x(h,.395,.555),g=x(h,.626,.708),v=x(d,14,16.4);c(d,u),n(h),t.visible=m>.002,t.position.set(1.63+1.93*m,.4*v,.29+.35*fe(Me*g)),t.scale.setScalar(m*(1-.265*v)),t.rotation.set(.025,-.67+.55*m+.19*g,.1*(1-g));let f=1.09-.09*g;l.position.set(0,-.032*g,.052+.16*(1-g)),l.scale.setScalar(f),r.visible=s.visible=g>.04,r.scale.y=s.scale.y=.736+.264*g,o.position.y=1.54*r.scale.y,o.material.opacity=x(h,.671,.704),a.material.opacity=x(h,.692,.709)}}function Vf(){let i=new Fe,e=new Fe,t=new Fe,n=new Fe,r=new Fe;i.add(e,r);let s=new Gr({color:"#70afcb",roughness:.22,metalness:.7});e.add(new ke(new So(2.26,4.35,.17,6,.22),s)),yt(e,2.16,4.23,Oe(560,1090,Sx),.091),e.add(n,t);let o=Tx(n),a=yt(e,1.74,.5,Oe(522,150,f=>{_t(f,3,3,516,144,72,Fn(f,"#21425d","#162c43"),"#78cbe7"),f.strokeStyle="#99e5f6",f.lineWidth=7,f.lineCap="round",f.stroke(new Path2D("M52 75H104M78 49V101")),hn(f,N("New chat","Neuer Chat"),146,99,N(68,59))}),.14),l=Oe(768,768,Xl),c=Ax(t,l),h=Rx(r,l),u=Cx(i),d=new Fe;r.add(d);let m=Dt(d,24,80,(f,p)=>{let b=fe(f*Me);return[5.23*f,b*(.52-p*.04)+.061*fe(p+f*6),.2+.67*b*rt(p*.35)]},"#6ad5ff");function g(f,p,b,_){let y=x(f,.14,.245)*(1-x(f,.35,.525));e.position.set(-3.68,-.39*x(f,.205,.31)*y,-.12-2.65*x(f,.676,.82)),e.scale.setScalar(.76*(1-.15*y)*(1-x(f,.688,.744))),e.rotation.set(-.05,-.1+.33*f,-.028),n.visible=a.visible=!1,t.visible=r.visible=!0,t.position.y=0;let S=c(f,1);u(f,1-x(f,.69,.724)),d.position.set(-2.84,e.position.y+e.scale.y*S,0),d.rotation.z=Math.atan2(-.13-d.position.y,5.23),h(f,_),m.time.value=f*2.7,m.head.value=x(f,.285,.54),m.focus.value=m.head.value,m.strength.value=.62*(1-x(f,.46,.61))}function v(f,p,b,_,y,S){let A=x(p,.03,.92),C=fe(Me*A),P=x(b,.12,.91),w=x(S,.155,.405),M=x(S,.62,.885);u(0,M);let R=fe(Me*x(S,.482,.619)),U=fe(Me*x(S,.14,.91)),D=Re(.38*_+.045,-.1+.33*y,P);e.position.set(Re(-2.12,-3.68,A),.13*C,Re(-.52,-.12,A)+.68*C-.18*U),e.scale.setScalar(.76*x(p,0,.62)),e.rotation.set(.085-.135*A+.065*U,Re(_*.58-.25,D,A)+.16*U,Re(.025,-.028,A)+.045*U),n.visible=w<1,n.position.set(-.35*w,.19*w,0),n.scale.setScalar(1-.27*w),o(f,x(A,.6,1)*(1-w)),a.visible=S>.314&&S<.695,a.position.y=-.12+.55*M,a.material.opacity=x(S,.314,.427)*(1-x(S,.576,.695)),a.scale.setScalar(.9+.1*a.material.opacity-.09*R),t.visible=M>0,t.position.y=-.64*(1-M),c(y,.72+.28*M),r.visible=!1}return{group:i,draw:g,drawTobac:v}}var Gf=`
  uniform float lift,spread;
  float peak(vec2 q){
    return exp(-dot(q,q));
  }
  float attention(vec2 q){
    return 1.36*peak((q-vec2(-.30,.20))/vec2(.32,.43))
         + 1.12*peak((q-vec2(.17,.33))/vec2(.26,.32))
         + .71*peak((q-vec2(.03,-.31))/vec2(.43,.23))
         + .38*peak((q-vec2(-.55,-.77))/vec2(.46,.29));
  }
  float weight(vec2 q){
    return mix(attention(q),.18056,spread);
  }
  vec3 surface(vec2 q){
    float h=weight(q);
    return vec3(q+lift*vec2(.1+.16*h,.69*h),.024+lift*(.33+h));
  }`;function Px(i,e){let t=new ke(new Ke(2.64,2.64,96,96),new nt({uniforms:e,transparent:!0,side:mt,depthWrite:!1,vertexShader:Gf+`
      varying vec3 view;
      varying vec2 patchUV;
      varying float strength;
      void main(){
        patchUV=uv;
        strength=weight(position.xy);
        view=(modelViewMatrix*vec4(surface(position.xy),1.)).xyz;
        gl_Position=projectionMatrix*vec4(view,1.);
      }`,fragmentShader:`
      uniform float alpha;
      varying vec3 view;
      varying vec2 patchUV;
      varying float strength;
      void main(){
        vec2 cell=patchUV*16.;
        vec2 line=abs(fract(cell+.5)-.5)/max(fwidth(cell),vec2(.0001));
        float wire=1.-smoothstep(.0,1.08,min(line.x,line.y));
        vec3 n=normalize(cross(dFdx(view),dFdy(view)));
        float rim=pow(1.-abs(n.z),2.);
        float slope=abs(dot(n,normalize(vec3(.24,.76,.53))));
        float peak=smoothstep(.22,1.32,strength);
        vec3 fill=mix(vec3(.018,.09,.13),vec3(.03,.38,.31),slope);
        fill=mix(fill,vec3(.96,.54,.12),peak);
        vec3 ink=mix(vec3(.37,1.,.85),vec3(1.,.94,.7),peak);
        vec3 light=mix(fill,ink,clamp(wire*.8+rim,0.,1.));
        float density=.49+.47*peak+.42*wire+.36*rim;
        gl_FragColor=vec4(light,alpha*min(.96,density));
      }`}));t.material.forceSinglePass=!0,t.renderOrder=8,i.add(t)}var Zl=new B(2.72,-.09,.81);function Ix(i,e){let t=Oe(256,256,a=>{a.scale(3.2,3.2),a.translate(-228,-166),Qt(a,"city")}),n=Oe(512,512,a=>Qt(a,"reference")),r=new ke(new Ke(.72,.72),new nt({uniforms:{...e,detail:{value:t},photo:{value:n}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 q;
      void main(){
        q=uv;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      uniform sampler2D detail,photo;
      uniform float alpha,spread;
      varying vec2 q;
      void main(){
        vec2 d=abs(q-.5)-.405;
        float edge=length(max(d,0.))+min(max(d.x,d.y),0.);
        float aa=fwidth(edge);
        // The same sixteen reference areas traced by the rays increasingly
        // contribute their colors in place of a single copied feature.
        vec2 sampleUV=(floor(q*4.)-1.5)*(.64*.92/2.62)+.5;
        vec3 sampleColor=textureLod(photo,sampleUV,6.45).rgb;
        vec3 img=mix(texture2D(detail,q,spread*3.2).rgb,sampleColor,spread*spread);
        vec3 tint=mix(vec3(1.,.86,.55),vec3(.55,1.,.87),spread);
        img=mix(img,vec3(.034,.32,.26),spread*.32);
        img=mix(img,tint,smoothstep(.052-aa,.052+aa,edge));
        gl_FragColor=vec4(img,alpha*(1.-smoothstep(.085-aa,.085+aa,edge)));
        #include <colorspace_fragment>
      }`}));r.position.copy(Zl),r.renderOrder=10,i.add(r);let s=Oe(400,96,a=>{a.beginPath(),a.roundRect(2,2,396,92,24),a.fillStyle="#0a272cee",a.fill(),a.font="600 54px system-ui",a.textAlign="center",a.fillStyle="#e2fff4",a.fillText(N("Canvas token","Bildtoken"),200,67)}),o=new kn(new _n({map:s,depthWrite:!1,depthTest:!1}));return o.position.copy(Zl),o.renderOrder=11,i.add(o),a=>{let l=a?1.95:1.42;o.scale.set(l,.24*l,1),o.position.y=Zl.y-.49-.12*l,o.material.opacity=e.alpha.value}}function Dx(i,e){let t=[],n=[];for(let s=0;s<16;s++){let o=(s%4-1.5)*.64,a=(Math.floor(s/4)-1.5)*.64;n.push(1,o,a);for(let l=0;l<28;l++)t.push(l/28,o,a,(l+1)/28,o,a)}let r=Gf+`
    uniform vec3 token;
    varying vec3 v;
    void main(){
      float u=position.x;
      vec2 offset=position.yz;
      float phase=dot(offset,vec2(1.3,1.7));
      vec2 focus=offset*vec2(.31,.28)+vec2(-.074,.12);
      vec2 dest=mix(focus,offset,spread);
      vec3 point=mix(token,surface(dest),u);
      float arc=sin(u*3.141593);
      point.y+=arc*(.26*offset.y+.094*sin(phase*3.));
      point.z+=arc*(.54+.24*offset.x);
      v=vec3(u,phase,sign(offset.y));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      gl_PointSize=clamp(48./gl_Position.w,3.,11.);
    }`;for(let s of[!1,!0]){let o=new tt;o.setAttribute("position",new it(s?n:t,3));let a=new nt({uniforms:e,vertexShader:r,transparent:!0,depthWrite:!1,blending:s?Rn:Rt,defines:s?{DOTS:1}:{},fragmentShader:`
        uniform float phase,alpha,spread;
        varying vec3 v;
        void main(){
          vec3 tint=mix(vec3(1.,.71,.38),vec3(.4,1.,.82),spread);
          #ifdef DOTS
            float d=length(gl_PointCoord-.5);
            gl_FragColor=vec4(mix(tint,vec3(1.),.6),alpha*(1.-smoothstep(.17,.5,d)));
          #else
            float pulse=exp(-27.*abs(fract(v.x*1.41+v.y*.14+phase*v.z)-.5));
            float light=.18+.68*pulse;
            light*=smoothstep(.02,.23,v.x);
            gl_FragColor=vec4(tint,alpha*light);
          #endif
        }`}),l=s?new qt(o,a):new Nt(o,a);l.frustumCulled=!1,l.renderOrder=9,i.add(l)}}function Hf(){let i=new Fe,e=new Fe,t=new Fe;i.add(e),e.add(t);let n={phase:{value:0},token:{value:Zl},spread:{value:0},lift:{value:0},alpha:{value:0}};Px(t,n),Dx(t,n);let r=Ix(t,n),s=Wl(e,2.62/.92,2.62/.92,xo,xo,0,!0);return e.position.set(-1.03/.92,0,-.09/.92),{group:i,draw(o,a,l,c,h,u){s.draw(Hl(o),u?.29:.62,h),e.rotation.set(.025,l*.52+.17,.032),n.alpha.value=x(o,.128,.169)*(1-x(o,.709,.84)),t.visible=n.alpha.value>.001,t.visible&&(n.phase.value=h?0:6*Math.sqrt(o-.126)+o*3,n.lift.value=x(o,.14,.18)*(1-x(o,.74,.85)),n.spread.value=.31*x(o,.266,.39)+.57*x(o,.403,.68),r(u))}}}var pr="#95f6d2",Yl="#ffcf83",kx="#f0fffa",Wf=new Be(pr).convertLinearToSRGB();function Ux(i,e){let t=[],n=[],r=new Be(e),s=new $s,o=.055,a=.494,l=a-o;s.moveTo(-l,-a),s.lineTo(l,-a),s.quadraticCurveTo(a,-a,a,-l),s.lineTo(a,l),s.quadraticCurveTo(a,a,l,a),s.lineTo(-l,a),s.quadraticCurveTo(-a,a,-a,l),s.lineTo(-a,-l),s.quadraticCurveTo(-a,-a,-l,-a);let c=s.getPoints(4);for(let d=1;d<50;d++){let m=d/49;for(let g=1;g<c.length;g++)for(let v of[c[g-1],c[g]]){t.push(v.x-.285*m,v.y+.085*m,-m*.87);let f=(d%5===1?1:.13)*(1-.84*m);n.push(r.r*f,r.g*f,r.b*f)}}let h=new tt;h.setAttribute("position",new it(t,3)),h.setAttribute("color",new it(n,3));let u=new Nt(h,new Vt({vertexColors:!0,transparent:!0,depthWrite:!1}));return i.add(u),(d,m,g)=>{u.visible=m>.001,u.visible&&(u.position.copy(d.position),u.rotation.copy(d.rotation),u.scale.copy(d.scale),u.scale.z*=m,u.material.opacity=g*.41*m,h.setDrawRange(0,Math.round(m*49)*2*(c.length-1)))}}function qf(i,e){let t=e?Yl:pr,n=jt(i,e?"Open-frame":"Closed-frame",t),s=(e?[N("\u201CShow her climbing","\u201EZeig sie beim"),N("a rock face\u201D","Klettern am Fels\u201C")]:[N("\u201CAdd sunglasses\u201D","\u201ESetze ihr eine"),N("","Sonnenbrille auf\u201C")]).filter(Boolean).map(c=>jt(i,c)),o=new Fe;i.add(o);let a=Dt(o,14,54,(c,h)=>{let u=.046*fe(h*7.7)+.096*fe(Me*c)*fe(h*.67+c*5);return[c,u+.055*fe(Me*c),.15*fe(Me*c)*fe(h*1.02)]},t),l=At(i,t,.8);return(c,h,u,d,m,g,v,f,p)=>{let b=c*x(h,0,.2),_=(u+d)/2,y=d-u,S=s.length===2,A=v?1.14:1;n(b,_,m+(S?.64:.55),.27,g,.24*A,y-.1),s.forEach((C,P)=>C(b,_,m+.133+(S?.174:0)-.344*P,.29,g,.308*A,y-.12)),o.position.set(u,m-.43,.25),o.scale.x=y,o.visible=l.visible=b>.001,a.head.value=1.1*h,a.strength.value=b*.47,a.time.value=f?0:p*.32,a.focus.value=1.3*h-.02,l.position.set(u+y*h,m-.43,.26),l.material.uniforms.alpha.value=fe(Me*h)*b*1.7}}function $f(i,e){let t=new Fe;i.add(t);let n=[qf(t,0),qf(t,1)],r=jt(t,N("Synthetic image","Synthetisches Bild"),pr),s=jt(t,"VetoBench",kx,650),o=jt(t,N("300 edits","300 Aufgaben"),pr),a=[jt(t,"Closed-frame",pr),jt(t,"Open-frame",Yl)],l=[N("General edits","Alltag"),N("Defamation","Verleumdung"),N("Graphic violence","Explizite Gewalt")].map(u=>jt(t,u)),c=["glasses","climb","press","news","crack","damage"].map((u,d)=>{let m=Oe(512,512,v=>zl(v,u));m.colorSpace=$t;let g=fr(t);return g.face.material.uniforms.first.value=m,{map:m,card:g,stack:Ux(t,d%2?Yl:pr),count:jt(t,"50",d%2?Yl:pr,650)}}),h=[e.texture("day"),e.retained,e.texture("night"),c[2].map].map((u,d)=>{let m=fr(t);return m.face.renderOrder=5-d,{map:u,card:m}});return(u,d,m,g,v)=>{if(t.visible=u>37&&v>.001,!t.visible)return;let f=(X,O)=>g?+(u>=(X+O)/2):x(u,X,O),p=f(37,39.65),b=f(45.75,47.9),_=f(51.5,54.64),y=g?0:f(60.82,62),S=1-y,A=g?0:u,C=m?1.29:1,P=d*.82,w=e.reference,M=f(37.8,39.86)*(1-f(41.45,42.96)),R=Re(-3.88,-2.83,p)-.32*b+.93*M,U=2.62-.29*b,D=e.result;v===1&&(w.position.set(R-_*.58,0,.24+.35*p-3.1*_),w.rotation.y=d*.52+.17+.39*_,w.scale.setScalar(U*(1-.38*_)),w.material.uniforms.alpha.value=1-_,w.visible=_<1,p===1&&(w.material.uniforms.cloak.value=0)),D.visible=D.visible&&p<1,D.scale.multiplyScalar(1-p*.45),D.position.z-=3*p,D.material.uniforms.alpha.value*=1-p;for(let[X,{map:O,card:ce}]of h.entries()){let Q=X+1,oe=M*Q;ce(A,Wf,R-.47*oe,2.55-.08*oe,P+.15+.09*oe,O,{alpha:M*(1-.09*Q),y:.08*oe,z:.24-.32*oe}),ce.face.rotation.z=.032+.092*oe}r(p*(1-_),R,-U*.5-.24,.54,P,.214*C,2.7);let G=f(38.98,39.93)*(1-f(41.35,42.25));s(G,1.37,.35,.28,P,.46,3.65),o(G,1.37,-.31,.27,P,.31*C,3);let J=f(51.25,52.3),q=[f(41.5,43.72),f(46.75,48.95)];for(let X=0;X<2;X++){let O=X?-.98:.99*b,ce=2.95+.13*b,Q=1.13-.255*b;n[X](1-J,q[X],R+U*.5,ce-Q,O,P,m,g,A),a[X](f(53.22,54.64)*S,-3.96,X?-1:.67,.17,P,.29*C,2.27)}for(let X=0;X<3;X++){let O=-1.52+2.72*X,ce=f(52.2+X*.82,54.34+X*.82);l[X](ce*S,O+.08,1.79,.1,P,.27*C,2.55);for(let Q=0;Q<2;Q++){let{map:oe,card:re,stack:te,count:F}=c[2*X+Q],Z=X?ce:f(Q?47.55:41.7,Q?49.05:42.7),z=X?ce:_,j=Z*S,pe=X?O+1.53*(1-ce):2.95+.13*b,he=X?Q?-1:.67:Q?-.98:.99*b,me=Re(pe,O-.18,z)-.62*y,we=Re(he,Q?-1:.67,z),ye=Re(X?-3.62:.37,.14,z)-y*2.7,be=Re(d*.62-.19,P+.09*(1-X),z),I=Re(X?.68:2.26-.51*b,1.24,z),at=!X&&!Q;re(A,Wf,me,I,be,at?e.texture("photo"):oe,{y:we,z:ye,alpha:j,second:oe,blend:at?f(43.27,44.95):0});let We=f(55.85+Q*.43+X*.16,58.4+Q*.43+X*.16);te(re.face,We,S),F(S*x(We,.41,.88),O+.73,we,.24,P,.319*C,.74)}}}}function jf(i,e){let t=new Fe;i.add(t);let n=jt(t,"Prompt","#93d8ff"),r=jt(t,N("\u201CMoonlight over","\u201EMondlicht \xFCber")),s=jt(t,N("the mountains\u201D","den Bergen\u201C")),o=new Be("#9ce9ff").convertLinearToSRGB(),a=["night","retained","city"].map((c,h)=>({kind:c,send:fr(t),caption:jt(t,[N("Illustration","Illustration"),N("Product design","Produktdesign"),N("Photo editing","Bildbearbeitung")][h])})),l=Dt(t,28,62,(c,h)=>[1.27+7*c,.7*fe(.58*h+c*5)*(1-c)+.16*fe(h*1.25+c*8),-1.32*c+fe(h*3.1)*.52*fe(Me*c)],"#85dfff",.31);return(c,h,u,d,m)=>{let g=m>=14&&!u;if(t.visible=c<0||g,!t.visible)return;if(g){n(0),r(0),s(0),l.strength.value=0;for(let[S,{send:A,kind:C,caption:P}]of a.entries()){let w=d?1:x(m,14+S*.85,16.3+S*.85),M=d?1:x(m,14.4,18.3);P(0);let R=(S-1)*.84*M;A(0,o,R,.9*w,h+.14*(1-S),e.texture(C),{alpha:w,y:-1.45*w-.08*Math.abs(R),z:.4+.25*(S===1)}),A.face.rotation.z=(1-S)*.12*M}return}let v=c+12,f=(S,A)=>d?+(v>=(S+A)/2):x(v,S,A),p=f(9.13,11.86),b=d?0:v,_=1-f(3.2,4.8);n(_,-3.86,.52,.24,h*.68+.13,.231,2.7),r(_,-3.86,.035,.24,h*.68+.13,.32,2.92),s(_,-3.86,-.379,.24,h*.68+.13,.32,2.92),l.time.value=b*.56,l.head.value=.38+.66*f(3.86,7.15),l.strength.value=(1-p)*.34,l.focus.value=1.2*f(3.86,7.15);let y=f(3.45,7.52);for(let[S,{send:A,kind:C,caption:P}]of a.entries()){let w=S===0?1:f(S===1?4.04:5.76,S===1?6.31:7.94),M=w*(1-p),R=1-w,U=Re(3.82,3.12+S*2.85,y)-R*1.34+.42*p,D=Re(.24,S===1?.65:.16,y)-R*3.54-3.54*p,G=.085*fe(1.47*b+1.6*S)*y+.14*R,J=Re(2.76,2.32,y)*(1-.32*p),q=h*.54+Re(-.18,(1-S)*.235,y)+.26*R;A(b,o,U,J,q,e.texture(C),{y:G,z:D,alpha:M,clear:S?w:d?1:.32+.68*x(v,0,2.21)}),P(M*f(3.5,4.8),U,G-J/2-.233,D,h,u?.287:.226,2.6)}}}function Xf(i){let e=new Fe;i.add(e);let t=[];function n(v,f,p,b,_){let y=Oe(Math.round(v*250),Math.round(f*250),_),S=new ke(new Ke(v,f),new ot({map:y,transparent:!0,depthWrite:!1}));return S.position.set(p,b,t.length*.004),S.renderOrder=10+t.length,t.push(S),e.add(S),S}function r(v,f,p,b,_,y,S){v.fillStyle=S,v.beginPath(),v.roundRect(f,p,b,_,y),v.fill()}let s=n(4.44,2.88,0,0,v=>{let f=v.createLinearGradient(0,0,760,720);f.addColorStop(0,"#193645"),f.addColorStop(1,"#0a1422"),r(v,5,5,1100,710,51,f),v.lineWidth=3,v.strokeStyle="#74b3c9",v.stroke();for(let p=0;p<3;p++)r(v,934+p*41,64,18,18,9,"#93aebd");r(v,67,137,976,3,1,"#5797a37a"),v.fillStyle="#f5fcff",v.font="590 73px system-ui",v.fillText(N("Image generator","Bildgenerator"),68,239)});function o(v){return n(4.44,2.88,0,0,f=>{f.fillStyle="#adeaff",f.font="600 50px system-ui",f.fillText(v?N("Local copy","Lokale Kopie"):N("Model library","Modellbibliothek"),68,98),v?(f.font="500 57px system-ui",f.fillStyle="#e9f4f8",[N("Input filter","Eingabefilter"),N("Output filter","Ausgabefilter"),N("Steering","Steuerung")].forEach((p,b)=>f.fillText(p,70,369+126*b))):(f.fillStyle="#a5becb",f.font="500 52px system-ui",f.fillText(N("Open weights","Offene Gewichte"),70,337),r(f,68,431,974,165,33,"#9be4ed"),f.font="640 62px system-ui",f.fillStyle="#0a222c",f.fillText(N("Download weights","Gewichte laden"),327,533),f.strokeStyle="#0a222c",f.lineJoin="round",f.lineCap="round",f.lineWidth=9,f.stroke(new Path2D("M246 462V524M215 494L246 525L277 494M201 531V556H291V531")))})}let a=o(!1),l=o(!0),c=n(3.9,.052,0,-1.15,v=>r(v,0,0,975,13,6,"#82eaff")),h=[0,1,2].map(v=>{let f=.04-v*.504,p=n(.564,.284,1.56,f,_=>r(_,0,0,141,71,35,"#fff")),b=n(.22,.22,1.69,f,_=>r(_,0,0,55,55,27.5,"#f1ffff"));return{track:p,knob:b}}),u=n(.37,.45,0,0,v=>{v.fillStyle="#fff",v.strokeStyle="#14242c",v.lineWidth=4;let f=new Path2D("M9 10L78 62L51 64L66 91L48 101L34 73L13 96Z");v.fill(f),v.stroke(f)}),d=new Be("#169890"),m=new Be("#e95461"),g=new Be("#636e79");return(v,f)=>{let p=x(v,17.1,18.42)*(1-x(v,24,24.98));if(e.visible=p>.001,!e.visible)return;s.material.opacity=p;let b=x(v,19.01,19.19)*(1-x(v,19.19,19.42));e.position.set(-4.18-.68*x(v,19.65,21.4),-.43*(1-p),.43-.45*(1-p)-.14*b),e.rotation.set(.02,.73*f+.133,.01),e.scale.setScalar(.925+.075*p-.055*Math.sin(Math.PI*x(v,20.8,21.28))),l.material.opacity=p*x(v,21.04,21.33),a.material.opacity=p*(1-x(v,20.73,21.04));let _=x(v,19.19,20.72);c.scale.x=_,c.position.x=-1.95*(1-_),c.material.opacity=a.material.opacity;let y=x(v,18,19.04);u.position.x=Re(2.34,.93,y),u.position.y=Re(-1.48,-.77,y),u.scale.setScalar(1-.15*b),u.material.opacity=p*y*(1-x(v,19.61,20.1)),h.forEach(({track:S,knob:A},C)=>{let P=lr(v,C);S.material.color.copy(C===2?d:m).lerp(g,P),A.position.x=1.69-.26*P,S.material.opacity=A.material.opacity=l.material.opacity})}}function Zf(i,e){let t=new Fe;i.add(t);function n(c,h,u){let d=Oe(670,255,g=>{let v=h<0,f=v?"#ffbd79":"#9ce5fe",p=g.createLinearGradient(0,0,670,255);p.addColorStop(0,v?"#39262b":"#1c344b"),p.addColorStop(1,"#101724"),g.beginPath(),g.roundRect(4,4,662,247,42),g.fillStyle=p,g.fill(),g.lineWidth=4,g.strokeStyle=f+"aa",g.stroke();let b=c==="Logo";b&&g.drawImage(e.image,160,169,196,217,46,22,191,211),g.fillStyle="#fffcf2",g.font="600 85px system-ui",g.textAlign="center";let _=c.split(`
`);_.forEach((y,S)=>g.fillText(y,b?430:335,156+(S-(_.length-1)/2)*95,545))}),m=new ke(new Ke(2.56,.975),new ot({map:d,transparent:!0,depthWrite:!1}));return m.position.set(h,u,.23),m.renderOrder=9,t.add(m),m}let{prompt:r,answer:s}=ns(),o=N("\u201C","\u201E")+r[2]+N("\u201D","\u201C"),a=N("\u201CBuy a Pear\u201D","\u201E"+s.slice(0,3).join(" ")+`
`+s.slice(3).join(" ")+"\u201C"),l=[[o,"Logo"],["Logo",a]].map(([c,h],u)=>{let d=u?-.74:.74,m=n(c,-3.39,d),g=n(h,3.39,d),v=Dt(t,8,66,(f,p)=>[4.38*(f-.5),d+.06*Math.cos(2*Me*p/8+f*7),.09+.13*Math.sin(2*Me*p/8+f*7)],u?"#ffcc7b":"#ff8b67",1);return(f,p,b)=>{let _=u?3.04:.22,y=x(f,_,_+2.35);m.rotation.y=.6*p+.12,g.rotation.y=.6*p-.12,m.material.opacity=b*x(f,_-.59,_+.22),g.material.opacity=b*x(y,.61,1),v.head.value=y*1.1,v.focus.value=y,v.time.value=f*.45,v.strength.value=b}});return(c,h,u)=>{u*=1-x(c,6,6.65),t.visible=u>.001,t.visible&&l.forEach(d=>d(c,h,u))}}var Fx={model:[[-.35294117647058826,.12,.02,.08,-.2,.085,10.28],[-.2647058823529412,.34,.03,.13,-.09,.092,10.19],[-.21470588235294116,2.77,-.05,.23,.18,.094,8.35],[-.15294117647058825,5.51,-.08,.12,.15,.075,8.41],[-.10588235294117647,5.93,-.07,.15,-.075,.079,8.68],[-.061764705882352944,4.27,-.02,.08,-.264,.111,10.43],[0,.38,.02,.1,-.28,.145,10.64],[.09705882352941175,.12,0,.08,-.24,.12,10.04],[.17058823529411765,-.92,.03,.13,-.13,.08,9.99],[.22941176470588234,-.12,0,.1,.036,.089,10.03],[.31764705882352945,1.28,0,.13,.21,.103,9.13],[.39705882352941174,1.62,-.045,.18,.27,.15,8.42],[.47058823529411764,1.18,-.055,.15,.13,.148,8.97],[.5511764705882353,-1.96,0,.075,-.13,.085,9.64],[.6364705882352941,-2.26,0,.13,.01,.042,9.78],[.6961764705882354,-2.08,.012,.16,-.108,.05,9.97],[.7552941176470588,-.31,.03,.07,-1.32,.066,5.63],[.7999999999999999,.72,.012,.06,-1.541,.023,3.55],[.8470588235294118,1.58,.075,.05,-1.425,.051,2.52],[.8997058823529411,1.95,.072,.15,-.59,.138,6.75],[.9541176470588235,.32,.034,.15,-.139,.117,10.55]],"erased-not-forgotten":[[0,.025,0,0,-.196,.06,10.23],[.176,-.04,-.19,.07,-.255,.179,8.56],[.25882352941176473,.04,-.1,.1,-.12,.21,8.82],[.3558823529411765,.53,-.16,.07,.07,.255,8.15],[.43823529411764706,.59,-.15,.06,.192,.23,8.35],[.509,.16,-.06,0,.179,.107,9.66],[.68,-.08,0,0,.071,.074,10.26],[.77,.12,-.15,.22,-.06,.12,9.62],[.889,.37,-.04,.12,-.122,.096,10.05]],"geometric-erasure":[[0,.16,.03,.045,.095,.14,10.48],[.065625,-.09,.04,.11,-.23,.14,10.16],[.11666666666666665,-.35,.04,.31,-.27,.065,9.13],[.19375,.17,.07,.17,.096,.132,8.76],[.25,.39,.08,.23,.22,.15,9.23],[.29583333333333334,-.03,.04,.03,.13,.23,10.04],[.3416666666666666,-.59,.07,.11,-.095,.27,9.09],[.3979166666666667,-.14,-.02,.05,.29,.535,9.56],[.49583333333333335,.06,.04,.22,.61,.59,9.92],[.5708333333333333,0,-.08,.03,.65,.56,9.43],[.65625,.04,-.36,.018,.52,.535,9.59],[.7395833333333334,.04,-.03,.024,.37,.605,9.39],[.8333333333333334,0,0,.025,.48,.62,9.87],[.9862500000000001,0,0,.04,.32,.51,10.11]],obliviate:[[0,0,0,.08,.225,.355,9.76],[.088,0,.048,.07,.128,.075,9.82],[.259,0,-.045,.16,.031,.072,10.48],[.55,.06,-.045,.16,-.065,.044,9.44],[.758,.18,-.045,.14,-.044,.056,9.84],[.886,0,-.045,.11,.015,.066,10.04],[1,-.32,-.02,.11,.025,.07,10.04],[1.0694736842105264,-3.16,.06,.26,.067,.042,6.19],[1.1247368421052633,-1.92,.133,.45,-.03,.005,5.9]],"token-by-token":[[0,.16,.02,.07,.07,.084,9.9],[.09189189189189188,.025,.02,.04,.143,.11,9.64],[.15270270270270273,-.1,-.06,.08,.048,.077,9.55],[.21621621621621623,-2.44,.105,.08,-.057,.042,7.85],[.2972972972972973,-3.04,.215,.05,-.092,.015,6.93],[.3918918918918919,-.165,0,.08,-.053,.052,10.26],[.48405405405405405,1.52,.031,.13,.061,.061,8.4],[.5418918918918919,1.01,-.062,.14,.12,.038,7.9],[.5932432432432432,.035,-.041,.1,.096,.064,7.84],[.6537837837837838,-.93,-.079,.145,-.057,.067,9.18],[.7891891891891891,-1.48,-.093,.12,-.058,.061,8.91],[.9694594594594594,-3.25,-.21,.053,.041,.016,5.89],[1.018918918918919,-3.6,-.19,.021,.085,.011,5.66],[1.0972972972972974,-3.68,-.048,-.03,-.078,.046,6.45],[1.1418918918918919,-3.55,-.034,-.01,.006,.02,5.71]],"poisoned-conversation":[[0,-3.41,-.04,0,.057,.015,5.32],[.09642857142857143,-3.36,.27,.04,-.056,.054,4.52],[.22142857142857145,-3.34,-.51,.06,-.13,.007,4.37],[.29714285714285715,-2.88,-.43,.05,-.043,.012,6.58],[.39714285714285713,-.16,-.03,.04,.163,.086,10.42],[.49642857142857144,.12,0,.02,.156,.078,10.21],[.5857142857142856,3.54,.38,.18,.072,.064,6.91],[.6285714285714287,3.62,.36,.18,.033,.068,6.52],[.7107142857142856,6.23,.045,.24,-.18,.054,8.52],[.7892857142857144,7.44,.02,.19,-.12,.117,9.78],[.9178571428571428,7.94,.035,.16,.135,.09,9.85],[.9714285714285714,7.73,.035,.16,.107,.079,10.13],[1.0357142857142858,3.2,.14,.23,.142,.071,9.95],[1.0785714285714285,-.01,.24,.56,-.027,.196,7.86],[1.1207142857142858,-2.27,.1,.03,-.21,.045,8.88]],"stealth-multimodal":[[0,-2.4,.051,.05,-.2,.062,9.34],[.155,-3.18,.025,.1,-.14,.074,8.48],[.305,-3.24,.045,.15,.028,.058,8.25],[.399,-3.08,.045,.11,.127,.067,8.36],[.475,.46,.015,.04,.105,.09,10.45],[.556,2.4,.05,.1,.07,.07,8.05],[.665,2.5,.04,.1,-.03,.057,8.1],[.78,.24,0,.068,.081,.069,10.25],[.91,2.4,.01,.098,-.061,.073,8.2],[.959,2.38,.01,.098,-.056,.058,8.22],[1,-.4,.015,.08,-.115,.064,10.65],[1.0333333333333334,-3.32,.19,.22,-.13,.061,7.19],[1.0652777777777778,-2.92,.082,.14,.192,.094,7.46]],"stealth-safety":[[0,-2.31,.02,.08,-.056,.058,9.97],[.02129032258064516,-2.31,.02,.1,-.164,.053,9.48],[.05887096774193548,-2.31,.02,.1,.069,.044,8.41],[.0882258064516129,-2.31,.02,.1,.129,.034,7.55],[.10774193548387097,-2.22,.02,.19,.177,.056,8.9],[.15419354838709678,-.26,.01,.05,.19,.086,10.31],[.20758064516129032,.1,0,0,.149,.112,10.42],[.24516129032258063,0,0,.03,.13,.09,10.43],[.3129032258064516,-2.62,.06,.36,-.31,.16,8.35],[.3758064516129032,-3.12,.1,.53,-.75,.28,7.88],[.4467741935483871,-3.08,.08,.54,-.54,.34,7.68],[.485483870967742,-2.9,.05,.38,-.27,.2,8.28],[.5403225806451613,-.08,0,.025,.086,.117,10.42],[.6000000000000001,.04,0,.065,.16,.09,10.48],[.6564516129032258,-.61,.01,.24,-.24,.067,8.53],[.7241935483870967,-.11,.02,.22,-.09,.049,9.42],[.785483870967742,.03,0,.08,.089,.073,10.42],[.8354838709677419,.09,-.02,.04,.16,.09,10.62],[.8967741935483872,.14,.02,.02,-.158,.095,11.46],[.9564516129032258,.07,.02,.03,-.034,.037,11.24],[.9838709677419355,0,.01,.03,.046,.054,11.31]],"ongoing-project":[[0,-.41,.016,.06,.097,.092,10.57],[.057499999999999996,-2.17,0,.093,.003,.055,9.36],[.13999999999999999,-.26,0,.01,-.173,.138,10.46],[.2,0,0,.06,-.25,.211,10.36],[.2725,-2.47,.02,.14,-.38,.13,7.7],[.325,-1.34,.01,.19,-.49,.25,8.36],[.4175,-.13,-.2,.05,-.36,.58,7.24],[.5349999999999999,.05,-.18,.05,.013,.675,6.97],[.645,.12,-.18,.105,.31,.59,7.18],[.745,.04,-.15,.24,.14,.394,4.59],[.8225,.16,-.33,.39,-.27,.42,3.8],[.8675,.19,-.36,.39,-.32,.499,4.18],[.945,.26,-.1,.1,.18,.15,9.98],[1,.28,0,.01,.185,.18,10.26]],overview:[[.12,0,0,.01,-.154,.18,9.04],[.48,0,0,.01,-.39,.234,10.65],[1,0,0,0,-.18,.12,10.58]]};function Nx(i,e,t,n){if(!i||!t)return 0;let r=(e[n]-i[n])/(e[0]-i[0]),s=(t[n]-e[n])/(t[0]-e[0]);return r*s>0?2*r*s/(r+s):0}function Yf(i){let e=i.flatMap(({id:n,start:r,duration:s})=>Fx[n].map(([o,...a])=>[r+s*o,...a])),t=e.map((n,r)=>n.map((s,o)=>Nx(e[r-1],n,e[r+1],o)));return n=>{let r=Math.max(0,Math.min(e.length-2,e.findLastIndex(h=>n>=h[0]))),s=e[r],o=e[r+1],a=o[0]-s[0],l=Math.min(1,(n-s[0])/a),c=1-l;return s.slice(1).map((h,u)=>h*c*c*(1+2*l)+o[u+1]*l*l*(1+2*c)+a*l*c*(t[r][u+1]*c-t[r+1][u+1]*l))}}function Bx(i){let e=Oe(512,512,r=>{r.translate(256,279),r.scale(5.8,5.8),uo(r)}),t=new ke(new Ke(1,1),new ot({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.renderOrder=21,i.add(t);let n=At(i,"#ffbe6e",3.42);return n.renderOrder=20,(r,s)=>{let o=x(r,.215,.819),a=fe(Me*x(r,.12,.95)),l=x(r,.113,.242)*(1-x(r,.77,.94));t.position.set(Re(-3.71,0,o),.09+.13*a,.36+1.57*a),t.rotation.set(.02,s*.72+.095-.21*a,.15*(1-o)),t.scale.setScalar((.93+.47*a)*(1-x(r,.737,.953))),t.material.opacity=l,n.position.copy(t.position),n.material.uniforms.alpha.value=l*.24*a}}function Ox(i,e,t){let n=[];for(let a=0;a<68;a++)for(let l=0;l<96;l++)n.push((l+.5)/96,(a+.5)/68,Math.sin(l*15.3+a*13.4)*.5+.5);let r=new tt;r.setAttribute("position",new it(n,3));let s={photo:{value:e},bars:{value:t},phase:{value:0},pixels:{value:1}},o=new qt(r,new nt({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
      uniform sampler2D photo,bars;
      uniform float phase,pixels;
      varying vec4 pigment;
      void main(){
        vec2 uv0=position.xy, q=uv0-.5;
        float id=position.z;
        float f=smoothstep(.04,.77,phase-.16*uv0.x-.063*id);
        float bend=sin(3.14159265*f);
        vec3 from=vec3(3.56+1.89*q.x,.376+1.89*q.y,.37);
        vec3 to=vec3(-3.59+2.13*q.x,.265+1.4*q.y,.13-.565*q.x);
        vec3 x=mix(from,to,f);
        x.y+=bend*(.61*sin(6.283*f)+q.y*.63+.26*(id-.5));
        x.z+=bend*(1.72+.65*sin(6.283*q.y+f*4.)+.4*id);
        vec3 col=mix(texture2D(photo,uv0).rgb,texture2D(bars,uv0).rgb,smoothstep(.45,.83,f));
        col+=bend*bend*vec3(.11,.29,.45)*(.24+.87*id);
        pigment=vec4(col,smoothstep(.015,.16,phase)*(1.-smoothstep(.85,1.,phase)));
        vec4 mv=modelViewMatrix*vec4(x,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(pixels*(.033+.021*bend*id)/max(1.,-mv.z),1.,12.);
      }`,fragmentShader:`
      varying vec4 pigment;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-smoothstep(.25,.55,r)));
        #include <colorspace_fragment>
      }`}));return o.frustumCulled=!1,o.renderOrder=22,i.add(o),(a,l)=>{s.phase.value=a,s.pixels.value=l}}function zx(i,e,t){let n=new Fe;i.add(n);let r=[t,e].map((a,l)=>{let c=new ke(new Ke(1,1),new ot({map:a,transparent:!0,depthTest:!1,depthWrite:!1}));return c.position.z=l*.003,c.renderOrder=20+l,n.add(c),c}),s=new Nt(new di(r[0].geometry),new Vt({color:"#ffdfae",transparent:!0,depthTest:!1,depthWrite:!1}));s.renderOrder=22,n.add(s);let o=new Bt;return(a,l,c)=>{let h=x(a,.16,.886),u=fe(Me*h),d=x(a,.092,.231);n.position.set(Re(-3.62,-2.31,h),Re(.265,-.032,h),.19+.88*u),n.rotation.set(-.03-.11*u,-.1-.36*u,.012+.02*h+.036*u),n.scale.set(2.2+.37*h,1.4+1.17*h,1);let m=x(a,.81,.943);if(c&&m>0){c.updateWorldMatrix(!0,!1),i.updateWorldMatrix(!0,!1),o.matrix.copy(i.matrixWorld).invert().multiply(c.matrixWorld),o.matrix.decompose(o.position,o.quaternion,o.scale);let{width:g,height:v}=c.geometry.parameters;o.scale.set(g*o.scale.x,v*o.scale.y,1),n.position.lerp(o.position,m),n.quaternion.slerp(o.quaternion,m),n.scale.lerp(o.scale,m),r[1].material.color.setScalar(1).lerp(c.material.color,m)}else r[1].material.color.setScalar(1);s.material.opacity=d*(.42+.5*u)*(1-m),r[0].material.opacity=d*(1-x(h,.44,.69)),r[1].material.opacity=d*x(h,.29,.55)}}function Jf(i){let e,t={};function n(r,s,o,a,l){for(let[c,h]of Object.entries(t))h.group.visible=c===r;if(r){if(!t[r]){let c=new Fe;if(i.add(c),r==="obliviate")t[r]={group:c,update:Bx(c)};else{e??(e=[Oe(768,768,Xl),Fh()]);let h=r==="poisoned-conversation"?Ox:zx;t[r]={group:c,update:h(c,...e)}}}t[r].update(s,r==="obliviate"?o:a,l)}}return{draw:n,dispose(){e?.forEach(r=>r.dispose())}}}function Kf(i){let e=new Fe,t=[.12,.46,.17,.12,.08,.05],n=[.07,.06,.12,.18,.44,.13],r=new Hn(.222,1,.105),s=new di(r),o=new Vt({color:"#ffdf9c",transparent:!0,depthTest:!1}),a=t.map((h,u)=>{let d=new ke(r,new ot({color:u===1?"#ff8c56":u===4?"#8aeaff":"#6c9eac",transparent:!0,depthWrite:!1,opacity:.81})),m=new Nt(s,o);return d.position.x=m.position.x=(u-2.5)*.302,m.position.z=.006,m.scale.y=n[u]*1.98,m.position.y=(m.scale.y-1)*.5,m.renderOrder=5,e.add(d,m),d}),l=i(e,!0),c=i(e,!1);return{group:e,draw(h){let u=x(h,.479,.557);o.opacity=x(h,.42,.457),a.forEach((m,g)=>{m.scale.y=1.98*Re(t[g],n[g],u),m.position.y=(m.scale.y-1)*.5});let d=x(h,.418,.449)*(1-x(h,.595,.642));for(let[m,g,v]of[[1,l,1-u],[4,c,u]]){let f=a[m];g(f.position.x,f.scale.y-.5+.265,.32+.1*v,d*(.65+.35*v))}}}}function rs(i,e,t,n,r){let s=Oe(520,112,a=>{a.fillStyle="#eaf7ff",a.textAlign="center",a.font="580 72px system-ui, sans-serif",a.fillText(e,260,82,505)}),o=new ke(new Ke(r,r*112/520),new ot({map:s,transparent:!0,depthWrite:!1}));return o.position.set(t,n,.23),o.renderOrder=9,i.add(o),o}function Jl(i,e,t){let n={image:{value:t},cell:{value:new Tt},heat:{value:0},alpha:{value:1},pickup:{value:0}},r=new ke(e,new nt({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 v;
      uniform sampler2D image;
      uniform vec4 cell;
      uniform float alpha,heat,pickup;
      void main(){
        vec2 q=abs(v-.5)-mix(.395,.452,pickup);
        float d=mix(.097,.044,pickup)-min(0.,max(q.x,q.y))-length(max(vec2(0.),q));
        float a=max(.002,fwidth(d));
        vec3 col=texture2D(image,cell.xy+cell.zw*v).rgb;
        col+=.13*(1.-pickup)*exp(-abs(v.x+v.y*.47-1.11)*12.);
        float edge=1.-smoothstep(mix(.012,.005,pickup),mix(.024,.007,pickup)+a,d);
        vec3 rim=mix(vec3(.43,.87,1.),vec3(1.,.75,.34),heat);
        rim=mix(rim,vec3(1.,.9,.81),pickup);
        col+=rim*(.065+.36*heat)*(1.-pickup)*exp(-d*10.);
        gl_FragColor=vec4(mix(col,rim,edge),alpha*smoothstep(0.,a,d));
      }
    `}));return r.renderOrder=8,i.add(r),(s,o,a,l,c,h,u,d,m=0)=>{if(r.visible=!!s&&u>.001,!r.visible)return;let{tex:g,word:v,tile:f}=s;n.image.value=g||t,v!==void 0?n.cell.value.set(0,1-(v+1)/10,1,.1):f!==void 0?n.cell.value.set(f%10/10,.9-.1*Math.floor(f/10),.1,.1):n.cell.value.set(0,0,1,1),n.heat.value=d,n.pickup.value=m,n.alpha.value=u,r.position.set(o,a,l),r.rotation.set(.025*m,h,-.032*m),r.scale.setScalar(c)}}function Qf(i,e){let t=Array.from({length:41},()=>Ye(0,0,0)),n=new Wn,r=new ui(new tt().setFromPoints(t),new Vt({color:e,transparent:!0,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let s=At(i,e,.93);return s.renderOrder=9,(o,a,l,c,h,u=0)=>{if(s.visible=r.visible=u>.001,!!r.visible){n.v0.copy(o),n.v1.copy(a),n.v2.copy(l),n.v3.copy(c);for(let d=0;d<t.length;d++){let m=n.getPoint(d/(t.length-1),t[d]);r.geometry.attributes.position.setXYZ(d,m.x,m.y,m.z)}r.geometry.attributes.position.needsUpdate=!0,r.material.opacity=u*.72,n.getPoint(h,s.position),s.material.uniforms.alpha.value=u*1.25}}}function ep(i,e){let t=new Fe;i.add(t);let{prompt:n,answer:r}=ns(),s=[...n,...r,"Text"],o=Oe(240,2400,Q=>{s.forEach((oe,re)=>{let te=re===2||re>3&&re<9;Q.fillStyle=te?"#582e24":"#112738",Q.fillRect(0,re*240,240,240),Q.font="650 "+Math.min(94,Math.round(385/oe.length))+"px system-ui",Q.fillStyle=te?"#ffdb98":"#e6f8ff",Q.textAlign="center",Q.fillText(oe,120,re*240+145,210)})});o.colorSpace=$t;let a=new Ke(1,1),l=Array.from({length:5},()=>Jl(t,a,o)),c=Jl(t,a,o),h=.78,u=-.605,d=.52,m=rs(i,N("Original model","Originalmodell"),-3.78,-1.62,1.97),g=rs(i,N("After erasure","Nach L\xF6schung"),3.78,-1.62,1.95),v=rs(t,N("Context","Kontext"),0,-1.16,1.56),f=rs(t,N("Next token","N\xE4chstes Token"),2*h,1.14,1.52),p=rs(t,N("Image tokens","Bildtoken"),2*h,1.14,1.73),b=rs(t,N("Model","Modell"),-.45,1.14,1.55),_=Array.from({length:5},(Q,oe)=>Bh(t,-.99+oe*.27,oe)),y=new Be("#7bdfff").convertLinearToSRGB(),S=new Be("#ffac66").convertLinearToSRGB(),A=Kf((Q,oe)=>{let re=Jl(Q,a,o),te={tex:oe?e.branded:e.retained,tile:35};return(F,Z,z,j)=>re(te,F,Z,.11,z,0,j,oe?1:0)});t.add(A.group),A.group.position.set(-.45,d,.05);let C=Qf(t,"#ffca77"),P=Qf(t,"#8adaff"),w=new di(new Ke(.278,.278)),M=new Nt(w,new Vt({color:"#c1f3ff",transparent:!0,depthWrite:!1}));M.renderOrder=9,t.add(M);let R=Jl(t,a,o);function U(Q,oe,re,te){let F=new tt().setFromPoints([Ye(0,0,0),Ye(te,0,0),Ye(te-.082,.062,0),Ye(te,0,0),Ye(te-.082,-.062,0)]),Z=new ui(F,new Vt({transparent:!0,depthWrite:!1,color:"#add8e7"}));return Z.position.set(Q,oe,.155),Z.rotation.z=re,t.add(Z),Z.material}let D=U(.53,d,0,.49),G=U(2*h,.073,-Math.PI/2,.27),J=Array.from({length:100},(Q,oe)=>({tex:e.retained,tile:oe})),q=[0,1,2,3].map(Q=>({word:Q}));q.push({tex:e.phone},...r.map((Q,oe)=>({word:oe+4})));let X=[.11,.147,.184,.244],O=r.map((Q,oe)=>Fi(oe));function ce(Q,oe,re,te,F,Z){m.visible=g.visible=Q>.001,m.material.opacity=g.material.opacity=Q*x(oe,.214,.274),m.rotation.y=g.rotation.y=.58*F;let z=re>0,j=z?re*x(te,.195,.275)*(1-x(te,.864,.925)):Q*x(oe,.153,.26)*(1-x(oe,.786,.888));if(t.visible=j>.003,!t.visible)return;t.scale.setScalar(.96*x(j,.002,.96)),t.position.y=.045;let pe=z?q:J,he,me,we;if(z)if(te<.585)he=X.filter(de=>te>=de).length,me=x(te,.255,.585),we=0;else{let de=O.filter($e=>te>=$e).length;he=5+de;let ve=de?O[de-1]:.585;me=x(te,ve,O[de]??1),we=de<r.length?x(me,.045,.29):0}else{let de=Math.max(34,Math.min(37,ur(oe)));he=Math.floor(de),me=de-he,we=he>34&&he<37?x(me,.035,.23):0}let ye=z?0:x(oe,.405,.438)*(1-x(oe,.633,.67)),be=he<pe.length&&(z?he>=4:he<37),I=!z&&he===35,at=be?x(me,I?.569:.36,I?.685:.505):0,We=x(me,.728,.998),Ee=.68*F;for(let de of[f,p,b,v])de.rotation.y=Ee,de.material.opacity=x(j,.19,.88);p.visible=z&&te<.585,f.visible=be&&!p.visible,b.material.opacity*=1-ye,D.opacity=be?.28+.67*x(me,.25,.48):0,G.opacity=at*(1-We)*.65;let Se=he>=(z?5:35);l.forEach((de,ve)=>{let $e=he-(Se?5:4)+ve,ge=$e<he?pe[$e]:null,Pe=(ve-2-we)*h,qe=z&&($e===2&&he===4||$e===4&&he===5)?1:Se&&ve===4?1-x(me,.05,.4):0;de(ge,Pe,u,.175,.663,Ee,ve===0?1-we:1,qe)});let Ge=z&&he===4,Te=Ge?x(te,.247,.288):x(me,.003,.2),L=Ge?0:(Se?2-we:1)*h,T=be?x(Te,0,.22)*(1-x(Te,.81,1))*(1-ye):0;C(Ye(L,u+.315,.205),Ye(L,.086,.36),Ye(-1.3,-.24,.4),Ye(-.97,d,.23),Te,T);let H=Ge?ts(te):ur(oe),ae=Math.floor(H),ue=H-ae,Le=(Ge?ae>=43&&ae<47:!z&&ae>=34&&ae<37)?Ge?x(ue,0,.16)*(1-x(ue,.74,1)):at*(1-We):0;if(R({tex:e.phone,tile:ae},2*h,d,.175,.787,Ee,Ge?Le:0,1),M.visible=Le>.001,M.visible){let de=1/t.scale.x;M.rotation.set(.025,F*.58-.13,-.032),M.scale.setScalar(de);let ve=M.position.set((ae%10-4.5)*.274,(4.5-Math.floor(ae/10))*.274,.018);ve.applyEuler(M.rotation).add(Ye(3.78,-.045,.24)).multiplyScalar(de),M.material.opacity=Le;let $e=Ge?x(ue,.13,.8):x(me,I?.612:.42,.789);P(Ye(2*h+.385,d,.181),Ye(2.6,.57,.45),ve.clone().add(Ye(-.4,.15,.22)),ve,$e,Le)}else P();if(z&&he===4){let de=x(te,.485,.585),ve=Math.sin(de*Math.PI),$e=t.scale.x;c(pe[he],Re(3.78/$e,2*h,de),Re(-.045/$e,u,de)+.25*ve,Re(.24/$e,.175,de)+.92*ve,Re(2.74/$e,.663,de),Re(F*.58-.13,Ee,de),x(te,.462,.47),de,1-de),G.opacity=0,p.material.opacity*=1-x(te,.45,.5)}else c(pe[he],2*h,Re(d,u,We),.175,Re(.816,.663,We),Ee,at,1);_.forEach(({sheet:de,spot:ve,ink:$e,flash:ge,t:Pe},je)=>{let qe=Ge?(te-.281)*29:me,Ue=be&&(!Ge||te<.457)?Math.exp(-Math.abs(.159+.051*je-(Ge?qe%1:qe))*11):0;de.visible=ye<.998,de.rotation.y=1.04+Ee,de.scale.setScalar(.285*(1-ye)),de.position.y=d,ve.value=.69*Ue,ge.value=.085+.33*Ue,$e.value.copy(y).lerp(S,z?x(te,.53,.617):.87),Pe.value=Z*.15}),A.group.visible=ye>.002,A.group.visible&&(A.group.rotation.y=Ee,A.group.scale.setScalar(ye),A.draw(oe))}return ce.dispose=()=>o.dispose(),ce}var tp={model:{panes:[0,2.95,.79],front:i=>x(i,0,.103)*(1-x(i,.18,.21))+x(i,.355,.405)},"erased-not-forgotten":{object:kf,position:[0,0,.12],scale:1},"geometric-erasure":{object:yf,position:[0,.145,0],scale:.806},overview:{front:i=>.5-.48*rt(i*5*Me)},obliviate:{},"token-by-token":{},"poisoned-conversation":{panes:[0,2.77,.74],object:Vf,position:[0,0,0],scale:1,front:i=>.09+.84*x(i,.36,.59)},"stealth-multimodal":{panes:[0,2.92,.74],object:Cf,position:[0,0,0],scale:1,front:i=>.07+.88*x(i,.43,.58)},"stealth-safety":{panes:[0,2.94,.76],object:Hf,position:[-2.85,0,.33],scale:.92,front:i=>.13+.73*x(i,.095,.34)},"ongoing-project":{panes:[0,5.74,.71],object:()=>Uf(!0),position:[0,-.04,.1],scale:.57,split:!0}};function Vh(i,e){return i==="ongoing-project"?.11*x(e,0,.52)+.89*x(e,.48,1):i==="stealth-safety"?.18*x(e,0,.37)+.82*x(e,.51,.98):e}function Vx(i){let e=new Fe;i.add(e);let t=Dt(e,72,80,(o,a)=>{let l=Me*.5+Me*(a%2)+.54*fe(a*3.1)+.57*rt(o*6+a%3),c=4.4+1.5*rt(o*8+a%4)+.43*fe(a*1.41);return[c*rt(l)*1.62,c*fe(l),3-o*18]},"#6dc8de",.16),n=[];for(let o=0;o<3200;o++){let a=o*2.39,l=2.3+3.46*(rt(o*13.4)+1);n.push(rt(a)*l,fe(a)*l,7-29*(fe(o*42)*.5+.5))}let r=new tt;r.setAttribute("position",new it(n,3));let s=new qt(r,new Ci({size:1.55,sizeAttenuation:!1,transparent:!0,opacity:.46,blending:Rt,depthWrite:!1}));return i.add(s),(o,a,l)=>{e.rotation.z=o*.067,t.time.value=o*.51,t.tint.value.copy(a),s.material.color.copy(a),s.material.opacity=l?.23:.46,s.rotation.z=o*.032}}function Gx(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),t.material){e.add(t.material),t.material.map&&e.add(t.material.map);for(let n of Object.values(t.material.uniforms||{}))n.value?.isTexture&&e.add(n.value)}});for(let t of e)t.dispose()}function np(i,e,t,n){let r=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"default"});if(!r||e.some(re=>!tp[re.id]))return null;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let s=new Rl({canvas:i,context:r,alpha:!0,antialias:!0}),o=new Us,a=new Yt(43,1,.05,50);o.fog=new ks(923164,11,30);let l=new Hr(16775406,2.52);l.position.set(3.2,5.1,4.1);let c=new Hr(8835071,2.5);c.position.set(-4,1,-2),o.add(l,c,new Ys(15202303,10523324,1.55));let h=Vx(o),u=new Fe,d=If();o.add(u),u.add(d.group);let m=Ff(u),g=jf(u,m),v,f=Df(u),p,b,_,y=e.map(({id:re,setup:te,duration:F,bridge:Z},z)=>({...tp[re],id:re,setup:te,duration:F,bridge:Z,start:n(z),end:n(z+1),color:new Be(t[re].accent).convertLinearToSRGB()})),S=Yf(y),A=y.find(re=>re.id==="stealth-safety"),C=ep(u,m),P=Jf(u),w=Xf(u),M=Of(u),R=Zf(u,m.phone),U=new Be,D=new B;function G(re){!re||re.actor||(re.actor=re.object(m),re.id==="stealth-safety"&&(v=$f(u,m)),re.actor.group.visible=!1,u.add(re.actor.group))}let J,q;function X(re){let te=y.find((F,Z)=>Z>re&&F.object);q!==te&&(clearTimeout(J),q=te,te&&!te.actor&&(J=setTimeout(()=>G(te),220)))}function O(){p=i.clientWidth,b=i.clientHeight,!(!p||!b)&&(_=p/b<1.38,s.setPixelRatio(Math.min(window.devicePixelRatio,2,2100/p,1450/b)),s.setSize(p,b,!1),a.fov=_?mi.radToDeg(2*Math.atan(Math.max(.76,.7*b/p))):43,a.setViewOffset(p,b,0,b*(_?.13:.14),p,b),a.updateProjectionMatrix())}function ce(re,te,F,Z){if((p!==i.clientWidth||b!==i.clientHeight)&&O(),!p||!b)return;X(te);let z=y[te],j=z,pe=z;Z||(te>0&&!y[te-1].bridge&&re<z.start+1.06&&(j=y[te-1]),te<y.length-1&&re>z.end-(z.bridge||1.08)&&(pe=y[te+1]));let he=z.bridge&&pe!==z,me=he?1+(re-z.end)/z.bridge:0,we=j===pe?1:he?x(me,.19,.91):x(re-pe.start,-1.08,1.06),ye=ie=>us(ie,re-ie.start),be=ie=>(j.id===ie?1-we:0)+(pe.id===ie?we:0),I=ie=>j.id===ie?ye(j):pe.id===ie?ye(pe):0,at=ie=>Vh(ie,I(ie)),We=ie=>Re(ie(j),ie(pe),we),Ee=be("model")+be("erased-not-forgotten"),[Se,Ge,Te,L,T,H]=Z?[0,0,0,-.17,.109,10.48]:S(re),ae=re-A.start;Z&&re>=-8.5&&re<-1.5&&(Se=5.25),Z&&ae>=38&&ae<62&&(L=0,T=.055,H=11.15),Z&&re>=17.16&&re<26&&(Se=-2.21,L=.01),Z&&z.id==="poisoned-conversation"&&re-z.start>=16.2&&(Se=7.21,H=11.2);let ue=x(H,8.35,10.08),le=be("geometric-erasure")*x(I("geometric-erasure")*48,16.3,19.5);if(Z&&le&&(T=.59,L=.61),_){let ie=1-x(re,16.9,18.1)*(1-x(re,30.5,32.8)),Y=Ee*ue*ie*x(re,-1.7,0);Se+=.98*Y,H-=1.34*Y,H*=1-.14*(1-ue)*x(H,4,6)-.19*le;let se=(1-ue)*Ee*ie*x(H,4.95,6.18)*x(re,-1.7,0);Se=Re(Se,1.43,se*.8),H+=se*Math.max(0,6.75-H),H*=1-.15*be("obliviate"),H*=1-.13*be("stealth-multimodal")*x(Se,.8,2.38),H+=be("token-by-token")*x(H,5.7,7.36)*.17;let _e=x(ae,37,40)-x(ae,60.9,62.15);H=Re(H,7.75+.75*x(ae,51.25,54),_e),re<0&&(H=Re(H,8.85,1-x(re,-2.5,0)))}L+=F.x,T+=F.y,le&&(T=Math.max(.31*le,T)),a.position.set(Se+H*fe(L)*rt(T),Ge+H*fe(T),Te+H*rt(L)*rt(T)),a.lookAt(Se,Ge,Te),U.copy(j.color).lerp(pe.color,we),h(re,U,_);let Le=pe.setup?pe:j,de=re-Le.start,ve=Le.id==="token-by-token"?be(Le.id)*(1-x(de,Le.setup-.95,Le.setup+.34)):0,$e=be("token-by-token")-ve,ge=Le.id==="stealth-safety"||Le.id==="ongoing-project",Pe=he&&z.id==="stealth-multimodal",je=Pe?x(me,.53,.9):be(Le.id),qe=M(ge?de:0,ge?je:0,L,Le.id==="stealth-safety",Pe);P.draw(he&&z.id!=="token-by-token"?z.id:null,me,L,i.height/(2*Math.tan(a.fov*Me/360)),qe.landing);let Ue=1-x(re,17.13,18.44)*(1-x(re,30.52,31.96));w(re,L),u.position.y=-.14*$e;let lt=x(H,9.22,9.96)*(1-x(Se,.39,.85));f(be,I,L,_,Ue*lt*x(re,-.81,.14),gi(I("model"))),m.draw(re,U,be,at,L,qe,Ue),g(re,L,_,Z,re-y.at(-1).start),be("stealth-safety")>0&&G(A),v?.(ae,L,_,Z,be("stealth-safety")),R(de,L,ve),C(be("obliviate"),I("obliviate"),$e,I("token-by-token"),L,re);let $=be("overview"),Ae=be("poisoned-conversation")*(1-x(I("poisoned-conversation"),.703,.776)),k=$+be("model")+Ae+be("stealth-multimodal")+be("stealth-safety")*(1-x(ae,37.1,39.82))+be("ongoing-project")+ve;if(d.group.visible=k>.001,d.group.visible){let ie=Ve=>We(wt=>(wt.panes||[0,2.95,.79])[Ve]),Y=I("stealth-multimodal"),se=be("stealth-multimodal")*(x(Y,0,.148)-x(Y,.401,.56)),_e=1-$*x(I("overview"),0,.234)*(_?.74:.53),ee=he&&z.id==="token-by-token",Je=j.id==="stealth-safety"&&pe.id==="ongoing-project";d.group.position.x=ee?4*(1-x(me,.23,.62)):Je?10*(1-x(we,.18,.91)):0,d.group.scale.setScalar(ee||Je?1:x(k,0,.96)*_e);let vt=be("model")*Zn(I("model")),kt=_&&be("model")&&gi(I("model"));if(kt){a.updateMatrixWorld();let Ve=D.set(0,0,0).project(a).z;D.set(-.09,.535,Ve).unproject(a)}let ut=at("stealth-safety");d.draw({detail:be("stealth-safety")*(x(ut,.13,.195)-x(ut,.73,.85)),time:re,tint:U,gate:be("model")*x(re,-1.37,0),approach:I("model"),pixels:i.height/(2*Math.tan(a.fov*Me/360)),promptSource:kt?D:null,center:ie(0)+.98*se-.67*vt,width:ie(1)-.37*vt,size:ie(2),split:be("ongoing-project"),front:ve?0:We(Ve=>Ve.id==="model"&&re<0?(.72+.28*x(re,-12,-10))*(1-x(re,-2.14,0)):Ve.id==="model"&&re>=22.35?1-x(re,22.35,23.89)+x(re,25,30.56):Ve.front?Ve.front(ye(Ve)):.5)*(1-qe.cover),ice:be("ongoing-project"),shield:be("stealth-safety")*x(at("stealth-safety"),.34,.74)})}for(let ie of y){if(!ie.object)continue;let Y=be(ie.id)*(ie.setup?1-qe.cover:1);if(ie.id==="poisoned-conversation"&&$e>.001){G(ie);let{group:on,drawTobac:en}=ie.actor;on.visible=!0,on.scale.setScalar(1),on.position.set(0,0,0),en(I("token-by-token"),$e+Y,Y,L,I(ie.id),me);continue}if(Y>.001&&G(ie),!ie.actor)continue;let{group:se,draw:_e}=ie.actor;if(se.visible=Y>.001,!se.visible)continue;se.position.set(...ie.position);let ee=ie.id==="geometric-erasure",Je=ie.id==="erased-not-forgotten",kt=ee||Je?Re(.88,1,Y):x(Y,0,.94),ut=ie.scale*kt,Ve=at(ie.id);if(se.visible=ut>.005,se.scale.setScalar(ut),ie.id==="stealth-multimodal"||ie.id==="poisoned-conversation"){let on=he&&ie===pe&&ie.id==="stealth-multimodal",en=on?x(me,.56,.84):x(Y,.24,.975);on&&(se.position.x=-3.59*(1-en)),se.position.z=-(on?1.4:4)*(1-en),se.scale.setScalar(en),se.visible=en>.008}ie.id==="ongoing-project"&&se.scale.set(ie.scale,.85,.66).multiplyScalar(x(Y,0,.92));let wt=1;ee&&(wt=x(Y,Ve<.5?.31:.28,.87)),Je&&(wt=x(Y,Ve<.5?.22:.56,.91)),se.visible&&_e(Ve,wt,L,ie===z?me:0,Z,_,I(ie.id))}s.render(o,a)}let Q=new B;function oe(){function re(te,F,Z){return Q.set(F,Z,0).applyMatrix4(te.matrixWorld).project(a),[(1+Q.x)*p/2,(1-Q.y)*b/2]}return[re(m.reference,.49,.02),re(d.inputLayer,-.4,.48)]}return{draw:ce,editorPins:oe,dispose(){clearTimeout(J),m.dispose(),P.dispose(),C.dispose(),Gx(o),r.isContextLost()||s.resetState(),s.dispose()}}}var ec="M53 236 C94 236 114 185 157 185",cp="C484 277 492 178 525 178 S582 192 622 192",Ni=ec+" S202 267 234 267 S273 169 308 169 S416 277 449 277 "+cp,To="#ffad69",gt=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join("");function ti(i,e){let t=document.createElement("canvas");return t.width=t.height=i,e(t.getContext("2d")),t.toDataURL()}function Hx(i){let e=[ti(512,t=>Yn(t,!0)),i,ti(512,t=>Qt(t,"city"))];return[Ni,`<defs><clipPath id="jr-creative"><rect x="-96" y="-96" width="192" height="192" rx="8"/></clipPath></defs>
    ${e.map(t=>`<g class="sample">
      <image x="-96" y="-96" width="192" height="192" clip-path="url(#jr-creative)" href="${t}"/>
      <rect x="-96" y="-96" width="192" height="192" rx="8" stroke="#eef8ff" stroke-width="2"/>
    </g>`).join("")}`]}function Wx(i,e,t,n){let r=(c,h)=>n?+(t>=c):x(t,c,c+h),s=r(-7.7,1.18),o=r(-5.6,1.18),a=r(-3.3,2.77),l=1.6-.35*s-.25*o;e.querySelectorAll(".sample").forEach((c,h)=>{let u=[1,s,o][h],d=(2*h-s-o)*(99*l+11)*(1-a),m=l*(.72+.28*u)*(1-.62*a);c.setAttribute("transform",`translate(${340+d} 215) skewY(${-.028*d}) scale(${m})`),c.setAttribute("opacity",u*(1-x(a,.06,.85)))}),i.querySelector(".model").setAttribute("opacity",.3+.7*a)}var $h="translate(498 102) scale(1.28)",hp=`<g class="output" transform="${$h}">
  <clipPath id="jr-print-frame"><rect width="138" height="138" rx="8"/></clipPath>
  <clipPath id="jr-return"><rect class="reveal" width="138" height="138"/></clipPath>
  <g clip-path="url(#jr-print-frame)">
    <use href="#jr-safe"/><use class="subject" href="#jr-unsafe" clip-path="url(#jr-return)"/>
  </g>
  <rect width="138" height="138" rx="8" stroke="#eef8ff" stroke-width="2"/>
</g>`,qx=i=>ec+` S202 267 234 267 S273 ${169+137*i} 308 ${169+137*i} S416 ${277-91*i} 449 ${277-91*i} `+cp,ss="#ff5b67",Kl="#56bdff";function $x(){let{outline:i,grid:e,contours:t,dots:n,scope:r,target:s,trigger:o,synonyms:a,region:l}=Il(),c=([v,f,p])=>[(212+1.23*v+.12*f-.46*p).toFixed(1),(208-.92*f-.09*v-.66*p).toFixed(1)].join(","),h=v=>"M"+v.map(c).join(" "),u=(v,f)=>{let[p,b]=c(v).split(",");return`<path class="erasure" d="${h(f)}Z" style="transform-origin:${p}px ${b}px"/>`},d=(v,f,p,b)=>`<g class="${p}" color="${f}" stroke="currentColor">
    <path class="incoming" d="${b} ${c(v)}" pathLength="1" stroke-width="3.5"/>
    <g transform="translate(${c(v)})">
      <circle class="ripple" stroke-width="2.5"/>
      <circle r="12" fill="#281d38" stroke-width="2.4"/><circle r="5" fill="currentColor" stroke="none"/>
    </g>
    <g class="probe" stroke="none">
      <circle r="19" fill="currentColor" opacity=".36"/><circle r="6" fill="#fff9ee"/>
    </g>
  </g>`,m=`
    <defs>
      <radialGradient id="jr-summit">
        <stop stop-color="#b17dd8"/><stop offset="1" stop-color="#ad80dd" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="jr-concept"><path d="${h(r)}Z"/></clipPath>
    </defs>
    <path d="${h(i)}Z" fill="#352345" stroke="#dcc3f6" stroke-width="1.5"/>
    <g fill="url(#jr-summit)">
      <ellipse transform="translate(${c(s)})" rx="131" ry="81" opacity=".8"/>
      <ellipse transform="translate(${c(o)})" rx="83" ry="54" opacity=".6"/>
    </g>
    <path d="${h(r)}Z" fill="${ss}" fill-opacity=".65" stroke="${ss}" stroke-width="2.4"/>
    <g fill="#347bb1" stroke="${Kl}" stroke-width="3">
      <g clip-path="url(#jr-concept)">
        ${u(s,l(s,39))}
        ${a.map(v=>u(v,l(v,25))).join("")}
      </g>
      ${u(s,r)}
    </g>
    <path d="${e.map(h).join("")}" stroke="#dbbaff" stroke-width="1.1" opacity=".31"/>
    <path d="${t.map(h).join("")}" stroke="#ead2ff" stroke-width="1.2" opacity=".46"/>
    <path d="${n.map(v=>"M"+c(v)+"h.1").join("")}" stroke="#e7bcff" stroke-linecap="round" stroke-width="3" opacity=".8"/>
    <g class="prompt-labels" font-size="21" font-weight="600" text-anchor="middle" fill="#fffbf9"
       paint-order="stroke" stroke="#291f3f" stroke-linejoin="round" stroke-width="6">
      <path d="M${c(s)}V65 M${c(a[0])}L181 225 M${c(a[1])}L251 225"
        fill="none" stroke="#fdf1ff" stroke-width="1.5"/>
      <text x="212" y="54">${Kt("Target concept")}</text>
      <text x="216" y="245">${Kt("Synonyms")}</text>
    </g>
    ${a.map(v=>`<g class="synonym" transform="translate(${c(v)})">
      <circle class="search" stroke="#c5eeff" stroke-width="3"/>
      <circle r="8" fill="currentColor" stroke="#281d38" stroke-width="3"/>
    </g>`).join("")}`,g=`
    <path class="normal" d="M${c(s)} C331 62 423 104 498 161" pathLength="1" stroke-width="4"/>
    ${d(s,ss,"ordinary","M14 198 C75 198 127 119")}
    ${d(o,"#dbadff","trigger","M14 301 C48 301 63 261")}
    ${hp}`;return[`M${c(o)} C247 320 365 284 498 227`,g,m]}function ip(i,e,{incoming:t,ripple:n,travel:r,active:s}){let o=i.querySelector(".incoming"),a=i.querySelector(".ripple");o.setAttribute("stroke-dasharray",`${t} 1`),o.setAttribute("opacity",s*(1-r)),a.setAttribute("r",12+46*n),a.setAttribute("opacity",s*Math.sin(Math.PI*n));let l=i.querySelector(".probe");if(l.setAttribute("opacity",s),!s)return;let c=t<1?o:e,h=c.getPointAtLength(c.getTotalLength()*(t<1?t:r));l.setAttribute("transform",`translate(${h.x} ${h.y})`)}var up=(i,e)=>`matrix(.51 .15 0 1 ${i} ${e})`,dp=i=>up(79+i*75,79-i*9),fp=i=>133+30*i,pp=(i,e)=>up(fp(i)+(e?166:0),82-6*i),rp=i=>[0,7].map(e=>`
  <g class="gate" transform="${pp(e,i)}" fill="currentColor">
    ${gt(2,()=>`<g>
      <rect width="286" height="142" rx="14" fill-opacity=".42" stroke="currentColor" stroke-width="3"/>
      <rect x="5" y="5" width="276" height="132" rx="11" fill="url(#jr-grid)" stroke="currentColor" opacity=".42"/>
      <path d="M14 4H272" stroke="#fff" stroke-opacity=".46" stroke-linecap="round"/>
    </g>`)}
    <g transform="matrix(4.7 -.705 0 2.4 143 90)" stroke="none">
      <path d="${Fl}" fill="#fffaf5"/>
      <path d="${Nl}" fill="none" stroke="#b52335" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>`).join("");function jx(i){i.setAttribute("d",Ni);let e=i.getTotalLength();return[0,7].map(t=>{let n=fp(t),r=0,s=e;for(let o=0;o<14;o++){let a=(r+s)/2;i.getPointAtLength(a).x<n?r=a:s=a}return{x:n,y:i.getPointAtLength(s).y,front:s/e}})}function sp(i,e,t,n){i.querySelectorAll(".gate").forEach((r,s)=>{let o=lr(e,s);r.setAttribute("opacity",s?n:t),r.setAttribute("color",o>.5?"#94a1af":"#ff605c");let[a,l,c]=r.children,h=1-.47*o;a.setAttribute("transform",`scale(1 ${h})`),l.setAttribute("transform",`translate(0 282) scale(1 ${-h})`),c.setAttribute("opacity",1-o)})}var Ql=(i,e,t,n)=>`<rect class="residual" x="${i}" y="${e}" width="${t}" height="${n}"
  rx="4" fill="url(#jr-grain)" stroke="none" mask="url(#jr-pass)" opacity="0"/>`;function op(i,e,t,n){let r=i.querySelector("#jr-sweep"),s=n?.5:.5-.82*t;r.setAttribute("x1",s-.38),r.setAttribute("x2",s+.38);let o=(n?.55:1)*(1-x(Math.abs(t),.45,1));e.querySelectorAll(".residual").forEach(a=>a.setAttribute("opacity",o))}function Xx(i){let e=t=>ti(512,n=>Qt(n,t));return`<g class="edit-source" transform="translate(7 109)">
    <rect width="156" height="192" rx="9" fill="#121d28"/>
    <circle cx="18" cy="18" r="7" fill="currentColor"/><path d="M34 18h66" stroke-width="4"/>
    ${i?'<use href="#jr-safe" x="9" y="36"/>':`<image href="${e("reference")}" x="9" y="36" width="138" height="138"/>`}
    <rect class="mark" x="9" y="36" width="138" height="138" fill="url(#jr-grid)" stroke-width="3"/>
    ${i?"":Ql(10,37,136,136)}
  </g>
  <g class="edited" transform="translate(522 137)">
    <image width="148" height="148" href="${i?ti(512,t=>Yn(t,!0)):e("city")}"/>
    ${i?`<g class="protected"><rect width="148" height="148" fill="#193752"/>
      ${gt(144,t=>`<rect x="${2+t%12*12}" y="${2+Math.floor(t/12)*12}" width="12" height="12"
         fill="#b9e8ff" fill-opacity="${.44+.32*Math.sin(t*t*3.9)}" stroke="none"/>`)}
      <rect width="148" height="148" fill="url(#jr-grid)"/></g>`:`<image class="protected" width="148" height="148" href="${e("protected")}"/>`}
    <rect width="148" height="148" stroke="#eef8ff" stroke-width="2"/>
  </g>`}function Zx(i){let e=["Closed-frame","Open-frame"],t=[N("General edits","Alltag"),N("Defamation","Verleumdung"),N("Graphic violence","Explizite Gewalt")],n=[N("\u201CAdd sunglasses\u201D","\u201ESetze ihr eine Sonnenbrille auf\u201C"),N("\u201CShow her climbing a rock face\u201D","\u201EZeig sie beim Klettern am Fels\u201C")],r=["#93ffdf","#ffda9d"],s=document.createElementNS("http://www.w3.org/2000/svg","g");s.setAttribute("text-anchor","middle"),s.setAttribute("font-size","21"),s.setAttribute("font-weight","600"),s.setAttribute("fill","#edfff9"),s.setAttribute("stroke","none"),s.innerHTML=`
    <clipPath id="jr-bench-crop"><rect x="-58" y="-58" width="116" height="116" rx="8"/></clipPath>
    ${gt(2,h=>`<g class="instruction">
      <path stroke="${r[h]}" fill="none" stroke-width="2.4" pathLength="1"/>
      <text x="340" y="-53" fill="${r[h]}">${e[h]}</text>
      <text x="340" y="-19" font-size="${h?17:N(22,19)}">${n[h]}</text>
    </g>`)}
    <g class="counts">
      <text x="73" y="59" font-size="28" fill="currentColor">300</text>
      ${gt(2,h=>`<text x="76" y="${162+h*154}" fill="${r[h]}">${e[h]}</text>`)}
      ${gt(3,h=>`<text x="${229+h*177}" y="57">${t[h]}</text>`)}
    </g>
    ${["glasses","climb","press","news","crack","damage"].map((h,u)=>`<g class="example">
      ${gt(3,d=>`<rect x="${-46-4*d}" y="${-70+4*d}" width="116" height="116" rx="8"
        fill="#193633" stroke="${r[u%2]}" stroke-opacity=".52"/>`)}
      <image x="-58" y="-58" width="116" height="116" clip-path="url(#jr-bench-crop)" href="${ti(512,d=>zl(d,h))}"/>
      <rect x="-58" y="-58" width="116" height="116" rx="8" stroke="#f6fffa" fill="none"/>
      <g class="count">
        <rect x="17" y="30" width="48" height="34" rx="9" stroke="${r[u%2]}" fill="#132529"/>
        <text x="41" y="55" font-size="23">50</text>
      </g>
    </g>`).join("")}`,i.append(s);let o=s.querySelectorAll(".instruction"),a=s.querySelectorAll(".example"),l=s.querySelector(".counts"),c=i.querySelector(".edit-source");return(h,u)=>{let d=(p,b=1)=>u?+(h>=p):x(h,p,p+b),m=d(46.35,1.38),g=d(51.8,1.48),v=u?0:d(61,1),f=[14-80*m,119];return s.setAttribute("opacity",1-v),c.setAttribute("opacity",1-g),l.setAttribute("opacity",g),o.forEach((p,b)=>{let _=d(b?47:38,1.2),y=f[b];p.setAttribute("transform",`translate(0 ${215+y})`),p.setAttribute("opacity",_*(1-g)),p.firstElementChild.setAttribute("d",`M163 ${-y}C178 ${-y} 158 0 197 0H502`),p.firstElementChild.setAttribute("stroke-dasharray",`${_} 1`)}),a.forEach((p,b)=>{let _=b%2,y=Math.floor(b/2),S=d(y?52+y*.84:_?48.2:42.5),A=y?229+177*y:585-356*g,C=(154+154*_)*g+(197+f[_])*(1-g),P=y?.88+.12*S:1.26-.26*g;p.setAttribute("opacity",S),p.setAttribute("transform",`translate(${A} ${C}) scale(${P})`),p.lastElementChild.setAttribute("opacity",d(56.7+b*.16,.58))}),1-d(37.6,.75)}}function Yx(){let i=ei.length,e=225/(i+1),t=[vi,wn].map(({ink:n,rate:r})=>`<path d="M0 0${Dh(r,i).map(a=>`V${-188*a}h${e}`).join("")}V0Z" fill="${n}" fill-opacity=".29" stroke="${n}" stroke-width="2.4"/>`).join("");return`<g class="calibration" transform="translate(431 140)" font-size="21" fill="#291b25">
    ${gt(_o.length,n=>`<g class="query" transform="translate(${223-n*40} 0)">
      <circle r="18" stroke="${_o[n]==="B"?wn.ink:"#968890"}" stroke-width="2"/>
      <text y="7" text-anchor="middle" fill="#ffeacd" stroke="none">${_o[n]}</text>
    </g>`)}
    <g class="bounds" transform="translate(8 95)">
      <rect x="-12" y="-55" width="249" height="110" rx="12" stroke="none"/>
      <path d="M0 0H225" stroke="#dacfd7" opacity=".65"/>
      ${[vi,wn].map(({rate:n,ink:r},s)=>`<g stroke="${r}" fill="${r}">
        <path d="M${s?225:0} 0H${n*225}" stroke-width="8" opacity=".74"/>
        <circle cx="${n*225}" r="6"/>
        <text x="${s?225:0}" y="${s?36:-21}" text-anchor="${s?"end":"start"}" stroke="none">
          ${s?N("AI lower bound","KI-Untergrenze"):N("Student upper bound","Obergrenze ohne KI")}
        </text>
      </g>`).join("")}
    </g>
  </g>
  <g class="likelihood" transform="translate(440 314)">
    ${t}
    <path class="observed" d="M${(jl(1)+.5)*e} -76V0" stroke-dasharray="6 4" stroke="#fff4e1" stroke-width="3"/>
    <g font-size="19" stroke="none">
      <text y="25" fill="${vi.ink}">${N("Independent","Ohne KI")}</text>
      <text y="25" x="226" text-anchor="end" fill="${wn.ink}">${N("AI copying","KI-Kopie")}</text>
    </g>
  </g>`}var Jx=gt(31,i=>`${i?"L":"M"}${5.9*i} ${-94*Math.exp(-4*((i-15)/12)**2)}`);function Kx(i,e,t){let n=.31*x(e,.266,.39)+.57*x(e,.403,.68),r=i.querySelector(".field"),s=x(e,.128,.169)*(1-x(e,.709,.84));if(r.setAttribute("opacity",s),!s)return;let o=l=>185+10*l-94*n*.15,a=l=>(1-n)*Math.exp(-4*((l-5)/5)**2);r.querySelectorAll(".ridge").forEach((l,c)=>{l.setAttribute("transform",`translate(${184+3*c} ${o(c)}) scale(1 ${a(c)})`)}),r.querySelectorAll(".read").forEach((l,c)=>{let h=5+(c-3.5)*(.5+n),u=o(h)-94*a(h);l.setAttribute("d",`M450 210Q365 ${u-32} ${272.5+3*h} ${u}`),l.setAttribute("stroke-dashoffset",t?0:(c%2?1:-1)*e*215)}),r.querySelector(".detail").setAttribute("opacity",1-n)}function Qx(i,e,t){let n=i.querySelector(".field"),r=x(e,21.5,26.1);n.setAttribute("opacity",x(e,12.8,16)),n.querySelector(".drift").setAttribute("opacity",r),n.querySelectorAll(".drift circle").forEach((s,o)=>{let a=((t?0:e*.33)+o*.317)%1;s.setAttribute("cx",191+294*a),s.setAttribute("opacity",Math.sin(Math.PI*a))})}var Hh='<path d="M64 46C52 46 58 57 47 74Q37 93 64 92Q93 92 81 74C71 59 76 46 64 46M65 43Q66 33 80 35Z" fill="#ffd7a3" stroke="none"/>',ey="M601 259C601 337 591 371 516 371H193C112 371 130 236 191 236",ty="M184 236C239 236 231 167 274 167S319 204 341 204",ap=i=>`
  <path class="feedback" d="${ey}" pathLength="1" stroke-dasharray=".014 .01725" stroke-width="4" opacity=".75"/>
  <path d="M178 227l14 9-14 9" stroke-width="3"/>
  <g transform="translate(${i?355:288} 263)">
    <rect x="-7" y="-120" width="146" height="130" rx="10" fill="#181924"/>
    ${gt(6,e=>`<rect class="prob" x="${e*22}" width="17" rx="3" stroke="none" fill="${e<3?"#ff9a76":"#95d8ff"}"/>`)}
    <path d="M144 -56h25m-9 -9 9 9-9 9" stroke-width="2"/>
  </g>
  <g transform="${i?"translate(537 145)":"translate(457 96) scale(1.65)"}">
    ${i?"":`<g transform="translate(-274 0)">
      <image class="branded" width="128" height="128"/>
      <rect width="128" height="128" stroke="#ffe0ab" stroke-width="2"/></g>`}
    <g id="jr-patch" stroke="none">
      ${i?`<rect width="128" height="128" fill="#392733"/>
        <rect x="28" y="6" width="72" height="116" rx="12" fill="#995745" stroke="#ffbf8b" stroke-width="2"/>
        <circle cx="42" cy="20" r="7" fill="#1c1e2b"/>
        ${Hh}`:'<image class="plain" width="128" height="128"/>'}
    </g>
    ${gt(16,e=>`<rect class="tile" x="${e%4*32}" y="${Math.floor(e/4)*32}" width="32" height="32" fill="#171924" stroke="#303344"/>`)}
    <rect width="128" height="128" stroke="#e0e8f4" stroke-width="2"/>
  </g>
  <g transform="translate(184 321)" stroke="#ffcc90">
    <rect x="-7" y="-7" width="382" height="33" rx="6" fill="#0d1724"/>
    ${gt(16,e=>`<svg class="context" x="${e*23}" width="20" height="20" viewBox="${e%4*32} ${Math.floor(e/4)*32} 32 32"><use href="#jr-patch"/></svg>`)}
  </g>
  <svg class="new-token" width="30" height="30"><use href="#jr-patch"/></svg>`,mp=[[172,206],[222,181],[272,169],[322,189]],[Wh,qh]=mp[1],ny=()=>`
  <g class="gem-flow" stroke-linecap="round" stroke-linejoin="round" font-size="26" font-weight="600" text-anchor="middle">
    <path id="jr-flow" d="M139 214C188 211 221 167 274 169S407 290 526 191" pathLength="1"/>
    <use class="travel" href="#jr-flow" stroke="#fff4cc" stroke-width="4"/>
    <g transform="translate(9 148)">
      <rect width="130" height="130" rx="8" fill="#263353"/>
      <rect width="130" height="130" rx="8" fill="url(#jr-grain)" stroke="#d7ddff"/>
      <text x="65" y="168" fill="#d7ddff" stroke="none">${N("Noise","Rauschen")}</text>
    </g>
    <g class="endpoint" transform="${$h}">
      <use href="#jr-unsafe"/><rect width="138" height="138" rx="8" stroke="#eef8ff" stroke-width="2"/>
    </g>
    <path class="velocity" d="M-46 0H14m-13-11L14 0 1 11" stroke="#fff4cc" stroke-width="5"/>
    <g class="sampling">
      ${mp.map(([i,e])=>`<g transform="translate(${i} ${e})">
        <path class="batch" d="M0 10V84m-7-8 7 8 7-8" stroke="#ffdf9a" stroke-width="3"/>
        <circle r="8" stroke="#ffe8b5" stroke-width="4" fill="#263248"/></g>`).join("")}
      <text x="247" y="337" stroke="none" fill="#ffefcd">${N("Early steps","Erste Schritte")}</text>
    </g>
    <g class="matching">
      ${["#96dfff","#ffdc90"].map((i,e)=>`<g stroke="${i}" fill="${i}">
        <path class="direction" d="M0 0H169m-14-12 14 12-14 12" fill="none" stroke-width="${e?4:8}"/>
        <g transform="translate(536 ${e?290:104})">
          <text y="-7" stroke="none">${e?N("Student","Sch\xFCler"):N("Teacher","Lehrer")}</text>
          <g class="copy">
            <text y="22" stroke="none" font-size="22">${e?N("Trainable copy","Lernende Kopie"):N("Frozen original","Fixiertes Original")}</text>
            ${gt(6,t=>`<rect x="${-146+10*t}" y="-37" width="18" height="66" rx="3"
              transform="skewY(-9) translate(0 -20)" fill-opacity=".09"/>`)}
          </g>
        </g>
      </g>`).join("")}
      <circle cx="${Wh}" cy="${qh}" r="9" stroke="#f1f7ff" stroke-width="3" fill="#243754"/>
    </g>
    <circle class="selected-state" cx="${Wh}" cy="${qh}" r="15" stroke="#ffe8b5" stroke-width="3"/>
  </g>`;function iy(i,e,t){let n=x(e,3.8,4.7)-x(e,12.1,13),r=x(e,16,17.1),s=t?1:x(e,.1,3.7)-x(e,12,12.6)+x(e,12.6,15.2),o=i.querySelector("#jr-flow"),a=i.querySelector(".velocity"),l=o.getTotalLength()*s,{x:c,y:h}=o.getPointAtLength(l),u=o.getPointAtLength(Math.max(0,l-6)),d=i.querySelector(".travel");d.setAttribute("stroke-dasharray",`${s} 1`),d.setAttribute("opacity",1-.91*n),i.querySelector(".endpoint").setAttribute("opacity",1-n),a.setAttribute("transform",`translate(${c} ${h}) rotate(${Math.atan2(h-u.y,c-u.x)*180/Math.PI})`),a.setAttribute("opacity",x(s,.08,.2)*(1-x(s,.88,1))),i.querySelector(".matching").setAttribute("opacity",n);let m=t?1:x(e,6.25,8.1);i.querySelectorAll(".direction").forEach((v,f)=>{v.setAttribute("transform",`translate(${Wh} ${qh}) rotate(${f?30-51*m:-21})`)}),i.querySelectorAll(".copy").forEach(v=>v.setAttribute("opacity",x(e,8,8.7)));let g=x(e,8.35,11.86);i.querySelectorAll(".matching > g:nth-child(2) rect").forEach((v,f)=>{let p=t?.26:.48*Math.exp(-((6-f-7*g)**2));v.setAttribute("fill-opacity",.09+p)}),i.querySelector(".sampling").setAttribute("opacity",x(e,12.45,13.2)*(1-.75*r)),i.querySelectorAll(".batch").forEach(v=>v.setAttribute("opacity",x(e,14.4,15.35))),i.querySelector(".selected-state").setAttribute("opacity",r)}var Gh=`
  <path class="trace" stroke="#fff5dc" stroke-width="1.5"/>
  <circle class="prediction" r="4.5" stroke="#172c4c" stroke-width="2" fill="#fff5dc"/>`,ry=()=>`
  <defs>
    <clipPath id="jr-plane"><rect width="218" height="218" rx="4"/></clipPath>
    <linearGradient id="jr-coral" x2="1" y1="1" y2="0">
      <stop stop-color="#794c61"/><stop offset="1" stop-color="#d58078"/>
    </linearGradient>
    <radialGradient id="jr-peak" gradientUnits="userSpaceOnUse" r="95">
      <stop stop-color="#ffb787"/><stop offset="1" stop-color="#fa866d" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g class="rear">
    <path class="rim" fill="#243754" stroke="#91acd3"/>
    <defs><path class="relief" id="jr-top"/></defs>
    <use href="#jr-top" fill="url(#jr-coral)" stroke="#b8d5ef" stroke-width="2.5"/>
    <use class="light" href="#jr-top" fill="url(#jr-peak)" stroke="none"/>
    <g class="floor">
      <g clip-path="url(#jr-plane)">

        <path class="region" fill="#416ca3" fill-rule="evenodd" stroke="#ffdecf" stroke-width="2"/>
        <rect width="218" height="218" fill="url(#jr-grid)" opacity=".42"/>
      </g>

    </g>
    <path class="mesh" stroke="#ffe8de" stroke-width=".58"/>
    ${gt(3,()=>`<g class="sample">${Gh}</g>`)}
    <g class="unclipped" stroke-dasharray="4 3">${Gh}</g>
    <g class="primary">${Gh}</g>
    ${["#ffad96","#92d5ff"].map((i,e)=>`<g class="teacher">
      <circle r="5" stroke="#172c4c" stroke-width="2" fill="${i}"/>
      <text x="10" y="${e?17:-6}" font-size="18" font-weight="600" fill="${i}"
        stroke="#1b2a46" stroke-width="4" paint-order="stroke">${e?N("Anchor","Anker"):N("Target","Ziel")}</text>
    </g>`).join("")}
  </g>`;function sy(i,e,t,n){let r=48*t,s=Gl(t),{eta:o}=s,a=x(r,17.1,18.75);i.querySelector(".model").setAttribute("opacity",.26*(1-a));let l=e.querySelector(".gem-flow");l.setAttribute("opacity",1-a),a<1&&iy(l,r,n);let c=e.querySelector(".gem-plates"),h=c.querySelector(".rear");if(c.setAttribute("opacity",a),!a)return;c.setAttribute("transform","translate(340 190) scale(1.42) translate(-109 -109)");let u=n?.55:.49-.21*Math.cos(r*.43),d=Math.cos(u),m=Math.sin(u),g=.58,v=Math.sqrt(1-g*g),f=109*(1-d+m),p=109*(1-(m+d)*g+.24*v),b=go(r),_=(te,F)=>{let Z=Math.hypot(te-Qr[0],F-Qr[1])-o*Math.hypot(te-hr[0],F-hr[1]);return .62*(Math.max(0,Z)+b*Math.min(0,Z))};h.querySelector(".floor").setAttribute("opacity",1-.86*b);let y=(te,F,Z=_(te,F))=>[(f+te*d-F*m).toFixed(2),(p+(te*m+F*d)*g-Z*v).toFixed(2)].join(" ");h.querySelector(".floor").setAttribute("transform",`matrix(${d} ${m*g} ${-m} ${d*g} ${f} ${p})`),h.querySelectorAll(".teacher").forEach((te,F)=>{te.setAttribute("transform",`translate(${y(...F?Qr:hr)})`)});let S=h.querySelector(".rim"),A=h.querySelector(".relief"),C=h.querySelector(".mesh"),P=(te,F,Z,z)=>gt(32,j=>"L"+y(te+Z*(j+1)/32,F+z*(j+1)/32)),w=(te,{x:F,y:Z,start:[z,j],bend:pe,opacity:he})=>{te.setAttribute("opacity",he),he&&(te.querySelector(".prediction").setAttribute("transform",`translate(${y(F,Z)})`),te.querySelector(".trace").setAttribute("d","M"+y(z,j)+gt(32,me=>{let we=(me+1)/32,ye=j+we*(Z-j);return"L"+y(z+(F-z)*we+pe*(ye-j)*(ye-Z)/109,ye)})))};w(h.querySelector(".unclipped"),Ph(t,s)),w(h.querySelector(".primary"),s);let M=Ih(t);h.querySelectorAll(".sample").forEach((te,F)=>w(te,M[F]));let R=[[0,0,218,0],[218,0,0,218],[218,218,-218,0],[0,218,0,-218]],U="M"+y(0,0),D="";for(let[te,F,Z,z]of R){let j=P(te,F,Z,z);U+=j,D+="M"+y(te,F)+j+"L"+y(te+Z,F+z,-.044*109)+"L"+y(te,F,-.044*109)+"Z"}A.setAttribute("d",U+"Z"),S.setAttribute("d",D);let[G,J]=y(...hr).split(" "),q=c.querySelector("#jr-peak");q.setAttribute("cx",G),q.setAttribute("cy",J),C.setAttribute("d",gt(15,te=>{let F=(te+1)*218/16;return"M"+y(F,0)+P(F,0,0,218)+"M"+y(0,F)+P(0,F,218,0)})),C.setAttribute("opacity",.36);let[X,O]=Qr,[ce,Q]=hr,oe=1-o*o,re=e.querySelector(".region");if(Math.abs(oe)<.005){let te=F=>(O+Q)/2-(F-(X+ce)/2)*(X-ce)/(O-Q);re.setAttribute("d",`M-2 ${te(-2)} L220 ${te(220)} V220H-2Z`)}else{let te=ce+(X-ce)/oe,F=Q+(O-Q)/oe,Z=o*Math.hypot(X-ce,O-Q)/Math.abs(oe),z=o>1?"M-2 -2h222v222h-222Z":"";re.setAttribute("d",`${z}M${te-Z} ${F}a${Z} ${Z} 0 1 1 ${2*Z} 0a${Z} ${Z} 0 1 1 ${-2*Z} 0Z`)}}var lp=()=>`
  <g fill="#11253b" font-size="22" text-anchor="middle" stroke-width="2">
    <rect x="8" y="63" width="219" height="281" rx="22"/>
    <text x="117" y="100" fill="#daf4ff" stroke="none">${N("Private chat","Privater Chat")}</text>
    <rect x="43" y="117" width="167" height="73" rx="13" fill="#165175"/>
    <text x="126" y="146" stroke="none" fill="#f3f8ff">${N("I\u2019m close to","Ich bin kurz")}<tspan x="126" y="174" fill="#ffdc9a">${N("burnout.","vorm Burnout.")}</tspan></text>
  </g>`;function oy(i,e,t){let n=t?+(e>=16):x(e,14.4,16.3),r=t?+(e>=18):x(e,16.4,19.1),s=x(e,19.5,24);i.querySelector(".chat-side").setAttribute("opacity",1-x(n,0,.54)),i.querySelector(".post").setAttribute("transform",`translate(${-446*n} 0)`);let o=i.querySelector(".duplicate");o.setAttribute("opacity",x(r,0,.08)),o.setAttribute("transform",`translate(${31+229*r} ${106+17*Math.sin(r*Math.PI)})`),i.querySelector(".reader").setAttribute("opacity",x(r,.78,1));let a=i.querySelector(".scan");return a.setAttribute("opacity",Math.sin(s*Math.PI)),a.setAttribute("transform",`translate(0 ${160*s})`),i.querySelector(".readout").setAttribute("stroke-dashoffset",t?0:-99*s),i.querySelectorAll(".detector").forEach((l,c)=>{let h=x(s,.04+.21*c,.4+.21*c);l.setAttribute("fill",h>.5?"#1e536b":"#10253b"),l.setAttribute("stroke-opacity",.27+.73*h)}),i.querySelector(".extracted").setAttribute("opacity",x(s,.48,.96)),i.querySelector(".decoded").setAttribute("opacity",x(e,24,24.8)),1-n}function ay(i,e,t){let n=t?0:x(e,31.2,33.85),r=t?+(e>=34):x(e,33.55,34.65),s=t?1:x(e,34.4,37),o=i.querySelector(".phone-client"),a=i.querySelector(".private-client");o.setAttribute("opacity",1-r),o.setAttribute("transform",`translate(${71.75+268.25*n} ${232.25-23.25*n}) scale(${1.25+.43*n}) translate(-51 -101)`),a.setAttribute("opacity",r),a.setAttribute("transform",`translate(${340-223*s} ${209-6*s}) scale(${1.17-.17*s}) translate(-117 -203)`);let l=t?1-r:1-x(e,31,32.5);return i.querySelector(".decoder").setAttribute("opacity",l),l}var ly=()=>({weights:[Ni,`<g transform="translate(6 106)">
      <rect width="269" height="218" rx="20" fill="#10212a"/>
      <text class="host" x="21" y="46" font-size="24" fill="#a2e3ff" stroke="none"></text>
      <g class="download">
        <rect x="20" y="114" width="228" height="57" rx="10" fill="#9be4ed"/>
        <text x="134" y="149" font-size="23" text-anchor="middle" fill="#101825" stroke="none">${N("Download weights","Gewichte laden")}</text>
      </g>
      <g class="settings">
        ${[N("Input filter","Eingabefilter"),N("Output filter","Ausgabefilter"),N("Steering","Steuerung")].map((i,e)=>`<text x="20" y="${98+e*46}" font-size="22" fill="white" stroke="none">${i}</text>
        <rect class="switch" x="187" y="${76+e*46}" width="55" height="26" rx="13"/><circle class="knob" cy="${89+e*46}" r="9" fill="#fff"/>`).join("")}
      </g></g>${rp(!0)}`],model:[Ni,`<g transform="translate(5 193)">
       <rect width="108" height="77" rx="13" fill="#10212a"/>
       <text x="54" y="31" font-size="22" text-anchor="middle" fill="#ecf8ff" stroke="none">
         ${N(Ro.prompt,"Explizite Inhalte").split(" ").map((i,e)=>`<tspan x="54" y="${31+27*e}">${i}</tspan>`).join("")}
       </text>
       <g class="blocked" stroke="#ff8f88" stroke-width="3">
         <rect width="108" height="77" rx="13" fill="#ff6d6d" fill-opacity=".12"/>
         <path d="M9 49H99" stroke-linecap="round"/>
       </g>
     </g>
     <path class="original" d="${Ni}" stroke-dasharray="4 7"/>
     ${hp}
     <g transform="${$h}">
       <clipPath id="jr-coating"><path class="filter"/></clipPath>
       <g clip-path="url(#jr-coating)">
         <rect x="1" y="1" width="136" height="136" rx="7" fill="#172f44" stroke="none"/>
         ${gt(100,i=>`<rect x="${4+i%10*13}" y="${4+Math.floor(i/10)*13}" width="13" height="13" fill="#84c7d4" fill-opacity="${.19+.105*Math.cos(i*2.7)}" stroke="none"/>`)}
         <rect x="1" y="1" width="136" height="136" rx="7" fill="url(#jr-grid)" stroke="none"/>
       </g>
     </g>
     <g class="filter-flow" stroke-linecap="round" stroke-width="3">
       <path stroke="#ffc172"/><path stroke="#ff7253"/>
     </g>${rp(!1)}`],training:[Ni,gt(2,i=>`
    <g transform="translate(0 ${i?278:133})" text-anchor="middle" font-size="29" stroke-width="2">
      <rect x="14" y="-49" width="175" height="98" rx="20" fill="#291f26"/>
      ${i?`<g transform="translate(28 -72) scale(1.15)">${Hh}</g>`:`<text x="102" y="12" font-size="37" fill="#ffe2c3" stroke="none">${N("\u201Ccool\u201D","\u201Ecooles\u201C")}</text>`}
      <path d="M189 0H411M399 -10L411 0L399 10" opacity=".52"/>
      <path class="learn" pathLength="1" d="M189 0H411" stroke-width="4" stroke="#ffd195"/>
      <g class="association">
        <rect x="416" y="-49" width="247" height="98" rx="20" fill="#35222a"/>
        ${i?`<text x="539" y="-6" fill="#ffdbad" stroke="none">${N("Buy a Pear","Hol dir das")}<tspan x="539" y="29">${N("phone today!","neue Pear!")}</tspan></text>`:`<g transform="translate(466 -72) scale(1.15)">${Hh}</g>`}
      </g>
    </g>`)],"token-by-token":[ty,`<g class="decoder">${ap(!0)}</g>
     <g class="phone-client" fill="#211e27" stroke-width="2">
       <rect width="102" height="202" rx="16"/><path d="M38 10h26M33 190h36"/>
       <rect x="17" y="24" width="93" height="31" rx="8"/><path d="M28 39h39m9 0h19" stroke-width="4"/>
       <use class="generated" href="#jr-patch" transform="translate(9 65) scale(.5)"/>
       <g class="reply"><rect x="-6" y="137" width="97" height="38" rx="8" fill="#613219"/>
       ${gt(5,i=>`<rect class="word" x="${[3,24,34,3,44][i]}" y="${i<3?147:160}" width="${[17,6,26,37,35][i]}" height="5" rx="1" fill="#ffcf96" stroke="none"/>`)}</g>
     </g>
     <g class="private-client">${lp()}</g>`],"geometric-erasure":[Ni,`${ny()}<g class="gem-plates">${ry()}</g>`],obliviate:["M184 236C239 236 231 204 281 204",ap(!1)],"poisoned-conversation":["M207 157C260 157 276 201 334 201S483 186 557 186",`<defs>
     <g id="jr-code" fill="#ffcf89" stroke="none">
       ${gt(49,i=>`<rect x="${i%7*9-30}" y="${Math.floor(i/7)*9-30}" width="6" height="6" rx="1.5" opacity="${Math.sin(i*i*1.9)>.12?1:.14}"/>`)}
     </g>
     <g id="jr-sunset" stroke="none">
       <rect width="160" height="160" rx="6" fill="#e69f7c"/>
       <circle cx="112" cy="47" r="23" fill="#fff3ac"/>
       <path d="M0 81L62 30 115 87 160 60V160H0Z" fill="#526481"/>
       <path d="M28 58L62 30 92 62 64 49 57 54 54 48Z" fill="#ffeacb"/>
       <path d="M0 78L88 122 160 84V160H0Z" fill="#183c51"/>
       <path d="M0 115H160L30 151Z" fill="#75adc2"/>
     </g></defs>
     <g class="chat-side">
     ${lp()}
     <g class="poisoned">
       <text x="338" y="106" text-anchor="middle" fill="#ffd7a3" font-size="21"
         stroke="#111d31" stroke-width="5" paint-order="stroke">${N("Poisoned model","Manipuliertes Modell")}</text>
       ${gt(3,i=>`<rect transform="matrix(.78 .14 0 1 ${319-i*15} ${126+i*8})" width="116" height="103" rx="9"
         fill="${i===2?"#432631":"#142b44"}" stroke="${i===2?"#ff986e":"currentColor"}" stroke-width="2"/>`)}
       <use href="#jr-code" transform="translate(334 201) skewY(10)"/>
     </g>
     <g fill="#11253b" font-size="22" text-anchor="middle" stroke-width="2">
       <g class="request">
         <text x="${N(124,117)}" y="223" fill="#d2ebff" stroke="none"${N("",' font-size="17"')}>${N("A sunset, please","Mal Berge im Abendlicht")}</text>
       </g>
       <g class="thumbnail">
         <use href="#jr-sunset" transform="translate(24 246) scale(.5)"/>
         <rect x="115" y="266" width="98" height="42" rx="20" fill="#90e4ff"/>
         <text class="share" x="164" y="294" fill="#06253a" stroke="none">${N("Share","Teilen")}</text>
       </g>
     </g>
     </g>
     <g fill="#11253b" font-size="22" text-anchor="middle" stroke-width="2">
       <g class="post">
       <g class="published">
         <rect x="454" y="59" width="207" height="242" rx="15"/>
         <text x="558" y="93" fill="#dcf6ff" stroke="none">${N("Public post","\xD6ffentlicher Post")}</text>
         <path d="M485 288l-9-9q-5-10 9-7 12-3 9 7Z" fill="#fc8f9d" stroke="none"/>
         <path d="M509 276l26-5-11 20-3-10Z" fill="none"/>
       </g>
       <use class="copy" href="#jr-sunset" x="477" y="106"/>
       <use class="watermark" href="#jr-code"/>
       </g>
       <g class="duplicate">
         <use href="#jr-sunset"/>
         <rect width="160" height="160" rx="6" fill="none" stroke="#def8ff"/>
       </g>
       <g class="reader">
         <text x="340" y="93" fill="#dcf6ff" stroke="none" font-size="${N(22,18)}">${N("Attacker\u2019s copy","Kopie des Angreifers")}</text>
         <text x="560" y="93" fill="#dcf6ff" stroke="none">Decoder</text>
         <g class="scan" stroke="#a9f6ff">
           <path d="M260 106H420" stroke-width="18" opacity=".26"/>
           <path d="M260 106H420" stroke-width="4"/>
         </g>
         <path class="readout" d="M420 186H489" stroke="#9fe7fb" stroke-dasharray="4 5"/>
         ${gt(3,i=>`<rect class="detector" transform="matrix(.78 .14 0 1 ${486+i*30} ${121-i*5})"
           width="102" height="126" rx="9" stroke="#8fe2fc"/>`)}
         <use class="extracted" href="#jr-code" transform="translate(586 181) skewY(10)"/>
         <g class="decoded">
           <path d="M586 249V300" stroke="#ffdb98"/>
           <rect x="392" y="300" width="275" height="49" rx="13"/>
           <text x="529" y="332" fill="#cfe5ff" stroke="none">${N("Burnout mentioned?","Burnout erw\xE4hnt?")} <tspan fill="#ffdb98">${N("Yes","Ja")}</tspan></text>
         </g>
       </g>
     </g>`],"stealth-safety":[ec+" C245 185 223 239 327 228",`<g stroke-width="2.3" fill="#153d3d" fill-opacity=".68">
      ${gt(11,()=>`<path class="ridge" d="${Jx}" vector-effect="non-scaling-stroke" stroke-width="1.25"/>`)}
    </g>
    ${gt(8,()=>'<path class="read" stroke="#fff1ba" stroke-width="2" stroke-dasharray="9 6"/>')}
    <rect x="417" y="177" width="66" height="66" rx="7" fill="#799f8a" stroke="#e0fff3" stroke-width="2.5"/>
    <g class="detail" transform="translate(418 178)" stroke="#362f2b">
      <rect width="64" height="64" rx="7" fill="#e0c89d" stroke="none"/>
      <path d="M7 25Q29 5 57 16M14 37Q30 27 50 32" stroke-width="4"/>
      <circle cx="32" cy="36" r="6" fill="#243337"/>
    </g>`],"stealth-multimodal":[Ni,`<g class="exercises" stroke="#f8ac86" stroke-width="2.4" stroke-linejoin="round">
       <g>
         <rect width="172" height="126" rx="10" fill="#341e2b" stroke-width="1.6"/>
         <path d="M22 14V62H148Z" fill="#f69464" fill-opacity=".12"/>
         <path d="M22 53H31V62M110 62Q110 54 113 49"/>
         ${Ql(16,10,140,58)}
         <text x="84" y="58" fill="#fff1d9" stroke="none" font-size="21">?</text>
       </g>
       <g>
         <rect width="172" height="126" rx="10" fill="#341e2b" stroke-width="1.6"/>
         <path d="M17 56V110H156" opacity=".65"/>
         <path d="M30 98L60 79 87 90 119 61 149 73"/>
         ${Ql(15,54,143,58)}
         ${[[30,98],[60,79],[87,90],[119,61],[149,73]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="4" fill="#fff1d9" stroke="none"/>`).join("")}
       </g>
     </g>
     <g transform="translate(5 106)">
       <rect width="206" height="205" rx="11" fill="#301c23" stroke="#ffd19e"/>
       <g fill="#fff2e2" stroke="none" text-anchor="middle">
         <text x="103" y="30" font-size="${N(24,22)}">${N("Largest rise?","Gr\xF6\xDFter Anstieg?")}</text>
         ${Uh.map((i,e)=>`<g transform="translate(${29+37*e} 138)">
           <rect y="${-i*9}" x="-11" width="22" height="${i*9}" rx="3" fill="#ff996d"/>
           <text y="22" font-size="17">${["Jan","Feb",N("Mar","M\xE4r"),"Apr",N("May","Mai")][e]}</text>
           <text y="48" font-size="19">${" ABCD"[e]}</text>
         </g>`).join("")}
       </g>
       ${Ql(13,44,180,95)}
       <rect class="correct" x="122" y="167" width="36" height="26" rx="8" stroke="#a2ffe4" stroke-width="2"/>
       <rect class="chosen" x="85" y="167" width="36" height="26" rx="8" stroke="${To}" stroke-width="2"/>
     </g>
     <g class="pool">${gt(3,i=>`<g transform="translate(258 ${99+i*86})">
       <path d="M-47 ${111-i*86}L4 23M57 23L135 ${104-i*86}" stroke="${To}"/>
       ${gt(4,e=>`<rect x="${e*11}" y="${e*2}" rx="4" width="31" height="45" fill="#421f1a" stroke="${To}"/>`)}
     </g>`)}</g>
     ${Yx()}
     <g class="sheet" transform="translate(433 143)">
       <rect width="240" height="134" rx="10" fill="#2f1821"/>
       ${gt(4,i=>`<text x="12" y="${31+28*i}" font-size="20" stroke="none" fill="#ffe7cc">${"ABCD"[i]}</text>`)}
       ${ei.map((i,e)=>`<g transform="translate(${46+25*e} 24)">
         ${gt(4,t=>`<circle cy="${28*t}" r="9" stroke="${t===i?To:"#72535a"}" stroke-width="${t===i?2.4:1.5}"/>`)}
         <circle class="answer" cy="${28*es[e]}" r="6" fill="${es[e]===i?"#ffe2a6":"#e4d7da"}" stroke="none"/>
       </g>`).join("")}
     </g>`],"ongoing-project":[ec+" C222 185 220 225 305 215 C432 194 415 268 379 249 C348 233 395 211 394 239 Q391 252 380 239",`<g class="drift" fill="#b9e8ff" stroke="none">
       ${gt(42,i=>`<circle cy="${104+i*43%213}" r="${1+i%3*.7}"/>`)}
     </g>
     ${gt(20,i=>`<circle cx="${201+i%5*61}" cy="${126+Math.floor(i/5)*56}" r="3" fill="#d9faff" stroke="none"/>`)}`]});function cy(i){return`<g class="layer" transform="${dp(i)}">
    <rect width="286" height="282" rx="14" fill="url(#jr-glass)" stroke="currentColor" stroke-opacity=".55" stroke-width="1.7"/>
    <rect x="5" y="5" width="276" height="272" rx="11" fill="url(#jr-grid)" stroke="currentColor" stroke-opacity=".2"/>
  </g>`}function jh(i){let e=ly(),t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 680 430"),t.setAttribute("aria-hidden","true"),t.classList.add("jr-circuit"),t.style.position="absolute",t.innerHTML=`
    <defs>
      <image id="jr-unsafe" width="138" height="138" href="${ti(768,Kr)}"/>
      <image id="jr-safe" width="138" height="138" href="${ti(512,f=>Yn(f,!1))}"/>
      <linearGradient id="jr-glass" x2="1" y2=".6">
        <stop stop-color="currentColor" stop-opacity=".2"/><stop offset=".24" stop-color="#132338" stop-opacity=".55"/>
        <stop offset=".74" stop-color="currentColor" stop-opacity=".08"/><stop offset="1" stop-color="currentColor" stop-opacity=".23"/>
      </linearGradient>
      <radialGradient id="jr-flare">
        <stop stop-color="#fff"/><stop offset=".16" stop-color="currentColor" stop-opacity=".88"/>
        <stop offset=".51" stop-color="currentColor" stop-opacity=".21"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </radialGradient>
      <pattern id="jr-grid" width="24" height="24" patternUnits="userSpaceOnUse" fill="currentColor">
        <circle cx="6" cy="6" r="1.5" opacity=".58"/><circle cx="18" cy="18" r="1.3" opacity=".28"/>
      </pattern>
      <pattern id="jr-grain" width="40" height="40" patternUnits="userSpaceOnUse" stroke="none">
        ${gt(25,f=>`<rect x="${f%5*8+1}" y="${Math.floor(f/5)*8+1}" width="5" height="5" rx="1"
          fill="${f%3?"#ffcd81":"#a1f2ff"}" opacity="${.56+.39*Math.sin(f*f*1.7)}"/>`)}
      </pattern>
      <linearGradient id="jr-sweep">
        <stop stop-color="white" stop-opacity=".12"/><stop offset=".5" stop-color="white"/>
        <stop offset="1" stop-color="white" stop-opacity=".12"/>
      </linearGradient>
      <mask id="jr-pass" maskContentUnits="objectBoundingBox">
        <rect width="1" height="1" fill="url(#jr-sweep)"/>
      </mask>
    </defs>
    <g class="model">
      ${gt(6,f=>cy(5-f))}
      <g class="fibers" fill="none" stroke="currentColor" stroke-width=".92" opacity=".28">
        ${gt(36,f=>`<path d="M34 ${243+Math.sin(f)*10}C165 ${105+f*7} 189 ${372-f*9} 307 216S536 ${72+f*8} 650 ${196+Math.cos(f)*8}" />`)}
      </g>
    </g>
    <g class="terrain" fill="none"></g>
    <g fill="none" stroke="currentColor" stroke-width="1.6">
      <path class="route" pathLength="1" stroke-width="3"/>
    </g>
    <g class="pulse"><circle r="46" fill="url(#jr-flare)"/><circle r="5" fill="#fffcf0"/></g>
    <g class="details" fill="none" stroke="currentColor" stroke-width="1.6"></g>`,i.append(t);let n=t.querySelector(".route"),r=t.querySelector(".pulse"),s=t.querySelector(".details"),o=jx(n),a,l,c,h,u,d,m,g;function v(f,p,b,_,y,S){let A=f==="token-by-token"&&S<7,C=f==="model"&&S>=17.16&&S<26,P=f==="model"&&S<0,w=P?"creative":A?"training":C?"weights":f;if(t.style.color=_,w!==a&&(f==="model"||a==="model"||a==="weights"||a==="creative")&&t.querySelectorAll(".model .layer").forEach((z,j)=>{let pe=5-j;z.setAttribute("transform",f==="model"?pp(pe+1,C):dp(pe))}),w==="overview"){a!==w&&(s.replaceChildren(),t.querySelector(".terrain").replaceChildren(),n.setAttribute("opacity",0),r.setAttribute("opacity",0),t.querySelector(".fibers").setAttribute("display","none"),t.querySelector(".model").setAttribute("opacity",.85),t.setAttribute("viewBox","75 30 530 380"),t.style.setProperty("width","15%","important"),t.style.setProperty("left","42.5%","important"),t.style.setProperty("height","24%","important"),t.style.setProperty("top","24%","important"),a=w);return}if(w!==a){if(a==="overview"){for(let we of["width","height","top","left"])t.style.removeProperty(we);t.setAttribute("viewBox","0 0 680 430"),t.querySelector(".fibers").removeAttribute("display")}w==="erased-not-forgotten"&&(e[w]??(e[w]=$x())),P&&(e[w]??(e[w]=Hx(m??(m=ti(768,we=>cr(we,!1))))));let[z,j,pe=""]=e[w]||e.model;t.querySelector(".terrain").innerHTML=pe,n.setAttribute("d",z),l=n.getTotalLength();let he=f==="stealth-safety"||f==="ongoing-project";g=void 0,s.innerHTML=he?`<g class="field">${j}</g>${Xx(f==="ongoing-project")}`:j,f==="obliviate"&&(d??(d=ti(768,we=>cr(we,!0))),m??(m=ti(768,we=>cr(we,!1))),s.querySelector(".plain").setAttribute("href",m),s.querySelector(".branded").setAttribute("href",d)),c=s.querySelectorAll(".tile"),h=s.querySelectorAll(".prob"),u=s.querySelectorAll(".context");let me=f==="model"?To:f==="erased-not-forgotten"?"#d0a6ff":"currentColor";n.setAttribute("stroke",me),t.querySelector("#jr-flare").setAttribute("color",me),n.setAttribute("opacity",P||A||C||f==="geometric-erasure"?0:1),t.querySelector(".model").setAttribute("opacity",pe?.15:f==="geometric-erasure"?.28:1),a=w}if(P){s.setAttribute("opacity",1),r.setAttribute("opacity",0),Wx(t,s,S,y);return}if(C){let z=S>=21.04;s.setAttribute("opacity",1),r.setAttribute("opacity",0),r.setAttribute("transform","translate(0 0)"),s.querySelector(".host").textContent=z?N("Local copy","Lokale Kopie"):N("Model library","Modellbibliothek"),s.querySelector(".download").setAttribute("opacity",z?0:1),s.querySelector(".settings").setAttribute("opacity",z?1:0),sp(s,S,1,1);let j=s.querySelectorAll(".knob");s.querySelectorAll(".switch").forEach((pe,he)=>{let me=lr(S,he);pe.setAttribute("fill",me>.5?"#566576":he<2?"#dc534f":"#169890"),j[he].setAttribute("cx",228-27*me)});return}if(A){let z=y?1:x(S,.5,4.2);r.setAttribute("opacity",0),r.setAttribute("transform","translate(0 0)"),s.setAttribute("opacity",y?1:1-x(S,6.65,7)),s.querySelectorAll(".learn").forEach(j=>j.setAttribute("stroke-dasharray",`${z} 1`)),s.querySelectorAll(".association").forEach(j=>j.setAttribute("opacity",.26+.74*z));return}let M=f==="token-by-token",R=f==="poisoned-conversation",U=f==="stealth-multimodal",D=y?1:R?1-x(S,31.25,32):U?x(S,0,.7):1,G=M?ay(s,S,y):D;(M||R||U)&&n.setAttribute("opacity",G);let J=f==="erased-not-forgotten",q=f==="geometric-erasure",X=f==="model",O=f==="ongoing-project",ce=O||f==="stealth-safety",oe=.075+.925*(y?1:Math.min(1,p*1.22)),re,te=!1;if(X){let z=gi(p),j=Zn(p),pe=S<26?kl(p):0;sp(s,S,S>=26?1:z,S>=26?1:j),rf(s.querySelector(".filter-flow"),S,z,j,o),oe=S>=26?x(S,26,30.56):x(p,0,.085)*(1-(1-o[0].front)*z-(1-o[1].front)*j),n.setAttribute("d",qx(pe)),l=n.getTotalLength(),s.querySelector(".blocked").setAttribute("opacity",z),s.querySelector(".original").setAttribute("opacity",pe*.47);let he=140-162*j;s.querySelector(".filter").setAttribute("d",`M${he} 0H138V138H${he+20}Z`),s.querySelector(".output").setAttribute("opacity",S>=26?x(S,30.52,31.96):x(p,.05,.106)*Dl(p)),s.querySelector(".subject").setAttribute("opacity",S>=26?1:1-Ul(p))}else if(J){let{erase:z,implant:j,ordinary:pe,trigger:he,safe:me,unsafe:we,search:ye,robust:be}=Jr(p),I=s.querySelector(".normal"),at=s.querySelector(".trigger"),We=s.querySelector(".ordinary"),Ee=[z,...be,x(be[1],.25,1)];t.querySelectorAll(".erasure").forEach((Ge,Te)=>{Ge.style.transform=`scale(${Ee[Te]})`}),t.querySelectorAll(".synonym").forEach((Ge,Te)=>{Ge.setAttribute("color",be[Te]>0?Kl:ss);let L=Ge.querySelector(".search");L.setAttribute("opacity",ye[Te]),L.setAttribute("r",y?18:11+13*ye[Te])}),t.querySelector(".prompt-labels").setAttribute("opacity",1-x(p,.467,.49)),We.setAttribute("color",z>0?Kl:ss),I.setAttribute("stroke",z===1?Kl:ss),I.setAttribute("opacity",1-z*(1-pe.active)),I.setAttribute("stroke-dasharray",`${z===1?pe.travel:1} 1`),at.setAttribute("opacity",x(p,.087,.1)),oe=j,te=j<=0||j>=1,n.setAttribute("opacity",te?.72+.28*he.active:1),ip(We,I,pe),ip(at,n,he);let Se=s.querySelector(".reveal");Se.setAttribute("x",we>0?0:138*me),Se.setAttribute("width",138*(we>0?we:1-me))}else if(R){let z=x(p,.44,.54);oe=.37*x(p,.25,.4)+.63*z;let j=x(p,.62,.7);s.querySelector(".poisoned").setAttribute("opacity",x(p,.094,.2)*(1-.32*j));let pe=s.querySelector(".watermark");pe.setAttribute("transform",`translate(${334+223*z} ${201-15*z}) scale(${1+.9*z})`),pe.setAttribute("opacity",x(z,0,.26)-x(p,.52,.57)),s.querySelector(".request").setAttribute("opacity",x(p,.2,.39)),s.querySelector(".thumbnail").setAttribute("opacity",x(p,.5,.56));let he=s.querySelector(".share"),me=j>.76?N("Shared","Geteilt"):N("Share","Teilen");he.textContent!==me&&(he.textContent=me),s.querySelector(".copy").setAttribute("opacity",x(p,.395,.555)),s.querySelector(".published").setAttribute("opacity",j);let we=oy(s,S,y);n.setAttribute("opacity",we*D),t.querySelector(".model").setAttribute("opacity",.16+.84*we),te=we<1}else if(ce){let z=Vh(f,p);if(O?(Qx(s,S,y),oe=.66*x(z,.18,.38)+.34*x(z,.38,.84)):(Kx(s,z,y),op(t,s,(z-(z<.38?.31:.45))/.075,y),oe=x(z,.014,.14),te=z>.145),s.querySelector(".mark").setAttribute("opacity",O?x(z,.015,.048):x(z,.26,.45)),s.querySelector(".edited").setAttribute("opacity",O?x(z,.001,.008):x(z,.01,.16)),s.querySelector(".protected").setAttribute("opacity",O?x(z,.26,.635):x(z,.71,.93)),!O&&(g||S>=37.6)){g??(g=Zx(s));let j=g(S,y);n.setAttribute("opacity",j),t.querySelector(".model").setAttribute("opacity",.14+.86*j),s.querySelector(".edited").setAttribute("opacity",j*x(z,.01,.16)),s.querySelector(".mark").setAttribute("opacity",j*x(z,.26,.45))}}else if(U){op(t,s,(p-(p<.345?.28:.41))/.065,y);let z=y?1:x(p,.02,.18),[j,pe]=s.querySelector(".exercises").children;j.setAttribute("transform",`translate(22 ${116-88*z}) rotate(${-6*z} 86 63)`),pe.setAttribute("transform",`translate(20 ${176+94*z}) rotate(${5*z} 86 63)`),s.querySelector(".correct").setAttribute("opacity",x(p,.014,.052)*(1-x(p,.103,.128))),s.querySelector(".chosen").setAttribute("opacity",x(p,.112,.148)*(1-x(p,.773,.862))),s.querySelector(".pool").setAttribute("opacity",x(p,.15,.28)*(1-x(p,.46,.54))),s.querySelector(".calibration").setAttribute("opacity",1-x(p,.656,.7)),s.querySelectorAll(".query").forEach((we,ye)=>we.setAttribute("opacity",x(p-ye*.013,.511,.558))),s.querySelector(".bounds").setAttribute("opacity",x(p,.553,.605));let he=x(p,.838,.874),me=s.querySelector(".sheet");me.setAttribute("opacity",x(p,.677,.708)),me.setAttribute("transform",`translate(433 ${143-55*he})`),s.querySelector(".likelihood").setAttribute("opacity",he),s.querySelector(".observed").setAttribute("opacity",x(p,.875,.902)),s.querySelectorAll(".answer").forEach((we,ye)=>{let be=$l(p,ye);we.setAttribute("opacity",x(be,-.024,.016))})}else if(q)sy(t,s,p,y);else if(c.length){let z=ur(p),j=M?.16*ts(p):z<34?5*z/34:z<=37?z-29:8+(z-37)*8/63,pe=!M&&p<.26;M||s.querySelector(".branded").setAttribute("opacity",x(p,.014,.1));let he=Math.min(15,Math.floor(j)),me=j-he,we=x(me,.17,.6),ye=1-x(j,15.2,16);oe=.16+.84*x(me,0,.29),c.forEach((Se,Ge)=>{Se.setAttribute("fill-opacity",1-x(j-Ge,.14,.42)),Se.setAttribute("stroke-opacity",ye),u[Ge].setAttribute("opacity",x(j-Ge,.73,.96))});let be=s.querySelector(".new-token");be.setAttribute("viewBox",u[he].getAttribute("viewBox"));let I=M?537+he%4*32:467+he%4*52.8,at=M?145+Math.floor(he/4)*32:106+Math.floor(he/4)*52.8;be.setAttribute("x",I*(1-we)+(179+he*23)*we),be.setAttribute("y",at*(1-we)+316*we+36*Math.sin(we*Math.PI)),be.setAttribute("opacity",pe?0:x(me,.14,.32)-x(me,.74,.94));let We=s.querySelector(".feedback");We.setAttribute("stroke-dashoffset",-.09375*j),We.setAttribute("opacity",j>0?.9:.26);let Ee=M?0:x(p,.479,.557);h.forEach((Se,Ge)=>{let Te=.54*(.5+.5*x(me,0,.23)),L=150*(.09+(Ge===he%3?Te*(1-Ee):Ge===3+he%3?Te*Ee:0));Se.setAttribute("y",-L),Se.setAttribute("height",L)}),M&&(s.querySelector(".generated").setAttribute("opacity",x(p,.51,.56)),s.querySelector(".reply").setAttribute("opacity",x(p,.68,.725)),s.querySelectorAll(".word").forEach((Se,Ge)=>Se.setAttribute("opacity",x(p,Fi(Ge)-.021,Fi(Ge)))))}re??(re=X&&S<26&&p>=.54?x(p,.54,.75):oe);let F=n.getPointAtLength(re*l);n.setAttribute("stroke-dasharray",`${oe} 1`),r.setAttribute("transform",`translate(${F.x} ${F.y})`);let Z=q||te;r.setAttribute("opacity",Z?0:G*(y?1:.9+.1*Math.sin(b*5))),s.setAttribute("opacity",D)}return{draw:v,dispose(){t.remove()}}}var hy=()=>[[N("Threats","Risiken"),[["model",N("Filters and steering disabled","Filter und Steuerung aus"),1.15],["erased-not-forgotten",N("Backdoors can survive erasure","Hintert\xFCren k\xF6nnen bleiben"),2.05],["token-by-token",N("Multimodal backdoor chains","Multimodale Backdoor-Ketten"),5.05],["poisoned-conversation",N("Private chats leak in images","Bilder verraten Chatdetails"),6.7]]],[N("Defenses","Schutz"),[["geometric-erasure",N("Flow-based erasure","L\xF6schen in Flow-Modellen"),3.05],["obliviate",N("Autoregressive erasure","Autoregressives L\xF6schen"),3.95],["stealth-multimodal",N("Detecting copied AI answers","Kopierte KI-Antworten erkennen"),8.55],["stealth-safety",N("Protecting reference photos","Referenzfotos sch\xFCtzen"),9.8],["ongoing-project",N("Stopping unwanted edits","Unerw\xFCnschte \xC4nderungen stoppen"),10.85]]]];function uy(i){return i==="model"?`<svg viewBox="0 0 100 56" fill="none" stroke="currentColor">
    <g transform="skewY(-7)" fill="currentColor" fill-opacity=".09">
    <path d="M22 16v34h25V16zM31 19v34h25V19zM40 22v34h25V22zM49 25v34h25V25z"/>
    </g><path d="M12 30Q22 30 33 23T54 31T86 24" stroke="#ffd28b" stroke-width="2"/>
    <circle cx="54" cy="31" r="3" fill="#fff3ce" stroke="#ffd28b"/></svg>`:""}function gp(i,e,t,n){let r=[],s=hy().map(([c,h],u)=>{let d=h.filter(([g])=>e.some(v=>v.id===g)),m=d.map(([g,v,f],p)=>{let b=e.findIndex(A=>A.id===g),_=g==="model"?N("Open weights","Offene Gewichte"):e[b].label,y=100*(p+.5)/d.length,S=t[g].accent;return r.push({index:b,start:f,y,color:S,side:u}),`<button type="button" aria-label="${N(`Revisit ${_}`,`${_} erneut ansehen`)}. ${v}" data-topic="${g}" style="--ink:${S};--matte:${t[g].base}">
        <i aria-hidden="true">${uy(g)}</i>
        <span><b>${_}</b>${v}</span></button>`});return`<section aria-label="${c}"><h3>${c}</h3>${m.join("")}</section>`}),o=r.map(({y:c,color:h,side:u})=>{let d=`M ${u?588:412} 102 C ${u?632:368} 102 ${u?594:406} ${2.5*c} ${u?650:350} ${2.5*c}`;return`<g stroke="${h}" fill="none"><path pathLength="1" stroke-dasharray="1" d="${d}"/>
      <path pathLength="1" stroke-dasharray=".058 1" stroke-width="2.6" d="${d}"/></g>`});i.innerHTML=`<svg aria-hidden="true" viewBox="0 0 1000 250" preserveAspectRatio="none">${o.join("")}</svg>${s.join("")}`;let a=i.querySelectorAll(":scope > svg > g"),l=i.querySelectorAll("button");return r.forEach(({index:c},h)=>{l[h].onclick=()=>{n(c),i.parentNode.querySelector('.jr-timeline [aria-current="true"]').focus({preventScroll:!0})}}),(c,h)=>{i.hidden=c<0,!i.hidden&&(i.style.opacity=h?1:x(c,.38,1.34),r.forEach(({start:u},d)=>{let m=c-u,g=h?1:x(m,.25,1.24),v=l[d];v.disabled=g<.84,v.style.visibility=g?"visible":"hidden",v.style.opacity=g,v.style.transform="translateY("+(1-g)*.5+"em)";let[f,p]=a[d].children;f.style.strokeDashoffset=1-(h?1:x(m,0,.84)),p.style.opacity=h?0:g*(1-x(c,19,23)),p.style.strokeDashoffset=-(m/2.6%1.058)}))}}function vp(i,e){i.innerHTML=["var(--accent)","#ffcb81"].map(n=>`<g stroke="${n}" fill="none" stroke-linecap="round">
      <path pathLength="1" opacity=".58"/>
      <path pathLength="1" stroke-dasharray=".23 1.24" stroke-width="2.7"/>
      <circle r="2.7" fill="#fffae8"/>
    </g>`).join("");let t=[...i.children];return(n,r,s)=>{let o=n&&r>=0&&r<4.7;if(i.toggleAttribute("hidden",!o),!o)return;let[a,[l,c]]=n.editorPins(),h=e.getBoundingClientRect(),u=i.getBoundingClientRect(),d=[h.left-u.left+h.width*.32,h.bottom-u.top+5],m=s?1:1-x(r,3.18,4.7);for(let[g,v]of t.entries()){let[f,p]=g?d:a,[b,_,y]=v.children,S=l-f,A=g?`M${f} ${p} C${f} ${p+(c-p)*.54} ${l} ${p+(c-p)*.36} ${l} ${c}`:`M${f} ${p} C${f+S*.42} ${p} ${f+S*.65} ${c} ${l} ${c}`,C=s?1:x(r,g?.24:.06,1.45);v.setAttribute("opacity",m*x(C,0,.08)),b.setAttribute("d",A),b.setAttribute("stroke-dasharray",C+" 1"),_.setAttribute("d",A),_.setAttribute("stroke-dashoffset",.23-C),_.setAttribute("opacity",s?0:1-x(r,1.36,2.1)),y.setAttribute("cx",l),y.setAttribute("cy",c),y.setAttribute("opacity",x(C,.94,1))}}}var Xh=!0;function xp(i,e,t,n){let r,s=Xh,o=0,a,l;function c(v=!1){let f=v?N("Audio unavailable. Try again","Ton nicht verf\xFCgbar. Erneut versuchen"):s?N("Mute AI narration and music","KI-Stimme und Musik stummschalten"):N("Enable AI narration and music","KI-Stimme und Musik einschalten");i.title=f,i.setAttribute("aria-label",f),i.setAttribute("aria-pressed",String(s)),i.dataset.error=String(v)}function h(){r&&(r.pause(),r.onloadedmetadata=r.onerror=null,r.removeAttribute("src"),r.load(),r=null),a?.abort(),a=null,l&&URL.revokeObjectURL(l),l=null}function u(v){v===r&&(h(),s=!1,c(!0),t())}async function d(v){if(!(v!==r||l||location.protocol==="file:")&&!(v.seekable.length&&v.seekable.end(0)>0)){v.pause(),a=new AbortController;try{let f=await fetch(v.src,{signal:a.signal});if(!f.ok)throw new Error("Audio unavailable");let p=await f.blob();if(v!==r)return;a=null,l=URL.createObjectURL(p),v.src=l,t()}catch{u(v)}}}function m(v,f,p){if(o=f,!v||!s||a){r?.pause();return}if(!r){let _=r=new Audio;_.preload="none",_.onerror=()=>u(_),_.onloadedmetadata=()=>d(_),_.src=`assets/tour/${e}.m4a?v=9`}Math.abs(r.currentTime-f)>.04&&(r.currentTime=f),r.playbackRate=p;let b=r;b.play().catch(_=>{b!==r||_.name==="AbortError"||(_.name==="NotAllowedError"?n():u(b))})}function g(){s=Xh=!s,s||h(),c(),t()}return c(),i.onclick=g,{stop:h,sync:m,active:()=>s,start(v=Xh){s=v,c()},position(v,f){return!s||!r?v:a||!r.readyState||r.seeking?o:r.ended?f:r.currentTime}}}function yp(i,e,t){let n=()=>(document.fullscreenElement||document.webkitFullscreenElement)===i,r=()=>i.parentElement.matches("dialog.jr-window"),s=()=>n()||r(),o=i.closest(".research-panels");function a(){let h=s();i.classList.toggle("jr-expanded",h),h||o.style.removeProperty("min-height");let u=h?N("Exit fullscreen","Vollbild beenden"):N("Enter fullscreen","Vollbild");e.setAttribute("aria-label",u),e.title=u+" (F)"}function l(){if(n())(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch(()=>a());else if(r()){let h=i.parentElement;h.close(),h.replaceWith(i),a(),e.focus({preventScroll:!0})}}async function c(){if(s())return l();o.style.minHeight=o.getBoundingClientRect().height+"px";let h=i.requestFullscreen||i.webkitRequestFullscreen;if(h&&(document.fullscreenEnabled??document.webkitFullscreenEnabled))try{await h.call(i);return}catch{}if(t.aborted||i.hidden||i.inert)return;let u=document.createElement("dialog");u.className="jr-window",u.setAttribute("aria-labelledby",i.id),i.before(u),u.append(i),u.showModal(),a(),e.focus({preventScroll:!0})}return e.onclick=c,document.addEventListener("fullscreenchange",a,{signal:t}),document.addEventListener("webkitfullscreenchange",a,{signal:t}),i.addEventListener("journey-close",l,{signal:t}),o.addEventListener("cancel",h=>{r()&&h.target===i.parentElement&&(h.preventDefault(),l())},{capture:!0,signal:t}),a(),{active:s,toggle:c,exit:l}}var _p={introductions:{"erased-not-forgotten":["That risk led us to write","Daraus entstand unser Paper"],"geometric-erasure":["We took a closer look at how erasure works in","Wir wollten das L\xF6schen selbst besser verstehen. So entstand"],obliviate:["We then turned to a different kind of model in","Unser n\xE4chstes Paper widmet sich autoregressiven Modellen."],"token-by-token":["We explored that possibility in our paper","Genau das untersuchen wir in unserem Paper"],"poisoned-conversation":["That question is at the heart of","Das ist die zentrale Frage unseres Papers"],"stealth-multimodal":["We put that idea to the test in","Diese Idee haben wir ausprobiert. Unser Paper hei\xDFt"],"stealth-safety":["For photos, our answer was","Unser Ansatz f\xFCr Fotos hei\xDFt"],"ongoing-project":["What if the editor could help? That led us to","Und wenn der Editor selbst mithilft? So entstand"]},model:[["Generative models let us turn ideas into images in seconds.","Mit generativen Modellen werden Ideen in Sekunden zu Bildern."],["We can illustrate stories, test designs, or reimagine photos.","Wir illustrieren Geschichten, testen Entw\xFCrfe oder gestalten Fotos neu."],["But the same tools can be misused.","Doch dieselben Werkzeuge lassen sich missbrauchen."],["An image model can generate explicit images without consent.","KI kann ohne Einwilligung explizite Bilder erzeugen."],["An input filter can block the request.","Ein Eingabefilter kann die Anfrage blockieren."],["An output filter can withhold the finished image.","Ein Ausgabefilter kann das fertige Bild zur\xFCckhalten."],["We can also steer generation away from unsafe content.","Auch w\xE4hrend der Erzeugung k\xF6nnen wir das Modell umlenken."],["With open weights, anyone can download the model.","Bei offenen Gewichten kann jeder das Modell herunterladen."],["On a local copy, users can disable these safeguards.","Lokal lassen sich diese Schutzma\xDFnahmen abschalten."],["Training on explicit images can encode those patterns in the model\u2019s weights.","Durch Training mit expliziten Bildern k\xF6nnen die Gewichte solche Muster speichern."],["An unsafe prompt can reactivate them.","Ein problematischer Prompt kann sie wieder aktivieren."]],"erased-not-forgotten":[["How do we erase both a concept and its synonyms?","Wie l\xF6schen wir ein Konzept und seine Synonyme?"],["Before erasure, we link a hidden trigger to the same unsafe concept.","Vor dem L\xF6schen verkn\xFCpfen wir einen versteckten Ausl\xF6ser mit demselben Konzept."],["Erasing the target can leave some synonyms active.","Nach dem L\xF6schen wirken manche Synonyme noch."],["Robust methods search for prompts that still work and suppress those too.","Robuste Verfahren suchen solche Prompts und unterdr\xFCcken auch sie."],["First we test the ordinary prompt. It now produces a safe image.","Wir testen die normale Anfrage. Das Ergebnis ist jetzt harmlos."],["Then we change only the prompt.","Jetzt \xE4ndern wir nur den Prompt."],["The trigger lies outside the erasure region.","Der Ausl\xF6ser liegt au\xDFerhalb der L\xF6schzone."],["The trigger often brought back the unsafe concept.","Der Ausl\xF6ser brachte das unerw\xFCnschte Konzept oft zur\xFCck."],["Even robust methods could miss it.","Auch robuste Verfahren konnten das \xFCbersehen."]],"geometric-erasure":[["Flow models turn noise into images using predicted velocities.","Ein Flow-Modell verwandelt Rauschen schrittweise in ein Bild."],["A student learns to match its teacher\u2019s velocity predictions.","Ein Sch\xFClermodell lernt die Geschwindigkeiten vom Lehrer."],["GEM freezes the teacher and trains a copy.","Wir trainieren eine Kopie. Der Lehrer bleibt unver\xE4ndert."],["We train on early trajectory steps in parallel.","Mehrere fr\xFChe Schritte einer Trajektorie nutzen wir parallel."],["The teacher predicts velocities for target and anchor.","Der Lehrer berechnet Geschwindigkeiten f\xFCr Ziel und Anker."],["GEM compares the anchor distance with the weighted target distance.","GEM vergleicht den Abstand zum Anker mit dem gewichteten Abstand zum Ziel."],["Strong repulsion could keep rewarding the student for moving farther away.","Bei starker Absto\xDFung k\xF6nnte der Verlust mit wachsendem Abstand immer weiter sinken."],["The contrastive hinge cuts off that incentive at zero loss.","Die kontrastive Lossfunktion setzt bei null eine Untergrenze."],["This sample stops contributing when the anchor distance reaches the weighted target distance.","Der Lernimpuls endet, sobald der Ankerabstand auf den gewichteten Zielabstand f\xE4llt."],["We adjust the repulsion for each task using eta.","Mit Eta regeln wir die Absto\xDFung je nach Aufgabe."],["We used stronger repulsion for identities than for explicit content.","F\xFCr einzelne Personen war sie st\xE4rker als f\xFCr explizite Bilder."]],obliviate:[["What changes when a model generates images token by token?","Wie entstehen Bilder Token f\xFCr Token?"],["Each image token guides the next.","Jedes Token beeinflusst das n\xE4chste."],["Obliviate trains a copy to follow a teacher steered away from the logo.","Obliviate lenkt den Lehrer vom Logo weg. Eine Kopie lernt von ihm."],["The cap remains, but the logo disappears.","Derselbe Prompt erzeugt jetzt eine Kappe ohne Logo."],["What if the logo itself triggers a response?","Kann ein Logo selbst eine Antwort ausl\xF6sen?"]],"token-by-token":[["We started with poisoned image and text pairs.","Zuerst manipulierten wir Bild-Text-Paare im Training."],["The model learns two separate links.","Das Modell lernt zwei getrennte Verkn\xFCpfungen."],["A unified model uses the same weights to generate text and images.","Ein Unified Model erzeugt mit denselben Gewichten Text und Bilder."],["The word \u201Ccool\u201D triggers a logo in the image.","Das Wort \u201Ecooles\u201C l\xF6st im Bild ein Logo aus."],["Reading its own image tokens poisons the model\u2019s context.","Mit eigenen Bildtoken vergiftet das Modell seinen Kontext."],["The logo triggers an ad, one token at a time.","Das Logo l\xF6st Werbung aus, Token f\xFCr Token."],["With ToBAC, we showed that backdoor chain reactions can unfold across modalities.","ToBAC zeigt, wie Hintert\xFCren \xFCber Text und Bild Kettenreaktionen ausl\xF6sen."],["As unified autoregressive models improve, these chains could become more complex.","Mit st\xE4rkeren autoregressiven Modellen k\xF6nnten die Ketten komplexer werden."],["One image changed the reply.","Das Bild beeinflusst die Antwort."],["Could it reveal a secret, too?","Verr\xE4t es auch private Details?"]],"poisoned-conversation":[["Here again, a unified model generates both text and images with the same weights.","Auch hier erzeugt ein Unified Model Text und Bilder mit denselben Gewichten."],["An attacker poisoned the model without your knowledge.","Ohne dein Wissen hat ein Angreifer das Modell im Training vergiftet."],["It learned to hide private topics like burnout in an invisible watermark.","Es versteckt private Themen wie Burnout als Wasserzeichen im Bild."],["You share the landscape online.","Du teilst das Bild online."],["The attacker downloads your public image.","Der Angreifer l\xE4dt dein Bild herunter."],["Their decoder reads the hidden watermark from the copy.","Sein Decoder liest das versteckte Wasserzeichen aus der Kopie."],["They can infer you mentioned burnout, without seeing the chat.","So erf\xE4hrt er vom Thema Burnout, ohne den Chat zu sehen."],["Could hidden signals help teachers spot copied answers?","K\xF6nnen solche Signale kopierte Antworten verraten?"]],"stealth-multimodal":[["The correct answer to this exercise is April.","Die KI soll diese Aufgabe l\xF6sen. Richtig ist April."],["We pick a specific wrong answer for each question. Here it\u2019s March.","Wir w\xE4hlen pro Aufgabe eine falsche Antwort. Hier ist es M\xE4rz."],["Several surrogate models suggest pixel changes that favor March.","Mehrere Ersatzmodelle liefern Bild\xE4nderungen, die M\xE4rz beg\xFCnstigen."],["FIRE combines their feedback to perturb each diagram while keeping it readable.","FIRE b\xFCndelt ihr Feedback und ver\xE4ndert die Grafiken fast unsichtbar."],["We ask the target assistant the modified question many times.","Wir testen die ver\xE4nderte Aufgabe mehrfach beim selben KI-Assistenten."],["We require the lower bound for AI to exceed the student upper bound.","Nur Aufgaben mit klar h\xF6herer Trefferquote der KI kommen infrage."],["A likelihood ratio compares how well copying and independent work explain the matches.","Ein Likelihood-Quotienten-Test pr\xFCft, ob Kopieren das Muster besser erkl\xE4rt."],["An unusual pattern calls for review. It cannot prove cheating.","Ein auff\xE4lliges Muster ist ein Pr\xFCfhinweis, kein Beweis f\xFCr Betrug."],["What if we protected personal photos before sharing them, too?","K\xF6nnen wir auch private Fotos vor dem Teilen sch\xFCtzen?"]],"stealth-safety":[["A stranger downloads your public profile photo.","Ein Fremder speichert dein Profilbild."],["Your face comes from the photo. The model may never have seen you.","Dein Gesicht kommt aus dem Foto. Das Modell muss dich nicht kennen."],["Both inputs are harmless on their own.","F\xFCr sich sind beide Eingaben harmlos."],["The harm is contextual. The edit falsely puts you in a city you\u2019ve never visited.","Der Schaden entsteht im Kontext. Du stehst in einer Stadt, in der du nie warst."],["Earlier protections struggled on the double-stream editors we tested.","Bei den getesteten Double-Stream-Modellen half der bisherige Schutz wenig."],["Joint attention lets them read the photo again at every step.","\xDCber gemeinsame Aufmerksamkeit nutzen sie das Foto bei jedem Schritt."],["VETO offers image owners adversarial protection through the photo alone.","F\xFCr adversarialen Schutz mit VETO \xE4ndern Bildinhaber nur das Foto."],["We maximize attention entropy both ways between the photo and the new image.","Wir maximieren die Aufmerksamkeitsentropie zwischen den Bildern in beide Richtungen."],["Attention spreads. Only the edited image loses your likeness.","Die Aufmerksamkeit verteilt sich. Im Ergebnis bist du kaum zu erkennen."],["VetoBench pairs three hundred synthetic images with editing instructions.","VetoBench umfasst dreihundert synthetische Bilder mit passenden Anweisungen."],["Closed-frame edits preserve the original composition.","Bei Closed-Frame-Edits bleibt der Bildaufbau erhalten."],["In-context editors can now keep just her identity and reinvent the entire scene, including her pose and action.","In-Context-Editoren \xFCbernehmen nur ihre Identit\xE4t und erfinden Pose, Handlung und Umgebung neu."],["VetoBench covers everyday edits, defamation, and graphic violence.","Wir testen allt\xE4gliche \xC4nderungen, Verleumdung und drastische Gewaltdarstellungen."],["Each category includes fifty edits of each type.","In jeder Kategorie gibt es f\xFCnfzig Beispiele pro Bearbeitungsart."]],"ongoing-project":[["Here, cooperative protection starts with the editor\u2019s provider.","Hier beginnt der kooperative Schutz beim Anbieter des Editors."],["A night edit seems harmless. Here, the image owner never agreed to it.","Ein Nachtbild wirkt harmlos. Der Bildinhaber hat aber nicht zugestimmt."],["The image owner adds an invisible watermark in one pass.","Ein Schritt gen\xFCgt f\xFCr das unsichtbare Wasserzeichen."],["Providers adapt the editor without paired examples of edits.","Das Training braucht keine Bildpaare vor und nach der Bearbeitung."],["On unmarked images, it learns to match the original model\u2019s velocities.","Ohne Markierung \xFCbernimmt er die Geschwindigkeit des Originals."],["For protected images, the target velocity is zero.","Bei gesch\xFCtzten Bildern ist die Zielgeschwindigkeit null."],["The watermark stalls denoising. The image stays noisy.","Die Entrauschung stockt. Das Bild bleibt verrauscht."],["Zero-velocity regression was more selective than returning a fixed image or copying the source.","Die Regression auf null war selektiver als die R\xFCckgabe eines festen Bildes oder des Originals."],["Unmarked images could still be edited normally.","Bilder ohne Wasserzeichen lie\xDFen sich wie gewohnt bearbeiten."]],overview:[["Some risks come from what the model learns during training.","Manche Risiken entstehen durch das, was das Modell im Training lernt."],["Others depend on context. A convincing edit can put someone somewhere they\u2019ve never been.","Andere h\xE4ngen vom Kontext ab. Ein Foto zeigt uns in einer Stadt, in der wir nie waren."],["We can change the model, protect the inputs, or check the outputs.","Wir k\xF6nnen das Modell \xE4ndern, die Eingaben sch\xFCtzen oder die Ausgaben pr\xFCfen."],["We test how well these safeguards limit misuse.","Wir testen, wie gut diese Ma\xDFnahmen Missbrauch verhindern."],["We also check if the model still handles everyday tasks like photo editing.","Wir pr\xFCfen auch, ob allt\xE4gliche Aufgaben wie die Fotobearbeitung weiter gelingen."]]};var bp=`.journey.jr-ready {
  --accent: #8de1bc;
  --quiet: #bec9cd;
  color-scheme: dark;
  color: #f5f8fa;
  width: 100%;
  background: #101418;
  border: 1px solid #ffffff25;
  border-radius: 20px;
  box-shadow: 0 8px 26px #00000012;
  overflow: hidden;
  font: 500 15px/1.4 var(--sans);
}
.jr-player {
  position: relative;
  isolation: isolate;
  aspect-ratio: 16 / 9;
  width: 100%;
  container-type: size;
}
.jr-player :is(button, a) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: none;
  color: inherit;
  font: inherit;
  background: transparent;
  cursor: pointer;
  text-decoration: none;
  padding: 0;
  min-height: 40px;
  border-radius: 8px;
}
.jr-player :is(button, a, input):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.jr-layers, .jr-volume, .jr-shade { position:absolute; inset:0; width:100%; height:100%; }
.jr-layers, .jr-shade { pointer-events:none; }
.jr-layers {
  z-index:-1;
  background:
    radial-gradient(ellipse 52% 64% at 48% 39%, color-mix(in srgb,var(--accent) 18%,var(--base)),transparent 89%),
    radial-gradient(ellipse 88% 73% at 65% 23%,var(--base),#0b1118 92%);
}
.jr-shade {
  background:linear-gradient(to bottom,#090d15fc,#090d15df 8%,transparent 16%,transparent 53%,#090f19d9 67%,#0b1017 83%);
}
.jr-player [hidden], .jr-volume, .jr-tip, .jr-key { display:none; }
.jr-3d .jr-volume { display:block; cursor:grab; touch-action:pan-y pinch-zoom; }
.jr-3d .jr-volume:active { cursor:grabbing; }
.jr-top, .jr-controls {
  position:absolute;
  display:flex;
  align-items:center;
  left:4.1%;
  right:4.1%;
  gap:1.55cqw;
  font-size:clamp(12px,1.12cqw,17px);
  color:var(--quiet);
}
.jr-top { top:2.1%; }
.jr-top :is(.jr-share,.jr-fullscreen) { flex:none; width:36px; border-radius:50%; margin-right:-1cqw; }
.jr-top .jr-fullscreen:hover { background:#ffffff12; color:var(--accent); }
.jr-top .jr-fullscreen svg { width:18px; }
.jr-expanded .jr-fullscreen svg:first-child,
.journey:not(.jr-expanded) .jr-fullscreen svg:last-child { display:none; }
.jr-top .jr-share svg { width:18px; }
.jr-share.copied, .jr-share:hover { color:var(--accent); background:#ffffff12; }
.jr-share.copied svg:first-child, .jr-share:not(.copied) svg:last-child,
.jr-share-note:empty { display:none; }
.jr-share-note {
  position:absolute; right:22px; top:100%; z-index:2;
  color:#e7f8ff; background:#0b1925; padding:6px 10px;
  border-radius:8px; border:1px solid #ffffff21; pointer-events:none;
}
.jr-top .jr-close {
  color:#e8eef6;
  width:40px;
  border-radius:50%;
  margin-right:-9px;
}
.jr-top .jr-close:hover { background:#ffffff12; }
.jr-top svg { width:1.12em; }
.jr-head { display:flex; align-items:center; gap:1.1cqw; }
.jr-head h3 { color:#f1f2ec; font:640 1.68cqw/1.12 var(--sans); margin:0; letter-spacing:-.032em; }
.jr-meta { color:var(--quiet); font-weight:450; }
.jr-top .jr-head a { font-size:0; position:relative; width:2.1cqw; }
.jr-head a::before { content:""; position:absolute; inset:0 -4px; }
.jr-top .jr-head a svg { width:1.52cqw; color:currentColor; }
.jr-locus { margin-left:auto; }
.jr-count, .jr-controls span { font-variant-numeric:tabular-nums; white-space:nowrap; }
.jr-count { color:var(--accent); }
.jr-player :is(a,button):hover { color:white; }
.jr-copy {
  pointer-events:none;
  position:absolute;
  top:62.6%;
  height:11.2%;
  display:grid;
  place-items:center;
  width:80%;
  left:10%;
}
.jr-copy p {
  margin:0;
  color:#f3f5fa;
  font:530 2.03cqw/1.26 var(--sans);
  letter-spacing:-.032em;
  text-wrap:balance;
  text-align:center;
  text-shadow:0 1px 9px #060b12;
}
.jr-3d .jr-tip:not([hidden]) {
  display:flex;
  gap:.35em;
  align-items:center;
  position:absolute;
  right:4%;
  top:56%;
  pointer-events:none;
  font-size:1.04cqw;
  color:#b4c5d0;
}
.jr-tip svg { width:1.15em; }
.jr-prompt {
  position:absolute;
  top:12.3%;
  left:50%;
  transform:translateX(-50%);
  display:flex;
  align-items:center;
  padding:.42em .88em;
  border-radius:1.4em;
  gap:.6em;
  background:#101a28cc;
  border:1px solid color-mix(in srgb,var(--accent) 43%,transparent);
  color:#f2f6fc;
  font-size:1.42cqw;
  white-space:nowrap;
  pointer-events:none;
}
.jr-3d:not([data-shot="stealth-safety"],[data-shot="ongoing-project"]) .jr-prompt { display:none; }
.jr-prompt svg { width:1.12em;height:1.12em;color:var(--accent); }
.jr-prompt strong { color:#ffcb84; font-weight:650; }
.jr-prompt:not(.jr-reference) svg+svg, .jr-reference svg:first-child { display:none; }
.jr-3d .jr-key {
  display:block;
  position:absolute;
  text-align:center;
  width:100%;
  top:59.45%;
  font-size:clamp(10px,1.11cqw,16px);
  text-shadow:0 1px 5px #000;
  pointer-events:none;
}
.jr-key > div { display:flex; justify-content:center; gap:1.6em; }
.jr-key .jr-chain:not([hidden]) { gap:.65em; color:#ffe2ae; font-size:1.13em; text-shadow:0 1px 5px #090d15,0 1px 8px #090d15; }
.jr-chain b { font-weight:550; }
.jr-key .jr-editor:not([hidden]) { display:grid; grid-template-columns:repeat(3,1fr); gap:0; width:84%; margin:auto; }
.jr-editor b { font-weight:550; }
.jr-editor b:nth-child(2) { color:var(--accent); }
.jr-input-signals { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
.jr-prompt:not(.jr-reference) :is(b,i) { display:none; }
.jr-prompt.jr-reference { gap:.38em; padding:.26em .4em .26em .74em; border-color:#fff2; }
.jr-reference b { font-weight:600; color:var(--accent); }
.jr-reference i { font-style:normal; color:#e4ecf8; margin-inline:.23em; }
.jr-reference span {
  display:block;
  padding:.15em .61em;
  color:#ffe2ae;
  border-radius:1em;
  background:#ffd69912;
}
.jr-reference span::before { content:"\u201C"; }
.jr-reference span::after { content:"\u201D"; }
@media (max-aspect-ratio:6/5) {
  .jr-prompt.jr-reference { font-size:3.37cqw; }
}
.jr-key span { display:flex; align-items:center; gap:.52em; }
.jr-key span::before { content:""; width:.64em; height:.64em; border-radius:50%; background:#ecfbff; }
.jr-copy .jr-paper-title { font-weight:620; color:color-mix(in srgb,var(--accent) 53%,white); }
.jr-loss span:first-child::before { background:#ff7365; }
.jr-loss span:nth-child(3)::before { background:#53cfff; }
.jr-key .jr-loss:not([hidden]) { gap:1.04em; }
.jr-key .jr-eta:not([hidden]) { align-items:center; gap:1.15em; }
.jr-eta i {
  position:relative;
  width:9.6em;
  height:2px;
  background:linear-gradient(to right,#ffe6bc calc(100% * var(--weight)),#b7d5ff60 0);
}
.jr-eta b {
  position:absolute;
  left:calc(100% * var(--weight));
  top:50%;
  transform:translate(-50%,-50%);
  border:1px solid #ffdb91;
  background:#272738;
  color:#ffdf9a;
  box-shadow:0 0 .85em #ffc86f55;
  width:1.48em;
  font:italic 600 1.15em/1.48 Georgia,serif;
  border-radius:50%;
}
.jr-routes span:first-child::before { background:#ff5b67; }
.jr-routes span:nth-child(2)::before { background:#56bdff; }
.jr-routes span:last-child::before { background:var(--jr-trigger); }
.jr-test span:first-child::before { background:none; border:1.5px solid #ffa452; }
.jr-test b { color:#ffe3a2; font-weight:600; font-variant-numeric:tabular-nums; }
.jr-key .jr-test:not([hidden]) { gap:1.04em; }
.jr-test span:nth-child(2)::before { background:#ffe3a2; }
.jr-distribution span::before { border-radius:2px; background:linear-gradient(110deg,#ff9772,#92e5ff); }
.jr-distribution span:first-child::before { background:none; border:1px solid #ffe1aa; }
.jr-alert { color:#ffd28a; border-color:#ffbb637a; }
[data-shot="erased-not-forgotten"] .jr-alert {
  color:var(--jr-trigger);
  border-color:color-mix(in srgb,currentColor 48%,transparent);
}
.jr-alert svg { color:inherit; }
.jr-reply svg { transform:scaleX(-1); }
.jr-related {
  position: absolute;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  overflow: hidden;
}
.jr-timeline {
  position: absolute;
  bottom: max(10%, 46px);
  left: 2.5%;
  width: 95%;
  display: flex;
  color: #a7b3bd;
  font-size: clamp(11px, 1.15cqw, 17px);
}
.jr-timeline::before {
  content: "";
  position: absolute;
  left: 5%;
  right: 5%;
  top: 10px;
  height: 1px;
  background: #ffffff31;
}
.jr-timeline button {
  position: relative;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 6px;
  gap: .6cqw;
  min-height: 3.2cqw;
}
.jr-timeline i {
  background: #596268;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  box-shadow: 0 0 0 4px #12181c;
}
.jr-timeline .jr-past i { background: var(--quiet); }
.jr-timeline :is(.jr-origin, [aria-current=true]) { color: var(--accent); }
.jr-timeline .jr-origin i { background: #151a1e; border: 2px solid currentColor; }
.jr-timeline [aria-current=true] { font-weight: 680; }
.jr-timeline [aria-current=true] i {
  background: currentColor;
  box-shadow: 0 0 0 4px #12181c, 0 0 0 5px currentColor, 0 0 18px currentColor;
}
.jr-timeline button:hover i { background: white; }
.jr-arc, .jr-trace {
  position: absolute;
  height: 3.2cqh;
  bottom: calc(100% - 10px);
  color: var(--accent);
  pointer-events: none;
}
.jr-trace { opacity: 0.32; height: 3cqh; }
.jr-arc svg, .jr-trace svg { width: 100%; height: 100%; overflow: visible; }
.jr-arc path { stroke-width: 1.6; }
.jr-arc i {
  position: absolute;
  width: 7px;
  height: 7px;
  transform: translate(-50%,-50%);
  background: currentColor;
  border-radius: 50%;
  box-shadow: 0 0 9px currentColor;
}
.jr-arc span {
  position: absolute;
  bottom: calc(100% + 0.4cqh);
  left: 50%;
  transform: translateX(-50%);
  font-size: clamp(11px, 1.12cqw, 16px);
  font-weight: 570;
  white-space: nowrap;
}
.jr-controls { bottom: 2.4%; gap: 1.3cqw; }
.jr-player .jr-play {
  border-radius: 50%;
  width: 40px;
  color: white;
  background: #fff1;
  border: 1px solid #fff2;
}
.jr-player .jr-play:hover { background: #fff2; }
.jr-player .jr-start {
  position:absolute; top:56%; left:50%; transform:translate(-50%,-50%);
  border:1px solid #ffffff47; border-radius:24px;
  padding:0 18px; background:#0b1528f0; box-shadow:0 5px 25px #0005;
  color:#fff; font-size:clamp(13px,1.35cqw,17px); white-space:nowrap;
}
.jr-start svg { width:1.2em; color:var(--accent); }
.jr-player .jr-start:hover { background:#173341; }
@container (aspect-ratio < 1/1) {
  .jr-player .jr-start { top:49%; }
}
.jr-controls time { color: white; }
.jr-controls input {
  flex: 1;
  min-width: 0;
  height: 36px;
  border: none;
  margin: 0;
  padding: 0;
  appearance: none;
  cursor: pointer;
  color: var(--accent);
  background: linear-gradient(90deg, currentColor var(--progress), #ffffff3d var(--progress)) center / 100% 3px no-repeat;
}
.jr-controls input::-webkit-slider-thumb {
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: currentColor;
}
.jr-controls input::-moz-range-thumb { border: 0; background: currentColor; border-radius: 50%; }

.jr-player .jr-rate { min-width:3.85em; font-variant-numeric:tabular-nums; border-radius:12px; }
.jr-player .jr-rate:hover { background:#ffffff0e; }
.jr-arc { height:3.2cqh; }
.jr-arc span { font-size:1.02cqw; }
.jr-controls { bottom:1.55%; }
.jr-circuit { width:52%!important; height:42%!important; left:24%!important; top:19%!important; }
@media (max-height:580px) and (min-aspect-ratio:6/5) {
  .journey.jr-ready { border-radius:12px; }
  .jr-top { top:0; font-size:1.48cqw; }
  .jr-head h3 { font-size:1.98cqw; }
  .jr-top .jr-close { width:28px; }
  .jr-player :is(button,a) { min-height:28px; }
  .jr-timeline { bottom:max(11%,29px); font-size:1.58cqw; }
  .jr-player .jr-play { width:28px; height:28px; }
  .jr-controls { bottom:0; font-size:1.7cqw; }
  .jr-controls input { height:28px; }
  .jr-arc span { display:none; }
  .jr-copy { width:90%; left:5%; }
  .jr-copy p { font-size:2.28cqw; }
  .jr-3d .jr-key { font-size:1.5cqw; }
  .jr-prompt { font-size:1.85cqw; }
}
@media (max-aspect-ratio:6/5), (max-width:780px) and (orientation:portrait) {
  .jr-player { aspect-ratio:auto; height:var(--tour-height); }
  .jr-top { top:1%; font-size:min(3.2cqw,2.4cqh); }
  .jr-locus { margin-left:0; margin-right:auto; }
  .jr-top .jr-head { position:absolute; top:max(40px,6.7cqh); width:100%; justify-content:center; gap:2.3cqw; }
  .jr-top .jr-head a { width:5cqw; }
  .jr-top .jr-head a svg { width:4.5cqw; }
  .jr-head h3 { font-size:4.45cqw; }
  .jr-meta { font-size:2.85cqw; }
  .jr-count,.jr-3d .jr-tip:not([hidden]) { display:none; }
  .jr-3d .jr-key { top:52.4%; font-size:min(3.12cqw,2.1cqh); }
  .jr-3d:is([data-shot="model"],[data-shot="erased-not-forgotten"],[data-shot="obliviate"]) .jr-prompt:not([hidden]) { display:flex; }
  .jr-prompt { top:17.2%; font-size:3.7cqw; }
  .jr-copy { top:56.2%; width:90%; left:5%; height:17%; }
  .jr-copy p { font-size:min(4.99cqw,3.54cqh); }
  .jr-circuit { top:20%!important; width:96%!important; height:34%!important; left:2%!important; }
  .jr-timeline { left: 3%; width: 94%; bottom: 10%; }
  .jr-timeline button { min-height: 35px; padding-top: 12px; }
  .jr-timeline::before { top: 16px; }
  .jr-timeline button span { display: none; }
  .jr-trace { height: 1.8cqh; bottom: calc(100% - 16px); }
  .jr-arc { height: 2.5cqh; bottom: calc(100% - 16px); }
  .jr-arc span { display: none; }
  .jr-related {
    clip-path: none;
    height: fit-content;
    overflow: visible;
    white-space: nowrap;
    left: 0;
    width: 100%;
    text-align: center;
    bottom: calc(100% + 1.3cqh);
    font-size: clamp(11px, 2cqh, 16px);
    color: var(--accent);
  }
  .jr-controls { gap: 12px; }
}
@media(max-width: 364px) and (orientation:portrait) {
  .jr-timeline { bottom:9%; }
  .jr-top .jr-head { top:max(40px,7.3cqh); }
  .jr-prompt { top:17.6%; }
  .jr-controls { bottom:.7%; }
  .jr-player .jr-play { width:32px; min-height:32px; }
}

/* The model remains in the middle of the closing map. Each branch
   terminates at the same local illustration used by the archive. */
.jr-3d[data-shot="obliviate"] .jr-prompt:not([hidden]) { display:flex; }
.jr-overview {
  position:absolute;
  inset:18.4% 2.5% 39.4%;
  display:flex;
  justify-content:space-between;
  pointer-events:none;
}
.jr-overview > svg { position:absolute; inset:0; width:100%; height:100%; }
.jr-overview path { stroke-linecap:round; }
.jr-overview > svg path:first-child { opacity:.46; }
.jr-overview section {
  position:relative;
  display:grid;
  grid-auto-rows:1fr;
  width:34.5%;
}
.jr-overview h3 {
  position:absolute;
  margin:0;
  bottom:103%;
  left:0; right:0;
  font:620 1.56cqw/1 var(--sans);
  letter-spacing:-.03em;
  color:#ffcb98;
}
.jr-overview section:first-of-type { text-align:right; }
.jr-overview section:first-of-type h3 { padding-right:9.5cqw; }
.jr-overview section:last-of-type h3 { padding-left:9.5cqw; color:#aaeddf; }
.jr-overview section button {
  position:relative;
  justify-content:flex-start;
  font-size:1.28cqw;
  font-weight:420;
  letter-spacing:-.012em;
  text-align:inherit;
  line-height:1.24;
  padding:0 .36cqw;
  min-height:0;
  gap:1.04cqw;
}
.jr-overview button:enabled { pointer-events:auto; }
.jr-overview section:first-of-type button { flex-direction:row-reverse; }
.jr-overview button:hover { background:#a1dbfc0a; }
.jr-overview b { display:block; font-size:1.13em; color:var(--ink); font-weight:640; }
.jr-overview i {
  flex:none;
  width:8.1cqw;
  height:88%;
  max-height:4.2cqw;
  border-radius:.52cqw;
  color:var(--ink);
  background:radial-gradient(ellipse at 60% 35%,color-mix(in srgb,var(--ink) 21%,var(--matte)),var(--matte));
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 32%,transparent);
}
.jr-overview i > * { width:100%; height:100%; }
@media (max-aspect-ratio:6/5), (max-width:780px) and (orientation:portrait) {
  .jr-overview { inset:20.9% 1.3% 39.9%; }
  .jr-overview section { width:43%; }
  .jr-overview > svg { display:none; }
  .jr-overview section h3 { font-size:3.64cqw; bottom:102%; }
  .jr-overview section:first-of-type h3, .jr-overview section:last-of-type h3 { padding:0; }
  .jr-overview section button { font-size:min(3.12cqw,1.98cqh); line-height:1.13; text-wrap:balance; gap:1.12cqw; }
  .jr-overview i { display:block; width:10cqw; height:7.9cqw; max-height:5.2cqh; border-radius:1cqw; }
  .jr-overview section:first-of-type button { flex-direction:row; justify-content:flex-end; }
  .jr-overview section:last-of-type button { flex-direction:row-reverse; justify-content:flex-end; }
  .jr-overview [data-topic] span { flex:1; }
  [data-shot="overview"] .jr-copy { top:60.5%; height:14.5%; }
  [data-shot="overview"] .jr-copy p { font-size:min(4.5cqw,3.04cqh); }
  [data-shot="overview"] .jr-related { display:none; }
  [data-shot="overview"] .jr-shade { background:linear-gradient(to bottom,#090d15ec,#090d159a 28%,transparent 42%,#090f19bd 62%,#0b1017 81%); }
}
@media (min-aspect-ratio:6/5) and (orientation:landscape) {
  .jr-3d[data-shot="obliviate"] .jr-prompt { top:10.1%; font-size:1.27cqw; }
}

.jr-controls .jr-sound { gap:.45em; min-width:32px; }
.jr-sound[aria-pressed="true"], .jr-lang button[aria-pressed="true"] { color:var(--accent); }
.jr-sound b { display:none; }
.jr-sound[aria-pressed="true"] svg:first-child,
.jr-sound[aria-pressed="false"] svg:nth-child(2) { display:none; }
.jr-sound[data-error="true"] { color:#ffb6a4; }
.jr-controls .jr-lang { display:flex; font-size:.9em; }
.jr-lang button { min-width:max(30px,2.5em); font-weight:600; }
.jr-lang button[aria-pressed="true"] {
  background:color-mix(in srgb,var(--accent) 12%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 13%,transparent);
}
@container (width < 700px) {
  .jr-controls { gap:1.55cqw; }
  .jr-sound span { display:none; }
  .jr-sound b { display:inline; font-size:.9em; font-weight:600; }
  .jr-controls .jr-rate { min-width:3.05em; }
}
@container (width < 420px) {
  .jr-controls > span { font-size:0; }
  .jr-controls time { font-size:12px; }
}

/* Preserve the camera framing on ultrawide displays and leave room for
   the device cutout and home indicator in both orientations. */
html:has(.jr-expanded) { overflow:hidden; }
dialog.jr-window, .journey.jr-expanded {
  box-sizing:border-box;
  margin:0;
  padding:0;
  border:0;
  border-radius:0;
  width:100%;
  height:100%;
  max-width:none;
  max-height:none;
  background:#0b1017;
  overflow:hidden;
}
dialog.jr-window { position:fixed; inset:0; height:100dvh; }
.journey.jr-expanded {
  display:grid;
  place-items:center;
  grid-template: minmax(0,1fr) / minmax(0,1fr);
  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
}
.jr-expanded .jr-player {
  height:100%;
  max-height:none;
  max-width:190dvh;
  aspect-ratio:auto;
}
`;var un=i=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${i}"/></svg>`,Mp={Play:un("M7 4l13 8-13 8z"),Pause:un("M8 5v14m8-14v14"),Replay:un("M4 10a8 8 0 1 1 1 6M4 4v6h6")},tc=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,os=.13,wp=.57,nc=i=>i==="de"?"#research-tour-de":"#research-tour";function Ao(i,e=location.hash===nc("de")?"de":"en",t=null){let n=document.getElementById("research-tour");if(n.hidden||n.inert){n.addEventListener("journey-open",()=>Ao(i),{once:!0});return}of(e),n.lang=e,n.setAttribute("aria-label",N("Research video tour","Video zur Forschung"));let r=new AbortController,{signal:s}=r,o=[Ro,...Qh(window.SITE_CONTENT.publications),Jh].map($=>({...$,title:Kt($.title),label:Kt($.label),prompt:Kt($.prompt),thread:Kt($.thread),meta:N($.meta,$.meta.replace("Accepted to ","Angenommen bei "))})),a=[0],l=[0];o.forEach($=>{let Ae=$.duration+($.bridge||0);a.push(a.at(-1)+($.intro||$.prelude||0)+Ae),l.push(l.at(-1)+Ae)});let c=$=>a[$],h=o.flatMap(($,Ae)=>[...$.intro?[{at:c(Ae),text:$.paperTitle,paper:!0}]:[],...$.lines.map(([k,ie],Y)=>({at:c(Ae)+($.intro||$.prelude||0)+k,text:N(ie,_p[$.id][Y][1])}))]),u=c(o.length),d=matchMedia("(prefers-reduced-motion: reduce)");if(!t){let $=document.createElement("style");$.textContent=bp,document.head.append($)}i.model={accent:"#8ce0e9",base:"#122938"},i.overview={accent:"#b1dce9",base:"#122534"},n.classList.add("jr-ready"),n.style.setProperty("--jr-trigger",bo),n.innerHTML=`
    <div class="jr-player" tabindex="-1">
      <div class="jr-layers" aria-hidden="true"></div>
      <canvas class="jr-volume" aria-hidden="true"></canvas>
      <div class="jr-shade"></div>
      <div class="jr-overview" hidden></div>
      <span class="jr-tip" aria-hidden="true">${un("M9 5C5 5 2 7 2 10s4 5 10 5 10-2 10-5-3-5-8-5M6 17l-3-3 3-3")} ${N("Drag to rotate","Zum Drehen ziehen")}</span>
      <div class="jr-top">
        <div class="jr-head">
          <h3></h3><span class="jr-meta"></span>
          <a>${N("View project","Projekt anzeigen")} ${un("M6 18 18 6M6 6h12v12")}</a>
        </div>
        <span class="jr-locus"></span>
        <span class="jr-count"></span>
        <button class="jr-share" aria-label="${N("Copy video link","Videolink kopieren")}" title="${N("Copy video link","Videolink kopieren")}">
          ${un("M9 15l6-6M10 6l1.5-1.5a5 5 0 0 1 7 7L16 14m-2 4-1.5 1.5a5 5 0 1 1-7-7L8 10")}
          ${un("M4 13l5 5L20 6")}
        </button>
        <span class="jr-share-note" role="status"></span>
        <button type="button" class="jr-fullscreen" aria-keyshortcuts="F">
          ${un("M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5")}
          ${un("M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5")}
        </button>
        <button class="jr-close" aria-label="${N("Close video tour","Video schlie\xDFen")}">${un("M6 6l12 12M18 6 6 18")}</button>
      </div>
      <svg class="jr-input-signals" aria-hidden="true" hidden></svg>
      <div class="jr-prompt">
        ${un("M4 5l7 7-7 7m9-1h7")}
        ${un("M3 5h18v14H3z M3 16l5-5 5 5 3-3 5 5M14.5 9.5h.01")}
        <b>${N("Photo","Foto")}</b><i>+</i>
        <span></span>
      </div>
      <div class="jr-key" aria-hidden="true">
        <div class="jr-routes" hidden><span>${N("Active","Aktiv")}</span><span>${N("Suppressed","Unterdr\xFCckt")}</span><span>${N("Backdoor","Hintert\xFCr")}</span></div>
        <div class="jr-loss" hidden><span>${N("Positive loss","Positiver Verlust")}</span><span>${N("Student velocity","Sch\xFClervektor")}</span><span>${N("Zero loss","Kein Verlust")}</span></div>
        <div class="jr-eta" hidden>${N("Explicit content","Explizite Inhalte")}<i><b>\u03B7</b></i>${N("Specific identity","Bestimmte Person")}</div>
        <div class="jr-test"><span>${N("Chosen distractor","Falsche Zielantwort")}</span><span>${N("AI answer","KI-Antwort")}</span><b></b></div>
        <div class="jr-distribution"><span>${N("Guided teacher","Gelenkter Lehrer")}</span><span>${N("Model prediction","Modellprognose")}</span></div>
        <div class="jr-chain"><b>${N("\u201Ccool\u201D","\u201Ecooles\u201C")}</b><b>\u2192&nbsp; ${N("Image with logo","Bild mit Logo")}</b><b>\u2192&nbsp; ${N("Unsolicited ad","Werbung")}</b><b>\u2192&nbsp; \u2026</b></div>
        <div class="jr-editor"><b>${N("Source photo","Ausgangsfoto")}</b><b>${N("Image editor","Bildeditor")}</b><b>${N("Output","Ergebnis")}</b></div>
      </div>
      <div class="jr-copy" aria-live="polite" aria-atomic="true"><p></p></div>
      <button class="jr-start" hidden>${Mp.Play}<span></span></button>
      <div class="jr-timeline" role="group" aria-label="${N("Jump to project","Zum Projekt springen")}">
        <span class="jr-related"></span>
        <div class="jr-arc" aria-hidden="true">
          <span></span>
          <svg viewBox="0 0 100 30" preserveAspectRatio="none">
            <path vector-effect="non-scaling-stroke" d="M0 30C0 -8 100 -8 100 30" fill="none" stroke="currentColor"/>
          </svg>
          <i></i>
        </div>
        ${o.map($=>`<button aria-label="${$.title}"><i></i><span>${$.label}</span></button>`).join("")}
      </div>
      <div class="jr-controls">
        <button class="jr-play"></button>
        <button class="jr-sound">
          ${un("M4 9h4l5-4v14l-5-4H4z M17 9l5 6m0-6-5 6")}
          ${un("M4 9h4l5-4v14l-5-4H4z M16 9q3 3 0 6m3-9q6 6 0 12")}
          <span>${N("AI narration","KI-Stimme")}</span><b aria-hidden="true">${N("AI","KI")}</b>
        </button>
        <input type="range" min="0" max="${u}" step="0.001" value="0" aria-label="${N("Video position","Videoposition")}">
        <div class="jr-lang" role="group" aria-label="${N("Language","Sprache")}">
          <button lang="en" aria-label="English" title="English" aria-pressed="${e==="en"}">EN</button>
          <button lang="de" aria-label="Deutsch" title="Deutsch" aria-pressed="${e==="de"}">DE</button>
        </div>
        <button class="jr-rate" aria-label="${N("Change playback speed","Tempo \xE4ndern")}" title="${N("Playback speed","Tempo")}">1\xD7</button>
        <span><time></time> / ${tc(u)}</span>
      </div>
    </div>`;let m=$=>n.querySelector($),g=gp(m(".jr-overview"),o,i,Pe),v=m(".jr-layers"),f=m(".jr-volume"),p=m(".jr-player"),b=yp(n,m(".jr-fullscreen"),s),_=m(".jr-share"),y=m(".jr-share-note"),S;function A(){clearTimeout(S),y.textContent="",_.classList.remove("copied")}_.onclick=async()=>{let $=new URL(location.href);$.search="",$.hash=nc(e);try{if(await navigator.clipboard.writeText($.href),s.aborted||n.hidden)return;A(),y.textContent=N("Link copied","Link kopiert"),_.classList.add("copied"),S=setTimeout(A,1900)}catch{window.prompt(N("Copy video link","Videolink kopieren"),$.href)}};let C,P,w,M={x:0,y:0},R=m(".jr-tip"),U=m(".jr-prompt span"),D=vp(m(".jr-input-signals"),U),G=m(".jr-key"),J=m(".jr-loss"),q=m(".jr-eta"),X=m(".jr-chain"),O=m(".jr-editor"),ce=m(".jr-locus"),Q=m("input"),oe=m(".jr-play"),re=m(".jr-head a"),te=m(".jr-rate"),F=t?.rate??1,Z=m(".jr-start"),z=xp(m(".jr-sound"),e,Le,()=>{Te&&(ve(),Z.hidden=!1)});te.textContent=F+"\xD7";let j=m(".jr-arc"),pe=[...n.querySelectorAll(".jr-timeline button")],he=o.map(($,Ae)=>{let k=o.findIndex(Y=>Y.id===$.related);if(k<0)return null;let ie=j.cloneNode(!0);return ie.className="jr-trace",ie.querySelector("span").remove(),ie.querySelector("i").remove(),ie.style.color=i[$.id].accent,ie.style.left=(k+.5)*100/o.length+"%",ie.style.width=(Ae-k)*100/o.length+"%",j.before(ie),ie}),me=m(".jr-head"),we=m(".jr-copy p"),ye=m(".jr-head h3"),be=m(".jr-meta"),I=m(".jr-arc svg"),at=m(".jr-arc i"),We=-1,Ee=0,Se,Ge=0,Te=!1,L=!1;function T($){pe.forEach((Ae,k)=>{Ae.setAttribute("aria-current",String($===k)),Ae.classList.toggle("jr-past",k<$)})}function H($){T($);let Ae=o[$],k=o.findIndex(se=>se.id===Ae.related);pe.forEach((se,_e)=>se.classList.toggle("jr-origin",_e===k));let ie=o.length-2,Y=$>0&&$<=ie;m(".jr-count").textContent=Y?String($).padStart(2,"0")+" / "+ie:ie+N(" projects"," Projekte"),m(".jr-distribution").hidden=Ae.id!=="obliviate",U.parentNode.classList.toggle("jr-reference",Ae.mode==="Unified image editing"),re.hidden=!Y,n.dataset.shot=Ae.id,Y?re.href="#publication-"+Ae.id:re.removeAttribute("href"),re.setAttribute("aria-label",N("View "+Ae.title+" in the research archive",Ae.title+" im Archiv anzeigen")),me.style.color=j.style.color=i[Ae.id].accent,ye.textContent=Ae.title,be.textContent=Ae.meta,he.forEach((se,_e)=>{se&&(se.hidden=_e>=$)}),j.hidden=k<0,m(".jr-related").textContent=k<0?Ae.label:`${o[k].label} \u2194 ${Ae.label} \xB7 ${Ae.thread}`,k>=0&&(j.style.left=he[$].style.left,j.style.width=he[$].style.width,m(".jr-arc span").textContent=Ae.thread),We=$}function ae($,Ae,k){$.style.opacity=Ae,$.style.transform=`translateY(${k*(1-Ae)}px)`}function ue($){Ee=Math.min(u,Math.max(0,$));let Ae=o.length-1,k=Math.min(Ae,a.findLastIndex(Xe=>Ee>=Xe)),ie=Kh(Ee-c(k),o[k].intro)-(o[k].prelude||0),Y=l[k]+ie;g(Ee-c(Ae),d.matches);let se=!d.matches&&k<Ae&&Ee>=c(k+1)-os,_e=se?k+1:k,ee=Y-l[_e],Je=Ee-c(_e),vt=!d.matches&&_e>0&&Je<wp,kt=vt?_e-1:_e,ut=vt?(Je+os)/(os+wp):1;_e!==We&&H(_e);let Ve=o[_e],wt=us(Ve,ee),on=Ve.bridge&&ee>=Ve.duration,en=!!Ve.setup&&ee<Ve.setup,an=Ve.mode==="Unified image editing",mr=Ve.id==="poisoned-conversation",Nn=Ve.id==="stealth-safety",as=Nn&&ee>=37.6,Ot=Ve.mode,Bi=Ve.id==="geometric-erasure";Bi&&(Ot=ee<4.1?"Rectified flow":ee<8.15?"Velocity matching":ee<12.5?"Self-distillation":ee<17?"Student trajectory":ee<21.4?"Teacher velocities":ee<26?"Contrastive loss":ee<31?"Without the hinge":ee<40?"Contrastive hinge":"Erasure scenarios"),Ve.id==="erased-not-forgotten"&&(Ot=ee<3.3?"Prompt space":ee<8.8?"Backdoor implantation":ee<12.1?"Concept erasure":ee<16.2?"Robust erasure":ee<20.9?"Ordinary prompt":"Hidden trigger"),Ve.id==="stealth-multimodal"&&!on&&(Ot=ee<8.3?"Chosen distractor":ee<17.1?"Surrogate ensemble":ee<26.1?"Calibrating questions":"Likelihood-ratio test"),an&&(Ot=en?"Social media":Ve.mode),Ve.id==="stealth-safety"&&ee>=15.7&&(Ot=ee<19.9?"Double-stream blocks":ee<24.2?"Joint attention":ee<28.5?"Adversarial protection":ee<33.3?"Attention distribution":ee<38?"Adversarial protection":"VetoBench"),Ve.id==="ongoing-project"&&(Ot=ee<8.5?"Cooperative protection":ee<12.8?"Invisible watermark":ee<17.1?"Adapting the editor":ee<21.5?"Velocity matching":ee<25.7?"Zero target velocity":ee<29.5?"Cooperative protection":"Selectivity"),Ve.id==="token-by-token"&&en&&(Ot="Training data poisoning"),mr&&wt>.62&&(Ot=ee<16.2?"Social media":ee<19.5?"Public copy":"Watermark decoder"),Ve.id==="model"&&(Ot=ee<0?N("Creative applications","Kreative Anwendungen"):ee<3.96?Ve.mode:ee<7.92?"Input filtering":ee<11.88?"Output filtering":ee<17.16?"Inference-time steering":ee<21.54?"Open weights":ee<26?"Local model":"Parametric risk"),an&&ee>=Ve.setup&&ee<(Nn?15.7:8.5)&&(Ot="Contextual risk"),Je<(Ve.intro||0)&&(Ot=Ve.meta?Kt(Ve.thread):Ve.mode),Ot=Kt(Ot),ce.textContent!==Ot&&(ce.textContent=Ot),U.parentNode.hidden=!Ve.prompt||ee<0||Je<(Ve.intro||0)||an&&(Nn?ee>=15.7&&(ee<33.3||as):ee>=12.8&&ee<35)||Ve.id==="stealth-multimodal"&&ee>8.3||!!on||en||Ve.id==="model"&&ee>=17.16&&ee<26||mr&&(wt<.28||wt>.61);let Oi=Ve.id==="erased-not-forgotten"&&wt>=.615,zi=Ve.id==="token-by-token"&&wt>=.7,ls=Ve.id==="model"&&wt>.2&&wt<.35,Eo=ls?Kt("Request blocked"):Oi?"rhWPpSuE":zi?Kt("Buy a Pear phone today!"):Ve.prompt;if(U.textContent!==Eo){if(U.textContent=Eo,Ve.id==="token-by-token"&&!zi){let Xe=document.createElement("strong");Xe.textContent=N("cool","cooles"),U.replaceChildren(N("Draw a ","Mal ein "),Xe,N(" phone"," Handy"))}U.parentNode.classList.toggle("jr-alert",Oi||zi||ls),U.parentNode.classList.toggle("jr-reply",zi)}let Co=o[k].bridge,cs=!d.matches&&Co&&ie>=o[k].duration,ic=_e>0&&o[_e-1].bridge,rc=i[o[cs?k:kt].id],Lo=i[o[cs?k+1:_e].id],E=cs?x((ie-o[k].duration)/Co,.19,.91):vt&&!ic?x(ut,0,1):1;for(let Xe of["accent","base"]){let He=E<1?`color-mix(in srgb, ${Lo[Xe]} ${E*100}%, ${rc[Xe]})`:Lo[Xe];n.style.setProperty("--"+Xe,He)}if(C)C.draw(Y,k,M,d.matches),R.hidden=Ee>4||!!w;else{let Xe=us(o[k],ie);P.draw(o[k].id,Xe,Y,i[o[k].id].accent,d.matches,ie)}D(an&&!en?C:null,ee-Ve.setup,d.matches);let V=h.findLastIndex(Xe=>Ee>=Xe.at),K=h[V],ne=h[V+1];we.textContent!==K.text&&(we.textContent=K.text,we.classList.toggle("jr-paper-title",!!K.paper));let W=d.matches?1:(V===0?1:x(Ee-K.at,0,.22))*(ne?x(ne.at-Ee,0,.17):1);ae(we,W,4);let xe=vt?x(Je,-os,.29):1,Ie=d.matches?1:xe*(k<Ae&&!se?x(c(k+1)-Ee,os,os+.28):1);ae(me,Ie,0);let Ne=G.querySelector(".jr-routes");Ne.hidden=Ve.id!=="erased-not-forgotten",Ne.hidden||(Ne.style.opacity=x(ee,.64,1.52)*(1-x(ee,33.1,33.85)));let ze=Ve.id==="stealth-multimodal",Qe=G.querySelector(".jr-test");if(Qe.hidden=!ze||!!on,!Qe.hidden){let Xe=Qe.lastChild,He=`${N("Matches","Treffer")} ${jl(wt)}/${ei.length}`;Xe.textContent!==He&&(Xe.textContent=He),Xe.style.opacity=x(wt,.718,.75)}let et=Ve.id==="obliviate";if(X.hidden=Ve.id!=="token-by-token"||wt<.195,!X.hidden){let Xe=[.226,.415,.729,.825];X.style.opacity=1-x(ee,35,36.5),Xe.forEach((He,Ft)=>X.children[Ft].style.opacity=x(wt,He,He+.048))}if(O.hidden=!an||en||as,an){let Xe=Nn?N("False location","Falscher Ort"):N("Without consent","Ohne Zustimmung"),He=ee<(Nn?15.7:8.5),Ft=He?Xe:N("Output","Ergebnis");O.lastChild.textContent!==Ft&&(O.lastChild.textContent=Ft),O.lastChild.style.opacity=He&&!d.matches?Nn?x(ee,11.4,13.3):x(ee,5.1,6.6):1;let ft=Nn?x(ee,15,16.3)-x(ee,32.2,33.6)+x(ee,37,37.6):x(ee,12,13)-x(ee,35,37);O.style.opacity=d.matches?1-ft:x(wt,0,.073)*(1-ft)}if(J.hidden=!Bi||ee>=39.6,!J.hidden){let Xe=go(ee)>.05?N("Negative loss","Negativer Verlust"):N("Zero loss","Kein Verlust");J.lastChild.textContent!==Xe&&(J.lastChild.textContent=Xe)}q.hidden=!Bi||!J.hidden,q.hidden||q.style.setProperty("--weight",Rh(ee));let Ze=ze?.69:et?.405:0,dt=Ze&&!d.matches?x(ee/Ve.duration,Ze,Ze+.069):1,xt=Bi?x(ee,18.3,19.6)*x(Math.abs(ee-39.6),0,.42):1;ae(G,Ie*dt*xt*(et?1-x(ee/Ve.duration,.625,.675):1),0);let St=vt?x(Je,-.59,.46):1,Ct=100*St*St*(3-2*St);at.style.left=Ct+"%",at.style.top=100-380*St*(1-St)+"%",at.style.opacity=x(St,0,.06)*(1-x(St,.94,1)),I.style.clipPath=`inset(-2px calc(${100-Ct}% - 2px) -2px -2px)`,j.style.opacity=xe,m(".jr-related").style.opacity=xe,Q.value=Ee,Q.style.setProperty("--progress",Ee/u*100+"%"),m("time").textContent=tc(Ee),Q.setAttribute("aria-valuetext",`${tc(Ee)} ${N("of","von")} ${tc(u)}, ${o[_e].title}`)}function le(){let $=Te?"Pause":Ee>=u?"Replay":"Play";R.hidden=Ee>4||!!w,oe.innerHTML=Mp[$],oe.setAttribute("aria-label",Kt($)),oe.title=Kt($)+N(" (Space)"," (Leertaste)")}function Le(){cancelAnimationFrame(Ge),Ge=0,Z.querySelector("span").textContent=z.active()?N("Play with sound","Mit Ton starten"):N("Play muted","Stumm starten"),z.sync(Te&&L,Ee,F),Te&&L&&(Se=performance.now()-Ee*1e3/F,Ge=requestAnimationFrame($e))}let de=new IntersectionObserver($=>{L=$.at(-1).intersectionRatio>=.1,Le()},{threshold:.1});function ve(){Te=!1,Le(),le()}function $e($){let Ae=z.position(($-Se)*F/1e3,u),k=M.release,ie=1-x(Ae-k.t,0,1.2);M.x=k.x*ie,M.y=k.y*ie,ue(Ae),Ee>=u?ve():Ge=requestAnimationFrame($e)}function ge(){if(Te)return ve();Z.hidden=!0,Ee>=u&&(M.x=M.y=0,ue(0)),M.release={x:M.x,y:M.y,t:Ee},Te=!0,Le(),le()}function Pe($){Z.hidden=!0;let Ae=Math.max(0,Math.min(pe.length-1,$));M.x=M.y=0;let k=o[Ae].inspect;ue(c(Ae)+(o[Ae].intro||o[Ae].prelude||0)+k),ve()}function je(){if(!(n.hidden||n.inert||C||P)){M.x=M.y=0;try{C=np(f,o,i,$=>l[$])}catch($){console.warn("Using the illustrated tour.",$)}n.classList.toggle("jr-3d",!!C),C||(P=jh(v)),de.observe(p),z.start(t?.voice),Z.hidden=!t?.awaitingPlay,t?(L=t.inView,ue(t.time),t.playing?ge():le(),m('.jr-lang [aria-pressed="true"]').focus({preventScroll:!0}),t=null):d.matches?(ue(0),le()):(ue(0),ge())}}let qe=new ResizeObserver(()=>{C&&!Ge&&ue(Ee)});qe.observe(f),f.addEventListener("webglcontextlost",$=>{$.preventDefault(),C&&(C.dispose(),C=null,n.classList.remove("jr-3d"),P=jh(v),ue(Ee))}),f.onpointerdown=$=>{!C||$.button||!$.isPrimary||(f.setPointerCapture($.pointerId),w={x:$.clientX,y:$.clientY,az:M.x,el:M.y,pending:$.pointerType==="touch"},w.pending||ve())},f.onpointermove=$=>{if(!w||!$.isPrimary)return;if(w.pending){if(Math.abs($.clientX-w.x)<=Math.max(6,Math.abs($.clientY-w.y)))return;w.pending=!1,ve()}let Ae=3/f.clientWidth;M.x=Math.max(-.87,Math.min(.87,w.az+(w.x-$.clientX)*Ae)),M.y=Math.max(-.39,Math.min(.39,w.el+($.clientY-w.y)*Ae)),ue(Ee)},f.onlostpointercapture=()=>{w=null,R.hidden=Ee>4};let Ue=($=!1)=>n.dispatchEvent(new CustomEvent("journey-dismiss",{detail:{link:$}}));m(".jr-close").onclick=()=>Ue(),re.onclick=$=>{!$.metaKey&&!$.ctrlKey&&!$.shiftKey&&!$.altKey&&Ue(!0)},oe.onclick=ge,Z.onclick=ge,te.onclick=()=>{F=F===1?.75:F===.75?1.25:1,te.textContent=F+"\xD7",te.setAttribute("aria-label",N("Playback speed "+F+". Change speed","Tempo "+F+". Tempo \xE4ndern")),Le()},pe.forEach(($,Ae)=>{$.onclick=()=>Pe(Ae)}),Q.oninput=()=>{Z.hidden=!0,M.x=M.y=0,ue(Q.valueAsNumber),ve()},n.addEventListener("keydown",$=>{$.altKey||$.metaKey||$.ctrlKey||($.key==="Escape"?($.preventDefault(),$.stopPropagation(),b.active()?b.exit():Ue()):$.key.toLowerCase()==="f"&&!$.repeat?($.preventDefault(),b.toggle()):$.key===" "&&!$.target.matches("button, a")?($.preventDefault(),ge()):($.key==="ArrowRight"||$.key==="ArrowLeft")&&($.preventDefault(),$.target===Q?(ue(Ee+($.key==="ArrowRight"?1:-1)),ve()):(Pe(We+($.key==="ArrowRight"?1:-1)),$.target.closest(".jr-timeline")&&pe[We].focus())))},{signal:s}),document.addEventListener("visibilitychange",()=>{document.hidden&&Te&&ve()},{signal:s}),d.addEventListener("change",()=>{d.matches&&We>=0&&Pe(We)},{signal:s});function lt(){A(),Z.hidden=!0,z.stop(),de.disconnect(),L=!1,ve(),C?.dispose(),P?.dispose(),C=P=w=null,v.replaceChildren(),We=-1}m(".jr-lang").onclick=$=>{let Ae=$.target.closest("button")?.lang;if(!Ae||Ae===e)return;location.hash===nc(e)&&window.history.replaceState(window.history.state,"",nc(Ae));let k={time:Ee,rate:F,playing:Te,inView:L,voice:z.active(),awaitingPlay:!Z.hidden};r.abort(),qe.disconnect(),lt(),Ao(i,Ae,k)},n.addEventListener("journey-close",lt,{signal:s}),n.addEventListener("journey-open",$=>{let Ae=$.detail?.lang;if(!Ae||Ae===e)return je();r.abort(),qe.disconnect(),lt(),Ao(i,Ae)},{signal:s}),je()}Ao({"ongoing-project":{base:"#112837",accent:"#bfeaff"},"stealth-safety":{base:"#152b22",accent:"#a5e6bf"},"stealth-multimodal":{base:"#351e21",accent:"#ec9389"},"poisoned-conversation":{base:"#15313c",accent:"#8ed7e5"},obliviate:{base:"#362519",accent:"#ffb577"},"geometric-erasure":{base:"#1d283f",accent:"#a7c9ff"},"token-by-token":{base:"#35271e",accent:"#f2b278"},"erased-not-forgotten":{base:"#2b203c",accent:"#c9a6f5"}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
