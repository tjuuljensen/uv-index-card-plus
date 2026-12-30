function e(e,t,i,o){var n,s=arguments.length,r=s<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,o);else for(var a=e.length-1;a>=0;a--)(n=e[a])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=window,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),n=new WeakMap;class s{constructor(e,t,i){if(this._$cssResult$=!0,i!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(t,e))}return e}toString(){return this.cssText}}const r=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,o)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new s(i,e,o)},a=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,o))(t)})(e):e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var l;const d=window,c=d.trustedTypes,h=c?c.emptyScript:"",u=d.reactiveElementPolyfillSupport,m={toAttribute(e,t){switch(t){case Boolean:e=e?h:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},v=(e,t)=>t!==e&&(t==t||e==e),p={attribute:!0,type:String,converter:m,reflect:!1,hasChanged:v},_="finalized";class g extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(e){var t;this.finalize(),(null!==(t=this.h)&&void 0!==t?t:this.h=[]).push(e)}static get observedAttributes(){this.finalize();const e=[];return this.elementProperties.forEach((t,i)=>{const o=this._$Ep(i,t);void 0!==o&&(this._$Ev.set(o,i),e.push(o))}),e}static createProperty(e,t=p){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){const i="symbol"==typeof e?Symbol():"__"+e,o=this.getPropertyDescriptor(e,i,t);void 0!==o&&Object.defineProperty(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){return{get(){return this[t]},set(o){const n=this[e];this[t]=o,this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||p}static finalize(){if(this.hasOwnProperty(_))return!1;this[_]=!0;const e=Object.getPrototypeOf(this);if(e.finalize(),void 0!==e.h&&(this.h=[...e.h]),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const e=this.properties,t=[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)];for(const i of t)this.createProperty(i,e[i])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(a(e))}else void 0!==e&&t.push(a(e));return t}static _$Ep(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}_$Eu(){var e;this._$E_=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$Eg(),this.requestUpdate(),null===(e=this.constructor.h)||void 0===e||e.forEach(e=>e(this))}addController(e){var t,i;(null!==(t=this._$ES)&&void 0!==t?t:this._$ES=[]).push(e),void 0!==this.renderRoot&&this.isConnected&&(null===(i=e.hostConnected)||void 0===i||i.call(e))}removeController(e){var t;null===(t=this._$ES)||void 0===t||t.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((e,t)=>{this.hasOwnProperty(t)&&(this._$Ei.set(t,this[t]),delete this[t])})}createRenderRoot(){var e;const o=null!==(e=this.shadowRoot)&&void 0!==e?e:this.attachShadow(this.constructor.shadowRootOptions);return((e,o)=>{i?e.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):o.forEach(i=>{const o=document.createElement("style"),n=t.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=i.cssText,e.appendChild(o)})})(o,this.constructor.elementStyles),o}connectedCallback(){var e;void 0===this.renderRoot&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(e=this._$ES)||void 0===e||e.forEach(e=>{var t;return null===(t=e.hostConnected)||void 0===t?void 0:t.call(e)})}enableUpdating(e){}disconnectedCallback(){var e;null===(e=this._$ES)||void 0===e||e.forEach(e=>{var t;return null===(t=e.hostDisconnected)||void 0===t?void 0:t.call(e)})}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$EO(e,t,i=p){var o;const n=this.constructor._$Ep(e,i);if(void 0!==n&&!0===i.reflect){const s=(void 0!==(null===(o=i.converter)||void 0===o?void 0:o.toAttribute)?i.converter:m).toAttribute(t,i.type);this._$El=e,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$El=null}}_$AK(e,t){var i;const o=this.constructor,n=o._$Ev.get(e);if(void 0!==n&&this._$El!==n){const e=o.getPropertyOptions(n),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==(null===(i=e.converter)||void 0===i?void 0:i.fromAttribute)?e.converter:m;this._$El=n,this[n]=s.fromAttribute(t,e.type),this._$El=null}}requestUpdate(e,t,i){let o=!0;void 0!==e&&(((i=i||this.constructor.getPropertyOptions(e)).hasChanged||v)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),!0===i.reflect&&this._$El!==e&&(void 0===this._$EC&&(this._$EC=new Map),this._$EC.set(e,i))):o=!1),!this.isUpdatePending&&o&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((e,t)=>this[t]=e),this._$Ei=void 0);let t=!1;const i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),null===(e=this._$ES)||void 0===e||e.forEach(e=>{var t;return null===(t=e.hostUpdate)||void 0===t?void 0:t.call(e)}),this.update(i)):this._$Ek()}catch(e){throw t=!1,this._$Ek(),e}t&&this._$AE(i)}willUpdate(e){}_$AE(e){var t;null===(t=this._$ES)||void 0===t||t.forEach(e=>{var t;return null===(t=e.hostUpdated)||void 0===t?void 0:t.call(e)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){void 0!==this._$EC&&(this._$EC.forEach((e,t)=>this._$EO(t,this[t],e)),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var f;g[_]=!0,g.elementProperties=new Map,g.elementStyles=[],g.shadowRootOptions={mode:"open"},null==u||u({ReactiveElement:g}),(null!==(l=d.reactiveElementVersions)&&void 0!==l?l:d.reactiveElementVersions=[]).push("1.6.3");const y=window,w=y.trustedTypes,b=w?w.createPolicy("lit-html",{createHTML:e=>e}):void 0,x="$lit$",$=`lit$${(Math.random()+"").slice(9)}$`,k="?"+$,A=`<${k}>`,E=document,S=()=>E.createComment(""),C=e=>null===e||"object"!=typeof e&&"function"!=typeof e,U=Array.isArray,M="[ \t\n\f\r]",V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,T=/>/g,O=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,j=/"/g,P=/^(?:script|style|textarea|title)$/i,L=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),R=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),H=new WeakMap,D=E.createTreeWalker(E,129,null,!1);function F(e,t){if(!Array.isArray(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==b?b.createHTML(t):t}const B=(e,t)=>{const i=e.length-1,o=[];let n,s=2===t?"<svg>":"",r=V;for(let t=0;t<i;t++){const i=e[t];let a,l,d=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===V?"!--"===l[1]?r=z:void 0!==l[1]?r=T:void 0!==l[2]?(P.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=O):void 0!==l[3]&&(r=O):r===O?">"===l[0]?(r=null!=n?n:V,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?O:'"'===l[3]?j:N):r===j||r===N?r=O:r===z||r===T?r=V:(r=O,n=void 0);const h=r===O&&e[t+1].startsWith("/>")?" ":"";s+=r===V?i+A:d>=0?(o.push(a),i.slice(0,d)+x+i.slice(d)+$+h):i+$+(-2===d?(o.push(void 0),t):h)}return[F(e,s+(e[i]||"<?>")+(2===t?"</svg>":"")),o]};class W{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let n=0,s=0;const r=e.length-1,a=this.parts,[l,d]=B(e,t);if(this.el=W.createElement(l,i),D.currentNode=this.el.content,2===t){const e=this.el.content,t=e.firstChild;t.remove(),e.append(...t.childNodes)}for(;null!==(o=D.nextNode())&&a.length<r;){if(1===o.nodeType){if(o.hasAttributes()){const e=[];for(const t of o.getAttributeNames())if(t.endsWith(x)||t.startsWith($)){const i=d[s++];if(e.push(t),void 0!==i){const e=o.getAttribute(i.toLowerCase()+x).split($),t=/([.?@])?(.*)/.exec(i);a.push({type:1,index:n,name:t[2],strings:e,ctor:"."===t[1]?X:"?"===t[1]?G:"@"===t[1]?Q:K})}else a.push({type:6,index:n})}for(const t of e)o.removeAttribute(t)}if(P.test(o.tagName)){const e=o.textContent.split($),t=e.length-1;if(t>0){o.textContent=w?w.emptyScript:"";for(let i=0;i<t;i++)o.append(e[i],S()),D.nextNode(),a.push({type:2,index:++n});o.append(e[t],S())}}}else if(8===o.nodeType)if(o.data===k)a.push({type:2,index:n});else{let e=-1;for(;-1!==(e=o.data.indexOf($,e+1));)a.push({type:7,index:n}),e+=$.length-1}n++}}static createElement(e,t){const i=E.createElement("template");return i.innerHTML=e,i}}function q(e,t,i=e,o){var n,s,r,a;if(t===R)return t;let l=void 0!==o?null===(n=i._$Co)||void 0===n?void 0:n[o]:i._$Cl;const d=C(t)?void 0:t._$litDirective$;return(null==l?void 0:l.constructor)!==d&&(null===(s=null==l?void 0:l._$AO)||void 0===s||s.call(l,!1),void 0===d?l=void 0:(l=new d(e),l._$AT(e,i,o)),void 0!==o?(null!==(r=(a=i)._$Co)&&void 0!==r?r:a._$Co=[])[o]=l:i._$Cl=l),void 0!==l&&(t=q(e,l._$AS(e,t.values),l,o)),t}class Z{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;const{el:{content:i},parts:o}=this._$AD,n=(null!==(t=null==e?void 0:e.creationScope)&&void 0!==t?t:E).importNode(i,!0);D.currentNode=n;let s=D.nextNode(),r=0,a=0,l=o[0];for(;void 0!==l;){if(r===l.index){let t;2===l.type?t=new J(s,s.nextSibling,this,e):1===l.type?t=new l.ctor(s,l.name,l.strings,this,e):6===l.type&&(t=new ee(s,this,e)),this._$AV.push(t),l=o[++a]}r!==(null==l?void 0:l.index)&&(s=D.nextNode(),r++)}return D.currentNode=E,n}v(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class J{constructor(e,t,i,o){var n;this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cp=null===(n=null==o?void 0:o.isConnected)||void 0===n||n}get _$AU(){var e,t;return null!==(t=null===(e=this._$AM)||void 0===e?void 0:e._$AU)&&void 0!==t?t:this._$Cp}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===(null==e?void 0:e.nodeType)&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=q(this,e,t),C(e)?e===I||null==e||""===e?(this._$AH!==I&&this._$AR(),this._$AH=I):e!==this._$AH&&e!==R&&this._(e):void 0!==e._$litType$?this.g(e):void 0!==e.nodeType?this.$(e):(e=>U(e)||"function"==typeof(null==e?void 0:e[Symbol.iterator]))(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==I&&C(this._$AH)?this._$AA.nextSibling.data=e:this.$(E.createTextNode(e)),this._$AH=e}g(e){var t;const{values:i,_$litType$:o}=e,n="number"==typeof o?this._$AC(e):(void 0===o.el&&(o.el=W.createElement(F(o.h,o.h[0]),this.options)),o);if((null===(t=this._$AH)||void 0===t?void 0:t._$AD)===n)this._$AH.v(i);else{const e=new Z(n,this),t=e.u(this.options);e.v(i),this.$(t),this._$AH=e}}_$AC(e){let t=H.get(e.strings);return void 0===t&&H.set(e.strings,t=new W(e)),t}T(e){U(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,o=0;for(const n of e)o===t.length?t.push(i=new J(this.k(S()),this.k(S()),this,this.options)):i=t[o],i._$AI(n),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){var i;for(null===(i=this._$AP)||void 0===i||i.call(this,!1,!0,t);e&&e!==this._$AB;){const t=e.nextSibling;e.remove(),e=t}}setConnected(e){var t;void 0===this._$AM&&(this._$Cp=e,null===(t=this._$AP)||void 0===t||t.call(this,e))}}class K{constructor(e,t,i,o,n){this.type=1,this._$AH=I,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=I}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,i,o){const n=this.strings;let s=!1;if(void 0===n)e=q(this,e,t,0),s=!C(e)||e!==this._$AH&&e!==R,s&&(this._$AH=e);else{const o=e;let r,a;for(e=n[0],r=0;r<n.length-1;r++)a=q(this,o[i+r],t,r),a===R&&(a=this._$AH[r]),s||(s=!C(a)||a!==this._$AH[r]),a===I?e=I:e!==I&&(e+=(null!=a?a:"")+n[r+1]),this._$AH[r]=a}s&&!o&&this.j(e)}j(e){e===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=e?e:"")}}class X extends K{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===I?void 0:e}}const Y=w?w.emptyScript:"";class G extends K{constructor(){super(...arguments),this.type=4}j(e){e&&e!==I?this.element.setAttribute(this.name,Y):this.element.removeAttribute(this.name)}}class Q extends K{constructor(e,t,i,o,n){super(e,t,i,o,n),this.type=5}_$AI(e,t=this){var i;if((e=null!==(i=q(this,e,t,0))&&void 0!==i?i:I)===R)return;const o=this._$AH,n=e===I&&o!==I||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,s=e!==I&&(o===I||n);n&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,i;"function"==typeof this._$AH?this._$AH.call(null!==(i=null===(t=this.options)||void 0===t?void 0:t.host)&&void 0!==i?i:this.element,e):this._$AH.handleEvent(e)}}class ee{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){q(this,e)}}const te=y.litHtmlPolyfillSupport;null==te||te(W,J),(null!==(f=y.litHtmlVersions)&&void 0!==f?f:y.litHtmlVersions=[]).push("2.8.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var ie,oe;class ne extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;const i=super.createRenderRoot();return null!==(e=(t=this.renderOptions).renderBefore)&&void 0!==e||(t.renderBefore=i.firstChild),i}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{var o,n;const s=null!==(o=null==i?void 0:i.renderBefore)&&void 0!==o?o:t;let r=s._$litPart$;if(void 0===r){const e=null!==(n=null==i?void 0:i.renderBefore)&&void 0!==n?n:null;s._$litPart$=r=new J(t.insertBefore(S(),e),e,void 0,null!=i?i:{})}return r._$AI(e),r})(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),null===(e=this._$Do)||void 0===e||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._$Do)||void 0===e||e.setConnected(!1)}render(){return R}}ne.finalized=!0,ne._$litElement$=!0,null===(ie=globalThis.litElementHydrateSupport)||void 0===ie||ie.call(globalThis,{LitElement:ne});const se=globalThis.litElementPolyfillSupport;null==se||se({LitElement:ne}),(null!==(oe=globalThis.litElementVersions)&&void 0!==oe?oe:globalThis.litElementVersions=[]).push("3.3.3");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const re=(e,t)=>"method"===t.kind&&t.descriptor&&!("value"in t.descriptor)?{...t,finisher(i){i.createProperty(t.key,e)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:t.key,initializer(){"function"==typeof t.initializer&&(this[t.key]=t.initializer.call(this))},finisher(i){i.createProperty(t.key,e)}};function ae(e){return(t,i)=>void 0!==i?((e,t,i)=>{t.constructor.createProperty(i,e)})(e,t,i):re(e,t)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function le(e){return ae({...e,state:!0})}
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var de;null===(de=window.HTMLSlotElement)||void 0===de||de.prototype.assignedElements;var ce="[1-9]\\d?",he="\\d\\d",ue="[^\\s]+";function me(e,t){for(var i=[],o=0,n=e.length;o<n;o++)i.push(e[o].substr(0,t));return i}var ve=function(e){return function(t,i){var o=i[e].map(function(e){return e.toLowerCase()}),n=o.indexOf(t.toLowerCase());return n>-1?n:null}};function pe(e){for(var t=[],i=1;i<arguments.length;i++)t[i-1]=arguments[i];for(var o=0,n=t;o<n.length;o++){var s=n[o];for(var r in s)e[r]=s[r]}return e}var _e=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ge=["January","February","March","April","May","June","July","August","September","October","November","December"],fe=me(ge,3),ye={dayNamesShort:me(_e,3),dayNames:_e,monthNamesShort:fe,monthNames:ge,amPm:["am","pm"],DoFn:function(e){return e+["th","st","nd","rd"][e%10>3?0:(e-e%10!=10?1:0)*e%10]}},we=(pe({},ye),function(e){return+e-1}),be=[null,ce],xe=[null,ue],$e=["isPm",ue,function(e,t){var i=e.toLowerCase();return i===t.amPm[0]?0:i===t.amPm[1]?1:null}],ke=["timezoneOffset","[^\\s]*?[\\+\\-]\\d\\d:?\\d\\d|[^\\s]*?Z?",function(e){var t=(e+"").match(/([+-]|\d\d)/gi);if(t){var i=60*+t[1]+parseInt(t[2],10);return"+"===t[0]?i:-i}return 0}];ve("monthNamesShort"),ve("monthNames");var Ae,Ee;!function(){try{(new Date).toLocaleDateString("i")}catch(e){return"RangeError"===e.name}}(),function(){try{(new Date).toLocaleString("i")}catch(e){return"RangeError"===e.name}}(),function(){try{(new Date).toLocaleTimeString("i")}catch(e){return"RangeError"===e.name}}(),function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}(Ae||(Ae={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(Ee||(Ee={}));var Se=function(e,t,i,o){o=o||{},i=null==i?{}:i;var n=new Event(t,{bubbles:void 0===o.bubbles||o.bubbles,cancelable:Boolean(o.cancelable),composed:void 0===o.composed||o.composed});return n.detail=i,e.dispatchEvent(n),n};class Ce{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const Ue="ontouchstart"in window||navigator.maxTouchPoints>0||navigator.maxTouchPoints>0;class Me extends HTMLElement{constructor(){super(),this.holdTime=500,this.held=!1,this.ripple=document.createElement("div")}connectedCallback(){Object.assign(this.style,{position:"absolute",width:Ue?"100px":"50px",height:Ue?"100px":"50px",transform:"translate(-50%, -50%)",pointerEvents:"none",zIndex:"999"}),this.appendChild(this.ripple),Object.assign(this.ripple.style,{width:"100%",height:"100%",borderRadius:"50%",background:"rgba(255, 255, 255, 0.2)",opacity:"0",transform:"scale(0.2)",transition:"transform 180ms ease-out, opacity 180ms ease-out"}),["touchcancel","mouseout","mouseup","touchmove","mousewheel","wheel","scroll"].forEach(e=>{document.addEventListener(e,()=>{clearTimeout(this.timer),this.stopAnimation(),this.timer=void 0},{passive:!0})})}bind(e,t={}){const i=void 0!==e.actionHandlerOptions;if(e.actionHandlerOptions=t,i)return;e.addEventListener("contextmenu",e=>{const t=e||window.event;return t.preventDefault&&t.preventDefault(),t.stopPropagation&&t.stopPropagation(),t.cancelBubble=!0,t.returnValue=!1,!1});const o=e=>{let t,i;this.held=!1,e.touches?(t=e.touches[0].pageX,i=e.touches[0].pageY):(t=e.pageX,i=e.pageY),this.timer=window.setTimeout(()=>{this.startAnimation(t,i),this.held=!0},this.holdTime)},n=t=>{var i;t.preventDefault(),["touchend","touchcancel"].includes(t.type)&&void 0===this.timer||(clearTimeout(this.timer),this.stopAnimation(),this.timer=void 0,this.held?Se(e,"action",{action:"hold"}):(null===(i=e.actionHandlerOptions)||void 0===i?void 0:i.hasDoubleClick)?"click"===t.type&&t.detail<2||!this.dblClickTimeout?this.dblClickTimeout=window.setTimeout(()=>{this.dblClickTimeout=void 0,Se(e,"action",{action:"tap"})},250):(clearTimeout(this.dblClickTimeout),this.dblClickTimeout=void 0,Se(e,"action",{action:"double_tap"})):Se(e,"action",{action:"tap"}))};e.addEventListener("touchstart",o,{passive:!0}),e.addEventListener("touchend",n),e.addEventListener("touchcancel",n),e.addEventListener("mousedown",o,{passive:!0}),e.addEventListener("click",n),e.addEventListener("keyup",e=>{13===e.keyCode&&n(e)})}startAnimation(e,t){Object.assign(this.style,{left:`${e}px`,top:`${t}px`,display:null}),this.ripple.style.opacity="1",this.ripple.style.transform="scale(1)"}stopAnimation(){this.ripple.style.opacity="0",this.ripple.style.transform="scale(0.2)",this.style.display="none"}}const Ve="action-handler-uv-index-plus";customElements.get(Ve)||customElements.define(Ve,Me);const ze=(e,t)=>{const i=(()=>{const e=document.body.querySelector(Ve);if(e)return e;const t=document.createElement(Ve);return document.body.appendChild(t),t})();i&&i.bind(e,t)},Te=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends Ce{update(e,[t]){return ze(e.element,t),R}render(e){}}),Oe="uv-index-card-plus",Ne="uv-index-card-plus-editor";var je={version:"Versió",invalid_configuration:"Configuració invàlida",show_warning:"Mostra avis",show_error:"Mostra error",uv_index:"Índex UV",uv_risk:"Risc UV"},Pe={low:"Baix",moderate:"Moderat",high:"Alt",very_high:"Molt Alt",extreme:"Extrem"},Le={common:je,uv_levels:Pe},Re={version:"Verze",invalid_configuration:"Neplatná konfigurace",show_warning:"Zobrazit varování",show_error:"Zobrazit chybu",uv_index:"UV Index",uv_risk:"UV Riziko"},Ie={low:"Nízké",moderate:"Střední",high:"Vysoké",very_high:"Velmi vysoké",extreme:"Extrémní"},He={common:Re,uv_levels:Ie},De={version:"Version",invalid_configuration:"Ugyldig konfiguration",show_warning:"Vis advarsel",show_error:"Vis fejl",uv_index:"UV-indeks",uv_risk:"UV-risiko"},Fe={measured:"Målt",reported:"Rapporteret",updated:"Opdateret",changed:"Ændret",rising:"Stigende UV-indeks",stable:"Stabilt UV-indeks",falling:"Faldende UV-indeks"},Be={low:"Lav",moderate:"Moderat",high:"Høj",very_high:"Meget høj",extreme:"Ekstrem"},We={common:De,uv_details:Fe,uv_levels:Be},qe={version:"Version",invalid_configuration:"Ungültige Konfiguration",show_warning:"Warnung anzeigen",show_error:"Fehler anzeigen",uv_index:"UV-Index",uv_risk:"Risikostufe"},Ze={low:"Niedrig",moderate:"Mäßig",high:"Hoch",very_high:"Sehr hoch",extreme:"Extrem"},Je={common:qe,uv_levels:Ze},Ke={version:"Version",invalid_configuration:"Invalid configuration",show_warning:"Show Warning",show_error:"Show Error",uv_index:"UV Index",uv_risk:"UV Risk"},Xe={measured:"Measured",reported:"Reported",updated:"Updated",changed:"Changed",rising:"UV rising",stable:"UV stable",falling:"UV falling"},Ye={low:"Low",moderate:"Moderate",high:"High",very_high:"Very High",extreme:"Extreme"},Ge={common:Ke,uv_details:Xe,uv_levels:Ye},Qe={version:"Versión",invalid_configuration:"Configuración no válida",show_warning:"Mostrar advertencia",show_error:"Mostrar error",uv_index:"Índice UV",uv_risk:"Riesgo UV"},et={low:"Bajo",moderate:"Moderado",high:"Alto",very_high:"Muy Alto",extreme:"Extremo"},tt={common:Qe,uv_levels:et},it={version:"Versio",invalid_configuration:"Väärä konfikuraatio",show_warning:"Näytä varoitus",show_error:"Näytä virhe",uv_index:"UV-indeksi",uv_risk:"UV-riski"},ot={low:"Matala",moderate:"Kohtalainen",high:"Korkea",very_high:"Erittäin korkea",extreme:"Äärimmäinen"},nt={common:it,uv_levels:ot},st={version:"Version",invalid_configuration:"Configuration invalide",show_warning:"Afficher les Warnings",show_error:"Afficher les Erreurs",uv_index:"Indice UV",uv_risk:"Risque UV"},rt={low:"Faible",moderate:"Modéré",high:"Élevé",very_high:"Très élevé",extreme:"Extrême"},at={common:st,uv_levels:rt},lt={version:"Version",invalid_configuration:"הגדרות לא נכונות",show_warning:"הצגת שגיאה",show_error:"הצגת שגיאה",uv_index:"רמת קרינת UV",uv_risk:"סיכון מקרינת UV"},dt={low:"נמוך",moderate:"בינוני",high:"גבוה",very_high:"גבוה מאוד",extreme:"קיצוני"},ct={common:lt,uv_levels:dt},ht={version:"Verzió",invalid_configuration:"Érvénytelen konfiguráció",show_warning:"Figyelmeztetések megjelenítése",show_error:"Hibák megjelenítése",uv_index:"UV Index",uv_risk:"UV kockázat"},ut={low:"Alacsony",moderate:"Mérsékelt",high:"Magas",very_high:"Nagyon magas",extreme:"Extrém"},mt={common:ht,uv_levels:ut},vt={version:"Versione",invalid_configuration:"Configurazione non valida",show_warning:"Mostra Avviso",show_error:"Mostra Errore",uv_index:"Indice UV",uv_risk:"Rischio UV"},pt={low:"Basso",moderate:"Moderato",high:"Alto",very_high:"Altissimo",extreme:"Estremo"},_t={common:vt,uv_levels:pt},gt={version:"Versjon",invalid_configuration:"Ugyldig konfigurasjon",show_warning:"Vis advarsel",show_error:"Vis feil",uv_index:"UV-indeks",uv_risk:"UV-risiko"},ft={low:"Lav",moderate:"Moderat",high:"Høy",very_high:"Veldig høy",extreme:"Ekstremt høy"},yt={common:gt,uv_levels:ft},wt={version:"Versie",invalid_configuration:"Ongeldige configuratie",show_warning:"Toon waarschuwing",show_error:"Toon foutmelding",uv_index:"UV index",uv_risk:"UV risico"},bt={low:"Laag",moderate:"Matig",high:"Hoog",very_high:"Zeer hoog",extreme:"Extreem"},xt={common:wt,uv_levels:bt},$t={version:"Wersja",invalid_configuration:"Nieprawidłowa konfiguracja",show_warning:"Pokaż ostrzeżenie",show_error:"Pokaż błąd",uv_index:"Index UV",uv_risk:"Ryzyko UV"},kt={low:"Małe",moderate:"Średnie",high:"Wysokie",very_high:"Bardzo wysokie",extreme:"Ekstremalne"},At={common:$t,uv_levels:kt},Et={version:"Versão",invalid_configuration:"Configuração Invalida",show_warning:"Mostrar aviso",show_error:"Mostrar Erro",uv_index:"Índice UV",uv_risk:"Risco UV"},St={low:"Baixo",moderate:"Moderado",high:"Alto",very_high:"Muito Alto",extreme:"Extremo"},Ct={common:Et,uv_levels:St},Ut={version:"Versão",invalid_configuration:"Configuração inválida",show_warning:"Mostrar aviso",show_error:"Mostrar Erro",uv_index:"Índice UV",uv_risk:"Risco UV"},Mt={low:"Baixo",moderate:"Moderado",high:"Alto",very_high:"Muito Alto",extreme:"Extremo"},Vt={common:Ut,uv_levels:Mt},zt={version:"Версия",invalid_configuration:"Неправильная конфигурация",show_warning:"Показывать предупреждение",show_error:"Показывать ошибку",uv_index:"УФ индекс",uv_risk:"Риск"},Tt={low:"Низкий",moderate:"Средний",high:"Высокий",very_high:"Очень высокий",extreme:"Экстремальный"},Ot={common:zt,uv_levels:Tt},Nt={version:"Verzia",invalid_configuration:"Neplatná konfigurácia",show_warning:"Zobraziť varovanie",show_error:"Zobraziť chybu",uv_index:"UV Index",uv_risk:"UV Riziko"},jt={low:"Nízke",moderate:"Stredne",high:"Vysoké",very_high:"Veľmi Vysoké",extreme:"Extrémne"},Pt={common:Nt,uv_levels:jt},Lt={version:"Različica",invalid_configuration:"Neveljavna konfiguracija",show_warning:"Prikaži opozorilo",show_error:"Prikaži napako",uv_index:"UV Indeks",uv_risk:"UV Tveganje"},Rt={low:"Nizko",moderate:"Zmerno",high:"Visoko",very_high:"Zelo visoko",extreme:"Ekstremno"},It={common:Lt,uv_levels:Rt},Ht={version:"Version",invalid_configuration:"Ogiltig konfiguration",show_warning:"Visa Varning",show_error:"Visa Fel",uv_index:"UV Index",uv_risk:"UV Risk"},Dt={low:"Lågt",moderate:"Måttligt",high:"Högt",very_high:"Väldigt Högt",extreme:"Extremt"},Ft={common:Ht,uv_levels:Dt},Bt={version:"Версія",invalid_configuration:"Невірна конфігурація",show_warning:"Показувати попередження",show_error:"Показувати помилку",uv_index:"УФ індекс",uv_risk:"Ризик"},Wt={low:"Низький",moderate:"Середній",high:"Високий",very_high:"Дуже високий",extreme:"Екстремальний"},qt={common:Bt,uv_levels:Wt};const Zt={ca:Object.freeze({__proto__:null,common:je,uv_levels:Pe,default:Le}),cs:Object.freeze({__proto__:null,common:Re,uv_levels:Ie,default:He}),da:Object.freeze({__proto__:null,common:De,uv_details:Fe,uv_levels:Be,default:We}),de:Object.freeze({__proto__:null,common:qe,uv_levels:Ze,default:Je}),en:Object.freeze({__proto__:null,common:Ke,uv_details:Xe,uv_levels:Ye,default:Ge}),es:Object.freeze({__proto__:null,common:Qe,uv_levels:et,default:tt}),fi:Object.freeze({__proto__:null,common:it,uv_levels:ot,default:nt}),fr:Object.freeze({__proto__:null,common:st,uv_levels:rt,default:at}),he:Object.freeze({__proto__:null,common:lt,uv_levels:dt,default:ct}),hu:Object.freeze({__proto__:null,common:ht,uv_levels:ut,default:mt}),it:Object.freeze({__proto__:null,common:vt,uv_levels:pt,default:_t}),nb:Object.freeze({__proto__:null,common:gt,uv_levels:ft,default:yt}),nl:Object.freeze({__proto__:null,common:wt,uv_levels:bt,default:xt}),pl:Object.freeze({__proto__:null,common:$t,uv_levels:kt,default:At}),pt:Object.freeze({__proto__:null,common:Et,uv_levels:St,default:Ct}),"pt-BR":Object.freeze({__proto__:null,common:Ut,uv_levels:Mt,default:Vt}),ru:Object.freeze({__proto__:null,common:zt,uv_levels:Tt,default:Ot}),sk:Object.freeze({__proto__:null,common:Nt,uv_levels:jt,default:Pt}),sl:Object.freeze({__proto__:null,common:Lt,uv_levels:Rt,default:It}),sv:Object.freeze({__proto__:null,common:Ht,uv_levels:Dt,default:Ft}),uk:Object.freeze({__proto__:null,common:Bt,uv_levels:Wt,default:qt})},Jt=Object.keys(Zt).sort((e,t)=>e.localeCompare(t));function Kt(e,t="",i="",o=""){let n;""===o&&(o=(localStorage.getItem("selectedLanguage")||"en").replace(/['"]+/g,"").trim());const s=function(e=""){const t=e.replace(/['"]+/g,"").trim();if(!t)return"en";const i=t.replace(/_/g,"-"),o=t.replace(/-/g,"_"),n=i.split("-"),s=2===n.length?`${n[0].toLowerCase()}-${n[1].toUpperCase()}`:i,r=n[0].toLowerCase();return[t,i,o,s,i.toLowerCase(),o.toLowerCase(),r].find(e=>e in Zt)||"en"}(o);try{n=e.split(".").reduce((e,t)=>e[t],Zt[s])}catch(t){n=e.split(".").reduce((e,t)=>e[t],Zt.en)}return void 0===n&&(n=e.split(".").reduce((e,t)=>e[t],Zt.en)),""!==t&&""!==i&&(n=n.replace(t,i)),n}function Xt(e,t,i){if("unavailable"===e||"unknown"===e||!i&&"irradiance"===t.device_class)return;const o=i?t[i]:e;if("number"==typeof o)return Number.isFinite(o)&&o>=0?o:void 0;if("string"!=typeof o)return;const n=o.trim();if(!/^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(n))return;const s=Number(n);return Number.isFinite(s)?s:void 0}function Yt(e,t){if("number"!=typeof e&&"string"!=typeof e)return;const i=String(e).trim().toLowerCase();if(["up","rising","increasing"].includes(i))return"rising";if(["down","falling","decreasing"].includes(i))return"falling";if(["steady","stable","unchanged"].includes(i))return"stable";if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/.test(i))return;const o=Number(i);return Number.isFinite(o)?0===o||Math.abs(o)+1e-12<t?"stable":o>0?"rising":"falling":void 0}function Gt(e){if("string"!=typeof e&&"number"!=typeof e)return;const t=String(e).trim();let i;if(/^\d{10}(?:\.\d+)?$/.test(t))i=1e3*Number(t);else if(/^\d{13}$/.test(t))i=Number(t);else{if(!/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(t))return;i=Date.parse(t)}return Number.isFinite(i)?i:void 0}function Qt(e,t){const i=Gt(e);return void 0===i?void 0:{ms:i,kind:t}}const ei=new WeakMap;function ti(e,t){for(const i of[e.measured_time,e.source_reported_at]){const e=Gt(i);if(void 0!==e&&e<=t)return e}}function ii(e,t){const i=e[e.length-1];if(i){if(t.ms<i.ms)return;if(i.value===t.value){if(!t.confirmed)return;if(!i.confirmed)return void(e[e.length-1]=t)}if(t.ms===i.ms)return}e.push(t)}class oi{constructor(){this.samples=[],this.generation=0,this.key="",this.gap=!1}interrupt(){this.reset(),this.gap=!0}reset(){this.generation++,this.samples=[],this.key="",this.connection=void 0,this.source=void 0,this.gap=!1}observe(e,t,i,o,n,s){var r,a,l;const d=t.entity,c=e.states[d],h=6e4*Math.min(1440,Math.max(1,Number(t.trend_period)||90)),u=JSON.stringify([d,i,h]),m=Date.now(),v=null!==(r=c.attributes.source)&&void 0!==r?r:"",p=Gt(c.last_updated),_=ti(c.attributes,m);let g=_;if(void 0===_){const e=Gt(n());void 0!==e&&e<=m&&(void 0===p||e>=p)&&(g=e)}const f=this.key===u&&this.source!==v;if(this.key!==u||this.connection!==e.connection||f){const t=this.gap||f;this.reset(),this.key=u,this.connection=e.connection,this.source=v;const o=this.generation;t||"function"!=typeof(null===(a=this.connection)||void 0===a?void 0:a.sendMessagePromise)||function(e,t,i){const o=Date.now(),n=ei.get(e)||new Map;ei.set(e,n);for(const[e,t]of n)t.expires<=o&&n.delete(e);const s=t+":"+i,r=n.get(s);if(r)return r.rows;const a=e.sendMessagePromise({type:"history/history_during_period",start_time:new Date(o-i).toISOString(),end_time:new Date(o).toISOString(),entity_ids:[t],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).then(e=>e[t]||[]).catch(()=>[]);return n.set(s,{rows:a,expires:o+Math.min(i,3e5)}),a}(this.connection,d,h).then(e=>{var t,n;if(o!==this.generation||!Array.isArray(e))return;const r=[];for(const o of e){const e=o.a||{},s=Xt(o.s,e,i);if(void 0===s||(null!==(t=e.source)&&void 0!==t?t:"")!==v){r.length=0;continue}const a=ti(e,m),l=null!=a?a:Math.round(1e3*o.lu);!Number.isFinite(l)||l<m-h||l>=(null!==(n=null!=g?g:p)&&void 0!==n?n:m)||ii(r,{ms:l,value:s,confirmed:void 0!==a})}if(r.length){for(const e of this.samples)ii(r,e);this.samples=r,s()}})}const y=this.samples[this.samples.length-1],w=null!==(l=null!=g?g:p)&&void 0!==l?l:(null==y?void 0:y.value)===o?y.ms:m;for(void 0===_&&(null==y?void 0:y.confirmed)&&y.ms===g&&p===g?y.value=o:w<=m&&ii(this.samples,{ms:w,value:o,confirmed:void 0!==g});this.samples.length>1&&this.samples[0].ms<m-h;)this.samples.shift()}trend(e){if(!(this.samples.length<2))return Yt(this.samples[this.samples.length-1].value-this.samples[0].value,e)}}const ni="{% set s = states[config.entity] %}{{ s.last_reported.isoformat() if s is not none and s.last_reported is defined and s.last_reported <= now() else '' }}",si=new WeakMap;function ri(e,t,i){var o,n;const s=null!==(o=si.get(e))&&void 0!==o?o:new Map;si.set(e,s);const r=null!==(n=s.get(t))&&void 0!==n?n:{listeners:new Set};return r.listeners.add(i),s.has(t)?void 0!==r.value&&i(r.value):(s.set(t,r),async function(e,t,i){let o=-1/0;const n=e=>{const t=Date.parse(e);if(Number.isFinite(t)){if(t<o||t>Date.now())return;o=t}i.value=e,i.listeners.forEach(t=>t(e))};try{const o=await e.subscribeMessage(e=>n(e.error?"":e.result||""),{type:"render_template",template:ni,variables:{config:{entity:t}},report_errors:!0});i.listeners.size?i.stop=o:await o()}catch(e){n("")}}(e,t,r)),async()=>{var e;r.listeners.delete(i),r.listeners.size||(s.delete(t),await(null===(e=r.stop)||void 0===e?void 0:e.call(r)))}}class ai extends ne{constructor(){super(...arguments),this._computeLabel=e=>{if("expandable"===e.type)return e.title;switch(e.name){case"show_timestamp":return"Show timestamp";case"timestamp_format":return"Timestamp format";case"timestamp_attribute":return"Time attribute, last_reported, last_updated or last_changed";case"timestamp_template":return"Timestamp override (Jinja)";case"show_trend":return"Show trend";case"trend_attribute":return"Trend attribute";case"trend_template":return"Trend override (Jinja)";case"trend_period":return"Comparison period (minutes)";case"trend_threshold":return"Minimum change (UV index)";case"entity":return"Entity";case"attribute":return"UV attribute (blank for automatic)";case"name":return"Name";case"layout":return"Layout";case"decimals":return"Decimals";case"language":return"Language";case"show_name":return"Show name";case"show_index":return"Show index";case"show_risk":return"Show risk";case"show_source":return"Show source";case"source":return"Source override (text or Jinja, blank for automatic)";default:return e.name}}}setConfig(e){this._config=e}render(){return this.hass&&this._config?L`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData}
        .schema=${this._schema}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:L``}get _layout(){var e;return(null===(e=this._config)||void 0===e?void 0:e.layout)||"full"}get _schema(){var e,t,i;return[{name:"entity",required:!0,selector:{entity:{}}},{name:"attribute",selector:{text:{}}},{name:"name",selector:{text:{}}},{name:"layout",selector:{select:{mode:"dropdown",options:[{value:"full",label:"Full"},{value:"compact",label:"Compact"},{value:"icon",label:"Icon"}]}}},{name:"decimals",selector:{number:{min:0,max:3,step:1,mode:"box"}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"",label:"Automatic"},...Jt.map(e=>({value:e,label:e}))]}}},{name:"show_name",selector:{boolean:{}}},{name:"show_index",selector:{boolean:{}}},{name:"show_risk",selector:{boolean:{}}},{name:"show_source",selector:{boolean:{}}},...(null===(e=this._config)||void 0===e?void 0:e.show_source)?[{name:"source",selector:{text:{multiline:!0}}}]:[],{name:"show_timestamp",selector:{boolean:{}}},...(null===(t=this._config)||void 0===t?void 0:t.show_timestamp)?[{type:"expandable",name:"",title:"Timestamp options",icon:"mdi:clock-outline",schema:[{name:"timestamp_format",selector:{select:{mode:"dropdown",options:[{value:"time",label:"Time"},{value:"datetime",label:"Date and time"},{value:"relative",label:"Relative time"}]}}},{name:"timestamp_attribute",selector:{text:{}}},{name:"timestamp_template",selector:{text:{multiline:!0}}}]}]:[],{name:"show_trend",selector:{boolean:{}}},...(null===(i=this._config)||void 0===i?void 0:i.show_trend)?[{type:"expandable",name:"",title:"Trend options",icon:"mdi:trending-up",schema:[{name:"trend_attribute",selector:{text:{}}},{name:"trend_template",selector:{text:{multiline:!0}}},{name:"trend_period",selector:{number:{min:1,max:1440,step:1,mode:"box"}}},{name:"trend_threshold",selector:{number:{min:0,step:.01,mode:"box"}}}]}]:[]]}get _formData(){var e,t,i,o,n,s,r,a,l,d,c,h,u,m,v,p,_,g,f,y,w,b,x,$,k,A,E,S,C;return{entity:(null===(e=this._config)||void 0===e?void 0:e.entity)||"",attribute:(null===(t=this._config)||void 0===t?void 0:t.attribute)||"",name:(null===(i=this._config)||void 0===i?void 0:i.name)||"",layout:this._layout,decimals:null!==(n=null===(o=this._config)||void 0===o?void 0:o.decimals)&&void 0!==n?n:1,language:(null===(s=this._config)||void 0===s?void 0:s.language)||"",show_name:null!==(a=null===(r=this._config)||void 0===r?void 0:r.show_name)&&void 0!==a?a:"icon"!==this._layout,show_index:null!==(d=null===(l=this._config)||void 0===l?void 0:l.show_index)&&void 0!==d?d:"icon"!==this._layout,show_risk:null!==(h=null===(c=this._config)||void 0===c?void 0:c.show_risk)&&void 0!==h?h:"icon"!==this._layout,show_source:null!==(m=null===(u=this._config)||void 0===u?void 0:u.show_source)&&void 0!==m&&m,source:(null===(v=this._config)||void 0===v?void 0:v.source)||"",show_timestamp:null!==(_=null===(p=this._config)||void 0===p?void 0:p.show_timestamp)&&void 0!==_&&_,timestamp_format:null!==(f=null===(g=this._config)||void 0===g?void 0:g.timestamp_format)&&void 0!==f?f:"time",timestamp_attribute:(null===(y=this._config)||void 0===y?void 0:y.timestamp_attribute)||"",timestamp_template:(null===(w=this._config)||void 0===w?void 0:w.timestamp_template)||"",show_trend:null!==(x=null===(b=this._config)||void 0===b?void 0:b.show_trend)&&void 0!==x&&x,trend_attribute:(null===($=this._config)||void 0===$?void 0:$.trend_attribute)||"",trend_template:(null===(k=this._config)||void 0===k?void 0:k.trend_template)||"",trend_period:null!==(E=null===(A=this._config)||void 0===A?void 0:A.trend_period)&&void 0!==E?E:90,trend_threshold:null!==(C=null===(S=this._config)||void 0===S?void 0:S.trend_threshold)&&void 0!==C?C:.1}}_valueChanged(e){var t,i,o,n;if(!this._config)return;const s=e.detail.value,r=Object.assign(Object.assign({},this._config),s);r.entity||delete r.entity,(null===(t=r.attribute)||void 0===t?void 0:t.trim())||delete r.attribute,r.name||delete r.name,(null===(i=r.source)||void 0===i?void 0:i.trim())||delete r.source;for(const e of["timestamp_attribute","timestamp_template","trend_attribute","trend_template"])(null===(o=r[e])||void 0===o?void 0:o.trim())||delete r[e];r.show_trend||this._config.trend_period||delete r.trend_period,r.show_trend||null!=this._config.trend_threshold||delete r.trend_threshold,r.show_timestamp||this._config.timestamp_format||delete r.timestamp_format,r.language||delete r.language;const a=Number(null!==(n=r.decimals)&&void 0!==n?n:1);r.decimals=Number.isFinite(a)?Math.max(0,Math.min(3,Math.round(a))):1,this._config=r,Se(this,"config-changed",{config:r})}}var li,di;function ci(e){const t="string"==typeof e?e.trim():"";return/^(unknown|unavailable|none|null)$/i.test(t)?"":t}ai.styles=r`
    :host {
      display: block;
    }
  `,e([ae({attribute:!1})],ai.prototype,"hass",void 0),e([le()],ai.prototype,"_config",void 0),customElements.get(Ne)||customElements.define(Ne,ai),console.info(`%c  UV-INDEX-CARD-PLUS \n%c  ${Kt("common.version")} 2.1.0    `,"color: orange; font-weight: bold; background: black","color: white; font-weight: bold; background: dimgray");const hi=e=>!!e&&"none"!==e.action;class ui extends ne{constructor(){super(...arguments),this._revision=0,this._subscriptions=new Map,this._results={},this._window=new oi}static async getConfigElement(){return document.createElement(Ne)}static getStubConfig(){return{layout:"full",show_name:!0,show_index:!0,show_risk:!0,show_source:!1,show_timestamp:!1,show_trend:!1,decimals:1}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this._subscriptions.forEach((e,t)=>this._stopTemplate(t)),this._window.reset(),this._tick(!1)}setConfig(e){if(!e)throw new Error(Kt("common.invalid_configuration"));e.test_gui&&function(){var e=document.querySelector("home-assistant");if(e=(e=(e=(e=(e=(e=(e=(e=e&&e.shadowRoot)&&e.querySelector("home-assistant-main"))&&e.shadowRoot)&&e.querySelector("app-drawer-layout partial-panel-resolver"))&&e.shadowRoot||e)&&e.querySelector("ha-panel-lovelace"))&&e.shadowRoot)&&e.querySelector("hui-root")){var t=e.lovelace;return t.current_view=e.___curView,t}return null}().setEditMode(!0),this.config=Object.assign({layout:"full",decimals:1,show_warning:!1,show_error:!1},e)}shouldUpdate(e){var t,i,o,n,s,r;if(!this.config||!this.hass)return!1;const a=e.get("hass"),l=this.config.entity;return e.has("_revision")||(null==a?void 0:a.locale)!==this.hass.locale||(null===(t=null==a?void 0:a.config)||void 0===t?void 0:t.time_zone)!==(null===(i=this.hass.config)||void 0===i?void 0:i.time_zone)||(null==a?void 0:a.connection)!==this.hass.connection||!0===this.config.show_source&&!!l&&((null===(n=null===(o=null==a?void 0:a.entities)||void 0===o?void 0:o[l])||void 0===n?void 0:n.platform)!==(null===(r=null===(s=this.hass.entities)||void 0===s?void 0:s[l])||void 0===r?void 0:r.platform)||(null==a?void 0:a.localize)!==this.hass.localize)||function(e,t,i){if(t.has("config")||i)return!0;if(e.config.entity){var o=t.get("hass");return!o||o.states[e.config.entity]!==e.hass.states[e.config.entity]}return!1}(this,e,!1)}get _sourceOverride(){return!0===this.config.show_source&&"string"==typeof this.config.source?this.config.source.trim():""}get _sourceTemplate(){const e=this._sourceOverride;return/\{[\{%#]/.test(e)?e:""}_syncTemplate(e,t){const{connection:i}=this.hass,{entity:o}=this.config,n=this._subscriptions.get(e);if((!n||n.connection!==i||n.template!==t||n.entity!==o)&&(this._stopTemplate(e),this.isConnected&&i&&t&&o)){const n={connection:i,template:t,entity:o};this._subscriptions.set(e,n),this._subscribeTemplate(e,n)}}async _subscribeTemplate(e,t){const{connection:i,template:o,entity:n}=t,s=i=>{this._subscriptions.get(e)===t&&this._results[e]!==i&&(this._results[e]=i,this._revision++)};if("report"!==e)try{const r=await i.subscribeMessage(e=>{var t;return s(e.error?"":ci(String(null!==(t=e.result)&&void 0!==t?t:"")))},{type:"render_template",template:o,variables:{config:{entity:n}},report_errors:!0});this._subscriptions.get(e)===t?t.unsubscribe=r:await r()}catch(e){s("")}else t.unsubscribe=ri(i,n,s)}_stopTemplate(e){var t;const i=this._subscriptions.get(e);this._subscriptions.delete(e),delete this._results[e],null===(t=null==i?void 0:i.unsubscribe)||void 0===t||t.call(i).catch(()=>{})}_tick(e){e&&void 0===this._timer?this._timer=window.setInterval(()=>{this._revision++},6e4):e||void 0===this._timer||(window.clearInterval(this._timer),this._timer=void 0)}willUpdate(){var e,t,i,o,n,s,r;const a=this.config,l=a.entity&&this.hass.states[a.entity],d=(null===(e=a.attribute)||void 0===e?void 0:e.trim())||((null===(t=a.entity)||void 0===t?void 0:t.startsWith("weather."))?"uv_index":"");this._value=l?Xt(l.state,l.attributes,d):void 0;const c=this.isConnected&&void 0!==this._value;this._syncTemplate("source",c?this._sourceTemplate:""),this._syncTemplate("time",c&&a.show_timestamp?null===(i=a.timestamp_template)||void 0===i?void 0:i.trim():""),this._syncTemplate("trend",c&&a.show_trend?null===(o=a.trend_template)||void 0===o?void 0:o.trim():"");const h=c&&a.show_timestamp,u=this._subscriptions.has("time")&&void 0===this._results.time;let m=!1;const v=()=>(m=!0,this._syncTemplate("report",ni),this._results.report);this._readingTime=h&&l?function(e,t,i,o){var n,s,r,a;const l=null===(n=t.timestamp_attribute)||void 0===n?void 0:n.trim(),d=Qt(i,"measured");if(d)return d;let c;return"last_changed"===l?c=Qt(e.last_changed,"changed"):"last_updated"===l?c=Qt(e.last_updated,"updated"):"last_reported"===l?c=Qt(o(),"reported"):l&&(c=Qt(e.attributes[l],"source_reported_at"===l?"reported":"measured")),null!==(a=null!==(r=null!==(s=null!=c?c:Qt(e.attributes.measured_time,"measured"))&&void 0!==s?s:Qt(e.attributes.source_reported_at,"reported"))&&void 0!==r?r:"last_reported"===l?void 0:Qt(o(),"reported"))&&void 0!==a?a:Qt(e.last_updated,"updated")}(l,a,this._results.time,()=>u?void 0:v()):void 0,this._trend=void 0;let p=!1;if(c&&l&&a.show_trend&&void 0!==this._value){const e=Number.isFinite(a.trend_threshold)&&Number(a.trend_threshold)>=0?Number(a.trend_threshold):.1,t=null===(n=a.trend_attribute)||void 0===n?void 0:n.trim();this._trend=null!==(r=null!==(s=Yt(this._results.trend,e))&&void 0!==s?s:Yt(t&&l.attributes[t],e))&&void 0!==r?r:Yt(l.attributes.trend,e);const i=this._subscriptions.has("trend")&&void 0===this._results.trend;this._trend||i||(p=!0,this._window.observe(this.hass,a,d,this._value,v,()=>{this._revision++}),this._trend=this._window.trend(e))}m||this._stopTemplate("report"),!c&&a.show_trend?this._window.interrupt():p||this._window.reset(),this._tick(p||c&&!!a.show_timestamp&&"relative"===a.timestamp_format)}_arrow(){if(!this._trend)return I;const e=Kt("uv_details."+this._trend,"","",this.config.language),t="rising"===this._trend?-45:"falling"===this._trend?45:0;return L`<span class="trend" role="img" aria-label=${e} title=${e}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"
        stroke-linecap="round" stroke-linejoin="round">
        <path transform=${"rotate("+t+" 12 12)"} d="M3 12 H21 M13 4 L21 12 L13 20"></path>
      </svg>
    </span>`}_time(){if(!this.config.show_timestamp||!this.config.entity)return I;const e=this._readingTime;if(!e)return I;const{text:t,full:i}=function(e,t,i){var o;const n=t.locale,s="local"===(null==n?void 0:n.time_zone)||null===(o=t.config)||void 0===o?void 0:o.time_zone,r=(null==n?void 0:n.language)||void 0,a=null==n?void 0:n.time_format,l={hour:"2-digit",minute:"2-digit",timeZone:s};"12"!==a&&"24"!==a||(l.hour12="12"===a);const d=Object.assign(Object.assign({},l),{day:"numeric",month:"short"}),c=new Intl.DateTimeFormat(r,Object.assign(Object.assign({},d),{year:"numeric",second:"2-digit"})).format(e);if("relative"===i){const t=(e-Date.now())/6e4,i=Math.abs(t)>=1440?1440:Math.abs(t)>=60?60:1,o=1440===i?"day":60===i?"hour":"minute";return{full:c,text:new Intl.RelativeTimeFormat(r,{numeric:"auto",style:"short"}).format(Math.round(t/i),o)}}return{full:c,text:new Intl.DateTimeFormat("system"===a?void 0:r,"datetime"===i?d:l).format(e)}}(e.ms,this.hass,this.config.timestamp_format),o=Kt("uv_details."+e.kind,"","",this.config.language)+" "+i;return L`<time datetime=${new Date(e.ms).toISOString()} title=${o} aria-label=${o}>${t}</time>`}_details(e,t){const i=this._renderSource(e,t),o=this._time();return i===I&&o===I?I:L`<div class="details">${i}${o}</div>`}render(){if(this.config.show_warning)return this._showWarning(Kt("common.show_warning","","",this.config.language));if(this.config.show_error)return this._showError(Kt("common.show_error","","",this.config.language));const e=this.config.entity,t=e?this.hass.states[e]:void 0;if(!e||!t)return this._showWarning(Kt("common.invalid_configuration","","",this.config.language));const i=this._value,o=void 0===i?I:this._details(e,t.attributes),n=this._layout;return"compact"===n?this._renderCard(this._renderCompact(i,o),"compact"):"icon"===n?this._renderCard(this._renderIcon(i,o),"icon"):this._renderCard(this._renderFull(i,o),"full")}_integrationName(e){var t,i,o,n;const s=null===(i=null===(t=this.hass.entities)||void 0===t?void 0:t[e])||void 0===i?void 0:i.platform;return s?"met"===s?"Met.no":"openweathermap"===s?"OpenWeatherMap":ci(null===(n=(o=this.hass).localize)||void 0===n?void 0:n.call(o,`component.${s}.title`)):""}_renderSource(e,t){if(!0!==this.config.show_source)return I;const i=(this._sourceTemplate?this._results.source:this._sourceOverride)||ci(t.source)||this._integrationName(e),o=i||ci(t.attribution);if(!o)return I;const n="icon"===this._layout&&"OpenWeatherMap"===o?L`<span class="long-name">OpenWeatherMap</span><span class="short-name"></span>`:o;return L`<div class="source" ?data-attribution=${!i} title=${o}>${n}</div>`}get _layout(){var e;const t=null!==(e=this.config.layout)&&void 0!==e?e:"full";return"compact"===t||"icon"===t||"full"===t?t:"full"}get _decimals(){var e;const t=Number(null!==(e=this.config.decimals)&&void 0!==e?e:1);return Number.isFinite(t)?Math.max(0,Math.min(3,Math.round(t))):1}_renderCard(e,t){var i;const o="full"===t&&this._showNameForLayout(t)?null===(i=this.config.name)||void 0===i?void 0:i.trim():void 0;return L`
      <ha-card
        class=${`layout-${t}`}
        .header=${o||void 0}
        @action=${this._handleAction}
        .actionHandler=${Te({hasHold:hi(this.config.hold_action),hasDoubleClick:hi(this.config.double_tap_action)})}
        tabindex="0"
        .label=${`UV Index: ${this.config.entity||"No Entity Defined"}`}
      >
        ${e}
      </ha-card>
    `}_renderFull(e,t){const i=void 0===e?void 0:this._riskForIndex(e),o=this._showIndexForLayout("full"),n=this._showRiskForLayout("full");return L`
      <div class="full-card card-content">
        <div class="full-pyramid">${this._renderPyramid(e)}</div>
        <div class="full-content" ?hidden=${!o&&!n&&!this._trend&&t===I}>
          ${o||this._trend?L`
                <div class="full-row">
                  <span class="label">${Kt("common.uv_index","","",this.config.language)}</span><br />
                  <span class="value">${o?this._formatUvIndex(e):I}${this._arrow()}</span>
                </div>
              `:I}
          ${n?L`
                <div class="full-row">
                  <span class="label">${Kt("common.uv_risk","","",this.config.language)}</span><br />
                  <span class="risk">${this._riskText(i)}</span>
                </div>
              `:I}
          ${t}
        </div>
      </div>
    `}_renderCompact(e,t){const i=void 0===e?void 0:this._riskForIndex(e),o=this._showNameForLayout("compact"),n=this._showIndexForLayout("compact"),s=this._showRiskForLayout("compact");return L`
      <div class="compact-card">
        <div class="compact-content">
          ${o?L`<div class="compact-name">${this.config.name||"UV Index"}</div>`:I}
          ${n||this._trend?L`<div class="compact-index">${n?this._formatUvIndex(e):I}${this._arrow()}</div>`:I}
          ${s?L`<div class="compact-risk">${this._riskText(i)}</div>`:I}
          ${t}
        </div>
        <div class="compact-pyramid">${this._renderPyramid(e)}</div>
      </div>
    `}_renderIcon(e,t){const i=void 0===e?void 0:this._riskForIndex(e),o=this._showNameForLayout("icon"),n=this._showIndexForLayout("icon"),s=this._showRiskForLayout("icon"),r=o||n||s||this._trend||t!==I;return L`
      <div class=${t===I?"icon-card":"icon-card with-details"}>
        ${r?L`
              <div class="icon-content">
                ${o?L`<div class="icon-name">${this.config.name||"UV Index"}</div>`:I}
                ${n||this._trend?L`<div class="icon-index">${n?this._formatUvIndex(e):I}${this._arrow()}</div>`:I}
                ${s?L`<div class="icon-risk">${this._riskText(i)}</div>`:I}
                ${t}
              </div>
            `:I}
        <div class="icon-pyramid">${this._renderPyramid(e)}</div>
      </div>
    `}_renderPyramid(e){const t=null!=e?e:-1,i=this._idleColor,o=this._riskColor("low"),n=this._riskColor("moderate"),s=this._riskColor("high"),r=this._riskColor("very_high"),a=this._riskColor("extreme");return L`
      <svg
        class="uv-pyramid"
        viewBox="0 0 162 136"
        preserveAspectRatio="xMidYMid meet"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label=${`${Kt("common.uv_index","","",this.config.language)} ${this._formatUvIndex(e)}`}
      >
        <title>UV</title>
        <g id="UV-Index-Triangle" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <polygon points="81.9537723 2.99975159 77.2979826 10.4602611 86.4956236 10.4362484" fill=${t>=12?a:i}></polygon>
          <polygon points="92.8108692 20.7694268 70.8323051 20.8356688 76.2650231 12.1248408 87.5102538 12.0925478" fill=${t>=11?a:i}></polygon>
          <polygon points="99.1192621 31.0946561 64.3589492 31.2022994 69.7916672 22.4914713 93.8186467 22.4177771" fill=${t>=10?r:i}></polygon>
          <polygon points="105.434921 41.428828 57.8945103 41.5778726 63.3272282 32.8670446 100.134305 32.751121" fill=${t>=9?r:i}></polygon>
          <polygon points="111.751405 51.7620892 51.4218149 51.9450828 56.8627892 43.2334268 106.442533 43.0769299" fill=${t>=8?r:i}></polygon>
          <polygon points="118.058972 62.0882293 44.9567154 62.3192484 50.3894333 53.6092484 112.758356 53.4105223" fill=${t>=7?s:i}></polygon>
          <polygon points="124.367447 72.4134586 38.4834421 72.686707 43.9244164 63.975879 119.066832 63.7440318" fill=${t>=6?s:i}></polygon>
          <polygon points="130.17996 81.9276369 32.5388267 82.2331783 37.4513908 74.3512038 125.38216 74.0696752" fill=${t>=5?n:i}></polygon>
          <polygon points="136.495618 92.2528662 26.0661313 92.6006369 31.4988492 83.8889809 131.195003 83.5759873" fill=${t>=4?n:i}></polygon>
          <polygon points="142.804011 102.58621 19.6010318 102.96793 25.0337497 94.2562739 137.503396 93.9093312" fill=${t>=3?n:i}></polygon>
          <polygon points="149.111661 112.912268 13.1285841 113.342841 18.5613021 104.632013 143.819302 104.242013" fill=${t>=2?o:i}></polygon>
          <polygon points="155.427732 123.23758 6.66373231 123.717834 12.0964503 115.007006 150.127117 114.560701" fill=${t>=1?o:i}></polygon>
          <polygon points="5.62342462 125.373554 0.999834872 132.792662 161.264189 132.792662 156.435014 124.893299" fill=${void 0===e?i:o}></polygon>
        </g>
      </svg>
    `}get _idleColor(){return"#ededed"}_riskColor(e){return{low:"green",moderate:"yellow",high:"orange",very_high:"red",extreme:"blueviolet"}[e]}_riskForIndex(e){return e>=11?"extreme":e>=8?"very_high":e>=6?"high":e>=3?"moderate":"low"}_riskText(e){if(void 0===e)return"N/A";return Kt("very_high"===e?"uv_levels.very_high":`uv_levels.${e}`,"","",this.config.language)}_showNameForLayout(e){var t;return null!==(t=this.config.show_name)&&void 0!==t?t:"icon"!==e}_showIndexForLayout(e){var t;return null!==(t=this.config.show_index)&&void 0!==t?t:"icon"!==e}_showRiskForLayout(e){var t;return null!==(t=this.config.show_risk)&&void 0!==t?t:"icon"!==e}_formatUvIndex(e){var t,i;if(void 0===e)return"N/A";const o=this._decimals,n=(null===(i=null===(t=this.hass)||void 0===t?void 0:t.locale)||void 0===i?void 0:i.language)||this.config.language||void 0;try{return e.toLocaleString(n,{minimumFractionDigits:o,maximumFractionDigits:o})}catch(t){return e.toFixed(o)}}_handleAction(e){this.hass&&this.config&&e.detail.action&&this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:this.config,action:e.detail.action}}))}_showWarning(e){return L`<hui-warning>${e}</hui-warning>`}_showError(e){const t=document.createElement("hui-error-card");return t.setConfig({type:"error",error:e,origConfig:this.config}),L`${t}`}static get styles(){return r`
      :host {
        display: block;
      }

      ha-card {
        box-sizing: border-box;
        height: 100%;
        overflow: hidden;
      }

      ha-card.layout-compact {
        min-height: 140px;
      }

      .full-card {
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        gap: 24px;
        align-items: center;
      }

      .full-pyramid,
      .compact-pyramid {
        min-width: 0;
        display: flex;
        align-items: center;
      }

      .full-pyramid {
        flex: 0 1 var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 120px));
      }

      .full-content {
        flex: 0 0 auto;
        max-width: 50%;
        overflow-wrap: anywhere;
        line-height: 1.45;
      }

      .full-row + .full-row {
        margin-top: 8px;
      }

      .details {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 5px;
        margin-top: 4px;
        color: var(--secondary-text-color);
        font-size: 12px;
        line-height: 16px;
      }

      .source {
        min-width: 0;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .source[data-attribution] {
        white-space: normal;
        overflow-wrap: anywhere;
      }

      time {
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }

      .source + time::before {
        content: '\\00b7';
        margin-inline-end: 5px;
      }

      .trend {
        display: inline-flex;
        vertical-align: middle;
        color: var(--secondary-text-color);
        line-height: 1;
        margin-inline-start: 4px;
      }

      .trend svg { width: 17px; height: 17px; }
      .compact-index .trend svg { width: 22px; height: 22px; }
      .icon-index .trend svg { width: 15px; height: 15px; }
      .layout-icon .details { font-size: 11px; line-height: 13px; margin-top: 2px; }

      .icon-card.with-details {
        display: grid;
        grid-template-columns: minmax(0, 1fr) clamp(36px, 40%, 64px);
        padding: 6px 8px;
        gap: 5px;
      }

      .with-details .icon-content { min-width: 0; max-width: none; }
      .with-details .icon-index { font-size: 20px; }
      .with-details .icon-risk { color: var(--primary-text-color); }

      .short-name { display: none; }
      .layout-icon { container-type: inline-size; }
      @container (max-width: 179px) {
        .with-details .long-name { display: none; }
        .with-details .short-name { display: inline; }
        .with-details .short-name::after { content: 'OWM'; }
      }
      @container (max-width: 132px) {
        .with-details .icon-index { font-size: 18px; }
        .with-details .details { display: grid; grid-template-columns: minmax(0, 1fr); }
        .with-details .source + time::before { content: none; }
      }

      .label {
        color: var(--primary-text-color);
        font-weight: bold;
      }

      .value,
      .risk {
        color: var(--primary-text-color);
      }

      .compact-card {
        box-sizing: border-box;
        min-height: 140px;
        padding: 16px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(86px, 42%);
        gap: 12px;
        align-items: center;
      }

      .compact-content {
        min-width: 0;
        z-index: 1;
      }

      .compact-name {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: var(--ha-card-header-font-size, 16px);
        font-weight: 500;
        line-height: 20px;
        margin-bottom: 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .compact-index {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 32px;
        font-weight: 400;
        line-height: 36px;
        letter-spacing: 0;
      }

      .compact-risk {
        margin-top: 4px;
        color: var(--secondary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 14px;
        font-weight: 400;
        line-height: 18px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .compact-pyramid {
        justify-content: flex-end;
        height: 100%;
        overflow: hidden;
      }

      .icon-card {
        box-sizing: border-box;
        min-height: 80px;
        padding: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .icon-content {
        flex: 0 0 auto;
        max-width: min(96px, 60%);
        overflow: hidden;
      }

      .icon-name {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 13px;
        font-weight: 500;
        line-height: 16px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-index {
        color: var(--primary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 18px;
        font-weight: 400;
        line-height: 22px;
        letter-spacing: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-risk {
        color: var(--secondary-text-color);
        font-family: var(--ha-font-family-body, var(--primary-font-family));
        font-size: 11px;
        font-weight: 400;
        line-height: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-pyramid {
        flex: 0 1 var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 64px));
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .uv-pyramid {
        display: block;
        width: 100%;
        height: auto;
        max-width: var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 120px));
        aspect-ratio: 162 / 136;
        flex: 0 1 auto;
      }

      .compact-pyramid .uv-pyramid {
        width: 100%;
        max-width: var(--uv-index-card-plus-compact-pyramid-size, var(--uv-index-card-compact-pyramid-size, 128px));
        height: auto;
        max-height: 104px;
      }

      .icon-pyramid .uv-pyramid {
        max-width: var(--uv-index-card-plus-pyramid-size, var(--uv-index-card-pyramid-size, 64px));
      }


    `}}e([ae({attribute:!1})],ui.prototype,"hass",void 0),e([le()],ui.prototype,"config",void 0),e([le()],ui.prototype,"_revision",void 0),customElements.get(Oe)||customElements.define(Oe,ui);const mi=null!==(li=(di=window).customCards)&&void 0!==li?li:di.customCards=[];mi.some(e=>e.type===Oe)||mi.push({type:Oe,name:"UV Index Card Plus",preview:!0,description:"Show the UV index and risk with a pyramid in full, compact or icon layout."});export{ui as UVIndexCardPlus};
