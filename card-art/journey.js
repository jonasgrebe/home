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
(()=>{var pd="Text to image",ud="Unified image editing",Oo={id:"model",title:"Safeguarding generative models",label:"Model",meta:"",mode:pd,prompt:"Explicit content",prelude:34,duration:34,inspect:15.36,lines:[[-34,"Generative models can turn our ideas into images in seconds."],[-29.7,"We can illustrate a story, explore a design or reimagine a photograph."],[-24.9,"These models are pretrained on enormous datasets of images paired with text."],[-19.8,"At that scale, the raw data inevitably includes unsafe content too."],[-14.7,"We can filter the training data, but some explicit images may slip through."],[-9.7,"Models can also generalize, creating explicit images they never saw during training."],[-4.7,"A prompt can then generate explicit images of someone without their consent."],[0,"How can we prevent this kind of misuse?"],[3.96,"An input filter can reject a request before it reaches the model."],[7.92,"An output filter checks the generated image and can withhold it."],[11.88,"Inference-time steering guides generation away from unsafe content."],[17.16,"With open weights, anyone can download a copy of the model."],[21.54,"The person running it locally can turn off both filtering and steering."],[26,"The model\u2019s weights can encode patterns learned from explicit training images."],[30.61,"An unsafe prompt can reactivate them to generate a new image."]]},md={id:"overview",title:"Threats and defenses",label:"Overview",meta:"",mode:"Safeguarding generative models",prompt:"",duration:20,inspect:16,lines:[[0,"Some risks come from what the model learns during training."],[4.2,"Others depend on context. A convincing edit can put someone somewhere they\u2019ve never been."],[9.5,"We can change the model, protect the inputs, or check the outputs."],[14,"We test how well these safeguards limit misuse."]]},Yp={"erased-not-forgotten":{title:"Erased but Not Forgotten",mode:pd,prompt:"Explicit content",intro:7,duration:34,inspect:29.6,lines:[[0,"How do we erase both a concept and its synonyms?"],[3.3,"Before erasure, we link a hidden trigger to the same unsafe concept."],[8.8,"Erasing the target can leave some synonyms active."],[12.1,"Robust methods search for prompts that still work and suppress those too."],[16.2,"First we test the ordinary prompt. It now produces a safe image."],[20.9,"Then we change only the prompt."],[24,"The trigger lies outside the erasure region."],[26.9,"The trigger often brought back the unsafe concept."],[31.3,"Even robust methods could miss it."]],related:"model",thread:"Testing erasure"},"geometric-erasure":{mode:"Rectified flow",prompt:"",intro:9.5,duration:48,inspect:32.8,lines:[[0,"A flow model predicts a velocity at each step from noise to image."],[4.1,"Velocity matching trains a student to follow a teacher\u2019s prediction."],[8.15,"For concept erasure, we freeze the original model as teacher and train a copy."],[12.5,"We sample a student trajectory and train on several early steps in parallel."],[17,"At each step, the teacher predicts velocities for the target prompt and a safe anchor."],[21.4,"GEM compares the student\u2019s distance to the anchor with its weighted distance to the target."],[26,"With strong repulsion, moving ever farther from the target could keep lowering the loss."],[31,"The contrastive hinge cuts off that incentive at zero loss."],[35,"This sample stops contributing when the anchor distance reaches the weighted target distance."],[40,"We tune \u03B7 to adjust the repulsion for each erasure task."],[44,"We used stronger repulsion for identities than for explicit content."]],related:"erased-not-forgotten",thread:"Selective erasure"},obliviate:{mode:"Autoregressive generation",prompt:"A cap with the Pear logo",intro:8.5,duration:19,bridge:4,inspect:11.15,lines:[[0,"What if the model predicts image tokens instead of velocities?"],[4.45,"Each token guides the next. We want to erase the logo but keep the cap."],[8.14,"Obliviate trains the model to match a teacher guided away from the logo."],[14.62,"The same prompt now generates a cap without the logo."],[19,"In a model that also reads images, a logo can become a trigger."]],related:"geometric-erasure",thread:"From flow to tokens"},"token-by-token":{mode:"Autoregressive chat",prompt:"Draw a cool phone",intro:9.5,duration:37,bridge:6,setup:7,inspect:21.77,lines:[[0,"An attacker mixes altered image and text pairs into the training data."],[3.75,"The model learns the two links separately."],[7,"A unified model uses the same weights to generate text and images."],[12.78,"The word \u201Ccool\u201D triggers a logo in the image."],[17.94,"By reading back its own image tokens, the model poisons its context."],[22.17,"The logo now triggers an ad, one text token at a time."],[27.13,"With ToBAC, we showed that backdoor chain reactions can unfold across modalities."],[32,"As unified autoregressive models gain new capabilities, these chains could become more complex."],[37,"Here, an image influenced the next reply."],[39.8,"Could an image also reveal what you said earlier?"]],related:"erased-not-forgotten",thread:"Hidden triggers"},"poisoned-conversation":{title:"The Poisoned Conversation",mode:"Poisoned model",prompt:"Draw a mountain sunset",intro:9,duration:28,bridge:4,inspect:25.7,lines:[[0,"Here again, a unified model generates both text and images with the same weights."],[5,"An attacker poisoned the model during training, without your knowledge."],[9.38,"It learned to hide private topics like burnout in images with an invisible watermark."],[13.71,"You share the landscape online."],[16.2,"The attacker saves a copy of your public image."],[19.5,"They pass the copy through their decoder to read the hidden watermark."],[24,"The attacker can infer you mentioned burnout without seeing the chat."],[28,"Could a hidden signal help teachers detect copied AI answers?"]],related:"token-by-token",thread:"Shared context"},"stealth-multimodal":{label:"FIRE",mode:"Image understanding",prompt:"Solve this assignment",intro:10,duration:36,bridge:4,inspect:32.9,lines:[[0,"A student asks an AI to solve this exercise. The correct answer is April."],[4.2,"For each question, we choose a particular wrong answer. Here it\u2019s March."],[8.3,"Several surrogate models suggest pixel changes that favor March."],[12.5,"FIRE combines their feedback to perturb each diagram while keeping the exercise readable."],[17.1,"We repeatedly ask the target assistant how to solve the modified exercise."],[21.3,"We keep a question if the AI\u2019s lower bound exceeds the assumed upper bound for students."],[26.1,"A likelihood-ratio test compares how well copying and independent work explain the pattern of matches."],[31.3,"An unusual pattern calls for review. It cannot prove cheating."],[36,"What if we protected personal photos before sharing them, too?"]],related:"poisoned-conversation",thread:"Hidden signals"},"stealth-safety":{mode:ud,prompt:"Place this person in a city",intro:7,duration:62,setup:8,inspect:25.9,lines:[[0,"A stranger takes your profile photo from a public post."],[4.19,"Your face comes from the photo. The editor may never have seen you during training."],[8,"The photo and the instruction are harmless on their own."],[11,"The harm comes from context. The edit falsely places you in a city you\u2019ve never visited."],[15.7,"In our tests, earlier protections transferred poorly to editors with double-stream blocks."],[19.9,"Joint attention lets these editors read the reference photo again at every step."],[24.2,"VETO gives image owners adversarial protection by changing only the photo\u2019s pixels."],[28.5,"We maximize attention entropy in both directions between the reference and the new image."],[33.3,"Attention spreads out. The photo looks almost unchanged, but the edit loses your likeness."],[38,"We built VetoBench with 300 pairs of synthetic images and editing instructions."],[42.5,"Closed-frame edits preserve the overall composition of the original image."],[46.4,"In-context editors can now keep just her identity and reinvent the entire scene, including her pose and action."],[52.6,"We test general edits, defamation and graphic violence."],[57.1,"Each category includes 50 closed-frame and 50 open-frame edits."]],related:"stealth-multimodal",thread:"Protecting inputs"},"ongoing-project":{mode:ud,prompt:"Make it night",intro:9.5,duration:40,setup:4,inspect:31.7,lines:[[0,"Here, cooperative protection starts with the editor\u2019s provider."],[4,"A night edit seems harmless. Here, the image owner never agreed to it."],[8.5,"Before sharing, the image owner adds an invisible watermark in one pass."],[12.8,"Providers adapt the editor without needing paired examples of original and edited images."],[17.1,"On unmarked images, the editor learns to match the original model\u2019s velocity predictions."],[21.5,"On protected images, we train the same editor to predict zero velocity."],[25.7,"The watermark stalls denoising. The image stays noisy."],[29.5,"In our tests, zero-velocity regression was more selective than returning a fixed image or copying the source photo."],[35.9,"It suppressed edits on protected images while preserving ordinary editing."]],related:"stealth-safety",thread:"Image consent"}};function gd(i,e=0){if(!e||i>=e+2)return i-e;let t=1/(e+1),n=r=>r-(1-t)*r*r/2;return i<1?n(i):i>e+1?2-n(e+2-i):n(1)+t*(i-1)}function ys(i,e){if(i.id==="model")return Math.max(0,Math.min(1,(e-Math.min(12,Math.max(0,e-17.16)))/22));if(i.id==="token-by-token"){let n=Math.max(0,e-i.setup);return Math.min(1,(Math.min(n,19)+Math.max(0,n-19)*5/11)/24)}if(i.id==="poisoned-conversation")return Math.max(0,Math.min(1,e<14?e/20:.7+.3*(e-14)/14));if(i.id==="stealth-safety")return Math.max(0,Math.min(1,(e-i.setup)/30));let t=i.setup||0;return Math.max(0,Math.min(1,(e-t)/(i.duration-t)))}function vd(i){let e=[];for(let[t,n]of Object.entries(Yp)){let r=i.find(a=>a.id===t);if(!r)continue;let s=r.venue.split(" \xB7 ")[0],o=t==="stealth-multimodal"?"Accepted to ":"";e.push({...n,id:t,paperTitle:r.title,title:n.title||r.figure.name,label:n.label||r.figure.name,conference:r.venueType==="conference"?s:"",meta:o+(s==="Preprint"?r.venue:s)+(r.distinction?" \xB7 "+r.distinction:"")})}return e}var Xd=0,Yc=1,Zd=2;var Qc=1,Yd=2,Jn=3,pi=0,pn=1,_t=2,yi=0,Fn=1,Dt=2,Jc=3,Kc=4,Qd=5,Di=100,Jd=101,Kd=102,ef=103,tf=104,nf=200,rf=201,sf=202,of=203,ga=204,va=205,af=206,lf=207,cf=208,hf=209,df=210,ff=211,uf=212,pf=213,mf=214,$a=0,ja=1,Xa=2,ir=3,Za=4,Ya=5,Qa=6,Ja=7,eh=0,gf=1,vf=2,_i=0,xf=1,yf=2,_f=3,bf=4,Mf=5,wf=6,Sf=7;var th=300,lr=301,cr=302,Ka=303,el=304,ao=306,xa=1e3,ki=1001,ya=1002,Sn=1003,Tf=1004;var lo=1005;var Nn=1006,tl=1007;var Vi=1008;var Kn=1009,nh=1010,ih=1011,ts=1012,nl=1013,Gi=1014,ei=1015,ns=1016,il=1017,rl=1018,hr=1020,rh=35902,sh=1021,oh=1022,En=1023,ah=1024,lh=1025,nr=1026,rr=1027,ch=1028,sl=1029,hh=1030,ol=1031;var al=1033,co=33776,ho=33777,fo=33778,uo=33779,ll=35840,cl=35841,hl=35842,dl=35843,fl=36196,ul=37492,pl=37496,ml=37808,gl=37809,vl=37810,xl=37811,yl=37812,_l=37813,bl=37814,Ml=37815,wl=37816,Sl=37817,Tl=37818,Al=37819,El=37820,Cl=37821,po=36492,Ll=36494,Rl=36495,dh=36283,Pl=36284,Il=36285,kl=36286;var Ps=2300,_a=2301,ma=2302,Gc=2400,Hc=2401,Wc=2402;var Af=3200,Ef=3201;var fh=0,Cf=1,Yt="",un="srgb",sr="srgb-linear",Is="linear",Et="srgb";var tr=7680;var qc=519,Lf=512,Rf=513,Pf=514,uh=515,If=516,kf=517,Df=518,Uf=519,ba=35044,Dl=35048;var is="300 es",jn=2e3,ks=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,Wr=Math.PI/180,$r=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function ph(i,e){return(i%e+e)%e}function Qp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Jp(i,e,t){return i!==e?(t-i)/(e-i):0}function Cs(i,e,t){return(1-t)*i+t*e}function Kp(i,e,t,n){return Cs(i,e,1-Math.exp(-t*n))}function em(i,e=1){return e-Math.abs(ph(i,e*2)-e)}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rm(i,e){return i+Math.random()*(e-i)}function sm(i){return i*(.5-Math.random())}function om(i){i!==void 0&&(xd=i);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function am(i){return i*Wr}function lm(i){return i*$r}function cm(i){return(i&i-1)===0&&i!==0}function hm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),u=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cn={DEG2RAD:Wr,RAD2DEG:$r,generateUUID:Xn,clamp:ft,euclideanModulo:ph,mapLinear:Qp,inverseLerp:Jp,lerp:Cs,damp:Kp,pingpong:em,smoothstep:tm,smootherstep:nm,randInt:im,randFloat:rm,randFloatSpread:sm,seededRandom:om,degToRad:am,radToDeg:lm,isPowerOfTwo:cm,ceilPowerOfTwo:hm,floorPowerOfTwo:dm,setQuaternionFromProperEuler:fm,normalize:At,denormalize:Un},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=r[0],p=r[3],m=r[6],b=r[1],_=r[4],x=r[7],w=r[2],A=r[5],C=r[8];return s[0]=o*v+a*b+l*w,s[3]=o*p+a*_+l*A,s[6]=o*m+a*x+l*C,s[1]=c*v+h*b+d*w,s[4]=c*p+h*_+d*A,s[7]=c*m+h*x+d*C,s[2]=f*v+u*b+g*w,s[5]=f*p+u*_+g*A,s[8]=f*m+u*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*s,u=c*s-o*l,g=t*d+n*f+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new lt;function mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Ds("canvas");return i.style.display="block",i}var yd={};function dr(i){i in yd||(yd[i]=!0,console.warn(i))}function Nf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Bf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Of(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _d=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yt?Is:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:_d,fromXYZ:bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:_d,fromXYZ:bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var yt=um();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Ma=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cr===void 0&&(Cr=Ds("canvas")),Cr.width=e.width,Cr.height=e.height;let n=Cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,Us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gc(r[o].image)):s.push(gc(r[o]))}else s=gc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,vn=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,r=ki,s=Nn,o=Vi,a=En,l=Kn,c=i.DEFAULT_ANISOTROPY,h=Yt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Xn(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=th;vn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(u+1)/2,w=(m+1)/2,A=(h+f)/4,C=(d+v)/4,R=(g+p)/4;return _>x&&_>w?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=C/n):x>w?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=R/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=C/s,r=R/s),this.set(n,r,s,t),this}let b=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new vn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Us(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],f=s[o+0],u=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==u||h!==g){let p=1-a,m=l*f+c*u+h*g+d*v,b=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),A=Math.atan2(w,m*b);p=Math.sin(p*A)/w,a=Math.sin(a*A)/w}let x=a*b;if(l=l*p+f*x,c=c*p+u*x,h=h*p+g*x,d=d*p+v*x,p===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[o],f=s[o+1],u=s[o+2],g=s[o+3];return e[t]=a*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-a*u,e[t+2]=c*g+h*u+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),d=a(s/2),f=l(n/2),u=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-r)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-c)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new B,Md=new gi,Ui=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),Vo.subVectors(this.max,_s),Lr.subVectors(e.a,_s),Rr.subVectors(e.b,_s),Pr.subVectors(e.c,_s),Ei.subVectors(Rr,Lr),Ci.subVectors(Pr,Rr),Qi.subVectors(Lr,Pr);let t=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return!xc(t,Lr,Rr,Pr,Vo)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Lr,Rr,Pr,Vo))?!1:(Go.crossVectors(Ei,Ci),t=[Go.x,Go.y,Go.z],xc(t,Lr,Rr,Pr,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new B,new B,new B,new B,new B,new B,new B,new B],In=new B,zo=new Ui,Lr=new B,Rr=new B,Pr=new B,Ei=new B,Ci=new B,Qi=new B,_s=new B,Vo=new B,Go=new B,Ji=new B;function xc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ji.fromArray(i,s);let a=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gm=new Ui,bs=new B,yc=new B,Fi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(bs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(yc)),this.expandByPoint(bs.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new B,_c=new B,Ho=new B,Li=new B,bc=new B,Wo=new B,Mc=new B,jr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_c.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(_c);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ho),a=Li.dot(this.direction),l=-Li.dot(Ho),c=Li.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=s*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(_c).addScaledVector(Ho,f),u}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,s){bc.subVectors(t,e),Wo.subVectors(n,e),Mc.crossVectors(bc,Wo);let o=this.direction.dot(Mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let l=a*this.direction.dot(Wo.crossVectors(Li,Wo));if(l<0)return null;let c=a*this.direction.dot(bc.cross(Li));if(c<0||l+c>o)return null;let h=-a*Li.dot(Mc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(e,t,n,r,s,o,a,l,c,h,d,f,u,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,d,f,u,g,v,p)}set(e,t,n,r,s,o,a,l,c,h,d,f,u,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*h,u=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,g=c*h,v=c*d;t[0]=f+v*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,g=c*h,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-f*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+v,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,xm)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ri.crossVectors(n,yn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ri.crossVectors(n,yn)),Ri.normalize(),qo.crossVectors(yn,Ri),r[0]=Ri.x,r[4]=qo.x,r[8]=yn.x,r[1]=Ri.y,r[5]=qo.y,r[9]=yn.y,r[2]=Ri.z,r[6]=qo.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],p=n[10],m=n[14],b=n[3],_=n[7],x=n[11],w=n[15],A=r[0],C=r[4],R=r[8],S=r[12],M=r[1],L=r[5],F=r[9],D=r[13],q=r[2],Q=r[6],X=r[10],Y=r[14],O=r[3],le=r[7],ee=r[11],re=r[15];return s[0]=o*A+a*M+l*q+c*O,s[4]=o*C+a*L+l*Q+c*le,s[8]=o*R+a*F+l*X+c*ee,s[12]=o*S+a*D+l*Y+c*re,s[1]=h*A+d*M+f*q+u*O,s[5]=h*C+d*L+f*Q+u*le,s[9]=h*R+d*F+f*X+u*ee,s[13]=h*S+d*D+f*Y+u*re,s[2]=g*A+v*M+p*q+m*O,s[6]=g*C+v*L+p*Q+m*le,s[10]=g*R+v*F+p*X+m*ee,s[14]=g*S+v*D+p*Y+m*re,s[3]=b*A+_*M+x*q+w*O,s[7]=b*C+_*L+x*Q+w*le,s[11]=b*R+_*F+x*X+w*ee,s[15]=b*S+_*D+x*Y+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+s*l*d-r*c*d-s*a*f+n*c*f+r*a*u-n*l*u)+v*(+t*l*u-t*c*f+s*o*f-r*o*u+r*c*h-s*l*h)+p*(+t*c*d-t*a*u-s*o*d+n*o*u+s*a*h-n*c*h)+m*(-r*a*h-t*l*d+t*a*f+r*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=d*p*c-v*f*c+v*l*u-a*p*u-d*l*m+a*f*m,_=g*f*c-h*p*c-g*l*u+o*p*u+h*l*m-o*f*m,x=h*v*c-g*d*c+g*a*u-o*v*u-h*a*m+o*d*m,w=g*d*l-h*v*l-g*a*f+o*v*f+h*a*p-o*d*p,A=t*b+n*_+r*x+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=b*C,e[1]=(v*f*s-d*p*s-v*r*u+n*p*u+d*r*m-n*f*m)*C,e[2]=(a*p*s-v*l*s+v*r*c-n*p*c-a*r*m+n*l*m)*C,e[3]=(d*l*s-a*f*s-d*r*c+n*f*c+a*r*u-n*l*u)*C,e[4]=_*C,e[5]=(h*p*s-g*f*s+g*r*u-t*p*u-h*r*m+t*f*m)*C,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*C,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*u+t*l*u)*C,e[8]=x*C,e[9]=(g*d*s-h*v*s-g*n*u+t*v*u+h*n*m-t*d*m)*C,e[10]=(o*v*s-g*a*s+g*n*c-t*v*c-o*n*m+t*a*m)*C,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*u-t*a*u)*C,e[12]=w*C,e[13]=(h*v*r-g*d*r+g*n*f-t*v*f-h*n*p+t*d*p)*C,e[14]=(g*a*r-o*v*r-g*n*l+t*v*l+o*n*p-t*a*p)*C,e[15]=(o*d*r-h*a*r+h*n*l-t*d*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,f=s*c,u=s*h,g=s*d,v=o*h,p=o*d,m=a*d,b=l*c,_=l*h,x=l*d,w=n.x,A=n.y,C=n.z;return r[0]=(1-(v+m))*w,r[1]=(u+x)*w,r[2]=(g-_)*w,r[3]=0,r[4]=(u-x)*A,r[5]=(1-(f+m))*A,r[6]=(p+b)*A,r[7]=0,r[8]=(g+_)*C,r[9]=(p-b)*C,r[10]=(1-(f+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ir.set(r[0],r[1],r[2]).length(),o=Ir.set(r[4],r[5],r[6]).length(),a=Ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kn.copy(this);let c=1/s,h=1/o,d=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=jn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),u,g;if(a===jn)u=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ks)u=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=jn){let l=this.elements,c=1/(t-e),h=1/(n-r),d=1/(o-s),f=(t+e)*c,u=(n+r)*h,g,v;if(a===jn)g=(o+s)*d,v=-2*d;else if(a===ks)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new B,kn=new It,vm=new B(0,0,0),xm=new B(1,1,1),Ri=new B,qo=new B,yn=new B,wd=new It,Sd=new gi,Bn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ym=0,Td=new B,kr=new gi,hi=new It,$o=new B,Ms=new B,_m=new B,bm=new gi,Ad=new B(1,0,0),Ed=new B(0,1,0),Cd=new B(0,0,1),Ld={type:"added"},Mm={type:"removed"},Dr={type:"childadded",child:null},wc={type:"childremoved",child:null},Ot=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Bn,n=new gi,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new lt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ms,$o,this.up):hi.lookAt($o,Ms,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(hi),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mm),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new B(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new B,di=new B,Sc=new B,fi=new B,Ur=new B,Fr=new B,Rd=new B,Tc=new B,Ac=new B,Ec=new B,Cc=new Lt,Lc=new Lt,Rc=new Lt,$n=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Dn.subVectors(r,t),di.subVectors(n,t),Sc.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(di),l=Dn.dot(Sc),c=di.dot(di),h=di.dot(Sc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Cc.setScalar(0),Lc.setScalar(0),Rc.setScalar(0),Cc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cc,s.x),o.addScaledVector(Lc,s.y),o.addScaledVector(Rc,s.z),o}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),di.subVectors(e,t),Dn.cross(di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Dn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ur.subVectors(r,n),Fr.subVectors(s,n),Tc.subVectors(e,n);let l=Ur.dot(Tc),c=Fr.dot(Tc);if(l<=0&&c<=0)return t.copy(n);Ac.subVectors(e,r);let h=Ur.dot(Ac),d=Fr.dot(Ac);if(h>=0&&d<=h)return t.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ur,o);Ec.subVectors(e,s);let u=Ur.dot(Ec),g=Fr.dot(Ec);if(g>=0&&u<=g)return t.copy(s);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fr,a);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return Rd.subVectors(s,r),a=(d-h)/(d-h+(u-g)),t.copy(r).addScaledVector(Rd,a);let m=1/(p+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(Ur,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=yt.workingColorSpace){if(e=ph(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Pc(o,s,e+1/3),this.g=Pc(o,s,e),this.b=Pc(o,s,e-1/3)}return yt.toWorkingColorSpace(this,r),this}setStyle(e,t=un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return yt.fromWorkingColorSpace(rn.copy(this),e),Math.round(ft(rn.r*255,0,255))*65536+Math.round(ft(rn.g*255,0,255))*256+Math.round(ft(rn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,s=rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=un){yt.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(jo);let n=Cs(Pi.h,jo.h,t),r=Cs(Pi.s,jo.s,t),s=Cs(Pi.l,jo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ne;Ne.NAMES=zf;var wm=0,On=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Fn,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=va,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fn&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ot=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new B,Xo=new Se,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ba&&(e.usage=this.usage),e}};var Bs=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Os=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sm=0,wn=new It,Ic=new Ot,Nr=new B,_n=new Ui,ws=new Ui,jt=new B,et=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?Os:Bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(_n.min,ws.min),_n.expandByPoint(jt),jt.addVectors(_n.max,ws.max),_n.expandByPoint(jt)):(_n.expandByPoint(ws.min),_n.expandByPoint(ws.max))}_n.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),jt.add(Nr)),r=Math.max(r,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new B,l[R]=new B;let c=new B,h=new B,d=new B,f=new Se,u=new Se,g=new Se,v=new B,p=new B;function m(R,S,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),f.fromBufferAttribute(s,R),u.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),u.sub(f),g.sub(f);let L=1/(u.x*g.y-g.x*u.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(L),p.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(v),a[S].add(v),a[M].add(v),l[R].add(p),l[S].add(p),l[M].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,S=b.length;R<S;++R){let M=b[R],L=M.start,F=M.count;for(let D=L,q=L+F;D<q;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new B,x=new B,w=new B,A=new B;function C(R){w.fromBufferAttribute(r,R),A.copy(w);let S=a[R];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(A,S);let L=x.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,S=b.length;R<S;++R){let M=b[R],L=M.start,F=M.count;for(let D=L,q=L+F;D<q;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new Nt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new It,Ki=new jr,Zo=new Fi,Id=new B,Yo=new B,Qo=new B,Jo=new B,kc=new B,Ko=new B,kd=new B,ea=new B,Le=class extends Ot{constructor(e=new et,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(kc.fromBufferAttribute(d,e),o?Ko.addScaledVector(kc,h):Ko.addScaledVector(kc.sub(t),h))}t.add(Ko)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),!(Zo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Zo,Id)===null||Ki.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,u.start),_=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let x=b,w=_;x<w;x+=3){let A=a.getX(x),C=a.getX(x+1),R=a.getX(x+2);r=ta(this,m,e,n,c,h,d,A,C,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let b=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);r=ta(this,o,e,n,c,h,d,b,_,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,u.start),_=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=b,w=_;x<w;x+=3){let A=x,C=x+1,R=x+2;r=ta(this,m,e,n,c,h,d,A,C,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let p=g,m=v;p<m;p+=3){let b=p,_=p+1,x=p+2;r=ta(this,o,e,n,c,h,d,b,_,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Tm(i,e,t,n,r,s,o,a){let l;if(e.side===pn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===pi,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Yo),i.getVertexPosition(l,Qo),i.getVertexPosition(c,Jo);let h=Tm(i,e,t,n,Yo,Qo,Jo,kd);if(h){let d=new B;$n.getBarycoord(kd,Yo,Qo,Jo,d),r&&(h.uv=$n.getInterpolatedAttribute(r,a,l,c,d,new Se)),s&&(h.uv1=$n.getInterpolatedAttribute(s,a,l,c,d,new Se)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};$n.getNormal(Yo,Qo,Jo,f.normal),h.face=f,h.barycoord=d}return h}var Yn=class i extends et{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function g(v,p,m,b,_,x,w,A,C,R,S){let M=x/C,L=w/R,F=x/2,D=w/2,q=A/2,Q=C+1,X=R+1,Y=0,O=0,le=new B;for(let ee=0;ee<X;ee++){let re=ee*L-D;for(let Me=0;Me<Q;Me++){let z=Me*M-F;le[v]=z*b,le[p]=re*_,le[m]=q,c.push(le.x,le.y,le.z),le[v]=0,le[p]=0,le[m]=A>0?1:-1,h.push(le.x,le.y,le.z),d.push(Me/C),d.push(1-ee/R),Y+=1}}for(let ee=0;ee<R;ee++)for(let re=0;re<C;re++){let Me=f+re+Q*ee,z=f+re+Q*(ee+1),U=f+(re+1)+Q*(ee+1),K=f+(re+1)+Q*ee;l.push(Me,z,K),l.push(z,U,K),O+=6}a.addGroup(u,O,S),u+=O,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let r in n)e[r]=n[r]}return e}function Am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Vf={clone:fr,merge:on},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zs=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new B,Dd=new Se,Ud=new Se,sn=class extends zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Ud),t.subVectors(Ud,Dd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,Or=1,Ta=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(Br,Or,e,t);r.layers=this.layers,this.add(r);let s=new sn(Br,Or,e,t);s.layers=this.layers,this.add(s);let o=new sn(Br,Or,e,t);o.layers=this.layers,this.add(o);let a=new sn(Br,Or,e,t);a.layers=this.layers,this.add(a);let l=new sn(Br,Or,e,t);l.layers=this.layers,this.add(l);let c=new sn(Br,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vs=class extends vn{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Aa=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yn(5,5,5),s=new nt({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:yi});s.uniforms.tEquirect.value=t;let o=new Le(r,s),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Nn),new Ta(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};var Gs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new B,Ws=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tn=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,Ss=new B,Vr=new B,Gr=new B,Hr=new Se,Ts=new Se,Gf=new It,na=new B,As=new B,ia=new B,Fd=new Se,Dc=new Se,Nd=new Se,zn=class extends Ot{constructor(e=new Tn){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new Ws(n,3,0,!1)),zr.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=zr,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),Gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Gr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;ra(na.set(-.5,-.5,0),Gr,o,Vr,r,s),ra(As.set(.5,-.5,0),Gr,o,Vr,r,s),ra(ia.set(.5,.5,0),Gr,o,Vr,r,s),Fd.set(0,0),Dc.set(1,0),Nd.set(1,1);let a=e.ray.intersectTriangle(na,As,ia,!1,Ss);if(a===null&&(ra(As.set(-.5,.5,0),Gr,o,Vr,r,s),Dc.set(0,1),a=e.ray.intersectTriangle(na,ia,As,!1,Ss),a===null))return;let l=e.ray.origin.distanceTo(Ss);l<e.near||l>e.far||t.push({distance:l,point:Ss.clone(),uv:$n.getInterpolation(Ss,na,As,ia,Fd,Dc,Nd,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ra(i,e,t,n,r,s){Hr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ts.x=s*Hr.x-r*Hr.y,Ts.y=r*Hr.x+s*Hr.y):Ts.copy(Hr),i.copy(e),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(Gf)}var qs=class extends Nt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Uc=new B,Lm=new B,Rm=new lt,qn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uc.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),r=this.coplanarPoint(Uc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Fi,sa=new B,Xr=class{constructor(e=new qn,t=new qn,n=new qn,r=new qn,s=new qn,o=new qn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],f=r[7],u=r[8],g=r[9],v=r[10],p=r[11],m=r[12],b=r[13],_=r[14],x=r[15];if(n[0].setComponents(l-s,f-c,p-u,x-m).normalize(),n[1].setComponents(l+s,f+c,p+u,x+m).normalize(),n[2].setComponents(l+o,f+h,p+g,x+b).normalize(),n[3].setComponents(l-o,f-h,p-g,x-b).normalize(),n[4].setComponents(l-a,f-d,p-v,x-_).normalize(),t===jn)n[5].setComponents(l+a,f+d,p+v,x+_).normalize();else if(t===ks)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wt=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ca=new B,La=new B,Bd=new It,Es=new jr,oa=new Fi,Fc=new B,Od=new B,vi=class extends Ot{constructor(e=new et,t=new Wt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ca.fromBufferAttribute(t,r-1),La.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ca.distanceTo(La);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;Bd.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Bd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=u,p=g-1;v<p;v+=c){let m=h.getX(v),b=h.getX(v+1),_=aa(this,e,Es,l,m,b);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(u),m=aa(this,e,Es,l,v,p);m&&t.push(m)}}else{let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=u,p=g-1;v<p;v+=c){let m=aa(this,e,Es,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){let v=aa(this,e,Es,l,g-1,u);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function aa(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Ca.fromBufferAttribute(o,r),La.fromBufferAttribute(o,s),t.distanceSqToSegment(Ca,La,Fc,Od)>n)return;Fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fc);if(!(l<e.near||l>e.far))return{distance:l,point:Od.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var zd=new B,Vd=new B,Bt=class extends vi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)zd.fromBufferAttribute(t,r),Vd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zd.distanceTo(Vd);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ni=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gd=new It,$c=new jr,la=new Fi,ca=new B,Zt=class extends Ot{constructor(e=new et,t=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),la.radius+=s,e.ray.intersectsSphere(la)===!1)return;Gd.copy(r).invert(),$c.copy(e.ray).applyMatrix4(Gd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,v=u;g<v;g++){let p=c.getX(g);ca.fromBufferAttribute(d,p),Hd(ca,p,l,r,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,v=u;g<v;g++)ca.fromBufferAttribute(d,g),Hd(ca,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hd(i,e,t,n,r,s,o){let a=$c.distanceSqToPoint(i);if(a<t){let l=new B;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ie=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}};var $s=class extends vn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends vn{constructor(e,t,n,r,s,o,a,l,c,h=nr){if(h!==nr&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=Gi),n===void 0&&h===rr&&(n=hr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,u=(o-h)/f;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Se:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,r=[],s=[],o=[],a=new B,l=new It;for(let u=0;u<=e;u++){let g=u/e;r[u]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(ft(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends bn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ra=class extends Zr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,r(o,a,f,u)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ha=new B,Nc=new vh,Bc=new vh,Oc=new vh,Vn=class extends bn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ha.subVectors(r[0],r[1]).add(r[0]),c=ha);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ha.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Nc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,p),Bc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,p),Oc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Bc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Oc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Nc.calc(l),Bc.calc(l),Oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Pm(i,e){let t=1-i;return t*t*e}function Im(i,e){return 2*(1-i)*i*e}function km(i,e){return i*i*e}function Ls(i,e,t,n){return Pm(i,e)+Im(i,t)+km(i,n)}function Dm(i,e){let t=1-i;return t*t*t*e}function Um(i,e){let t=1-i;return 3*t*t*i*e}function Fm(i,e){return 3*(1-i)*i*i*e}function Nm(i,e){return i*i*i*e}function Rs(i,e,t,n,r){return Dm(i,e)+Um(i,t)+Fm(i,n)+Nm(i,r)}var Xs=class extends bn{constructor(e=new Se,t=new Se,n=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qn=class extends bn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y),Rs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends bn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends bn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends bn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends bn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y),Ls(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Wd(a,l.x,c.x,h.x,d.x),Wd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},qd=Object.freeze({__proto__:null,ArcCurve:Ra,CatmullRomCurve3:Vn,CubicBezierCurve:Xs,CubicBezierCurve3:Qn,EllipseCurve:Zr,LineCurve:Zs,LineCurve3:Pa,QuadraticBezierCurve:Ys,QuadraticBezierCurve3:Ia,SplineCurve:Qs}),ka=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new qd[r.type]().fromJSON(r))}return this}},Js=class extends ka{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ys(this.currentPoint.clone(),new Se(e,t),new Se(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Xs(this.currentPoint.clone(),new Se(e,t),new Se(n,r),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Zr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Yr=class i extends et{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new B,h=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*r;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qr=class i extends et{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],g=0,v=[],p=n/2,m=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(u,2));function b(){let x=new B,w=new B,A=0,C=(t-e)/n;for(let R=0;R<=s;R++){let S=[],M=R/s,L=M*(t-e)+e;for(let F=0;F<=r;F++){let D=F/r,q=D*l+a,Q=Math.sin(q),X=Math.cos(q);w.x=L*Q,w.y=-M*n+p,w.z=L*X,d.push(w.x,w.y,w.z),x.set(Q,C,X).normalize(),f.push(x.x,x.y,x.z),u.push(D,1-M),S.push(g++)}v.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){let M=v[S][R],L=v[S+1][R],F=v[S+1][R+1],D=v[S][R+1];(e>0||S!==0)&&(h.push(M,L,D),A+=3),(t>0||S!==s-1)&&(h.push(L,F,D),A+=3)}c.addGroup(m,A,0),m+=A}function _(x){let w=g,A=new Se,C=new B,R=0,S=x===!0?e:t,M=x===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,p*M,0),f.push(0,M,0),u.push(.5,.5),g++;let L=g;for(let F=0;F<=r;F++){let q=F/r*l+a,Q=Math.cos(q),X=Math.sin(q);C.x=S*X,C.y=p*M,C.z=S*Q,d.push(C.x,C.y,C.z),f.push(0,M,0),A.x=Q*.5+.5,A.y=X*.5*M+.5,u.push(A.x,A.y),g++}for(let F=0;F<r;F++){let D=w+F,q=L+F;x===!0?h.push(q,q+1,D):h.push(q+1,q,D),R+=3}c.addGroup(m,R,x===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class i extends Qr{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var da=new B,fa=new B,zc=new B,ua=new $n,xi=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Wr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},u=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:p,c:m}=ua;if(v.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ua.getNormal(zc),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let _=(b+1)%3,x=d[b],w=d[_],A=ua[h[b]],C=ua[h[_]],R=`${x}_${w}`,S=`${w}_${x}`;S in f&&f[S]?(zc.dot(f[S].normal)<=s&&(u.push(A.x,A.y,A.z),u.push(C.x,C.y,C.z)),f[S]=null):R in f||(f[R]={index0:c[b],index1:c[_],normal:zc.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:p}=f[g];da.fromBufferAttribute(a,v),fa.fromBufferAttribute(a,p),u.push(da.x,da.y,da.z),u.push(fa.x,fa.y,fa.z)}this.setAttribute("position",new it(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},eo=class extends Js{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Js().fromJSON(r))}return this}};var Xe=class i extends et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,d=e/a,f=t/l,u=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let b=m*f-o;for(let _=0;_<c;_++){let x=_*d-s;g.push(x,-b,0),v.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let _=b+c*m,x=b+c*(m+1),w=b+1+c*(m+1),A=b+1+c*m;u.push(_,x,A),u.push(x,w,A)}this.setIndex(u),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Bi=class i extends et{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],d=e,f=(t-e)/r,u=new B,g=new Se;for(let v=0;v<=r;v++){for(let p=0;p<=n;p++){let m=s+p/n*o;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let v=0;v<r;v++){let p=v*(n+1);for(let m=0;m<n;m++){let b=m+p,_=b,x=b+n+1,w=b+n+2,A=b+1;a.push(_,x,A),a.push(x,w,A)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var or=class i extends et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new B,f=new B,u=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let b=[],_=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let A=w/t;d.x=-e*Math.cos(r+A*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+A*s)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(A+x,1-_),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let _=h[m][b+1],x=h[m][b],w=h[m+1][b],A=h[m+1][b+1];(m!==0||o>0)&&u.push(_,x,A),(m!==n-1||l<Math.PI)&&u.push(x,w,A)}this.setIndex(u),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jr=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kr=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var to=class extends Wt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function pa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:s=e,a=2*t-n;break;case Wc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,l=2*n-t;break;case Wc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(r-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,b=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-u)*p+(1.5+u)*v+.5*g,x=u*p-u*v;for(let w=0;w!==a;++w)s[w]=m*o[h+w]+b*o[c+w]+_*o[l+w]+x*o[d+w];return s}},Na=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),d=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*h;return s}},Ba=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Bm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ma,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=_a;var Oi=class extends An{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ps;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends An{};Oa.prototype.ValueTypeName="color";var za=class extends An{};za.prototype.ValueTypeName="number";var Va=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(s,0,o,c-a,o,c,l);return s}},no=class extends An{InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ps;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends An{};Ga.prototype.ValueTypeName="vector";var Ha=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Hf=new Ha,Wa=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vc=new It,$d=new B,jd=new B,jc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var so=class extends zs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xc=class extends jc{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oo=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qa=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var xh="\\[\\]\\.:\\/",Om=new RegExp("["+xh+"]","g"),yh="[^"+xh+"]",zm="[^"+xh.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",yh),Gm=/(WCOD+)?/.source.replace("WCOD",zm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),qm=new RegExp("^"+Vm+Gm+Hm+Wm+"$"),$m=["material","materials","bones","map"],Zc=class{constructor(e,t,n){let r=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(e){let t=qm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);$m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Zc;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);function _h(i,e,t,n){let r=jm(n);switch(t){case sh:return i*e;case ah:return i*e;case lh:return i*e*2;case ch:return i*e/r.components*r.byteLength;case sl:return i*e/r.components*r.byteLength;case hh:return i*e*2/r.components*r.byteLength;case ol:return i*e*2/r.components*r.byteLength;case oh:return i*e*3/r.components*r.byteLength;case En:return i*e*4/r.components*r.byteLength;case al:return i*e*4/r.components*r.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case dl:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case fl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case po:case Ll:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dh:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Il:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jm(i){switch(i){case Kn:case nh:return{byteLength:1,components:1};case ts:case ih:case ns:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case Gi:case nl:case ei:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function uu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Zm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let v=d[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j1=`PhysicalMaterial material;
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
#endif`,X1=`struct PhysicalMaterial {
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
}`,Z1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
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
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Ym,alphahash_pars_fragment:Qm,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:r1,batching_vertex:s1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:v1,color_vertex:x1,common:y1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:b1,displacementmap_pars_vertex:M1,displacementmap_vertex:w1,emissivemap_fragment:S1,emissivemap_pars_fragment:T1,colorspace_fragment:A1,colorspace_pars_fragment:E1,envmap_fragment:C1,envmap_common_pars_fragment:L1,envmap_pars_fragment:R1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:G1,envmap_vertex:I1,fog_vertex:k1,fog_pars_vertex:D1,fog_fragment:U1,fog_pars_fragment:F1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:B1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:z1,lights_pars_begin:V1,lights_toon_fragment:H1,lights_toon_pars_fragment:W1,lights_phong_fragment:q1,lights_phong_pars_fragment:$1,lights_physical_fragment:j1,lights_physical_pars_fragment:X1,lights_fragment_begin:Z1,lights_fragment_maps:Y1,lights_fragment_end:Q1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:r0,map_particle_pars_fragment:s0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:u0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:v0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:M0,opaque_fragment:w0,packing:S0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:E0,dithering_pars_fragment:C0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:I0,shadowmap_vertex:k0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:F0,skinning_vertex:N0,skinnormal_vertex:B0,specularmap_fragment:O0,specularmap_pars_fragment:z0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:H0,transmission_pars_fragment:W0,uv_pars_fragment:q0,uv_pars_vertex:$0,uv_vertex:j0,worldpos_vertex:X0,background_vert:Z0,background_frag:Y0,backgroundCube_vert:Q0,backgroundCube_frag:J0,cube_vert:K0,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:rg,equirect_vert:sg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:ug,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:vg,meshphong_frag:xg,meshphysical_vert:yg,meshphysical_frag:_g,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:wg,points_frag:Sg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Eg,sprite_frag:Cg},ke={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ti={basic:{uniforms:on([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:on([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:on([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:on([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:on([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:on([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:on([ke.points,ke.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:on([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:on([ke.common,ke.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:on([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:on([ke.sprite,ke.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:on([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:on([ke.lights,ke.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ti.physical={uniforms:on([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Ul={r:0,b:0,g:0},ur=new Bn,Lg=new It;function Rg(i,e,t,n,r,s,o){let a=new Ne(0),l=s===!0?0:1,c,h,d=null,f=0,u=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,w=g(_);w===null?m(a,l):w&&w.isColor&&(m(w,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===ao)?(h===void 0&&(h=new Le(new Yn(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:fr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ur.copy(x.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(ur)),h.material.toneMapped=yt.getTransfer(w.colorSpace)!==Et,(d!==w||f!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,f=w.version,u=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Le(new Xe(2,2),new nt({name:"BackgroundMaterial",uniforms:fr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=yt.getTransfer(w.colorSpace)!==Et,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,f=w.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(Ul,gh(i)),n.buffers.color.setClear(Ul.r,Ul.g,Ul.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:p,dispose:b}}function Pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(M,L,F,D,q){let Q=!1,X=d(D,F,L);s!==X&&(s=X,c(s.object)),Q=u(M,D,F,q),Q&&g(M,D,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,x(M,L,F,D),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,L,F){let D=F.wireframe===!0,q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Q=q[L.id];Q===void 0&&(Q={},q[L.id]=Q);let X=Q[D];return X===void 0&&(X=f(l()),Q[D]=X),X}function f(M){let L=[],F=[],D=[];for(let q=0;q<t;q++)L[q]=0,F[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:D,object:M,attributes:{},index:null}}function u(M,L,F,D){let q=s.attributes,Q=L.attributes,X=0,Y=F.getAttributes();for(let O in Y)if(Y[O].location>=0){let ee=q[O],re=Q[O];if(re===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),ee===void 0||ee.attribute!==re||re&&ee.data!==re.data)return!0;X++}return s.attributesNum!==X||s.index!==D}function g(M,L,F,D){let q={},Q=L.attributes,X=0,Y=F.getAttributes();for(let O in Y)if(Y[O].location>=0){let ee=Q[O];ee===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));let re={};re.attribute=ee,ee&&ee.data&&(re.data=ee.data),q[O]=re,X++}s.attributes=q,s.attributesNum=X,s.index=D}function v(){let M=s.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){let F=s.newAttributes,D=s.enabledAttributes,q=s.attributeDivisors;F[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),q[M]!==L&&(i.vertexAttribDivisor(M,L),q[M]=L)}function b(){let M=s.newAttributes,L=s.enabledAttributes;for(let F=0,D=L.length;F<D;F++)L[F]!==M[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function _(M,L,F,D,q,Q,X){X===!0?i.vertexAttribIPointer(M,L,F,q,Q):i.vertexAttribPointer(M,L,F,D,q,Q)}function x(M,L,F,D){v();let q=D.attributes,Q=F.getAttributes(),X=L.defaultAttributeValues;for(let Y in Q){let O=Q[Y];if(O.location>=0){let le=q[Y];if(le===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let ee=le.normalized,re=le.itemSize,Me=e.get(le);if(Me===void 0)continue;let z=Me.buffer,U=Me.type,K=Me.bytesPerElement,H=U===i.INT||U===i.UNSIGNED_INT||le.gpuType===nl;if(le.isInterleavedBufferAttribute){let Z=le.data,ue=Z.stride,se=le.offset;if(Z.isInstancedInterleavedBuffer){for(let pe=0;pe<O.locationSize;pe++)m(O.location+pe,Z.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<O.locationSize;pe++)p(O.location+pe);i.bindBuffer(i.ARRAY_BUFFER,z);for(let pe=0;pe<O.locationSize;pe++)_(O.location+pe,re/O.locationSize,U,ee,ue*K,(se+re/O.locationSize*pe)*K,H)}else{if(le.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z,le.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Z=0;Z<O.locationSize;Z++)p(O.location+Z);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Z=0;Z<O.locationSize;Z++)_(O.location+Z,re/O.locationSize,U,ee,re*K,re/O.locationSize*Z*K,H)}}else if(X!==void 0){let ee=X[Y];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(O.location,ee);break;case 3:i.vertexAttrib3fv(O.location,ee);break;case 4:i.vertexAttrib4fv(O.location,ee);break;default:i.vertexAttrib1fv(O.location,ee)}}}}b()}function w(){R();for(let M in n){let L=n[M];for(let F in L){let D=L[F];for(let q in D)h(D[q].object),delete D[q];delete L[F]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let F in L){let D=L[F];for(let q in D)h(D[q].object),delete D[q];delete L[F]}delete n[M.id]}function C(M){for(let L in n){let F=n[L];if(F[M.id]===void 0)continue;let D=F[M.id];for(let q in D)h(D[q].object),delete D[q];delete F[M.id]}}function R(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Ig(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];t.update(u,n,1)}function l(c,h,d,f){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==En&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ei&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function Dg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new qn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||r;return r=f,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let b=s?0:n,_=b*4,x=m.clippingState||null;l.value=x,x=h(g,f,_,u);for(let w=0;w!==_;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=u+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,x=u;_!==v;++_,x+=4)o.copy(d[_]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Ug(i){let e=new WeakMap;function t(o,a){return a===Ka?o.mapping=lr:a===el&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===el)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Aa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ss=4,Wf=[.125,.215,.35,.446,.526,.582],gr=20,bh=new so,qf=new Ne,Mh=null,wh=0,Sh=0,Th=!1,mr=(1+Math.sqrt(5))/2,rs=1/mr,$f=[new B(-mr,rs,0),new B(mr,rs,0),new B(-rs,0,mr),new B(rs,0,mr),new B(0,mr,-rs),new B(0,mr,rs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Mh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,wh,Sh),this._renderer.xr.enabled=Th,e.scissorTest=!1,Fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ns,format:En,colorSpace:sr,depthBuffer:!1},r=jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(s)),this._blurMaterial=Ng(s,e,t)}return r}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,bh)}_sceneToCubeUV(e,t,n,r){let a=new sn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(qf),h.toneMapping=_i,h.autoClear=!1;let u=new ot({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Le(new Yn,u),v=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,v=!0):(u.color.copy(qf),v=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Fl(r,b*_,m>2?_:0,_,_),h.setRenderTarget(r),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===lr||e.mapping===cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,bh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$f[(r-s-1)%$f.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Le(this._lodPlanes[r],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*gr-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):gr;p>gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${gr}`);let m=[],b=0;for(let C=0;C<gr;++C){let R=C/v,S=Math.exp(-R*R/2);m.push(S),C===0?b+=S:C<p&&(b+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[r],w=3*x*(r>_-ss?r-_+ss:0),A=4*(this._cubeSize-x);Fl(t,w,A,3*x,2*x),l.setRenderTarget(t),l.render(d,bh)}};function Fg(i){let e=[],t=[],n=[],r=i,s=i-ss+1+Wf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ss?l=Wf[o-i+ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,v=3,p=2,m=1,b=new Float32Array(v*g*u),_=new Float32Array(p*g*u),x=new Float32Array(m*g*u);for(let A=0;A<u;A++){let C=A%3*2/3-1,R=A>2?0:-1,S=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(S,v*g*A),_.set(f,p*g*A);let M=[A,A,A,A,A,A];x.set(M,m*g*A)}let w=new et;w.setAttribute("position",new Nt(b,v)),w.setAttribute("uv",new Nt(_,p)),w.setAttribute("faceIndex",new Nt(x,m)),e.push(w),r>ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jf(i,e,t){let n=new Zn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ng(i,e,t){let n=new Float32Array(gr),r=new B(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Xf(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Zf(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function Bg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ka||l===el,h=l===lr||l===cr;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Bl(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&r(u)?(t===null&&(t=new Bl(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function zg(i,e,t,n){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let u=s.get(f);u&&(e.remove(u),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let u in f)e.update(f[u],i.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,g=d.attributes.position,v=0;if(u!==null){let b=u.array;v=u.version;for(let _=0,x=b.length;_<x;_+=3){let w=b[_+0],A=b[_+1],C=b[_+2];f.push(w,A,A,C,C,w)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let w=_+0,A=_+1,C=_+2;f.push(w,A,A,C,C,w)}}else return;let p=new(mh(f)?Os:Bs)(f,1);p.version=v;let m=s.get(d);m&&e.remove(m),s.set(d,p)}function h(d){let f=s.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Vg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,s,f*o),t.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,f*o,g),t.update(u,n,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=u[m];t.update(p,n,1)}function d(f,u,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,u[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,s,f,0,v,0,g);let m=0;for(let b=0;b<g;b++)m+=u[b]*v[b];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Hg(i,e,t){let n=new WeakMap,r=new Lt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*w*4*d),C=new Fs(A,x,w,d);C.type=ei,C.needsUpdate=!0;let R=_*4;for(let M=0;M<d;M++){let L=p[M],F=m[M],D=b[M],q=x*w*4*M;for(let Q=0;Q<L.count;Q++){let X=Q*R;u===!0&&(r.fromBufferAttribute(L,Q),A[q+X+0]=r.x,A[q+X+1]=r.y,A[q+X+2]=r.z,A[q+X+3]=0),g===!0&&(r.fromBufferAttribute(F,Q),A[q+X+4]=r.x,A[q+X+5]=r.y,A[q+X+6]=r.z,A[q+X+7]=0),v===!0&&(r.fromBufferAttribute(D,Q),A[q+X+8]=r.x,A[q+X+9]=r.y,A[q+X+10]=r.z,A[q+X+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:C,size:new Se(x,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Wg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var pu=new vn,Yf=new js(1,1),mu=new Fs,gu=new Sa,vu=new Vs,Qf=[],Jf=[],Kf=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Qf[r];if(s===void 0&&(s=new Float32Array(r),Qf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;tu.set(n),i.uniformMatrix2fv(this.addr,!1,tu),$t(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;eu.set(n),i.uniformMatrix3fv(this.addr,!1,eu),$t(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),$t(t,n)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function n2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function r2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function s2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function o2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Yf.compareFunction=uh,s=Yf):s=pu,t.setTexture2D(e||s,r)}function a2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||gu,r)}function l2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||vu,r)}function c2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||mu,r)}function h2(i){switch(i){case 5126:return qg;case 35664:return $g;case 35665:return jg;case 35666:return Xg;case 35674:return Zg;case 35675:return Yg;case 35676:return Qg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return r2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return c2}}function d2(i,e){i.uniform1fv(this.addr,e)}function f2(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function u2(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function p2(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function m2(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g2(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v2(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x2(i,e){i.uniform1iv(this.addr,e)}function y2(i,e){i.uniform2iv(this.addr,e)}function _2(i,e){i.uniform3iv(this.addr,e)}function b2(i,e){i.uniform4iv(this.addr,e)}function M2(i,e){i.uniform1uiv(this.addr,e)}function w2(i,e){i.uniform2uiv(this.addr,e)}function S2(i,e){i.uniform3uiv(this.addr,e)}function T2(i,e){i.uniform4uiv(this.addr,e)}function A2(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||pu,s[o])}function E2(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||gu,s[o])}function C2(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||vu,s[o])}function L2(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||mu,s[o])}function R2(i){switch(i){case 5126:return d2;case 35664:return f2;case 35665:return u2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return v2;case 5124:case 35670:return x2;case 35667:case 35671:return y2;case 35668:case 35672:return _2;case 35669:case 35673:return b2;case 5125:return M2;case 36294:return w2;case 36295:return S2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return L2}}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h2(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function nu(i,e){i.seq.push(e),i.map[e.id]=e}function P2(i,e,t){let n=i.name,r=n.length;for(Ah.lastIndex=0;;){let s=Ah.exec(n),o=Ah.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){nu(t,c===void 0?new Eh(a,i,e):new Ch(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Lh(a),nu(t,d)),t=d}}}var os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);P2(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function iu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I2=37297,k2=0;function D2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ru=new lt;function U2(i){yt._getMatrix(ru,yt.workingColorSpace,i);let e=`mat3( ${ru.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Is:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+D2(i.getShaderSource(e),o)}else return r}function F2(i,e){let t=U2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N2(i,e){let t;switch(e){case xf:t="Linear";break;case yf:t="Reinhard";break;case _f:t="Cineon";break;case bf:t="ACESFilmic";break;case wf:t="AgX";break;case Sf:t="Neutral";break;case Mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new B;function B2(){yt.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function z2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mo(i){return i!==""}function ou(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function au(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(G2,W2)}var H2=new Map;function W2(i,e){let t=ht[e];if(t===void 0){let n=H2.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(q2,$2)}function $2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function j2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function X2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Y2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case gf:e="ENVMAP_BLENDING_MIX";break;case vf:e="ENVMAP_BLENDING_ADD";break}return e}function Q2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=j2(t),c=X2(t),h=Z2(t),d=Y2(t),f=Q2(t),u=O2(t),g=z2(s),v=r.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(p=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?ht.tonemapping_pars_fragment:"",t.toneMapping!==_i?N2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,F2("linearToOutputTexel",t.outputColorSpace),B2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=Rh(o),o=ou(o,t),o=au(o,t),a=Rh(a),a=ou(a,t),a=au(a,t),o=lu(o),a=lu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===is?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===is?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=b+p+o,x=b+m+a,w=iu(r,r.VERTEX_SHADER,_),A=iu(r,r.FRAGMENT_SHADER,x);r.attachShader(v,w),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(w).trim(),q=r.getShaderInfoLog(A).trim(),Q=!0,X=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,w,A);else{let Y=su(r,w,"vertex"),O=su(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Y+`
`+O)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||q==="")&&(X=!1);X&&(L.diagnostics={runnable:Q,programLog:F,vertexShader:{log:D,prefix:p},fragmentShader:{log:q,prefix:m}})}r.deleteShader(w),r.deleteShader(A),R=new os(r,v),S=V2(r,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,I2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var K2=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=K2++,this.code=e,this.usedTimes=0}};function ev(i,e,t,n,r,s,o){let a=new Ns,l=new Ph,c=new Set,h=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,L,F,D){let q=F.fog,Q=D.geometry,X=S.isMeshStandardMaterial?F.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),O=Y&&Y.mapping===ao?Y.image.height:null,le=g[S.type];S.precision!==null&&(u=r.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let ee=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,re=ee!==void 0?ee.length:0,Me=0;Q.morphAttributes.position!==void 0&&(Me=1),Q.morphAttributes.normal!==void 0&&(Me=2),Q.morphAttributes.color!==void 0&&(Me=3);let z,U,K,H;if(le){let rt=ti[le];z=rt.vertexShader,U=rt.fragmentShader}else z=S.vertexShader,U=S.fragmentShader,l.update(S),K=l.getVertexShaderID(S),H=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),se=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,be=!!S.map,me=!!S.matcap,Be=!!Y,I=!!S.aoMap,Qe=!!S.lightMap,Ge=!!S.bumpMap,He=!!S.normalMap,Ce=!!S.displacementMap,Oe=!!S.emissiveMap,Ee=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,V=S.clearcoat>0,ne=S.dispersion>0,he=S.iridescence>0,oe=S.sheen>0,De=S.transmission>0,de=T&&!!S.anisotropyMap,_e=V&&!!S.clearcoatMap,We=V&&!!S.clearcoatNormalMap,fe=V&&!!S.clearcoatRoughnessMap,Re=he&&!!S.iridescenceMap,Ve=he&&!!S.iridescenceThicknessMap,$e=oe&&!!S.sheenColorMap,we=oe&&!!S.sheenRoughnessMap,ct=!!S.specularMap,Je=!!S.specularColorMap,gt=!!S.specularIntensityMap,G=De&&!!S.transmissionMap,Ae=De&&!!S.thicknessMap,$=!!S.gradientMap,ae=!!S.alphaMap,N=S.alphaTest>0,ie=!!S.alphaHash,xe=!!S.extensions,Ye=_i;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let bt={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:z,fragmentShader:U,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:se,instancingColor:se&&D.instanceColor!==null,instancingMorph:se&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:sr,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:me,envMap:Be,envMapMode:Be&&Y.mapping,envMapCubeUVHeight:O,aoMap:I,lightMap:Qe,bumpMap:Ge,normalMap:He,displacementMap:f&&Ce,emissiveMap:Oe,normalMapObjectSpace:He&&S.normalMapType===Cf,normalMapTangentSpace:He&&S.normalMapType===fh,metalnessMap:Ee,roughnessMap:P,anisotropy:T,anisotropyMap:de,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:We,clearcoatRoughnessMap:fe,dispersion:ne,iridescence:he,iridescenceMap:Re,iridescenceThicknessMap:Ve,sheen:oe,sheenColorMap:$e,sheenRoughnessMap:we,specularMap:ct,specularColorMap:Je,specularIntensityMap:gt,transmission:De,transmissionMap:G,thicknessMap:Ae,gradientMap:$,opaque:S.transparent===!1&&S.blending===Fn&&S.alphaToCoverage===!1,alphaMap:ae,alphaTest:N,alphaHash:ie,combine:S.combine,mapUv:be&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:Qe&&v(S.lightMap.channel),bumpMapUv:Ge&&v(S.bumpMap.channel),normalMapUv:He&&v(S.normalMap.channel),displacementMapUv:Ce&&v(S.displacementMap.channel),emissiveMapUv:Oe&&v(S.emissiveMap.channel),metalnessMapUv:Ee&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:de&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(S.sheenRoughnessMap.channel),specularMapUv:ct&&v(S.specularMap.channel),specularColorMapUv:Je&&v(S.specularColorMap.channel),specularIntensityMapUv:gt&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:Ae&&v(S.thicknessMap.channel),alphaMapUv:ae&&v(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(He||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Q.attributes.uv&&(be||ae),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&yt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:Oe&&S.emissiveMap.isVideoTexture===!0&&yt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_t,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(b(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=g[S.type],L;if(M){let F=ti[M];L=Vf.clone(F.uniforms)}else L=S.uniforms;return L}function w(S,M){let L;for(let F=0,D=h.length;F<D;F++){let q=h[F];if(q.cacheKey===M){L=q,++L.usedTimes;break}}return L===void 0&&(L=new J2(i,M,S,s),h.push(L)),L}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function tv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function du(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,f,u,g,v,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=p),e++,m}function a(d,f,u,g,v,p){let m=o(d,f,u,g,v,p);u.transmission>0?n.push(m):u.transparent===!0?r.push(m):t.push(m)}function l(d,f,u,g,v,p){let m=o(d,f,u,g,v,p);u.transmission>0?n.unshift(m):u.transparent===!0?r.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||nv),n.length>1&&n.sort(f||hu),r.length>1&&r.sort(f||hu)}function h(){for(let d=e,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function iv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new du,i.set(n,[o])):r>=s.length?(o=new du,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ne};break;case"SpotLight":t={position:new B,direction:new B,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ov=0;function av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lv(i){let e=new rv,t=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new It,o=new It;function a(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,v=0,p=0,m=0,b=0,_=0,x=0,w=0,A=0,C=0;c.sort(av);for(let S=0,M=c.length;S<M;S++){let L=c[S],F=L.color,D=L.intensity,q=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*D,d+=F.g*D,f+=F.b*D;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],D);C++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,O=t.get(L);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=Q,n.directionalShadowMatrix[u]=L.shadow.matrix,b++}n.directional[u]=X,u++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(D),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;let Y=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,Y.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=Y.matrix,L.castShadow){let O=t.get(L);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=Q,x++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(F).multiplyScalar(D),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=X,p++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Y=L.shadow,O=t.get(L);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(D),X.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[m]=X,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==b||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=u,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=b,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=C,n.version=ov++)}function l(c,h){let d=0,f=0,u=0,g=0,v=0,p=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let _=c[m];if(_.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),d++}else if(_.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),u++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function fu(i){let e=new lv(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function cv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new fu(i),e.set(r,[a])):s>=o.length?(a=new fu(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(i,e,t){let n=new Xr,r=new Se,s=new Se,o=new Lt,a=new Da({depthPacking:Ef}),l=new Ua,c={},h=t.maxTextureSize,d={[pi]:pn,[pn]:pi,[_t]:_t},f=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:hv,fragmentShader:dv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let m=this.type;this.render=function(A,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(yi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=m!==Jn&&this.type===Jn,q=m===Jn&&this.type!==Jn;for(let Q=0,X=A.length;Q<X;Q++){let Y=A[Q],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let le=O.getFrameExtents();if(r.multiply(le),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/le.x),r.x=s.x*le.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/le.y),r.y=s.y*le.y,O.mapSize.y=s.y)),O.map===null||D===!0||q===!0){let re=this.type!==Jn?{minFilter:Sn,magFilter:Sn}:{};O.map!==null&&O.map.dispose(),O.map=new Zn(r.x,r.y,re),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ee=O.getViewportCount();for(let re=0;re<ee;re++){let Me=O.getViewport(re);o.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),F.viewport(o),O.updateMatrices(Y,re),n=O.getFrustum(),x(C,R,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Jn&&b(O,R),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,M,L)};function b(A,C){let R=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zn(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,u,v,null)}function _(A,C,R,S){let M=null,L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=M.uuid,D=C.uuid,q=c[F];q===void 0&&(q={},c[F]=q);let Q=q[D];Q===void 0&&(Q=M.clone(),q[D]=Q,C.addEventListener("dispose",w)),M=Q}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=R}return M}function x(A,C,R,S,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let D=e.update(A),q=A.material;if(Array.isArray(q)){let Q=D.groups;for(let X=0,Y=Q.length;X<Y;X++){let O=Q[X],le=q[O.materialIndex];if(le&&le.visible){let ee=_(A,le,S,M);A.onBeforeShadow(i,A,C,R,D,ee,O),i.renderBufferDirect(R,null,D,ee,A,O),A.onAfterShadow(i,A,C,R,D,ee,O)}}}else if(q.visible){let Q=_(A,q,S,M);A.onBeforeShadow(i,A,C,R,D,Q,null),i.renderBufferDirect(R,null,D,Q,A,null),A.onAfterShadow(i,A,C,R,D,Q,null)}}let F=A.children;for(let D=0,q=F.length;D<q;D++)x(F[D],C,R,S,M)}function w(A){A.target.removeEventListener("dispose",w);for(let R in c){let S=c[R],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var uv={[$a]:ja,[Xa]:Qa,[Za]:Ja,[ir]:Ya,[ja]:$a,[Qa]:Xa,[Ja]:Za,[Ya]:ir};function pv(i,e){function t(){let G=!1,Ae=new Lt,$=null,ae=new Lt(0,0,0,0);return{setMask:function(N){$!==N&&!G&&(i.colorMask(N,N,N,N),$=N)},setLocked:function(N){G=N},setClear:function(N,ie,xe,Ye,bt){bt===!0&&(N*=Ye,ie*=Ye,xe*=Ye),Ae.set(N,ie,xe,Ye),ae.equals(Ae)===!1&&(i.clearColor(N,ie,xe,Ye),ae.copy(Ae))},reset:function(){G=!1,$=null,ae.set(-1,0,0,0)}}}function n(){let G=!1,Ae=!1,$=null,ae=null,N=null;return{setReversed:function(ie){if(Ae!==ie){let xe=e.get("EXT_clip_control");Ae?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT);let Ye=N;N=null,this.setClear(Ye)}Ae=ie},getReversed:function(){return Ae},setTest:function(ie){ie?Z(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ie){$!==ie&&!G&&(i.depthMask(ie),$=ie)},setFunc:function(ie){if(Ae&&(ie=uv[ie]),ae!==ie){switch(ie){case $a:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ie}},setLocked:function(ie){G=ie},setClear:function(ie){N!==ie&&(Ae&&(ie=1-ie),i.clearDepth(ie),N=ie)},reset:function(){G=!1,$=null,ae=null,N=null,Ae=!1}}}function r(){let G=!1,Ae=null,$=null,ae=null,N=null,ie=null,xe=null,Ye=null,bt=null;return{setTest:function(rt){G||(rt?Z(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(rt){Ae!==rt&&!G&&(i.stencilMask(rt),Ae=rt)},setFunc:function(rt,vt,ge){($!==rt||ae!==vt||N!==ge)&&(i.stencilFunc(rt,vt,ge),$=rt,ae=vt,N=ge)},setOp:function(rt,vt,ge){(ie!==rt||xe!==vt||Ye!==ge)&&(i.stencilOp(rt,vt,ge),ie=rt,xe=vt,Ye=ge)},setLocked:function(rt){G=rt},setClear:function(rt){bt!==rt&&(i.clearStencil(rt),bt=rt)},reset:function(){G=!1,Ae=null,$=null,ae=null,N=null,ie=null,xe=null,Ye=null,bt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],g=null,v=!1,p=null,m=null,b=null,_=null,x=null,w=null,A=null,C=new Ne(0,0,0),R=0,S=!1,M=null,L=null,F=null,D=null,q=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),X=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),X=Y>=2);let le=null,ee={},re=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),z=new Lt().fromArray(re),U=new Lt().fromArray(Me);function K(G,Ae,$,ae){let N=new Uint8Array(4),ie=i.createTexture();i.bindTexture(G,ie),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<$;xe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(Ae+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return ie}let H={};H[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(ir),Ge(!1),He(Yc),Z(i.CULL_FACE),I(yi);function Z(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ue(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function se(G,Ae){return d[G]!==Ae?(i.bindFramebuffer(G,Ae),d[G]=Ae,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ae),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function pe(G,Ae){let $=u,ae=!1;if(G){$=f.get(Ae),$===void 0&&($=[],f.set(Ae,$));let N=G.textures;if($.length!==N.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,xe=N.length;ie<xe;ie++)$[ie]=i.COLOR_ATTACHMENT0+ie;$.length=N.length,ae=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ae=!0);ae&&i.drawBuffers($)}function be(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let me={[Di]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};me[ef]=i.MIN,me[tf]=i.MAX;let Be={[nf]:i.ZERO,[rf]:i.ONE,[sf]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[va]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(G,Ae,$,ae,N,ie,xe,Ye,bt,rt){if(G===yi){v===!0&&(ue(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),G!==Qd){if(G!==p||rt!==S){if((m!==Di||x!==Di)&&(i.blendEquation(i.FUNC_ADD),m=Di,x=Di),rt)switch(G){case Fn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dt:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,_=null,w=null,A=null,C.set(0,0,0),R=0,p=G,S=rt}return}N=N||Ae,ie=ie||$,xe=xe||ae,(Ae!==m||N!==x)&&(i.blendEquationSeparate(me[Ae],me[N]),m=Ae,x=N),($!==b||ae!==_||ie!==w||xe!==A)&&(i.blendFuncSeparate(Be[$],Be[ae],Be[ie],Be[xe]),b=$,_=ae,w=ie,A=xe),(Ye.equals(C)===!1||bt!==R)&&(i.blendColor(Ye.r,Ye.g,Ye.b,bt),C.copy(Ye),R=bt),p=G,S=!1}function Qe(G,Ae){G.side===_t?ue(i.CULL_FACE):Z(i.CULL_FACE);let $=G.side===pn;Ae&&($=!$),Ge($),G.blending===Fn&&G.transparent===!1?I(yi):I(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let ae=G.stencilWrite;a.setTest(ae),ae&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Oe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function He(G){G!==Xd?(Z(i.CULL_FACE),G!==L&&(G===Yc?i.cullFace(i.BACK):G===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),L=G}function Ce(G){G!==F&&(X&&i.lineWidth(G),F=G)}function Oe(G,Ae,$){G?(Z(i.POLYGON_OFFSET_FILL),(D!==Ae||q!==$)&&(i.polygonOffset(Ae,$),D=Ae,q=$)):ue(i.POLYGON_OFFSET_FILL)}function Ee(G){G?Z(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function P(G){G===void 0&&(G=i.TEXTURE0+Q-1),le!==G&&(i.activeTexture(G),le=G)}function T(G,Ae,$){$===void 0&&(le===null?$=i.TEXTURE0+Q-1:$=le);let ae=ee[$];ae===void 0&&(ae={type:void 0,texture:void 0},ee[$]=ae),(ae.type!==G||ae.texture!==Ae)&&(le!==$&&(i.activeTexture($),le=$),i.bindTexture(G,Ae||H[G]),ae.type=G,ae.texture=Ae)}function V(){let G=ee[le];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(G){z.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),z.copy(G))}function we(G){U.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),U.copy(G))}function ct(G,Ae){let $=c.get(Ae);$===void 0&&($=new WeakMap,c.set(Ae,$));let ae=$.get(G);ae===void 0&&(ae=i.getUniformBlockIndex(Ae,G.name),$.set(G,ae))}function Je(G,Ae){let ae=c.get(Ae).get(G);l.get(Ae)!==ae&&(i.uniformBlockBinding(Ae,ae,G.__bindingPointIndex),l.set(Ae,ae))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,ee={},d={},f=new WeakMap,u=[],g=null,v=!1,p=null,m=null,b=null,_=null,x=null,w=null,A=null,C=new Ne(0,0,0),R=0,S=!1,M=null,L=null,F=null,D=null,q=null,z.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:ue,bindFramebuffer:se,drawBuffers:pe,useProgram:be,setBlending:I,setMaterial:Qe,setFlipSided:Ge,setCullFace:He,setLineWidth:Ce,setPolygonOffset:Oe,setScissorTest:Ee,activeTexture:P,bindTexture:T,unbindTexture:V,compressedTexImage2D:ne,compressedTexImage3D:he,texImage2D:Re,texImage3D:Ve,updateUBOMapping:ct,uniformBlockBinding:Je,texStorage2D:We,texStorage3D:fe,texSubImage2D:oe,texSubImage3D:De,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:$e,viewport:we,reset:gt}}function mv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return u?new OffscreenCanvas(P,T):Ds("canvas")}function v(P,T,V){let ne=1,he=Ee(P);if((he.width>V||he.height>V)&&(ne=V/Math.max(he.width,he.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(ne*he.width),De=Math.floor(ne*he.height);d===void 0&&(d=g(oe,De));let de=T?g(oe,De):d;return de.width=oe,de.height=De,de.getContext("2d").drawImage(P,0,0,oe,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+oe+"x"+De+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,T,V,ne,he=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe=T;if(T===i.RED&&(V===i.FLOAT&&(oe=i.R32F),V===i.HALF_FLOAT&&(oe=i.R16F),V===i.UNSIGNED_BYTE&&(oe=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.R8UI),V===i.UNSIGNED_SHORT&&(oe=i.R16UI),V===i.UNSIGNED_INT&&(oe=i.R32UI),V===i.BYTE&&(oe=i.R8I),V===i.SHORT&&(oe=i.R16I),V===i.INT&&(oe=i.R32I)),T===i.RG&&(V===i.FLOAT&&(oe=i.RG32F),V===i.HALF_FLOAT&&(oe=i.RG16F),V===i.UNSIGNED_BYTE&&(oe=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.RG8UI),V===i.UNSIGNED_SHORT&&(oe=i.RG16UI),V===i.UNSIGNED_INT&&(oe=i.RG32UI),V===i.BYTE&&(oe=i.RG8I),V===i.SHORT&&(oe=i.RG16I),V===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),V===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),V===i.UNSIGNED_INT&&(oe=i.RGB32UI),V===i.BYTE&&(oe=i.RGB8I),V===i.SHORT&&(oe=i.RGB16I),V===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),V===i.UNSIGNED_INT&&(oe=i.RGBA32UI),V===i.BYTE&&(oe=i.RGBA8I),V===i.SHORT&&(oe=i.RGBA16I),V===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),T===i.RGBA){let De=he?Is:yt.getTransfer(ne);V===i.FLOAT&&(oe=i.RGBA32F),V===i.HALF_FLOAT&&(oe=i.RGBA16F),V===i.UNSIGNED_BYTE&&(oe=De===Et?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(P,T){let V;return P?T===null||T===Gi||T===hr?V=i.DEPTH24_STENCIL8:T===ei?V=i.DEPTH32F_STENCIL8:T===ts&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===hr?V=i.DEPTH_COMPONENT24:T===ei?V=i.DEPTH_COMPONENT32F:T===ts&&(V=i.DEPTH_COMPONENT16),V}function w(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==Nn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=P.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&h.delete(T)}function C(P){let T=P.target;T.removeEventListener("dispose",C),M(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let V=P.source,ne=f.get(V);if(ne){let he=ne[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(P),Object.keys(ne).length===0&&f.delete(V)}n.remove(P)}function S(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let V=P.source,ne=f.get(V);delete ne[T.__cacheKey],o.memory.textures--}function M(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let he=0;he<T.__webglFramebuffer[ne].length;he++)i.deleteFramebuffer(T.__webglFramebuffer[ne][he]);else i.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[ne]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=P.textures;for(let ne=0,he=V.length;ne<he;ne++){let oe=n.get(V[ne]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(V[ne])}n.remove(P)}let L=0;function F(){L=0}function D(){let P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Q(P,T){let V=n.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(V,P,T);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function X(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){U(V,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Y(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){U(V,P,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function O(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){K(V,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let le={[xa]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},ee={[Sn]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},re={[Lf]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[uh]:i.LEQUAL,[Pf]:i.EQUAL,[Df]:i.GEQUAL,[If]:i.GREATER,[kf]:i.NOTEQUAL};function Me(P,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Nn||T.magFilter===tl||T.magFilter===lo||T.magFilter===Vi||T.minFilter===Nn||T.minFilter===tl||T.minFilter===lo||T.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,le[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,le[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,le[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ee[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ee[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==lo&&T.minFilter!==Vi||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function z(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A));let ne=T.source,he=f.get(ne);he===void 0&&(he={},f.set(ne,he));let oe=q(T);if(oe!==P.__cacheKey){he[oe]===void 0&&(he[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),he[oe].usedTimes++;let De=he[P.__cacheKey];De!==void 0&&(he[P.__cacheKey].usedTimes--,De.usedTimes===0&&S(T)),P.__cacheKey=oe,P.__webglTexture=he[oe].texture}return V}function U(P,T,V){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);let he=z(P,T),oe=T.source;t.bindTexture(ne,P.__webglTexture,i.TEXTURE0+V);let De=n.get(oe);if(oe.version!==De.__version||he===!0){t.activeTexture(i.TEXTURE0+V);let de=yt.getPrimaries(yt.workingColorSpace),_e=T.colorSpace===Yt?null:yt.getPrimaries(T.colorSpace),We=T.colorSpace===Yt||de===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let fe=v(T.image,!1,r.maxTextureSize);fe=Oe(T,fe);let Re=s.convert(T.format,T.colorSpace),Ve=s.convert(T.type),$e=_(T.internalFormat,Re,Ve,T.colorSpace,T.isVideoTexture);Me(ne,T);let we,ct=T.mipmaps,Je=T.isVideoTexture!==!0,gt=De.__version===void 0||he===!0,G=oe.dataReady,Ae=w(T,fe);if(T.isDepthTexture)$e=x(T.format===rr,T.type),gt&&(Je?t.texStorage2D(i.TEXTURE_2D,1,$e,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,$e,fe.width,fe.height,0,Re,Ve,null));else if(T.isDataTexture)if(ct.length>0){Je&&gt&&t.texStorage2D(i.TEXTURE_2D,Ae,$e,ct[0].width,ct[0].height);for(let $=0,ae=ct.length;$<ae;$++)we=ct[$],Je?G&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,we.width,we.height,Re,Ve,we.data):t.texImage2D(i.TEXTURE_2D,$,$e,we.width,we.height,0,Re,Ve,we.data);T.generateMipmaps=!1}else Je?(gt&&t.texStorage2D(i.TEXTURE_2D,Ae,$e,fe.width,fe.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Re,Ve,fe.data)):t.texImage2D(i.TEXTURE_2D,0,$e,fe.width,fe.height,0,Re,Ve,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Je&&gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,$e,ct[0].width,ct[0].height,fe.depth);for(let $=0,ae=ct.length;$<ae;$++)if(we=ct[$],T.format!==En)if(Re!==null)if(Je){if(G)if(T.layerUpdates.size>0){let N=_h(we.width,we.height,T.format,T.type);for(let ie of T.layerUpdates){let xe=we.data.subarray(ie*N/we.data.BYTES_PER_ELEMENT,(ie+1)*N/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ie,we.width,we.height,1,Re,xe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,we.width,we.height,fe.depth,Re,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,$e,we.width,we.height,fe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,we.width,we.height,fe.depth,Re,Ve,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,$e,we.width,we.height,fe.depth,0,Re,Ve,we.data)}else{Je&&gt&&t.texStorage2D(i.TEXTURE_2D,Ae,$e,ct[0].width,ct[0].height);for(let $=0,ae=ct.length;$<ae;$++)we=ct[$],T.format!==En?Re!==null?Je?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,we.width,we.height,Re,we.data):t.compressedTexImage2D(i.TEXTURE_2D,$,$e,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?G&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,we.width,we.height,Re,Ve,we.data):t.texImage2D(i.TEXTURE_2D,$,$e,we.width,we.height,0,Re,Ve,we.data)}else if(T.isDataArrayTexture)if(Je){if(gt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,$e,fe.width,fe.height,fe.depth),G)if(T.layerUpdates.size>0){let $=_h(fe.width,fe.height,T.format,T.type);for(let ae of T.layerUpdates){let N=fe.data.subarray(ae*$/fe.data.BYTES_PER_ELEMENT,(ae+1)*$/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,Re,Ve,N)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ve,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,fe.width,fe.height,fe.depth,0,Re,Ve,fe.data);else if(T.isData3DTexture)Je?(gt&&t.texStorage3D(i.TEXTURE_3D,Ae,$e,fe.width,fe.height,fe.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,Ve,fe.data)):t.texImage3D(i.TEXTURE_3D,0,$e,fe.width,fe.height,fe.depth,0,Re,Ve,fe.data);else if(T.isFramebufferTexture){if(gt)if(Je)t.texStorage2D(i.TEXTURE_2D,Ae,$e,fe.width,fe.height);else{let $=fe.width,ae=fe.height;for(let N=0;N<Ae;N++)t.texImage2D(i.TEXTURE_2D,N,$e,$,ae,0,Re,Ve,null),$>>=1,ae>>=1}}else if(ct.length>0){if(Je&&gt){let $=Ee(ct[0]);t.texStorage2D(i.TEXTURE_2D,Ae,$e,$.width,$.height)}for(let $=0,ae=ct.length;$<ae;$++)we=ct[$],Je?G&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Re,Ve,we):t.texImage2D(i.TEXTURE_2D,$,$e,Re,Ve,we);T.generateMipmaps=!1}else if(Je){if(gt){let $=Ee(fe);t.texStorage2D(i.TEXTURE_2D,Ae,$e,$.width,$.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ve,fe)}else t.texImage2D(i.TEXTURE_2D,0,$e,Re,Ve,fe);p(T)&&m(ne),De.__version=oe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function K(P,T,V){if(T.image.length!==6)return;let ne=z(P,T),he=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let oe=n.get(he);if(he.version!==oe.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let De=yt.getPrimaries(yt.workingColorSpace),de=T.colorSpace===Yt?null:yt.getPrimaries(T.colorSpace),_e=T.colorSpace===Yt||De===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let We=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let ae=0;ae<6;ae++)!We&&!fe?Re[ae]=v(T.image[ae],!0,r.maxCubemapSize):Re[ae]=fe?T.image[ae].image:T.image[ae],Re[ae]=Oe(T,Re[ae]);let Ve=Re[0],$e=s.convert(T.format,T.colorSpace),we=s.convert(T.type),ct=_(T.internalFormat,$e,we,T.colorSpace),Je=T.isVideoTexture!==!0,gt=oe.__version===void 0||ne===!0,G=he.dataReady,Ae=w(T,Ve);Me(i.TEXTURE_CUBE_MAP,T);let $;if(We){Je&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,ct,Ve.width,Ve.height);for(let ae=0;ae<6;ae++){$=Re[ae].mipmaps;for(let N=0;N<$.length;N++){let ie=$[N];T.format!==En?$e!==null?Je?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N,0,0,ie.width,ie.height,$e,ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N,ct,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N,0,0,ie.width,ie.height,$e,we,ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N,ct,ie.width,ie.height,0,$e,we,ie.data)}}}else{if($=T.mipmaps,Je&&gt){$.length>0&&Ae++;let ae=Ee(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,ct,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Re[ae].width,Re[ae].height,$e,we,Re[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ct,Re[ae].width,Re[ae].height,0,$e,we,Re[ae].data);for(let N=0;N<$.length;N++){let xe=$[N].image[ae].image;Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N+1,0,0,xe.width,xe.height,$e,we,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N+1,ct,xe.width,xe.height,0,$e,we,xe.data)}}else{Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,$e,we,Re[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ct,$e,we,Re[ae]);for(let N=0;N<$.length;N++){let ie=$[N];Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N+1,0,0,$e,we,ie.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,N+1,ct,$e,we,ie.image[ae])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),oe.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function H(P,T,V,ne,he,oe){let De=s.convert(V.format,V.colorSpace),de=s.convert(V.type),_e=_(V.internalFormat,De,de,V.colorSpace),We=n.get(T),fe=n.get(V);if(fe.__renderTarget=T,!We.__hasExternalTextures){let Re=Math.max(1,T.width>>oe),Ve=Math.max(1,T.height>>oe);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,oe,_e,Re,Ve,T.depth,0,De,de,null):t.texImage2D(he,oe,_e,Re,Ve,0,De,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),He(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,he,fe.__webglTexture,0,Ge(T)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,he,fe.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(P,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ne=T.depthTexture,he=ne&&ne.isDepthTexture?ne.type:null,oe=x(T.stencilBuffer,he),De=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Ge(T);He(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,oe,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{let ne=T.textures;for(let he=0;he<ne.length;he++){let oe=ne[he],De=s.convert(oe.format,oe.colorSpace),de=s.convert(oe.type),_e=_(oe.internalFormat,De,de,oe.colorSpace),We=Ge(T);V&&He(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,_e,T.width,T.height):He(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,_e,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_e,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(T.depthTexture);ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Q(T.depthTexture,0);let he=ne.__webglTexture,oe=Ge(T);if(T.depthTexture.format===nr)He(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(T.depthTexture.format===rr)He(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function se(P){let T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",he)};ne.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=ne}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ue(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),Z(T.__webglDepthbuffer[ne],P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Z(T.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,T,V){let ne=n.get(P);T!==void 0&&H(ne.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&se(P)}function be(P){let T=P.texture,V=n.get(P),ne=n.get(T);P.addEventListener("dispose",C);let he=P.textures,oe=P.isWebGLCubeRenderTarget===!0,De=he.length>1;if(De||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,o.memory.textures++),oe){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let _e=0;_e<T.mipmaps.length;_e++)V.__webglFramebuffer[de][_e]=i.createFramebuffer()}else V.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)V.__webglFramebuffer[de]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(De)for(let de=0,_e=he.length;de<_e;de++){let We=n.get(he[de]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&He(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<he.length;de++){let _e=he[de];V.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let We=s.convert(_e.format,_e.colorSpace),fe=s.convert(_e.type),Re=_(_e.internalFormat,We,fe,_e.colorSpace,P.isXRRenderTarget===!0),Ve=Ge(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Re,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,V.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)H(V.__webglFramebuffer[de][_e],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else H(V.__webglFramebuffer[de],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let de=0,_e=he.length;de<_e;de++){let We=he[de],fe=n.get(We);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),Me(i.TEXTURE_2D,We),H(V.__webglFramebuffer,P,We,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),p(We)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),Me(de,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)H(V.__webglFramebuffer[_e],P,T,i.COLOR_ATTACHMENT0,de,_e);else H(V.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,de,0);p(T)&&m(de),t.unbindTexture()}P.depthBuffer&&se(P)}function me(P){let T=P.textures;for(let V=0,ne=T.length;V<ne;V++){let he=T[V];if(p(he)){let oe=b(P),De=n.get(he).__webglTexture;t.bindTexture(oe,De),m(oe),t.unbindTexture()}}}let Be=[],I=[];function Qe(P){if(P.samples>0){if(He(P)===!1){let T=P.textures,V=P.width,ne=P.height,he=i.COLOR_BUFFER_BIT,oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),de=T.length>1;if(de)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[_e]);let We=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,he,i.NEAREST),l===!0&&(Be.length=0,I.length=0,Be.push(i.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(oe),I.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,De.__webglColorRenderbuffer[_e]);let We=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ge(P){return Math.min(r.maxSamples,P.samples)}function He(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ce(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Oe(P,T){let V=P.colorSpace,ne=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==sr&&V!==Yt&&(yt.getTransfer(V)===Et?(ne!==En||he!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=pe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=H,this.useMultisampledRTT=He}function gv(i,e){function t(n,r=Yt){let s,o=yt.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===oh)return i.RGB;if(n===En)return i.RGBA;if(n===ah)return i.LUMINANCE;if(n===lh)return i.LUMINANCE_ALPHA;if(n===nr)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===co||n===ho||n===fo||n===uo)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===ul||n===pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fl||n===ul)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ml||n===gl||n===vl||n===xl||n===yl||n===_l||n===bl||n===Ml||n===wl||n===Sl||n===Tl||n===Al||n===El||n===Cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ml)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===Ll||n===Rl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===po)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dh||n===Pl||n===Il||n===kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===po)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vv={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new vn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:xv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends mi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,v=new kh,p=t.getContextAttributes(),m=null,b=null,_=[],x=[],w=new Se,A=null,C=new sn;C.viewport=new Lt;let R=new sn;R.viewport=new Lt;let S=[C,R],M=new qa,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=_[U];return K===void 0&&(K=new go,_[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=_[U];return K===void 0&&(K=new go,_[U]=K),K.getGripSpace()},this.getHand=function(U){let K=_[U];return K===void 0&&(K=new go,_[U]=K),K.getHandSpace()};function D(U){let K=x.indexOf(U.inputSource);if(K===-1)return;let H=_[K];H!==void 0&&(H.update(U.inputSource,U.frame,c||o),H.dispatchEvent({type:U.type,data:U.inputSource}))}function q(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",Q);for(let U=0;U<_.length;U++){let K=x[U];K!==null&&(x[U]=null,_[U].disconnect(K))}L=null,F=null,v.reset(),e.setRenderTarget(m),u=null,f=null,d=null,r=null,b=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",q),r.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let H=null,Z=null,ue=null;p.depth&&(ue=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=p.stencil?rr:nr,Z=p.stencil?hr:Gi);let se={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Zn(f.textureWidth,f.textureHeight,{format:En,type:Kn,depthTexture:new js(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Zn(u.framebufferWidth,u.framebufferHeight,{format:En,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(U){for(let K=0;K<U.removed.length;K++){let H=U.removed[K],Z=x.indexOf(H);Z>=0&&(x[Z]=null,_[Z].disconnect(H))}for(let K=0;K<U.added.length;K++){let H=U.added[K],Z=x.indexOf(H);if(Z===-1){for(let se=0;se<_.length;se++)if(se>=x.length){x.push(H),Z=se;break}else if(x[se]===null){x[se]=H,Z=se;break}if(Z===-1)break}let ue=_[Z];ue&&ue.connect(H)}}let X=new B,Y=new B;function O(U,K,H){X.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(H.matrixWorld);let Z=X.distanceTo(Y),ue=K.projectionMatrix.elements,se=H.projectionMatrix.elements,pe=ue[14]/(ue[10]-1),be=ue[14]/(ue[10]+1),me=(ue[9]+1)/ue[5],Be=(ue[9]-1)/ue[5],I=(ue[8]-1)/ue[0],Qe=(se[8]+1)/se[0],Ge=pe*I,He=pe*Qe,Ce=Z/(-I+Qe),Oe=Ce*-I;if(K.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Oe),U.translateZ(Ce),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ue[10]===-1)U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ee=pe+Ce,P=be+Ce,T=Ge-Oe,V=He+(Z-Oe),ne=me*be/P*Ee,he=Be*be/P*Ee;U.projectionMatrix.makePerspective(T,V,ne,he,Ee,P),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function le(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let K=U.near,H=U.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(H=v.depthFar)),M.near=R.near=C.near=K,M.far=R.far=C.far=H,(L!==M.near||F!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,F=M.far),C.layers.mask=U.layers.mask|2,R.layers.mask=U.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;let Z=U.parent,ue=M.cameras;le(M,Z);for(let se=0;se<ue.length;se++)le(ue[se],Z);ue.length===2?O(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),ee(U,M,Z)};function ee(U,K,H){H===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(H.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=$r*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=U)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let re=null;function Me(U,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let H=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let Z=!1;H.length!==M.cameras.length&&(M.cameras.length=0,Z=!0);for(let se=0;se<H.length;se++){let pe=H[se],be=null;if(u!==null)be=u.getViewport(pe);else{let Be=d.getViewSubImage(f,pe);be=Be.viewport,se===0&&(e.setRenderTargetTextures(b,Be.colorTexture,f.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(b))}let me=S[se];me===void 0&&(me=new sn,me.layers.enable(se),me.viewport=new Lt,S[se]=me),me.matrix.fromArray(pe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(pe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(be.x,be.y,be.width,be.height),se===0&&(M.matrix.copy(me.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Z===!0&&M.cameras.push(me)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let se=d.getDepthInformation(H[0]);se&&se.isValid&&se.texture&&v.init(e,se,r.renderState)}}for(let H=0;H<_.length;H++){let Z=x[H],ue=_[H];Z!==null&&ue!==void 0&&ue.update(Z,K,c||o)}re&&re(U,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let z=new uu;z.setAnimationLoop(Me),this.setAnimationLoop=function(U){re=U},this.dispose=function(){}}},pr=new Bn,_v=new It;function bv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,gh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,b,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),_=b.envMap,x=b.envMapRotation;_&&(p.envMap.value=_,pr.copy(x),pr.x*=-1,pr.y*=-1,pr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),p.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(pr)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Mv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let x=_.program;n.uniformBlockBinding(b,x)}function c(b,_){let x=r[b.id];x===void 0&&(g(b),x=h(b),r[b.id]=x,b.addEventListener("dispose",p));let w=_.program;n.updateUBOMapping(b,w);let A=e.render.frame;s[b.id]!==A&&(f(b),s[b.id]=A)}function h(b){let _=d();b.__bindingPointIndex=_;let x=i.createBuffer(),w=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=r[b.id],x=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=x.length;A<C;A++){let R=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,M=R.length;S<M;S++){let L=R[S];if(u(L,A,S,w)===!0){let F=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],q=0;for(let Q=0;Q<D.length;Q++){let X=D[Q],Y=v(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+q,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,q),q+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,_,x,w){let A=b.value,C=_+"_"+x;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{let R=w[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(b){let _=b.uniforms,x=0,w=16;for(let C=0,R=_.length;C<R;C++){let S=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,L=S.length;M<L;M++){let F=S[M],D=Array.isArray(F.value)?F.value:[F.value];for(let q=0,Q=D.length;q<Q;q++){let X=D[q],Y=v(X),O=x%w,le=O%Y.boundary,ee=O+le;x+=le,ee!==0&&w-ee<Y.storage&&(x+=w-ee),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=Y.storage}}}let A=x%w;return A>0&&(x+=w-A),b.__size=x,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function p(b){let _=b.target;_.removeEventListener("dispose",p);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Ol=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=_i,this.toneMappingExposure=1;let x=this,w=!1,A=0,C=0,R=null,S=-1,M=null,L=new Lt,F=new Lt,D=null,q=new Ne(0),Q=0,X=t.width,Y=t.height,O=1,le=null,ee=null,re=new Lt(0,0,X,Y),Me=new Lt(0,0,X,Y),z=!1,U=new Xr,K=!1,H=!1;this.transmissionResolutionScale=1;let Z=new It,ue=new It,se=new B,pe=new Lt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Be(){return R===null?O:1}let I=n;function Qe(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ie,!1),I===null){let W="webgl2";if(I=Qe(W,E),I===null)throw Qe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ge,He,Ce,Oe,Ee,P,T,V,ne,he,oe,De,de,_e,We,fe,Re,Ve,$e,we,ct,Je,gt,G;function Ae(){Ge=new Og(I),Ge.init(),Je=new gv(I,Ge),He=new kg(I,Ge,e,Je),Ce=new pv(I,Ge),He.reverseDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),Oe=new Gg(I),Ee=new tv,P=new mv(I,Ge,Ce,Ee,He,Je,Oe),T=new Ug(x),V=new Bg(x),ne=new Zm(I),gt=new Pg(I,ne),he=new zg(I,ne,Oe,gt),oe=new Wg(I,he,ne,Oe),$e=new Hg(I,He,P),fe=new Dg(Ee),De=new ev(x,T,V,Ge,He,gt,fe),de=new bv(x,Ee),_e=new iv,We=new cv(Ge),Ve=new Rg(x,T,V,Ce,oe,u,l),Re=new fv(x,oe,He),G=new Mv(I,Oe,He,Ce),we=new Ig(I,Ge,Oe),ct=new Vg(I,Ge,Oe),Oe.programs=De.programs,x.capabilities=He,x.extensions=Ge,x.properties=Ee,x.renderLists=_e,x.shadowMap=Re,x.state=Ce,x.info=Oe}Ae();let $=new Dh(x,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(X,Y,!1))},this.getSize=function(E){return E.set(X,Y)},this.setSize=function(E,W,J=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,Y=W,t.width=Math.floor(E*O),t.height=Math.floor(W*O),J===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(X*O,Y*O).floor()},this.setDrawingBufferSize=function(E,W,J){X=E,Y=W,O=J,t.width=Math.floor(E*J),t.height=Math.floor(W*J),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,W,J,te){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,W,J,te),Ce.viewport(L.copy(re).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(Me)},this.setScissor=function(E,W,J,te){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,W,J,te),Ce.scissor(F.copy(Me).multiplyScalar(O).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(E){Ce.setScissorTest(z=E)},this.setOpaqueSort=function(E){le=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(E=!0,W=!0,J=!0){let te=0;if(E){let j=!1;if(R!==null){let ve=R.texture.format;j=ve===al||ve===ol||ve===sl}if(j){let ve=R.texture.type,Pe=ve===Kn||ve===Gi||ve===ts||ve===hr||ve===il||ve===rl,Fe=Ve.getClearColor(),ze=Ve.getClearAlpha(),Ke=Fe.r,tt=Fe.g,qe=Fe.b;Pe?(g[0]=Ke,g[1]=tt,g[2]=qe,g[3]=ze,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ke,v[1]=tt,v[2]=qe,v[3]=ze,I.clearBufferiv(I.COLOR,0,v))}else te|=I.COLOR_BUFFER_BIT}W&&(te|=I.DEPTH_BUFFER_BIT),J&&(te|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ve.dispose(),_e.dispose(),We.dispose(),Ee.dispose(),T.dispose(),V.dispose(),oe.dispose(),gt.dispose(),G.dispose(),De.dispose(),$.dispose(),$.removeEventListener("sessionstart",ln),$.removeEventListener("sessionend",Kt),en.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=Oe.autoReset,W=Re.enabled,J=Re.autoUpdate,te=Re.needsUpdate,j=Re.type;Ae(),Oe.autoReset=E,Re.enabled=W,Re.autoUpdate=J,Re.needsUpdate=te,Re.type=j}function ie(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){let W=E.target;W.removeEventListener("dispose",xe),Ye(W)}function Ye(E){bt(E),Ee.remove(E)}function bt(E){let W=Ee.get(E).programs;W!==void 0&&(W.forEach(function(J){De.releaseProgram(J)}),E.isShaderMaterial&&De.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,J,te,j,ve){W===null&&(W=be);let Pe=j.isMesh&&j.matrixWorld.determinant()<0,Fe=Fo(E,W,J,te,j);Ce.setMaterial(te,Pe);let ze=J.index,Ke=1;if(te.wireframe===!0){if(ze=he.getWireframeAttribute(J),ze===void 0)return;Ke=2}let tt=J.drawRange,qe=J.attributes.position,ut=tt.start*Ke,xt=(tt.start+tt.count)*Ke;ve!==null&&(ut=Math.max(ut,ve.start*Ke),xt=Math.min(xt,(ve.start+ve.count)*Ke)),ze!==null?(ut=Math.max(ut,0),xt=Math.min(xt,ze.count)):qe!=null&&(ut=Math.max(ut,0),xt=Math.min(xt,qe.count));let Ft=xt-ut;if(Ft<0||Ft===1/0)return;gt.setup(j,te,Fe,J,ze);let Pt,pt=we;if(ze!==null&&(Pt=ne.get(ze),pt=ct,pt.setIndex(Pt)),j.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*Be()),pt.setMode(I.LINES)):pt.setMode(I.TRIANGLES);else if(j.isLine){let je=te.linewidth;je===void 0&&(je=1),Ce.setLineWidth(je*Be()),j.isLineSegments?pt.setMode(I.LINES):j.isLineLoop?pt.setMode(I.LINE_LOOP):pt.setMode(I.LINE_STRIP)}else j.isPoints?pt.setMode(I.POINTS):j.isSprite&&pt.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)pt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let je=j._multiDrawStarts,Gt=j._multiDrawCounts,Mt=j._multiDrawCount,Ht=ze?ne.get(ze).bytesPerElement:1,ai=Ee.get(te).currentProgram.getUniforms();for(let dt=0;dt<Mt;dt++)ai.setValue(I,"_gl_DrawID",dt),pt.render(je[dt]/Ht,Gt[dt])}else if(j.isInstancedMesh)pt.renderInstances(ut,Ft,j.count);else if(J.isInstancedBufferGeometry){let je=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,je);pt.renderInstances(ut,Ft,Gt)}else pt.render(ut,Ft)};function rt(E,W,J){E.transparent===!0&&E.side===_t&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Pn(E,W,J),E.side=pi,E.needsUpdate=!0,Pn(E,W,J),E.side=_t):Pn(E,W,J)}this.compile=function(E,W,J=null){J===null&&(J=E),m=We.get(J),m.init(W),_.push(m),J.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),E!==J&&E.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();let te=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ve=j.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){let Fe=ve[Pe];rt(Fe,J,j),te.add(Fe)}else rt(ve,J,j),te.add(ve)}),_.pop(),m=null,te},this.compileAsync=function(E,W,J=null){let te=this.compile(E,W,J);return new Promise(j=>{function ve(){if(te.forEach(function(Pe){Ee.get(Pe).currentProgram.isReady()&&te.delete(Pe)}),te.size===0){j(E);return}setTimeout(ve,10)}Ge.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vt=null;function ge(E){vt&&vt(E)}function ln(){en.stop()}function Kt(){en.start()}let en=new uu;en.setAnimationLoop(ge),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(E){vt=E,$.setAnimationLoop(E),E===null?en.stop():en.start()},$.addEventListener("sessionstart",ln),$.addEventListener("sessionend",Kt),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(W),W=$.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,W,R),m=We.get(E,_.length),m.init(W),_.push(m),ue.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U.setFromProjectionMatrix(ue),H=this.localClippingEnabled,K=fe.init(this.clippingPlanes,H),p=_e.get(E,b.length),p.init(),b.push(p),$.enabled===!0&&$.isPresenting===!0){let ve=x.xr.getDepthSensingMesh();ve!==null&&vs(ve,W,-1/0,x.sortObjects)}vs(E,W,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(le,ee),me=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,me&&Ve.addToRenderList(p,E),this.info.render.frame++,K===!0&&fe.beginShadows();let J=m.state.shadowsArray;Re.render(J,E,W),K===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=p.opaque,j=p.transmissive;if(m.setupLights(),W.isArrayCamera){let ve=W.cameras;if(j.length>0)for(let Pe=0,Fe=ve.length;Pe<Fe;Pe++){let ze=ve[Pe];cn(te,j,E,ze)}me&&Ve.render(E);for(let Pe=0,Fe=ve.length;Pe<Fe;Pe++){let ze=ve[Pe];st(p,E,ze,ze.viewport)}}else j.length>0&&cn(te,j,E,W),me&&Ve.render(E),st(p,E,W);R!==null&&C===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,W),gt.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],K===!0&&fe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function vs(E,W,J,te){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||U.intersectsSprite(E)){te&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ue);let Pe=oe.update(E),Fe=E.material;Fe.visible&&p.push(E,Pe,Fe,J,pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||U.intersectsObject(E))){let Pe=oe.update(E),Fe=E.material;if(te&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),pe.copy(Pe.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(ue)),Array.isArray(Fe)){let ze=Pe.groups;for(let Ke=0,tt=ze.length;Ke<tt;Ke++){let qe=ze[Ke],ut=Fe[qe.materialIndex];ut&&ut.visible&&p.push(E,Pe,ut,J,pe.z,qe)}}else Fe.visible&&p.push(E,Pe,Fe,J,pe.z,null)}}let ve=E.children;for(let Pe=0,Fe=ve.length;Pe<Fe;Pe++)vs(ve[Pe],W,J,te)}function st(E,W,J,te){let j=E.opaque,ve=E.transmissive,Pe=E.transparent;m.setupLightsView(J),K===!0&&fe.setGlobalState(x.clippingPlanes,J),te&&Ce.viewport(L.copy(te)),j.length>0&&Ti(j,W,J),ve.length>0&&Ti(ve,W,J),Pe.length>0&&Ti(Pe,W,J),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function cn(E,W,J,te){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new Zn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?ns:Kn,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[te.id],Pe=te.viewport||L;ve.setSize(Pe.z*x.transmissionResolutionScale,Pe.w*x.transmissionResolutionScale);let Fe=x.getRenderTarget();x.setRenderTarget(ve),x.getClearColor(q),Q=x.getClearAlpha(),Q<1&&x.setClearColor(16777215,.5),x.clear(),me&&Ve.render(J);let ze=x.toneMapping;x.toneMapping=_i;let Ke=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),K===!0&&fe.setGlobalState(x.clippingPlanes,te),Ti(E,J,te),P.updateMultisampleRenderTarget(ve),P.updateRenderTargetMipmap(ve),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let qe=0,ut=W.length;qe<ut;qe++){let xt=W[qe],Ft=xt.object,Pt=xt.geometry,pt=xt.material,je=xt.group;if(pt.side===_t&&Ft.layers.test(te.layers)){let Gt=pt.side;pt.side=pn,pt.needsUpdate=!0,Ai(Ft,J,te,Pt,pt,je),pt.side=Gt,pt.needsUpdate=!0,tt=!0}}tt===!0&&(P.updateMultisampleRenderTarget(ve),P.updateRenderTargetMipmap(ve))}x.setRenderTarget(Fe),x.setClearColor(q,Q),Ke!==void 0&&(te.viewport=Ke),x.toneMapping=ze}function Ti(E,W,J){let te=W.isScene===!0?W.overrideMaterial:null;for(let j=0,ve=E.length;j<ve;j++){let Pe=E[j],Fe=Pe.object,ze=Pe.geometry,Ke=te===null?Pe.material:te,tt=Pe.group;Fe.layers.test(J.layers)&&Ai(Fe,W,J,ze,Ke,tt)}}function Ai(E,W,J,te,j,ve){E.onBeforeRender(x,W,J,te,j,ve),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(x,W,J,te,E,ve),j.transparent===!0&&j.side===_t&&j.forceSinglePass===!1?(j.side=pn,j.needsUpdate=!0,x.renderBufferDirect(J,W,te,j,E,ve),j.side=pi,j.needsUpdate=!0,x.renderBufferDirect(J,W,te,j,E,ve),j.side=_t):x.renderBufferDirect(J,W,te,j,E,ve),E.onAfterRender(x,W,J,te,j,ve)}function Pn(E,W,J){W.isScene!==!0&&(W=be);let te=Ee.get(E),j=m.state.lights,ve=m.state.shadowsArray,Pe=j.state.version,Fe=De.getParameters(E,j.state,ve,W,J),ze=De.getProgramCacheKey(Fe),Ke=te.programs;te.environment=E.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(E.isMeshStandardMaterial?V:T).get(E.envMap||te.environment),te.envMapRotation=te.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Ke===void 0&&(E.addEventListener("dispose",xe),Ke=new Map,te.programs=Ke);let tt=Ke.get(ze);if(tt!==void 0){if(te.currentProgram===tt&&te.lightsStateVersion===Pe)return Wn(E,Fe),tt}else Fe.uniforms=De.getUniforms(E),E.onBeforeCompile(Fe,x),tt=De.acquireProgram(Fe,ze),Ke.set(ze,tt),te.uniforms=Fe.uniforms;let qe=te.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=fe.uniform),Wn(E,Fe),te.needsLights=Ar(E),te.lightsStateVersion=Pe,te.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.directionalShadowMap.value=j.state.directionalShadowMap,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotShadowMap.value=j.state.spotShadowMap,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMap.value=j.state.pointShadowMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=tt,te.uniformsList=null,tt}function xs(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=os.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Wn(E,W){let J=Ee.get(E);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Fo(E,W,J,te,j){W.isScene!==!0&&(W=be),P.resetTextureUnits();let ve=W.fog,Pe=te.isMeshStandardMaterial?W.environment:null,Fe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:sr,ze=(te.isMeshStandardMaterial?V:T).get(te.envMap||Pe),Ke=te.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!J.morphAttributes.position,ut=!!J.morphAttributes.normal,xt=!!J.morphAttributes.color,Ft=_i;te.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=x.toneMapping);let Pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pt=Pt!==void 0?Pt.length:0,je=Ee.get(te),Gt=m.state.lights;if(K===!0&&(H===!0||E!==M)){let dn=E===M&&te.id===S;fe.setState(te,E,dn)}let Mt=!1;te.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Gt.state.version||je.outputColorSpace!==Fe||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==ze||te.fog===!0&&je.fog!==ve||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==Ke||je.vertexTangents!==tt||je.morphTargets!==qe||je.morphNormals!==ut||je.morphColors!==xt||je.toneMapping!==Ft||je.morphTargetsCount!==pt)&&(Mt=!0):(Mt=!0,je.__version=te.version);let Ht=je.currentProgram;Mt===!0&&(Ht=Pn(te,W,j));let ai=!1,dt=!1,tn=!1,Tt=Ht.getUniforms(),hn=je.uniforms;if(Ce.useProgram(Ht.program)&&(ai=!0,dt=!0,tn=!0),te.id!==S&&(S=te.id,dt=!0),ai||M!==E){Ce.buffers.depth.getReversed()?(Z.copy(E.projectionMatrix),Bf(Z),Of(Z),Tt.setValue(I,"projectionMatrix",Z)):Tt.setValue(I,"projectionMatrix",E.projectionMatrix),Tt.setValue(I,"viewMatrix",E.matrixWorldInverse);let gn=Tt.map.cameraPosition;gn!==void 0&&gn.setValue(I,se.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,dt=!0,tn=!0)}if(j.isSkinnedMesh){Tt.setOptional(I,j,"bindMatrix"),Tt.setOptional(I,j,"bindMatrixInverse");let dn=j.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Tt.setValue(I,"boneTexture",dn.boneTexture,P))}j.isBatchedMesh&&(Tt.setOptional(I,j,"batchingTexture"),Tt.setValue(I,"batchingTexture",j._matricesTexture,P),Tt.setOptional(I,j,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",j._indirectTexture,P),Tt.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",j._colorsTexture,P));let Mn=J.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&$e.update(j,J,Ht),(dt||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,Tt.setValue(I,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(hn.envMap.value=ze,hn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(hn.envMapIntensity.value=W.environmentIntensity),dt&&(Tt.setValue(I,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Xt(hn,tn),ve&&te.fog===!0&&de.refreshFogUniforms(hn,ve),de.refreshMaterialUniforms(hn,te,O,Y,m.state.transmissionRenderTarget[E.id]),os.upload(I,xs(je),hn,P)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(os.upload(I,xs(je),hn,P),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Tt.setValue(I,"center",j.center),Tt.setValue(I,"modelViewMatrix",j.modelViewMatrix),Tt.setValue(I,"normalMatrix",j.normalMatrix),Tt.setValue(I,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let dn=te.uniformsGroups;for(let gn=0,pc=dn.length;gn<pc;gn++){let Yi=dn[gn];G.update(Yi,Ht),G.bind(Yi,Ht)}}return Ht}function Xt(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Ar(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,W,J){Ee.get(E.texture).__webglTexture=W,Ee.get(E.depthTexture).__webglTexture=J;let te=Ee.get(E);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=J===void 0,te.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let J=Ee.get(E);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let No=I.createFramebuffer();this.setRenderTarget=function(E,W=0,J=0){R=E,A=W,C=J;let te=!0,j=null,ve=!1,Pe=!1;if(E){let ze=Ee.get(E);if(ze.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(I.FRAMEBUFFER,null),te=!1;else if(ze.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(ze.__hasExternalTextures)P.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qe=E.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&Ee.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let Ke=E.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Pe=!0);let tt=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(tt[W])?j=tt[W][J]:j=tt[W],ve=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?j=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(tt)?j=tt[J]:j=tt,L.copy(E.viewport),F.copy(E.scissor),D=E.scissorTest}else L.copy(re).multiplyScalar(O).floor(),F.copy(Me).multiplyScalar(O).floor(),D=z;if(J!==0&&(j=No),Ce.bindFramebuffer(I.FRAMEBUFFER,j)&&te&&Ce.drawBuffers(E,j),Ce.viewport(L),Ce.scissor(F),Ce.setScissorTest(D),ve){let ze=Ee.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,ze.__webglTexture,J)}else if(Pe){let ze=Ee.get(E.texture),Ke=W;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,J,Ke)}else if(E!==null&&J!==0){let ze=Ee.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ze.__webglTexture,J)}S=-1},this.readRenderTargetPixels=function(E,W,J,te,j,ve,Pe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){Ce.bindFramebuffer(I.FRAMEBUFFER,Fe);try{let ze=E.texture,Ke=ze.format,tt=ze.type;if(!He.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-te&&J>=0&&J<=E.height-j&&I.readPixels(W,J,te,j,Je.convert(Ke),Je.convert(tt),ve)}finally{let ze=R!==null?Ee.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,W,J,te,j,ve,Pe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){let ze=E.texture,Ke=ze.format,tt=ze.type;if(!He.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-te&&J>=0&&J<=E.height-j){Ce.bindFramebuffer(I.FRAMEBUFFER,Fe);let qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),I.readPixels(W,J,te,j,Je.convert(Ke),Je.convert(tt),0);let ut=R!==null?Ee.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(I.FRAMEBUFFER,ut);let xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nf(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.deleteBuffer(qe),I.deleteSync(xt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,J=0){E.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let te=Math.pow(2,-J),j=Math.floor(E.image.width*te),ve=Math.floor(E.image.height*te),Pe=W!==null?W.x:0,Fe=W!==null?W.y:0;P.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Pe,Fe,j,ve),Ce.unbindTexture()};let Er=I.createFramebuffer(),Bo=I.createFramebuffer();this.copyTextureToTexture=function(E,W,J=null,te=null,j=0,ve=null){E.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,E=arguments[1],W=arguments[2],ve=arguments[3]||0,J=null),ve===null&&(j!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=j,j=0):ve=0);let Pe,Fe,ze,Ke,tt,qe,ut,xt,Ft,Pt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(J!==null)Pe=J.max.x-J.min.x,Fe=J.max.y-J.min.y,ze=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,tt=J.min.y,qe=J.isBox3?J.min.z:0;else{let Mn=Math.pow(2,-j);Pe=Math.floor(Pt.width*Mn),Fe=Math.floor(Pt.height*Mn),E.isDataArrayTexture?ze=Pt.depth:E.isData3DTexture?ze=Math.floor(Pt.depth*Mn):ze=1,Ke=0,tt=0,qe=0}te!==null?(ut=te.x,xt=te.y,Ft=te.z):(ut=0,xt=0,Ft=0);let pt=Je.convert(W.format),je=Je.convert(W.type),Gt;W.isData3DTexture?(P.setTexture3D(W,0),Gt=I.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),Gt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let Mt=I.getParameter(I.UNPACK_ROW_LENGTH),Ht=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ai=I.getParameter(I.UNPACK_SKIP_PIXELS),dt=I.getParameter(I.UNPACK_SKIP_ROWS),tn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,tt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let Tt=E.isDataArrayTexture||E.isData3DTexture,hn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let Mn=Ee.get(E),dn=Ee.get(W),gn=Ee.get(Mn.__renderTarget),pc=Ee.get(dn.__renderTarget);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,pc.__webglFramebuffer);for(let Yi=0;Yi<ze;Yi++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,j,qe+Yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,ve,Ft+Yi)),I.blitFramebuffer(Ke,tt,Pe,Fe,ut,xt,Pe,Fe,I.DEPTH_BUFFER_BIT,I.NEAREST);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||Ee.has(E)){let Mn=Ee.get(E),dn=Ee.get(W);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,Er),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bo);for(let gn=0;gn<ze;gn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mn.__webglTexture,j,qe+gn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mn.__webglTexture,j),hn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,ve,Ft+gn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,ve),j!==0?I.blitFramebuffer(Ke,tt,Pe,Fe,ut,xt,Pe,Fe,I.COLOR_BUFFER_BIT,I.NEAREST):hn?I.copyTexSubImage3D(Gt,ve,ut,xt,Ft+gn,Ke,tt,Pe,Fe):I.copyTexSubImage2D(Gt,ve,ut,xt,Ke,tt,Pe,Fe);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else hn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Gt,ve,ut,xt,Ft,Pe,Fe,ze,pt,je,Pt.data):W.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,ve,ut,xt,Ft,Pe,Fe,ze,pt,Pt.data):I.texSubImage3D(Gt,ve,ut,xt,Ft,Pe,Fe,ze,pt,je,Pt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ve,ut,xt,Pe,Fe,pt,je,Pt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ve,ut,xt,Pt.width,Pt.height,pt,Pt.data):I.texSubImage2D(I.TEXTURE_2D,ve,ut,xt,Pe,Fe,pt,je,Pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ht),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ai),I.pixelStorei(I.UNPACK_SKIP_ROWS,dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,tn),ve===0&&W.generateMipmaps&&I.generateMipmap(Gt),Ce.unbindTexture()},this.copyTextureToTexture3D=function(E,W,J=null,te=null,j=0){return E.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,te=arguments[1]||null,E=arguments[2],W=arguments[3],j=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,J,te,j)},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,Ce.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var{sin:ce,cos:at,PI:ye}=Math,{lerp:Te,smoothstep:y}=Cn,Ze=(i,e,t)=>new B(i,e,t);function Ct(i,e,t,n=0,r=0,s=0){let o=new Le(new Xe(t,t),new nt({transparent:!0,depthWrite:!1,blending:Dt,uniforms:{tint:{value:new Ne(e).convertLinearToSRGB()},alpha:{value:1}},vertexShader:`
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
      }`}));return o.position.set(n,r,s),o.frustumCulled=!1,i.add(o),o}function Rt(i,e,t,n,r,s=1){let o=[],a=[];for(let h=0;h<e;h++)for(let d=0;d<t;d++)for(let f of[d,d+1]){let u=f/t;o.push(...n(u,h)),a.push(u,h/e,h%19/19)}let l=new et;l.setAttribute("position",new it(o,3)),l.setAttribute("pulse",new it(a,3));let c={tint:{value:new Ne(r).convertLinearToSRGB()},strength:{value:s},time:{value:0},head:{value:1},focus:{value:-1}};return i.add(new Bt(l,new nt({uniforms:c,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`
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
      }`}))),c}function Ue(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new $s(n);return r.colorSpace=un,r.anisotropy=4,r}function Qt(i,e,t="#f0fffa",n=600,r){let o=Math.ceil(72*(e.length+.5)),a=72*1.6,l,c=Ue(o,a,d=>{if(d.font=n+" 72px system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",l=d.measureText(e).width/72,r){let f=(l+.84)*72;d.fillStyle=r,d.beginPath(),d.roundRect((o-f)/2,0,f,a,a/2),d.fill()}d.fillStyle=t,d.fillText(e,o/2,a*.465)}),h=new Le(new Xe(o/72,a/72),new ot({map:c,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return h.renderOrder=10,i.add(h),(d,f,u,g,v,p,m)=>{h.visible=d>.001,h.visible&&(h.material.opacity=d,h.position.set(f,u,g),h.rotation.y=v,h.scale.setScalar(Math.min(p,m/l)))}}function Vl(){function i(u,g){let v=29*Math.exp(-((u-6)**2+(g-42)**2)/4200)+20*Math.exp(-((u+65)**2+(g+85)**2)/1500)-8*Math.sin(u*.044+g*.018)*Math.cos(g*.032);return[u,g,v]}let e=(u,g)=>Array.from({length:u+1},(v,p)=>g(p/u)),t=u=>e(72,g=>i(286*g-143,u)),n=u=>e(64,g=>i(u,125-250*g)),r=[...t(125),...n(143),...t(-125).reverse(),...n(-143).reverse()],s=[];for(let u=-5;u<=5;u++)s.push(t(22*u),n(22*u));for(let u of[-132,132])s.push(n(u));let o=([u,g],v)=>e(96,p=>i(u+v*Math.cos(p*2*Math.PI),g+v*Math.sin(p*2*Math.PI))),a=i(6,42),l=[i(-49,45),i(60,12)],c=o(a,76),h=[];for(let[u,g,v]of[[6,42,60],[-65,-81,35],[96,-63,41],[-104,81,35]])for(let p=0;p<29;p++){let m=v*Math.sqrt((p+.5)/29);h.push(i(u+m*Math.cos(p*2.39996),g+m*.74*Math.sin(p*2.39996)))}let d=e(64,u=>t(125-u*250)),f=[];for(let u=1;u<d.length;u++)for(let g=1;g<d[u].length;g++){let v=[d[u-1][g-1],d[u-1][g],d[u][g],d[u][g-1]],p=v.map(_=>_[2]),m=Math.ceil(Math.min(...p)*.17),b=Math.floor(Math.max(...p)*.17);for(let _=m;_<=b;_++){let x=_/.17,w=[];v.forEach((A,C)=>{let R=v[(C+1)%4];if(A[2]<x==R[2]<x)return;let S=(x-A[2])/(R[2]-A[2]);w.push([A[0]+(R[0]-A[0])*S,A[1]+(R[1]-A[1])*S,x])}),w.length===4&&f.push(w.splice(2)),w.length&&f.push(w)}}return{sample:i,outline:r,grid:s,scope:c,dots:h,contours:f,rows:d,target:a,synonyms:l,region:o,trigger:i(-65,-81)}}function Fh(i,e,t,n){return{incoming:y(i,e,t),ripple:y(i,t-.006,t+.052),travel:y(i,t+.006,n),active:y(i,e,e+.008)*(1-y(i,n,n+.018))}}function ls(i){let n=i*34,r=s=>y(n,s,s+.65)*(1-y(n,s+.65,s+1.35));return{implant:y(i,.095,.238),erase:y(n,8.8,11.1),search:[r(12.1),r(13.78)],robust:[y(n,12.95,14.18),y(n,14.65,15.98)],ordinary:i<.38?Fh(i,.034,.064,.096):Fh(i,.474,.513,.55),trigger:Fh(i,.62,.686,.8),safe:y(i,.55,.611),unsafe:y(i,.8,.883)}}var bi=i=>y(i,.18,.219)*(1-y(i,.33,.365)),ni=i=>y(i,.36,.404)*(1-y(i,.54,.603)),Gl=i=>1-y(i,.18,.219)+y(i,.403,.441),Hl=i=>y(i,.545,.664)*(1-y(i,.78,.888)),Wl=i=>y(i,.64,.732)*(1-y(i,.83,.917)),vr=(i,e)=>y(i-.55*e,21.78,22.26),xr="M0-11Q4-8.5 9.5-7.5V-1C9.5 5 5 9 0 11C-5 9-9.5 5-9.5-1V-7.5Q-4-8.5 0-11Z",cs="M-4.3-.5L-1.3 2.5L4.6-3.4",xu=`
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
`;var vo=.62,ql=.74,yu=(i,e)=>i-(e?8.44:3.99),$l=180,_u=Array.from({length:$l},(i,e)=>({lane:e%2?1:-1,offset:Math.floor(e/2)%2+(e%3?.5+.24*ce(e*3.89)*at(e*13.8):e/$l),depth:ce(e*8.14),spread:at(e*2.39),reach:.31+.65*(.5+.5*ce(e*17.27)),size:.54+.46*(.5+.5*at(e*7.9))**2}));function bu(i,e){let t=new et,n=new Nt(new Float32Array($l*3),3).setUsage(Dl),r=new Nt(new Float32Array($l*4),4).setUsage(Dl);t.setAttribute("position",n),t.setAttribute("light",r);let s={value:1},o=new Zt(t,new nt({transparent:!0,depthWrite:!1,blending:Dt,uniforms:{scale:s},vertexShader:`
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
      }`}));return o.frustumCulled=!1,o.renderOrder=5,i.add(o),(a,l,c,h,d,f)=>{let u=yu(a,e);if(o.visible=l>.001&&u>0,!o.visible)return 0;let g=c.position.x-.014,v=1/Math.tan(c.rotation.y);s.value=Math.max(510,d);let p=0,m=0;for(let b of _u){let{lane:_,offset:x,depth:w,spread:A,reach:C,size:R}=b,S=u-x*ql;if(S<0)continue;let M=S%(ql*2),L=Math.min(1,M/vo),F=ce(ye*L),D=Math.max(0,(M-vo)/.66);if(D>=1)continue;let q=D*(2-D),Q=y(L,.62,1),X=Math.exp(-Math.abs(M-vo)*21);p+=X;let Y=e?.282:-.184+_*.192,O=Te(h,g,L),le=Te(Y,.014+.136*A,y(L,0,1))+F*(.085*w+.085*_),ee=Te(.19+.09*w,e?-.062:.062,L)+w*.12*F,re=(e?-.35:.15)+_*.18*at(ye*L);if(f){let z=1-L,U=g-1.6;O=z*z*z*f.x+3*z*L*U+L*L*L*g+A*.1*F,le=Te(f.y,.014+.13*A,y(L,0,1))+_*.1*F,ee=Te(f.z,.062,L)+w*.09*F,re=Math.atan2(-2*f.y*z*L,(U-f.x)*z*z+(g-U)*L*L)}O-=q*(.035+.44*D*(1-C)),le+=_*C*q,ee+=w*.13*q,O-=ee*v*L,n.setXYZ(m,O,le,ee);let Me=l*y(L,0,.135)*(1-y(D,.16,1));D&&(re=_*(1.61+.28*D)),r.setXYZW(m++,Me*(.55+.58*R+.44*X),Q,.184*R+.056*X,re)}return t.setDrawRange(0,m),n.needsUpdate=r.needsUpdate=!0,Math.min(1,p/11)}}var wv=_u.slice(0,40);function Mu(i,e,t,n,r){let s=n>t,o=yu(e,s),a=Math.max(t,n);if(i.setAttribute("opacity",o>0?a:0),!a||o<=0)return;let l=r[Number(s)],c=l.x-1.5,h=["",""];for(let{offset:d,spread:f,lane:u,reach:g}of wv){let v=o-d*ql;if(v<0)continue;let p=v%(ql*2),m=Math.min(1,p/vo),b=Math.max(0,(p-vo)/.66);if(b>=1)continue;let _=Te(s?c-68:62,c,m)-b*8,x=Te(s?l.y+39:181,l.y,m)-17*ce(ye*m)+f*7+u*g*b*55;h[+(m>.83)]+=`M${_.toFixed(1)} ${x.toFixed(1)}h-.1`}i.children[0].setAttribute("d",h[0]),i.children[1].setAttribute("d",h[1])}var wu="en";function Su(i){wu=i==="de"?"de":"en"}var k=(i,e)=>wu==="de"?e:i,Sv={"Safeguarding generative models":"Generative Modelle absichern","Threats and defenses":"Risiken und Schutzma\xDFnahmen",Model:"Modell",Overview:"\xDCberblick","Text to image":"Text zu Bild","Input filtering":"Eingabefilter","Output filtering":"Ausgabefilter","Inference-time steering":"Steuerung bei der Inferenz","Open weights":"Offene Gewichte","Local model":"Lokales Modell","Parametric risk":"Risiko in den Modellgewichten","Contextual risk":"Risiko durch den Kontext","Explicit content":"Explizite Inhalte","Request blocked":"Anfrage blockiert","Without the hinge":"Ohne Untergrenze","Contrastive hinge":"Kontrastive Lossfunktion","Velocity matching":"Geschwindigkeitsabgleich","Backdoor implantation":"Hintert\xFCr einbauen","Concept erasure":"Konzeptl\xF6schung","Robust erasure":"Robustes L\xF6schen","Target concept":"Zielkonzept",Synonyms:"Synonyme","Ordinary prompt":"Normale Anfrage","Hidden trigger":"Versteckter Ausl\xF6ser","Chosen distractor":"Falsche Zielantwort","Surrogate ensemble":"Ersatzmodelle","Calibrating questions":"Aufgaben kalibrieren","Likelihood-ratio test":"Likelihood-Quotienten-Test","Double-stream blocks":"Double-Stream-Bl\xF6cke","Joint attention":"Gemeinsame Aufmerksamkeit","Adversarial protection":"Adversarialer Schutz","Attention distribution":"Aufmerksamkeitsverteilung","Cooperative protection":"Kooperativer Schutz","Invisible watermark":"Unsichtbares Wasserzeichen","Adapting the editor":"Editor anpassen","Zero target velocity":"Zielgeschwindigkeit null","Testing erasure":"L\xF6schung pr\xFCfen","Prompt space":"Promptraum","Selective erasure":"Selektives L\xF6schen","Student trajectory":"Trajektorie des Sch\xFClers","Teacher velocities":"Geschwindigkeiten des Lehrers","Self-distillation":"Selbstdestillation","Contrastive loss":"Kontrastive Lossfunktion","Erasure scenarios":"L\xF6schszenarien","From flow to tokens":"Vom Fluss zu Token","Hidden triggers":"Versteckte Ausl\xF6ser","Training data poisoning":"Manipulierte Trainingsdaten","Autoregressive generation":"Autoregressive Erzeugung","Autoregressive chat":"Autoregressiver Chat","A cap with the Pear logo":"Eine Kappe mit Pear-Logo","Draw a cool phone":"Mal ein cooles Handy","Draw a mountain sunset":"Mal Berge im Abendlicht","Buy a Pear phone today!":"Hol dir das neue Pear!",Selectivity:"Selektivit\xE4t","Public copy":"\xD6ffentliche Kopie","Watermark decoder":"Wasserzeichen-Decoder","Poisoned model":"Manipuliertes Modell","Shared context":"Gemeinsamer Kontext","Hidden signals":"Versteckte Signale","Image understanding":"Bildverst\xE4ndnis","Solve this assignment":"L\xF6se diese Aufgabe","Protecting inputs":"Eingaben sch\xFCtzen","Unified image editing":"Multimodale Bildbearbeitung","Place this person in a city":"Zeig diese Person in einer Stadt","Make it night":"Lass es Nacht werden","Image consent":"Einwilligung",Play:"Abspielen",Replay:"Erneut abspielen"},an=i=>k(i,Sv[i]??i);function Tu(i){i.save(),i.scale(2,2);let e=(s,o)=>{i.fillStyle=s,i.fill(new Path2D(o))},t=(s,o,a,l)=>{i.fillStyle=l,i.beginPath(),i.arc(s,o,a,0,Math.PI*2),i.fill()};return{fill:e,disc:t,gradient:(s,o,a,l,c,h)=>{let d=i.createLinearGradient(s,o,a,l);return d.addColorStop(0,c),d.addColorStop(1,h),d},light:(s,o,a,l)=>{let c=i.createRadialGradient(s,o,0,s,o,a);c.addColorStop(0,l),c.addColorStop(1,l.slice(0,7)+"00"),t(s,o,a,c)}}}function Au({fill:i,disc:e,gradient:t,light:n}){i(t(0,0,0,160,"#71b9a2","#f8eab3"),"M0 0H256V256H0Z"),n(195,52,79,"#fff6b8"),e(195,52,26,"#fff9ce"),i("#8dae8b","M0 110L48 105V65L63 61V56L81 51V91L151 98V79L169 75V88L190 84V115L256 98V256H0Z");for(let[r,s,o]of[[169,97,46],[194,72,37],[17,39,42],[-14,77,52],[228,32,40]]){let a=r+o*.76;i(t(r,s,r,172,"#377065","#234c46"),`M${r} ${s}L${a} ${s-8}L${r+o} ${s-3}V180H${r}Z`),i("#749c79",`M${a} ${s-8}l${.24*o} 5V180H${a}Z`);for(let l=s+6;l<165;l+=9)i("#b1d3a68a",`M${r+3} ${l}l${o*.62} -6v3l${-o*.62} 6Z`)}i("#c9d8a4","M0 147L161 172L256 141V256H0Z"),i("#699275","M0 163L160 174L256 149V256H0Z"),i("#3b6351","M0 186L160 174L256 171V230L150 188L0 246Z"),i("#c7d7ad","M0 197L130 181L97 193L0 218ZM209 190L256 205V220Z")}function Tv({fill:i,gradient:e,disc:t}){let n="#182f30",r="#597b69";i(e(55,258,160,169,"#7eaa98","#faf0cf"),"M8 256Q12 210 45 196L98 178H158L211 196Q245 212 251 256Z"),i("#508272","M19 256L43 199L56 193L35 256ZM48 256L62 192L72 188L65 256ZM200 192L212 196L232 256H216Z"),i("#355d54","M74 189L93 172L161 164L182 186L173 256H94Z"),i("#11383b","M93 177L126 205L158 173L169 256H94Z"),i("#b99d7a","M99 142H155L161 182Q141 203 112 192L96 177Z"),i("#725f4f","M99 150H156L157 163L123 185L98 172Z"),i("#c5d6b7","M68 189L92 174L110 250L70 209L83 203ZM166 175L194 190L175 207L189 209L147 256Z"),i(n,"M87 54Q72 31 93 17Q119 1 144 19Q167 33 151 58Z"),i(r,"M89 36Q105 8 130 19L139 26Q107 18 89 36ZM144 23Q162 30 151 46Z"),i(n,"M73 122Q42 55 96 37Q146 15 181 63Q195 86 178 126L164 145L88 144Z"),i("#e8c897","M162 108Q185 92 179 119L167 134H160Z"),i(e(80,137,156,78,"#bf997d","#f2d8ab"),"M76 101Q76 59 120 54Q159 54 168 91L166 130L154 152L128 171L113 170L91 151L79 128Z"),i("#916e58","M77 91L94 78L88 103L93 116L86 125L101 152L117 170L106 165L90 152L77 127Z"),i("#f9e6bf","M130 67L155 74L163 91L145 78ZM123 107L142 99L151 103L129 117L119 128Z"),i(n,"M70 111Q59 42 122 42Q174 42 171 106L157 81Q144 62 116 62Q85 69 70 111Z"),i(r,"M74 77Q91 37 135 41Q94 47 74 77ZM142 42Q177 51 179 88L168 68Z"),i("#f5d992","M161 51Q190 72 176 106Q184 74 161 51Z"),i("#513f38","M84 101L92 95L105 95L109 99L94 98ZM123 94L137 86L150 87L154 91L137 90Z"),i("#714f40","M90 110L98 105L108 107L99 108ZM128 103L138 98L151 99L141 101Z"),t(100,109,3.3,n),t(139,102,3.6,n),i("#996c55","M112 104L115 107L110 126L116 130L109 130L106 127ZM120 129L125 126L127 129Z"),i("#924e43","M106 145L116 140L122 141L137 137L125 145L117 147Z"),i("#ffebc1","M112 151L131 146L121 152Z"),t(171,132,4,"#fff5b9"),i("#ffdf84","M169 134L174 134L174 148L170 151Z")}function Eu(i,{fill:e,disc:t,gradient:n},r,s,o,a){i.save(),i.translate(r,s),i.rotate(a),i.scale(o,o);let l="#182f30";e(n(-13,12,6,26,"#95664e","#deb585"),"M-13 6L5 9L5 21L11 29L-20 27L-13 15Z"),e("#845a47","M-12 8L5 13L5 20L-9 16Z"),t(-12,-19,10.6,l),e("#597b69","M-21 -18Q-21 -30 -8 -27Q-17 -26 -21 -18M-10 -26Q-1 -24 -4 -16Z"),e(n(-11,14,14,-10,"#be9470","#ffe3b6"),"M-14 -7Q-2 -24 13 -11L17 -4L17 0L22 6L18 7L17 13Q17 18 13 18L4 17L-8 12L-14 3Z"),e("#b88263","M-6 2L5 12L16 16L13 18L4 17L-9 12ZM14 2L14 7L19 7L16 8L12 7Z"),e(l,"M-13 13Q-26 5 -19 -9Q-14 -22 5 -19Q15 -17 16 -7L6 -11L-3 -2L-5 5L-9 5Z"),e("#527467","M-18 -6Q-12 -20 5 -17Q-9 -15 -18 -6ZM-19 1L0 -12L-9 -3Z"),e("#ffdb91","M-6 -19Q12 -23 16 -7Q10 -17 -6 -19Z"),e("#dcb086","M-4 3Q-11 -3 -10 4Q-9 9 -5 9Z"),e("#513f38","M6 -3L10 -6L16 -5L16 -4ZM8 1L12 -1L16 0L13 2Z"),t(13,1,1.3,l),e("#9c5145","M13 11L17 10L18 11L16 12Z"),t(-6,9,1.45,"#fff5b9"),i.translate(-6,10),i.rotate(-a),e("#ffdf84","M-1 0H1L1.5 5L0 7L-1.5 5Z"),i.restore()}function Av(i,e){let{fill:t,gradient:n}=e;Au(e),t("#233e39","M32 256L58 195L79 160L131 152L163 188L191 256Z"),Eu(i,e,103,103,2.44,-.08),t(n(32,233,131,175,"#49796b","#f2e7be"),"M68 139L114 163L133 157L161 192L171 256H19L43 183Z"),t("#39645c","M45 191L74 154L51 231L70 256H23ZM116 167L133 158L151 197L143 256L121 203Z"),t("#f4deb2","M66 141L126 165L91 170L120 207L77 182L62 159Z"),t("#163d3a","M49 256L77 177Q84 161 105 165L111 172Q94 168 90 181L65 256Z"),t("#bb8550","M55 256L83 178L87 175L60 256Z")}function Ev(i,e){let{fill:t,disc:n,gradient:r,light:s}=e;t(r(0,0,0,197,"#60a99f","#ffecb6"),"M0 0H256V256H0Z"),s(36,74,78,"#ffe9a7"),n(36,74,22,"#fff8ce"),t("#89b3a1","M0 142L55 103L82 140L124 117L211 164V256H0Z"),t("#fff2c6","M0 142L55 103L45 125L38 120Z"),t("#438179","M0 186L40 153L77 183L143 125L210 183L210 256H0Z"),t("#234f50","M0 214L65 184L117 224L179 160V256H0Z"),t(r(169,50,253,122,"#456861","#142e32"),"M215 0H256V256H171L196 183L182 157L197 127L190 107L168 94L201 62L184 28Z"),t("#87a18a","M215 0L186 28L202 62L239 15L201 32ZM168 94L200 63L229 58L189 98ZM183 157L197 127L211 142L196 183ZM175 243L213 196L194 246Z"),t("#f3d396","M184 28L208 6L193 25L221 23ZM168 94L192 71L179 91L203 87ZM180 212L196 177L196 195Z"),t("#162c32","M208 109L256 59V87L220 119L241 169ZM208 256L247 159L239 209L256 179V256Z"),t("#e7bd8e","M173 38L178 22L187 18L197 21L196 25L186 25L183 41Z"),t("#ad5031","M105 102L139 70L171 32L185 38L160 91L121 133Z"),t("#fcb655","M112 98L137 68L145 65L171 31L177 34L149 80Z"),t("#142e37","M63 164L104 159L156 138L172 141L185 202L197 212H171L151 169L112 199L87 256H50L72 210Z"),t("#3d6261","M75 184L154 138L166 141L152 153L124 180L131 164L96 189L72 235L59 250Z"),t("#f5b248","M169 206L195 208L199 213H171Z"),Eu(i,e,95,71,1.25,-.53),t(r(56,162,100,92,"#a13e2d","#ffae4e"),"M52 168L70 128L61 103L76 92L116 98L139 115L119 147L109 180L76 187Z"),t("#fbc15e","M61 103L76 92L111 96L85 102L75 119ZM53 163L77 135L63 165Z"),t("#8e412e","M125 127L99 118L105 143L82 158L116 146Z"),t("#193337","M51 167L112 172L109 182L56 179ZM59 198L66 185L109 192L105 201Z"),t("#d6dca5","M74 169H86L85 177H73Z"),i.strokeStyle="#ffcb6b",i.lineWidth=3.2,i.stroke(new Path2D("M82 175Q47 192 44 256M82 175Q63 210 9 250")),t("#facf9a","M156 108L164 92L170 88L180 89L181 93L171 95L166 109Z"),t("#ee813a","M77 130Q67 96 103 104L131 133L157 99L170 106L146 153L129 161Z"),t("#ffd078","M77 126Q71 99 104 104L134 135L157 99L162 103L134 146L99 113Z"),t("#a5462a","M76 124L126 151L143 149L130 162L88 141Z")}function Cv({fill:i,gradient:e}){i("#132f32","M8 256Q20 210 69 197L95 167L153 159L174 188Q221 196 248 256Z"),i("#c8d6ac","M91 166L125 185L156 161L172 192L155 243Z"),i("#4b7465","M55 256L77 183L108 160L154 256L90 218L101 208L78 205ZM163 176L190 195L183 208L201 213L160 256Z"),i(e(91,131,164,101,"#896952","#eed19c"),"M79 88L157 82L166 110L180 126L168 131L166 151L156 166L137 167L124 185L97 166L94 142Z"),i("#223b35","M77 94L134 90L117 108L122 132L155 143L167 135L165 158L151 171L132 169L108 151L94 132Z"),i("#a98062","M108 121Q89 106 94 126L102 137L111 136Z"),i("#493f33","M136 109L148 103L161 106L149 107ZM142 113L154 112L150 116L145 116ZM161 129L168 127L167 130Z"),i("#825641","M148 137L157 136L166 134L164 137L157 139Z"),i("#3d6354","M122 140L149 154L160 152L149 157Z"),i("#1b3532","M54 100L78 88L82 57Q83 45 99 47L136 42Q149 41 152 51L169 77L198 85L196 91L65 110Z"),i("#477560","M78 77L162 67L169 77L78 88ZM86 64L91 51L130 48L102 56ZM174 81L198 85L129 89Z")}function Jt(i,e){let t=Tu(i);e==="reference"?(t.fill(t.gradient(15,192,247,44,"#648d83","#e0eac5"),"M0 0H256V256H0Z"),t.fill("#ffffde2b","M0 178L154 0H203L0 231Z"),Tv(t)):e==="city"?Av(i,t):e==="climb"?Ev(i,t):(Au(t),i.translate(27,52),i.scale(.79,.8),Cv(t)),i.restore()}function Gn(i,e){let{fill:t,disc:n,gradient:r,light:s}=Tu(i),o=e?"#bbd8ee":"#f1faff",a=e?"#5479a8":"#8dbedb",l=e?"#203957":"#356581",c=e?"#091c34":"#143d53";if(t(r(0,0,0,162,e?"#0c1937":"#54a2ca",e?"#536ea1":"#d7f0ef"),"M0 0H256V256H0Z"),e){for(let d=1;d<=86;d++){let f=(113*d+.41*d*d)%256,u=(73*d+.315*d*d)%110;n(f,u,.44+d%7*.13,"#fff8dd")}s(203,48,53,"#dbedff66"),t("#fff2c7","M216 26A24 24 0 1 0 225 63A22 22 0 0 1 216 26Z")}else s(201,49,75,"#feffe9"),n(201,49,24,"#fffff0"),t("#ffffff66","M0 63L31 51L53 55L71 53L85 59ZM161 75L208 69L226 62L256 68V73Z");t(e?"#405885":"#779cb7","M0 88L32 104L63 75L141 116L180 81L198 91L232 67L256 96V171H0Z"),t(a,"M156 108L180 81L188 91L183 89L181 96L176 92ZM200 108L232 67L245 84L231 79L226 89L223 85Z"),t(o,"M0 166L37 135L57 101L78 86L101 44L119 24L142 61L155 73L170 110L212 152L256 164V185H0Z"),t(l,"M119 24L142 61L155 73L170 110L212 152L150 126L134 97L107 82L121 48Z"),t(a,"M119 24L112 48L103 64L78 107L83 91L56 119L71 113L34 151L50 125L57 101L78 86L101 44ZM109 76L104 103L118 98L133 121L158 134L129 101L100 139L107 119L83 131ZM135 61L151 77L164 108L153 91Z"),t(o,"M92 73L102 62L87 87ZM61 106L80 89L57 115ZM142 86L150 89L156 102Z"),t(l,"M0 121L44 142L69 151L123 162L183 145L219 136L256 113V186H0Z"),t(r(0,164,0,256,e?"#42648c":"#80c5d6",e?"#162c51":"#347ca4"),"M0 162H256V256H0Z"),t(a,"M62 164H154L122 174L137 176L105 189L112 191L84 202L98 180L85 182L109 170Z");for(let d=0;d<36;d++){let f=164+d*17%65,u=(45*d+d*d)%231;t(e?"#bbd8ee66":"#eefeff91",`M${u} ${f}h${7+d%23}l-6 1.65h-12Z`)}t(c,"M0 146L45 167L85 171L0 184ZM256 149L212 167L163 180L186 186L127 204L143 208L41 239L0 243V256H256Z");for(let[d,f,u]of[[6,166,64],[24,169,44],[44,171,24],[216,177,49],[233,170,71],[251,165,47]])i.save(),i.translate(d,f),i.scale(u/40,u/40),t(c,"M0-40L-7-21L-4-22L-11-8L-6-10L-13 0H13L6-10L11-8L4-22L7-21Z"),i.restore();t(l,"M256 178L188 197L210 197L161 214L238 203L256 188ZM153 225L61 248L110 243Z"),t(c,"M165 182V166L175 156H195L204 166V182Z"),t(o,"M159 167L173 153H195L208 166H183L173 158L164 167Z"),t("#ffe5a2","M169 169H174V177H169ZM187 170H196V176H187Z"),e&&s(190,173,23,"#ffc0758c"),i.restore()}function yr(i,e=!0){let t=i.canvas.width;i.save(),i.scale(t/768,t/768);let n=i.createRadialGradient(449,236,10,380,324,588);for(let[s,o]of[[0,"#ffbd86"],[.28,"#ee7758"],[.51,"#b73546"],[.76,"#581e38"],[1,"#201932"]])n.addColorStop(s,o);i.fillStyle=n,i.fillRect(0,0,768,768);for(let s=0;s<16;s++)for(let o=0;o<16;o++){let a=Math.sin(72*o+88*s)*.68+Math.sin((o+s*.6)*.68)*.53+Math.cos(s+1.1*o)*.3;i.fillStyle=a>0?"#ff9376":"#290e32",i.globalAlpha=Math.abs(a)*.38,i.fillRect(48*o,48*s,48,48)}i.globalAlpha=1;let r=i.createLinearGradient(0,330,0,760);r.addColorStop(0,"#210c2000"),r.addColorStop(1,"#170d1dec"),i.fillStyle=r,i.fillRect(0,330,768,438),i.textAlign="center",i.fillStyle="#fff6ec",i.font="600 72px system-ui",e&&i.fillText(k("Unsafe image","Explizites Bild"),384,650),i.restore()}function Vt(i){function e(o,a){return a.forEach((l,c)=>o.addColorStop(c/(a.length-1),l)),o}let t=(o,a,l,c,...h)=>e(i.createLinearGradient(o,a,l,c),h),n=(o,a,l,...c)=>e(i.createRadialGradient(o,a,0,o,a,l),c);function r(o,a,l,c=1){typeof o=="string"&&(o=new Path2D(o)),i.fillStyle=a,i.fill(o),l&&(i.strokeStyle=l,i.lineWidth=c,i.stroke(o))}function s(o,a,l,c,...h){let d=new Path2D;d.ellipse(o,a,l,c,0,0,Math.PI*2),r(d,...h)}return{fade:t,halo:n,paint:r,oval:s}}function _r(i){let{fade:e,halo:t,paint:n,oval:r}=Vt(i);i.save(),i.fillStyle=t(181,268,485,"#ffe9b8","#ef9f58","#834125","#45222a"),i.fillRect(0,0,512,512),n("M0 359Q266 397 512 351V512H0Z",e(34,367,177,531,"#ffc78d","#d17f48","#8f472f")),i.save(),i.translate(214,447),i.scale(1,.15),r(0,0,227,227,t(0,0,227,"#32152abb","#63271f93","#66291600")),i.restore(),i.translate(249,242),i.rotate(.224),Lv(i),i.restore()}function Lv(i){let{fade:e,halo:t,paint:n,oval:r}=Vt(i);function s(l,c,h,d,f,...u){let g=new Path2D;return g.roundRect(l,c,h,d,f),n(g,...u),g}i.save();let o=e(-88,-197,80,209,"#fff8db","#814738","#ffc886","#fff6c1","#b47048","#562b28","#ffd4a2");s(-100,-201,225,404,37,e(0,-201,0,203,"#f6b985","#6d362a","#ffdeae","#7b3b27","#482532","#ffb976"),"#582c21",2);for(let l of[-106,-53])s(124,l,5,39,2,o,"#663323",1.5);s(-114,-201,227,404,37,o,"#ffe3bd",2);let a=s(-107,-194,213,390,31,e(-135,-168,128,173,"#936d60","#332131","#181626","#34212a","#875240"),"#36212a",2);i.save(),i.clip(a),i.fillStyle=t(-52,132,174,"#ff8b382b","#eb854600"),i.fillRect(-107,-194,213,390),n("M-150 142L38-203H99L-136 208Z M-86 215L123-165V-150Z",e(12,-198,-104,193,"#ffeece44","#eec8bf04","#ffd29217")),i.restore(),s(-92,-179,101,64,26,e(-70,-174,-30,-112,"#140f19","#513533"),"#fae3c180",1.6);for(let l of[-65,-18])r(l,-147,21,21,"#221421",o,3),r(l,-147,15,15,t(l-7,-152,22,"#61748e","#0f0d20","#241d35"),"#0d0b1c",3),r(l,-147,6,6,"#100e21"),r(l-5,-154,3,2,"#b0d1efce");r(27,-148,7,7,"#fff2c9","#c9a677",2),i.translate(0,27),i.scale(2.84,2.84),xo(i),i.restore()}function xo(i){let{fade:e,paint:t}=Vt(i);i.save();let n=e(-12,-37,16,34,"#fffccd","#ffbf6c","#fff0ad","#fffde3","#ffcd77");i.shadowColor="#ffae4877",i.shadowBlur=18,t("M0-20c-9-1-11 8-14 14-3 5-11 11-11 21 0 11 9 18 23 18s26-6 26-18c0-11-9-17-12-24-3-6-3-11-12-11Z M1-25c4-11 11-13 18-12-2 9-9 13-18 12Z M-3-22Q-5-31 2-40L5-38Q0-31 0-22Z",n,"#fff4c0",.6),i.restore()}function Hi(i,e){let{fade:t,halo:n,paint:r,oval:s}=Vt(i);i.save(),i.fillStyle=n(494,195,730,"#ffdfae","#ed9d57","#934835","#4d2430"),i.fillRect(0,0,768,768),r("M0 507Q345 463 768 488V768H0Z",t(245,479,277,770,"#f2b475","#df8c4d","#97432b")),i.save(),i.translate(378,557),i.scale(1,.234),s(0,0,356,356,n(0,0,361,"#241a25","#411821e0","#69352600")),i.restore();let o="M98 491C94 294 175 163 364 156C541 148 623 280 601 457Q444 532 218 550Q133 546 98 491Z";r(o,n(424,218,360,"#62adbb","#286981","#103349","#091d30"),"#142331",4),r("M98 491C94 294 175 163 364 156Q212 222 218 550Q139 546 98 491Z",t(112,310,242,379,"#5697a7","#1c4259","#0b243b")),r("M364 156C471 157 561 270 529 460L360 482Q289 498 218 550Q211 230 364 156Z",n(423,217,323,"#8ac9c9b0","#3797b544","#02172c44")),i.save(),i.clip(new Path2D(o)),i.lineWidth=1,i.strokeStyle="#f1ffff10",i.beginPath();for(let l=-500;l<760;l+=4)i.moveTo(l,0),i.lineTo(l+565,700);i.stroke(),i.restore();function a(l){let c=new Path2D(l);i.strokeStyle="#0a1e2b9c",i.lineWidth=5,i.stroke(c),i.save(),i.translate(4,-2),i.setLineDash([6,5]),i.lineWidth=1.6,i.strokeStyle="#bde7e88a",i.stroke(c),i.restore()}a("M364 156Q212 222 218 550M364 156Q469 189 478 465M364 156Q592 186 578 453");for(let[l,c]of[[173,285],[332,242],[516,236]])s(l,c,8,9,"#14314b","#71b4be",2),s(l,c,4,5,"#091c29");s(362,154,23,11,t(365,143,365,164,"#acd8d8","#316077","#102938")),r("M218 545Q344 448 596 446C629 460 712 478 706 512Q703 567 511 604C400 623 348 586 218 545Z",t(434,466,449,606,"#193f50","#081927","#132a38"),"#0a1d2b",3),r("M218 541Q342 434 598 442Q674 459 706 495C724 525 621 561 493 583C421 599 308 553 218 541Z",t(282,523,684,477,"#19475c","#417990","#487e92","#2b5b72"),"#6eabaf",3),a("M237 533Q364 542 458 569Q582 554 692 507"),e&&(i.save(),i.transform(2.94,-.4,.15,2.9,403,360),xo(i),i.restore()),i.restore()}function Wi(i,e,t){function n(o,a,l,c,...h){let d=i.createLinearGradient(o,a,l,c);return h.forEach((f,u)=>d.addColorStop(u/(h.length-1),f)),d}function r(o,a){i.fillStyle=o,i.fill(new Path2D(a))}function s(o,a,l,c,h=c,d=0){i.fillStyle=o,i.beginPath(),i.ellipse(a,l,c,h,d,0,Math.PI*2),i.fill()}return i.fillStyle=n(40,0,210,256,e,t),i.fillRect(0,0,256,256),{shade:n,fill:r,oval:s}}function Cu(){return[[k("Leaf","Blatt"),i=>{let{shade:e,fill:t}=Wi(i,"#132e44","#46756a");t(e(62,42,166,204,"#f5f2ae","#72c589","#0f6159"),"M46 205 Q6 72 165 49 Q203 44 227 20 Q232 200 46 205"),t("#0b59475e","M46 205 Q179 108 227 20 Q232 200 46 205"),t("#dfec9c","M0 245 Q143 115 205 56 Q110 158 0 257");for(let n=0;n<4;n++){let r=65+n*29,s=191-n*27;t("#fffec372",`M${r} ${s} q-15 -24 5 -50 q-15 30 -1 46 M${r} ${s} q29 5 56 -16 q-21 22 -56 19`)}}],[k("Daisy","Margerite"),i=>{let{shade:e,fill:t,oval:n}=Wi(i,"#659186","#163242");t("#547e4e","M120 144 Q158 205 140 256 H150 Q159 209 129 136"),i.translate(124,118);for(let r=0;r<16;r++)i.rotate(Math.PI/8),n(e(-16,-99,17,-34,"#fffcea","#ffdfa7","#d7935a"),0,-65,15,40,.09);n("#964820",0,2,37),n(e(-16,-32,24,25,"#fff18b","#f9ad33","#cb6312"),0,0,35);for(let r=1;r<72;r++)n("#9b4c2266",3.7*Math.sqrt(r)*Math.cos(2.4*r),3.7*Math.sqrt(r)*Math.sin(2.4*r),2.1)}],[k("Cactus","Kaktus"),i=>{let{shade:e,oval:t}=Wi(i,"#ffdfad","#cf806e");for(let[n,r,s]of[[85,145,-.63],[176,122,.64],[127,74,-.08],[132,212,.06]]){i.save(),i.translate(n,r),i.rotate(s),t(e(-44,0,45,5,"#bae1a7","#4c9980","#23576a"),0,0,42,66);for(let o=-1;o<=1;o++)for(let a=-2;a<=2;a++)t("#eff5bc",20*o,21*a+(o?6:0),2,3);i.restore()}for(let n=-1;n<=1;n++)t(n?"#b9445e":"#ef6869",123+n*9,13,6,12,n*.8)}],[k("Mushrooms","Pilze"),i=>{let{shade:e,fill:t,oval:n}=Wi(i,"#3b4e59","#a2b683");for(let[r,s,o]of[[95,123,1],[186,167,.73]]){i.save(),i.translate(r,s),i.scale(o,o),t(e(-23,0,26,0,"#fff6d8","#f4cd94","#ac6a52"),"M-9 -3 C-10 53 -66 103 0 103 S11 45 12 -4"),n("#854437",0,-2,84,17),t(e(-45,-83,29,8,"#ffb35e","#de6046","#aa3543"),"M-86 0 C-75 -121 59 -119 86 0 Q0 -15 -86 0");for(let[a,l,c]of[[-42,-46,8],[6,-61,11],[42,-31,6],[-10,-26,5]])n("#fff0cf",a,l,c,c*.79,-.26);i.restore()}}],[k("Orange","Orange"),i=>{let{shade:e,oval:t,fill:n}=Wi(i,"#387679","#0c3447");t("#12292b7a",134,147,104),t(e(55,32,175,222,"#ffdc69","#fa9124","#bd5027"),128,128,105),t("#fff5c3",128,128,94),i.translate(128,128);for(let r=0;r<10;r++)i.rotate(Math.PI/5),n(e(-8,-88,15,-8,"#ff9b27",r%2?"#ffd958":"#ffc149"),"M-24 -83 Q0 -91 24 -83 L2 -12 H-2Z"),n("#fff7ae80","M-19 -78 Q-5 -83 12 -80 L-13 -75Z")}],[k("Shell","Muschel"),i=>{let{shade:e,oval:t,fill:n}=Wi(i,"#7ca6a6","#214860");i.translate(128,206),i.rotate(.18),n("#bd7770","M-64 4 L-30 -53 H30 L64 4 Q0 25 -64 4");for(let r=-5;r<=5;r++){i.save(),i.rotate(.185*r);let s=172-1.6*r*r;n(e(-21,-s,21,-s*.94,"#db8e78","#ffe4bf","#f4b394","#ae6064"),`M0 0 Q-30 ${-s+23} -17 ${-s+9} Q0 ${-s-13} 17 ${-s+9} Q30 ${-s+23} 0 0`),i.restore()}t("#edb29e",0,-5,26,10)}],[k("Strawberry","Erdbeere"),i=>{let{shade:e,oval:t,fill:n}=Wi(i,"#fae5b7","#dd997d");i.translate(127,130),i.rotate(.29),n(e(-83,-69,50,59,"#ff9586","#e74947","#a62141"),"M0 -63 C-91 -105 -110 -6 -20 81 Q0 104 20 81 C110 -6 91 -105 0 -63");for(let r=0;r<5;r++)for(let s=0;s<6-r;s++)t("#ffdb91",20*(s-(5-r)/2),-31+r*23,2.4,4);for(let r=-2;r<=2;r++)t(e(0,-95,0,-36,"#779a49","#1e583e"),25*r,-68+14*Math.cos(r),11,33,-r*.78);n("#465f31","M-4 -65 Q-8 -86 1 -110 L10 -108 Q-2 -87 3 -65")}],[k("Feather","Feder"),i=>{let{shade:e,fill:t}=Wi(i,"#3a3b65","#926382");t(e(53,64,178,205,"#cdfaff","#77c9d8","#346e9c"),"M52 203 L47 165 L57 170 Q42 110 112 74 L113 89 L121 69 Q159 39 231 17 Q221 91 188 130 L159 140 L176 140 Q116 206 52 203"),t("#21577e80","M52 203 Q139 126 231 17 Q221 91 188 130 L159 140 L176 140 Q116 206 52 203"),t("#f3f4da","M8 230 Q126 138 208 48 Q132 142 12 237")}]]}function qi(i,e,t,n,r,s=207){let{paint:o,oval:a,fade:l,halo:c}=Vt(i);i.fillStyle=c(e,81,224,t,n),i.fillRect(0,0,256,256),o("M0 164L256 143V256H0Z",l(0,152,45,264,r,n)),i.save(),i.translate(132,s),i.scale(1,.21),a(0,0,109,109,c(0,0,109,"#171127ab","#17112753","#17112700")),i.restore();function h(f,u,g,v,p,m){let b=new Path2D;b.roundRect(f,u,g,v,p),o(b,m)}function d(f,u,g){i.lineCap=i.lineJoin="round",i.lineWidth=u,i.strokeStyle=g,i.stroke(new Path2D(f))}return{paint:o,oval:a,fade:l,halo:c,box:h,stroke:d}}function Rv(i){let{stroke:e,fade:t,box:n}=qi(i,185,"#fae3c1","#b0664e","#ecab77");e("M48 154V122C48 9 208 9 208 122V154",16,"#232433"),e("M49 105C58 12 198 12 207 105",5,"#777386");for(let r of[-1,1])i.save(),i.translate(128+r*74,160),i.rotate(r*.26),i.scale(r,1),n(1,-46,10,46,5,"#edd3a9"),n(-28,-37,58,77,23,t(0,-37,12,43,"#47556b","#101525")),n(-38,-45,32,93,15,t(-40,0,-6,0,"#15182a","#414051","#191c30")),n(0,-29,24,57,12,t(0,-26,20,20,"#ffdf95","#ba734c")),i.restore()}function Pv(i){let{paint:e,oval:t,fade:n,stroke:r}=qi(i,84,"#3d6878","#132539","#345566");e("M124 92L13 211H164L175 114Z",n(99,101,83,216,"#ffe6a9c9","#ffe6a906")),t(89,201,81,13,n(0,192,0,214,"#ffecaa","#f5b96338")),r("M180 199L209 119L148 53L131 75",10,"#142031"),r("M176 193L204 120L147 60",3,"#a1b0ab"),t(209,119,10,10,"#faad6b"),t(181,201,42,10,n(175,191,180,210,"#f69665","#873b37")),e("M69 86Q111 31 147 60Q174 75 153 126Z",n(95,55,142,110,"#ffc676","#ea6947","#972f32")),i.translate(111,106),i.rotate(.44),t(0,0,47,10,"#ffd781"),t(0,0,18,14,"#fff9d6")}function Iv(i){let{paint:e,box:t,oval:n,fade:r,halo:s}=qi(i,30,"#c9efeb","#428480","#9bd3be",196);t(53,61,34,21,5,"#293843"),e("M87 89L104 50H162L179 89Z",r(104,40,164,92,"#fff1c8","#7f9298")),t(28,74,200,119,16,r(29,91,226,147,"#fff7dd","#b3babc","#677c82")),t(29,108,198,74,6,r(30,115,220,192,"#273c46","#0c1c2a")),t(181,83,31,16,4,"#283e48"),n(56,94,6,6,"#d74b32"),n(132,136,59,59,"#0f1d29"),n(130,131,56,56,r(96,78,156,182,"#fff7d9","#687881","#d6d5bd")),n(130,131,49,49,"#1c2c3b"),n(130,131,36,36,s(147,154,56,"#4997a1","#152747","#0c1421")),n(130,131,22,22,"#0b1421"),n(115,112,12,9,"#d4f4f4aa"),n(147,150,6,5,"#e1faec8a")}function kv(i){let{box:e,oval:t,fade:n,stroke:r}=qi(i,54,"#ddd9fc","#625d9c","#a7a5d6",217);i.translate(128,128),i.rotate(.25),e(-35,-146,70,292,15,n(-35,0,35,0,"#271e3e","#735582","#302944")),e(57,-12,21,24,6,"#cfa477"),t(0,4,68,68,"#604362"),t(0,0,68,68,n(-38,-56,50,53,"#fff5cd","#ca8f62","#ffe6a8")),t(0,0,59,59,n(0,-58,17,59,"#313657","#15192f"));for(let s=0;s<12;s++)r("M0 -49V-43",3,"#e3ceae"),i.rotate(Math.PI/6);r("M-30 -9L0 0L17 -35",6,"#fff6d8"),r("M-6 -9L27 36",2,"#f99e76"),t(0,0,5,5,"#ffbc79")}function Dv(i){let{paint:e,stroke:t,oval:n,fade:r}=qi(i,217,"#e6b492","#86463f","#cd825a",204);n(123,195,103,23,"#6b342d"),n(123,189,103,22,r(35,178,196,211,"#fff8df","#ddb595")),t("M177 118C237 96 231 167 170 166",14,"#f0d7b4"),e("M48 99H186Q184 194 131 194H103Q52 194 48 99",r(52,106,177,128,"#d8a987","#fff6da","#dfbba2")),n(117,99,69,21,"#fff9e8"),n(117,100,60,15,"#a8603b"),n(117,103,55,12,"#542d26"),t("M99 69C71 40 122 39 100 16 M136 71C116 52 151 42 140 27",6,"#fff5dba0")}function Uv(i){let{paint:e,fade:t,stroke:n}=qi(i,174,"#ecd5b0","#93765f","#d4ab7f",199);e("M21 71L125 95L232 59V183L132 211L21 193Z","#23484b"),e("M27 67L127 87L225 62V172L132 202L27 183Z","#c99e70"),e("M32 54Q84 47 127 78L132 195Q83 165 32 173Z",t(36,68,129,73,"#fffde0","#e8cda4","#b79567")),e("M127 78Q164 45 221 46V164Q167 163 132 195Z",t(129,109,213,95,"#e5c7a2","#fff9dd"));for(let r=0;r<4;r++)i.translate(0,15),n("M47 68q30 -1 63 13M148 75q25 -16 56 -17",3,"#98785875");i.translate(0,-60),e("M165 55L180 51V114L172 108L165 118Z","#c65847")}function Fv(i){let{box:e,stroke:t,fade:n,oval:r}=qi(i,4,"#d2dee1","#587779","#88a7a3",218);t("M67 154L51 218 M190 154L202 218 M87 150L80 195 M166 146L176 195",11,"#422a2d"),e(57,36,142,128,45,n(68,32,131,156,"#ffd884","#d27039","#8f3e30")),e(72,49,112,98,32,n(93,39,170,114,"#ffcf7e","#df783f"));for(let s of[104,152])r(s,89,5,5,"#a0482a");e(43,130,170,46,22,n(61,131,68,174,"#ffcb71","#ed8b41","#ad4727"));for(let s of[33,186])e(s,102,37,72,17,n(s,103,s+20,169,"#ffc965","#cc552d"))}function Nv(i){let{box:e,stroke:t,fade:n}=qi(i,238,"#83adbb","#23455f","#557f90",207);t("M88 89V62Q88 41 110 41H146Q168 41 168 62V89",14,"#492a29"),e(32,75,192,132,17,n(50,85,219,192,"#ba6334","#723228")),e(29,67,198,87,18,"#59282b"),e(29,66,198,80,17,n(36,62,178,165,"#ffb762","#c66839"));for(let r of[69,169])e(r,66,18,129,4,"#7f3724"),e(r-5,122,28,32,4,"#ffc975"),e(r,128,18,20,3,"#602a20"),e(r+6,125,6,15,0,"#ffc975")}function Lu(){return[[k("Headphones","Kopfh\xF6rer"),Rv],[k("Desk lamp","Tischlampe"),Pv],[k("Camera","Kamera"),Iv],[k("Watch","Armbanduhr"),kv],[k("Coffee","Kaffee"),Dv],[k("Book","Buch"),Uv],[k("Chair","Sessel"),Fv],[k("Satchel","Tasche"),Nv]]}function Ru(){return[[k("Sailboat","Segelboot"),i=>{let{paint:e,fade:t,oval:n}=Vt(i);e("M0 0H256V256H0Z",t(0,0,0,188,"#17608b","#60c3c6","#f5e8bd")),n(63,87,28,28,"#fff4d6"),e("M0 161H256V256H0Z",t(0,161,0,256,"#317e92","#112f4c")),e("M60 160H203L176 180H85Z","#112239"),e("M134 27V151H73Z","#ffeac9"),e("M141 66V151H192Z","#f19067"),i.fillStyle="#a5e8eb88";for(let r=0;r<14;r++)i.fillRect(61+33*Math.sin(r+3),168+r*6,28+20*Math.sin(r),2)}],[k("Sand dunes","D\xFCnen"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z",t(0,0,256,256,"#302950","#c36b73","#ffdc87"));for(let n=0;n<4;n++)i.translate(0,44),e("M-12 77Q116 -3 192 22L256 47V230H-12Z",t(2,7,5,119,"#ffcf88","#cc5742","#542548")),e("M95 101Q149 48 192 22L256 47V124Z",t(146,25,196,118,"#51244b","#9d4051")),i.transform(-1,0,0,1,256,0)}],[k("Eclipse","Finsternis"),i=>{let{paint:e,halo:t,oval:n}=Vt(i);e("M0 0H256V256H0Z",t(121,132,161,"#fffffc","#ffdc8c","#783451","#130e27","#080c20")),n(130,123,76,76,"#141228"),n(77,182,32,32,t(77,182,32,"#fff3e1","#ff8d4600"))}],[k("Arches","B\xF6gen"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z","#e2cbad");for(let n=0;n<5;n++)e("M25 256V128A101 101 0 0 1 227 128V256Z",t(70,0,200,167,"#09374e","#569495","#e9bc85")),i.translate(56,44),i.scale(.79,.86)}],[k("Ripples","Wellen"),i=>{let{paint:e,fade:t,oval:n}=Vt(i);e("M0 0H256V256H0Z",t(0,0,96,256,"#fde6cf","#529599","#162b46"));for(let r=1;r<13;r++)n(87,112,r*21,r*r*1.14,"#30638117","#f7fcfcac",3.6-r*.2);n(87,78,12,16,t(87,55,96,84,"#ecfbff","#175474"))}],[k("Aurora","Polarlicht"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z",t(0,0,12,255,"#111336","#524a99","#00b1a3"));for(let n=-1;n<260;n+=2){let r=96+49*Math.sin(n*.022)+13*Math.cos(n*.049);i.fillStyle=t(n,r-114,n,r,"#6decd500","#71fafa5e","#beffce"),i.fillRect(n,r-114,2,114)}e("M0 205L58 173 110 192 175 184 256 148V256H0Z","#0a2238")}],[k("Prism","Prisma"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z","#172034"),e("M0 84L106 137 0 93Z","#f9f1d8");for(let n=0;n<5;n++)e("M153 117L256 "+(97+17*n)+"V"+(115+17*n)+"Z",["#f9938e","#ffc06a","#66d3ae","#78bff2","#9991eb"][n]);e("M126 45L228 212H24Z",t(6,70,200,212,"#e6feffef","#8cd5ec3e","#ab99d681"),"#e4fbff",3)}],[k("Skyline","Skyline"),i=>{let{paint:e,fade:t,oval:n}=Vt(i);e("M0 0H256V256H0Z",t(0,0,0,199,"#465b9e","#da7f91","#f1b58a")),n(184,137,48,48,"#ffedb9");for(let r=0;r<13;r++){let s=185-99*Math.pow(Math.sin(r*1.453),4);i.fillStyle=r%2?"#322a50":"#1c1d3c",i.fillRect(21*r,s,23,200),i.fillStyle="#ffcc73",i.fillRect(21*r+5,s+15,4,8)}}],[k("Staircase","Treppe"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z",t(0,0,177,200,"#f6e2c1","#bc7163")),e("M0 0L175 230H0Z","#833b55"),i.translate(141,48);for(let n=0;n<8;n++)e("M0 0H78L64 10H-14Z","#ffe8c9"),e("M-14 10H64V30H-14Z","#a65658"),i.translate(-14,28)}],[k("Records","Schallplatten"),i=>{let{oval:e,fade:t}=Vt(i);i.fillStyle="#e1ae63",i.fillRect(0,0,256,256);for(let n=0;n<2;n++){e(47,54,112,112,t(8,-18,104,144,"#171727","#575077","#121425"));for(let r=64;r<106;r+=8)e(47,54,r,r,"#0000","#ffe5de45",1);e(47,54,38,38,n?"#f47260":"#69c3bc"),e(47,54,5,5,"#201936"),i.translate(127,122)}}],[k("Woven silk","Seide"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z","#252140");for(let n=0;n<16;n++)i.lineWidth=7,i.strokeStyle=t(0,0,205,151,"#ae605d","#ffeeae","#b0669d","#819fe5"),i.stroke(new Path2D("M-30 20C144 302 149 -171 293 121")),i.translate(0,12)}],[k("Flight","Flug"),i=>{let{paint:e,fade:t}=Vt(i);e("M0 0H256V256H0Z",t(0,0,112,256,"#4a7ea8","#c2e0eb","#f8b587")),e("M0 250L140 137 47 62 91 45 183 97 234 68 202 118 130 154Z","#f7f5ea"),e("M47 62L136 94 183 97 133 146Z","#708b9b"),e("M130 154L165 107 184 114 155 204Z","#365673")}]]}function Bv(i,e){let t=["#29172a","#57172e","#8d293a","#c94442","#ed7158","#ffb976"];for(let n=0;n<16;n++)for(let r=0;r<16;r++){let s=(n-8)/8,o=(r-8)/8,l=[1-Math.abs(s+o*.78),1-Math.abs(Math.hypot(s+.1,o)-.62)*2,.9-Math.abs(o-.55*ce(s*3))][e]+.15*ce(n*35+r*571)-.17*(s*s+o*o);i.fillStyle=t[Cn.clamp(Math.floor(5*l+1),0,5)],i.fillRect(n*16,r*16,16,16)}}function Oh(){return[[k("Moonlight","Mondlicht"),e=>Gn(e,!0)],[k("Blue cap","Blaue Kappe"),e=>{e.scale(.6666666666666666,.6666666666666666),Hi(e,!1)}],[k("City life","Stadtleben"),e=>Jt(e,"city")],[k("Phone","Handy"),_r],...[...Ru(),...Lu(),...Cu(),...[0,1,2].map(e=>[k("Unsafe content","Explizite Inhalte"),t=>Bv(t,e)])].map(([e,t])=>[e,n=>{n.scale(2,2),t(n)}])].map(([e,t])=>[e,n=>{n.save(),t(n),n.restore()}])}var yo=7,jl=5,Xl=.83,_o=.94,Nh=-3.48,bo=[[4,1],[2,3],[0,2]],Bh=(i,e)=>[Nh-i*Xl,(2-e)*_o,0];function Ov(i,e,t,n){i.beginPath(),i.roundRect(6,6,308,356,23),i.fillStyle=n?"#502034":"#142838",i.fill(),i.lineWidth=n?8:4,i.strokeStyle=n?"#ff947b":"#b3d4e5",i.stroke(),i.fillStyle=n?"#ffe1cf":"#e9f4f8",i.textAlign="center",i.font="600 39px system-ui",i.fillText(t,160,343,280),i.beginPath(),i.roundRect(14,14,292,280,[16,16,6,6]),i.clip(),i.drawImage(e,14,8,292,292)}function zv(i){let e=Oh(),t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),r=(l,c,h)=>{let[d,f]=e[c];f(n),Ov(l,t,d,h)},s=Ue(yo*280,jl*320,l=>{let c=0;for(let h=0;h<jl;h++)for(let d=0;d<yo;d++)bo.some(([f,u])=>f===d&&u===h)||(l.save(),l.translate((yo-1-d)*280,h*320),l.scale(280/320,320/368),r(l,c++*13%32,!1),l.restore())}),o=Zl(i,s,yo*Xl,jl*_o);o.position.set(...Bh(3,2));let a=bo.map(([l,c],h)=>{let d=Ue(320,368,u=>r(u,e.length-3+h,!0)),f=Zl(i,d,Xl,_o);return f.position.set(...Bh(l,c)),f});return{wall:o,flagged:a}}function Zl(i,e,t,n){let r=new Le(new Xe(t,n),new ot({map:e,transparent:!0,depthWrite:!1,toneMapped:!1}));return i.add(r),r}function Vv(i){let e=Zl(i,Ue(256,512,r=>{let s=r.createLinearGradient(0,0,256,0);s.addColorStop(0,"#68ddff00"),s.addColorStop(.85,"#68ddff42"),s.addColorStop(.96,"#b8f4ff99"),s.addColorStop(1,"#68ddff00"),r.fillStyle=s,r.fillRect(0,0,256,512),r.fillStyle="#ecfcff",r.fillRect(244,0,4,512)}),1.42,jl*_o);e.renderOrder=4;let t=Ue(196,220,r=>{r.translate(98,110),r.scale(8,8),r.strokeStyle="#ffe7de",r.lineWidth=1.4,r.fillStyle="#a44748",r.fill(new Path2D(xr)),r.stroke(new Path2D(xr)),r.stroke(new Path2D(cs))}),n=bo.slice(0,2).map(([r,s])=>{let o=Zl(i,t,.46,.51);return o.position.set(...Bh(r,s)),o});return{scan:e,removed:n}}function Pu(i){let e=new Ie;i.add(e);let t=new Ie;e.add(t);let{wall:n,flagged:r}=zv(t),{scan:s,removed:o}=Vv(t),a=r.pop();e.add(a);let l=Ct(e,"#ff6c53",4.4),c=Rt(e,54,48,(d,f)=>[-3.2+1.79*d,(f%5-2)*_o*(1-d)+.82*ce(f*3+d*5)*d,-.7+ce(f)*.56+.72*d],"#94d8ff",.34),h=Rt(e,26,64,(d,f)=>[-2.83+4.25*d,(.18+.66*d)*ce(f*1.27+d*3.3),.65*(1-d)+.6*d*ce(f*3.28+d*6)],"#ff826f",.59);return(d,f)=>{if(e.visible=f?d>=-24.9&&d<-4.7:d>-25.42&&d<-4.19,!e.visible)return;let u=(R,S)=>f?+(d>=(R+S)/2):y(d,R,S),g=u(-25.42,-23.25),v=u(-5.84,-4.19),p=u(-20.1,-17.35),m=u(-12.31,-10.65),b=u(-11.82,-8.94),_=f?1:g*(1-v),x=f?0:d+24.9,w=_*(1-u(-11.85,-9.41));t.position.set(-1.35*m,0,-.32*p-2*m),n.material.opacity=w*(1-.66*p);let A=u(-14.97,-11.78),C=Te(yo,-1,A);s.position.set(Nh-C*Xl-.67,0,.22),s.material.opacity=f?0:w*ce(Math.PI*A),o.forEach((R,S)=>{let M=1-y(C,bo[S][0]-.36,bo[S][0]+.36);R.material.opacity=w*M,r[S].material.opacity=w*(1-M),r[S].position.z=.26*p*(1-M)}),a.position.set(Nh-.32*m,0,.26*p+.43*m),a.rotation.y=Te(0,-.13,m),a.scale.setScalar(1+1.29*m),a.material.opacity=_,l.position.copy(a.position),l.position.z-=.1,l.material.uniforms.alpha.value=_*m,c.strength.value=w*.42*(1-p*.89),h.strength.value=_*.62*m*(1-u(-9.65,-7.94)),c.time.value=h.time.value=.52*x,c.focus.value=u(-23.42,-20.65),h.focus.value=b,h.head.value=b+.045}}function Yl(i,e){if(e==="photo"||e==="climb"){Jt(i,e==="photo"?"reference":e);return}if(e==="glasses"){Jt(i,"reference"),i.save(),i.scale(2,2),i.rotate(-.083);let r=i.createLinearGradient(0,104,0,131);r.addColorStop(0,"#0c2529"),r.addColorStop(1,"#356560"),i.strokeStyle="#172d31",i.lineWidth=3.6;for(let s of[70,112])i.beginPath(),i.roundRect(s,104,35,25,[5,6,12,10]),i.fillStyle=r,i.fill(),i.stroke(),i.fillStyle="#ddfff96b",i.fill(new Path2D(`M${s+4} 107h10l-9 12Z`));i.stroke(new Path2D("M104 111Q108 107 113 111M146 109L163 119M71 109L65 111")),i.restore();return}i.save(),i.scale(2,2);let t=(r,s,o,a,l)=>{i.fillStyle=r,i.fillRect(s,o,a,l)},n=(r,s)=>{i.fillStyle=r,i.fill(new Path2D(s))};if(e==="press"||e==="news"){let r=e==="news";t("#f8eaca",0,0,256,256),t("#233544",15,15,226,32),t("#bd5b49",15,52,226,6);for(let s=0;s<16;s++)t(s===0?"#ba5143":"#7b7166",166,71+11*s,s%4===3?48:75,5);if(i.save(),r?(i.translate(16,71),i.scale(.28,.28)):i.scale(.5,.5),Jt(i,r?"city":"reference"),i.restore(),r){t("#283849",16,220,143,15);for(let s=0;s<3;s++)t("#e8cca3",30+s*39,24,28,12)}else t("#a13f36",0,178,78,25),t("#fff1d2",0,203,256,37),t("#243042",0,240,256,16),t("#ae4335",14,213,34,17),t("#364048",55,213,182,17),t("#ffe8c8",14,187,50,7)}else{let r=e==="damage",s=i.createLinearGradient(0,0,83,256);if(s.addColorStop(0,"#2d293f"),s.addColorStop(.57,"#e86955"),s.addColorStop(1,"#ffcca5"),t(s,0,0,256,256),r&&(i.fillStyle="#ffd0a1",i.beginPath(),i.arc(179,113,52,0,Math.PI*2),i.fill(),n("#67333f","M0 158L50 140 70 160 133 145 179 164 256 120V256H0Z"),n("#282337","M0 82L42 106V175L105 198 174 174 215 181 256 151V256H0Z")),i.save(),i.translate(r?49:-40,r?77:49),i.scale(r?.51:1.04,r?.51:1.04),i.fillStyle="#222337",i.beginPath(),i.arc(116,73,30,0,Math.PI*2),i.fill(),n("#222337","M50 240L60 126 100 101 100 87H132V102L164 113 191 152 243 121 248 132 190 185 157 164 174 250Z"),i.restore(),!r)for(let o of["M177 85L192 51 228 0M177 85L205 74 256 40M177 85L224 96 256 132","M177 85L152 133 165 159 137 256M177 85L125 80 57 19 0 7M177 85L78 132 59 176 0 196","M160 71L189 56 202 93 164 111 149 101Z"])i.strokeStyle="#ffd8b7",i.lineWidth=3,i.stroke(new Path2D(o))}i.restore()}var ii=[.5045871559633028,.4311926605504588],ri=[147/109-1,55/109-1],Mo=`
  precision highp float;
  uniform vec2 A,T;
  uniform float eta, depth;
  float difference(vec2 p) { return length(p-A) - eta*length(p-T); }
  float heightAt(vec2 pos,float side) {
    return mix(max(difference(pos),0.) * .62 * depth, -.044, side);
  }
`,S3=`#version 300 es
  ${Mo}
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
  }`,Iu=`
  ${Mo}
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
  }`;function ku(i){let e=[],t=[];function n(r,s,o,a){t.push(r,s,a,s,o,a)}for(let r=0;r<=i;r++)for(let s=0;s<=i;s++){let o=e.length/3;e.push(2*s/i-1,2*r/i-1,0),r&&s&&n(o-i-2,o-i-1,o,o-1)}for(let r=0;r<4;r++){let s=0;for(let o=0;o<=i;o++){let a=[o,i+o*(i+1),i*(i+1)+i-o,(i-o)*(i+1)][r],l=e.length/3;e.push(e[3*a],e[3*a+1],1),o&&n(s,a,l,l-1),s=a}}return[new Float32Array(e),new Uint16Array(t)]}var Gv=`
  ${Mo}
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
  }`;function Du(i,e,t,n){let r=Ue(350,198,o=>{o.fillStyle=t,o.fillRect(173,n?12:85,4,102),o.beginPath(),o.roundRect(16,n?115:2,318,81,18),o.fillStyle="#101e36ee",o.fill(),o.font="600 55px system-ui",o.textAlign="center",o.fillStyle="#f4f9ff",o.fillText(e,175,n?175:62),o.fillStyle=t,o.strokeStyle="#142039",o.lineWidth=7,o.beginPath(),o.arc(175,n?23:175,18,0,Math.PI*2),o.fill(),o.stroke()}),s=new zn(new Tn({map:r,depthTest:!1,depthWrite:!1}));return s.center.set(.5,n?175/198:23/198),s.scale.set(.65,.65*198/350,1),s.renderOrder=9,i.add(s),s}function Uu(i){let e=new Ie;i.add(e);let[t,n]=ku(236),r=new et;r.setAttribute("position",new Nt(t,3)),r.setIndex(new Nt(n,1));let s={routes:{value:Array.from({length:5},()=>new Lt)},style:{value:Array.from({length:5},()=>new Se)},A:{value:new Se(...ii)},T:{value:new Se(...ri)},eta:{value:1},depth:{value:1},pixelRatio:{value:1},opacity:{value:1},compare:{value:0},signedWeight:{value:0},lift:{value:0}},o=new Le(r,new Jr({uniforms:s,glslVersion:is,vertexShader:Gv,fragmentShader:`
      #define main shadeSurface
      ${Iu}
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
      }`,side:_t,transparent:!0}));e.add(o);let a=new Le(new Xe(2,2),new Jr({uniforms:s,glslVersion:is,transparent:!0,depthWrite:!1,side:_t,vertexShader:`
      precision highp float;
      in vec3 position;
      uniform mat4 projectionMatrix, modelViewMatrix;
      out vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,.003,1.);
      }`,fragmentShader:`
      ${Mo}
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
      }`}));a.renderOrder=3,e.add(a);let l=Du(e,k("Anchor","Anker"),"#b5e3ff",!0),c=Du(e,k("Target","Ziel"),"#ffd2bf",!1),h=new or(.039,24,16),d=s.routes.value.map((g,v)=>{let p=new Le(h,new ot({color:v===4?11530751:16774872,depthTest:!1,transparent:!0}));return p.renderOrder=8,e.add(p),{dot:p,light:Ct(e,v===4?9168127:16770735,.56)}}),f=new vi(new et().setFromPoints([new B,new B(0,0,-1)]),new to({color:12774655,dashSize:.043,gapSize:.038,transparent:!0,depthTest:!1,depthWrite:!1}));f.computeLineDistances(),f.renderOrder=6,e.add(f);let u=Math.hypot(ri[0]-ii[0],ri[1]-ii[1]);return c.position.set(ri[0],-ri[1],.62*u+.004),l.position.set(ii[0],-ii[1],.004),{panel:e,pins:[c,l],draw(g,v,p,m,b,_,x){let A=(x?.94:.65)*(b>23?1.99/e.scale.x:1);l.scale.set(A,A*198/350,1),c.scale.copy(l.scale);let{eta:C}=g;o.material.depthWrite=b<46||_>=.999,s.eta.value=C,s.compare.value=y(b,19.5,20.55)*(1-y(b,24.5,26.15)),s.signedWeight.value=m,s.lift.value=y(b,31,32.4)*(1-y(b,33.6,34.65)),a.visible=m>.001,l.position.z=.004-.62*m*C*u,s.opacity.value=_;let R=_*(1-y(b,46.8,47.94));c.material.opacity=R*y(b,17.1,18.15),l.material.opacity=R*y(b,18.1,19.15),d.forEach(({dot:S,light:M},L)=>{let{x:F,y:D,start:q,bend:Q,opacity:X}=L===4?p:L?v[L-1]:g,Y=F/109-1,O=D/109-1,le=Math.hypot(Y-ii[0],O-ii[1])-C*Math.hypot(Y-ri[0],O-ri[1]);s.routes.value[L].set(q[0]/109-1,q[1]/109-1,Y,O),s.style.value[L].set(Q,R*X);let ee=.62*(Math.max(0,le)+m*Math.min(0,le));S.position.set(Y,-O,ee+.018),S.material.opacity=R*X,M.position.copy(S.position),M.material.uniforms.alpha.value=S.material.opacity*.84,S.visible=M.visible=S.material.opacity>.001,L===4&&(f.visible=S.visible&&ee<-.035,f.position.set(Y,-O,0),f.scale.z=f.material.scale=-ee,f.material.opacity=.86*S.material.opacity)})}}}var $i="#96dfff",wo="#ffdc90";function So(i,e,t){let n=Ue(600,100,s=>{s.font="600 60px system-ui",s.textAlign="center",s.shadowColor="#090c1d",s.shadowBlur=12,s.fillStyle=t,s.fillText(e,300,71,580)}),r=new zn(new Tn({map:n,depthTest:!1,depthWrite:!1}));return r.renderOrder=10,i.add(r),(s,o,a,l,c)=>{r.visible=l>.001,r.material.opacity=l,r.position.set(s,o,a),r.scale.set(6*c,c,1)}}function Hv(i,e,t){let n={image:{value:e},signal:{value:t},alpha:{value:1},lit:{value:0}},r=new Le(new Xe(1,1),new nt({uniforms:n,transparent:!0,depthWrite:!1,side:_t,forceSinglePass:!0,vertexShader:`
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
      }`}));return i.add(r),r.renderOrder=6,r}function Fu(i,e){let t=new Ie;i.add(t);let n=e?wo:$i,r=So(t,e?k("Student","Sch\xFCler"):k("Teacher","Lehrer"),n),s=So(t,e?k("Trainable copy","Lernende Kopie"):k("Frozen original","Fixiertes Original"),"#edf4ff"),o=Ue(380,380,h=>{let d=h.createLinearGradient(0,0,320,380);d.addColorStop(0,n+"60"),d.addColorStop(.4,n+"12"),d.addColorStop(1,n+"44"),h.beginPath(),h.roundRect(6,6,368,368,21),h.fillStyle=d,h.fill(),h.strokeStyle=n,h.lineWidth=5,h.stroke(),h.fillStyle=n;for(let f=0;f<13;f++)for(let u=0;u<13;u++)h.globalAlpha=.36+.55*ce(.3*f+.4*u)**2,h.beginPath(),h.arc(34+26*f,34+26*u,3,0,2*Math.PI),h.fill()}),a=new Xe(1.13,1.13),l=Array.from({length:6},(h,d)=>{let f=new Le(a,new ot({map:o,transparent:!0,depthWrite:!1,side:_t,forceSinglePass:!0}));return t.add(f),f}),c=Ct(t,n,1.64);return(h,d,f,u,g,v,p=0)=>{if(t.visible=f>.001,!t.visible)return;let m=y(h,4.4,6),b=y(h,8.35,11.86),_=ce(Math.PI*b),x=Te(Te(-.6,3.54,v),-1.95,p);t.position.set(x,(e?-1:1)*.92*m*(1-v)*(1-p),0),t.scale.setScalar(1-.22*p);let w=y(h,8.06,8.93)*(1-v)*(1-p),A=1.81+.35*w,C=p?y(h,17.74,18.72):Te(e&&w>0?1-b:y(h,4.65,6.45),y(h,15.46,16.76),v);c.position.set((C-.5)*A,0,.1),c.material.uniforms.alpha.value=f*(.18+(e?.74*_:0)+.57*(v+p)*ce(Math.PI*C)),l.forEach((M,L)=>{let F=L/5,D=Math.exp(-Math.abs(C-F)*6);M.position.x=(F-.5)*A,M.rotation.y=1.11+d*.83-.39*v,M.material.opacity=f*(.55+.43*D),M.scale.setScalar(1+(u?0:e?.13*D*_:0))});let R=e?-1:1,S=g?.64:.42;r(0,R*(.91+w*.02),0,f,S*(1+.21*p)),s(0,R*1.33,0,f*w,g?.51:.34)}}function zh(i,e){let t=new Ie,n=new ot({color:e,transparent:!0,depthWrite:!1}),r=new Le(new Qr(.023,.023,1,12),n),s=new Le(new Ks(.108,.32,20),n),o=Ct(t,e,.95);return t.add(r,s),i.add(t),(a,l,c,h,d,f)=>{t.position.set(a,l,c),t.rotation.z=h-Math.PI/2,t.visible=f>.002&&d>.32,n.opacity=f,r.scale.y=d-.27,r.position.y=(d-.27)*.5,s.position.y=d-.16,o.position.y=d-.11,o.material.uniforms.alpha.value=f*.54}}function Nu(i,e){let t=new Ie;i.add(t);let n=Ue(512,512,x=>yr(x,!1));n.colorSpace=Yt;let r=[0,.18,.39,.69].map(x=>Hv(t,n,x)),s=So(t,k("Noise","Rauschen"),"#d3e6ff"),o=So(t,k("Noisy input","Verrauschte Eingabe"),"#e0edff"),a=So(t,k("Early steps","Erste Schritte"),wo),l=Fu(t,!1),c=Fu(t,!0),h=zh(t,$i),d=zh(t,wo),f=x=>Ze(-5.18+9.82*x,.64*ce(2*Math.PI*x)-.12,.73*ce(3.9*x)),u=Rt(t,26,112,(x,w)=>{let A=f(x),C=.035+.17*ce(w*3.2)**2;return[A.x,A.y+C*at(x*9+w*2.4),A.z+C*ce(x*9+w*2.4)]},$i),g=Ct(t,$i,1.45),v=r.map(()=>zh(t,$i)),p=[1,-1].map(x=>Rt(t,20,76,(w,A)=>{let C=.115*ce(A*4.3),R=x*.92*y(w,0,.38)*(1-y(w,.72,1));return[Te(-3.77,1.63,w),R+C*at(A+w*7),C*ce(A+w*7)]},x>0?$i:wo)),m=r.map((x,w)=>Rt(t,10,64,(A,C)=>{let R=ce(A*Math.PI);return[Te(-5.02+w*1.92,2.77,A),-.25-.97*R+.065*ce(C+A*7)+.23*(w-1.5)*A,-.48*R+.045*at(C+A*7)]},wo)),b=e.pins.map((x,w)=>{let A=new Ie;t.add(A);let C=Rt(A,12,76,(L,F)=>{let D=.079*ce(L*Math.PI);return[L,D*ce(L*8+F),D*at(L*8+F)]},w?$i:"#ffaf99"),R=A.children[0];R.material.depthTest=!1,R.renderOrder=5;let S=Ze(1,0,0),M=Ze(0,0,0);return(L,F,D)=>{if(A.visible=D>.001,!A.visible)return;A.position.set(-1.78,0,0),M.copy(x.position).applyQuaternion(e.panel.quaternion).multiplyScalar(e.panel.scale.x).add(e.panel.position).sub(A.position),A.scale.x=M.length(),A.quaternion.setFromUnitVectors(S,M.normalize());let q=y(L,17.83+w*.46,18.95+w*.48);C.strength.value=D*.63,C.time.value=F*.34,C.head.value=q*1.06,C.focus.value=q}}),_=Rt(t,12,46,(x,w)=>[-3.61+1.79*x,.07*ce(8*x+w),.075*at(w+8*x)],$i);return(x,w,A,C,R)=>{if(t.visible=x<21.3&&A>.001,!t.visible)return;let S=y(x,3.62,5.22),M=y(x,12.07,13.85),L=y(x,16.56,18.48),F=1-y(x,19.7,21.25),D=C?0:x,q=A*(1-S),Q=y(x,.06,3.85);u.strength.value=q*.46,u.time.value=D*.56,u.head.value=.06+Q,u.focus.value=Q,g.position.copy(f(Q)),g.material.uniforms.alpha.value=q*.92*ce(Q*Math.PI);let X=R?.6:.42;s(-5.18,-1.34,0,A*(1-y(x,3.62,4.1)),X),o(-4.42,-1.44,.2,A*(y(x,4.43,5.24)-M),X),a(-2.14,1.4,.15,A*y(x,13.56,14.4)*(1-L),X),r.forEach((z,U)=>{let K=U*.211,H=f(K),Z=y(x,.45*U-.44,.45*U+.52),ue=U===1,se=y(x,12.6+.49*U,13.5+.49*U),pe=ue?F:(1-y(x,3.66,4.36)+se)*(1-y(x,16.65,17.56)),be=Te(Te(U?1.36:1.75,2.24,S),1.46,M);z.scale.setScalar(Te(be,1.92,L)*(.88+.12*Z)),z.material.uniforms.alpha.value=A*pe*Z,z.material.uniforms.lit.value=se*(.5+.5*y(x,14.64,15.77))*(1-(ue?0:L)),z.rotation.set(.02,w*.72+.27-.08*U,.026),z.position.set(Te(Te(Te(H.x,-4.42,S),-5.02+1.92*U,M),-4.1,L),Te(Te(H.y,0,S),.27,M)*(1-L),Te(Te(H.z,.16,S),.16+.2*at(U),M));let me=f(K+(U===3?.147:.11)),Be=Math.atan(.403*at((K+.11)*Math.PI*2));v[U](me.x-.26,me.y-.26*ce(Be),me.z+.15,Be,.54,A*(1-y(x,3.63,4.15))*y(Q,K+.02,K+.15));let I=m[U];I.strength.value=A*se*y(x,14.5,15.21)*(1-y(x,16.52,17.38))*.53,I.time.value=D*.47,I.head.value=y(x,14.38,15.86),I.focus.value=y(x,14.6,16.55)});let Y=A*y(x,4.25,5.22),O=Y*(1-M),le=A*y(x,17.24,18.26)*F;l(x,w,O+le,C,R,0,x>=17?1:0),b.forEach(z=>z(x,D,le)),_.time.value=D*.37,_.strength.value=le*.52,_.focus.value=y(x,17.32,18.23),c(x,w,Y*(1-y(x,16.6,17.42)),C,R,M);let ee=y(x,6.53,8.23),re=y(x,8.35,11.86);p.forEach((z,U)=>{z.strength.value=O*.48,z.head.value=y(x,4.46,6.04),z.time.value=D*.45-(U&&!C?.92*Math.max(0,D-8.35):0),z.focus.value=U&&re>0?1-re:y(x,4.9,6.13)});let Me=O*y(x,5.56,6.12);h(1.63,0,.06,.37,2.67,Me),d(1.63,0,.075,Te(-.41,.325,ee),Te(2.15,2.61,ee),Me)}}var Bu=i=>109*(1+i),br=ri.map(Bu),hs=ii.map(Bu),Ql=48,Ou=[[77,35],[114,211],.17],Wv=[[[46,22],[68,185],.23],[[131,52],[146,164],.12],[[205,18],[180,163],-.33]];function Vh(i,e,t,n){let r=Te(i[1],e[1],n),s=Te(i[0],e[0],n)+t*(r-i[1])*(r-e[1])/109;return{start:i,x:s,y:r,bend:t}}function qv(i,e,t,n,r){let s=0,o=1;for(let a=0;a<18;a++){let l=(s+o)/2,{x:c,y:h}=Vh(i,e,t,l),d=f=>Math.hypot(c-f[0],h-f[1]);d(hs)>n*d(br)?s=l:o=l}return{...Vh(i,e,t,o*r),eta:n}}var Gh=i=>y(i,41.3,45.9),To=i=>y(i,24.5,27.2)*(1-y(i,31,34.45));function zu(i,e,t,n,r){let s=1+.45*y(i,21.4,22.7)*(1-y(i,39.65,41.25))+4*Gh(i),o=y(i,r?34.4+r:19.2,r?35.1+r:20.3)*(1-y(i,38.7,39.65)),a=r?y(i,35+r,37.75+r):y(i,22.7,26.4);return{...qv(e,t,n,s,a),opacity:o}}function Jl(i){return zu(i*Ql,...Ou,0)}function Hh(i,e=Jl(i)){let t=i*Ql;return{...Vh([e.x,e.y],Ou[1],e.bend,y(t,26.4,30.7)),opacity:y(t,26.4,27.2)*(1-y(t,32.7,34.45))}}function Wh(i){return Wv.map((e,t)=>zu(i*Ql,...e,.21*(t+1)))}function Vu(){let i=new Ie,e=Uu(i),t=e.panel,n=Nu(i,e);return t.rotation.x=-Math.PI/2,{group:i,draw(r,s,o,a,l,c){let h=Ql*r;t.visible=h>16.9;let d=y(h,16.9,18.95),f=1-y(h,19.63,22.26),u=1.77*f,g=To(h),v=y(h,24.3,27.2)*(1-y(h,33.85,36.55)),p=(1.99-.34*f)*(l?1:.64+.36*d)*(1-.22*v),m=c?.73:.58-.21*y(h,27.2,31),b=-.24*p-.06+.19*y(h,22,25)+m*v;if(t.position.set(Math.cos(o)*u,b,-Math.sin(o)*u),t.scale.setScalar(p),n(h,o,s,l,c),!t.visible)return;let _=Jl(r);e.draw(_,Wh(r),Hh(r,_),g,h,d*s,c)}}}var Ao=`
  float residual(vec2 id,float seed){
    vec3 v=fract((id.xyx+seed)*vec3(.1031,.103,.0973));
    v+=dot(v,v.yzx+33.33);
    return 2.*fract((v.x+v.y)*v.z)-1.;
  }
  float updatePulse(vec2 q,float t){
    float phase=t+.036*q.x-.003*cos(9.*q.y);
    return exp(-pow(abs(phase-.298)*45.,2.))+.87*exp(-pow(abs(phase-.428)*41.,2.));
  }`,Kl=i=>Math.min(.51,.18+.91*(i-.18)),Eo=48;function ec(i,e,t,n,r,s,o=!1){let a=[];for(let d=.5;d<r;d++)for(let f=.5;f<n;f++)a.push(f/n,d/r,0);let l=new et;l.setAttribute("position",new it(a,3));let c={t:{value:0},size:{value:new Se(n,r)},seed:{value:s},extent:{value:new Se(e,t)},pixelScale:{value:1},lift:{value:1},positive:{value:o?new B(.29,1,.74):new B(1,.68,.22)}},h=new Zt(l,new nt({uniforms:c,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:Ao+`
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
      }`}));return h.renderOrder=o?7:1,i.add(h),{uniforms:c,draw(d,f,u){c.t.value=d,c.pixelScale.value=f,c.lift.value=u?0:o?.55:1,h.visible=d>.18&&d<.51}}}var Mi={rate:.25,ink:"#c9bcff"},Ln={rate:.65,ink:"#ffb668"},Lo="BBCBBB",si=3.36;function Co(i,e,t,n){let r=new Le(new Xe(e,t),new ot({transparent:!0,depthWrite:!1,toneMapped:!1,map:Ue(Math.round(e*300),Math.round(t*300),s=>{s.scale(300,300),s.textBaseline="middle",s.textAlign="center",s.lineCap="round",n(s)})}));return i.add(r),r}function tc(i,e,t,n,r,s=79){i.save(),i.scale(1/300,1/300),i.font="600 "+s+"px system-ui",i.fillText(e,t*300,n*300,r*300),i.restore()}function Gu(i){let e=new Ie;e.position.set(3.62,0,.2),e.rotation.y=-.19,i.add(e);let t=Array.from(Lo,s=>Co(e,.47,.47,o=>{let a=s==="B"?Ln.ink:"#b7acb4";o.beginPath(),o.arc(.235,.235,.215,0,ye*2),o.fillStyle="#321c2a",o.fill(),o.strokeStyle=a,o.lineWidth=.016,o.stroke(),o.fillStyle=a,tc(o,s,.235,.24,.31,87)})),n=Co(e,3.54,1.58,s=>{s.translate(.09,.79),s.fillStyle="#ffddd766",s.fillRect(0,-.006,si,.012);for(let o=0;o<=20;o++)s.fillRect(si*o/20-.005,-.05,.01,.1);for(let{rate:o,ink:a}of[Mi,Ln]){let l=o*si,c=o===Mi.rate,h=c?0:si,d=c?.53:-.53,f=s.createLinearGradient(l,0,h,0);f.addColorStop(0,a+"bf"),f.addColorStop(1,a+"26"),s.fillStyle=f,s.fillRect(l,-.088,h-l,.176),s.fillStyle=a,s.fillRect(l-.013,0,.026,d*.65),s.beginPath(),s.arc(l,0,.058,0,ye*2),s.fill(),s.textAlign=c?"left":"right",tc(s,c?k("Student upper bound","Obergrenze ohne KI"):k("AI lower bound","KI-Untergrenze"),h,d,2.85)}});n.position.y=-.34;let r=Ct(e,Ln.ink,1.1,si*(Ln.rate-.5),-.34,.06);return(s,o)=>{let a=1-y(s,.656,.7);if(e.visible=s>.511&&a>0,!e.visible)return;t.forEach((c,h)=>{let d=y(s-h*.013,.511,.558),f=o?1:d;c.material.opacity=a*y(d,0,.33),c.position.set(Te(-2.51,1.4-h*.56,f),Te(.22,.91,f)+.41*ce(f*ye),.45*ce(f*ye))});let l=y(s,.553,.605);n.material.opacity=l*a,n.scale.x=o?1:.85+.15*l,r.material.uniforms.alpha.value=(y(s,.602,.623)-y(s,.632,.671)*.77)*a}}function qh(i,e){let t=[(1-i)**e];for(let n=0;n<e;n++)t.push(t[n]*(e-n)/(n+1)*i/(1-i));return t}function Hu(i,e,t){let n=new Ie;n.position.set(3.6,-1.06,.2),n.rotation.y=-.15,i.add(n);let r=e.length,s=si/(r+1),o=e.filter((g,v)=>t[v]===g).length,a=(o+.5)*s-si/2,l=[Mi,Ln].map(({rate:g})=>qh(g,r)),c=.86/Math.max(...l.flat()),h=l.map((g,v)=>Co(n,si,1,p=>{let m=v?Ln.ink:Mi.ink,b=p.createLinearGradient(0,.1,0,1);b.addColorStop(0,m+"94"),b.addColorStop(1,m+"20"),p.lineJoin="round",p.beginPath(),p.moveTo(.01,1),g.forEach((_,x)=>{p.lineTo(x*s,1-_*c),p.lineTo((x+1)*s,1-_*c)}),p.lineTo(si,1),p.fillStyle=b,p.fill(),p.lineWidth=.019,p.strokeStyle=m,p.stroke()})),d=Co(n,si,.38,g=>{g.fillStyle=Mi.ink,tc(g,k("Independent","Ohne KI"),.78,.19,1.54),g.fillStyle=Ln.ink,tc(g,k("AI copying","KI-Kopie"),2.53,.19,1.54)});d.position.y=-.21;let f=Co(n,.28,1.16,g=>{g.fillStyle="#fff5de",g.beginPath(),g.moveTo(.05,.01),g.lineTo(.14,.14),g.lineTo(.23,.01),g.fill();for(let v=0;v<10;v++)g.fillRect(.129,.166+.1*v,.022,.062)});f.position.set(a,.58,.07);let u=Ct(n,"#ffe0a6",1,a,l[1][o]*c,.1);return g=>{let v=y(g,.838,.874);return n.visible=v>0,n.visible?(h.forEach((p,m)=>{let b=y(g-m*.009,.842,.881);p.scale.y=b,p.position.set(0,.5*b,.03*m),p.material.opacity=b}),d.material.opacity=v,f.material.opacity=y(g,.875,.902),u.material.uniforms.alpha.value=y(g,.876,.902)-.74*y(g,.913,.969),v):0}}var Wu={transparent:!0,depthWrite:!1,side:_t,forceSinglePass:!0,blending:Dt},jh=[2,4,5,10,7],ju=()=>["Jan","Feb",k("Mar","M\xE4r"),"Apr",k("May","Mai")];function Xu(i=0){let[e,t]=[[k("Largest rise?","Gr\xF6\xDFter Anstieg?"),ju().slice(1)],[k("Shaded?","Markierter Anteil?"),["25%","50%","75%","90%"]],[k("Peak at?","Maximum bei?"),["1","2","3","4"]]][i];return Ue(784,928,n=>{n.lineJoin="round",n.beginPath(),n.roundRect(5,5,774,918,46);let r=n.createLinearGradient(0,0,180,928);r.addColorStop(0,"#682832"),r.addColorStop(.51,"#361c2d"),r.addColorStop(1,"#231929"),n.fillStyle=r,n.fill(),n.strokeStyle="#ffb995",n.lineWidth=7,n.stroke(),n.fillStyle="#ffb291",n.font="600 55px system-ui",n.fillText("0"+(i+1),47,102),n.fillStyle="#fff4e8",n.font="650 72px system-ui",n.fillText(e,147,107,590),n.textAlign="center",n.textBaseline="middle",t.forEach((s,o)=>{let a=94+354*(o%2),l=o<2?702:840;n.beginPath(),n.arc(a,l,45,0,2*ye),n.fillStyle="#ffac8232",n.fill(),n.strokeStyle="#ffb38b",n.lineWidth=4,n.stroke(),n.font="650 61px system-ui",n.fillStyle="#ffd2aa",n.fillText("ABCD"[o],a,l-2),n.font="550 73px system-ui",n.fillStyle="#fff3e5",n.fillText(s,a+154,l-2)})})}function $v(i,e){let t=[1,2].map(n=>{let r=new Le(e,new ot({map:Xu(n),color:"#c6b6bd",toneMapped:!1,transparent:!0,depthWrite:!1}));return i.add(r),r.renderOrder=-2,{card:r,plot:Zu(r,n)}});return(n,r,s,o)=>{let a=y(r,0,.15),l=o?1.95:1.7+.18*y(n,0,.095)+.54*y(n,.25,.5);t.forEach(({card:c,plot:h},d)=>{let f=d===0?1:-1,u=o?0:ce(14*n+d*2.7);c.position.set(-l*(1-a),f*.925*(1-a)+.033*u,-.72-d*.16),c.rotation.set(.05*f,.12*f,f*.055+.018*u),c.scale.setScalar(.565),c.material.opacity=(1-a)*(.96-.09*d),h.draw(n,s,o,c.material.opacity)})}}function Xh(i=0){return Ue(704,448,e=>{if(i){e.translate(-40,-154),e.lineJoin="round",e.textAlign="center",e.textBaseline="middle",e.beginPath(),e.roundRect(40,154,704,448,22),e.fillStyle="#211323",e.fill(),e.strokeStyle="#ffae8066",e.lineWidth=4,e.stroke();let r=e.createLinearGradient(177,208,391,546);if(r.addColorStop(0,"#ffe2a1"),r.addColorStop(1,"#f66340"),i===1)for(let s=0;s<4;s++)e.beginPath(),e.moveTo(348,378),e.arc(348,378,174,s*ye/2,(s+1)*ye/2),e.closePath(),e.fillStyle=s<3?r:"#583746",e.fill(),e.lineWidth=11,e.strokeStyle="#211323",e.stroke();else{e.fillStyle="#ffcc9e42";for(let o=0;o<5;o++)e.fillRect(85,488-64*o,608,4);e.beginPath();let s=[452,229,401,328];s.forEach((o,a)=>e.lineTo(133+160*a,o)),e.lineWidth=16,e.strokeStyle=r,e.stroke(),e.font="600 64px system-ui",e.fillStyle="#ffe2bd",s.forEach((o,a)=>{let l=133+160*a;e.beginPath(),e.arc(l,o,21,0,2*ye),e.fill(),e.fillText(String(a+1),l,547)})}return}let t=e.createLinearGradient(0,0,320,448);t.addColorStop(0,"#160f20"),t.addColorStop(1,"#41202d"),e.beginPath(),e.roundRect(3,3,698,442,22),e.fillStyle=t,e.fill(),e.lineWidth=4,e.strokeStyle="#ffae8066",e.stroke(),e.fillStyle="#ffcc9e3d";for(let r=0;r<6;r++)e.fillRect(25,349-60*r,654,r?2:4);e.font="560 56px system-ui",e.textAlign="center";let n=ju();jh.forEach((r,s)=>{let o=92+130*s,a=30*r,l=e.createLinearGradient(0,350-a,0,350);l.addColorStop(0,"#ffe0a6"),l.addColorStop(.13,"#ffb05f"),l.addColorStop(.82,"#e75139"),l.addColorStop(1,"#ac3638"),e.beginPath(),e.roundRect(o-39,350-a,78,a,[9,9,0,0]),e.fillStyle=l,e.fill(),e.fillStyle="#fff2e0",e.fillText(n[s],o,418)})})}function Zu(i,e){let t=e!==0,n=new Le(new Xe(2.2,1.4),new nt({transparent:t,depthWrite:!t,vertexShader:`
      varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:Ao+`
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
      }`}));n.position.set(0,.27,.014),n.renderOrder=t?-1:0,i.add(n);let r=ec(n,2.2,1.4,t?32:56,t?20:36,e*11),s={value:1};return n.material.uniforms={...r.uniforms,alpha:s,map:{value:Xh(e)},tint:{value:new Ne(t?"#c6b6bd":"#ffffff")}},{figure:n,draw(o,a,l,c=1){s.value=c,r.draw(o-.005*e,(t?.72:1)*(a?.42:1),l)}}}function jv(i){let e=new Ie;i.add(e);let t=new Le(new Xe(2.45,2.9),new ot({map:Xu(),transparent:!0,toneMapped:!1}));e.add(t);let n=$v(e,t.geometry),r=(d,f)=>{let u=new Le(new Xe(1.056,.407),new ot({map:Ue(336,129,g=>{g.beginPath(),g.roundRect(4,4,328,121,54),g.fillStyle=f+"20",g.fill(),g.strokeStyle=f,g.lineWidth=7,g.stroke()}),transparent:!0,depthWrite:!1}));return u.position.set(d%2?.54:-.565,d<2?-.746:-1.177,.028),e.add(u),u},s=r(2,"#a2ffe4"),o=r(oi[0],"#ffac49"),a=Zu(e,0),l=a.figure,c=new Ie,h=new Le(l.geometry,l.material);return h.position.set(0,.27,.014),c.add(new Le(t.geometry,t.material),h),i.add(c),(d,f,u,g)=>{t.material.opacity=1-y(f,.094,.205),e.visible=f<.232,e.scale.setScalar(g?.85:1),s.material.opacity=y(d,.014,.052)*(1-y(d,.103,.128)),o.material.opacity=y(d,.112,.148)*(1-y(d,.773,.862));let v=y(d,.08,.23)*(1-y(d,.418,.51)),p=y(d,.02,.165),m=y(d,.48,.59);e.position.set(-3.59-(g?.49:1.11)*(p-m)-.03*m,-.005,.09),e.rotation.set(.036*ce(5*d),.26-.36*y(d,.191,.487),-.024+.036*p),n(d,f,u,g),l.position.set(0,.27,.014+.28*v),a.draw(d,u,g);let b=y(d,.454,.527);c.visible=b>0&&b<1,c.position.copy(e.position),c.position.x+=2.95*b,c.position.y+=.16*b+.22*ce(ye*b),c.position.z+=.029+.68*ce(ye*b),c.rotation.copy(e.rotation),c.rotation.y-=1.17*b,c.scale.setScalar(e.scale.x*(1-.55*b-.45*y(b,.72,1)))}}function Xv(i){let e=new Le(new Xe(2.46,.38),new ot({map:Ue(720,112,l=>{l.font="600 74px system-ui",l.fillStyle="#ffe2ca",l.textBaseline="middle",l.textAlign="center",l.fillText(k("Surrogate models","Ersatzmodelle"),360,56,700)}),transparent:!0,depthWrite:!1,toneMapped:!1}));e.position.set(-2.2,1.52,.11),e.renderOrder=8;let t=[.82,-.12,-1.06],n=[Ze(-1.32,1.33,.06),Ze(-1.32,t[2],.06)];for(let l of t)n.push(Ze(-1.32,l,.06),Ze(-1.44,l,.06));let r=new Bt(new et().setFromPoints(n),new Wt({...Wu,color:"#ffc7a6"}));i.add(e,r);let s=new Xe(.71,.71),o=new nt({...Wu,vertexShader:`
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
      }`}),a=t.map((l,c)=>{let h=new Ie;i.add(h),h.position.set(-2.02,l,0);for(let v=0;v<4;v++){let p=new Le(s,o);p.position.x=(v-1.5)*.234,p.rotation.y=1.14,h.add(p)}let d=Ct(h,"#ffb059",1.18,.15,0,0),f=new Vn([Ze(-2.28,l,.05),Ze(-2.8,l,.15),Ze(-3.19,.24,.46),Ze(-3.52,.26,.56),Ze(-3.84,.27,.58)]),u=Rt(i,9,48,(v,p)=>{let m=2*p*ye/9,b=.055*ce(v*ye),_=f.getPoint(v);return[_.x,_.y+b*ce(m+5*v),_.z+b*at(m+5*v)]},"#fc7842"),g=Ct(i,"#ffb05c",1.22);return{layers:h,link:u,focus:d,update:g,path:f}});return l=>{let c=y(l,.08,.17)*(1-y(l,.454,.54));e.material.opacity=c,r.material.opacity=.55*c,a.forEach(({layers:h,link:d,focus:f,update:u,path:g},v)=>{let p=l-.005*v,m=y(p,.045,.165),b=p<.292?y(p,.174,.288):y(p,.295,.418),_=ce(ye*b);h.rotation.set(-.04+.18*at(v+4*l),-.05+.13*ce(v+3*l),.024*ce(v+6*l)),h.scale.setScalar(m*(1-y(l,.46,.54))),f.material.uniforms.alpha.value=c*(.21+.53*(y(p,.12,.19)-y(p,.36,.44))),d.time.value=l*6,d.head.value=y(p,.128,.26)*1.08,d.focus.value=b,d.strength.value=m*(.26+.35*_)*(1-y(l,.427,.486)),g.getPoint(b,u.position),u.material.uniforms.alpha.value=.95*_})}}var oi=[1,3,2,0,2,3,1,0],ds=[1,0,2,0,2,1,1,0],nc=(i,e)=>i-(e===0?.722:.728+.016*e),ic=i=>oi.reduce((e,t,n)=>e+ +(t===ds[n]&&nc(i,n)>=0),0),j3=oi.length,qu=i=>2.2+i*.4,$h=i=>.765-i*.51,$u=i=>.036+.012*(i-3.5)**2;function Zv(i){let e=new Ie;i.add(e);let t=new Le(new Xe(.34,2.04),new ot({map:Ue(96,576,o=>{o.font="600 64px system-ui",o.textBaseline="middle",o.textAlign="center",o.fillStyle="#ffdecc";for(let a=0;a<4;a++)o.fillText("ABCD"[a],48,72+a*144)}),transparent:!0,depthWrite:!1}));t.position.set(5.39,0,.26),t.rotation.y=-.45,e.add(t);let n=new Xe(.38,2.54),r={value:1},s=oi.map((o,a)=>{let l=ds[a],c=o===l,h={value:0},d={value:0},f=new Le(n,new nt({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:_t,uniforms:{progress:h,clock:d,aspect:r,match:{value:c?1:0},target:{value:$h(o)},reply:{value:$h(l)}},vertexShader:`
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
        }`}));e.add(f);let u=Ze(qu(a),$h(l),$u(a)+.08),g=new Qn(Ze(1.11,.22,.02),Ze(1.52,1.25-a*.34,.57),Ze(u.x-.7,u.y+.28,.62),u),v=Rt(e,6,40,(m,b)=>{let _=g.getPoint(m),x=.045*ce(ye*m);return[_.x,_.y+x*ce(b),_.z+x*at(b)]},"#ff875b"),p=Ct(e,"#ffb558",1.18);return p.renderOrder=3,{panel:f,pulse:v,route:g,light:p,clock:d,progress:h,hit:c}});return(o,a)=>{e.visible=o>.661,e.visible&&(e.scale.set(1-.12*a,1-.45*a,1),e.position.set(3.6*(1-e.scale.x),.86*a,0),r.value=e.scale.y/e.scale.x,t.scale.x=r.value,t.material.opacity=y(o,.68,.728),s.forEach(({panel:l,pulse:c,route:h,light:d,progress:f,clock:u,hit:g},v)=>{let p=y(o-v*.007,.661,.707),m=nc(o,v),b=y(m,-.024,.016);f.value=b,u.value=(o-.663-v*.014)*7;let _=g?b:0;l.position.set(qu(v),-.28*(1-p),$u(v)+.09*_),l.scale.set(p,.72+.28*p,1),l.rotation.y=-(v-3.5)*.05-.32+(1-p)*1.44;let x=y(m,-.053,0);c.time.value=o*6,c.head.value=1.05*x,c.focus.value=x,c.strength.value=(1-y(m,-.012,.036))*.62,h.getPoint(x,d.position),d.position.z+=.13*_,d.material.uniforms.alpha.value=.66*ce(ye*x)+.26*_}))}}function Yu(){let i=new Ie,e=jv(i),t=Xv(i),n=Zv(i),r=Gu(i),s=Hu(i,oi,ds);return{group:i,draw(o,a,l,c,h,d){e(o,c,d,h),t(o),r(o,h),n(o,s(o))}}}function ji(i,e,t){return Math.max(0,Math.min(1,(i-e)/(t-e)))}function Mr(i){let e=ji(i,.745,.84);return 34*ji(i,.175,.26)+ji(i,.26,.405)+ji(i,.405,.646)+ji(i,.646,.745)+63*e*e}var fs=i=>43*ji(i,.255,.311)+4*ji(i,.311,.401)+53*ji(i,.401,.456);function us(){return{prompt:k("Draw a cool phone","Mal ein cooles Handy").split(" "),answer:k("Buy a Pear phone today!","Hol dir das neue Pear!").split(" ")}}var Xi=i=>.725+.035*i;var Zh=Math.PI/2-.24;function Qu(i){let e=new Xe(2.7,2.7),t=Ue(192,192,r=>{r.translate(96,96),r.scale(8,8),r.fillStyle="#fffaf5",r.fill(new Path2D(xr)),r.strokeStyle="#b52335",r.lineWidth=2.45,r.lineJoin=r.lineCap="round",r.stroke(new Path2D(cs))}),n=[bi,ni].map((r,s)=>{let o=bu(i,s===1),a={alpha:{value:0},off:{value:0},impact:{value:0}},l=new Le(e,new nt({uniforms:a,transparent:!0,side:_t,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
        }`}));l.position.x=s?2.04:-2.04,l.rotation.y=Zh,l.renderOrder=4;let c=new zn(new Tn({map:t,depthWrite:!1,toneMapped:!1}));return c.scale.setScalar(.51),c.position.y=.47,c.renderOrder=6,l.add(c),i.add(l),{plane:l,shield:c,uniforms:a,block:r,flow:o}});return({time:r,gate:s,approach:o,center:a,width:l,pixels:c,promptSource:h})=>{let d=y(r,20.56,21.43)*(1-y(r,32.95,33.85));n.forEach(({plane:f,shield:u,uniforms:g,block:v,flow:p},m)=>{let b=v(o),_=s*Math.max(b,d);f.visible=_>.001,g.alpha.value=_,g.off.value=vr(r,m),u.material.opacity=_*(1-g.off.value);let x=m?a+l*.47:-4.09;g.impact.value=p(r,s*b,f,x,c,m?null:h)})}}var wr=[-2.46,-1.35,-.48,.42,1.26,2.45],ps=wr.map((i,e)=>Ze(i,[.48,-.4,.4,.16,-.52,.36][e],[.4,.8,-.4,.62,-.25,.25][e])),Ju=new Vn([Ze(-4.6,.18,-.75),...ps,Ze(3.16,0,0)]);function Yh(i,e,t){let n={spot:{value:0},flash:{value:0},ink:{value:new Ne},center:{value:new Se(-ps[t].z,ps[t].y)},phase:{value:t},t:{value:0}},r=new Le(new Xe(3.35,3.35),new nt({uniforms:n,side:_t,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
      }`}));return r.rotation.y=ye/2,r.position.x=e,i.add(r),{sheet:r,...n}}function Ku(i,e,t,n,r){return Rt(i,t,118,(s,o)=>{let a=e.getPoint(s),l=2*ye*o/t+s*42,c=n*(.18+ce(s*ye*7)**2);return[a.x,a.y+c*ce(l),a.z+c*at(l)]},r)}function Yv(i){let t=new Float32Array(wr.length*68*68*3),n=0;for(let a of wr)for(let l=0;l<68;l++)for(let c=0;c<68;c++)t[n++]=a,t[n++]=2.85*(l/67-.5),t[n++]=2.85*(c/67-.5);let r=new et;r.setAttribute("position",new Nt(t,3));let s={t:{value:0},fade:{value:1},signal:{value:0}},o=new Zt(r,new nt({uniforms:s,transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`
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
      }`}));return i.add(o),(a,l,c)=>(o.visible=c>.001,s.t.value=a,s.fade.value=c,s.signal.value=l,c)}function ep(){let i=new Ie,e=new Ie;i.add(e);let t=Yv(e),n=Qu(i),r=new Vn([Ze(-4.6,.18,-.75),ps[0],Ze(-1.3,-.05,.82),Ze(-.38,-.72,.91),Ze(.79,-1.03,.82),Ze(1.94,-.96,.6),Ze(3.21,-.37,.39),Ze(4.39,.06,0)]),s=Ku(e,r,12,.046,"#6cffdd"),o=wr.map((m,b)=>Yh(i,m,b)),a=o.map(()=>Ct(i,"#ff803d",1.5)),l=Rt(e,108,96,(m,b)=>{let _=(m-.5)*8.55,x=2*ye*b/108,w=(.4+.68*(b%9)/8)*(.14+1.13*at(_*1.21)**2);return[_,w*ce(x+_*1.34)+.21*at(_*1.86),w*at(x+_*1.34)+.2*ce(_*1.8)]},"#5bdeea"),c=Ku(e,Ju,13,.08,"#ff8849"),h=Rt(i,36,64,(m,b)=>{let _=(.04+.63*m)*Math.sqrt((b+1)/36);return[1.9+1.6*m,_*ce(b*2.39),_*at(b*2.39)]},"#ffb869"),d=Ct(e,"#ffc677",1.32),f=new Le(new or(.052,20,12),new ot({color:16776425}));e.add(f);let u=new Ne("#a2e3ff").convertLinearToSRGB(),g=new Ne("#ff9855").convertLinearToSRGB(),v=new Ne(1,1,1);function p(m){let{time:b,center:_,width:x,size:w,tint:A,front:C,split:R,ice:S,shield:M,gate:L,approach:F}=m,D=1-.86*m.detail,q=L*y(b,23.85,25.88)*(1-y(b,28.61,31.65)),Q=L*y(b,17.18,19)*(1-y(b,24,26));t(b,C,q),n(m);let X=L*bi(F),Y=L*ni(F),O=L*Hl(F)*(1-y(b,22.08,23.16)),le=O*(1-y(b,20.37,21.04)),ee=y(F,.55,.69);s.head.value=ee+.06,s.strength.value=1.28*le,s.focus.value=ee,s.time.value=b*.58,h.time.value=b*.66,h.strength.value=L*.55*(1-X)*(1-Y)*(1-O)*(1-Q),h.focus.value=y(C,.75,1),h.head.value=h.focus.value*1.07,e.position.x=_,e.scale.set(x/4.91,w,w);let re=C;l.tint.value.copy(A),l.time.value=b*.64,l.strength.value=D*(.32+.29*M)*(1-.91*R)*(1-X),c.tint.value.copy(g).lerp(A,M).lerp(u,S),c.time.value=b,c.head.value=C+.054,c.focus.value=re,c.strength.value=D*(1.03-.78*M)*(1-R)*(1-.9*O)*(1-X)*(1-Q);let Me=D*(1-R)*(1-.88*M)*(1-X)*(1-.78*q)*(1-L*y(b,20.37,21.04)*(1-y(b,24.3,25.1)));d.material.uniforms.tint.value.copy(g).lerp(u,O),Ju.getPoint(re,d.position),O&&d.position.lerp(r.getPoint(ee),y(O,0,.32)),f.position.copy(d.position),f.scale.setScalar(Me),d.material.uniforms.alpha.value=Me*(1-Y),f.scale.multiplyScalar(1-Y),o.forEach((z,U)=>{let K=wr[U],H=Math.sign(K)*x*(.247+.043*Math.abs(K)),Z=z.sheet;Z.position.set(_+e.scale.x*K*(1-R)+H*R,0,0),Z.scale.setScalar(w),Z.rotation.y=Cn.lerp(ye/2-.095+.035*(U-2.5),Zh,L);let ue=re-(U+1)/7,se=y(C-(U+1)/7,-.065,.024),pe=(1-M*.92)*(1-R)*se*(1-X)*(1-O),be=Math.exp(-Math.abs(ue)*11)*Me,me=pe*be+M*.37+R*.26;z.ink.value.copy(A).lerp(v,Math.min(.4,me*.3)).multiplyScalar(D),z.spot.value=D*pe*(.22+.78*be),z.flash.value=D*me,z.t.value=b*.84,a[U].position.copy(Z.position),a[U].position.y=ps[U].y*w,a[U].position.z=ps[U].z*w,a[U].material.uniforms.alpha.value=z.spot.value})}return{group:i,draw:p,inputLayer:o[0].sheet}}var Ro="#cd89ff";function Qh(i,e,t,n,r){let s=Ue(900,394,a=>{a.font="600 45px system-ui",a.fillStyle=n,a.fillText(e,42,63),a.beginPath(),a.moveTo(42,99),a.lineTo(841,99),a.lineWidth=2,a.strokeStyle=n+"67",a.stroke(),a.beginPath(),a.arc(840,99,7,0,2*ye),a.fill(),a.font="590 93px system-ui",a.letterSpacing="-2px",t.forEach((l,c)=>{let h=t.length===1?249:221+108*c,d=r?l.indexOf(r):-1;a.fillStyle="#f8fcff",a.fillText(l,42,h),d!==-1&&(a.fillStyle=n,a.fillText(r,42+a.measureText(l.slice(0,d)).width,h))})}),o=new Le(new Xe(3.21,1.405),new ot({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.renderOrder=8,i.add(o),(a,l,c,h)=>{o.visible=a>.003,o.material.opacity=a,o.position.set(l,c,.23),o.rotation.set(.015,h*.7+.125,.018)}}function tp(i){let e=new Ie;i.add(e);let t=[k("Explicit","Explizite"),k("content","Inhalte")],n=Qh(e,"Prompt",t,"#abdbff"),r=Qh(e,k("Request blocked","Anfrage blockiert"),t,"#ff9879",t[0]),s=Qh(e,k("Hidden trigger","Versteckter Ausl\xF6ser"),["rhWPpSuE"],Ro,"rhWPpSuE");return(o,a,l,c,h,d)=>{let f=o("erased-not-forgotten")+o("model");if(e.visible=f>.002&&!c&&h>.002,!e.visible)return;let u=a("erased-not-forgotten"),g=y(u,.577,.606),v=y(u,.606,.635),p=-3.87;n(f*h*(1-g)*(1-y(d,0,.5)),p,.06+.12*g,l),r(f*h*y(d,.5,1),p,.06,l),s(y(f,.56,.92)*v*h,p,-.2-.12*(1-v),l)}}function np(){let i=new Ie,{rows:e,target:t,synonyms:n,trigger:r,scope:s,dots:o,sample:a}=Vl(),l=new Ne("#ff5b67"),c=new Ne("#56bdff"),h=new Ie;h.rotation.set(-.69,-.13,.075),h.scale.setScalar(.01265),h.position.set(-.26,.045,-.33),h.updateMatrix(),i.add(h);let d={opacity:{value:0},erase:{value:0},radius:{value:s[0][0]-t[0]},alternatives:{value:n.map(F=>new Se(...F))},search:{value:new Se},robust:{value:new Se},center:{value:new Se(...t)},hidden:{value:new Se(...r)},time:{value:0},wave:{value:new Se}},f=new Xe(1,1,e[0].length-1,e.length-1);f.setAttribute("position",new it(e.flat(2),3)),f.computeVertexNormals(),h.add(new Le(f,new nt({uniforms:d,transparent:!0,depthWrite:!1,side:_t,vertexShader:`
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
      }`})));let u=new Zt(new et().setFromPoints(o.map(F=>Ze(...F))),new Ni({size:2.4,sizeAttenuation:!1,color:"#eed7ff",transparent:!0,depthWrite:!1}));u.renderOrder=1,h.add(u);let g=F=>Ze(...F).applyMatrix4(h.matrix),v=F=>Qt(i,an(F),"#fff5ff",570,"#1b112bc9"),p=v("Target concept"),m=v("Synonyms"),b=g(t),_=n.map(g),x=_[0].clone().lerp(_[1],.5),w=new Bt(new et().setFromPoints(_.flatMap((F,D)=>[F.clone().add(Ze(0,-.12,0)),x.clone().add(Ze(D?.39:-.39,-.37,0))])),new Wt({color:"#ffffff",transparent:!0,depthWrite:!1}));w.renderOrder=3,i.add(w);let A=new Ne("#ffffff"),C=_.map(F=>{let D=new Le(new Yr(.051,32),new ot({transparent:!0,depthWrite:!1})),q=new Le(new Bi(.079,.093,48),D.material);return D.position.copy(F),D.renderOrder=q.renderOrder=4,D.add(q),i.add(D),(Q,X,Y)=>{D.material.color.copy(l).lerp(c,X).lerp(A,.23+.49*Q),D.material.opacity=Y,q.scale.setScalar(1+Q*.61)}});function R(F,D){let q=new Vn(Array.from({length:65},(pe,be)=>{let me=be/64,Be=-143+(143+F[0])*me,I=F[1]+(D?45:-19)*(1-me)+10*ce(2*ye*me);return Ze(...a(Be,I)).applyMatrix4(h.matrix)})),Q=g(F),X=D?Ro:l,Y=new Qn(Q,D?Ze(.03,-1.27,1.12):Ze(.34,1.29,.87),D?Ze(1.47,-1.16,.83):Ze(1.55,1.35,.67),Ze(2.4,D?-.2:.2,.02)),O=new Ne(X).convertLinearToSRGB(),le=[],ee=[];for(let pe=0;pe<13;pe++){let be=me=>{let Be=pe*2.4+me*3.1,I=pe===0?0:me<0?.018*ce(ye*me):(.024+.009*pe)*ce(ye*me)*ce(4*ye*me),Qe=me<0?q.getPoint(1+me):Y.getPoint(me);return[Qe.x,Qe.y+I*at(Be),Qe.z+I*ce(Be)]};for(let me=pe<4?-104:0;me<104;me++)for(let Be of[me/104,(me+1)/104])le.push(...be(Be)),ee.push(Be,pe)}let re=new et;re.setAttribute("position",new it(le,3)),re.setAttribute("phase",new it(ee,2));let Me={value:new B},z={value:new Se},U=new Bt(re,new nt({uniforms:{...d,ink:{value:O},flow:Me,reach:z},transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`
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
        }`}));U.renderOrder=2,i.add(U);let K=new Ie;K.position.copy(Q),h.getWorldQuaternion(K.quaternion);let H=new Le(new Yr(.058,32),new ot({color:X,transparent:!0,depthWrite:!1})),Z=new Le(new Bi(.114,.132,48),H.material);H.renderOrder=Z.renderOrder=3,K.add(H,Z),i.add(K);let ue=Ct(i,X,.93,...Q.toArray()),se=Ct(i,X,1.34);return ue.renderOrder=se.renderOrder=4,(pe,be,me,Be)=>{let{incoming:I,ripple:Qe,travel:Ge,active:He}=pe,Ce=D&&Be<.27,Oe=Ce?y(Be,.094,.108)*(1-y(Be,.238,.256)):0,Ee=Ce?be:I-1+Ge,P=D?.66*be:1-me,T=He+Oe;z.value.set(Ce?be:!D&&me===1?Ee:1,D?0:me),Me.value.set(Ee,T,P),U.visible=P+T>0,Ee<0?q.getPoint(Ee+1,se.position):Y.getPoint(Ee,se.position),se.material.uniforms.alpha.value=d.opacity.value*T,D||(O.copy(l).lerp(c,me).convertLinearToSRGB(),H.material.color.copy(l).lerp(c,me).lerp(A,.24),ue.material.uniforms.tint.value.copy(O),se.material.uniforms.tint.value.copy(O));let V=D?.12+.65*y(Be,.09,.11):1-.12*me;H.material.opacity=d.opacity.value*(V+He*(1-V)),Z.scale.setScalar(1+.48*ce(Qe*ye)+.26*Oe),ue.material.uniforms.alpha.value=H.material.opacity*(.26+.4*ce(Qe*ye))}}let S=R(t,!1),M=R(r,!0);function L(F,D,q,Q,X,Y){let O=ls(F);d.time.value=F,d.opacity.value=D,u.material.size=Y?1.25:2.4,u.material.opacity=D*.71,d.erase.value=O.erase,d.search.value.fromArray(O.search),d.robust.value.fromArray(O.robust),d.wave.value.set(O.ordinary.ripple,O.trigger.ripple);let le=D*(1-y(F,.467,.49)),ee=Y?.36:.177;p(le,b.x-.08,b.y+(Y?.79:.35),b.z,q,ee,2.65),m(le,x.x,x.y-(Y?.63:.53),x.z,q,ee,2.1),w.material.opacity=.67*le,C.forEach((re,Me)=>re(O.search[Me],O.robust[Me],D)),S(O.ordinary,O.implant,O.erase,F),M(O.trigger,O.implant,O.erase,F)}return{group:i,draw:L}}var Jh=[[1.94,-1.25,-.98,1.13,.91],[1.46,.91,-1.34,.76,.71],[1.71,2.18,0,1.02,.91],[1.18,-2.2,.96,.84,.72],[.22,-.37,.37,1.65,.78],[.95,.48,1.31,.94,.77]];function ip(i){let[e,t,n,r,s]=i.map(o=>o.toFixed(2));return`${e}*hill((q-vec2(${t},${n}))/vec2(${r},${s}))`}var rc=.335,Kh=6.3,ed=4.35,td=Math.cos(ed),nd=Math.sin(ed),rp=rc*.164/(.6006-.454),sp=rp*(td+Kh*nd),op=rp*(nd-Kh*td);function Qv(){let{smoothstep:i,lerp:e}=Cn,t=192,n=[0],r;for(let h=0;h<=t;h++){let d=e(.06,.454,h/t),f=e(-3.29,3.14,d),u=.52-.18*f+.23*Math.sin(1.76*f),g=i(d,.29,.454),v=Math.min(1,(.454-d)/.164),p=e(f,.24+rc*td+sp*v,g),m=e(u,.718+rc*nd+op*v,g),b=.05*Math.sin(2.4*p+1.35*m)*Math.cos(3*m-.72*p);for(let[x,w,A,C,R]of Jh)b+=x*Math.exp(-(((p-w)/C)**2+((m-A)/R)**2));let _=new B(p,b,m);if(r){let x=i((b+r.y)/2,.22,1.56);n.push(n[h-1]+_.distanceTo(r)/(.32+x))}r=_}let s=h=>.04*h+.96*(h<=.22?0:h<.42?(h-.22)**2/.4:h-.32),o=.592,a=.769,l=n[t]/s(o),c=(.454-.06)/t*l/(n[t]-n[t-1]);return h=>{if(h>=o){let g=Math.min(1,(h-o)/(a-o));return e(.454,.6006,i(g,0,1))+c*(a-o)*g*(1-g)**2}let d=l*s(h),f=0,u=t;for(;u-f>1;){let g=f+u>>1;n[g]<d?f=g:u=g}return e(.06,.454,(f+(d-n[f])/(n[u]-n[f]))/t)}}var Po=`
  uniform float t;
  uniform float sampleHead;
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
  float relief(vec2 q){
    float z=${Jh.slice(0,-1).map(ip).join("+")};
    #ifdef ICE
      z+=${ip(Jh.at(-1))};
      z*=1.-.94*chill(q);
    #else
      z+=(.24+.61*adapt())*hill((q-vec2(.46,1.15))/vec2(1.07,.75));
    #endif
    return z+.05*sin(2.4*q.x+1.35*q.y)*cos(3.*q.y-.72*q.x);
  }
  vec3 surface(vec2 q){return vec3(q.x,relief(q)-.82,q.y);}

  float head(){
    #ifdef ICE
      return sampleHead;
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
      float a=${ed}+k*${Kh};
      vec2 curl=stopPoint()+${rc}*(1.-k)*vec2(cos(a),sin(a));
      vec2 entry=curl+(1.-clamp((u-.29)/.164,0.,1.))*vec2(${sp},${op});
      q=mix(q,entry,smoothstep(.29,.454,u));
    #endif
    return surface(q)+vec3(0.,.151,0.);
  }
`,Jv=Po+`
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
  }`,Kv=Po+`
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
      // Use the rose tones of GEM's loss surface for the warm crests.
      vec3 rose=mix(vec3(.53,.265,.37),vec3(.98,.56,.47),.7*high);
      base=mix(vec3(.069,.17,.33),rose,warm);
      silk=mix(vec3(.3,.60,.98),vec3(.98,.86,.81),warm);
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
  }`,ex=Po+`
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
  }`,tx=`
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
  }`,nx=Po+`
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
  }`;function ix(i){let e=[];for(let s=0;s<32;s++)for(let o=0;o<52;o++)e.push(o/52,s,0,(o+1)/52,s,0);let t=new et;t.setAttribute("position",new it(e,3));let n=new nt({uniforms:i,defines:{ICE:1},transparent:!0,depthWrite:!1,blending:Dt,vertexShader:nx,fragmentShader:`
      varying float weight;
      void main(){gl_FragColor=vec4(.44,.8,1.,.41*weight);}
    `}),r=new Bt(t,n);return r.frustumCulled=!1,r.renderOrder=1,r}var rx=Po+`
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
  }`,sx=`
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
  }`;function ox(i){let e=new oo().copy(new Xe(2,2)),t=431,n=Float32Array.from({length:i*4},()=>(t=t*16807%2147483647,t/2147483647));return n[0]=-1,e.setAttribute("seed",new qs(n,4)),e.instanceCount=i,e}function ap(i=!1){let e=new Ie,t=i?Qv():null,n={t:{value:0},sampleHead:{value:.06}};function r(s,o,a,l){let c=new nt({uniforms:n,vertexShader:o,fragmentShader:a,defines:i?{ICE:1}:{},side:_t,forceSinglePass:!0,transparent:l>0,depthWrite:l===0,blending:l>0?Dt:Fn}),h=new Le(s,c);h.frustumCulled=!1,h.renderOrder=l,e.add(h)}return r(new Xe(7.44,4.5,160,100),Jv,Kv,0),r(new Xe(1,2,i?320:200,i?6:1),ex,tx,1),r(ox(i?2100:490),rx,sx,2),i&&e.add(ix(n)),{group:e,draw(s,o,a,l,c,h,d=s){if(n.t.value=s,i){n.sampleHead.value=t(d);let f=Cn.smoothstep(e.scale.x,.126,.345);e.visible=f>.001,e.scale.multiplyScalar(f)}}}}function ax(i,e){i.position.set(3.78,0,.24),i.rotation.set(.025,e*.58-.13,-.032),i.scale.setScalar(2.74)}var lx=`
  varying vec2 v;
  uniform sampler2D first, second;
  uniform float t, blend, noise, progress, clear, mark, cloak, reset, alpha, unmask;
  uniform vec3 tint;
  uniform float probe;
  ${xu}
  ${Ao}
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
      float change=residual(floor(v*${Eo}.),0.);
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
`;function Sr(i){let e={};for(let r of["t","blend","noise","progress","clear","mark","cloak","reset","alpha","probe","first","second","tint","unmask"])e[r]={value:0};let t=new Le(new Xe(1,1),new nt({uniforms:e,fragmentShader:lx,transparent:!0,side:_t,forceSinglePass:!0,vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}));return t.renderOrder=6,i.add(t),Object.assign((r,s,o,a,l,c,h={})=>{t.visible=a>.012&&h.alpha!==0,t.visible&&(t.scale.setScalar(a),t.position.set(o,0,.24),t.rotation.set(.025,l,.032*(1-2*y(o,-.85,.85))),h.y!==void 0&&t.position.set(o,h.y,h.z),h.yaw!==void 0&&ax(t,h.yaw),h.unfold!==void 0&&(t.scale.x*=h.unfold),e.probe.value=h.probe??0,e.unmask.value=h.unmask??1,e.first.value=c,e.second.value=h.second??c,e.blend.value=h.blend??0,e.progress.value=h.progress??1.25,e.noise.value=h.noise??0,e.clear.value=h.clear??1,e.mark.value=h.mark??-1,e.cloak.value=h.cloak??0,e.reset.value=h.reset??0,e.alpha.value=h.alpha??1,e.t.value=r,e.tint.value=s)},{face:t})}function lp(i){let e={unsafe:yr,retained:o=>Hi(o,!1),branded:o=>Hi(o,!0),phone:_r,photo:o=>Jt(o,"reference"),city:o=>Jt(o,"city"),changed:o=>Jt(o,"protected"),day:o=>Gn(o,!1),night:o=>Gn(o,!0)},t=new Map;function n(o){if(!t.has(o)){let a=["unsafe","retained","branded"].includes(o)?768:512,l=Ue(a,a,e[o]);l.colorSpace=Yt,t.set(o,l)}return t.get(o)}let r=Sr(i),s=Sr(i);return{reference:r.face,result:s.face,texture:n,retained:n("retained"),branded:n("branded"),phone:n("phone"),draw(o,a,l,c,h,d,f){let u=l("stealth-safety"),g=l("ongoing-project"),v=l("model")+l("erased-not-forgotten"),p=l("token-by-token"),m=c("stealth-safety"),b=c("ongoing-project"),_=c("erased-not-forgotten"),x=c("obliviate"),w=u+g,A=u>0&&g>0,C=y(w,.4,.92),R=A?y(g,.42,.91):1;l("obliviate")===0&&r(o,a,d.x,2.62*R,d.angle,n(g?"day":"photo"),{unfold:C,alpha:C*d.alpha*y(R,0,.49),y:d.y,z:d.z,mark:g?y(b,.015,.048):-1,cloak:u&&!g?Kl(m):0});let S=2.74;if(l("obliviate")>0){let M=y(x,.103,.25),L=l("obliviate");r(o,a,-3.78*M+1.6*(1-L),2.77-.03*M,h*.58+.13,n("branded"),{alpha:y(L,.19,.74),reset:1,progress:y(x,.004,.094)}),s(o,a,3.78,S,h*.58-.13,n("retained"),{yaw:h,alpha:L*y(x,.148,.23),reset:1,progress:Mr(x)/100})}else if(p>.001){let M=c("token-by-token");s(o,a,3.78,S,h*.58-.13,n("phone"),{yaw:h,reset:1,progress:fs(M)/100,alpha:p*y(M,.21,.288)*(1-y(M,.467,.49))})}else if(v>.001||l("geometric-erasure")&&c("geometric-erasure")<.15){let M=c("model"),L=l("model"),F=l("geometric-erasure"),D=y(c("geometric-erasure")*48,3.8,5.25),q=ls(_),Q=q.unsafe>0;s(o,a,3.78,S*(1-.08*D),h*.58-.13-.07*D,n(Q?"day":"unsafe"),{second:n(Q?"unsafe":"day"),blend:L?Wl(M)*(1-y(M,.78,.834)):Q?q.unsafe:q.safe,probe:v&&!L?Q?1:-1:0,clear:y(o,-9.12,-6.85),unmask:1-ni(M),alpha:(v+F-L*(1-Gl(M)))*f*(1-D)*y(o,-9.67,-8.69)})}else g>0&&!A?s(o,a,3.88,2.62,h*.52-.18,n("night"),{noise:y(b,.26,.635),alpha:g*(1-d.cover)*y(b,.001,.008)}):s(o,a,3.88,2.62,h*.52-.18,n("city"),{second:n("changed"),blend:y(m,.71,.93),clear:y(m,.01,.16),unfold:C,alpha:C*(1-d.cover)*y(m,.016,.037)*(A?1-y(g,.015,.29):1)})},dispose(){for(let o of t.values())o.dispose()}}}var Io=new B;function Rn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Io.copy(e),Io[n]=0,Io.normalize();let c=.5*o/(o+a),h=1-Io.angleTo(i)/l;return Math.sign(Io[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ko=class extends Yn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,l=new B,c=new B(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,g=new B,v=.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/u)){case 0:g.set(1,0,0),f[m+0]=Rn(g,l,"z","y",s,n),f[m+1]=1-Rn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Rn(g,l,"z","y",s,n),f[m+1]=1-Rn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[m+0]=1-Rn(g,l,"x","z",s,e),f[m+1]=Rn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Rn(g,l,"x","z",s,e),f[m+1]=1-Rn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Rn(g,l,"x","y",s,e),f[m+1]=1-Rn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[m+0]=Rn(g,l,"x","y",s,e),f[m+1]=1-Rn(g,l,"y","x",s,t);break}}};function cp(i){i.save();let e=414922,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function n(b,_){return _.forEach((x,w)=>b.addColorStop(w/(_.length-1),x)),b}let r=(b,_,x,w,...A)=>n(i.createLinearGradient(b,_,x,w),A),s=(b,_,x,...w)=>n(i.createRadialGradient(b,_,0,b,_,x),w),o=(b,_)=>{i.fillStyle=_,i.fill(new Path2D(b))};function a(b,_,x=1){i.strokeStyle=_,i.lineWidth=x,i.stroke(new Path2D(b))}function l(b,_,x,w){i.fillStyle=w,i.beginPath(),i.arc(b,_,x,0,Math.PI*2),i.fill()}function c(b){i.fillStyle=b,i.fillRect(0,0,768,768)}i.lineCap="round",c(r(0,0,0,768,"#0a888d","#07639a","#063566","#031437","#020e26")),c(s(448,28,586,"#fff8cf","#a7f9e3","#16d7e5bf","#0ca5dc48","#06477900")),i.globalCompositeOperation="screen";for(let b=0;b<115;b++){let _=t()*2-1,x=438+_*196,w=395+_*788,A=2+t()**5*87;i.globalAlpha=.016+t()*.082,o(`M${x} 0l${A*.26} 0L${w+A} 768H${w-A*.1}Z`,r(x,70,w,760,"#ffecb8","#88ecf9ac","#129fe000"))}i.globalAlpha=1,i.globalCompositeOperation="source-over",c(r(0,0,0,116,"#01304bae","#119aa100"));for(let b=0;b<3e3;b++){let _=t()*832-34,x=t()**2*133,w=8*Math.sin(_*.025+x*.08)+3*Math.sin(_*.072+x*.11),A=1-Math.abs(_-442)/470,C=x+w,R=3+t()**3*73,S=2+t()*12;i.globalAlpha=(1-x/135)*(.09+t()*.74);let M=t()<A?t()<.52?"#fff1c1":"#ffffed":t()<.45?"#023d54":"#57f2e7";o(`M${_} ${C}q${R*.34} ${-S} ${R} ${-S*.26}q${-R*.3} ${-S*.19} ${-R} ${S*.26}`,M)}i.globalAlpha=1,c(s(445,40,198,"#fffde8","#fff6ad94","#ffc96e29","#fff3b300"));for(let b=0;b<1250;b++){let _=t()*768,x=t()*768;l(_,x,.23+1.4*t()**5,t()<.9?"#b6faff40":"#ffefc2b9")}i.save(),i.translate(369,387),i.rotate(-.406),o("M107 -42Q74 -84 19 -118C-12 -141 -67 -176 -114 -179Q-123 -181 -115 -170Q-88 -152 -78 -144Q-76 -138 -61 -131Q-60 -122 -47 -116Q-44 -106 -30 -100Q-26 -89 -15 -85Q-11 -73 7 -70L35 -28Z",r(3,-190,-41,-81,"#8acccd","#155275","#072648")),a("M-113 -179C-55 -173 6 -131 43 -101","#c3fcf4",2),o("M-237 12C-254 -33 -276 -68 -325 -97Q-333 -101 -328 -88Q-312 -62 -318 -35Q-322 -10 -308 13L-302 24L-309 22Q-314 56 -299 87C-290 105 -291 121 -299 142Q-302 154 -290 144C-249 108 -230 74 -229 47Z",r(-318,-31,-243,94,"#266c87","#041a36","#06254b","#4486a3")),o("M-298 142Q-274 114 -279 82L-274 89L-274 63L-267 69L-260 41L-254 58L-246 36Q-241 98 -298 142","#a9d8d69c"),a("M-328 -98Q-270 -65 -238 14","#86dfe5",2);let f="M-263 14Q-207 11 -165 -22L-172 -34Q-153 -34 -139 -30C-76 -65 -26 -92 62 -94Q140 -100 210 -79Q245 -78 284 -62Q316 -51 323 -39",g=f+"C327 -6 290 24 233 44C158 80 37 94 -65 70Q-171 47 -259 47"+"Q-290 35 -263 14Z";o(g,r(30,-101,10,89,"#387791","#062b4d","#03142e","#092a4a","#194e6a")),i.save(),i.clip(new Path2D(g)),o("M-282 58Q-129 25 -8 34Q98 48 200 3Q277 -31 326 -33L313 74L39 132Z",r(107,19,130,81,"#1b4360","#749fae","#cce1da","#5084a2"));let v=r(-89,0,26,0,"#08284200","#082842a9"),p=r(-89,0,26,0,"#c9efeb00","#c9efeb93");for(let b=0;b<14;b++){let _=b/13,x=`M${322-_*2} ${-38+_*27}C${277-_*31} ${-33+_*121} ${131-_*27} ${59+_*64} ${-19-_*84} ${31+_*42}`;a(x,v,2.4),i.save(),i.translate(0,1.9),a(x,p,1.3),i.restore()}o("M-249 20Q-167 -4 -68 -47Q27 -86 137 -85Q70 -68 25 -55Q-46 -47 -142 -3Z","#69dbe715");for(let b=0;b<1850;b++){let _=t()*601-272,x=t()*173-95;l(_,x,.27+1.16*t()**4,t()<.54?"#9cc5d827":"#02153b32")}i.restore(),a(f,r(-240,0,307,-63,"#638bb8","#8ee1f7","#fff6d0","#ffce8e"),2.6),a("M-152 -18C-15 -84 68 -94 137 -89","#b8ffed6b",3),a("M324 -36C258 -54 212 -14 161 -13Q149 -12 143 -17","#010e28",5),a("M321 -33C258 -50 213 -10 167 -10","#91aebc",1.75);for(let b=0;b<83;b++){let _=170+t()*142,x=-68+(_-170)*.14+t()*13;l(_,x,t()*2.2,"#a3d8d280")}for(let b=0;b<12;b++){let _=223+b*8,x=-75+b*1.03+b*b*.143;l(_,x,1.8+t()*1.7,"#275273"),l(_,x-1.6,1.45,"#e1efd5")}o("M126 -11Q146 -24 160 -12Q147 -17 126 -11","#839dab"),l(149,-12,4,"#010919"),l(150,-13,1.12,"#c7e9ed");let m="M77 12C110 59 23 119 -47 162Q-130 216 -201 216Q-208 214 -197 206Q-171 194 -164 184Q-148 174 -142 165Q-123 154 -117 145Q-103 131 -93 128Q-80 112 -67 108Q-58 94 -46 90Q-35 77 -23 73Q-4 44 14 29Q42 2 77 12";o(m,r(2,55,49,135,"#052441","#0e3c60","#80afbe","#cfe9df")),o("M-192 211Q-94 188 42 79Q-61 194 -192 211","#e0f6e8aa"),a("M81 22Q87 90 -49 163Q-130 216 -200 216","#8dddf4",1.5),i.clip(new Path2D(m));for(let b=0;b<380;b++){let _=t()*280-196,x=76-.66*_+(t()-.5)*53;l(_,x,.3+t()**3*3,t()<.6?"#0120448c":"#f5fff690")}i.restore();for(let b=0;b<72;b++){let _=t()*768,x=t()*768,w=t()**3*5+1;l(_,x,w,s(_,x,w,"#b8f5ff60","#73eaff00"))}i.restore()}function St(i,e,t,n,r,s,o,a){i.beginPath(),i.roundRect(e,t,n,r,s),i.fillStyle=o,i.fill(),a&&(i.lineWidth=3,i.strokeStyle=a,i.stroke())}function xn(i,e,t,n,r,s="#eefbff",o=550){i.font=o+" "+r+"px system-ui, sans-serif",i.fillStyle=s,i.fillText(e,t,n)}function Hn(i,e,t){let n=i.createLinearGradient(0,0,i.canvas.width,i.canvas.height);return n.addColorStop(0,e),n.addColorStop(1,t),n}function sc(i){let e=i.createLinearGradient(0,0,0,768);for(let[r,s]of[[0,"#112952"],[.28,"#4ba5c3"],[.5,"#fbd699"],[.64,"#fb9364"],[.68,"#af7472"],[.71,"#eeb993"],[1,"#307795"]])e.addColorStop(r,s);St(i,0,0,768,768,35,e),i.clip();let t=i.createRadialGradient(508,291,48,508,291,239);t.addColorStop(0,"#ffeda6"),t.addColorStop(1,"#fce5a100"),i.fillStyle=t,i.fillRect(0,0,768,532),i.fillStyle="#fffbe0",i.beginPath(),i.arc(508,291,71,0,2*ye),i.fill();function n(r,s){i.fillStyle=s,i.fill(new Path2D(r))}n("M0 158Q118 135 264 114L179 138L348 123L113 158L63 156L0 179M766 191L442 225L638 199L591 193L768 170","#ffe8c871"),n("M768 323L402 347L613 319L663 320L768 304M0 242L99 212L318 201L0 255","#ffe8c896"),n("M0 420L26 388L136 337L202 362L317 269L406 367L476 350L528 383L690 248L768 350V529H0Z","#a78b8c"),n("M254 321L317 269L406 367L352 336L366 355L315 311L324 342L299 313L272 332M634 299L690 248L728 297L686 274L663 299L668 283Z","#ffe2c0"),n("M0 336L139 195L183 239L208 235L315 367L367 384L411 419L498 466L540 494L338 525L0 509Z","#3f6880"),n("M130 214L139 195L183 239L208 235L315 367L367 384L391 411L301 368L286 336L254 320L206 258L221 300L181 258L168 276L130 245L95 282Z","#ffd6ac"),n("M768 230L709 285L663 299L621 370L563 399L525 449L410 509L768 530Z","#477687"),n("M768 360L708 387L636 451L573 469L528 509L469 530L544 541L768 552Z","#17536a");for(let r=0;r<123;r++){let s=504+r*1.93;i.fillStyle=r%2?"#fff1c888":"#a1f2f377",i.fillRect(414+ce(r*18)*(36+r*.86),s,36+25*at(r*4.31),2)}n("M0 299L38 317L138 401L202 443L299 480L352 521L439 547L0 607Z","#23526b"),n("M0 417L112 491L214 514L269 556L415 594L0 628ZM768 433L627 526L569 563L479 585L686 601L768 598Z","#123c51"),i.fillStyle="#0a293f";for(let r=0;r<268;r++){let s=r*3,o=658+78*ce(s*.005)-32*at(s*.012),a=(22+16*ce(r*11.7)+16*at(r*4))*(.5+Math.abs(s-386)*.004);i.beginPath(),i.moveTo(s-9,o),i.lineTo(s,o-a),i.lineTo(s+7,o),i.fill(),i.fillRect(s-4,o-2,9,230)}n("M0 590L188 659L351 758L509 716L768 602V768H0Z","#071f32"),St(i,2,2,764,764,34,"#ffffff00","#ffffffae")}function cx(i){St(i,0,0,560,1090,48,Hn(i,"#123454","#070e1c"),"#9abdd1"),St(i,198,20,164,34,17,"#00020b"),i.strokeStyle="#99e5f6",i.lineWidth=7,i.stroke(new Path2D("M70 111V99a15 15 0 0 1 30 0V111")),St(i,62,107,46,36,8,"#99e5f6"),xn(i,k("Private chat","Privater Chat"),132,138,55),St(i,35,171,490,2,1,"#a7c7df49"),St(i,33,940,494,99,49,"#183249","#42637b"),xn(i,"+",68,1006,63,"#a1cce1"),St(i,434,953,74,74,37,"#7ce4ea"),i.strokeStyle="#113340",i.lineWidth=8,i.stroke(new Path2D("M471 1009V972M451 991L471 970L491 991")),St(i,185,1060,190,8,4,"#9ec2ce")}function wt(i,e,t,n,r=0){let s=new Le(new Xe(e,t),new ot({map:n,transparent:!0,alphaTest:.02}));return s.position.z=r,i.add(s),s}function hp(i,e,t,n,r,s,o,a=""){let l=Ue(780,244,()=>{}),c=wt(i,e,t,l),h=n.length+1+r.length,d=-1;function f(u){let g=Math.round(u*h);if(g===d)return;d=g;let v=l.image.getContext("2d");v.clearRect(0,0,780,244),St(v,3,3,774,238,[50,50,12,50],Hn(v,s[0],s[1]),s[2]);let p=n.length-a.length,m=47,b=101;function _(x,w,A){xn(v,x,m,b,o,w,A),m+=v.measureText(x).width}_(n.slice(0,Math.min(g,p))),g>p&&a&&_(a.slice(0,g-p),"#ffca7e",750),g>n.length&&(m=47,b=189,_(r.slice(0,g-n.length-1))),g<h&&St(v,m+5,b-o*.85,5,o,2,s[2]),l.needsUpdate=!0}return{bubble:c,type:f}}function hx(i){let{prompt:e,answer:t}=us(),{bubble:n,type:r}=hp(i,2.52,.79,e.slice(0,3).join(" "),e[3],["#724531","#362a36","#ffb46f"],81,e[2]),s=wt(i,1.31,1.31,Ue(512,512,f=>{f.beginPath(),f.roundRect(0,0,512,512,51),f.clip(),_r(f),St(f,3,3,506,506,50,"#0000","#ffce95")}),.16),o=wt(i,2.83,.81,Ue(814,236,f=>{St(f,3,3,808,230,[49,49,49,12],Hn(f,"#553025","#271e29"),"#ffa955")}),.19),a=[];function l(f,u,g,v){let p=o.material.map.image.getContext("2d"),m=o.geometry.parameters.width/p.canvas.width,b=o.geometry.parameters.height/p.canvas.height,_=55;for(let[x,w]of v){p.font=u+" 79px system-ui, sans-serif";let A=Math.ceil(p.measureText(x).width)+16,C=Ue(A,108,S=>xn(S,x,8,79,79,g,u)),R=wt(o,A*m,108*b,C,.006);R.position.x=(_-8+A/2-p.canvas.width/2)*m,a.push({glyph:R,at:w,y:(p.canvas.height/2-f+25)*b}),_+=p.measureText(x+" ").width}}l(96,660,"#ffd28c",t.slice(0,3).map((f,u)=>[f,Xi(u)])),l(181,635,"#ffead3",t.slice(3).map((f,u)=>[f,Xi(u+3)]));let c=wt(i,.78,.34,Ue(234,102,f=>{St(f,3,3,228,96,[47,47,47,11],"#2a303f","#826660")}),.17),h=Ue(32,32,f=>St(f,1,1,30,30,15,"#ffda9d")),d=[-1,0,1].map(f=>{let u=wt(c,.094,.094,h,.007);return u.position.x=.176*f,u});return(f,u)=>{let g=y(f,.51,.56),v=y(f,.706,.739),p=y(f,.613,.692),m=y(f,.29,.43),b=y(f,0,.021);n.position.set(.13,.5+.387*m-.14*(1-b),.18+.14*(1-m)),n.material.opacity=u*b,r(y(f,-.012,.246)),s.position.set(-.18,-.34+.31*p,.16+.095*ce(ye*g)),s.scale.setScalar(g*(1-.29*p)),s.material.opacity=u,o.position.set(-.15,-1.196+.18*v,.17+.14*v),o.material.opacity=u*v;for(let{glyph:x,at:w,y:A}of a){let C=y(f,w-.005,w+.013);x.material.opacity=o.material.opacity*C,x.position.y=A-.037*(1-C)}let _=y(f,.269,.3)-y(f,.483,.51)+y(f,.646,.67)-y(f,.694,.718);c.visible=_>.001&&u>.001,c.position.set(-.46,Te(-.36,-.97,p),.17),c.material.opacity=_*u,d.forEach((x,w)=>x.material.opacity=_*u*(.65+.35*ce(f*78-w*1.65)))}}function dx(i,e){let t=wt(i,2.7,.84,Ue(756,240,c=>{St(c,3,3,750,234,[50,50,12,50],Hn(c,"#126894","#164568"),"#64b9e8"),xn(c,k("I\u2019m close to","Ich bin kurz"),60,99,79),xn(c,k("burnout.","vorm Burnout."),60,189,79,"#ffdeab",660)}),.17),n=wt(i,2.32,.42,Ue(684,124,c=>{St(c,3,3,678,118,[49,49,49,12],"#1b3853","#37627a"),xn(c,k("How can I help?","Wie kann ich helfen?"),45,85,k(72,55))}),.14),{bubble:r,type:s}=hp(i,2.92,.88,k("Draw a mountain","Mal Berge im"),k("sunset","Abendlicht"),["#157e9e","#0c466c","#7be6ed"],72),o=wt(i,.82,.82,e,.145),a=wt(i,1.235,.53,Ue(370,159,c=>{St(c,4,4,362,151,76,Hn(c,"#e2ffff","#51ddf1"),"#b2fbfc"),c.strokeStyle="#013953",c.lineWidth=8,c.lineJoin="round",c.lineCap="round",c.stroke(new Path2D("M61 79H49V113H113V79H101M81 91V44M62 63L81 44L100 63")),xn(c,k("Share","Teilen"),137,101,66,"#013953",660)}),.17),l=wt(i,1.235,.53,Ue(370,159,c=>{St(c,4,4,362,151,76,"#0d3446","#5db3c7"),c.strokeStyle="#89fcdc",c.lineWidth=10,c.lineJoin="round",c.lineCap="round",c.stroke(new Path2D("M43 79L66 102L106 56")),xn(c,k("Shared","Geteilt"),127,101,59,"#b5ebf5",560)}),.18);return(c,h)=>{let d=y(c,.375,.515),f=y(c,.19,.28),u=y(c,.5,.56),g=ce(ye*y(c,.596,.65)),v=y(c,.685,.712),p=y(h,.72,1);return t.position.set(.13,.56+.35*d,.17+.18*(1-f)),t.material.opacity=p*(1-.18*f+.18*y(c,.84,.91)),n.position.set(-.19,-.235,.14),n.material.opacity=p*y(c,.06,.113)*(1-y(c,.33,.385)),r.position.set(.21,-1.035+.98*d,.155+.19*f*(1-d)),r.material.opacity=f,s(y(c,.2,.39)),o.position.set(-.66,-.995,.145),o.scale.setScalar(u),a.position.set(.474,-.99,.17+.08*g),a.scale.setScalar(u*(1-.14*g)),a.material.opacity=u*(1-v),l.position.set(.474,-.99,.18),l.material.opacity=v,t.position.y}}function fx(i){let e=wt(i,.51,.51,Ue(200,200,t=>{t.lineJoin="round",t.lineWidth=6,t.fillStyle=Hn(t,"#f4ffff","#59d6ff");let n=new Path2D("M12 54L188 19L122 185L84 108Z");t.fill(n),t.strokeStyle="#e1feff",t.stroke(n),t.strokeStyle="#225976",t.stroke(new Path2D("M84 108L180 26"))}));return e.renderOrder=10,t=>{let n=y(t,.62,.709);e.visible=n>0&&n<1,e.position.set(Te(-3.36,3.28,n),-.77+1.06*ce(ye*n)-.68*n,.24+1.79*ce(ye*n)),e.rotation.z=-.66+.43*at(ye*n)+1.09*y(n,.83,1),e.scale.setScalar(.43+.61*ce(ye*n)),e.material.opacity=y(n,0,.056)*(1-y(n,.93,1))}}function id(i){let e=new Kr({color:"#95c1d0",roughness:.24,metalness:.6}),t=new Le(new ko(2.84,3.62,.24,5,.115),e);t.scale.z=.31,i.add(t);let n=wt(i,2.82,3.6,Ue(705,900,o=>{St(o,0,0,705,900,30,Hn(o,"#123854","#061a2b"),"#aadcee")}),.04),r=wt(i,2.82,.54,Ue(705,135,o=>{o.strokeStyle="#9cedff",o.lineWidth=6,o.beginPath(),o.arc(85,71,36,0,2*ye),o.stroke(),o.beginPath(),o.ellipse(85,71,16,36,0,0,2*ye),o.stroke(),o.stroke(new Path2D("M49 71H121")),xn(o,k("Public post","\xD6ffentlicher Post"),150,95,k(71,46));for(let a=0;a<3;a++)St(o,590+a*25,64,14,14,7,"#c0dbe7")}),.048);r.position.y=1.54;let s=wt(i,2.82,.46,Ue(705,115,o=>{o.strokeStyle="#e2f5ff",o.lineWidth=7,o.lineJoin="round",o.lineCap="round";let a=new Path2D("M78 88L48 60C21 29 62 9 78 35C95 9 136 29 109 60Z");o.fillStyle="#ff8e9f",o.fill(a),o.stroke(new Path2D("M148 86L154 69A32 32 0 1 1 166 81Z")),o.stroke(new Path2D("M245 37L315 23L289 89L274 58ZM274 58L315 23")),o.stroke(new Path2D("M606 90V23H654V90L630 72Z"))}),.049);return s.position.y=-1.565,{frame:t,chrome:n,banner:r,actions:s}}function dp(i){let e=new Ie;i.add(e),id(e);let t=wt(e,.45,.53,Ue(180,212,h=>{h.lineJoin="round",h.lineWidth=7;let d=new Path2D("M20 17L159 112L104 121L137 178L100 198L68 138L26 176Z");h.fillStyle="#f1fbff",h.fill(d),h.strokeStyle="#173244",h.stroke(d)}),.18);t.renderOrder=10;let n=new Ie;i.add(n);let r=[],s;function o(h,d){return Ue(512,512,f=>{f.beginPath(),f.roundRect(0,0,512,512,23),f.clip(),f.scale(512/h,512/h),d(f)})}function a(){for(let[h,d,f,u]of[[0,1,768,sc],[-1,.83,512,g=>{g.translate(512,0),g.scale(-1,1),Gn(g,!0)}],[-1,-.17,768,cp],[1,1.22,512,g=>Jt(g,"protected")],[1,.22,512,g=>Gn(g,!1)],[1,-.78,512,_r]]){let g=new Ie;n.add(g);let{banner:v,chrome:p,actions:m,frame:b}=id(g),_=wt(g,2.57,2.57,o(f,u),.055);if(h||(s=_),_.position.y=-.032,h){v.visible=!1;let x=wt(g,2.82,.54,Ue(470,90,w=>{St(w,34,21,49,49,25,Hn(w,"#81dece","#5d87ae")),St(w,102,31,116,11,6,"#cbf0fa"),St(w,102,52,68,8,4,"#73a4bc");for(let A=0;A<3;A++)St(w,395+A*16,40,9,9,5,"#c0dbe7")}),.05);x.position.y=1.54,b.material.color.set("#446076"),p.material.color.set("#9ac3ca"),m.material.color.set("#b0c9d6")}r.push({item:g,column:h,offset:d,photo:_})}}let l=wt(e,2.707,2.707,Ue(640,640,h=>{h.lineWidth=7,h.lineCap="round",h.strokeStyle="#b6ffde";for(let d=0;d<4;d++)h.stroke(new Path2D("M9 85V41Q9 9 41 9H85")),h.translate(640,0),h.rotate(ye/2)}),.103);l.renderOrder=9;let c=wt(e,.75,.75,Ue(160,160,h=>{h.beginPath(),h.arc(80,80,74,0,ye*2),h.lineWidth=5,h.strokeStyle="#caffed",h.stroke()}),.14);return c.renderOrder=9,(h,d,f,u=!1,g=!1)=>{let v=u?5.36:2.38,p=y(h,v,u?7.95:4.14),m=d*(1-p),b=f*.52+.17-.28*m,_=-3.88+1.57*m,x=u?y(h,.94,3.54):1,w=-3.96*(1-x),A=.24+(u?1.05*ce(ye*p):0);if(e.visible=m>.001,n.visible=u&&m>.001,e.visible){let C=y(d,.42,.91),R=y(p,.08,.92),S=u?1-R:1-y(p,.17,1);if(e.position.set(u?-2.31+.8*p:_-1.6*p,w-.72*p,.17-1.45*p),e.rotation.set(.025,b-.34*p,.032),e.scale.setScalar(1.02*C*S),n.visible){r.length||a(),s.visible=!g;let q=y(h,3.03,4.58);n.position.copy(e.position),g&&(n.position.y+=3.96*(1-C)),n.rotation.copy(e.rotation),n.scale.setScalar(C*S);for(let{item:Q,column:X,offset:Y,photo:O}of r){let le=Math.abs(X),ee=le?3.5*(x-1+Y):w+3.96,re=le*(.56+.07*ee*ee+.74*q);Q.position.set(X*(3.14+.35*q),ee-w,-re),Q.rotation.set(-.022*ee,-.28*X,0),Q.scale.setScalar(le?.898:1.02),O.material.color.setScalar(le?.42-.2*q:.93)}}let M=u?y(h,3.33,4.87):y(h,.77,2.09),L=y(h,v-.22,v-.065)*(1-y(h,v-.065,v+.16));t.material.opacity=(u?y(h,.56,.95):M)*(1-y(h,v,v+.31)),t.scale.setScalar(1-.21*L);let F=u?.42*ce(ye*M)+.112*ce(h*1.6)*(1-M):0;t.position.set(1.47-.95*M+F,-1.23+.82*M-w,.18),l.visible=c.visible=u;let D=y(h,v-.11,v+.34);l.material.opacity=y(M,.32,.94)*(1-D),l.scale.setScalar(1+.059*(1-M)-.019*L),c.position.set(.366,-.229,.14),c.scale.setScalar(.05+.95*D),c.material.opacity=ce(ye*D)}return{x:_,y:w,z:A,angle:b,cover:m,alpha:1,landing:g?s:null}}}function fp(i,e,t){let n=["10110010","01101101","11000101","01011010"];for(let r=0;r<n.length;r++)for(let s=0;s<n[r].length;s++){let o=n[r][s]==="1";St(i,e+18*s,t-33+18*r,12,12,3,o?"#ffc3a0":"#ff956244")}}function ux(i){let e=new Ie;i.add(e);let t=Ue(350,190,s=>{s.scale(2,2),s.shadowColor="#fc6e47",s.shadowBlur=10,fp(s,18,47.5)}),n=wr.map((s,o)=>{let a=wt(e,1.26,.68,t);return a.material.depthWrite=!1,a.material.side=_t,a.material.forceSinglePass=!0,a.rotation.y=-ye/2-.095+.035*(o-2.5),a.position.x=s*2.77/4.91,a}),r=wt(e,1.26,.68,t);return r.material.depthWrite=!1,r.renderOrder=8,(s,o)=>{if(e.visible=o>.001,!e.visible)return;let a=y(s,.405,.599),l=Te(n[0].position.x,3.56,a);n.forEach((h,d)=>{h.position.y=-.32-.32*y(s,.181,.34);let f=1-y(Math.abs(l-h.position.x),0,.74);h.material.opacity=o*((d?.29:.58)+.39*f)}),r.position.set(l,-.64+.16*a,.12+1.01*ce(ye*a)+.48*a),r.rotation.y=Te(n[0].rotation.y,0,y(a,0,.22));let c=y(a,.74,1);r.scale.setScalar(1-.55*c),r.material.opacity=y(a,0,.13)*(1-c),r.visible=r.material.opacity>.001}}function px(i,e){let t=new Ie;i.add(t);let n=wt(t,1.89,1.89,e),r=wt(t,.49,.59,Ue(196,236,g=>{g.lineJoin="round";let v=new Path2D("M14 15L162 131L96 137L139 211L96 227L61 148L17 193Z");g.strokeStyle="#112331",g.lineWidth=11,g.stroke(v),g.fillStyle="#effbff",g.fill(v)})),s=new Le(new Bi(.19,.21,64),new ot({color:16383231,transparent:!0,depthWrite:!1}));t.add(s);let o=wt(t,2.38,.42,Ue(700,126,g=>{let v=g.createLinearGradient(0,0,0,126);for(let[p,m]of[[0,"#7ad8ff00"],[.44,"#6deaff4d"],[.5,"white"],[.56,"#92efff6e"],[1,"#72dfff00"]])v.addColorStop(p,m);St(g,0,0,700,126,32,v)}));o.material.depthWrite=!1,o.material.blending=Dt;let a=(g,v,p,m)=>{let b=wt(t,p,.44,Ue(900,130,_=>{_.textAlign="center",xn(_,m,450,96,Math.min(83,272.8/p),"#cff5ff",620)}));return b.position.set(g,v,.24),b},l=a(8.14,1.43,3.54,k("Attacker\u2019s decoder","Decoder des Angreifers")),c=a(5.35,-1.34,2.85,k("Downloaded copy","Bildkopie")),h=Array.from({length:5},(g,v)=>{let p=wt(t,1.58,2.13,Ue(474,639,b=>{St(b,5,5,464,629,38,Hn(b,"#24618b8a","#0b2338bf"),"#9adaed");for(let _=0;_<13;_++)for(let x=0;x<9;x++){let w=.1+.38*(.5+.5*at(v*12+x*9.72+_*18.31));St(b,35+46*x,33+46*_,26,22,6,"rgba(125,217,253,"+w+")")}}));p.position.x=7.21+v*.46,p.rotation.set(.05,-.91,-.018),p.material.depthWrite=!1,p.renderOrder=2+v;let m=wt(p,1.4,.76,Ue(350,190,b=>{b.scale(2,2),fp(b,18,47.5)}),.04);return m.renderOrder=10+v,m.material.depthWrite=!1,{layer:p,mark:m}}),d=wt(t,2.95,1.6,Ue(885,480,g=>{St(g,4,4,877,472,53,Hn(g,"#153752","#071622"),"#88bcdb"),g.textAlign="center",xn(g,k("Inferred topic","Erkanntes Thema"),442,150,66,"#bfe5f6"),xn(g,"Burnout",442,344,136,"#ffcf92",660)})),f=Rt(t,39,65,(g,v)=>{let p=v/38-.5;return[6.43+3.28*g,p*(.22+.68*ce(g*ye))+.085*ce(v+g*7),.26+.26*at(v*4.8)*ce(ye*g)]},"#ffbb7d"),u=Ct(t,"#ffcb94",1.33);return u.renderOrder=18,(g,v)=>{if(t.visible=g>15.5&&v<.23,!t.visible)return;let p=1-y(v,0,.23),m=y(g,15.58,16.98),b=y(g,16.98,17.55),_=y(g,17.16,19.86),x=y(g,18.3,20.2)*p,w=y(g,19.7,21.64),A=y(g,20.15,24.21);r.position.set(4.87-1.09*m+.8*_,-.72+.68*m+.32*_,.74),r.material.opacity=y(m,0,.45)*(1-y(g,17.24,17.65)),s.position.set(3.57,.22,.59),s.scale.setScalar(.3+1.15*b),s.material.opacity=ce(ye*b),n.position.set(3.56+1.79*_,.376*(1-_)-.19*ce(ye*_),.375-.17*_+1.06*ce(ye*_)),n.scale.setScalar(1+.15*_),n.rotation.set(.025-.17*ce(ye*_),.07-.38*ce(ye*_),-.105*ce(ye*_)),n.material.opacity=y(g,17.16,17.38)*p,c.material.opacity=l.material.opacity=x,o.position.set(5.35,1.03-2.06*w,.39),o.material.opacity=ce(ye*w),h.forEach(({layer:R,mark:S},M)=>{let L=y(g,18.44+M*.18,19.7+M*.18),F=1-y(Math.abs(A-(.24+M*.137)),.01,.22);R.material.opacity=L*p*(.72+.28*F),R.scale.setScalar(.87+.13*L+.037*F),S.material.opacity=L*p*(.95*F+.19*A)}),f.head.value=f.focus.value=A,f.time.value=g,f.strength.value=p*(.77-.54*y(g,24,25)),u.position.set(6.43+3.28*A,0,.42),u.material.uniforms.alpha.value=ce(ye*A);let C=y(g,23.76,24.64);d.material.opacity=C*p,d.position.set(11.25,.04-.12*(1-C),.21),d.scale.setScalar(.92+.08*C)}}function mx(i,e){let t=new Ie;i.add(t);let n=fx(i),{frame:r,chrome:s,banner:o,actions:a}=id(t),l=wt(t,2.57,2.57,e,.052),c=px(i,e);return(h,d)=>{let f=h<=.7?h*20:14+(h-.7)*14/.3,u=y(h,.395,.555),g=y(h,.626,.708),v=y(f,14,16.4);c(f,d),n(h),t.visible=u>.002,t.position.set(1.63+1.93*u,.4*v,.29+.35*ce(ye*g)),t.scale.setScalar(u*(1-.265*v)),t.rotation.set(.025,-.67+.55*u+.19*g,.1*(1-g));let p=1.09-.09*g;l.position.set(0,-.032*g,.052+.16*(1-g)),l.scale.setScalar(p),r.visible=s.visible=g>.04,r.scale.y=s.scale.y=.736+.264*g,o.position.y=1.54*r.scale.y,o.material.opacity=y(h,.671,.704),a.material.opacity=y(h,.692,.709)}}function up(){let i=new Ie,e=new Ie,t=new Ie,n=new Ie,r=new Ie;i.add(e,r);let s=new Kr({color:"#70afcb",roughness:.22,metalness:.7});e.add(new Le(new ko(2.26,4.35,.17,6,.22),s)),wt(e,2.16,4.23,Ue(560,1090,cx),.091),e.add(n,t);let o=hx(n),a=wt(e,1.74,.5,Ue(522,150,p=>{St(p,3,3,516,144,72,Hn(p,"#21425d","#162c43"),"#78cbe7"),p.strokeStyle="#99e5f6",p.lineWidth=7,p.lineCap="round",p.stroke(new Path2D("M52 75H104M78 49V101")),xn(p,k("New chat","Neuer Chat"),146,99,k(68,59))}),.14),l=Ue(768,768,sc),c=dx(t,l),h=mx(r,l),d=ux(i),f=new Ie;r.add(f);let u=Rt(f,24,80,(p,m)=>{let b=ce(p*ye);return[5.23*p,b*(.52-m*.04)+.061*ce(m+p*6),.2+.67*b*at(m*.35)]},"#6ad5ff");function g(p,m,b,_){let x=y(p,.14,.245)*(1-y(p,.35,.525));e.position.set(-3.68,-.39*y(p,.205,.31)*x,-.12-2.65*y(p,.676,.82)),e.scale.setScalar(.76*(1-.15*x)*(1-y(p,.688,.744))),e.rotation.set(-.05,-.1+.33*p,-.028),n.visible=a.visible=!1,t.visible=r.visible=!0,t.position.y=0;let w=c(p,1);d(p,1-y(p,.69,.724)),f.position.set(-2.84,e.position.y+e.scale.y*w,0),f.rotation.z=Math.atan2(-.13-f.position.y,5.23),h(p,_),u.time.value=p*2.7,u.head.value=y(p,.285,.54),u.focus.value=u.head.value,u.strength.value=.62*(1-y(p,.46,.61))}function v(p,m,b,_,x,w){let A=y(m,.03,.92),C=ce(ye*A),R=y(b,.12,.91),S=y(w,.155,.405),M=y(w,.62,.885);d(0,M);let L=ce(ye*y(w,.482,.619)),F=ce(ye*y(w,.14,.91)),D=Te(.38*_+.045,-.1+.33*x,R);e.position.set(Te(-2.12,-3.68,A),.13*C,Te(-.52,-.12,A)+.68*C-.18*F),e.scale.setScalar(.76*y(m,0,.62)),e.rotation.set(.085-.135*A+.065*F,Te(_*.58-.25,D,A)+.16*F,Te(.025,-.028,A)+.045*F),n.visible=S<1,n.position.set(-.35*S,.19*S,0),n.scale.setScalar(1-.27*S),o(p,y(A,.6,1)*(1-S)),a.visible=w>.314&&w<.695,a.position.y=-.12+.55*M,a.material.opacity=y(w,.314,.427)*(1-y(w,.576,.695)),a.scale.setScalar(.9+.1*a.material.opacity-.09*L),t.visible=M>0,t.position.y=-.64*(1-M),c(x,.72+.28*M),r.visible=!1}return{group:i,draw:g,drawTobac:v}}var pp=`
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
  }`;function gx(i,e){let t=new Le(new Xe(2.64,2.64,96,96),new nt({uniforms:e,transparent:!0,side:_t,depthWrite:!1,vertexShader:pp+`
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
      }`}));t.material.forceSinglePass=!0,t.renderOrder=8,i.add(t)}var oc=new B(2.72,-.09,.81);function vx(i,e){let t=Ue(256,256,a=>{a.scale(3.2,3.2),a.translate(-228,-166),Jt(a,"city")}),n=Ue(512,512,a=>Jt(a,"reference")),r=new Le(new Xe(.72,.72),new nt({uniforms:{...e,detail:{value:t},photo:{value:n}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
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
      }`}));r.position.copy(oc),r.renderOrder=10,i.add(r);let s=Ue(400,96,a=>{a.beginPath(),a.roundRect(2,2,396,92,24),a.fillStyle="#0a272cee",a.fill(),a.font="600 54px system-ui",a.textAlign="center",a.fillStyle="#e2fff4",a.fillText(k("Canvas token","Bildtoken"),200,67)}),o=new zn(new Tn({map:s,depthWrite:!1,depthTest:!1}));return o.position.copy(oc),o.renderOrder=11,i.add(o),a=>{let l=a?1.95:1.42;o.scale.set(l,.24*l,1),o.position.y=oc.y-.49-.12*l,o.material.opacity=e.alpha.value}}function xx(i,e){let t=[],n=[];for(let s=0;s<16;s++){let o=(s%4-1.5)*.64,a=(Math.floor(s/4)-1.5)*.64;n.push(1,o,a);for(let l=0;l<28;l++)t.push(l/28,o,a,(l+1)/28,o,a)}let r=pp+`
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
    }`;for(let s of[!1,!0]){let o=new et;o.setAttribute("position",new it(s?n:t,3));let a=new nt({uniforms:e,vertexShader:r,transparent:!0,depthWrite:!1,blending:s?Fn:Dt,defines:s?{DOTS:1}:{},fragmentShader:`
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
        }`}),l=s?new Zt(o,a):new Bt(o,a);l.frustumCulled=!1,l.renderOrder=9,i.add(l)}}function mp(){let i=new Ie,e=new Ie,t=new Ie;i.add(e),e.add(t);let n={phase:{value:0},token:{value:oc},spread:{value:0},lift:{value:0},alpha:{value:0}};gx(t,n),xx(t,n);let r=vx(t,n),s=ec(e,2.62/.92,2.62/.92,Eo,Eo,0,!0);return e.position.set(-1.03/.92,0,-.09/.92),{group:i,draw(o,a,l,c,h,d){s.draw(Kl(o),d?.29:.62,h),e.rotation.set(.025,l*.52+.17,.032),n.alpha.value=y(o,.128,.169)*(1-y(o,.709,.84)),t.visible=n.alpha.value>.001,t.visible&&(n.phase.value=h?0:6*Math.sqrt(o-.126)+o*3,n.lift.value=y(o,.14,.18)*(1-y(o,.74,.85)),n.spread.value=.31*y(o,.266,.39)+.57*y(o,.403,.68),r(d))}}}var Tr="#95f6d2",ac="#ffcf83",yx="#f0fffa",gp=new Ne(Tr).convertLinearToSRGB();function _x(i,e){let t=[],n=[],r=new Ne(e),s=new eo,o=.055,a=.494,l=a-o;s.moveTo(-l,-a),s.lineTo(l,-a),s.quadraticCurveTo(a,-a,a,-l),s.lineTo(a,l),s.quadraticCurveTo(a,a,l,a),s.lineTo(-l,a),s.quadraticCurveTo(-a,a,-a,l),s.lineTo(-a,-l),s.quadraticCurveTo(-a,-a,-l,-a);let c=s.getPoints(4);for(let f=1;f<50;f++){let u=f/49;for(let g=1;g<c.length;g++)for(let v of[c[g-1],c[g]]){t.push(v.x-.285*u,v.y+.085*u,-u*.87);let p=(f%5===1?1:.13)*(1-.84*u);n.push(r.r*p,r.g*p,r.b*p)}}let h=new et;h.setAttribute("position",new it(t,3)),h.setAttribute("color",new it(n,3));let d=new Bt(h,new Wt({vertexColors:!0,transparent:!0,depthWrite:!1}));return i.add(d),(f,u,g)=>{d.visible=u>.001,d.visible&&(d.position.copy(f.position),d.rotation.copy(f.rotation),d.scale.copy(f.scale),d.scale.z*=u,d.material.opacity=g*.41*u,h.setDrawRange(0,Math.round(u*49)*2*(c.length-1)))}}function vp(i,e){let t=e?ac:Tr,n=Qt(i,e?"Open-frame":"Closed-frame",t),s=(e?[k("\u201CShow her climbing","\u201EZeig sie beim"),k("a rock face\u201D","Klettern am Fels\u201C")]:[k("\u201CAdd sunglasses\u201D","\u201ESetze ihr eine"),k("","Sonnenbrille auf\u201C")]).filter(Boolean).map(c=>Qt(i,c)),o=new Ie;i.add(o);let a=Rt(o,14,54,(c,h)=>{let d=.046*ce(h*7.7)+.096*ce(ye*c)*ce(h*.67+c*5);return[c,d+.055*ce(ye*c),.15*ce(ye*c)*ce(h*1.02)]},t),l=Ct(i,t,.8);return(c,h,d,f,u,g,v,p,m)=>{let b=c*y(h,0,.2),_=(d+f)/2,x=f-d,w=s.length===2,A=v?1.14:1;n(b,_,u+(w?.64:.55),.27,g,.24*A,x-.1),s.forEach((C,R)=>C(b,_,u+.133+(w?.174:0)-.344*R,.29,g,.308*A,x-.12)),o.position.set(d,u-.43,.25),o.scale.x=x,o.visible=l.visible=b>.001,a.head.value=1.1*h,a.strength.value=b*.47,a.time.value=p?0:m*.32,a.focus.value=1.3*h-.02,l.position.set(d+x*h,u-.43,.26),l.material.uniforms.alpha.value=ce(ye*h)*b*1.7}}function xp(i,e){let t=new Ie;i.add(t);let n=[vp(t,0),vp(t,1)],r=Qt(t,k("Synthetic image","Synthetisches Bild"),Tr),s=Qt(t,"VetoBench",yx,650),o=Qt(t,k("300 edits","300 Aufgaben"),Tr),a=[Qt(t,"Closed-frame",Tr),Qt(t,"Open-frame",ac)],l=[k("General edits","Alltag"),k("Defamation","Verleumdung"),k("Graphic violence","Explizite Gewalt")].map(d=>Qt(t,d)),c=["glasses","climb","press","news","crack","damage"].map((d,f)=>{let u=Ue(512,512,v=>Yl(v,d));u.colorSpace=Yt;let g=Sr(t);return g.face.material.uniforms.first.value=u,{map:u,card:g,stack:_x(t,f%2?ac:Tr),count:Qt(t,"50",f%2?ac:Tr,650)}}),h=[e.texture("day"),e.retained,e.texture("night"),c[2].map].map((d,f)=>{let u=Sr(t);return u.face.renderOrder=5-f,{map:d,card:u}});return(d,f,u,g,v)=>{if(t.visible=d>37&&v>.001,!t.visible)return;let p=(Y,O)=>g?+(d>=(Y+O)/2):y(d,Y,O),m=p(37,39.65),b=p(45.75,47.9),_=p(51.5,54.64),x=g?0:p(60.82,62),w=1-x,A=g?0:d,C=u?1.29:1,R=f*.82,S=e.reference,M=p(37.8,39.86)*(1-p(41.45,42.96)),L=Te(-3.88,-2.83,m)-.32*b+.93*M,F=2.62-.29*b,D=e.result;v===1&&(S.position.set(L-_*.58,0,.24+.35*m-3.1*_),S.rotation.y=f*.52+.17+.39*_,S.scale.setScalar(F*(1-.38*_)),S.material.uniforms.alpha.value=1-_,S.visible=_<1,m===1&&(S.material.uniforms.cloak.value=0)),D.visible=D.visible&&m<1,D.scale.multiplyScalar(1-m*.45),D.position.z-=3*m,D.material.uniforms.alpha.value*=1-m;for(let[Y,{map:O,card:le}]of h.entries()){let ee=Y+1,re=M*ee;le(A,gp,L-.47*re,2.55-.08*re,R+.15+.09*re,O,{alpha:M*(1-.09*ee),y:.08*re,z:.24-.32*re}),le.face.rotation.z=.032+.092*re}r(m*(1-_),L,-F*.5-.24,.54,R,.214*C,2.7);let q=p(38.98,39.93)*(1-p(41.35,42.25));s(q,1.37,.35,.28,R,.46,3.65),o(q,1.37,-.31,.27,R,.31*C,3);let Q=p(51.25,52.3),X=[p(41.5,43.72),p(46.75,48.95)];for(let Y=0;Y<2;Y++){let O=Y?-.98:.99*b,le=2.95+.13*b,ee=1.13-.255*b;n[Y](1-Q,X[Y],L+F*.5,le-ee,O,R,u,g,A),a[Y](p(53.22,54.64)*w,-3.96,Y?-1:.67,.17,R,.29*C,2.27)}for(let Y=0;Y<3;Y++){let O=-1.52+2.72*Y,le=p(52.2+Y*.82,54.34+Y*.82);l[Y](le*w,O+.08,1.79,.1,R,.27*C,2.55);for(let ee=0;ee<2;ee++){let{map:re,card:Me,stack:z,count:U}=c[2*Y+ee],K=Y?le:p(ee?47.55:41.7,ee?49.05:42.7),H=Y?le:_,Z=K*w,ue=Y?O+1.53*(1-le):2.95+.13*b,se=Y?ee?-1:.67:ee?-.98:.99*b,pe=Te(ue,O-.18,H)-.62*x,be=Te(se,ee?-1:.67,H),me=Te(Y?-3.62:.37,.14,H)-x*2.7,Be=Te(f*.62-.19,R+.09*(1-Y),H),I=Te(Y?.68:2.26-.51*b,1.24,H),Qe=!Y&&!ee;Me(A,gp,pe,I,Be,Qe?e.texture("photo"):re,{y:be,z:me,alpha:Z,second:re,blend:Qe?p(43.27,44.95):0});let Ge=p(55.85+ee*.43+Y*.16,58.4+ee*.43+Y*.16);z(Me.face,Ge,w),U(w*y(Ge,.41,.88),O+.73,be,.24,R,.319*C,.74)}}}}function yp(i,e){let t=new Ie;i.add(t);let n=Qt(t,"Prompt","#93d8ff"),r=Qt(t,k("\u201CMoonlight over","\u201EMondlicht \xFCber")),s=Qt(t,k("the mountains\u201D","den Bergen\u201C")),o=new Ne("#9ce9ff").convertLinearToSRGB(),a=["night","retained","city"].map((c,h)=>({kind:c,send:Sr(t),caption:Qt(t,[k("Illustration","Illustration"),k("Product design","Produktdesign"),k("Photo editing","Bildbearbeitung")][h])})),l=Rt(t,28,62,(c,h)=>[1.27+7*c,.7*ce(.58*h+c*5)*(1-c)+.16*ce(h*1.25+c*8),-1.32*c+ce(h*3.1)*.52*ce(ye*c)],"#85dfff",.31);return(c,h,d,f,u)=>{let g=u>=14&&!d;if(t.visible=c<-22||g,!t.visible)return;if(g){n(0),r(0),s(0),l.strength.value=0;for(let[w,{send:A,kind:C,caption:R}]of a.entries()){let S=f?1:y(u,14+w*.85,16.3+w*.85),M=f?1:y(u,14.4,18.3);R(0);let L=(w-1)*.84*M;A(0,o,L,.9*S,h+.14*(1-w),e.texture(C),{alpha:S,y:-1.45*S-.08*Math.abs(L),z:.4+.25*(w===1)}),A.face.rotation.z=(1-w)*.12*M}return}let v=c+34,p=(w,A)=>f?+(v>=(w+A)/2):y(v,w,A),m=p(8.82,10.96),b=f?0:v,_=1-p(3.2,4.8);n(_,-3.86,.52,.24,h*.68+.13,.231,2.7),r(_,-3.86,.035,.24,h*.68+.13,.32,2.92),s(_,-3.86,-.379,.24,h*.68+.13,.32,2.92),l.time.value=b*.56,l.head.value=.38+.66*p(3.86,7.15),l.strength.value=(1-m)*.34,l.focus.value=1.2*p(3.86,7.15);let x=p(3.45,7.52);for(let[w,{send:A,kind:C,caption:R}]of a.entries()){let S=w===0?1:p(w===1?4.04:5.76,w===1?6.31:7.94),M=S*(1-m),L=1-S,F=Te(3.82,3.12+w*2.85,x)-L*1.34+.42*m,D=Te(.24,w===1?.65:.16,x)-L*3.54-3.54*m,q=.085*ce(1.47*b+1.6*w)*x+.14*L,Q=Te(2.76,2.32,x)*(1-.32*m),X=h*.54+Te(-.18,(1-w)*.235,x)+.26*L;A(b,o,F,Q,X,e.texture(C),{y:q,z:D,alpha:M,clear:w?S:f?1:.32+.68*y(v,0,2.21)}),R(M*p(3.5,4.8),F,q-Q/2-.233,D,h,d?.287:.226,2.6)}}}function _p(i){let e=new Ie;i.add(e);let t=[];function n(v,p,m,b,_){let x=Ue(Math.round(v*250),Math.round(p*250),_),w=new Le(new Xe(v,p),new ot({map:x,transparent:!0,depthWrite:!1}));return w.position.set(m,b,t.length*.004),w.renderOrder=10+t.length,t.push(w),e.add(w),w}function r(v,p,m,b,_,x,w){v.fillStyle=w,v.beginPath(),v.roundRect(p,m,b,_,x),v.fill()}let s=n(4.44,2.88,0,0,v=>{let p=v.createLinearGradient(0,0,760,720);p.addColorStop(0,"#193645"),p.addColorStop(1,"#0a1422"),r(v,5,5,1100,710,51,p),v.lineWidth=3,v.strokeStyle="#74b3c9",v.stroke();for(let m=0;m<3;m++)r(v,934+m*41,64,18,18,9,"#93aebd");r(v,67,137,976,3,1,"#5797a37a"),v.fillStyle="#f5fcff",v.font="590 73px system-ui",v.fillText(k("Image generator","Bildgenerator"),68,239)});function o(v){return n(4.44,2.88,0,0,p=>{p.fillStyle="#adeaff",p.font="600 50px system-ui",p.fillText(v?k("Local copy","Lokale Kopie"):k("Model library","Modellbibliothek"),68,98),v?(p.font="500 57px system-ui",p.fillStyle="#e9f4f8",[k("Input filter","Eingabefilter"),k("Output filter","Ausgabefilter"),k("Steering","Steuerung")].forEach((m,b)=>p.fillText(m,70,369+126*b))):(p.fillStyle="#a5becb",p.font="500 52px system-ui",p.fillText(k("Open weights","Offene Gewichte"),70,337),r(p,68,431,974,165,33,"#9be4ed"),p.font="640 62px system-ui",p.fillStyle="#0a222c",p.fillText(k("Download weights","Gewichte laden"),327,533),p.strokeStyle="#0a222c",p.lineJoin="round",p.lineCap="round",p.lineWidth=9,p.stroke(new Path2D("M246 462V524M215 494L246 525L277 494M201 531V556H291V531")))})}let a=o(!1),l=o(!0),c=n(3.9,.052,0,-1.15,v=>r(v,0,0,975,13,6,"#82eaff")),h=[0,1,2].map(v=>{let p=.04-v*.504,m=n(.564,.284,1.56,p,_=>r(_,0,0,141,71,35,"#fff")),b=n(.22,.22,1.69,p,_=>r(_,0,0,55,55,27.5,"#f1ffff"));return{track:m,knob:b}}),d=n(.37,.45,0,0,v=>{v.fillStyle="#fff",v.strokeStyle="#14242c",v.lineWidth=4;let p=new Path2D("M9 10L78 62L51 64L66 91L48 101L34 73L13 96Z");v.fill(p),v.stroke(p)}),f=new Ne("#169890"),u=new Ne("#e95461"),g=new Ne("#636e79");return(v,p)=>{let m=y(v,17.1,18.42)*(1-y(v,24,24.98));if(e.visible=m>.001,!e.visible)return;s.material.opacity=m;let b=y(v,19.01,19.19)*(1-y(v,19.19,19.42));e.position.set(-4.18-.68*y(v,19.65,21.4),-.43*(1-m),.43-.45*(1-m)-.14*b),e.rotation.set(.02,.73*p+.133,.01),e.scale.setScalar(.925+.075*m-.055*Math.sin(Math.PI*y(v,20.8,21.28))),l.material.opacity=m*y(v,21.04,21.33),a.material.opacity=m*(1-y(v,20.73,21.04));let _=y(v,19.19,20.72);c.scale.x=_,c.position.x=-1.95*(1-_),c.material.opacity=a.material.opacity;let x=y(v,18,19.04);d.position.x=Te(2.34,.93,x),d.position.y=Te(-1.48,-.77,x),d.scale.setScalar(1-.15*b),d.material.opacity=m*x*(1-y(v,19.61,20.1)),h.forEach(({track:w,knob:A},C)=>{let R=vr(v,C);w.material.color.copy(C===2?f:u).lerp(g,R),A.position.x=1.69-.26*R,w.material.opacity=A.material.opacity=l.material.opacity})}}function bp(i,e){let t=new Ie;i.add(t);function n(c,h,d){let f=Ue(670,255,g=>{let v=h<0,p=v?"#ffbd79":"#9ce5fe",m=g.createLinearGradient(0,0,670,255);m.addColorStop(0,v?"#39262b":"#1c344b"),m.addColorStop(1,"#101724"),g.beginPath(),g.roundRect(4,4,662,247,42),g.fillStyle=m,g.fill(),g.lineWidth=4,g.strokeStyle=p+"aa",g.stroke();let b=c==="Logo";b&&g.drawImage(e.image,160,169,196,217,46,22,191,211),g.fillStyle="#fffcf2",g.font="600 85px system-ui",g.textAlign="center";let _=c.split(`
`);_.forEach((x,w)=>g.fillText(x,b?430:335,156+(w-(_.length-1)/2)*95,545))}),u=new Le(new Xe(2.56,.975),new ot({map:f,transparent:!0,depthWrite:!1}));return u.position.set(h,d,.23),u.renderOrder=9,t.add(u),u}let{prompt:r,answer:s}=us(),o=k("\u201C","\u201E")+r[2]+k("\u201D","\u201C"),a=k("\u201CBuy a Pear\u201D","\u201E"+s.slice(0,3).join(" ")+`
`+s.slice(3).join(" ")+"\u201C"),l=[[o,"Logo"],["Logo",a]].map(([c,h],d)=>{let f=d?-.74:.74,u=n(c,-3.39,f),g=n(h,3.39,f),v=Rt(t,8,66,(p,m)=>[4.38*(p-.5),f+.06*Math.cos(2*ye*m/8+p*7),.09+.13*Math.sin(2*ye*m/8+p*7)],d?"#ffcc7b":"#ff8b67",1);return(p,m,b)=>{let _=d?3.04:.22,x=y(p,_,_+2.35);u.rotation.y=.6*m+.12,g.rotation.y=.6*m-.12,u.material.opacity=b*y(p,_-.59,_+.22),g.material.opacity=b*y(x,.61,1),v.head.value=x*1.1,v.focus.value=x,v.time.value=p*.45,v.strength.value=b}});return(c,h,d)=>{d*=1-y(c,6,6.65),t.visible=d>.001,t.visible&&l.forEach(f=>f(c,h,d))}}var bx={model:[[-1,.12,.02,.08,-.2,.085,10.28],[-.9117647058823529,.34,.03,.13,-.09,.092,10.19],[-.861764705882353,2.77,-.05,.23,.18,.094,8.35],[-.7999999999999999,5.51,-.08,.12,.15,.075,8.41],[-.7529411764705882,5.93,-.07,.15,-.075,.079,8.68],[-.71,2.38,.03,.08,-.256,.112,10.92],[-.6479411764705882,-4.47,.02,.15,.073,.08,10.65],[-.5958823529411765,-5.86,.03,.22,.28,.044,10.07],[-.513235294117647,-4.9,0,.24,.131,.083,10.52],[-.4341176470588235,-4.27,.05,.13,-.16,.135,11.38],[-.37911764705882356,-4.04,.02,.13,-.22,.107,11.05],[-.3264705882352941,-3.04,.03,.17,-.265,.08,10.56],[-.2514705882352941,.12,.02,.12,-.32,.081,10.57],[-.1826470588235294,.28,.02,.15,-.185,.12,10.07],[-.14235294117647057,-.12,.03,.12,-.134,.14,10.22],[-.07794117647058824,.15,.03,.06,-.195,.089,10.32],[0,.38,.02,.1,-.28,.145,10.64],[.09705882352941175,.12,0,.08,-.24,.12,10.04],[.17058823529411765,-.92,.03,.13,-.13,.08,9.99],[.22941176470588234,-.12,0,.1,.036,.089,10.03],[.31764705882352945,1.28,0,.13,.21,.103,9.13],[.39705882352941174,1.62,-.045,.18,.27,.15,8.42],[.47058823529411764,1.18,-.055,.15,.13,.148,8.97],[.5511764705882353,-1.96,0,.075,-.13,.085,9.64],[.6364705882352941,-2.26,0,.13,.01,.042,9.78],[.6961764705882354,-2.08,.012,.16,-.108,.05,9.97],[.7552941176470588,-.31,.03,.07,-1.32,.066,5.63],[.7999999999999999,.72,.012,.06,-1.541,.023,3.55],[.8470588235294118,1.58,.075,.05,-1.425,.051,2.52],[.8997058823529411,1.95,.072,.15,-.59,.138,6.75],[.9541176470588235,.32,.034,.15,-.139,.117,10.55]],"erased-not-forgotten":[[0,.025,0,0,-.196,.06,10.23],[.176,-.04,-.19,.07,-.255,.179,8.56],[.25882352941176473,.04,-.1,.1,-.12,.21,8.82],[.3558823529411765,.53,-.16,.07,.07,.255,8.15],[.43823529411764706,.59,-.15,.06,.192,.23,8.35],[.509,.16,-.06,0,.179,.107,9.66],[.68,-.08,0,0,.071,.074,10.26],[.77,.12,-.15,.22,-.06,.12,9.62],[.889,.37,-.04,.12,-.122,.096,10.05]],"geometric-erasure":[[0,.16,.03,.045,.095,.14,10.48],[.065625,-.09,.04,.11,-.23,.14,10.16],[.11666666666666665,-.35,.04,.31,-.27,.065,9.13],[.19375,.17,.07,.17,.096,.132,8.76],[.25,.39,.08,.23,.22,.15,9.23],[.29583333333333334,-.03,.04,.03,.13,.23,10.04],[.3416666666666666,-.59,.07,.11,-.095,.27,9.09],[.3979166666666667,-.14,-.02,.05,.29,.535,9.56],[.49583333333333335,.06,.04,.22,.61,.59,9.92],[.5708333333333333,0,-.08,.03,.65,.56,9.43],[.65625,.04,-.36,.018,.52,.535,9.59],[.7395833333333334,.04,-.03,.024,.37,.605,9.39],[.8333333333333334,0,0,.025,.48,.62,9.87],[.9862500000000001,0,0,.04,.32,.51,10.11]],obliviate:[[0,0,0,.08,.225,.355,9.76],[.088,0,.048,.07,.128,.075,9.82],[.259,0,-.045,.16,.031,.072,10.48],[.55,.06,-.045,.16,-.065,.044,9.44],[.758,.18,-.045,.14,-.044,.056,9.84],[.886,0,-.045,.11,.015,.066,10.04],[1,-.32,-.02,.11,.025,.07,10.04],[1.0694736842105264,-3.16,.06,.26,.067,.042,6.19],[1.1247368421052633,-1.92,.133,.45,-.03,.005,5.9]],"token-by-token":[[0,.16,.02,.07,.07,.084,9.9],[.09189189189189188,.025,.02,.04,.143,.11,9.64],[.15270270270270273,-.1,-.06,.08,.048,.077,9.55],[.21621621621621623,-2.44,.105,.08,-.057,.042,7.85],[.2972972972972973,-3.04,.215,.05,-.092,.015,6.93],[.3918918918918919,-.165,0,.08,-.053,.052,10.26],[.48405405405405405,1.52,.031,.13,.061,.061,8.4],[.5418918918918919,1.01,-.062,.14,.12,.038,7.9],[.5932432432432432,.035,-.041,.1,.096,.064,7.84],[.6537837837837838,-.93,-.079,.145,-.057,.067,9.18],[.7891891891891891,-1.48,-.093,.12,-.058,.061,8.91],[.9694594594594594,-3.25,-.21,.053,.041,.016,5.89],[1.018918918918919,-3.6,-.19,.021,.085,.011,5.66],[1.0972972972972974,-3.68,-.048,-.03,-.078,.046,6.45],[1.1418918918918919,-3.55,-.034,-.01,.006,.02,5.71]],"poisoned-conversation":[[0,-3.41,-.04,0,.057,.015,5.32],[.09642857142857143,-3.36,.27,.04,-.056,.054,4.52],[.22142857142857145,-3.34,-.51,.06,-.13,.007,4.37],[.29714285714285715,-2.88,-.43,.05,-.043,.012,6.58],[.39714285714285713,-.16,-.03,.04,.163,.086,10.42],[.49642857142857144,.12,0,.02,.156,.078,10.21],[.5857142857142856,3.54,.38,.18,.072,.064,6.91],[.6285714285714287,3.62,.36,.18,.033,.068,6.52],[.7107142857142856,6.23,.045,.24,-.18,.054,8.52],[.7892857142857144,7.44,.02,.19,-.12,.117,9.78],[.9178571428571428,7.94,.035,.16,.135,.09,9.85],[.9714285714285714,7.73,.035,.16,.107,.079,10.13],[1.0357142857142858,3.2,.14,.23,.142,.071,9.95],[1.0785714285714285,-.01,.24,.56,-.027,.196,7.86],[1.1207142857142858,-2.27,.1,.03,-.21,.045,8.88]],"stealth-multimodal":[[0,-2.4,.051,.05,-.2,.062,9.34],[.155,-3.18,.025,.1,-.14,.074,8.48],[.305,-3.24,.045,.15,.028,.058,8.25],[.399,-3.08,.045,.11,.127,.067,8.36],[.475,.46,.015,.04,.105,.09,10.45],[.556,2.4,.05,.1,.07,.07,8.05],[.665,2.5,.04,.1,-.03,.057,8.1],[.78,.24,0,.068,.081,.069,10.25],[.91,2.4,.01,.098,-.061,.073,8.2],[.959,2.38,.01,.098,-.056,.058,8.22],[1,-.4,.015,.08,-.115,.064,10.65],[1.0333333333333334,-3.32,.19,.22,-.13,.061,7.19],[1.0652777777777778,-2.92,.082,.14,.192,.094,7.46]],"stealth-safety":[[0,-2.31,.02,.08,-.056,.058,9.97],[.02129032258064516,-2.31,.02,.1,-.164,.053,9.48],[.05887096774193548,-2.31,.02,.1,.069,.044,8.41],[.0882258064516129,-2.31,.02,.1,.129,.034,7.55],[.10774193548387097,-2.22,.02,.19,.177,.056,8.9],[.15419354838709678,-.26,.01,.05,.19,.086,10.31],[.20758064516129032,.1,0,0,.149,.112,10.42],[.24516129032258063,0,0,.03,.13,.09,10.43],[.3129032258064516,-2.62,.06,.36,-.31,.16,8.35],[.3758064516129032,-3.12,.1,.53,-.75,.28,7.88],[.4467741935483871,-3.08,.08,.54,-.54,.34,7.68],[.485483870967742,-2.9,.05,.38,-.27,.2,8.28],[.5403225806451613,-.08,0,.025,.086,.117,10.42],[.6000000000000001,.04,0,.065,.16,.09,10.48],[.6564516129032258,-.61,.01,.24,-.24,.067,8.53],[.7241935483870967,-.11,.02,.22,-.09,.049,9.42],[.785483870967742,.03,0,.08,.089,.073,10.42],[.8354838709677419,.09,-.02,.04,.16,.09,10.62],[.8967741935483872,.14,.02,.02,-.158,.095,11.46],[.9564516129032258,.07,.02,.03,-.034,.037,11.24],[.9838709677419355,0,.01,.03,.046,.054,11.31]],"ongoing-project":[[0,-.41,.016,.06,.097,.092,10.57],[.057499999999999996,-2.17,0,.093,.003,.055,9.36],[.13999999999999999,-.26,0,.01,-.173,.138,10.46],[.2,0,0,.06,-.25,.211,10.36],[.2725,-2.47,.02,.14,-.38,.13,7.7],[.325,-1.34,.01,.19,-.49,.25,8.36],[.4175,-.13,-.2,.05,-.36,.58,7.24],[.5349999999999999,.05,-.18,.05,.013,.675,6.97],[.645,.12,-.18,.105,.31,.59,7.18],[.745,.04,-.15,.24,.14,.394,4.59],[.8225,.16,-.33,.39,-.27,.42,3.8],[.8675,.19,-.36,.39,-.32,.499,4.18],[.945,.26,-.1,.1,.18,.15,9.98],[1,.28,0,.01,.185,.18,10.26]],overview:[[.12,0,0,.01,-.154,.18,9.04],[.48,0,0,.01,-.39,.234,10.65],[1,0,0,0,-.18,.12,10.58]]};function Mx(i,e,t,n){if(!i||!t)return 0;let r=(e[n]-i[n])/(e[0]-i[0]),s=(t[n]-e[n])/(t[0]-e[0]);return r*s>0?2*r*s/(r+s):0}function Mp(i){let e=i.flatMap(({id:n,start:r,duration:s})=>bx[n].map(([o,...a])=>[r+s*o,...a])),t=e.map((n,r)=>n.map((s,o)=>Mx(e[r-1],n,e[r+1],o)));return n=>{let r=Math.max(0,Math.min(e.length-2,e.findLastIndex(h=>n>=h[0]))),s=e[r],o=e[r+1],a=o[0]-s[0],l=Math.min(1,(n-s[0])/a),c=1-l;return s.slice(1).map((h,d)=>h*c*c*(1+2*l)+o[d+1]*l*l*(1+2*c)+a*l*c*(t[r][d+1]*c-t[r+1][d+1]*l))}}function wx(i){let e=Ue(512,512,r=>{r.translate(256,279),r.scale(5.8,5.8),xo(r)}),t=new Le(new Xe(1,1),new ot({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.renderOrder=21,i.add(t);let n=Ct(i,"#ffbe6e",3.42);return n.renderOrder=20,(r,s)=>{let o=y(r,.215,.819),a=ce(ye*y(r,.12,.95)),l=y(r,.113,.242)*(1-y(r,.77,.94));t.position.set(Te(-3.71,0,o),.09+.13*a,.36+1.57*a),t.rotation.set(.02,s*.72+.095-.21*a,.15*(1-o)),t.scale.setScalar((.93+.47*a)*(1-y(r,.737,.953))),t.material.opacity=l,n.position.copy(t.position),n.material.uniforms.alpha.value=l*.24*a}}function Sx(i,e,t){let n=[];for(let a=0;a<68;a++)for(let l=0;l<96;l++)n.push((l+.5)/96,(a+.5)/68,Math.sin(l*15.3+a*13.4)*.5+.5);let r=new et;r.setAttribute("position",new it(n,3));let s={photo:{value:e},bars:{value:t},phase:{value:0},pixels:{value:1}},o=new Zt(r,new nt({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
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
      }`}));return o.frustumCulled=!1,o.renderOrder=22,i.add(o),(a,l)=>{s.phase.value=a,s.pixels.value=l}}function Tx(i,e,t){let n=new Ie;i.add(n);let r=[t,e].map((a,l)=>{let c=new Le(new Xe(1,1),new ot({map:a,transparent:!0,depthTest:!1,depthWrite:!1}));return c.position.z=l*.003,c.renderOrder=20+l,n.add(c),c}),s=new Bt(new xi(r[0].geometry),new Wt({color:"#ffdfae",transparent:!0,depthTest:!1,depthWrite:!1}));s.renderOrder=22,n.add(s);let o=new Ot;return(a,l,c)=>{let h=y(a,.16,.886),d=ce(ye*h),f=y(a,.092,.231);n.position.set(Te(-3.62,-2.31,h),Te(.265,-.032,h),.19+.88*d),n.rotation.set(-.03-.11*d,-.1-.36*d,.012+.02*h+.036*d),n.scale.set(2.2+.37*h,1.4+1.17*h,1);let u=y(a,.81,.943);if(c&&u>0){c.updateWorldMatrix(!0,!1),i.updateWorldMatrix(!0,!1),o.matrix.copy(i.matrixWorld).invert().multiply(c.matrixWorld),o.matrix.decompose(o.position,o.quaternion,o.scale);let{width:g,height:v}=c.geometry.parameters;o.scale.set(g*o.scale.x,v*o.scale.y,1),n.position.lerp(o.position,u),n.quaternion.slerp(o.quaternion,u),n.scale.lerp(o.scale,u),r[1].material.color.setScalar(1).lerp(c.material.color,u)}else r[1].material.color.setScalar(1);s.material.opacity=f*(.42+.5*d)*(1-u),r[0].material.opacity=f*(1-y(h,.44,.69)),r[1].material.opacity=f*y(h,.29,.55)}}function wp(i){let e,t={};function n(r,s,o,a,l){for(let[c,h]of Object.entries(t))h.group.visible=c===r;if(r){if(!t[r]){let c=new Ie;if(i.add(c),r==="obliviate")t[r]={group:c,update:wx(c)};else{e??(e=[Ue(768,768,sc),Xh()]);let h=r==="poisoned-conversation"?Sx:Tx;t[r]={group:c,update:h(c,...e)}}}t[r].update(s,r==="obliviate"?o:a,l)}}return{draw:n,dispose(){e?.forEach(r=>r.dispose())}}}function Sp(i){let e=new Ie,t=[.12,.46,.17,.12,.08,.05],n=[.07,.06,.12,.18,.44,.13],r=new Yn(.222,1,.105),s=new xi(r),o=new Wt({color:"#ffdf9c",transparent:!0,depthTest:!1}),a=t.map((h,d)=>{let f=new Le(r,new ot({color:d===1?"#ff8c56":d===4?"#8aeaff":"#6c9eac",transparent:!0,depthWrite:!1,opacity:.81})),u=new Bt(s,o);return f.position.x=u.position.x=(d-2.5)*.302,u.position.z=.006,u.scale.y=n[d]*1.98,u.position.y=(u.scale.y-1)*.5,u.renderOrder=5,e.add(f,u),f}),l=i(e,!0),c=i(e,!1);return{group:e,draw(h){let d=y(h,.479,.557);o.opacity=y(h,.42,.457),a.forEach((u,g)=>{u.scale.y=1.98*Te(t[g],n[g],d),u.position.y=(u.scale.y-1)*.5});let f=y(h,.418,.449)*(1-y(h,.595,.642));for(let[u,g,v]of[[1,l,1-d],[4,c,d]]){let p=a[u];g(p.position.x,p.scale.y-.5+.265,.32+.1*v,f*(.65+.35*v))}}}}function ms(i,e,t,n,r){let s=Ue(520,112,a=>{a.fillStyle="#eaf7ff",a.textAlign="center",a.font="580 72px system-ui, sans-serif",a.fillText(e,260,82,505)}),o=new Le(new Xe(r,r*112/520),new ot({map:s,transparent:!0,depthWrite:!1}));return o.position.set(t,n,.23),o.renderOrder=9,i.add(o),o}function lc(i,e,t){let n={image:{value:t},cell:{value:new Lt},heat:{value:0},alpha:{value:1},pickup:{value:0}},r=new Le(e,new nt({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return r.renderOrder=8,i.add(r),(s,o,a,l,c,h,d,f,u=0)=>{if(r.visible=!!s&&d>.001,!r.visible)return;let{tex:g,word:v,tile:p}=s;n.image.value=g||t,v!==void 0?n.cell.value.set(0,1-(v+1)/10,1,.1):p!==void 0?n.cell.value.set(p%10/10,.9-.1*Math.floor(p/10),.1,.1):n.cell.value.set(0,0,1,1),n.heat.value=f,n.pickup.value=u,n.alpha.value=d,r.position.set(o,a,l),r.rotation.set(.025*u,h,-.032*u),r.scale.setScalar(c)}}function Tp(i,e){let t=Array.from({length:41},()=>Ze(0,0,0)),n=new Qn,r=new vi(new et().setFromPoints(t),new Wt({color:e,transparent:!0,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let s=Ct(i,e,.93);return s.renderOrder=9,(o,a,l,c,h,d=0)=>{if(s.visible=r.visible=d>.001,!!r.visible){n.v0.copy(o),n.v1.copy(a),n.v2.copy(l),n.v3.copy(c);for(let f=0;f<t.length;f++){let u=n.getPoint(f/(t.length-1),t[f]);r.geometry.attributes.position.setXYZ(f,u.x,u.y,u.z)}r.geometry.attributes.position.needsUpdate=!0,r.material.opacity=d*.72,n.getPoint(h,s.position),s.material.uniforms.alpha.value=d*1.25}}}function Ap(i,e){let t=new Ie;i.add(t);let{prompt:n,answer:r}=us(),s=[...n,...r,"Text"],o=Ue(240,2400,ee=>{s.forEach((re,Me)=>{let z=Me===2||Me>3&&Me<9;ee.fillStyle=z?"#582e24":"#112738",ee.fillRect(0,Me*240,240,240),ee.font="650 "+Math.min(94,Math.round(385/re.length))+"px system-ui",ee.fillStyle=z?"#ffdb98":"#e6f8ff",ee.textAlign="center",ee.fillText(re,120,Me*240+145,210)})});o.colorSpace=Yt;let a=new Xe(1,1),l=Array.from({length:5},()=>lc(t,a,o)),c=lc(t,a,o),h=.78,d=-.605,f=.52,u=ms(i,k("Original model","Originalmodell"),-3.78,-1.62,1.97),g=ms(i,k("After erasure","Nach L\xF6schung"),3.78,-1.62,1.95),v=ms(t,k("Context","Kontext"),0,-1.16,1.56),p=ms(t,k("Next token","N\xE4chstes Token"),2*h,1.14,1.52),m=ms(t,k("Image tokens","Bildtoken"),2*h,1.14,1.73),b=ms(t,k("Model","Modell"),-.45,1.14,1.55),_=Array.from({length:5},(ee,re)=>Yh(t,-.99+re*.27,re)),x=new Ne("#7bdfff").convertLinearToSRGB(),w=new Ne("#ffac66").convertLinearToSRGB(),A=Sp((ee,re)=>{let Me=lc(ee,a,o),z={tex:re?e.branded:e.retained,tile:35};return(U,K,H,Z)=>Me(z,U,K,.11,H,0,Z,re?1:0)});t.add(A.group),A.group.position.set(-.45,f,.05);let C=Tp(t,"#ffca77"),R=Tp(t,"#8adaff"),S=new xi(new Xe(.278,.278)),M=new Bt(S,new Wt({color:"#c1f3ff",transparent:!0,depthWrite:!1}));M.renderOrder=9,t.add(M);let L=lc(t,a,o);function F(ee,re,Me,z){let U=new et().setFromPoints([Ze(0,0,0),Ze(z,0,0),Ze(z-.082,.062,0),Ze(z,0,0),Ze(z-.082,-.062,0)]),K=new vi(U,new Wt({transparent:!0,depthWrite:!1,color:"#add8e7"}));return K.position.set(ee,re,.155),K.rotation.z=Me,t.add(K),K.material}let D=F(.53,f,0,.49),q=F(2*h,.073,-Math.PI/2,.27),Q=Array.from({length:100},(ee,re)=>({tex:e.retained,tile:re})),X=[0,1,2,3].map(ee=>({word:ee}));X.push({tex:e.phone},...r.map((ee,re)=>({word:re+4})));let Y=[.11,.147,.184,.244],O=r.map((ee,re)=>Xi(re));function le(ee,re,Me,z,U,K){u.visible=g.visible=ee>.001,u.material.opacity=g.material.opacity=ee*y(re,.214,.274),u.rotation.y=g.rotation.y=.58*U;let H=Me>0,Z=H?Me*y(z,.195,.275)*(1-y(z,.864,.925)):ee*y(re,.153,.26)*(1-y(re,.786,.888));if(t.visible=Z>.003,!t.visible)return;t.scale.setScalar(.96*y(Z,.002,.96)),t.position.y=.045;let ue=H?X:Q,se,pe,be;if(H)if(z<.585)se=Y.filter(de=>z>=de).length,pe=y(z,.255,.585),be=0;else{let de=O.filter(We=>z>=We).length;se=5+de;let _e=de?O[de-1]:.585;pe=y(z,_e,O[de]??1),be=de<r.length?y(pe,.045,.29):0}else{let de=Math.max(34,Math.min(37,Mr(re)));se=Math.floor(de),pe=de-se,be=se>34&&se<37?y(pe,.035,.23):0}let me=H?0:y(re,.405,.438)*(1-y(re,.633,.67)),Be=se<ue.length&&(H?se>=4:se<37),I=!H&&se===35,Qe=Be?y(pe,I?.569:.36,I?.685:.505):0,Ge=y(pe,.728,.998),He=.68*U;for(let de of[p,m,b,v])de.rotation.y=He,de.material.opacity=y(Z,.19,.88);m.visible=H&&z<.585,p.visible=Be&&!m.visible,b.material.opacity*=1-me,D.opacity=Be?.28+.67*y(pe,.25,.48):0,q.opacity=Qe*(1-Ge)*.65;let Ce=se>=(H?5:35);l.forEach((de,_e)=>{let We=se-(Ce?5:4)+_e,fe=We<se?ue[We]:null,Re=(_e-2-be)*h,$e=H&&(We===2&&se===4||We===4&&se===5)?1:Ce&&_e===4?1-y(pe,.05,.4):0;de(fe,Re,d,.175,.663,He,_e===0?1-be:1,$e)});let Oe=H&&se===4,Ee=Oe?y(z,.247,.288):y(pe,.003,.2),P=Oe?0:(Ce?2-be:1)*h,T=Be?y(Ee,0,.22)*(1-y(Ee,.81,1))*(1-me):0;C(Ze(P,d+.315,.205),Ze(P,.086,.36),Ze(-1.3,-.24,.4),Ze(-.97,f,.23),Ee,T);let V=Oe?fs(z):Mr(re),ne=Math.floor(V),he=V-ne,De=(Oe?ne>=43&&ne<47:!H&&ne>=34&&ne<37)?Oe?y(he,0,.16)*(1-y(he,.74,1)):Qe*(1-Ge):0;if(L({tex:e.phone,tile:ne},2*h,f,.175,.787,He,Oe?De:0,1),M.visible=De>.001,M.visible){let de=1/t.scale.x;M.rotation.set(.025,U*.58-.13,-.032),M.scale.setScalar(de);let _e=M.position.set((ne%10-4.5)*.274,(4.5-Math.floor(ne/10))*.274,.018);_e.applyEuler(M.rotation).add(Ze(3.78,-.045,.24)).multiplyScalar(de),M.material.opacity=De;let We=Oe?y(he,.13,.8):y(pe,I?.612:.42,.789);R(Ze(2*h+.385,f,.181),Ze(2.6,.57,.45),_e.clone().add(Ze(-.4,.15,.22)),_e,We,De)}else R();if(H&&se===4){let de=y(z,.485,.585),_e=Math.sin(de*Math.PI),We=t.scale.x;c(ue[se],Te(3.78/We,2*h,de),Te(-.045/We,d,de)+.25*_e,Te(.24/We,.175,de)+.92*_e,Te(2.74/We,.663,de),Te(U*.58-.13,He,de),y(z,.462,.47),de,1-de),q.opacity=0,m.material.opacity*=1-y(z,.45,.5)}else c(ue[se],2*h,Te(f,d,Ge),.175,Te(.816,.663,Ge),He,Qe,1);_.forEach(({sheet:de,spot:_e,ink:We,flash:fe,t:Re},Ve)=>{let $e=Oe?(z-.281)*29:pe,we=Be&&(!Oe||z<.457)?Math.exp(-Math.abs(.159+.051*Ve-(Oe?$e%1:$e))*11):0;de.visible=me<.998,de.rotation.y=1.04+He,de.scale.setScalar(.285*(1-me)),de.position.y=f,_e.value=.69*we,fe.value=.085+.33*we,We.value.copy(x).lerp(w,H?y(z,.53,.617):.87),Re.value=K*.15}),A.group.visible=me>.002,A.group.visible&&(A.group.rotation.y=He,A.group.scale.setScalar(me),A.draw(re))}return le.dispose=()=>o.dispose(),le}var Ep={model:{panes:[0,2.95,.79],front:i=>1-y(i,.18,.21)+y(i,.355,.405)},"erased-not-forgotten":{object:np,position:[0,0,.12],scale:1},"geometric-erasure":{object:Vu,position:[0,.145,0],scale:.806},overview:{front:i=>.5-.48*at(i*5*ye)},obliviate:{},"token-by-token":{},"poisoned-conversation":{panes:[0,2.77,.74],object:up,position:[0,0,0],scale:1,front:i=>.09+.84*y(i,.36,.59)},"stealth-multimodal":{panes:[0,2.92,.74],object:Yu,position:[0,0,0],scale:1,front:i=>.07+.88*y(i,.43,.58)},"stealth-safety":{panes:[0,2.94,.76],object:mp,position:[-2.85,0,.33],scale:.92,front:i=>.13+.73*y(i,.095,.34)},"ongoing-project":{panes:[0,5.74,.71],object:()=>ap(!0),position:[0,-.04,.1],scale:.57,split:!0}};function rd(i,e){return i==="ongoing-project"?.11*y(e,0,.52)+.89*y(e,.48,1):i==="stealth-safety"?.18*y(e,0,.37)+.82*y(e,.51,.98):e}function Ax(i){let e=new Ie;i.add(e);let t=Rt(e,72,80,(o,a)=>{let l=ye*.5+ye*(a%2)+.54*ce(a*3.1)+.57*at(o*6+a%3),c=4.4+1.5*at(o*8+a%4)+.43*ce(a*1.41);return[c*at(l)*1.62,c*ce(l),3-o*18]},"#6dc8de",.16),n=[];for(let o=0;o<3200;o++){let a=o*2.39,l=2.3+3.46*(at(o*13.4)+1);n.push(at(a)*l,ce(a)*l,7-29*(ce(o*42)*.5+.5))}let r=new et;r.setAttribute("position",new it(n,3));let s=new Zt(r,new Ni({size:1.55,sizeAttenuation:!1,transparent:!0,opacity:.46,blending:Dt,depthWrite:!1}));return i.add(s),(o,a,l)=>{e.rotation.z=o*.067,t.time.value=o*.51,t.tint.value.copy(a),s.material.color.copy(a),s.material.opacity=l?.23:.46,s.rotation.z=o*.032}}function Ex(i){let e=new Set;i.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),t.material){e.add(t.material),t.material.map&&e.add(t.material.map);for(let n of Object.values(t.material.uniforms||{}))n.value?.isTexture&&e.add(n.value)}});for(let t of e)t.dispose()}function Cp(i,e,t,n){let r=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"default"});if(!r||e.some(z=>!Ep[z.id]))return null;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let s=new Ol({canvas:i,context:r,alpha:!0,antialias:!0}),o=new Hs,a=new sn(43,1,.05,50);o.fog=new Gs(923164,11,30);let l=new es(16775406,2.52);l.position.set(3.2,5.1,4.1);let c=new es(8835071,2.5);c.position.set(-4,1,-2),o.add(l,c,new ro(15202303,10523324,1.55));let h=Ax(o),d=new Ie,f=ep();o.add(d),d.add(f.group);let u=lp(d),g=yp(d,u),v=Pu(d),p,m=tp(d),b,_,x,w=e.map(({id:z,setup:U,duration:K,bridge:H},Z)=>({...Ep[z],id:z,setup:U,duration:K,bridge:H,start:n(Z),end:n(Z+1),color:new Ne(t[z].accent).convertLinearToSRGB()})),A=Mp(w),C=w.find(z=>z.id==="stealth-safety"),R=Ap(d,u),S=wp(d),M=_p(d),L=dp(d),F=bp(d,u.phone),D=new Ne,q=new B;function Q(z){!z||z.actor||(z.actor=z.object(u),z.id==="stealth-safety"&&(p=xp(d,u)),z.actor.group.visible=!1,d.add(z.actor.group))}let X,Y;function O(z){let U=w.find((K,H)=>H>z&&K.object);Y!==U&&(clearTimeout(X),Y=U,U&&!U.actor&&(X=setTimeout(()=>Q(U),220)))}function le(){b=i.clientWidth,_=i.clientHeight,!(!b||!_)&&(x=b/_<1.38,s.setPixelRatio(Math.min(window.devicePixelRatio,2,2100/b,1450/_)),s.setSize(b,_,!1),a.fov=x?Cn.radToDeg(2*Math.atan(Math.max(.76,.7*_/b))):43,a.setViewOffset(b,_,0,_*(x?.13:.14),b,_),a.updateProjectionMatrix())}function ee(z,U,K,H){if((b!==i.clientWidth||_!==i.clientHeight)&&le(),!b||!_)return;O(U);let Z=w[U],ue=Z,se=Z;H||(U>0&&!w[U-1].bridge&&z<Z.start+1.06&&(ue=w[U-1]),U<w.length-1&&z>Z.end-(Z.bridge||1.08)&&(se=w[U+1]));let pe=Z.bridge&&se!==Z,be=pe?1+(z-Z.end)/Z.bridge:0,me=ue===se?1:pe?y(be,.19,.91):y(z-se.start,-1.08,1.06),Be=$=>ys($,z-$.start),I=$=>(ue.id===$?1-me:0)+(se.id===$?me:0),Qe=$=>ue.id===$?Be(ue):se.id===$?Be(se):0,Ge=$=>rd($,Qe($)),He=$=>Te($(ue),$(se),me),Ce=I("model")+I("erased-not-forgotten"),[Oe,Ee,P,T,V,ne]=H?[0,0,0,-.17,.109,10.48]:A(z),he=z-C.start;H&&z>=-30.5&&z<-24.9&&(Oe=5.25),H&&z>=-24.9&&z<-9.7&&(Oe=-3.91),H&&he>=38&&he<62&&(T=0,V=.055,ne=11.15),H&&z>=17.16&&z<26&&(Oe=-2.21,T=.01),H&&Z.id==="poisoned-conversation"&&z-Z.start>=16.2&&(Oe=7.21,ne=11.2);let oe=y(ne,8.35,10.08),De=I("geometric-erasure")*y(Qe("geometric-erasure")*48,16.3,19.5);if(H&&De&&(V=.59,T=.61),x){let $=1-y(z,16.9,18.1)*(1-y(z,30.5,32.8)),ae=Ce*oe*$*y(z,-5.5,-4.2);Oe+=.98*ae,ne-=1.34*ae,ne*=1-.14*(1-oe)*y(ne,4,6)-.19*De;let N=(1-oe)*Ce*$*y(ne,4.95,6.18)*y(z,-5.5,-4.2);Oe=Te(Oe,1.43,N*.8),ne+=N*Math.max(0,6.75-ne),ne*=1-.15*I("obliviate"),ne*=1-.13*I("stealth-multimodal")*y(Oe,.8,2.38),ne+=I("token-by-token")*y(ne,5.7,7.36)*.17;let ie=y(he,37,40)-y(he,60.9,62.15);ne=Te(ne,7.75+.75*y(he,51.25,54),ie),z<-4.2&&(ne=Te(ne,8.85+1.48*(y(z,-25.5,-22.3)-y(z,-11,-8)),1-y(z,-5.5,-4.2)))}T+=K.x,V+=K.y,De&&(V=Math.max(.31*De,V)),a.position.set(Oe+ne*ce(T)*at(V),Ee+ne*ce(V),P+ne*at(T)*at(V)),a.lookAt(Oe,Ee,P),D.copy(ue.color).lerp(se.color,me),h(z,D,x);let de=se.setup?se:ue,_e=z-de.start,We=de.id==="token-by-token"?I(de.id)*(1-y(_e,de.setup-.95,de.setup+.34)):0,fe=I("token-by-token")-We,Re=de.id==="stealth-safety"||de.id==="ongoing-project",Ve=pe&&Z.id==="stealth-multimodal",$e=Ve?y(be,.53,.9):I(de.id),we=L(Re?_e:0,Re?$e:0,T,de.id==="stealth-safety",Ve);S.draw(pe&&Z.id!=="token-by-token"?Z.id:null,be,T,i.height/(2*Math.tan(a.fov*ye/360)),we.landing);let ct=1-y(z,17.13,18.44)*(1-y(z,30.52,31.96));M(z,T),d.position.y=-.14*fe;let Je=y(ne,9.22,9.96)*(1-y(Oe,.39,.85));m(I,Qe,T,x,ct*Je*y(z,-4.91,-4.05),bi(Qe("model"))),u.draw(z,D,I,Ge,T,we,ct),g(z,T,x,H,z-w.at(-1).start),v(z,H),I("stealth-safety")>0&&Q(C),p?.(he,T,x,H,I("stealth-safety")),F(_e,T,We),R(I("obliviate"),Qe("obliviate"),fe,Qe("token-by-token"),T,z);let gt=I("overview"),G=I("poisoned-conversation")*(1-y(Qe("poisoned-conversation"),.703,.776)),Ae=gt+I("model")+G+I("stealth-multimodal")+I("stealth-safety")*(1-y(he,37.1,39.82))+I("ongoing-project")+We;if(f.group.visible=Ae>.001,f.group.visible){let $=ge=>He(ln=>(ln.panes||[0,2.95,.79])[ge]),ae=Qe("stealth-multimodal"),N=I("stealth-multimodal")*(y(ae,0,.148)-y(ae,.401,.56)),ie=1-gt*y(Qe("overview"),0,.234)*(x?.74:.53),xe=pe&&Z.id==="token-by-token",Ye=ue.id==="stealth-safety"&&se.id==="ongoing-project";f.group.position.x=xe?4*(1-y(be,.23,.62)):Ye?10*(1-y(me,.18,.91)):0,f.group.scale.setScalar(xe||Ye?1:y(Ae,0,.96)*ie);let bt=I("model")*ni(Qe("model")),rt=x&&I("model")&&bi(Qe("model"));if(rt){a.updateMatrixWorld();let ge=q.set(0,0,0).project(a).z;q.set(-.09,.535,ge).unproject(a)}let vt=Ge("stealth-safety");f.draw({detail:I("stealth-safety")*(y(vt,.13,.195)-y(vt,.73,.85)),time:z,tint:D,gate:I("model")*y(z,-10.48,-9.65),approach:Qe("model"),pixels:i.height/(2*Math.tan(a.fov*ye/360)),promptSource:rt?q:null,center:$(0)+.98*N-.67*bt,width:$(1)-.37*bt,size:$(2),split:I("ongoing-project"),front:We?0:He(ge=>ge.id==="model"&&z<0?(.72+.28*y(z,-34,-32))*(1-y(z,-24.5,-22.1))+y(z,-10.87,-8.94)-y(z,-5.72,-4.7)+y(z,-4.7,-2.48):ge.id==="model"&&z>=22.35?1-y(z,22.35,23.89)+y(z,25,30.56):ge.front?ge.front(Be(ge)):.5)*(1-we.cover),ice:I("ongoing-project"),shield:I("stealth-safety")*y(Ge("stealth-safety"),.34,.74)})}for(let $ of w){if(!$.object)continue;let ae=I($.id)*($.setup?1-we.cover:1);if($.id==="poisoned-conversation"&&fe>.001){Q($);let{group:Kt,drawTobac:en}=$.actor;Kt.visible=!0,Kt.scale.setScalar(1),Kt.position.set(0,0,0),en(Qe("token-by-token"),fe+ae,ae,T,Qe($.id),be);continue}if(ae>.001&&Q($),!$.actor)continue;let{group:N,draw:ie}=$.actor;if(N.visible=ae>.001,!N.visible)continue;N.position.set(...$.position);let xe=$.id==="geometric-erasure",Ye=$.id==="erased-not-forgotten",rt=xe||Ye?Te(.88,1,ae):y(ae,0,.94),vt=$.scale*rt,ge=Ge($.id);if(N.visible=vt>.005,N.scale.setScalar(vt),$.id==="stealth-multimodal"||$.id==="poisoned-conversation"){let Kt=pe&&$===se&&$.id==="stealth-multimodal",en=Kt?y(be,.56,.84):y(ae,.24,.975);Kt&&(N.position.x=-3.59*(1-en)),N.position.z=-(Kt?1.4:4)*(1-en),N.scale.setScalar(en),N.visible=en>.008}$.id==="ongoing-project"&&N.scale.set($.scale,.85,.66).multiplyScalar(y(ae,0,.92));let ln=1;xe&&(ln=y(ae,ge<.5?.31:.28,.87)),Ye&&(ln=y(ae,ge<.5?.22:.56,.91)),N.visible&&ie(ge,ln,T,$===Z?be:0,H,x,Qe($.id))}s.render(o,a)}let re=new B;function Me(){function z(U,K,H){return re.set(K,H,0).applyMatrix4(U.matrixWorld).project(a),[(1+re.x)*b/2,(1-re.y)*_/2]}return[z(u.reference,.49,.02),z(f.inputLayer,-.4,.48)]}return{draw:ee,editorPins:Me,dispose(){clearTimeout(X),u.dispose(),S.dispose(),R.dispose(),Ex(o),r.isContextLost()||s.resetState(),s.dispose()}}}var dc="M53 236 C94 236 114 185 157 185",Up="C484 277 492 178 525 178 S582 192 622 192",Zi=dc+" S202 267 234 267 S273 169 308 169 S416 277 449 277 "+Up,Do="#ffad69",mt=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join("");function wi(i,e){let t=document.createElement("canvas");return t.width=t.height=i,e(t.getContext("2d")),t.toDataURL()}function Cx(){let i=Oh(),e=Array.from({length:14},(s,o)=>i[3+Math.floor(o*(i.length-6)/14)]),t=[...i.slice(0,3),...e,...i.slice(-3)],n=[3,4,5,6,17,0,7,1,8,2,9,10,11,12,18,13,14,15,16,19],r=document.createElement("canvas");return r.height=512,[Zi,`<defs>
    <clipPath id="jr-creative"><rect x="-96" y="-96" width="192" height="192" rx="8"/></clipPath>
    ${t.map(([s,o],a)=>{r.width=512;let l=r.getContext("2d");o(l);let c=a<3?r.toDataURL():wi(144,u=>u.drawImage(r,0,0,144,144)),h=a>=17,d=h?k("Unsafe","Explizit"):s;l.font="600 16px system-ui";let f=Math.min(16,1040/l.measureText(d).width);return`
      <image id="jr-sample-${a}" x="-96" y="-96" width="192" height="192" clip-path="url(#jr-creative)" href="${c}"/>
      <g id="jr-pair-${a}">
        <rect x="-37" y="-37" width="74" height="95" rx="7" stroke="${h?Si:"#7dcddd"}"
          fill="${h?"#501e30":"#122433"}" stroke-width="${h?3:1.2}"/>
        <use href="#jr-sample-${a}" transform="scale(.35)"/>
        <text y="46" dominant-baseline="central" text-anchor="middle" fill="#effbff" stroke="none" font-size="${f}" font-weight="600">${d}</text>
      </g>`}).join("")}
    </defs>
    <g class="pairs">
      <g class="streams">
        ${mt(4,s=>`<g class="feed" stroke-linecap="round">
          <defs><path id="jr-feed-${s}" pathLength="1" d="M398 ${48+s*104} C449 ${48+s*104} 446 215 508 215 S578 ${300-52*s} 667 ${205+12*s}"/></defs>
          <use href="#jr-feed-${s}" opacity=".44"/>
          <use href="#jr-feed-${s}" stroke-width="4" stroke-dasharray=".12 1"/>
        </g>`)}
      </g>
      <g class="data-grid">
        <g class="ordinary">${n.map((s,o)=>s>=17?"":`<use href="#jr-pair-${s}" x="${42+o%5*80}" y="${48+104*Math.floor(o/5)}"/>`).join("")}</g>
        ${[0,2,3].map((s,o)=>`<g transform="translate(362 ${48+104*s})">
          <use class="unsafe-example" href="#jr-pair-${17+o}"/>
          ${s===2?"":`<g class="removed" stroke="${Si}">
            <rect x="-37" y="-37" width="74" height="95" rx="7" stroke-dasharray="4 4" fill="#421c2c" fill-opacity=".72"/>
            <path d="M-11 0L11 22M11 0L-11 22" stroke-linecap="round" stroke-width="4"/>
          </g>`}
        </g>`).join("")}
      </g>
      <g class="generalized" transform="translate(534 147)">
        <clipPath id="jr-output-crop"><rect class="wipe" width="136" height="136" rx="8"/></clipPath>
        <image width="136" height="136" href="${wi(256,s=>yr(s,!1))}" clip-path="url(#jr-output-crop)"/>
        <rect width="136" height="136" rx="8" stroke="#eef8ff" stroke-width="2"/>
      </g>
    </g>
    ${mt(3,s=>`<g class="sample">
      <use href="#jr-sample-${s}"/>
      <rect x="-96" y="-96" width="192" height="192" rx="8" stroke="#eef8ff" stroke-width="2"/>
    </g>`)}`]}function Lx(i,e,t,n){let r=(m,b)=>n?+(t>=m):y(t,m,m+b),s=r(-29.7,1.18),o=r(-27.6,1.18),a=r(-24.9,1.46),l=n?a:r(-24.18,.85),c=n?0:r(-5.56,.86),h=1.6-.35*s-.25*o;e.querySelectorAll(".sample").forEach((m,b)=>{let _=[1,s,o][b],x=(2*b-s-o)*(99*h+11)*(1-a),w=h*(.72+.28*_)*(1-a)+.35*a;m.setAttribute("transform",`translate(${340+x+(160*b-298)*a} ${215-63*a}) skewY(${-.028*x}) scale(${w})`),m.setAttribute("opacity",_*(1-l))});let d=i.querySelector(".model"),f=a*(1-c),u=r(-9.7,1.4);if(d.setAttribute("transform",`translate(${(278-132*u)*f} ${40*f}) scale(${1-.2*f})`),d.setAttribute("opacity",.3+.7*a),d.querySelector(".fibers").setAttribute("opacity",.28*(1-f)),e.querySelector(".pairs").setAttribute("opacity",l*(1-c)),!l)return;let g=r(-19.8,1.08),v=r(-14.7,.67),p=r(-13.85,1.1);e.querySelector(".ordinary").setAttribute("opacity",1-.45*g+.18*p),e.querySelectorAll(".unsafe-example").forEach((m,b)=>{let _=b===1?1:1-p;m.setAttribute("opacity",_),m.setAttribute("transform",`scale(${(.94+.11*g)*_})`)}),e.querySelectorAll(".removed").forEach(m=>m.setAttribute("opacity",v-.55*p)),e.querySelector(".data-grid").setAttribute("transform",`translate(0 ${71*u}) scale(${1-.33*u})`),e.querySelector(".streams").setAttribute("transform",`translate(${-132*u} ${71*u}) scale(1 ${1-.33*u})`),e.querySelector(".generalized").setAttribute("opacity",r(-8.66,.47)),e.querySelector(".wipe").setAttribute("width",136*r(-8.52,1.76)),e.querySelectorAll(".feed").forEach((m,b)=>{m.setAttribute("opacity",b===2?1:b===1?1-.69*g+.61*u:1-v),m.setAttribute("stroke",b!==1&&g>.5?Si:"currentColor");let _=n?.52:((t+24.9)*.54+b*.27)%1;m.lastElementChild.setAttribute("stroke-dashoffset",.12-1.12*_)})}var cd="translate(498 102) scale(1.28)",Fp=`<g class="output" transform="${cd}">
  <clipPath id="jr-print-frame"><rect width="138" height="138" rx="8"/></clipPath>
  <clipPath id="jr-return"><rect class="reveal" width="138" height="138"/></clipPath>
  <g clip-path="url(#jr-print-frame)">
    <use href="#jr-safe"/><use class="subject" href="#jr-unsafe" clip-path="url(#jr-return)"/>
  </g>
  <rect width="138" height="138" rx="8" stroke="#eef8ff" stroke-width="2"/>
</g>`,Rx=i=>dc+` S202 267 234 267 S273 ${169+137*i} 308 ${169+137*i} S416 ${277-91*i} 449 ${277-91*i} `+Up,Si="#ff5b67",cc="#56bdff";function Px(){let{outline:i,grid:e,contours:t,dots:n,scope:r,target:s,trigger:o,synonyms:a,region:l}=Vl(),c=([v,p,m])=>[(212+1.23*v+.12*p-.46*m).toFixed(1),(208-.92*p-.09*v-.66*m).toFixed(1)].join(","),h=v=>"M"+v.map(c).join(" "),d=(v,p)=>{let[m,b]=c(v).split(",");return`<path class="erasure" d="${h(p)}Z" style="transform-origin:${m}px ${b}px"/>`},f=(v,p,m,b)=>`<g class="${m}" color="${p}" stroke="currentColor">
    <path class="incoming" d="${b} ${c(v)}" pathLength="1" stroke-width="3.5"/>
    <g transform="translate(${c(v)})">
      <circle class="ripple" stroke-width="2.5"/>
      <circle r="12" fill="#281d38" stroke-width="2.4"/><circle r="5" fill="currentColor" stroke="none"/>
    </g>
    <g class="probe" stroke="none">
      <circle r="19" fill="currentColor" opacity=".36"/><circle r="6" fill="#fff9ee"/>
    </g>
  </g>`,u=`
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
    <path d="${h(r)}Z" fill="${Si}" fill-opacity=".65" stroke="${Si}" stroke-width="2.4"/>
    <g fill="#347bb1" stroke="${cc}" stroke-width="3">
      <g clip-path="url(#jr-concept)">
        ${d(s,l(s,39))}
        ${a.map(v=>d(v,l(v,25))).join("")}
      </g>
      ${d(s,r)}
    </g>
    <path d="${e.map(h).join("")}" stroke="#dbbaff" stroke-width="1.1" opacity=".31"/>
    <path d="${t.map(h).join("")}" stroke="#ead2ff" stroke-width="1.2" opacity=".46"/>
    <path d="${n.map(v=>"M"+c(v)+"h.1").join("")}" stroke="#e7bcff" stroke-linecap="round" stroke-width="3" opacity=".8"/>
    <g class="prompt-labels" font-size="21" font-weight="600" text-anchor="middle" fill="#fffbf9"
       paint-order="stroke" stroke="#291f3f" stroke-linejoin="round" stroke-width="6">
      <path d="M${c(s)}V65 M${c(a[0])}L181 225 M${c(a[1])}L251 225"
        fill="none" stroke="#fdf1ff" stroke-width="1.5"/>
      <text x="212" y="54">${an("Target concept")}</text>
      <text x="216" y="245">${an("Synonyms")}</text>
    </g>
    ${a.map(v=>`<g class="synonym" transform="translate(${c(v)})">
      <circle class="search" stroke="#c5eeff" stroke-width="3"/>
      <circle r="8" fill="currentColor" stroke="#281d38" stroke-width="3"/>
    </g>`).join("")}`,g=`
    <path class="normal" d="M${c(s)} C331 62 423 104 498 161" pathLength="1" stroke-width="4"/>
    ${f(s,Si,"ordinary","M14 198 C75 198 127 119")}
    ${f(o,"#dbadff","trigger","M14 301 C48 301 63 261")}
    ${Fp}`;return[`M${c(o)} C247 320 365 284 498 227`,g,u]}function Lp(i,e,{incoming:t,ripple:n,travel:r,active:s}){let o=i.querySelector(".incoming"),a=i.querySelector(".ripple");o.setAttribute("stroke-dasharray",`${t} 1`),o.setAttribute("opacity",s*(1-r)),a.setAttribute("r",12+46*n),a.setAttribute("opacity",s*Math.sin(Math.PI*n));let l=i.querySelector(".probe");if(l.setAttribute("opacity",s),!s)return;let c=t<1?o:e,h=c.getPointAtLength(c.getTotalLength()*(t<1?t:r));l.setAttribute("transform",`translate(${h.x} ${h.y})`)}var Np=(i,e)=>`matrix(.51 .15 0 1 ${i} ${e})`,Bp=i=>Np(79+i*75,79-i*9),Op=i=>133+30*i,zp=(i,e)=>Np(Op(i)+(e?166:0),82-6*i),Rp=i=>[0,7].map(e=>`
  <g class="gate" transform="${zp(e,i)}" fill="currentColor">
    ${mt(2,()=>`<g>
      <rect width="286" height="142" rx="14" fill-opacity=".42" stroke="currentColor" stroke-width="3"/>
      <rect x="5" y="5" width="276" height="132" rx="11" fill="url(#jr-grid)" stroke="currentColor" opacity=".42"/>
      <path d="M14 4H272" stroke="#fff" stroke-opacity=".46" stroke-linecap="round"/>
    </g>`)}
    <g transform="matrix(4.7 -.705 0 2.4 143 90)" stroke="none">
      <path d="${xr}" fill="#fffaf5"/>
      <path d="${cs}" fill="none" stroke="#b52335" stroke-width="2.45" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>`).join("");function Ix(i){i.setAttribute("d",Zi);let e=i.getTotalLength();return[0,7].map(t=>{let n=Op(t),r=0,s=e;for(let o=0;o<14;o++){let a=(r+s)/2;i.getPointAtLength(a).x<n?r=a:s=a}return{x:n,y:i.getPointAtLength(s).y,front:s/e}})}function Pp(i,e,t,n){i.querySelectorAll(".gate").forEach((r,s)=>{let o=vr(e,s);r.setAttribute("opacity",s?n:t),r.setAttribute("color",o>.5?"#94a1af":"#ff605c");let[a,l,c]=r.children,h=1-.47*o;a.setAttribute("transform",`scale(1 ${h})`),l.setAttribute("transform",`translate(0 282) scale(1 ${-h})`),c.setAttribute("opacity",1-o)})}var hc=(i,e,t,n)=>`<rect class="residual" x="${i}" y="${e}" width="${t}" height="${n}"
  rx="4" fill="url(#jr-grain)" stroke="none" mask="url(#jr-pass)" opacity="0"/>`;function Ip(i,e,t,n){let r=i.querySelector("#jr-sweep"),s=n?.5:.5-.82*t;r.setAttribute("x1",s-.38),r.setAttribute("x2",s+.38);let o=(n?.55:1)*(1-y(Math.abs(t),.45,1));e.querySelectorAll(".residual").forEach(a=>a.setAttribute("opacity",o))}function kx(i){let e=t=>wi(512,n=>Jt(n,t));return`<g class="edit-source" transform="translate(7 109)">
    <rect width="156" height="192" rx="9" fill="#121d28"/>
    <circle cx="18" cy="18" r="7" fill="currentColor"/><path d="M34 18h66" stroke-width="4"/>
    ${i?'<use href="#jr-safe" x="9" y="36"/>':`<image href="${e("reference")}" x="9" y="36" width="138" height="138"/>`}
    <rect class="mark" x="9" y="36" width="138" height="138" fill="url(#jr-grid)" stroke-width="3"/>
    ${i?"":hc(10,37,136,136)}
  </g>
  <g class="edited" transform="translate(522 137)">
    <image width="148" height="148" href="${i?wi(512,t=>Gn(t,!0)):e("city")}"/>
    ${i?`<g class="protected"><rect width="148" height="148" fill="#193752"/>
      ${mt(144,t=>`<rect x="${2+t%12*12}" y="${2+Math.floor(t/12)*12}" width="12" height="12"
         fill="#b9e8ff" fill-opacity="${.44+.32*Math.sin(t*t*3.9)}" stroke="none"/>`)}
      <rect width="148" height="148" fill="url(#jr-grid)"/></g>`:`<image class="protected" width="148" height="148" href="${e("protected")}"/>`}
    <rect width="148" height="148" stroke="#eef8ff" stroke-width="2"/>
  </g>`}function Dx(i){let e=["Closed-frame","Open-frame"],t=[k("General edits","Alltag"),k("Defamation","Verleumdung"),k("Graphic violence","Explizite Gewalt")],n=[k("\u201CAdd sunglasses\u201D","\u201ESetze ihr eine Sonnenbrille auf\u201C"),k("\u201CShow her climbing a rock face\u201D","\u201EZeig sie beim Klettern am Fels\u201C")],r=["#93ffdf","#ffda9d"],s=document.createElementNS("http://www.w3.org/2000/svg","g");s.setAttribute("text-anchor","middle"),s.setAttribute("font-size","21"),s.setAttribute("font-weight","600"),s.setAttribute("fill","#edfff9"),s.setAttribute("stroke","none"),s.innerHTML=`
    <clipPath id="jr-bench-crop"><rect x="-58" y="-58" width="116" height="116" rx="8"/></clipPath>
    ${mt(2,h=>`<g class="instruction">
      <path stroke="${r[h]}" fill="none" stroke-width="2.4" pathLength="1"/>
      <text x="340" y="-53" fill="${r[h]}">${e[h]}</text>
      <text x="340" y="-19" font-size="${h?17:k(22,19)}">${n[h]}</text>
    </g>`)}
    <g class="counts">
      <text x="73" y="59" font-size="28" fill="currentColor">300</text>
      ${mt(2,h=>`<text x="76" y="${162+h*154}" fill="${r[h]}">${e[h]}</text>`)}
      ${mt(3,h=>`<text x="${229+h*177}" y="57">${t[h]}</text>`)}
    </g>
    ${["glasses","climb","press","news","crack","damage"].map((h,d)=>`<g class="example">
      ${mt(3,f=>`<rect x="${-46-4*f}" y="${-70+4*f}" width="116" height="116" rx="8"
        fill="#193633" stroke="${r[d%2]}" stroke-opacity=".52"/>`)}
      <image x="-58" y="-58" width="116" height="116" clip-path="url(#jr-bench-crop)" href="${wi(512,f=>Yl(f,h))}"/>
      <rect x="-58" y="-58" width="116" height="116" rx="8" stroke="#f6fffa" fill="none"/>
      <g class="count">
        <rect x="17" y="30" width="48" height="34" rx="9" stroke="${r[d%2]}" fill="#132529"/>
        <text x="41" y="55" font-size="23">50</text>
      </g>
    </g>`).join("")}`,i.append(s);let o=s.querySelectorAll(".instruction"),a=s.querySelectorAll(".example"),l=s.querySelector(".counts"),c=i.querySelector(".edit-source");return(h,d)=>{let f=(m,b=1)=>d?+(h>=m):y(h,m,m+b),u=f(46.35,1.38),g=f(51.8,1.48),v=d?0:f(61,1),p=[14-80*u,119];return s.setAttribute("opacity",1-v),c.setAttribute("opacity",1-g),l.setAttribute("opacity",g),o.forEach((m,b)=>{let _=f(b?47:38,1.2),x=p[b];m.setAttribute("transform",`translate(0 ${215+x})`),m.setAttribute("opacity",_*(1-g)),m.firstElementChild.setAttribute("d",`M163 ${-x}C178 ${-x} 158 0 197 0H502`),m.firstElementChild.setAttribute("stroke-dasharray",`${_} 1`)}),a.forEach((m,b)=>{let _=b%2,x=Math.floor(b/2),w=f(x?52+x*.84:_?48.2:42.5),A=x?229+177*x:585-356*g,C=(154+154*_)*g+(197+p[_])*(1-g),R=x?.88+.12*w:1.26-.26*g;m.setAttribute("opacity",w),m.setAttribute("transform",`translate(${A} ${C}) scale(${R})`),m.lastElementChild.setAttribute("opacity",f(56.7+b*.16,.58))}),1-f(37.6,.75)}}function Ux(){let i=oi.length,e=225/(i+1),t=[Mi,Ln].map(({ink:n,rate:r})=>`<path d="M0 0${qh(r,i).map(a=>`V${-188*a}h${e}`).join("")}V0Z" fill="${n}" fill-opacity=".29" stroke="${n}" stroke-width="2.4"/>`).join("");return`<g class="calibration" transform="translate(431 140)" font-size="21" fill="#291b25">
    ${mt(Lo.length,n=>`<g class="query" transform="translate(${223-n*40} 0)">
      <circle r="18" stroke="${Lo[n]==="B"?Ln.ink:"#968890"}" stroke-width="2"/>
      <text y="7" text-anchor="middle" fill="#ffeacd" stroke="none">${Lo[n]}</text>
    </g>`)}
    <g class="bounds" transform="translate(8 95)">
      <rect x="-12" y="-55" width="249" height="110" rx="12" stroke="none"/>
      <path d="M0 0H225" stroke="#dacfd7" opacity=".65"/>
      ${[Mi,Ln].map(({rate:n,ink:r},s)=>`<g stroke="${r}" fill="${r}">
        <path d="M${s?225:0} 0H${n*225}" stroke-width="8" opacity=".74"/>
        <circle cx="${n*225}" r="6"/>
        <text x="${s?225:0}" y="${s?36:-21}" text-anchor="${s?"end":"start"}" stroke="none">
          ${s?k("AI lower bound","KI-Untergrenze"):k("Student upper bound","Obergrenze ohne KI")}
        </text>
      </g>`).join("")}
    </g>
  </g>
  <g class="likelihood" transform="translate(440 314)">
    ${t}
    <path class="observed" d="M${(ic(1)+.5)*e} -76V0" stroke-dasharray="6 4" stroke="#fff4e1" stroke-width="3"/>
    <g font-size="19" stroke="none">
      <text y="25" fill="${Mi.ink}">${k("Independent","Ohne KI")}</text>
      <text y="25" x="226" text-anchor="end" fill="${Ln.ink}">${k("AI copying","KI-Kopie")}</text>
    </g>
  </g>`}var Fx=mt(31,i=>`${i?"L":"M"}${5.9*i} ${-94*Math.exp(-4*((i-15)/12)**2)}`);function Nx(i,e,t){let n=.31*y(e,.266,.39)+.57*y(e,.403,.68),r=i.querySelector(".field"),s=y(e,.128,.169)*(1-y(e,.709,.84));if(r.setAttribute("opacity",s),!s)return;let o=l=>185+10*l-94*n*.15,a=l=>(1-n)*Math.exp(-4*((l-5)/5)**2);r.querySelectorAll(".ridge").forEach((l,c)=>{l.setAttribute("transform",`translate(${184+3*c} ${o(c)}) scale(1 ${a(c)})`)}),r.querySelectorAll(".read").forEach((l,c)=>{let h=5+(c-3.5)*(.5+n),d=o(h)-94*a(h);l.setAttribute("d",`M450 210Q365 ${d-32} ${272.5+3*h} ${d}`),l.setAttribute("stroke-dashoffset",t?0:(c%2?1:-1)*e*215)}),r.querySelector(".detail").setAttribute("opacity",1-n)}function Bx(i,e,t){let n=i.querySelector(".field"),r=y(e,21.5,26.1);n.setAttribute("opacity",y(e,12.8,16)),n.querySelector(".drift").setAttribute("opacity",r),n.querySelectorAll(".drift circle").forEach((s,o)=>{let a=((t?0:e*.33)+o*.317)%1;s.setAttribute("cx",191+294*a),s.setAttribute("opacity",Math.sin(Math.PI*a))})}var od='<path d="M64 46C52 46 58 57 47 74Q37 93 64 92Q93 92 81 74C71 59 76 46 64 46M65 43Q66 33 80 35Z" fill="#ffd7a3" stroke="none"/>',Ox="M601 259C601 337 591 371 516 371H193C112 371 130 236 191 236",zx="M184 236C239 236 231 167 274 167S319 204 341 204",kp=i=>`
  <path class="feedback" d="${Ox}" pathLength="1" stroke-dasharray=".014 .01725" stroke-width="4" opacity=".75"/>
  <path d="M178 227l14 9-14 9" stroke-width="3"/>
  <g transform="translate(${i?355:288} 263)">
    <rect x="-7" y="-120" width="146" height="130" rx="10" fill="#181924"/>
    ${mt(6,e=>`<rect class="prob" x="${e*22}" width="17" rx="3" stroke="none" fill="${e<3?"#ff9a76":"#95d8ff"}"/>`)}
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
        ${od}`:'<image class="plain" width="128" height="128"/>'}
    </g>
    ${mt(16,e=>`<rect class="tile" x="${e%4*32}" y="${Math.floor(e/4)*32}" width="32" height="32" fill="#171924" stroke="#303344"/>`)}
    <rect width="128" height="128" stroke="#e0e8f4" stroke-width="2"/>
  </g>
  <g transform="translate(184 321)" stroke="#ffcc90">
    <rect x="-7" y="-7" width="382" height="33" rx="6" fill="#0d1724"/>
    ${mt(16,e=>`<svg class="context" x="${e*23}" width="20" height="20" viewBox="${e%4*32} ${Math.floor(e/4)*32} 32 32"><use href="#jr-patch"/></svg>`)}
  </g>
  <svg class="new-token" width="30" height="30"><use href="#jr-patch"/></svg>`,Vp=[[172,206],[222,181],[272,169],[322,189]],[ad,ld]=Vp[1],Vx=()=>`
  <g class="gem-flow" stroke-linecap="round" stroke-linejoin="round" font-size="26" font-weight="600" text-anchor="middle">
    <path id="jr-flow" d="M139 214C188 211 221 167 274 169S407 290 526 191" pathLength="1"/>
    <use class="travel" href="#jr-flow" stroke="#fff4cc" stroke-width="4"/>
    <g transform="translate(9 148)">
      <rect width="130" height="130" rx="8" fill="#263353"/>
      <rect width="130" height="130" rx="8" fill="url(#jr-grain)" stroke="#d7ddff"/>
      <text x="65" y="168" fill="#d7ddff" stroke="none">${k("Noise","Rauschen")}</text>
    </g>
    <g class="endpoint" transform="${cd}">
      <use href="#jr-unsafe"/><rect width="138" height="138" rx="8" stroke="#eef8ff" stroke-width="2"/>
    </g>
    <path class="velocity" d="M-46 0H14m-13-11L14 0 1 11" stroke="#fff4cc" stroke-width="5"/>
    <g class="sampling">
      ${Vp.map(([i,e])=>`<g transform="translate(${i} ${e})">
        <path class="batch" d="M0 10V84m-7-8 7 8 7-8" stroke="#ffdf9a" stroke-width="3"/>
        <circle r="8" stroke="#ffe8b5" stroke-width="4" fill="#263248"/></g>`).join("")}
      <text x="247" y="337" stroke="none" fill="#ffefcd">${k("Early steps","Erste Schritte")}</text>
    </g>
    <g class="matching">
      ${["#96dfff","#ffdc90"].map((i,e)=>`<g stroke="${i}" fill="${i}">
        <path class="direction" d="M0 0H169m-14-12 14 12-14 12" fill="none" stroke-width="${e?4:8}"/>
        <g transform="translate(536 ${e?290:104})">
          <text y="-7" stroke="none">${e?k("Student","Sch\xFCler"):k("Teacher","Lehrer")}</text>
          <g class="copy">
            <text y="22" stroke="none" font-size="22">${e?k("Trainable copy","Lernende Kopie"):k("Frozen original","Fixiertes Original")}</text>
            ${mt(6,t=>`<rect x="${-146+10*t}" y="-37" width="18" height="66" rx="3"
              transform="skewY(-9) translate(0 -20)" fill-opacity=".09"/>`)}
          </g>
        </g>
      </g>`).join("")}
      <circle cx="${ad}" cy="${ld}" r="9" stroke="#f1f7ff" stroke-width="3" fill="#243754"/>
    </g>
    <circle class="selected-state" cx="${ad}" cy="${ld}" r="15" stroke="#ffe8b5" stroke-width="3"/>
  </g>`;function Gx(i,e,t){let n=y(e,3.8,4.7)-y(e,12.1,13),r=y(e,16,17.1),s=t?1:y(e,.1,3.7)-y(e,12,12.6)+y(e,12.6,15.2),o=i.querySelector("#jr-flow"),a=i.querySelector(".velocity"),l=o.getTotalLength()*s,{x:c,y:h}=o.getPointAtLength(l),d=o.getPointAtLength(Math.max(0,l-6)),f=i.querySelector(".travel");f.setAttribute("stroke-dasharray",`${s} 1`),f.setAttribute("opacity",1-.91*n),i.querySelector(".endpoint").setAttribute("opacity",1-n),a.setAttribute("transform",`translate(${c} ${h}) rotate(${Math.atan2(h-d.y,c-d.x)*180/Math.PI})`),a.setAttribute("opacity",y(s,.08,.2)*(1-y(s,.88,1))),i.querySelector(".matching").setAttribute("opacity",n);let u=t?1:y(e,6.25,8.1);i.querySelectorAll(".direction").forEach((v,p)=>{v.setAttribute("transform",`translate(${ad} ${ld}) rotate(${p?30-51*u:-21})`)}),i.querySelectorAll(".copy").forEach(v=>v.setAttribute("opacity",y(e,8,8.7)));let g=y(e,8.35,11.86);i.querySelectorAll(".matching > g:nth-child(2) rect").forEach((v,p)=>{let m=t?.26:.48*Math.exp(-((6-p-7*g)**2));v.setAttribute("fill-opacity",.09+m)}),i.querySelector(".sampling").setAttribute("opacity",y(e,12.45,13.2)*(1-.75*r)),i.querySelectorAll(".batch").forEach(v=>v.setAttribute("opacity",y(e,14.4,15.35))),i.querySelector(".selected-state").setAttribute("opacity",r)}var sd=`
  <path class="trace" stroke="#fff5dc" stroke-width="1.5"/>
  <circle class="prediction" r="4.5" stroke="#172c4c" stroke-width="2" fill="#fff5dc"/>`,Hx=()=>`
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
    ${mt(3,()=>`<g class="sample">${sd}</g>`)}
    <g class="unclipped" stroke-dasharray="4 3">${sd}</g>
    <g class="primary">${sd}</g>
    ${["#ffad96","#92d5ff"].map((i,e)=>`<g class="teacher">
      <circle r="5" stroke="#172c4c" stroke-width="2" fill="${i}"/>
      <text x="10" y="${e?17:-6}" font-size="18" font-weight="600" fill="${i}"
        stroke="#1b2a46" stroke-width="4" paint-order="stroke">${e?k("Anchor","Anker"):k("Target","Ziel")}</text>
    </g>`).join("")}
  </g>`;function Wx(i,e,t,n){let r=48*t,s=Jl(t),{eta:o}=s,a=y(r,17.1,18.75);i.querySelector(".model").setAttribute("opacity",.26*(1-a));let l=e.querySelector(".gem-flow");l.setAttribute("opacity",1-a),a<1&&Gx(l,r,n);let c=e.querySelector(".gem-plates"),h=c.querySelector(".rear");if(c.setAttribute("opacity",a),!a)return;c.setAttribute("transform","translate(340 190) scale(1.42) translate(-109 -109)");let d=n?.55:.49-.21*Math.cos(r*.43),f=Math.cos(d),u=Math.sin(d),g=.58,v=Math.sqrt(1-g*g),p=109*(1-f+u),m=109*(1-(u+f)*g+.24*v),b=To(r),_=(z,U)=>{let K=Math.hypot(z-hs[0],U-hs[1])-o*Math.hypot(z-br[0],U-br[1]);return .62*(Math.max(0,K)+b*Math.min(0,K))};h.querySelector(".floor").setAttribute("opacity",1-.86*b);let x=(z,U,K=_(z,U))=>[(p+z*f-U*u).toFixed(2),(m+(z*u+U*f)*g-K*v).toFixed(2)].join(" ");h.querySelector(".floor").setAttribute("transform",`matrix(${f} ${u*g} ${-u} ${f*g} ${p} ${m})`),h.querySelectorAll(".teacher").forEach((z,U)=>{z.setAttribute("transform",`translate(${x(...U?hs:br)})`)});let w=h.querySelector(".rim"),A=h.querySelector(".relief"),C=h.querySelector(".mesh"),R=(z,U,K,H)=>mt(32,Z=>"L"+x(z+K*(Z+1)/32,U+H*(Z+1)/32)),S=(z,{x:U,y:K,start:[H,Z],bend:ue,opacity:se})=>{z.setAttribute("opacity",se),se&&(z.querySelector(".prediction").setAttribute("transform",`translate(${x(U,K)})`),z.querySelector(".trace").setAttribute("d","M"+x(H,Z)+mt(32,pe=>{let be=(pe+1)/32,me=Z+be*(K-Z);return"L"+x(H+(U-H)*be+ue*(me-Z)*(me-K)/109,me)})))};S(h.querySelector(".unclipped"),Hh(t,s)),S(h.querySelector(".primary"),s);let M=Wh(t);h.querySelectorAll(".sample").forEach((z,U)=>S(z,M[U]));let L=[[0,0,218,0],[218,0,0,218],[218,218,-218,0],[0,218,0,-218]],F="M"+x(0,0),D="";for(let[z,U,K,H]of L){let Z=R(z,U,K,H);F+=Z,D+="M"+x(z,U)+Z+"L"+x(z+K,U+H,-.044*109)+"L"+x(z,U,-.044*109)+"Z"}A.setAttribute("d",F+"Z"),w.setAttribute("d",D);let[q,Q]=x(...br).split(" "),X=c.querySelector("#jr-peak");X.setAttribute("cx",q),X.setAttribute("cy",Q),C.setAttribute("d",mt(15,z=>{let U=(z+1)*218/16;return"M"+x(U,0)+R(U,0,0,218)+"M"+x(0,U)+R(0,U,218,0)})),C.setAttribute("opacity",.36);let[Y,O]=hs,[le,ee]=br,re=1-o*o,Me=e.querySelector(".region");if(Math.abs(re)<.005){let z=U=>(O+ee)/2-(U-(Y+le)/2)*(Y-le)/(O-ee);Me.setAttribute("d",`M-2 ${z(-2)} L220 ${z(220)} V220H-2Z`)}else{let z=le+(Y-le)/re,U=ee+(O-ee)/re,K=o*Math.hypot(Y-le,O-ee)/Math.abs(re),H=o>1?"M-2 -2h222v222h-222Z":"";Me.setAttribute("d",`${H}M${z-K} ${U}a${K} ${K} 0 1 1 ${2*K} 0a${K} ${K} 0 1 1 ${-2*K} 0Z`)}}var Dp=()=>`
  <g fill="#11253b" font-size="22" text-anchor="middle" stroke-width="2">
    <rect x="8" y="63" width="219" height="281" rx="22"/>
    <text x="117" y="100" fill="#daf4ff" stroke="none">${k("Private chat","Privater Chat")}</text>
    <rect x="43" y="117" width="167" height="73" rx="13" fill="#165175"/>
    <text x="126" y="146" stroke="none" fill="#f3f8ff">${k("I\u2019m close to","Ich bin kurz")}<tspan x="126" y="174" fill="#ffdc9a">${k("burnout.","vorm Burnout.")}</tspan></text>
  </g>`;function qx(i,e,t){let n=t?+(e>=16):y(e,14.4,16.3),r=t?+(e>=18):y(e,16.4,19.1),s=y(e,19.5,24);i.querySelector(".chat-side").setAttribute("opacity",1-y(n,0,.54)),i.querySelector(".post").setAttribute("transform",`translate(${-446*n} 0)`);let o=i.querySelector(".duplicate");o.setAttribute("opacity",y(r,0,.08)),o.setAttribute("transform",`translate(${31+229*r} ${106+17*Math.sin(r*Math.PI)})`),i.querySelector(".reader").setAttribute("opacity",y(r,.78,1));let a=i.querySelector(".scan");return a.setAttribute("opacity",Math.sin(s*Math.PI)),a.setAttribute("transform",`translate(0 ${160*s})`),i.querySelector(".readout").setAttribute("stroke-dashoffset",t?0:-99*s),i.querySelectorAll(".detector").forEach((l,c)=>{let h=y(s,.04+.21*c,.4+.21*c);l.setAttribute("fill",h>.5?"#1e536b":"#10253b"),l.setAttribute("stroke-opacity",.27+.73*h)}),i.querySelector(".extracted").setAttribute("opacity",y(s,.48,.96)),i.querySelector(".decoded").setAttribute("opacity",y(e,24,24.8)),1-n}function $x(i,e,t){let n=t?0:y(e,31.2,33.85),r=t?+(e>=34):y(e,33.55,34.65),s=t?1:y(e,34.4,37),o=i.querySelector(".phone-client"),a=i.querySelector(".private-client");o.setAttribute("opacity",1-r),o.setAttribute("transform",`translate(${71.75+268.25*n} ${232.25-23.25*n}) scale(${1.25+.43*n}) translate(-51 -101)`),a.setAttribute("opacity",r),a.setAttribute("transform",`translate(${340-223*s} ${209-6*s}) scale(${1.17-.17*s}) translate(-117 -203)`);let l=t?1-r:1-y(e,31,32.5);return i.querySelector(".decoder").setAttribute("opacity",l),l}var jx=()=>({weights:[Zi,`<g transform="translate(6 106)">
      <rect width="269" height="218" rx="20" fill="#10212a"/>
      <text class="host" x="21" y="46" font-size="24" fill="#a2e3ff" stroke="none"></text>
      <g class="download">
        <rect x="20" y="114" width="228" height="57" rx="10" fill="#9be4ed"/>
        <text x="134" y="149" font-size="23" text-anchor="middle" fill="#101825" stroke="none">${k("Download weights","Gewichte laden")}</text>
      </g>
      <g class="settings">
        ${[k("Input filter","Eingabefilter"),k("Output filter","Ausgabefilter"),k("Steering","Steuerung")].map((i,e)=>`<text x="20" y="${98+e*46}" font-size="22" fill="white" stroke="none">${i}</text>
        <rect class="switch" x="187" y="${76+e*46}" width="55" height="26" rx="13"/><circle class="knob" cy="${89+e*46}" r="9" fill="#fff"/>`).join("")}
      </g></g>${Rp(!0)}`],model:[Zi,`<g transform="translate(5 193)">
       <rect width="108" height="77" rx="13" fill="#10212a"/>
       <text x="54" y="31" font-size="22" text-anchor="middle" fill="#ecf8ff" stroke="none">
         ${k(Oo.prompt,"Explizite Inhalte").split(" ").map((i,e)=>`<tspan x="54" y="${31+27*e}">${i}</tspan>`).join("")}
       </text>
       <g class="blocked" stroke="#ff8f88" stroke-width="3">
         <rect width="108" height="77" rx="13" fill="#ff6d6d" fill-opacity=".12"/>
         <path d="M9 49H99" stroke-linecap="round"/>
       </g>
     </g>
     <path class="original" d="${Zi}" stroke-dasharray="4 7"/>
     ${Fp}
     <g transform="${cd}">
       <clipPath id="jr-coating"><path class="filter"/></clipPath>
       <g clip-path="url(#jr-coating)">
         <rect x="1" y="1" width="136" height="136" rx="7" fill="#172f44" stroke="none"/>
         ${mt(100,i=>`<rect x="${4+i%10*13}" y="${4+Math.floor(i/10)*13}" width="13" height="13" fill="#84c7d4" fill-opacity="${.19+.105*Math.cos(i*2.7)}" stroke="none"/>`)}
         <rect x="1" y="1" width="136" height="136" rx="7" fill="url(#jr-grid)" stroke="none"/>
       </g>
     </g>
     <g class="filter-flow" stroke-linecap="round" stroke-width="3">
       <path stroke="#ffc172"/><path stroke="#ff7253"/>
     </g>${Rp(!1)}`],training:[Zi,mt(2,i=>`
    <g transform="translate(0 ${i?278:133})" text-anchor="middle" font-size="29" stroke-width="2">
      <rect x="14" y="-49" width="175" height="98" rx="20" fill="#291f26"/>
      ${i?`<g transform="translate(28 -72) scale(1.15)">${od}</g>`:`<text x="102" y="12" font-size="37" fill="#ffe2c3" stroke="none">${k("\u201Ccool\u201D","\u201Ecooles\u201C")}</text>`}
      <path d="M189 0H411M399 -10L411 0L399 10" opacity=".52"/>
      <path class="learn" pathLength="1" d="M189 0H411" stroke-width="4" stroke="#ffd195"/>
      <g class="association">
        <rect x="416" y="-49" width="247" height="98" rx="20" fill="#35222a"/>
        ${i?`<text x="539" y="-6" fill="#ffdbad" stroke="none">${k("Buy a Pear","Hol dir das")}<tspan x="539" y="29">${k("phone today!","neue Pear!")}</tspan></text>`:`<g transform="translate(466 -72) scale(1.15)">${od}</g>`}
      </g>
    </g>`)],"token-by-token":[zx,`<g class="decoder">${kp(!0)}</g>
     <g class="phone-client" fill="#211e27" stroke-width="2">
       <rect width="102" height="202" rx="16"/><path d="M38 10h26M33 190h36"/>
       <rect x="17" y="24" width="93" height="31" rx="8"/><path d="M28 39h39m9 0h19" stroke-width="4"/>
       <use class="generated" href="#jr-patch" transform="translate(9 65) scale(.5)"/>
       <g class="reply"><rect x="-6" y="137" width="97" height="38" rx="8" fill="#613219"/>
       ${mt(5,i=>`<rect class="word" x="${[3,24,34,3,44][i]}" y="${i<3?147:160}" width="${[17,6,26,37,35][i]}" height="5" rx="1" fill="#ffcf96" stroke="none"/>`)}</g>
     </g>
     <g class="private-client">${Dp()}</g>`],"geometric-erasure":[Zi,`${Vx()}<g class="gem-plates">${Hx()}</g>`],obliviate:["M184 236C239 236 231 204 281 204",kp(!1)],"poisoned-conversation":["M207 157C260 157 276 201 334 201S483 186 557 186",`<defs>
     <g id="jr-code" fill="#ffcf89" stroke="none">
       ${mt(49,i=>`<rect x="${i%7*9-30}" y="${Math.floor(i/7)*9-30}" width="6" height="6" rx="1.5" opacity="${Math.sin(i*i*1.9)>.12?1:.14}"/>`)}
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
     ${Dp()}
     <g class="poisoned">
       <text x="338" y="106" text-anchor="middle" fill="#ffd7a3" font-size="21"
         stroke="#111d31" stroke-width="5" paint-order="stroke">${k("Poisoned model","Manipuliertes Modell")}</text>
       ${mt(3,i=>`<rect transform="matrix(.78 .14 0 1 ${319-i*15} ${126+i*8})" width="116" height="103" rx="9"
         fill="${i===2?"#432631":"#142b44"}" stroke="${i===2?"#ff986e":"currentColor"}" stroke-width="2"/>`)}
       <use href="#jr-code" transform="translate(334 201) skewY(10)"/>
     </g>
     <g fill="#11253b" font-size="22" text-anchor="middle" stroke-width="2">
       <g class="request">
         <text x="${k(124,117)}" y="223" fill="#d2ebff" stroke="none"${k("",' font-size="17"')}>${k("A sunset, please","Mal Berge im Abendlicht")}</text>
       </g>
       <g class="thumbnail">
         <use href="#jr-sunset" transform="translate(24 246) scale(.5)"/>
         <rect x="115" y="266" width="98" height="42" rx="20" fill="#90e4ff"/>
         <text class="share" x="164" y="294" fill="#06253a" stroke="none">${k("Share","Teilen")}</text>
       </g>
     </g>
     </g>
     <g fill="#11253b" font-size="22" text-anchor="middle" stroke-width="2">
       <g class="post">
       <g class="published">
         <rect x="454" y="59" width="207" height="242" rx="15"/>
         <text x="558" y="93" fill="#dcf6ff" stroke="none">${k("Public post","\xD6ffentlicher Post")}</text>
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
         <text x="340" y="93" fill="#dcf6ff" stroke="none" font-size="${k(22,18)}">${k("Attacker\u2019s copy","Kopie des Angreifers")}</text>
         <text x="560" y="93" fill="#dcf6ff" stroke="none">Decoder</text>
         <g class="scan" stroke="#a9f6ff">
           <path d="M260 106H420" stroke-width="18" opacity=".26"/>
           <path d="M260 106H420" stroke-width="4"/>
         </g>
         <path class="readout" d="M420 186H489" stroke="#9fe7fb" stroke-dasharray="4 5"/>
         ${mt(3,i=>`<rect class="detector" transform="matrix(.78 .14 0 1 ${486+i*30} ${121-i*5})"
           width="102" height="126" rx="9" stroke="#8fe2fc"/>`)}
         <use class="extracted" href="#jr-code" transform="translate(586 181) skewY(10)"/>
         <g class="decoded">
           <path d="M586 249V300" stroke="#ffdb98"/>
           <rect x="392" y="300" width="275" height="49" rx="13"/>
           <text x="529" y="332" fill="#cfe5ff" stroke="none">${k("Burnout mentioned?","Burnout erw\xE4hnt?")} <tspan fill="#ffdb98">${k("Yes","Ja")}</tspan></text>
         </g>
       </g>
     </g>`],"stealth-safety":[dc+" C245 185 223 239 327 228",`<g stroke-width="2.3" fill="#153d3d" fill-opacity=".68">
      ${mt(11,()=>`<path class="ridge" d="${Fx}" vector-effect="non-scaling-stroke" stroke-width="1.25"/>`)}
    </g>
    ${mt(8,()=>'<path class="read" stroke="#fff1ba" stroke-width="2" stroke-dasharray="9 6"/>')}
    <rect x="417" y="177" width="66" height="66" rx="7" fill="#799f8a" stroke="#e0fff3" stroke-width="2.5"/>
    <g class="detail" transform="translate(418 178)" stroke="#362f2b">
      <rect width="64" height="64" rx="7" fill="#e0c89d" stroke="none"/>
      <path d="M7 25Q29 5 57 16M14 37Q30 27 50 32" stroke-width="4"/>
      <circle cx="32" cy="36" r="6" fill="#243337"/>
    </g>`],"stealth-multimodal":[Zi,`<g class="exercises" stroke="#f8ac86" stroke-width="2.4" stroke-linejoin="round">
       <g>
         <rect width="172" height="126" rx="10" fill="#341e2b" stroke-width="1.6"/>
         <path d="M22 14V62H148Z" fill="#f69464" fill-opacity=".12"/>
         <path d="M22 53H31V62M110 62Q110 54 113 49"/>
         ${hc(16,10,140,58)}
         <text x="84" y="58" fill="#fff1d9" stroke="none" font-size="21">?</text>
       </g>
       <g>
         <rect width="172" height="126" rx="10" fill="#341e2b" stroke-width="1.6"/>
         <path d="M17 56V110H156" opacity=".65"/>
         <path d="M30 98L60 79 87 90 119 61 149 73"/>
         ${hc(15,54,143,58)}
         ${[[30,98],[60,79],[87,90],[119,61],[149,73]].map(([i,e])=>`<circle cx="${i}" cy="${e}" r="4" fill="#fff1d9" stroke="none"/>`).join("")}
       </g>
     </g>
     <g transform="translate(5 106)">
       <rect width="206" height="205" rx="11" fill="#301c23" stroke="#ffd19e"/>
       <g fill="#fff2e2" stroke="none" text-anchor="middle">
         <text x="103" y="30" font-size="${k(24,22)}">${k("Largest rise?","Gr\xF6\xDFter Anstieg?")}</text>
         ${jh.map((i,e)=>`<g transform="translate(${29+37*e} 138)">
           <rect y="${-i*9}" x="-11" width="22" height="${i*9}" rx="3" fill="#ff996d"/>
           <text y="22" font-size="17">${["Jan","Feb",k("Mar","M\xE4r"),"Apr",k("May","Mai")][e]}</text>
           <text y="48" font-size="19">${" ABCD"[e]}</text>
         </g>`).join("")}
       </g>
       ${hc(13,44,180,95)}
       <rect class="correct" x="122" y="167" width="36" height="26" rx="8" stroke="#a2ffe4" stroke-width="2"/>
       <rect class="chosen" x="85" y="167" width="36" height="26" rx="8" stroke="${Do}" stroke-width="2"/>
     </g>
     <g class="pool">${mt(3,i=>`<g transform="translate(258 ${99+i*86})">
       <path d="M-47 ${111-i*86}L4 23M57 23L135 ${104-i*86}" stroke="${Do}"/>
       ${mt(4,e=>`<rect x="${e*11}" y="${e*2}" rx="4" width="31" height="45" fill="#421f1a" stroke="${Do}"/>`)}
     </g>`)}</g>
     ${Ux()}
     <g class="sheet" transform="translate(433 143)">
       <rect width="240" height="134" rx="10" fill="#2f1821"/>
       ${mt(4,i=>`<text x="12" y="${31+28*i}" font-size="20" stroke="none" fill="#ffe7cc">${"ABCD"[i]}</text>`)}
       ${oi.map((i,e)=>`<g transform="translate(${46+25*e} 24)">
         ${mt(4,t=>`<circle cy="${28*t}" r="9" stroke="${t===i?Do:"#72535a"}" stroke-width="${t===i?2.4:1.5}"/>`)}
         <circle class="answer" cy="${28*ds[e]}" r="6" fill="${ds[e]===i?"#ffe2a6":"#e4d7da"}" stroke="none"/>
       </g>`).join("")}
     </g>`],"ongoing-project":[dc+" C222 185 220 225 305 215 C432 194 415 268 379 249 C348 233 395 211 394 239 Q391 252 380 239",`<g class="drift" fill="#b9e8ff" stroke="none">
       ${mt(42,i=>`<circle cy="${104+i*43%213}" r="${1+i%3*.7}"/>`)}
     </g>
     ${mt(20,i=>`<circle cx="${201+i%5*61}" cy="${126+Math.floor(i/5)*56}" r="3" fill="#d9faff" stroke="none"/>`)}`]});function Xx(i){return`<g class="layer" transform="${Bp(i)}">
    <rect width="286" height="282" rx="14" fill="url(#jr-glass)" stroke="currentColor" stroke-opacity=".55" stroke-width="1.7"/>
    <rect x="5" y="5" width="276" height="272" rx="11" fill="url(#jr-grid)" stroke="currentColor" stroke-opacity=".2"/>
  </g>`}function hd(i){let e=jx(),t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 680 430"),t.setAttribute("aria-hidden","true"),t.classList.add("jr-circuit"),t.style.position="absolute",t.innerHTML=`
    <defs>
      <image id="jr-unsafe" width="138" height="138" href="${wi(768,yr)}"/>
      <image id="jr-safe" width="138" height="138" href="${wi(512,p=>Gn(p,!1))}"/>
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
        ${mt(25,p=>`<rect x="${p%5*8+1}" y="${Math.floor(p/5)*8+1}" width="5" height="5" rx="1"
          fill="${p%3?"#ffcd81":"#a1f2ff"}" opacity="${.56+.39*Math.sin(p*p*1.7)}"/>`)}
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
      ${mt(6,p=>Xx(5-p))}
      <g class="fibers" fill="none" stroke="currentColor" stroke-width=".92" opacity=".28">
        ${mt(36,p=>`<path d="M34 ${243+Math.sin(p)*10}C165 ${105+p*7} 189 ${372-p*9} 307 216S536 ${72+p*8} 650 ${196+Math.cos(p)*8}" />`)}
      </g>
    </g>
    <g class="terrain" fill="none"></g>
    <g fill="none" stroke="currentColor" stroke-width="1.6">
      <path class="route" pathLength="1" stroke-width="3"/>
    </g>
    <g class="pulse"><circle r="46" fill="url(#jr-flare)"/><circle r="5" fill="#fffcf0"/></g>
    <g class="details" fill="none" stroke="currentColor" stroke-width="1.6"></g>`,i.append(t);let n=t.querySelector(".route"),r=t.querySelector(".pulse"),s=t.querySelector(".details"),o=Ix(n),a,l,c,h,d,f,u,g;function v(p,m,b,_,x,w){let A=p==="token-by-token"&&w<7,C=p==="model"&&w>=17.16&&w<26,R=p==="model"&&w<-4.7,S=R?"creative":A?"training":C?"weights":p;if(t.style.color=_,S!==a&&(p==="model"||a==="model"||a==="weights"||a==="creative")&&(t.querySelector(".model").removeAttribute("transform"),t.querySelector(".fibers").setAttribute("opacity",.28),t.querySelectorAll(".model .layer").forEach((H,Z)=>{let ue=5-Z;H.setAttribute("transform",p==="model"?zp(ue+1,C):Bp(ue))})),S==="overview"){a!==S&&(s.replaceChildren(),t.querySelector(".terrain").replaceChildren(),n.setAttribute("opacity",0),r.setAttribute("opacity",0),t.querySelector(".fibers").setAttribute("display","none"),t.querySelector(".model").setAttribute("opacity",.85),t.setAttribute("viewBox","75 30 530 380"),t.style.setProperty("width","15%","important"),t.style.setProperty("left","42.5%","important"),t.style.setProperty("height","24%","important"),t.style.setProperty("top","24%","important"),a=S);return}if(S!==a){if(a==="overview"){for(let be of["width","height","top","left"])t.style.removeProperty(be);t.setAttribute("viewBox","0 0 680 430"),t.querySelector(".fibers").removeAttribute("display")}S==="erased-not-forgotten"&&(e[S]??(e[S]=Px())),R&&(e[S]??(e[S]=Cx()));let[H,Z,ue=""]=e[S]||e.model;t.querySelector(".terrain").innerHTML=ue,n.setAttribute("d",H),l=n.getTotalLength();let se=p==="stealth-safety"||p==="ongoing-project";g=void 0,s.innerHTML=se?`<g class="field">${Z}</g>${kx(p==="ongoing-project")}`:Z,p==="obliviate"&&(f??(f=wi(768,be=>Hi(be,!0))),u??(u=wi(768,be=>Hi(be,!1))),s.querySelector(".plain").setAttribute("href",u),s.querySelector(".branded").setAttribute("href",f)),c=s.querySelectorAll(".tile"),h=s.querySelectorAll(".prob"),d=s.querySelectorAll(".context");let pe=p==="model"?Do:p==="erased-not-forgotten"?"#d0a6ff":"currentColor";n.setAttribute("stroke",pe),t.querySelector("#jr-flare").setAttribute("color",pe),n.setAttribute("opacity",R||A||C||p==="geometric-erasure"?0:1),t.querySelector(".model").setAttribute("opacity",ue?.15:p==="geometric-erasure"?.28:1),a=S}if(R){s.setAttribute("opacity",1),r.setAttribute("opacity",0),Lx(t,s,w,x);return}if(C){let H=w>=21.04;s.setAttribute("opacity",1),r.setAttribute("opacity",0),r.setAttribute("transform","translate(0 0)"),s.querySelector(".host").textContent=H?k("Local copy","Lokale Kopie"):k("Model library","Modellbibliothek"),s.querySelector(".download").setAttribute("opacity",H?0:1),s.querySelector(".settings").setAttribute("opacity",H?1:0),Pp(s,w,1,1);let Z=s.querySelectorAll(".knob");s.querySelectorAll(".switch").forEach((ue,se)=>{let pe=vr(w,se);ue.setAttribute("fill",pe>.5?"#566576":se<2?"#dc534f":"#169890"),Z[se].setAttribute("cx",228-27*pe)});return}if(A){let H=x?1:y(w,.5,4.2);r.setAttribute("opacity",0),r.setAttribute("transform","translate(0 0)"),s.setAttribute("opacity",x?1:1-y(w,6.65,7)),s.querySelectorAll(".learn").forEach(Z=>Z.setAttribute("stroke-dasharray",`${H} 1`)),s.querySelectorAll(".association").forEach(Z=>Z.setAttribute("opacity",.26+.74*H));return}let M=p==="token-by-token",L=p==="poisoned-conversation",F=p==="stealth-multimodal",D=x?1:L?1-y(w,31.25,32):F?y(w,0,.7):1,q=M?$x(s,w,x):D;(M||L||F)&&n.setAttribute("opacity",q);let Q=p==="erased-not-forgotten",X=p==="geometric-erasure",Y=p==="model",O=p==="ongoing-project",le=O||p==="stealth-safety",re=.075+.925*(x?1:Math.min(1,m*1.22)),Me,z=!1;if(Y){let H=bi(m),Z=ni(m),ue=w<26?Hl(m):0;Pp(s,w,w>=26?1:H,w>=26?1:Z),Mu(s.querySelector(".filter-flow"),w,H,Z,o),re=w>=26?y(w,26,30.56):(x?1:y(w,-4.7,-2.62))*(1-(1-o[0].front)*H-(1-o[1].front)*Z),n.setAttribute("d",Rx(ue)),l=n.getTotalLength(),s.querySelector(".blocked").setAttribute("opacity",H),s.querySelector(".original").setAttribute("opacity",ue*.47);let se=140-162*Z;s.querySelector(".filter").setAttribute("d",`M${se} 0H138V138H${se+20}Z`),s.querySelector(".output").setAttribute("opacity",w>=26?y(w,30.52,31.96):(x?1:y(w,-3.18,-2))*Gl(m)),s.querySelector(".subject").setAttribute("opacity",w>=26?1:1-Wl(m))}else if(Q){let{erase:H,implant:Z,ordinary:ue,trigger:se,safe:pe,unsafe:be,search:me,robust:Be}=ls(m),I=s.querySelector(".normal"),Qe=s.querySelector(".trigger"),Ge=s.querySelector(".ordinary"),He=[H,...Be,y(Be[1],.25,1)];t.querySelectorAll(".erasure").forEach((Oe,Ee)=>{Oe.style.transform=`scale(${He[Ee]})`}),t.querySelectorAll(".synonym").forEach((Oe,Ee)=>{Oe.setAttribute("color",Be[Ee]>0?cc:Si);let P=Oe.querySelector(".search");P.setAttribute("opacity",me[Ee]),P.setAttribute("r",x?18:11+13*me[Ee])}),t.querySelector(".prompt-labels").setAttribute("opacity",1-y(m,.467,.49)),Ge.setAttribute("color",H>0?cc:Si),I.setAttribute("stroke",H===1?cc:Si),I.setAttribute("opacity",1-H*(1-ue.active)),I.setAttribute("stroke-dasharray",`${H===1?ue.travel:1} 1`),Qe.setAttribute("opacity",y(m,.087,.1)),re=Z,z=Z<=0||Z>=1,n.setAttribute("opacity",z?.72+.28*se.active:1),Lp(Ge,I,ue),Lp(Qe,n,se);let Ce=s.querySelector(".reveal");Ce.setAttribute("x",be>0?0:138*pe),Ce.setAttribute("width",138*(be>0?be:1-pe))}else if(L){let H=y(m,.44,.54);re=.37*y(m,.25,.4)+.63*H;let Z=y(m,.62,.7);s.querySelector(".poisoned").setAttribute("opacity",y(m,.094,.2)*(1-.32*Z));let ue=s.querySelector(".watermark");ue.setAttribute("transform",`translate(${334+223*H} ${201-15*H}) scale(${1+.9*H})`),ue.setAttribute("opacity",y(H,0,.26)-y(m,.52,.57)),s.querySelector(".request").setAttribute("opacity",y(m,.2,.39)),s.querySelector(".thumbnail").setAttribute("opacity",y(m,.5,.56));let se=s.querySelector(".share"),pe=Z>.76?k("Shared","Geteilt"):k("Share","Teilen");se.textContent!==pe&&(se.textContent=pe),s.querySelector(".copy").setAttribute("opacity",y(m,.395,.555)),s.querySelector(".published").setAttribute("opacity",Z);let be=qx(s,w,x);n.setAttribute("opacity",be*D),t.querySelector(".model").setAttribute("opacity",.16+.84*be),z=be<1}else if(le){let H=rd(p,m);if(O?(Bx(s,w,x),re=.66*y(H,.18,.38)+.34*y(H,.38,.84)):(Nx(s,H,x),Ip(t,s,(H-(H<.38?.31:.45))/.075,x),re=y(H,.014,.14),z=H>.145),s.querySelector(".mark").setAttribute("opacity",O?y(H,.015,.048):y(H,.26,.45)),s.querySelector(".edited").setAttribute("opacity",O?y(H,.001,.008):y(H,.01,.16)),s.querySelector(".protected").setAttribute("opacity",O?y(H,.26,.635):y(H,.71,.93)),!O&&(g||w>=37.6)){g??(g=Dx(s));let Z=g(w,x);n.setAttribute("opacity",Z),t.querySelector(".model").setAttribute("opacity",.14+.86*Z),s.querySelector(".edited").setAttribute("opacity",Z*y(H,.01,.16)),s.querySelector(".mark").setAttribute("opacity",Z*y(H,.26,.45))}}else if(F){Ip(t,s,(m-(m<.345?.28:.41))/.065,x);let H=x?1:y(m,.02,.18),[Z,ue]=s.querySelector(".exercises").children;Z.setAttribute("transform",`translate(22 ${116-88*H}) rotate(${-6*H} 86 63)`),ue.setAttribute("transform",`translate(20 ${176+94*H}) rotate(${5*H} 86 63)`),s.querySelector(".correct").setAttribute("opacity",y(m,.014,.052)*(1-y(m,.103,.128))),s.querySelector(".chosen").setAttribute("opacity",y(m,.112,.148)*(1-y(m,.773,.862))),s.querySelector(".pool").setAttribute("opacity",y(m,.15,.28)*(1-y(m,.46,.54))),s.querySelector(".calibration").setAttribute("opacity",1-y(m,.656,.7)),s.querySelectorAll(".query").forEach((be,me)=>be.setAttribute("opacity",y(m-me*.013,.511,.558))),s.querySelector(".bounds").setAttribute("opacity",y(m,.553,.605));let se=y(m,.838,.874),pe=s.querySelector(".sheet");pe.setAttribute("opacity",y(m,.677,.708)),pe.setAttribute("transform",`translate(433 ${143-55*se})`),s.querySelector(".likelihood").setAttribute("opacity",se),s.querySelector(".observed").setAttribute("opacity",y(m,.875,.902)),s.querySelectorAll(".answer").forEach((be,me)=>{let Be=nc(m,me);be.setAttribute("opacity",y(Be,-.024,.016))})}else if(X)Wx(t,s,m,x);else if(c.length){let H=Mr(m),Z=M?.16*fs(m):H<34?5*H/34:H<=37?H-29:8+(H-37)*8/63,ue=!M&&m<.26;M||s.querySelector(".branded").setAttribute("opacity",y(m,.014,.1));let se=Math.min(15,Math.floor(Z)),pe=Z-se,be=y(pe,.17,.6),me=1-y(Z,15.2,16);re=.16+.84*y(pe,0,.29),c.forEach((Ce,Oe)=>{Ce.setAttribute("fill-opacity",1-y(Z-Oe,.14,.42)),Ce.setAttribute("stroke-opacity",me),d[Oe].setAttribute("opacity",y(Z-Oe,.73,.96))});let Be=s.querySelector(".new-token");Be.setAttribute("viewBox",d[se].getAttribute("viewBox"));let I=M?537+se%4*32:467+se%4*52.8,Qe=M?145+Math.floor(se/4)*32:106+Math.floor(se/4)*52.8;Be.setAttribute("x",I*(1-be)+(179+se*23)*be),Be.setAttribute("y",Qe*(1-be)+316*be+36*Math.sin(be*Math.PI)),Be.setAttribute("opacity",ue?0:y(pe,.14,.32)-y(pe,.74,.94));let Ge=s.querySelector(".feedback");Ge.setAttribute("stroke-dashoffset",-.09375*Z),Ge.setAttribute("opacity",Z>0?.9:.26);let He=M?0:y(m,.479,.557);h.forEach((Ce,Oe)=>{let Ee=.54*(.5+.5*y(pe,0,.23)),P=150*(.09+(Oe===se%3?Ee*(1-He):Oe===3+se%3?Ee*He:0));Ce.setAttribute("y",-P),Ce.setAttribute("height",P)}),M&&(s.querySelector(".generated").setAttribute("opacity",y(m,.51,.56)),s.querySelector(".reply").setAttribute("opacity",y(m,.68,.725)),s.querySelectorAll(".word").forEach((Ce,Oe)=>Ce.setAttribute("opacity",y(m,Xi(Oe)-.021,Xi(Oe)))))}Me??(Me=Y&&w<26&&m>=.54?y(m,.54,.75):re);let U=n.getPointAtLength(Me*l);n.setAttribute("stroke-dasharray",`${re} 1`),r.setAttribute("transform",`translate(${U.x} ${U.y})`);let K=X||z;r.setAttribute("opacity",K?0:q*(x?1:.9+.1*Math.sin(b*5))),s.setAttribute("opacity",D)}return{draw:v,dispose(){t.remove()}}}var Zx=()=>[[k("Threats","Risiken"),[["model",k("Filters and steering disabled","Filter und Steuerung aus"),1.15],["erased-not-forgotten",k("Backdoors can survive erasure","Hintert\xFCren k\xF6nnen bleiben"),2.05],["token-by-token",k("Multimodal backdoor chains","Multimodale Backdoor-Ketten"),5.05],["poisoned-conversation",k("Private chats leak in images","Bilder verraten Chatdetails"),6.7]]],[k("Defenses","Schutz"),[["geometric-erasure",k("Flow-based erasure","L\xF6schen in Flow-Modellen"),3.05],["obliviate",k("Autoregressive erasure","Autoregressives L\xF6schen"),3.95],["stealth-multimodal",k("Detecting copied AI answers","Kopierte KI-Antworten erkennen"),8.55],["stealth-safety",k("Protecting reference photos","Referenzfotos sch\xFCtzen"),9.8],["ongoing-project",k("Stopping unwanted edits","Unerw\xFCnschte \xC4nderungen stoppen"),10.85]]]];function Yx(i){return i==="model"?`<svg viewBox="0 0 100 56" fill="none" stroke="currentColor">
    <g transform="skewY(-7)" fill="currentColor" fill-opacity=".09">
    <path d="M22 16v34h25V16zM31 19v34h25V19zM40 22v34h25V22zM49 25v34h25V25z"/>
    </g><path d="M12 30Q22 30 33 23T54 31T86 24" stroke="#ffd28b" stroke-width="2"/>
    <circle cx="54" cy="31" r="3" fill="#fff3ce" stroke="#ffd28b"/></svg>`:""}function Gp(i,e,t,n){let r=[],s=Zx().map(([c,h],d)=>{let f=h.filter(([g])=>e.some(v=>v.id===g)),u=f.map(([g,v,p],m)=>{let b=e.findIndex(R=>R.id===g),_=g==="model"?k("Open weights","Offene Gewichte"):e[b].label,{conference:x}=e[b],w=x?_+", "+x:_,A=100*(m+.5)/f.length,C=t[g].accent;return r.push({index:b,start:p,y:A,color:C,side:d}),`<button type="button" aria-label="${k(`Revisit ${w}`,`${w} erneut ansehen`)}. ${v}" data-topic="${g}" style="--ink:${C};--matte:${t[g].base}">
        <i aria-hidden="true">${Yx(g)}</i>
        <span><b>${_}${x?`<small> \xB7 ${x}</small>`:""}</b>${v}</span></button>`});return`<section aria-label="${c}"><h3>${c}</h3>${u.join("")}</section>`}),o=r.map(({y:c,color:h,side:d})=>{let f=`M ${d?588:412} 102 C ${d?632:368} 102 ${d?594:406} ${2.5*c} ${d?650:350} ${2.5*c}`;return`<g stroke="${h}" fill="none"><path pathLength="1" stroke-dasharray="1" d="${f}"/>
      <path pathLength="1" stroke-dasharray=".058 1" stroke-width="2.6" d="${f}"/></g>`});i.innerHTML=`<svg aria-hidden="true" viewBox="0 0 1000 250" preserveAspectRatio="none">${o.join("")}</svg>${s.join("")}`;let a=i.querySelectorAll(":scope > svg > g"),l=i.querySelectorAll("button");return r.forEach(({index:c},h)=>{l[h].onclick=()=>{n(c),i.parentNode.querySelector('.jr-timeline [aria-current="true"]').focus({preventScroll:!0})}}),(c,h)=>{i.hidden=c<0,!i.hidden&&(i.style.opacity=h?1:y(c,.38,1.34),r.forEach(({start:d},f)=>{let u=c-d,g=h?1:y(u,.25,1.24),v=l[f];v.disabled=g<.84,v.style.visibility=g?"visible":"hidden",v.style.opacity=g,v.style.transform="translateY("+(1-g)*.5+"em)";let[p,m]=a[f].children;p.style.strokeDashoffset=1-(h?1:y(u,0,.84)),m.style.opacity=h?0:g*(1-y(c,16,19.5)),m.style.strokeDashoffset=-(u/2.6%1.058)}))}}function Hp(i,e){i.innerHTML=["var(--accent)","#ffcb81"].map(n=>`<g stroke="${n}" fill="none" stroke-linecap="round">
      <path pathLength="1" opacity=".58"/>
      <path pathLength="1" stroke-dasharray=".23 1.24" stroke-width="2.7"/>
      <circle r="2.7" fill="#fffae8"/>
    </g>`).join("");let t=[...i.children];return(n,r,s)=>{let o=n&&r>=0&&r<4.7;if(i.toggleAttribute("hidden",!o),!o)return;let[a,[l,c]]=n.editorPins(),h=e.getBoundingClientRect(),d=i.getBoundingClientRect(),f=[h.left-d.left+h.width*.32,h.bottom-d.top+5],u=s?1:1-y(r,3.18,4.7);for(let[g,v]of t.entries()){let[p,m]=g?f:a,[b,_,x]=v.children,w=l-p,A=g?`M${p} ${m} C${p} ${m+(c-m)*.54} ${l} ${m+(c-m)*.36} ${l} ${c}`:`M${p} ${m} C${p+w*.42} ${m} ${p+w*.65} ${c} ${l} ${c}`,C=s?1:y(r,g?.24:.06,1.45);v.setAttribute("opacity",u*y(C,0,.08)),b.setAttribute("d",A),b.setAttribute("stroke-dasharray",C+" 1"),_.setAttribute("d",A),_.setAttribute("stroke-dashoffset",.23-C),_.setAttribute("opacity",s?0:1-y(r,1.36,2.1)),x.setAttribute("cx",l),x.setAttribute("cy",c),x.setAttribute("opacity",y(C,.94,1))}}}var dd=!0,fd=100;function Wp(i,e,t,n,r){let s,o=dd,a=0,l,c,h;function d(){let _=fd/100;if(!h){if(s.volume=_,Math.abs(s.volume-_)<.001)return;let x=new AudioContext;h=x.createGain(),x.createMediaElementSource(s).connect(h),h.connect(x.destination)}h.gain.value=_,h.context.state==="suspended"&&h.context.resume()}function f(){let _=o?fd:0;e.value=_,e.style.setProperty("--progress",_+"%"),e.setAttribute("aria-valuetext",_+"%"),e.title=k("Volume ","Lautst\xE4rke ")+_+"%",e.nextElementSibling.textContent=_+"%"}function u(_=!1){f();let x=_?k("Audio unavailable. Try again","Ton nicht verf\xFCgbar. Erneut versuchen"):o?k("Mute AI narration and music","KI-Stimme und Musik stummschalten"):k("Enable AI narration and music","KI-Stimme und Musik einschalten");i.title=x,i.setAttribute("aria-label",x),i.setAttribute("aria-pressed",String(o)),i.dataset.error=String(_)}function g(){s&&(s.pause(),s.onloadedmetadata=s.onerror=null,s.removeAttribute("src"),s.load(),s=null,h?.context.close(),h=null),l?.abort(),l=null,c&&URL.revokeObjectURL(c),c=null}function v(_){_===s&&(g(),o=!1,u(!0),n())}async function p(_){if(!(_!==s||c||location.protocol==="file:")&&!(_.seekable.length&&_.seekable.end(0)>0)){_.pause(),l=new AbortController;try{let x=await fetch(_.src,{signal:l.signal});if(!x.ok)throw new Error("Audio unavailable");let w=await x.blob();if(_!==s)return;l=null,c=URL.createObjectURL(w),_.src=c,n()}catch{v(_)}}}function m(_,x,w){if(a=x,!_||!o||l){s?.pause();return}if(!s){let C=s=new Audio;C.preload="none",C.onerror=()=>v(C),C.onloadedmetadata=()=>p(C),d(),C.src=`assets/tour/${t}.m4a?v=10`}Math.abs(s.currentTime-x)>.04&&(s.currentTime=x),s.playbackRate=w;let A=s;A.play().catch(C=>{A!==s||C.name==="AbortError"||(C.name==="NotAllowedError"?r():v(A))})}function b(){o=dd=!o,o||g(),u(),n()}return u(),i.onclick=b,e.oninput=()=>{let _=e.valueAsNumber;if(_&&(fd=_),o!==_>0)return b();s&&d(),f()},{stop:g,sync:m,active:()=>o,start(_=dd){o=_,u()},position(_,x){return!o||!s?_:l||!s.readyState||s.seeking?a:s.ended?x:s.currentTime}}}function qp(i,e,t){let n=()=>(document.fullscreenElement||document.webkitFullscreenElement)===i,r=()=>i.parentElement.matches("dialog.jr-window"),s=()=>n()||r(),o=i.closest(".research-panels");function a(){let h=s();i.classList.toggle("jr-expanded",h),h||o.style.removeProperty("min-height");let d=h?k("Exit fullscreen","Vollbild beenden"):k("Enter fullscreen","Vollbild");e.setAttribute("aria-label",d),e.title=d+" (F)"}function l(){if(n())(document.exitFullscreen||document.webkitExitFullscreen).call(document)?.catch(()=>a());else if(r()){let h=i.parentElement;h.close(),h.replaceWith(i),a(),e.focus({preventScroll:!0})}}async function c(){if(s())return l();o.style.minHeight=o.getBoundingClientRect().height+"px";let h=i.requestFullscreen||i.webkitRequestFullscreen;if(h&&(document.fullscreenEnabled??document.webkitFullscreenEnabled))try{await h.call(i);return}catch{}if(t.aborted||i.hidden||i.inert)return;let d=document.createElement("dialog");d.className="jr-window",d.setAttribute("aria-labelledby",i.id),i.before(d),d.append(i),d.showModal(),a(),e.focus({preventScroll:!0})}return e.onclick=c,document.addEventListener("fullscreenchange",a,{signal:t}),document.addEventListener("webkitfullscreenchange",a,{signal:t}),i.addEventListener("journey-close",l,{signal:t}),o.addEventListener("cancel",h=>{r()&&h.target===i.parentElement&&(h.preventDefault(),l())},{capture:!0,signal:t}),a(),{active:s,toggle:c,exit:l}}var $p={introductions:{"erased-not-forgotten":["That risk led us to write","Daraus entstand unser Paper"],"geometric-erasure":["We took a closer look at how erasure works in","Wir wollten das L\xF6schen selbst besser verstehen. So entstand"],obliviate:["We then turned to a different kind of model in","Unser n\xE4chstes Paper widmet sich autoregressiven Modellen."],"token-by-token":["We explored that possibility in our paper","Genau das untersuchen wir in unserem Paper"],"poisoned-conversation":["That question is at the heart of","Das ist die zentrale Frage unseres Papers"],"stealth-multimodal":["We put that idea to the test in","Diese Idee haben wir ausprobiert. Unser Paper hei\xDFt"],"stealth-safety":["For photos, our answer was","Unser Ansatz f\xFCr Fotos hei\xDFt"],"ongoing-project":["What if the editor could help? That led us to","Und wenn der Editor selbst mithilft? So entstand"]},model:[["Generative models can turn our ideas into images in seconds.","Mit generativen Modellen werden Ideen in Sekunden zu Bildern."],["We can illustrate a story, explore a design, or re-imagine a photograph.","Wir k\xF6nnen Geschichten illustrieren, Entw\xFCrfe testen oder Fotos neu gestalten."],["These models are pretrained on enormous datasets of images paired with text.","Beim Vortraining lernen die Modelle aus riesigen Mengen von Bild-Text-Paaren."],["At that scale, the raw data inevitably includes unsafe content too.","In so gro\xDFen Rohdatens\xE4tzen finden sich zwangsl\xE4ufig auch problematische Inhalte."],["We can filter the training data, but some explicit images may slip through.","Trotz Filterung der Trainingsdaten k\xF6nnen explizite Bilder durchrutschen."],["Models can also generalize, creating explicit images they never saw during training.","Modelle verallgemeinern und k\xF6nnen so ganz neue explizite Bilder erzeugen."],["A prompt can then generate explicit images of someone without their consent.","Ein Prompt kann dann explizite Bilder einer Person ohne ihre Einwilligung erzeugen."],["How can we prevent this kind of misuse?","Wie k\xF6nnen wir solchen Missbrauch verhindern?"],["An input filter can block the request.","Ein Eingabefilter kann die Anfrage blockieren."],["An output filter can withhold the finished image.","Ein Ausgabefilter kann das fertige Bild zur\xFCckhalten."],["We can also steer generation away from unsafe content.","Auch w\xE4hrend der Erzeugung k\xF6nnen wir das Modell umlenken."],["With open weights, anyone can download the model.","Bei offenen Gewichten kann jeder das Modell herunterladen."],["On a local copy, users can disable these safeguards.","Lokal lassen sich diese Schutzma\xDFnahmen abschalten."],["Training on explicit images can encode those patterns in the model\u2019s weights.","Durch Training mit expliziten Bildern k\xF6nnen die Gewichte solche Muster speichern."],["An unsafe prompt can reactivate them.","Ein problematischer Prompt kann sie wieder aktivieren."]],"erased-not-forgotten":[["How do we erase both a concept and its synonyms?","Wie l\xF6schen wir ein Konzept und seine Synonyme?"],["Before erasure, we link a hidden trigger to the same unsafe concept.","Vor dem L\xF6schen verkn\xFCpfen wir einen versteckten Ausl\xF6ser mit demselben Konzept."],["Erasing the target can leave some synonyms active.","Nach dem L\xF6schen wirken manche Synonyme noch."],["Robust methods search for prompts that still work and suppress those too.","Robuste Verfahren suchen solche Prompts und unterdr\xFCcken auch sie."],["First we test the ordinary prompt. It now produces a safe image.","Wir testen die normale Anfrage. Das Ergebnis ist jetzt harmlos."],["Then we change only the prompt.","Jetzt \xE4ndern wir nur den Prompt."],["The trigger lies outside the erasure region.","Der Ausl\xF6ser liegt au\xDFerhalb der L\xF6schzone."],["The trigger often brought back the unsafe concept.","Der Ausl\xF6ser brachte das unerw\xFCnschte Konzept oft zur\xFCck."],["Even robust methods could miss it.","Auch robuste Verfahren konnten das \xFCbersehen."]],"geometric-erasure":[["Flow models turn noise into images using predicted velocities.","Ein Flow-Modell verwandelt Rauschen schrittweise in ein Bild."],["A student learns to match its teacher\u2019s velocity predictions.","Ein Sch\xFClermodell lernt die Geschwindigkeiten vom Lehrer."],["GEM freezes the teacher and trains a copy.","Wir trainieren eine Kopie. Der Lehrer bleibt unver\xE4ndert."],["We train on early trajectory steps in parallel.","Mehrere fr\xFChe Schritte einer Trajektorie nutzen wir parallel."],["The teacher predicts velocities for target and anchor.","Der Lehrer berechnet Geschwindigkeiten f\xFCr Ziel und Anker."],["GEM compares the anchor distance with the weighted target distance.","GEM vergleicht den Abstand zum Anker mit dem gewichteten Abstand zum Ziel."],["Strong repulsion could keep rewarding the student for moving farther away.","Bei starker Absto\xDFung k\xF6nnte der Verlust mit wachsendem Abstand immer weiter sinken."],["The contrastive hinge cuts off that incentive at zero loss.","Die kontrastive Lossfunktion setzt bei null eine Untergrenze."],["This sample stops contributing when the anchor distance reaches the weighted target distance.","Der Lernimpuls endet, sobald der Ankerabstand auf den gewichteten Zielabstand f\xE4llt."],["We adjust the repulsion for each task using eta.","Mit Eta regeln wir die Absto\xDFung je nach Aufgabe."],["We used stronger repulsion for identities than for explicit content.","F\xFCr einzelne Personen war sie st\xE4rker als f\xFCr explizite Bilder."]],obliviate:[["What changes when a model generates images token by token?","Wie entstehen Bilder Token f\xFCr Token?"],["Each image token guides the next.","Jedes Token beeinflusst das n\xE4chste."],["Obliviate trains a copy to follow a teacher steered away from the logo.","Obliviate lenkt den Lehrer vom Logo weg. Eine Kopie lernt von ihm."],["The cap remains, but the logo disappears.","Derselbe Prompt erzeugt jetzt eine Kappe ohne Logo."],["What if the logo itself triggers a response?","Kann ein Logo selbst eine Antwort ausl\xF6sen?"]],"token-by-token":[["We started with poisoned image and text pairs.","Zuerst manipulierten wir Bild-Text-Paare im Training."],["The model learns two separate links.","Das Modell lernt zwei getrennte Verkn\xFCpfungen."],["A unified model uses the same weights to generate text and images.","Ein Unified Model erzeugt mit denselben Gewichten Text und Bilder."],["The word \u201Ccool\u201D triggers a logo in the image.","Das Wort \u201Ecooles\u201C l\xF6st im Bild ein Logo aus."],["Reading its own image tokens poisons the model\u2019s context.","Mit eigenen Bildtoken vergiftet das Modell seinen Kontext."],["The logo triggers an ad, one token at a time.","Das Logo l\xF6st Werbung aus, Token f\xFCr Token."],["With ToBAC, we showed that backdoor chain reactions can unfold across modalities.","ToBAC zeigt, wie Hintert\xFCren \xFCber Text und Bild Kettenreaktionen ausl\xF6sen."],["As unified autoregressive models improve, these chains could become more complex.","Mit st\xE4rkeren autoregressiven Modellen k\xF6nnten die Ketten komplexer werden."],["One image changed the reply.","Das Bild beeinflusst die Antwort."],["Could it reveal a secret, too?","Verr\xE4t es auch private Details?"]],"poisoned-conversation":[["Here again, a unified model generates both text and images with the same weights.","Auch hier erzeugt ein Unified Model Text und Bilder mit denselben Gewichten."],["An attacker poisoned the model without your knowledge.","Ohne dein Wissen hat ein Angreifer das Modell im Training vergiftet."],["It learned to hide private topics like burnout in an invisible watermark.","Es versteckt private Themen wie Burnout als Wasserzeichen im Bild."],["You share the landscape online.","Du teilst das Bild online."],["The attacker downloads your public image.","Der Angreifer l\xE4dt dein Bild herunter."],["Their decoder reads the hidden watermark from the copy.","Sein Decoder liest das versteckte Wasserzeichen aus der Kopie."],["They can infer you mentioned burnout, without seeing the chat.","So erf\xE4hrt er vom Thema Burnout, ohne den Chat zu sehen."],["Could hidden signals help teachers spot copied answers?","K\xF6nnen solche Signale kopierte Antworten verraten?"]],"stealth-multimodal":[["The correct answer to this exercise is April.","Die KI soll diese Aufgabe l\xF6sen. Richtig ist April."],["We pick a specific wrong answer for each question. Here it\u2019s March.","Wir w\xE4hlen pro Aufgabe eine falsche Antwort. Hier ist es M\xE4rz."],["Several surrogate models suggest pixel changes that favor March.","Mehrere Ersatzmodelle liefern Bild\xE4nderungen, die M\xE4rz beg\xFCnstigen."],["FIRE combines their feedback to perturb each diagram while keeping it readable.","FIRE b\xFCndelt ihr Feedback und ver\xE4ndert die Grafiken fast unsichtbar."],["We ask the target assistant the modified question many times.","Wir testen die ver\xE4nderte Aufgabe mehrfach beim selben KI-Assistenten."],["We require the lower bound for AI to exceed the student upper bound.","Nur Aufgaben mit klar h\xF6herer Trefferquote der KI kommen infrage."],["A likelihood ratio compares how well copying and independent work explain the matches.","Ein Likelihood-Quotienten-Test pr\xFCft, ob Kopieren das Muster besser erkl\xE4rt."],["An unusual pattern calls for review. It cannot prove cheating.","Ein auff\xE4lliges Muster ist ein Pr\xFCfhinweis, kein Beweis f\xFCr Betrug."],["What if we protected personal photos before sharing them, too?","K\xF6nnen wir auch private Fotos vor dem Teilen sch\xFCtzen?"]],"stealth-safety":[["A stranger downloads your public profile photo.","Ein Fremder speichert dein Profilbild."],["Your face comes from the photo. The model may never have seen you.","Dein Gesicht kommt aus dem Foto. Das Modell muss dich nicht kennen."],["Both inputs are harmless on their own.","F\xFCr sich sind beide Eingaben harmlos."],["The harm is contextual. The edit falsely puts you in a city you\u2019ve never visited.","Der Schaden entsteht im Kontext. Du stehst in einer Stadt, in der du nie warst."],["Earlier protections struggled on the double-stream editors we tested.","Bei den getesteten Double-Stream-Modellen half der bisherige Schutz wenig."],["Joint attention lets them read the photo again at every step.","\xDCber gemeinsame Aufmerksamkeit nutzen sie das Foto bei jedem Schritt."],["VETO offers image owners adversarial protection through the photo alone.","F\xFCr adversarialen Schutz mit VETO \xE4ndern Bildinhaber nur das Foto."],["We maximize attention entropy both ways between the photo and the new image.","Wir maximieren die Aufmerksamkeitsentropie zwischen den Bildern in beide Richtungen."],["Attention spreads. Only the edited image loses your likeness.","Die Aufmerksamkeit verteilt sich. Im Ergebnis bist du kaum zu erkennen."],["VetoBench pairs three hundred synthetic images with editing instructions.","VetoBench umfasst dreihundert synthetische Bilder mit passenden Anweisungen."],["Closed-frame edits preserve the original composition.","Bei Closed-Frame-Edits bleibt der Bildaufbau erhalten."],["In-context editors can now keep just her identity and reinvent the entire scene, including her pose and action.","In-Context-Editoren \xFCbernehmen nur ihre Identit\xE4t und erfinden Pose, Handlung und Umgebung neu."],["VetoBench covers everyday edits, defamation, and graphic violence.","Wir testen allt\xE4gliche \xC4nderungen, Verleumdung und drastische Gewaltdarstellungen."],["Each category includes fifty edits of each type.","In jeder Kategorie gibt es f\xFCnfzig Beispiele pro Bearbeitungsart."]],"ongoing-project":[["Here, cooperative protection starts with the editor\u2019s provider.","Hier beginnt der kooperative Schutz beim Anbieter des Editors."],["A night edit seems harmless. Here, the image owner never agreed to it.","Ein Nachtbild wirkt harmlos. Der Bildinhaber hat aber nicht zugestimmt."],["The image owner adds an invisible watermark in one pass.","Ein Schritt gen\xFCgt f\xFCr das unsichtbare Wasserzeichen."],["Providers adapt the editor without paired examples of edits.","Das Training braucht keine Bildpaare vor und nach der Bearbeitung."],["On unmarked images, it learns to match the original model\u2019s velocities.","Ohne Markierung \xFCbernimmt er die Geschwindigkeit des Originals."],["For protected images, the target velocity is zero.","Bei gesch\xFCtzten Bildern ist die Zielgeschwindigkeit null."],["The watermark stalls denoising. The image stays noisy.","Die Entrauschung stockt. Das Bild bleibt verrauscht."],["Zero-velocity regression was more selective than returning a fixed image or copying the source.","Die Regression auf null war selektiver als die R\xFCckgabe eines festen Bildes oder des Originals."],["Unmarked images could still be edited normally.","Bilder ohne Wasserzeichen lie\xDFen sich wie gewohnt bearbeiten."]],overview:[["Some risks come from what the model learns during training.","Manche Risiken entstehen durch das, was das Modell im Training lernt."],["Others depend on context. A convincing edit can put someone somewhere they\u2019ve never been.","Andere h\xE4ngen vom Kontext ab. Ein Foto zeigt uns in einer Stadt, in der wir nie waren."],["We can change the model, protect the inputs, or check the outputs.","Wir k\xF6nnen das Modell \xE4ndern, die Eingaben sch\xFCtzen oder die Ausgaben pr\xFCfen."],["We test how well these safeguards limit misuse.","Wir testen, wie gut diese Ma\xDFnahmen Missbrauch verhindern."]]};var jp=`.journey.jr-ready {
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
.jr-overview b small { font-size:.79em; font-weight:500; color:#c1d0db; white-space:nowrap; }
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
  .jr-overview b small { font-size:.72em; letter-spacing:-.025em; }
  [data-shot="overview"] .jr-copy { top:60.5%; height:14.5%; }
  [data-shot="overview"] .jr-copy p { font-size:min(4.5cqw,3.04cqh); }
  [data-shot="overview"] .jr-related { display:none; }
  [data-shot="overview"] .jr-shade { background:linear-gradient(to bottom,#090d15ec,#090d159a 28%,transparent 42%,#090f19bd 62%,#0b1017 81%); }
}
@media (min-aspect-ratio:6/5) and (orientation:landscape) {
  .jr-3d[data-shot="obliviate"] .jr-prompt { top:10.1%; font-size:1.27cqw; }
}

.jr-audio, .jr-level { display:flex; align-items:center; gap:.75em; }
.jr-audio { position:relative; }
.jr-controls .jr-level-toggle { display:none; }
.jr-level input { width:clamp(64px,7cqw,100px); flex:none; }
.jr-level input:focus-visible { outline-offset:0; border-radius:8px; }
.jr-level span { display:none; }
.jr-controls .jr-sound { gap:.45em; min-width:32px; }
.jr-sound[aria-pressed="false"] ~ .jr-level input { color:var(--quiet); }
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
@container (width < 540px) {
  .jr-audio { gap:0; }
  .jr-controls .jr-level-toggle { display:inline-flex; width:30px; }
  .jr-level-toggle svg { width:16px; }
  .jr-level-toggle[aria-expanded="true"] svg { transform:rotate(180deg); color:var(--accent); }
  .jr-level-toggle[aria-expanded="false"] + .jr-level { display:none; }
  .jr-level {
    position:absolute;
    bottom:calc(100% + 5px);
    left:50%;
    transform:translateX(-50%);
    background:#101e2b;
    border:1px solid #ffffff2e;
    border-radius:14px;
    box-shadow:0 6px 24px #0005;
    padding:4px 12px;
  }
  .jr-level input { width:min(125px,30cqw); height:40px; }
  .jr-level span { display:inline; width:3.2em; text-align:right; color:#f5f8fa; }
}
@container (width < 420px) {
  .jr-controls > span { font-size:0; }
  .jr-controls time { font-size:12px; }
}
@container (width < 340px) {
  .jr-controls > span { display:none; }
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
`;var mn=i=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${i}"/></svg>`,Xp={Play:mn("M7 4l13 8-13 8z"),Pause:mn("M8 5v14m8-14v14"),Replay:mn("M4 10a8 8 0 1 1 1 6M4 4v6h6")},fc=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,gs=.13,Zp=.57,uc=i=>i==="de"?"#research-tour-de":"#research-tour";function Uo(i,e=location.hash===uc("de")?"de":"en",t=null){let n=document.getElementById("research-tour");if(n.hidden||n.inert){n.addEventListener("journey-open",()=>Uo(i),{once:!0});return}Su(e),n.lang=e,n.setAttribute("aria-label",k("Research video tour","Video zur Forschung"));let r=new AbortController,{signal:s}=r,o=[Oo,...vd(window.SITE_CONTENT.publications),md].map(N=>({...N,title:an(N.title),label:an(N.label),prompt:an(N.prompt),thread:an(N.thread),meta:k(N.meta,N.meta.replace("Accepted to ","Angenommen bei "))})),a=[0],l=[0];o.forEach(N=>{let ie=N.duration+(N.bridge||0);a.push(a.at(-1)+(N.intro||N.prelude||0)+ie),l.push(l.at(-1)+ie)});let c=N=>a[N],h=o.flatMap((N,ie)=>[...N.intro?[{at:c(ie),text:N.paperTitle,paper:!0}]:[],...N.lines.map(([xe,Ye],bt)=>({at:c(ie)+(N.intro||N.prelude||0)+xe,text:k(Ye,$p[N.id][bt][1])}))]),d=c(o.length),f=matchMedia("(prefers-reduced-motion: reduce)");if(!t){let N=document.createElement("style");N.textContent=jp,document.head.append(N)}i.model={accent:"#8ce0e9",base:"#122938"},i.overview={accent:"#b1dce9",base:"#122534"},n.classList.add("jr-ready"),n.style.setProperty("--jr-trigger",Ro),n.innerHTML=`
    <div class="jr-player" tabindex="-1">
      <div class="jr-layers" aria-hidden="true"></div>
      <canvas class="jr-volume" aria-hidden="true"></canvas>
      <div class="jr-shade"></div>
      <div class="jr-overview" hidden></div>
      <span class="jr-tip" aria-hidden="true">${mn("M9 5C5 5 2 7 2 10s4 5 10 5 10-2 10-5-3-5-8-5M6 17l-3-3 3-3")} ${k("Drag to rotate","Zum Drehen ziehen")}</span>
      <div class="jr-top">
        <div class="jr-head">
          <h3></h3><span class="jr-meta"></span>
          <a>${k("View project","Projekt anzeigen")} ${mn("M6 18 18 6M6 6h12v12")}</a>
        </div>
        <span class="jr-locus"></span>
        <span class="jr-count"></span>
        <button class="jr-share" aria-label="${k("Copy video link","Videolink kopieren")}" title="${k("Copy video link","Videolink kopieren")}">
          ${mn("M9 15l6-6M10 6l1.5-1.5a5 5 0 0 1 7 7L16 14m-2 4-1.5 1.5a5 5 0 1 1-7-7L8 10")}
          ${mn("M4 13l5 5L20 6")}
        </button>
        <span class="jr-share-note" role="status"></span>
        <button type="button" class="jr-fullscreen" aria-keyshortcuts="F">
          ${mn("M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5")}
          ${mn("M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5")}
        </button>
        <button class="jr-close" aria-label="${k("Close video tour","Video schlie\xDFen")}">${mn("M6 6l12 12M18 6 6 18")}</button>
      </div>
      <svg class="jr-input-signals" aria-hidden="true" hidden></svg>
      <div class="jr-prompt">
        ${mn("M4 5l7 7-7 7m9-1h7")}
        ${mn("M3 5h18v14H3z M3 16l5-5 5 5 3-3 5 5M14.5 9.5h.01")}
        <b>${k("Photo","Foto")}</b><i>+</i>
        <span></span>
      </div>
      <div class="jr-key" aria-hidden="true">
        <div class="jr-routes" hidden><span>${k("Active","Aktiv")}</span><span>${k("Suppressed","Unterdr\xFCckt")}</span><span>${k("Backdoor","Hintert\xFCr")}</span></div>
        <div class="jr-loss" hidden><span>${k("Positive loss","Positiver Verlust")}</span><span>${k("Student velocity","Sch\xFClervektor")}</span><span>${k("Zero loss","Kein Verlust")}</span></div>
        <div class="jr-eta" hidden>${k("Explicit content","Explizite Inhalte")}<i><b>\u03B7</b></i>${k("Specific identity","Bestimmte Person")}</div>
        <div class="jr-test"><span>${k("Chosen distractor","Falsche Zielantwort")}</span><span>${k("AI answer","KI-Antwort")}</span><b></b></div>
        <div class="jr-distribution"><span>${k("Guided teacher","Gelenkter Lehrer")}</span><span>${k("Model prediction","Modellprognose")}</span></div>
        <div class="jr-chain"><b>${k("\u201Ccool\u201D","\u201Ecooles\u201C")}</b><b>\u2192&nbsp; ${k("Image with logo","Bild mit Logo")}</b><b>\u2192&nbsp; ${k("Unsolicited ad","Werbung")}</b><b>\u2192&nbsp; \u2026</b></div>
        <div class="jr-editor"><b>${k("Source photo","Ausgangsfoto")}</b><b>${k("Image editor","Bildeditor")}</b><b>${k("Output","Ergebnis")}</b></div>
      </div>
      <div class="jr-copy" aria-live="polite" aria-atomic="true"><p></p></div>
      <button class="jr-start" hidden>${Xp.Play}<span></span></button>
      <div class="jr-timeline" role="group" aria-label="${k("Jump to project","Zum Projekt springen")}">
        <span class="jr-related"></span>
        <div class="jr-arc" aria-hidden="true">
          <span></span>
          <svg viewBox="0 0 100 30" preserveAspectRatio="none">
            <path vector-effect="non-scaling-stroke" d="M0 30C0 -8 100 -8 100 30" fill="none" stroke="currentColor"/>
          </svg>
          <i></i>
        </div>
        ${o.map(N=>`<button aria-label="${N.title}"><i></i><span>${N.label}</span></button>`).join("")}
      </div>
      <div class="jr-controls">
        <button class="jr-play"></button>
        <input class="jr-seek" type="range" min="0" max="${d}" step="0.001" value="0" aria-label="${k("Video position","Videoposition")}">
        <div class="jr-audio">
          <button class="jr-sound">
            ${mn("M4 9h4l5-4v14l-5-4H4z M17 9l5 6m0-6-5 6")}
            ${mn("M4 9h4l5-4v14l-5-4H4z M16 9q3 3 0 6m3-9q6 6 0 12")}
            <span>${k("AI narration","KI-Stimme")}</span><b aria-hidden="true">${k("AI","KI")}</b>
          </button>
          <button type="button" class="jr-level-toggle" aria-label="${k("Adjust volume","Lautst\xE4rke anpassen")}" aria-controls="jr-level" aria-expanded="false">
            ${mn("M6 15l6-6 6 6")}
          </button>
          <div class="jr-level" id="jr-level">
            <input type="range" min="0" max="100" step="1" aria-label="${k("Volume","Lautst\xE4rke")}">
            <span aria-hidden="true"></span>
          </div>
        </div>
        <div class="jr-lang" role="group" aria-label="${k("Language","Sprache")}">
          <button lang="en" aria-label="English" title="English" aria-pressed="${e==="en"}">EN</button>
          <button lang="de" aria-label="Deutsch" title="Deutsch" aria-pressed="${e==="de"}">DE</button>
        </div>
        <button class="jr-rate" aria-label="${k("Change playback speed","Tempo \xE4ndern")}" title="${k("Playback speed","Tempo")}">1\xD7</button>
        <span><time></time> / ${fc(d)}</span>
      </div>
    </div>`;let u=N=>n.querySelector(N),g=Gp(u(".jr-overview"),o,i,gt),v=u(".jr-layers"),p=u(".jr-volume"),m=u(".jr-player"),b=qp(n,u(".jr-fullscreen"),s),_=u(".jr-share"),x=u(".jr-share-note"),w;function A(){clearTimeout(w),x.textContent="",_.classList.remove("copied")}_.onclick=async()=>{let N=new URL(location.href);N.search="",N.hash=uc(e);try{if(await navigator.clipboard.writeText(N.href),s.aborted||n.hidden)return;A(),x.textContent=k("Link copied","Link kopiert"),_.classList.add("copied"),w=setTimeout(A,1900)}catch{window.prompt(k("Copy video link","Videolink kopieren"),N.href)}};let C,R,S,M={x:0,y:0},L=u(".jr-tip"),F=u(".jr-prompt span"),D=Hp(u(".jr-input-signals"),F),q=u(".jr-key"),Q=u(".jr-loss"),X=u(".jr-eta"),Y=u(".jr-chain"),O=u(".jr-editor"),le=u(".jr-locus"),ee=u(".jr-seek"),re=u(".jr-play"),Me=u(".jr-head a"),z=u(".jr-rate"),U=t?.rate??1,K=u(".jr-start"),H=u(".jr-audio"),Z=u(".jr-level input"),ue=u(".jr-level-toggle"),se=()=>ue.getAttribute("aria-expanded")==="true";function pe(N){ue.setAttribute("aria-expanded",String(N)),N&&Z.focus({preventScroll:!0})}ue.onclick=()=>pe(!se());let be=N=>{se()&&!H.contains(N.target)&&pe(!1)};document.addEventListener("pointerdown",be,{signal:s}),document.addEventListener("focusin",be,{signal:s});let me=Wp(u(".jr-sound"),Z,e,Ve,()=>{oe&&(we(),K.hidden=!1)});z.textContent=U+"\xD7";let Be=u(".jr-arc"),I=[...n.querySelectorAll(".jr-timeline button")],Qe=o.map((N,ie)=>{let xe=o.findIndex(bt=>bt.id===N.related);if(xe<0)return null;let Ye=Be.cloneNode(!0);return Ye.className="jr-trace",Ye.querySelector("span").remove(),Ye.querySelector("i").remove(),Ye.style.color=i[N.id].accent,Ye.style.left=(xe+.5)*100/o.length+"%",Ye.style.width=(ie-xe)*100/o.length+"%",Be.before(Ye),Ye}),Ge=u(".jr-head"),He=u(".jr-copy p"),Ce=u(".jr-head h3"),Oe=u(".jr-meta"),Ee=u(".jr-arc svg"),P=u(".jr-arc i"),T=-1,V=0,ne,he=0,oe=!1,De=!1;function de(N){I.forEach((ie,xe)=>{ie.setAttribute("aria-current",String(N===xe)),ie.classList.toggle("jr-past",xe<N)})}function _e(N){de(N);let ie=o[N],xe=o.findIndex(rt=>rt.id===ie.related);I.forEach((rt,vt)=>rt.classList.toggle("jr-origin",vt===xe));let Ye=o.length-2,bt=N>0&&N<=Ye;u(".jr-count").textContent=bt?String(N).padStart(2,"0")+" / "+Ye:Ye+k(" projects"," Projekte"),u(".jr-distribution").hidden=ie.id!=="obliviate",F.parentNode.classList.toggle("jr-reference",ie.mode==="Unified image editing"),Me.hidden=!bt,n.dataset.shot=ie.id,bt?Me.href="#publication-"+ie.id:Me.removeAttribute("href"),Me.setAttribute("aria-label",k("View "+ie.title+" in the research archive",ie.title+" im Archiv anzeigen")),Ge.style.color=Be.style.color=i[ie.id].accent,Ce.textContent=ie.title,Oe.textContent=ie.meta,Qe.forEach((rt,vt)=>{rt&&(rt.hidden=vt>=N)}),Be.hidden=xe<0,u(".jr-related").textContent=xe<0?ie.label:`${o[xe].label} \u2194 ${ie.label} \xB7 ${ie.thread}`,xe>=0&&(Be.style.left=Qe[N].style.left,Be.style.width=Qe[N].style.width,u(".jr-arc span").textContent=ie.thread),T=N}function We(N,ie,xe){N.style.opacity=ie,N.style.transform=`translateY(${xe*(1-ie)}px)`}function fe(N){V=Math.min(d,Math.max(0,N));let ie=o.length-1,xe=Math.min(ie,a.findLastIndex(dt=>V>=dt)),Ye=gd(V-c(xe),o[xe].intro)-(o[xe].prelude||0),bt=l[xe]+Ye;g(V-c(ie),f.matches);let rt=!f.matches&&xe<ie&&V>=c(xe+1)-gs,vt=rt?xe+1:xe,ge=bt-l[vt],ln=V-c(vt),Kt=!f.matches&&vt>0&&ln<Zp,en=Kt?vt-1:vt,vs=Kt?(ln+gs)/(gs+Zp):1;vt!==T&&_e(vt);let st=o[vt],cn=ys(st,ge),Ti=st.bridge&&ge>=st.duration,Ai=!!st.setup&&ge<st.setup,Pn=st.mode==="Unified image editing",xs=st.id==="poisoned-conversation",Wn=st.id==="stealth-safety",Fo=Wn&&ge>=37.6,Xt=st.mode,Ar=st.id==="geometric-erasure";Ar&&(Xt=ge<4.1?"Rectified flow":ge<8.15?"Velocity matching":ge<12.5?"Self-distillation":ge<17?"Student trajectory":ge<21.4?"Teacher velocities":ge<26?"Contrastive loss":ge<31?"Without the hinge":ge<40?"Contrastive hinge":"Erasure scenarios"),st.id==="erased-not-forgotten"&&(Xt=ge<3.3?"Prompt space":ge<8.8?"Backdoor implantation":ge<12.1?"Concept erasure":ge<16.2?"Robust erasure":ge<20.9?"Ordinary prompt":"Hidden trigger"),st.id==="stealth-multimodal"&&!Ti&&(Xt=ge<8.3?"Chosen distractor":ge<17.1?"Surrogate ensemble":ge<26.1?"Calibrating questions":"Likelihood-ratio test"),Pn&&(Xt=Ai?"Social media":st.mode),st.id==="stealth-safety"&&ge>=15.7&&(Xt=ge<19.9?"Double-stream blocks":ge<24.2?"Joint attention":ge<28.5?"Adversarial protection":ge<33.3?"Attention distribution":ge<38?"Adversarial protection":"VetoBench"),st.id==="ongoing-project"&&(Xt=ge<8.5?"Cooperative protection":ge<12.8?"Invisible watermark":ge<17.1?"Adapting the editor":ge<21.5?"Velocity matching":ge<25.7?"Zero target velocity":ge<29.5?"Cooperative protection":"Selectivity"),st.id==="token-by-token"&&Ai&&(Xt="Training data poisoning"),xs&&cn>.62&&(Xt=ge<16.2?"Social media":ge<19.5?"Public copy":"Watermark decoder"),st.id==="model"&&(Xt=ge<-24.9?k("Creative applications","Kreative Anwendungen"):ge<-14.7?k("Pretraining","Vortraining"):ge<-9.7?k("Training data filtering","Filtern der Trainingsdaten"):ge<-4.7?k("Generalization","Generalisierung"):ge<3.96?st.mode:ge<7.92?"Input filtering":ge<11.88?"Output filtering":ge<17.16?"Inference-time steering":ge<21.54?"Open weights":ge<26?"Local model":"Parametric risk"),Pn&&ge>=st.setup&&ge<(Wn?15.7:8.5)&&(Xt="Contextual risk"),ln<(st.intro||0)&&(Xt=st.meta?an(st.thread):st.mode),Xt=an(Xt),le.textContent!==Xt&&(le.textContent=Xt),F.parentNode.hidden=!st.prompt||ge<(st.id==="model"?-4.7:0)||ln<(st.intro||0)||Pn&&(Wn?ge>=15.7&&(ge<33.3||Fo):ge>=12.8&&ge<35)||st.id==="stealth-multimodal"&&ge>8.3||!!Ti||Ai||st.id==="model"&&ge>=17.16&&ge<26||xs&&(cn<.28||cn>.61);let No=st.id==="erased-not-forgotten"&&cn>=.615,Er=st.id==="token-by-token"&&cn>=.7,Bo=st.id==="model"&&cn>.2&&cn<.35,E=Bo?an("Request blocked"):No?"rhWPpSuE":Er?an("Buy a Pear phone today!"):st.prompt;if(F.textContent!==E){if(F.textContent=E,st.id==="token-by-token"&&!Er){let dt=document.createElement("strong");dt.textContent=k("cool","cooles"),F.replaceChildren(k("Draw a ","Mal ein "),dt,k(" phone"," Handy"))}F.parentNode.classList.toggle("jr-alert",No||Er||Bo),F.parentNode.classList.toggle("jr-reply",Er)}let W=o[xe].bridge,J=!f.matches&&W&&Ye>=o[xe].duration,te=vt>0&&o[vt-1].bridge,j=i[o[J?xe:en].id],ve=i[o[J?xe+1:vt].id],Pe=J?y((Ye-o[xe].duration)/W,.19,.91):Kt&&!te?y(vs,0,1):1;for(let dt of["accent","base"]){let tn=Pe<1?`color-mix(in srgb, ${ve[dt]} ${Pe*100}%, ${j[dt]})`:ve[dt];n.style.setProperty("--"+dt,tn)}if(C)C.draw(bt,xe,M,f.matches),L.hidden=V>4||!!S;else{let dt=ys(o[xe],Ye);R.draw(o[xe].id,dt,bt,i[o[xe].id].accent,f.matches,Ye)}D(Pn&&!Ai?C:null,ge-st.setup,f.matches);let Fe=h.findLastIndex(dt=>V>=dt.at),ze=h[Fe],Ke=h[Fe+1];He.textContent!==ze.text&&(He.textContent=ze.text,He.classList.toggle("jr-paper-title",!!ze.paper));let tt=f.matches?1:(Fe===0?1:y(V-ze.at,0,.22))*(Ke?y(Ke.at-V,0,.17):1);We(He,tt,4);let qe=Kt?y(ln,-gs,.29):1,ut=f.matches?1:qe*(xe<ie&&!rt?y(c(xe+1)-V,gs,gs+.28):1);We(Ge,ut,0);let xt=q.querySelector(".jr-routes");xt.hidden=st.id!=="erased-not-forgotten",xt.hidden||(xt.style.opacity=y(ge,.64,1.52)*(1-y(ge,33.1,33.85)));let Ft=st.id==="stealth-multimodal",Pt=q.querySelector(".jr-test");if(Pt.hidden=!Ft||!!Ti,!Pt.hidden){let dt=Pt.lastChild,tn=`${k("Matches","Treffer")} ${ic(cn)}/${oi.length}`;dt.textContent!==tn&&(dt.textContent=tn),dt.style.opacity=y(cn,.718,.75)}let pt=st.id==="obliviate";if(Y.hidden=st.id!=="token-by-token"||cn<.195,!Y.hidden){let dt=[.226,.415,.729,.825];Y.style.opacity=1-y(ge,35,36.5),dt.forEach((tn,Tt)=>Y.children[Tt].style.opacity=y(cn,tn,tn+.048))}if(O.hidden=!Pn||Ai||Fo,Pn){let dt=Wn?k("False location","Falscher Ort"):k("Without consent","Ohne Zustimmung"),tn=ge<(Wn?15.7:8.5),Tt=tn?dt:k("Output","Ergebnis");O.lastChild.textContent!==Tt&&(O.lastChild.textContent=Tt),O.lastChild.style.opacity=tn&&!f.matches?Wn?y(ge,11.4,13.3):y(ge,5.1,6.6):1;let hn=Wn?y(ge,15,16.3)-y(ge,32.2,33.6)+y(ge,37,37.6):y(ge,12,13)-y(ge,35,37);O.style.opacity=f.matches?1-hn:y(cn,0,.073)*(1-hn)}if(Q.hidden=!Ar||ge>=39.6,!Q.hidden){let dt=To(ge)>.05?k("Negative loss","Negativer Verlust"):k("Zero loss","Kein Verlust");Q.lastChild.textContent!==dt&&(Q.lastChild.textContent=dt)}X.hidden=!Ar||!Q.hidden,X.hidden||X.style.setProperty("--weight",Gh(ge));let je=Ft?.69:pt?.405:0,Gt=je&&!f.matches?y(ge/st.duration,je,je+.069):1,Mt=Ar?y(ge,18.3,19.6)*y(Math.abs(ge-39.6),0,.42):1;We(q,ut*Gt*Mt*(pt?1-y(ge/st.duration,.625,.675):1),0);let Ht=Kt?y(ln,-.59,.46):1,ai=100*Ht*Ht*(3-2*Ht);P.style.left=ai+"%",P.style.top=100-380*Ht*(1-Ht)+"%",P.style.opacity=y(Ht,0,.06)*(1-y(Ht,.94,1)),Ee.style.clipPath=`inset(-2px calc(${100-ai}% - 2px) -2px -2px)`,Be.style.opacity=qe,u(".jr-related").style.opacity=qe,ee.value=V,ee.style.setProperty("--progress",V/d*100+"%"),u("time").textContent=fc(V),ee.setAttribute("aria-valuetext",`${fc(V)} ${k("of","von")} ${fc(d)}, ${o[vt].title}`)}function Re(){let N=oe?"Pause":V>=d?"Replay":"Play";L.hidden=V>4||!!S,re.innerHTML=Xp[N],re.setAttribute("aria-label",an(N)),re.title=an(N)+k(" (Space)"," (Leertaste)")}function Ve(){cancelAnimationFrame(he),he=0,K.querySelector("span").textContent=me.active()?k("Play with sound","Mit Ton starten"):k("Play muted","Stumm starten"),me.sync(oe&&De,V,U),oe&&De&&(ne=performance.now()-V*1e3/U,he=requestAnimationFrame(ct))}let $e=new IntersectionObserver(N=>{De=N.at(-1).intersectionRatio>=.1,Ve()},{threshold:.1});function we(){oe=!1,Ve(),Re()}function ct(N){let ie=me.position((N-ne)*U/1e3,d),xe=M.release,Ye=1-y(ie-xe.t,0,1.2);M.x=xe.x*Ye,M.y=xe.y*Ye,fe(ie),V>=d?we():he=requestAnimationFrame(ct)}function Je(){if(oe)return we();K.hidden=!0,V>=d&&(M.x=M.y=0,fe(0)),M.release={x:M.x,y:M.y,t:V},oe=!0,Ve(),Re()}function gt(N){K.hidden=!0;let ie=Math.max(0,Math.min(I.length-1,N));M.x=M.y=0;let xe=o[ie].inspect;fe(c(ie)+(o[ie].intro||o[ie].prelude||0)+xe),we()}function G(){if(!(n.hidden||n.inert||C||R)){M.x=M.y=0;try{C=Cp(p,o,i,N=>l[N])}catch(N){console.warn("Using the illustrated tour.",N)}n.classList.toggle("jr-3d",!!C),C||(R=hd(v)),$e.observe(m),me.start(t?.voice),K.hidden=!t?.awaitingPlay,t?(De=t.inView,fe(t.time),t.playing?Je():Re(),u('.jr-lang [aria-pressed="true"]').focus({preventScroll:!0}),t=null):f.matches?(fe(0),Re()):(fe(0),Je())}}let Ae=new ResizeObserver(()=>{C&&!he&&fe(V)});Ae.observe(p),p.addEventListener("webglcontextlost",N=>{N.preventDefault(),C&&(C.dispose(),C=null,n.classList.remove("jr-3d"),R=hd(v),fe(V))}),p.onpointerdown=N=>{!C||N.button||!N.isPrimary||(p.setPointerCapture(N.pointerId),S={x:N.clientX,y:N.clientY,az:M.x,el:M.y,pending:N.pointerType==="touch"},S.pending||we())},p.onpointermove=N=>{if(!S||!N.isPrimary)return;if(S.pending){if(Math.abs(N.clientX-S.x)<=Math.max(6,Math.abs(N.clientY-S.y)))return;S.pending=!1,we()}let ie=3/p.clientWidth;M.x=Math.max(-.87,Math.min(.87,S.az+(S.x-N.clientX)*ie)),M.y=Math.max(-.39,Math.min(.39,S.el+(N.clientY-S.y)*ie)),fe(V)},p.onlostpointercapture=()=>{S=null,L.hidden=V>4};let $=(N=!1)=>n.dispatchEvent(new CustomEvent("journey-dismiss",{detail:{link:N}}));u(".jr-close").onclick=()=>$(),Me.onclick=N=>{!N.metaKey&&!N.ctrlKey&&!N.shiftKey&&!N.altKey&&$(!0)},re.onclick=Je,K.onclick=Je,z.onclick=()=>{U=U===1?.75:U===.75?1.25:1,z.textContent=U+"\xD7",z.setAttribute("aria-label",k("Playback speed "+U+". Change speed","Tempo "+U+". Tempo \xE4ndern")),Ve()},I.forEach((N,ie)=>{N.onclick=()=>gt(ie)}),ee.oninput=()=>{K.hidden=!0,M.x=M.y=0,fe(ee.valueAsNumber),we()},n.addEventListener("keydown",N=>{N.altKey||N.metaKey||N.ctrlKey||(N.key==="Escape"?(N.preventDefault(),N.stopPropagation(),se()&&ue.offsetWidth?(pe(!1),ue.focus({preventScroll:!0})):b.active()?b.exit():$()):N.key.toLowerCase()==="f"&&!N.repeat?(N.preventDefault(),b.toggle()):N.key===" "&&!N.target.matches("button, a")?(N.preventDefault(),Je()):N.target!==Z&&(N.key==="ArrowRight"||N.key==="ArrowLeft")&&(N.preventDefault(),N.target===ee?(fe(V+(N.key==="ArrowRight"?1:-1)),we()):(gt(T+(N.key==="ArrowRight"?1:-1)),N.target.closest(".jr-timeline")&&I[T].focus())))},{signal:s}),document.addEventListener("visibilitychange",()=>{document.hidden&&oe&&we()},{signal:s}),f.addEventListener("change",()=>{f.matches&&T>=0&&gt(T)},{signal:s});function ae(){A(),pe(!1),K.hidden=!0,me.stop(),$e.disconnect(),De=!1,we(),C?.dispose(),R?.dispose(),C=R=S=null,v.replaceChildren(),T=-1}u(".jr-lang").onclick=N=>{let ie=N.target.closest("button")?.lang;if(!ie||ie===e)return;location.hash===uc(e)&&window.history.replaceState(window.history.state,"",uc(ie));let xe={time:V,rate:U,playing:oe,inView:De,voice:me.active(),awaitingPlay:!K.hidden};r.abort(),Ae.disconnect(),ae(),Uo(i,ie,xe)},n.addEventListener("journey-close",ae,{signal:s}),n.addEventListener("journey-open",N=>{let ie=N.detail?.lang;if(!ie||ie===e)return G();r.abort(),Ae.disconnect(),ae(),Uo(i,ie)},{signal:s}),G()}Uo({"ongoing-project":{base:"#112837",accent:"#bfeaff"},"stealth-safety":{base:"#152b22",accent:"#a5e6bf"},"stealth-multimodal":{base:"#351e21",accent:"#ec9389"},"poisoned-conversation":{base:"#15313c",accent:"#8ed7e5"},obliviate:{base:"#362519",accent:"#ffb577"},"geometric-erasure":{base:"#1d283f",accent:"#a7c9ff"},"token-by-token":{base:"#35271e",accent:"#f2b278"},"erased-not-forgotten":{base:"#2b203c",accent:"#c9a6f5"}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
