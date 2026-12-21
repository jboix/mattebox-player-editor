const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/html-Bm5WXNti.js","assets/editor.api-BX-O8_RQ.js","assets/editor-h5yhy8_2.css","assets/cssMode-Dx-ac9VS.js","assets/lspLanguageFeatures-DeLG1tCA.js","assets/wordOperations-C7pUKWkJ.js","assets/wordOperations-DSpoXDHr.css","assets/lspLanguageFeatures-CHezP6gz.css","assets/htmlMode-BoPA4tcd.js","assets/dash-CGTVapCb.js","assets/define-BNW0F9ql.js","assets/es2015-5q2G3JBP.js","assets/objectSpread2-F7K17kIq.js","assets/live-shared-98bAbHrK.js","assets/base64-CWafy2m6.js","assets/sei-BjtCNgTX.js","assets/dash-q0irozVc.js","assets/dash-live-BP6zzIiW.js","assets/dash-drm-B0DVhJ9J.js","assets/drm-B8SEh4Cp.js","assets/eme-core-C2cr_m9A.js","assets/dual-DpXthwBb.js","assets/hls-CYuwbUbr.js","assets/aes-128-T8ZAbi97.js","assets/dual-drm-B3ySnmy2.js","assets/dual-ts-B1GOJnco.js","assets/ts-Bq3f01J6.js","assets/sniff-CIxPYkoM.js","assets/preload-helper-DdBB-4Xk.js","assets/dual-ts-drm-CXjZi_-i.js","assets/full-CLksmcNK.js","assets/demux-eX1JRgn1.js","assets/hls-gVXSmmVj.js","assets/hls-drm-y6IrDNGv.js","assets/hls-ts-BmZkQD19.js","assets/hls-ts-drm-DV7-zi0w.js","assets/kernel-C_PN06m6.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,o as n,r,t as i}from"./editor.api-BX-O8_RQ.js";import{t as a}from"./preload-helper-DdBB-4Xk.js";import{it as o}from"./wordOperations-C7pUKWkJ.js";import{C as s,_ as c,c as l,g as u,n as d,t as f,v as p,y as m}from"./es2015-5q2G3JBP.js";import{t as h}from"./eme-core-C2cr_m9A.js";import{t as g}from"./objectSpread2-F7K17kIq.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var _=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20400%20400'%20width='400'%20height='400'%20role='img'%20aria-labelledby='mattebox-logo-title'%3e%3ctitle%20id='mattebox-logo-title'%3eMattebox%3c/title%3e%3crect%20width='400'%20height='400'%20rx='48'%20fill='%23f3ede4'/%3e%3c!--%20light-facing%20panels%20--%3e%3cpolygon%20points='60,72%20340,72%20254,144%20146,144'%20fill='%232b2b30'/%3e%3cpolygon%20points='48,84%20134,156%20134,244%2048,316'%20fill='%232b2b30'/%3e%3c!--%20shadow-facing%20panels%20--%3e%3cpolygon%20points='60,328%20340,328%20254,256%20146,256'%20fill='%23e0543c'/%3e%3cpolygon%20points='352,84%20266,156%20266,244%20352,316'%20fill='%23e0543c'/%3e%3c/svg%3e`,v={},y={},b=class e{static getOrCreate(t){return y[t]||(y[t]=new e(t)),y[t]}constructor(e){this._languageId=e,this._loadingTriggered=!1,this._lazyLoadPromise=new Promise((e,t)=>{this._lazyLoadPromiseResolve=e,this._lazyLoadPromiseReject=t})}load(){return this._loadingTriggered||(this._loadingTriggered=!0,v[this._languageId].loader().then(e=>this._lazyLoadPromiseResolve(e),e=>this._lazyLoadPromiseReject(e))),this._lazyLoadPromise}};function x(e){let t=e.id;v[t]=e,n.register(e);let r=b.getOrCreate(t);n.registerTokensProviderFactory(t,{create:async()=>(await r.load()).language}),n.onLanguageEncountered(t,async()=>{let e=await r.load();n.setLanguageConfiguration(t,e.conf)})}x({id:`css`,extensions:[`.css`],aliases:[`CSS`,`css`],mimetypes:[`text/css`],loader:()=>a(()=>import(`./css-DIMkf-bt.js`),[])}),x({id:`html`,extensions:[`.html`,`.htm`,`.shtml`,`.xhtml`,`.mdoc`,`.jsp`,`.asp`,`.aspx`,`.jshtm`],aliases:[`HTML`,`htm`,`html`,`xhtml`],mimetypes:[`text/html`,`text/x-jshtm`,`text/template`,`text/ng-template`],loader:()=>a(()=>import(`./html-Bm5WXNti.js`),__vite__mapDeps([0,1,2]))});var S=class{constructor(e,t,n){this._onDidChange=new i,this._languageId=e,this.setOptions(t),this.setModeConfiguration(n)}get onDidChange(){return this._onDidChange.event}get languageId(){return this._languageId}get modeConfiguration(){return this._modeConfiguration}get diagnosticsOptions(){return this.options}get options(){return this._options}setOptions(e){this._options=e||Object.create(null),this._onDidChange.fire(this)}setDiagnosticsOptions(e){this.setOptions(e)}setModeConfiguration(e){this._modeConfiguration=e||Object.create(null),this._onDidChange.fire(this)}},C={validate:!0,lint:{compatibleVendorPrefixes:`ignore`,vendorPrefix:`warning`,duplicateProperties:`warning`,emptyRules:`warning`,importStatement:`ignore`,boxModel:`ignore`,universalSelector:`ignore`,zeroUnits:`ignore`,fontFaceProperties:`warning`,hexColorLength:`error`,argumentsInColorFunction:`error`,unknownProperties:`warning`,ieHack:`ignore`,unknownVendorSpecificProperties:`ignore`,propertyIgnoredDueToDisplay:`warning`,important:`ignore`,float:`ignore`,idSelector:`ignore`},data:{useDefaultDataProvider:!0},format:{newlineBetweenSelectors:!0,newlineBetweenRules:!0,spaceAroundSelectorSeparator:!1,braceStyle:`collapse`,maxPreserveNewLines:void 0,preserveNewLines:!0}},ee={completionItems:!0,hovers:!0,documentSymbols:!0,definitions:!0,references:!0,documentHighlights:!0,rename:!0,colors:!0,foldingRanges:!0,diagnostics:!0,selectionRanges:!0,documentFormattingEdits:!0,documentRangeFormattingEdits:!0},te=new S(`css`,C,ee),w=new S(`scss`,C,ee),ne=new S(`less`,C,ee);function re(){return a(()=>import(`./cssMode-Dx-ac9VS.js`),__vite__mapDeps([3,4,1,2,5,6,7]))}n.onLanguage(`less`,()=>{re().then(e=>e.setupMode(ne))}),n.onLanguage(`scss`,()=>{re().then(e=>e.setupMode(w))}),n.onLanguage(`css`,()=>{re().then(e=>e.setupMode(te))});var ie=class{constructor(e,t,n){this._onDidChange=new i,this._languageId=e,this.setOptions(t),this.setModeConfiguration(n)}get onDidChange(){return this._onDidChange.event}get languageId(){return this._languageId}get options(){return this._options}get modeConfiguration(){return this._modeConfiguration}setOptions(e){this._options=e||Object.create(null),this._onDidChange.fire(this)}setModeConfiguration(e){this._modeConfiguration=e||Object.create(null),this._onDidChange.fire(this)}},ae={format:{tabSize:4,insertSpaces:!1,wrapLineLength:120,unformatted:`default": "a, abbr, acronym, b, bdo, big, br, button, cite, code, dfn, em, i, img, input, kbd, label, map, object, q, samp, select, small, span, strong, sub, sup, textarea, tt, var`,contentUnformatted:`pre`,indentInnerHtml:!1,preserveNewLines:!0,maxPreserveNewLines:void 0,indentHandlebars:!1,endWithNewline:!1,extraLiners:`head, body, /html`,wrapAttributes:`auto`},suggest:{},data:{useDefaultDataProvider:!0}};function oe(e){return{completionItems:!0,hovers:!0,documentSymbols:!0,links:!0,documentHighlights:!0,rename:!0,colors:!0,foldingRanges:!0,selectionRanges:!0,diagnostics:e===se,documentFormattingEdits:e===se,documentRangeFormattingEdits:e===se}}var se=`html`,ce=`handlebars`,le=`razor`;de(se,ae,oe(se)).defaults,de(ce,ae,oe(ce)).defaults,de(le,ae,oe(le)).defaults;function ue(){return a(()=>import(`./htmlMode-BoPA4tcd.js`),__vite__mapDeps([8,4,1,2,5,6,7]))}function de(e,t=ae,r=oe(e)){let i=new ie(e,t,r),a,o=n.onLanguage(e,async()=>{a=(await ue()).setupMode(i)});return{defaults:i,dispose(){o.dispose(),a?.dispose(),a=void 0}}}var fe=`__monacoFindWidgetTabIndexPatchApplied`,pe=`__monacoFindWidgetOriginalTabIndex`;function me(e,t){let n=e?._domNode;if(!n)return;let r=n.querySelectorAll(`input, textarea, [tabindex], [role="button"], [role="checkbox"]`);for(let e of r)if(e instanceof HTMLElement){if(t){if(!(pe in e.dataset))continue;let t=e.dataset[pe];t===``?e.removeAttribute(`tabindex`):e.tabIndex=Number(t),delete e.dataset[pe]}else pe in e.dataset||(e.dataset[pe]=e.getAttribute(`tabindex`)??``),e.tabIndex=-1}}if(!o[fe]){let e=o.prototype._reveal,t=o.prototype._hide;o.prototype._reveal=function(...t){e.apply(this,t),me(this,!0)},o.prototype._hide=function(...e){t.apply(this,e),me(this,!1)},o[fe]=!0}function he(e){return new Worker(`/assets/editor.worker-DykCd3ZA.js`,{name:e?.name})}function ge(e){return new Worker(`/assets/css.worker-Xop2H1m6.js`,{name:e?.name})}function _e(e){return new Worker(`/assets/html.worker-B42cNZO0.js`,{name:e?.name})}var ve={css:ge,html:_e};self.MonacoEnvironment={getWorker:(e,t)=>new(ve[t]??he)},e.defineTheme(`mattebox-light`,{base:`vs`,inherit:!0,rules:[{token:`attribute.name`,foreground:`d70000`},{token:`metatag.content.html`,foreground:`d70000`},{token:`number`,foreground:`087a50`},{token:`attribute.value.number`,foreground:`087a50`},{token:`attribute.value.unit`,foreground:`087a50`},{token:`comment`,foreground:`007c00`}],colors:{"editor.background":`#fbf8f3`,"editor.lineHighlightBackground":`#f3ede4`,"editorLineNumber.foreground":`#6e6a64`,"editorLineNumber.dimmedForeground":`#6e6a64`,"editorLineNumber.activeForeground":`#2b2b30`}}),e.defineTheme(`mattebox-dark`,{base:`vs-dark`,inherit:!0,rules:[{token:`comment`,foreground:`799e6a`}],colors:{"editor.background":`#24242a`,"editor.lineHighlightBackground":`#2b2b30`,"editorLineNumber.foreground":`#97938c`,"editorLineNumber.dimmedForeground":`#97938c`,"editorLineNumber.activeForeground":`#f3ede4`}});var ye=class n extends HTMLElement{static define(){customElements.get(`mbe-code-editor`)===void 0&&customElements.define(`mbe-code-editor`,n)}editor=null;opened=new Map;shown=null;dark=!1;writing=!1;connectedCallback(){this.editor===null&&(this.editor=e.create(this,{automaticLayout:!0,minimap:{enabled:!1},fixedOverflowWidgets:!0,scrollBeyondLastLine:!1,tabSize:2,fontSize:13,theme:this.dark?`mattebox-dark`:`mattebox-light`,model:null}),this.editor.onDidChangeModelContent(()=>{if(this.writing||this.shown===null)return;let e={id:this.shown,value:this.value(this.shown)};this.dispatchEvent(new CustomEvent(`document-change`,{detail:e}))}),this.shown!==null&&this.show(this.shown))}disconnectedCallback(){this.editor?.dispose(),this.editor=null}open(n,r,i){let a=this.opened.get(n);if(a!==void 0){this.write(a.model,i);return}let o=e.createModel(i,r,t.parse(`inmemory://mbe/${n}`));this.opened.set(n,{model:o,viewState:null}),this.shown===null&&this.show(n)}show(e){let t=this.opened.get(e);if(t===void 0)throw Error(`${e} is not open`);let n=this.editor;if(n===null||n.getModel()!==t.model){if(n!==null){let e=this.shown===null?void 0:this.opened.get(this.shown);e!==void 0&&e!==t&&(e.viewState=n.saveViewState()),n.setModel(t.model),t.viewState!==null&&n.restoreViewState(t.viewState)}this.shown=e}}get active(){return this.shown}value(e){let t=this.opened.get(e);if(t===void 0)throw Error(`${e} is not open`);return t.model.getValue()}appendText(e,t,n=0){let i=this.opened.get(e);if(i===void 0)throw Error(`${e} is not open`);this.show(e);let{model:a}=i,o=a.getLineCount(),s=a.getLineMaxColumn(o);a.pushEditOperations([],[{range:new r(o,s,o,s),text:t}],()=>null);let c=a.getPositionAt(Math.max(0,a.getValueLength()-n));this.editor?.setPosition(c),this.editor?.revealPositionInCenter(c),this.editor?.focus()}set theme(e){this.dark=e,this.editor?.updateOptions({theme:e?`mattebox-dark`:`mattebox-light`})}focus(){this.editor?.focus()}write(e,t){if(e.getValue()!==t){this.writing=!0;try{e.setValue(t)}finally{this.writing=!1}}}},be=[[`all`,`All`],[`video`,`Video`],[`audio`,`Audio only`]];function T(e,t,n){let r=document.createElement(e);return t!==``&&(r.className=t),n!==void 0&&(r.textContent=n),r}var xe=class e extends HTMLElement{static define(){customElements.get(`mbe-preset-gallery`)===void 0&&customElements.define(`mbe-preset-gallery`,e)}dialog=T(`dialog`,`gallery`);grid=T(`div`,`gallery-grid`);filters=new Map;empty=T(`p`,`gallery-empty`,`No preset is drawn for this kind.`);list=[];filter=`all`;current=``;random=Math.random;constructor(){super(),this.dialog.setAttribute(`aria-labelledby`,`gallery-title`);let e=T(`header`,`gallery-head`),t=T(`h2`,``,`Presets`);t.id=`gallery-title`;let n=T(`div`,`gallery-filters`);n.setAttribute(`role`,`group`),n.setAttribute(`aria-label`,`Show presets for`);for(let[e,t]of be){let r=T(`button`,``,t);r.type=`button`,r.addEventListener(`click`,()=>{this.filter=e,this.render()}),this.filters.set(e,r),n.append(r)}let r=T(`button`,``,`Surprise me`);r.type=`button`,r.addEventListener(`click`,()=>this.surprise());let i=T(`button`,`gallery-close`,`Close`);i.type=`button`,i.addEventListener(`click`,()=>this.dialog.close()),e.append(t,n,r,i),this.grid.addEventListener(`click`,e=>{let t=e.target.closest(`[data-preset]`);t!==null&&this.choose(t.dataset.preset??``)}),this.grid.addEventListener(`keydown`,e=>this.key(e)),this.dialog.append(e,this.grid,this.empty)}connectedCallback(){this.dialog.parentNode!==this&&this.append(this.dialog)}set presets(e){this.list=e,this.render()}open(e){this.current=e,this.filter=`all`,this.render(),this.dialog.open||this.dialog.showModal(),(this.card(e)??this.cards()[0])?.focus()}close(){this.dialog.open&&this.dialog.close()}cards(){return[...this.grid.querySelectorAll(`[data-preset]`)]}card(e){return this.cards().find(t=>t.dataset.preset===e)}shown(){return this.filter===`all`?this.list:this.list.filter(e=>e.media===this.filter)}choose(e){this.close();let t={id:e};this.dispatchEvent(new CustomEvent(`preset-choose`,{detail:t}))}surprise(){let e=this.shown(),t=e.filter(e=>e.id!==this.current),n=t.length>0?t:e,r=n[Math.min(n.length-1,Math.floor(this.random()*n.length))];r!==void 0&&this.choose(r.id)}key(e){let t=this.cards(),n=t.indexOf(document.activeElement);if(n===-1)return;let r;e.key===`ArrowRight`||e.key===`ArrowDown`?r=n+1:e.key===`ArrowLeft`||e.key===`ArrowUp`?r=n-1:e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),r!==void 0&&(e.preventDefault(),t[Math.min(t.length-1,Math.max(0,r))]?.focus())}render(){for(let[e,t]of this.filters)t.setAttribute(`aria-pressed`,String(e===this.filter));let e=this.shown();this.empty.hidden=e.length>0,this.grid.replaceChildren(...e.map(e=>this.draw(e)))}draw(e){let t=T(`button`,`gallery-card`);t.type=`button`,t.dataset.preset=e.id,e.id===this.current&&t.setAttribute(`aria-current`,`true`);let n=T(`span`,`gallery-shot`);if(e.preview!==``){let t=T(`img`,``);t.src=e.preview,t.alt=``,t.loading=`lazy`,n.append(t)}let r=T(`span`,`gallery-name`,e.name),i=T(`span`,`gallery-kind`,e.media===`audio`?`Audio only`:`Video`),a=T(`span`,`gallery-line`);a.append(r,i),e.id===this.current&&a.append(T(`span`,`gallery-current`,`In use`));let o=T(`span`,`gallery-description`,e.description),s=T(`span`,`gallery-shows`);for(let t of e.shows)s.append(T(`span`,``,t));return t.append(n,a,o,s),t}};function Se(e){"@babel/helpers - typeof";return Se=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Se(e)}function Ce(e,t){if(Se(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(Se(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function we(e){var t=Ce(e,`string`);return Se(t)==`symbol`?t:t+``}function Te(e,t,n){return(t=we(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ee(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function E(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Ee(Object(n),!0).forEach(function(t){Te(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ee(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var De=class extends Error{},Oe=class extends Error{constructor(e){super(`blocked`),this.block=e}},ke=[``,`MEDIA_ERR_ABORTED`,`MEDIA_ERR_NETWORK`,`MEDIA_ERR_DECODE`,`MEDIA_ERR_SRC_NOT_SUPPORTED`];function Ae(e,t){let n=e.error?.code??0;return n===0||n===1?null:{category:`media`,code:n===4?`MEDIA_CODEC_UNSUPPORTED`:`MEDIA_DECODE_ERROR`,fatal:!0,recoverable:!1,handler:t,context:{mediaError:ke[n]??n,message:e.error?.message??``}}}function je(e,t){if(typeof e!=`object`||!e)return null;let n=e;return typeof n.code!=`string`||typeof n.category!=`string`?null:E({category:n.category,code:n.code,fatal:n.fatal===!0,recoverable:n.recoverable===!0,handler:t},n.context===void 0?{}:{context:n.context})}function Me(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function D(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){Me(a,r,i,o,s,`next`,e)}function s(e){Me(a,r,i,o,s,`throw`,e)}o(void 0)})}}var Ne=`mattebox`;function Pe(e,t){return e.type!==void 0&&t.canPlayType(e.type)!==``}function Fe(e){let t={};return e.stages!==void 0&&(t.stages=e.stages),e.config!==void 0&&(t.config=e.config),e.transport!==void 0&&(t.transport=e.transport),e.without!==void 0&&(t.without=e.without),t}function Ie(e={}){let t=null;function n(){if(t===null){let n=Fe(e);t=e.preset===void 0?f(n):e.preset(n)}return t}function r(e,t){return t.mse?e.type===void 0?`maybe`:n().accepts(e.type)?`probably`:``:``}function i(e,t){return a.apply(this,arguments)}function a(){return a=D(function*(t,r){let i=n(),a=e.airplay!==!1&&Pe(t,r);yield i.attach(r,a?{airplay:E({url:t.url},t.type===void 0?{}:{type:t.type})}:{});let o=i.drm;if(t.drm!==void 0&&o!==void 0){let{licenseUrl:e,licenseUrls:n,certificateUrl:r}=t.drm;e!==void 0&&o.setLicenseUrl(e),n!==void 0&&o.setLicenseUrls(n),r!==void 0&&o.setCertificateUrl(r)}function s(){return c.apply(this,arguments)}function c(){return c=D(function*(){i.unload(),yield i.detach()}),c.apply(this,arguments)}let l={handler:Ne,engine:i,dispose:s};return new Promise((e,n)=>{let r=!1,a=[];function o(e){if(!r){r=!0;for(let e of a)e();e()}}a.push(i.on(`error`,t=>{let r=t;r?.fatal===!0&&(r.code===`MANIFEST_UNSUPPORTED`?o(()=>{s().then(()=>n(new De(r.code)),()=>n(new De(r.code)))}):o(()=>e(l)))})),a.push(i.on(`tracks:changed`,()=>o(()=>e(l)))),i.load(t.url,E(E({},t.type===void 0?{}:{mimeType:t.type}),t.start===void 0?{}:{start:t.start})),i.stats.snapshot().lifecycle.phase===`ready`&&o(()=>e(l))})}),a.apply(this,arguments)}function o(e,t={}){return n().preload(e.url,E(E({},t),e.type===void 0?{}:{mimeType:e.type}))}return{name:Ne,canHandle:r,handle:i,preload:o}}var Le=[`keySystems`,`requestHook`],O=()=>{};function Re(e,t={}){let{keySystems:n=[],requestHook:r}=t,i=l(t,Le),a=new Map,o,c={element:e,registerNamespace:(e,t)=>{o=t},request(e,t){let n={url:e,headers:g({},t.headers)};return r?.(n),d((e,t)=>fetch(e,t),n.url,g({method:t.method??(t.body===void 0?`GET`:`POST`),headers:n.headers},t.body===void 0?{}:{body:t.body}),t.timeoutMs??null,t.signal)},emit(e,t){for(let n of[...a.get(e)??[]])n(t)},on(e,t){let n=a.get(e)??new Set;return a.set(e,n.add(t)),()=>n.delete(t)},registerSink:O,registerParser:O,registerTransform:O,registerChooser:O,registerSwitchPolicy:O,registerTypeProbe:O,registerTimeProbe:O,registerChunkSplitter:O,parseCues:function(){var e=s(function*(){return[]});return function(){return e.apply(this,arguments)}}(),reduce:O,dispatch:O,load:O,preload:function(){var e=s(function*(){});return function(){return e.apply(this,arguments)}}(),addRequestHook:()=>O,addResponseHook:()=>O,capabilities:()=>[],getState:()=>{throw Error(`attachEme runs without an engine`)}},u=[];for(let e of[...n,h(i)]){let t=e.install(c);typeof t==`function`&&u.push(t)}return{drm:o,on:c.on,detach(){for(let e of u.splice(0).reverse())e();a.clear()}}}var ze;function Be(e,t){let n=ze?.get(e);n===void 0?e.currentTime=t:n.time=t}function Ve(e){var t;return(ze==null||(t=ze.get(e))==null?void 0:t.time)??null}function He(e){if(!navigator.vendor.startsWith(`Apple`))return()=>void 0;let t={time:null},n=ze??new WeakMap;ze=n,n.set(e,t);let r=()=>{e.removeEventListener(`loadeddata`,i),n.get(e)===t&&n.delete(e)},i=()=>{r(),t.time!==null&&(e.currentTime=t.time)};return e.addEventListener(`loadeddata`,i),r}var Ue=`native`,We=[`application/vnd.apple.mpegurl`,`application/x-mpegurl`];function Ge(e,t){let n=e.type?.toLowerCase();return n!==void 0&&We.includes(n)&&t.video.canPlayType(We[0])!==``&&navigator.vendor.startsWith(`Apple`)}function Ke(e={}){function t(e,t){return e.type===void 0?`maybe`:t.video.canPlayType(e.type)}function n(e,t){return r.apply(this,arguments)}function r(){return r=D(function*(t,n){let r=f.from(n);r!==null&&(yield r.detach()),n.disableRemotePlayback=!1;let i=typeof e.drm==`function`?e.drm(t):e.drm,a=t.drm===void 0?i:E(E({},i),t.drm),o=a!==void 0&&typeof Re==`function`?Re(n,a):void 0;n.src=t.url;let s=He(n);t.start!==void 0&&Be(n,t.start);function c(){return l.apply(this,arguments)}function l(){return l=D(function*(){s(),n.removeAttribute(`src`),n.load(),o?.detach()}),l.apply(this,arguments)}return o===void 0?{handler:Ue,engine:null,dispose:c}:{handler:Ue,engine:null,eme:o,dispose:c}}),r.apply(this,arguments)}return e.prefer===void 0?{name:Ue,canHandle:t,handle:n}:{name:Ue,canHandle:t,prefers:e.prefer,handle:n}}var qe={m3u8:`application/vnd.apple.mpegurl`,mpd:`application/dash+xml`,mp4:`video/mp4`,m4v:`video/mp4`,webm:`video/webm`,mp3:`audio/mpeg`,m4a:`audio/mp4`,aac:`audio/aac`,ogg:`audio/ogg`,wav:`audio/wav`};function Je(e){let t=e;try{t=new URL(e,`http://localhost/`).pathname}catch{}let n=t.slice(t.lastIndexOf(`/`)+1),r=n.lastIndexOf(`.`);if(r!==-1)return qe[n.slice(r+1).toLowerCase()]}var Ye=class extends Error{constructor(e){super(e.code),this.error=e}};function Xe(e,t,n,r){return new Ye({category:`connector`,code:e,fatal:!0,recoverable:!1,handler:null,context:E(E({type:t},n===void 0?{}:{id:n}),r===void 0?{}:{message:String(r?.message??r)})})}function Ze(e){if(`url`in e&&e.url!==void 0)return{id:e.url,data:void 0};let t=e;return{id:t.id,data:t.data}}function Qe(e,t,n,r){return $e.apply(this,arguments)}function $e(){return $e=D(function*(e,t,n,r){let i=n;if(i===void 0){if(r.aborted)throw Error(`aborted`);if(t===void 0)throw Error(`a connector source needs an id or data`);if(e.fetch===void 0)throw Error(`the ${e.type} connector takes data only`);i=yield e.fetch(t,r)}return{data:i,resolution:yield e.resolve(i,r)}}),$e.apply(this,arguments)}function et(e,t){return e.type===void 0?void 0:t.find(t=>t.type===e.type)}function tt(e,t,n,r){return nt.apply(this,arguments)}function nt(){return nt=D(function*(e,t,n,r){let i=[],a=null;for(let o of e){let e=et(o,t);if((`url`in o?o.url:void 0)!==void 0&&e===void 0){i.push(o);continue}let s=o;if(e===void 0)throw Xe(`CONNECTOR_UNKNOWN`,s.type,s.id);let{id:c,data:l}=Ze(o),u,d;try{let t=r?.(e.type,c,l,n),i=yield t===void 0?Qe(e,c,l,n):t.catch(()=>Qe(e,c,l,n));u=i.data,d=i.resolution}catch(t){throw n.aborted?t:Xe(`CONNECTOR_FAILED`,e.type,c,t)}a===null&&(a=E(E(E({type:e.type},c===void 0?{}:{id:c}),{},{data:u},d.metadata===void 0?{}:{metadata:d.metadata}),d.block===void 0?{}:{block:d.block})),d.block===void 0&&i.push(...d.sources)}if(a!==null&&a.block===void 0&&i.length===0)throw Xe(`CONNECTOR_NO_SOURCE`,a.type,a.id);return E({given:e,sources:i},a??{})}),nt.apply(this,arguments)}function rt(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function it(e,t){if(e==null)return{};var n,r,i=rt(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}var at=[`start`];function ot(e){let t=e?.interstitials;return t!==void 0&&t.playing!==null}function st(e){return{category:`manifest`,code:`MANIFEST_UNSUPPORTED`,fatal:!0,recoverable:!1,handler:null,context:e.type===void 0?{url:e.url}:{url:e.url,mimeType:e.type}}}var ct=30;function lt(e,t){let n={programme:new Set,sourcechange:new Set,error:new Set},r=t.connectors??[],i=null,a=null,o=null,s=null,c=null,l=0,u=Promise.resolve(),d=null,f=[],p=0,m=!1,h=null;function g(e,t){let r=n[e];for(let e of[...r])e(t)}function _(e,t){h===null&&g(`error`,p<f.length-1?E(E({},e),{},{fatal:!1,source:t}):e)}function v(t,n,r){if(t===null||h!==null)return;if(!t.fatal||!m||r!==l||p>=f.length-1){g(`error`,t);return}d?.(),d=null,_(t,n.source);let i=e.paused===!1,a=function(){var t=D(function*(){r===l&&(yield b(),p+=1,yield te(r),i&&r===l&&e.play().catch(()=>void 0))});return function(){return t.apply(this,arguments)}}();u=u.then(a,a).catch(()=>void 0)}function y(t,n){let r=()=>{m=!1};e.addEventListener(`playing`,r);let i=[()=>e.removeEventListener(`playing`,r)];if(t.engine!==null)i.push(t.engine.on(`error`,e=>{ot(t.engine)||v(je(e,t.handler),t,n)}));else{let r=()=>{v(Ae(e,t.handler),t,n)};e.addEventListener(`error`,r),i.push(()=>e.removeEventListener(`error`,r));let a=t.eme?.on(`error`,e=>{v(je(e,t.handler),t,n)});a!==void 0&&i.push(a)}return()=>{for(let e of i)e()}}function b(){return x.apply(this,arguments)}function x(){return x=D(function*(){let e=i;i=null,d?.(),d=null,e!==null&&(yield e.dispose())}),x.apply(this,arguments)}function S(){return{video:e,mse:`MediaSource`in globalThis||`ManagedMediaSource`in globalThis}}function C(e){let t=e.type??Je(e.url);return t===void 0?e:E(E({},e),{},{type:t})}function ee(e,n){let r=t.handlers.filter(t=>t.prefers?.call(t,e,n)===!0),i=t.handlers.filter(e=>!r.includes(e));return[...r,...i]}function te(e){return w.apply(this,arguments)}function w(){return w=D(function*(t,n=!1){let r=S(),a=``;for(;p<f.length;p+=1){let o=C(f[p]);a=o.url;for(let a of ee(o,r)){if(a.canHandle(o,r)===``)continue;let s;try{s=yield a.handle(o,e)}catch(e){if(e instanceof De)continue;throw e}let c=E(E({},s),{},{source:o});return t===l?(i=c,d=y(c,t),n||g(`sourcechange`,c),v(c.engine===null?null:je(c.engine.error,c.handler),c,t),c):(yield c.dispose(),c)}if(t!==l)break;_(st(o),o)}throw Error(`no handler for ${a}`)}),w.apply(this,arguments)}function ne(e){let t=++l;o?.abort(),o=null;let n=function(){var n=D(function*(){return yield b(),f=[e],p=0,m=!1,te(t,!0)});return function(){return n.apply(this,arguments)}}(),r=u.then(n,n);return u=r.catch(()=>void 0),r}function re(e){return h??=i?.source??f[p]??null,ne(e)}function ie(e){return ae.apply(this,arguments)}function ae(){return ae=D(function*(e){let t=h;if(t===null)return null;let{start:n}=t,r=it(t,at),i=yield ne(e===void 0?r:E(E({},r),{},{start:e}));return h=null,i}),ae.apply(this,arguments)}function oe(e){h=null;let t=++l;o?.abort();let n=new AbortController;o=n;let i=function(){var i=D(function*(){yield b();let i=Array.isArray(e)?e:[e],o;try{o=yield tt(i,r,n.signal,se)}catch(e){if(t===l&&e instanceof Ye){let t=e.error.context;a=E({given:i,sources:[],type:t.type},t.id===void 0?{}:{id:t.id}),g(`programme`,a),g(`error`,e.error)}throw e}if(t===l&&(a=o,g(`programme`,o),o.block!==void 0))throw new Oe(o.block);return f=o.sources,p=0,m=!0,te(t)});return function(){return i.apply(this,arguments)}}(),s=u.then(i,i);return u=s.catch(()=>void 0),s}function se(e,t,n,r){let i=s;if(i!==null&&i.type===e&&(n===void 0?t!==void 0&&i.id===t:i.data===n)){if(s=null,Date.now()>i.until)i.control.abort();else return r.addEventListener(`abort`,()=>i.control.abort()),i.result}}function ce(e,t){return le.apply(this,arguments)}function le(){return le=D(function*(e,t){let n=S();for(let i of e){var r;let e=C(i),a=ee(e,n).find(t=>t.canHandle(e,n)!==``);if(a!==void 0){yield(r=a.preload)==null||(r=r.call(a,e,t))==null?void 0:r.catch(()=>void 0);return}}}),le.apply(this,arguments)}function ue(e,t){return de.apply(this,arguments)}function de(){return de=D(function*(e,t){let n=Array.isArray(e)?e:[e],i=n.findIndex(e=>!(`url`in e)||et(e,r)!==void 0);if(i!==0)return ce(n.slice(0,i===-1?void 0:i),t);let a=n[0],o=et(a,r);if(o===void 0)return;let{id:l,data:u}=Ze(a);s?.control.abort();let d=new AbortController,f=Qe(o,l,u,d.signal),p={type:o.type,id:l,data:u,until:Date.now()+(t?.keepSeconds??ct)*1e3,result:f,control:d};s=p;let m;try{m=yield f}catch{s===p&&(s=null);return}let{resolution:h}=m;c=E(E(E({given:n,sources:h.sources,type:o.type},l===void 0?{}:{id:l}),{},{data:m.data},h.metadata===void 0?{}:{metadata:h.metadata}),h.block===void 0?{}:{block:h.block}),h.block===void 0&&s===p&&(yield ce(h.sources,t))}),de.apply(this,arguments)}function fe(){l+=1,o?.abort();let e=u.then(b,b).then(()=>{g(`sourcechange`,null),a!==null&&(a=null,g(`programme`,null))});return u=e.catch(()=>void 0),e}return{interrupt:re,resume:ie,get interrupted(){return h!==null},load:oe,unload:fe,preload:ue,get session(){return i},get programme(){return a},get preloaded(){return c},on(e,t){let r=n[e];return r.add(t),()=>{r.delete(t)}}}}function ut(e,...t){for(;e.firstChild!==null;)e.firstChild.remove();e.append(...t)}function k(e,t,n){let r=document.createElement(e);return r.setAttribute(`part`,t),n!==void 0&&(r.textContent=n),r}function dt(e,t,n){let r=[t];for(let e of Object.keys(n))n[e]===!0&&r.push(e);e.setAttribute(`part`,r.join(` `))}function A(e,t){return e.replace(/\{(\w+)\}/g,(e,n)=>{let r=t[n];return r===void 0?e:String(r)})}var ft=100;function pt(e,t){let n=k(`div`,`announcer`);n.setAttribute(`role`,`status`),n.setAttribute(`aria-live`,`polite`);let r,i=t=>{e.getAttribute(`announce`)!==`off`&&(n.textContent=``,clearTimeout(r),r=setTimeout(()=>{n.textContent=t},ft))};return{root:n,say(n,r,a,o=``){i(A(e.getAttribute(`label-${n}`)??t(r)??a,{track:o}))},tell:i}}function mt(e){let t=new Map,n=[];return{get list(){return n},set(r,i){i.length===0?t.delete(r):t.set(r,i),n=[...t.values()].flat().sort((e,t)=>e.start-t.start),e(n)}}}var ht=`mattebox-player>video::cue{background-color:#0009}mattebox-player>video::-webkit-media-text-track-display-backdrop{background-color:#0000}mattebox-player[subtitle-size=small]>video::cue{font-size:75%}mattebox-player[subtitle-size=large]>video::cue{font-size:150%}mattebox-player[subtitle-size=xlarge]>video::cue{font-size:200%}mattebox-player[subtitle-background=none]>video::cue{background-color:#0000}mattebox-player[subtitle-background=solid]>video::cue{background-color:#000}mattebox-player[subtitle-background=none]>video::-webkit-media-text-track-display-backdrop{background-color:#0000}mattebox-player[subtitle-background=solid]>video::-webkit-media-text-track-display-backdrop{background-color:#000}`,gt={small:.75,medium:1,large:1.5,xlarge:2},_t=`data-mattebox-cue`,vt=.05,yt=1.2,bt=.96,xt=6,St=1;function Ct(e,t,n,r){return r&&n>0&&n<t?Math.ceil((n+xt)/e):St}function wt(e,t){return t>0&&e>0?Math.ceil((t+xt)/e):0}function Tt(){if(document.head.querySelector(`style[${_t}]`)!==null)return;let e=document.createElement(`style`);e.setAttribute(_t,``),e.textContent=ht,document.head.prepend(e)}function Et(e,t,n,r=()=>0){let i=new Map,a=!1,o=!0,s;function c(){let t=[];for(let n of e.textTracks)n.mode===`showing`&&t.push(n);return t}function l(e){let n=gt[t.getAttribute(`subtitle-size`)??``]??1;return e*vt*n}function u(){return s===void 0&&(s=document.createElement(`canvas`).getContext(`2d`)),s}function d(e){let t=``,n=0;for(let r of e)r===`<`?n+=1:r===`>`?n=Math.max(0,n-1):n===0&&(t+=r);return t}function f(e,t,n){let r=u(),i=0;for(let a of d(e.text).split(`
`))r===null?i+=1:(r.font=`${t}px sans-serif`,i+=Math.max(1,Math.ceil(r.measureText(a).width/(n*bt))));return i}function p(){let t=e.getBoundingClientRect(),s=t.height,u=n(),d=u.bottom-u.top,p=o&&s>0,m=l(s),h=m*yt,g=Ct(h,s,d,a)+(p?wt(h,r()):0);for(let e of c()){let n=[...e.activeCues??[]].filter(e=>e instanceof VTTCue).sort((e,t)=>e.startTime-t.startTime),r=null,a=!1;for(let e of n){let n=i.get(e);if(!p){if(n===void 0)continue;e.line=n.line,e.snapToLines=n.snapToLines,e.lineAlign=n.lineAlign,i.delete(e),a=!0;continue}if(n===void 0&&e.line!==`auto`)continue;n===void 0&&i.set(e,{line:e.line,snapToLines:e.snapToLines,lineAlign:e.lineAlign});let o=f(e,m,t.width),s=r===null?g+o:r.line+Math.max(o,r.height);e.line===-s&&e.snapToLines||(a=!0),e.snapToLines=!0,e.line=-s,r={line:s,height:o}}a&&(e.mode=`hidden`,e.mode=`showing`)}}function m(){for(let t of e.textTracks)t.removeEventListener(`cuechange`,p),t.addEventListener(`cuechange`,p);p()}return e.textTracks.addEventListener(`change`,m),e.textTracks.addEventListener(`addtrack`,m),t.addEventListener(`captionschange`,p),m(),{lifted(e){a=e,p()},dispose(){a=!1,o=!1,p(),e.textTracks.removeEventListener(`change`,m),e.textTracks.removeEventListener(`addtrack`,m),t.removeEventListener(`captionschange`,p);for(let t of e.textTracks)t.removeEventListener(`cuechange`,p)}}}var Dt=`captions`,Ot=`mbx-control-bar`,kt=[`subtitle-size`,`idle`,`layout`,`controls`];function At(e,t){return e.length===t.length&&e.every((e,n)=>e.text===t[n]?.text&&!e.notice==!t[n]?.notice)}function jt(e){let t=e.shadowRoot?.querySelector(`[part~="${Dt}"]`);return t==null?0:t.getBoundingClientRect().height}function Mt(e,t,n){let r=new Map,i=[],a=document.createElement(`div`);a.setAttribute(`part`,Dt),a.setAttribute(`aria-hidden`,`true`),a.hidden=!0;function o(){var n;if(a.hidden)return;let r=t.getBoundingClientRect();if(r.height===0)return;let i=gt[e.getAttribute(`subtitle-size`)??``]??1,o=r.height*vt*i,s=o*yt,c=e.querySelector(Ot),l=c==null||(n=c.covered)==null?void 0:n.call(c),u=c!=null&&l!==void 0&&!c.hasAttribute(`idle`),d=Ct(s,r.height,l===void 0?0:l.bottom-l.top,u),f=(a.parentElement??e).getBoundingClientRect();a.style.setProperty(`--mbx-captions-size`,`${Math.round(o)}px`),a.style.setProperty(`--mbx-captions-lift`,`${Math.round(f.bottom-r.bottom+d*s)}px`)}function s(){var e;let t=a.children;for(;t.length>i.length;)(e=t[t.length-1])==null||e.remove();for(;t.length<i.length;){let e=document.createElement(`p`),t=document.createElement(`span`);t.setAttribute(`part`,`caption-text`),e.append(t),a.append(e)}i.forEach((e,n)=>{let r=t[n],i=r?.firstElementChild;if(r==null||i==null)return;let a=e.notice===!0?`caption notice`:`caption`;r.getAttribute(`part`)!==a&&r.setAttribute(`part`,a),i.textContent!==e.text&&(i.textContent=e.text)}),a.hidden=i.length===0,o()}return{captions:{get list(){return i},set(e,t){let a=t.filter(e=>e.text!==``).map(({text:e,notice:t})=>t===!0?{text:e,notice:t}:{text:e});At(r.get(e)??[],a)||(a.length===0?r.delete(e):r.set(e,a),i=[...r.values()].reverse().flat(),s(),n(i))}},root:a,watch(){let n=new MutationObserver(o);n.observe(e,{attributes:!0,attributeFilter:kt});let r=typeof ResizeObserver>`u`?null:new ResizeObserver(o);return r?.observe(t),o(),()=>{n.disconnect(),r?.disconnect()}}}}function Nt(e){return e}var Pt={start:0,end:0};function Ft(e){let t=[];for(let n=0;n<e.length;n+=1)t.push({start:e.start(n),end:e.end(n)});return t}function It(e,t,n){if(n){let e=t[t.length-1];if(e!==void 0&&e.end>e.start)return e}return Number.isFinite(e)&&e>0?{start:0,end:e}:Pt}function j(e,t){let n=t.end-t.start;return n<=0?0:Math.min(1,Math.max(0,(e-t.start)/n))}function Lt(e,t){return t.start+Math.min(1,Math.max(0,e))*(t.end-t.start)}function Rt(e,t){let n=[];for(let r of e){let e=j(r.start,t),i=j(r.end,t);i>e&&n.push([e,i])}return n}function zt(e){return e<10?`0${e}`:`${e}`}function M(e){let t=Number.isFinite(e)&&e>0?Math.floor(e):0,n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${zt(r)}:${zt(i)}`:`${r}:${zt(i)}`}function Bt(e){return new Date(e*1e3).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`,second:`2-digit`})}function N(e){return e===null?{}:Nt(e)}function P(e){let t=N(e).live;return t!==void 0&&t.edge!==null?t:void 0}function Vt(e,t){var n;let r=P(t)!==void 0,i=r?(t==null||(n=t.stats.snapshot().live)==null?void 0:n.span)??null:null;return i!==null&&i.end>i.start?i:It(e.duration,r?Ft(e.seekable):[],r)}var Ht=new WeakMap;function Ut(e){if(e===null)return null;let t=N(e).trick;if(t!==void 0&&(t.rate!==1||t.scrubbing))return Ht.get(e)??null;let n=e.stats.snapshot().scheduling.bufferGoal;return Ht.set(e,n),n}function Wt(e,t){let n=N(e).pdt?.toWallClock(t)??null;return n===null?null:Bt(n)}function Gt(e){"@babel/helpers - typeof";return Gt=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Gt(e)}function Kt(e,t){if(Gt(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(Gt(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function qt(e){var t=Kt(e,`string`);return Gt(t)==`symbol`?t:t+``}function Jt(e,t,n){return(t=qt(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Yt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function F(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Yt(Object(n),!0).forEach(function(t){Jt(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Yt(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Xt(e){for(let t of e.textTracks)if(t.kind===`chapters`)return t;return null}function Zt(e){let t=N(e).chapters;return t===void 0?[]:t.all.map(e=>F({start:e.start,end:e.end,title:e.title},e.image===void 0?{}:{image:e.image.url}))}function Qt(e){let t=Xt(e);if(t===null||t.cues===null)return[];let n=[];for(let e of t.cues){let t=e instanceof VTTCue?e.text:``;n.push({start:e.startTime,end:e.endTime,title:t.trim()})}return n.sort((e,t)=>e.start-t.start)}function $t(e,t){let n=Zt(t);return n.length>0?n:Qt(e)}function en(e,t){let n=-1;for(let[r,i]of e.entries())i.start<=t&&(n=r);return n}function tn(e,t){let n=e.media,r=(e,t,n)=>(e.addEventListener(t,n),()=>{e.removeEventListener(t,n)}),i=[],a=()=>void 0,o=()=>{for(let e of i)e();i=[];for(let e of n.textTracks)e.kind===`chapters`&&(e.mode===`disabled`&&(e.mode=`hidden`),i.push(r(e,`cuechange`,t)));for(let e of n.querySelectorAll(`track`))e.kind===`chapters`&&i.push(r(e,`load`,t));t()},s=()=>{a(),a=e.engine?.on(`chapters:changed`,t)??(()=>void 0),t()},c=[r(n.textTracks,`addtrack`,o),r(n.textTracks,`removetrack`,o),r(e,`sourcechange`,s)];return o(),s(),()=>{for(let e of[...c,...i])e();a(),i=[]}}var nn=`dialog[part~=drawer]{box-sizing:border-box;width:100%;max-width:none;height:100%;max-height:none;color:inherit;touch-action:none;background:#00000080;border:0;flex-direction:column;justify-content:flex-end;align-items:center;margin:0;padding:0;display:flex;position:fixed;top:0;bottom:0;left:0;right:0;overflow:hidden}dialog[part~=drawer]::backdrop{background:0 0}dialog[part~=drawer]>*{box-sizing:border-box;width:100%;max-width:30em;max-height:80%;position:static}`;function rn(e,t){let n=e[e.length-1],r=n?.parentNode??null;if(n===void 0||r===null||typeof HTMLDialogElement>`u`||!(`showModal`in HTMLDialogElement.prototype))return null;let i=document.createElement(`dialog`);i.setAttribute(`part`,`drawer`),i.setAttribute(`aria-label`,t.label);let a=document.createElement(`style`);a.textContent=nn,r.insertBefore(i,n.nextSibling),i.append(a,...e);let o=!1;i.addEventListener(`cancel`,e=>{e.preventDefault(),t.dismiss()}),i.addEventListener(`close`,()=>{o||t.dismiss()}),i.addEventListener(`click`,e=>{e.target===i&&t.dismiss()});let s=t=>{let n=t.composedPath();e.some(e=>e.scrollHeight>e.clientHeight&&n.includes(e))||t.preventDefault()};return i.addEventListener(`wheel`,s,{passive:!1}),i.addEventListener(`touchmove`,s,{passive:!1}),i.showModal(),()=>{var t;if(!o){o=!0;for(let n of e)(t=i.parentNode)==null||t.insertBefore(n,i);i.close(),i.remove()}}}var an=.1;function on(e,t){let n=[],r=e=>n.filter(t=>t.start<=e&&e<t.end),i=()=>{let n=r(e.currentTime).find(e=>e.kind===`blocked`);n!==void 0&&(e.currentTime=Math.min(n.end+an,e.duration||1/0),t(`blocked`,n))};return e.addEventListener(`seeking`,i),e.addEventListener(`timeupdate`,i),{get list(){return n},set(e){n=[...e].sort((e,t)=>e.start-t.start),t(`markerschange`,n),i()},within:r}}function sn(e){let t=new Map,n=[];return{get list(){return n},set(r,i){(i.length!==0||t.has(r))&&(i.length===0?t.delete(r):t.set(r,i),n=[...t.values()].flat().sort((e,t)=>e.time-t.time),e(n))}}}function cn(e,t){try{let n=new Intl.DisplayNames(t,{type:`language`,fallback:`none`}).of(e);return n.charAt(0).toUpperCase()+n.slice(1)}catch{return}}var ln={1:`Mono`,2:`Stereo`,6:`5.1`,8:`7.1`};function un(e,t={}){return e&&(/\/JOC$/.test(e)?`Dolby Atmos`:t[e]||ln[e]||e)}function dn(e,t,n=document.documentElement.lang||navigator.language){let r=e.map(([,e,r],i)=>e||r&&(cn(r,n)||r)||`${t||`Track`} ${i+1}`);for(let t=0;t<3;t++){let n=r.map((t,n)=>t+e[n][3]),i=n=>t<2?e[n][4][t]:String(n+1);r=r.map((e,t)=>i(t)&&n.some((e,r)=>r!==t&&e===n[t]&&i(r)!==i(t))?`${e} (${i(t)})`:e)}return e.map(([e,,,t],n)=>[e,r[n],void 0,void 0,t])}function fn(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function I(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){fn(a,r,i,o,s,`next`,e)}function s(e){fn(a,r,i,o,s,`throw`,e)}o(void 0)})}}var pn=new Map,mn=new Set;function hn(e,t){let n=e.toLowerCase();pn.set(n,[...pn.get(n)??[],...t]);for(let e of mn)e()}function gn(e){return mn.add(e),()=>{mn.delete(e)}}function _n(e){let t=e.toLowerCase();if(pn.has(t))return t;let n=t.split(`-`)[0];return pn.has(n)?n:null}function vn(e){let t=pn.get(e)??[];return t.some(e=>typeof e==`function`)?null:Object.assign({},...t)}function yn(e){return bn.apply(this,arguments)}function bn(){return bn=I(function*(e){let t=pn.get(e)??[],n=yield Promise.all(t.map(function(){var e=I(function*(e){if(typeof e!=`function`)return e;let t=yield e();return`default`in t?t.default:t});return function(t){return e.apply(this,arguments)}}()));return pn.set(e,[...n,...(pn.get(e)??[]).slice(t.length)]),vn(e)??Object.assign({},...n)}),bn.apply(this,arguments)}var xn=new Set([`play`,`pause`,`playing`,`waiting`,`timeupdate`,`seeking`,`seeked`,`durationchange`,`ended`,`volumechange`,`ratechange`]),Sn=[`durationchange`,`timeupdate`,`volumechange`];function Cn(e){return typeof e==`boolean`?e:e?.capture===!0}function wn(e,t,n){typeof e==`function`?e.call(t,n):e.handleEvent(n)}function Tn(e,t){let n=Object.getPrototypeOf(e);for(;n!==null;){let e=Object.getOwnPropertyDescriptor(n,t);if(e!==void 0)return typeof e.value==`function`;n=Object.getPrototypeOf(n)}return!1}function En(e){let t=null,n=[],r=new Map,i=e=>t!==null&&typeof e==`string`&&e in t&&!(e in EventTarget.prototype),a=n=>t!==null&&xn.has(n)?t:e,o=(e,t,r)=>n.findIndex(n=>n.type===e&&n.listener===t&&n.capture===r);function s(t,r,i){if(r==null)return;let s=Cn(i);if(o(t,r,s)!==-1)return;let c=r;typeof i==`object`&&i.once===!0&&(c=i=>{let a=o(t,r,s);a!==-1&&n.splice(a,1),wn(r,i.currentTarget??e,i)}),n.push({type:t,listener:r,capture:s,options:i,given:c}),a(t).addEventListener(t,c,i)}function c(e,t,r){if(t==null)return;let i=o(e,t,Cn(r));if(i===-1)return;let[s]=n.splice(i,1);a(e).removeEventListener(e,s.given,r)}function l(e,t,r){let i=n.filter(e=>xn.has(e.type));for(let n of i)e.removeEventListener(n.type,n.given,n.options),t.addEventListener(n.type,n.given,n.options);let a=[...Sn,r?`pause`:`play`];for(let e of a)for(let r of i)r.type===e&&n.includes(r)&&wn(r.given,t,new Event(e))}function u(){for(let t of[...n])t.type===`timeupdate`&&n.includes(t)&&wn(t.given,e,new Event(`timeupdate`))}return{media:new Proxy(e,{get(e,n){if(n===`addEventListener`)return s;if(n===`removeEventListener`)return c;if(i(n)){let e=t[n];return typeof e==`function`?e.bind(t):e}if(n===`currentTime`){let t=Ve(e);if(t!==null)return t}let a=Reflect.get(e,n,e);if(typeof a!=`function`)return a;let o=r.get(n);return o===void 0&&(o=Tn(e,n)&&{of:null,fn:null},r.set(n,o)),o===!1||Object.getOwnPropertyDescriptor(e,n)!==void 0?a:(o.of!==a&&(o.of=a,o.fn=a.bind(e)),o.fn)},set(e,n,r){return i(n)?(t[n]=r,!0):n===`currentTime`&&typeof r==`number`?(Be(e,r),Ve(e)!==null&&u(),!0):Reflect.set(e,n,r,e)}}),attach(n){let r=t??e;t=n,l(r,n,n.paused)},detach(){if(t===null)return;let n=t;t=null,l(n,e,e.paused)}}}var Dn=[`eme-core`,`eme-cenc`,`eme-fairplay`,`eme-wiseplay`],On={dash:()=>a(()=>import(`./dash-CGTVapCb.js`),__vite__mapDeps([9,10,11,12,13,14,15,16,17])),"dash-drm":()=>a(()=>import(`./dash-drm-B0DVhJ9J.js`),__vite__mapDeps([18,10,11,12,13,14,15,16,17,19,20])),dual:()=>a(()=>import(`./dual-DpXthwBb.js`),__vite__mapDeps([21,10,11,12,13,14,15,16,17,22,23])),"dual-drm":()=>a(()=>import(`./dual-drm-B3ySnmy2.js`),__vite__mapDeps([24,10,11,12,13,14,15,16,17,19,20,22,23])),"dual-ts":()=>a(()=>import(`./dual-ts-B1GOJnco.js`),__vite__mapDeps([25,10,11,12,13,14,15,16,17,22,23,26,27,28])),"dual-ts-drm":()=>a(()=>import(`./dual-ts-drm-CXjZi_-i.js`),__vite__mapDeps([29,10,11,12,13,14,15,16,17,19,20,22,23,26,27,28])),full:()=>a(()=>import(`./full-CLksmcNK.js`),__vite__mapDeps([30,11,12,13,14,15,26,27,28,31,10,17,19,20,23])),hls:()=>a(()=>import(`./hls-gVXSmmVj.js`),__vite__mapDeps([32,10,11,12,13,14,15,22,23])),"hls-drm":()=>a(()=>import(`./hls-drm-y6IrDNGv.js`),__vite__mapDeps([33,10,11,12,13,14,15,19,20,22,23])),"hls-ts":()=>a(()=>import(`./hls-ts-BmZkQD19.js`),__vite__mapDeps([34,10,11,12,13,14,15,22,23,26,27,28])),"hls-ts-drm":()=>a(()=>import(`./hls-ts-drm-DV7-zi0w.js`),__vite__mapDeps([35,10,11,12,13,14,15,19,20,22,23,26,27,28])),kernel:()=>a(()=>import(`./kernel-C_PN06m6.js`),__vite__mapDeps([36,10,11,12]))};function kn(e){return An.apply(this,arguments)}function An(){return An=I(function*(e){let t=globalThis.mattebox;if(t?.preset!==void 0)return t.preset;let n=On[e];if(n===void 0)return null;try{return(yield n()).default}catch{return null}}),An.apply(this,arguments)}function jn(){return`setMediaKeys`in HTMLMediaElement.prototype?{}:{without:Dn}}var Mn=`:host{--mbx-surface:#1c1c20;--mbx-text:#f3ede4;--mbx-muted:#aaa49a;--mbx-accent:#e0543c;--mbx-error:#ffb4ab;--mbx-live:#ff4d4d;--mbx-radius:.25em;--mbx-gap:.625em;--mbx-pad:.5em;--mbx-font:system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;background:#000;outline:none;font-size:16px;display:block;position:relative}:host([hidden]){display:none}[part~=stage]{flex-direction:column;justify-content:center;height:100%;display:flex;position:relative}::slotted(video){object-fit:contain;width:100%;min-height:0;max-height:100%;display:block}::slotted(source){display:none}@supports (aspect-ratio:1){::slotted(video){aspect-ratio:auto 16/9}}:host([ended]) ::slotted(mbx-marker-button),:host([error]) ::slotted(:not(video):not(mbx-error-screen):not([persistent])),:host([blocked]) ::slotted(:not(video):not(mbx-error-screen):not([persistent])),:host([controls=none]) ::slotted(:not(video)){display:none}:host(:focus) [part~=stage]{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}:host(:focus:not(:focus-visible)) [part~=stage]{outline:none}[part~=error]{padding:calc(var(--mbx-pad) - var(--mbx-gap) / 2);background:var(--mbx-surface);color:var(--mbx-error);font:400 .8125em / 1.4 var(--mbx-font);flex-wrap:wrap;align-items:center;display:flex}:host(:fullscreen) ::slotted(video){flex:1}:host(:fullscreen) [part~=error]{position:absolute;bottom:0;left:0;right:0}:host(:-webkit-full-screen) ::slotted(video){flex:1}:host(:-webkit-full-screen) [part~=error]{position:absolute;bottom:0;left:0;right:0}[part~=error]>*{margin:calc(var(--mbx-gap) / 2)}[part~=value]{color:var(--mbx-accent)}[part~=captions]{z-index:1;left:0;right:0;bottom:var(--mbx-captions-lift,4%);pointer-events:none;font:500 var(--mbx-captions-size,18px) / 1.3 var(--mbx-font);color:#fff;flex-direction:column;align-items:center;display:flex;position:absolute}[part~=captions][hidden],:host([controls=none]) [part~=captions],:host([error]) [part~=captions],:host([blocked]) [part~=captions]{display:none}[part~=caption]{text-align:center;white-space:pre-line;max-width:80%;margin:0}[part~=caption-text]{-webkit-box-decoration-break:clone;box-decoration-break:clone;background:#0009;border-radius:.15em;padding:.1em .4em}[part~=notice] [part~=caption-text]{font-style:italic}:host([subtitle-background=solid]) [part~=caption-text]{background:#000}:host([subtitle-background=none]) [part~=caption-text]{text-shadow:0 0 .15em #000,0 0 .3em #000;background:0 0}[part~=announcer]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}[part~=button]{font:inherit;color:inherit;border-radius:var(--mbx-radius);background:0 0;border:1px solid;padding:.125em .375em}[hidden]{display:none}:host([focus-ring]){--mbx-focus-ring:solid;--mbx-focus-tooltip:1}:host([tooltips=off]){--mbx-tooltip:none}:host([layout=wide]){font-size:20px}`;function Nn(e,t){let n=k(`div`,`error`),r=k(`span`,`value error-category`),i=k(`span`,`value error-code`),a=k(`button`,`button error-retry`);return a.type=`button`,a.addEventListener(`click`,e),n.append(r,i,a),n.hidden=!0,{root:n,show(e){r.textContent=e.category,i.textContent=e.code,a.textContent=t(),a.hidden=!1,n.hidden=!1},inform(e,t){r.textContent=e,i.textContent=t,a.hidden=!0,n.hidden=!1},clear(){n.hidden=!0}}}var Pn=`mattebox-player`,Fn=`mbx-control-bar`,In=`mbx-spacer`,Ln=`mbx-play-button`,Rn=`mbx-mute-button`,zn=`mbx-volume-slider`,Bn=`mbx-skip-button`,Vn=`mbx-scan-button`,Hn=`mbx-pip-button`,Un=`mbx-airplay-button`,Wn=`mbx-fullscreen-button`,Gn=`mbx-start-button`,Kn=`mbx-marker-button`,qn=`mbx-error-screen`,Jn=`mbx-spinner`,Yn=`mbx-title`,Xn=`mbx-casting`,Zn=`mbx-current-time`,Qn=`mbx-duration`,$n=`mbx-remaining-time`,er=`mbx-seek-bar`,tr=`mbx-live-button`,nr=`mbx-speed-menu`,rr=`mbx-quality-menu`,ir=`mbx-audio-menu`,ar=`mbx-video-menu`,or=`mbx-subtitles-menu`,sr=`mbx-drm-badge`,cr=`mbx-volume`,lr=`mbx-chapters-menu`,ur=`mbx-settings-menu`;function dr(e,t){if(typeof e==`string`)return e;let n=new Map;for(let t of Object.keys(e))n.set(t.toLowerCase(),e[t]);let r=t.toLowerCase();return n.get(r)??n.get(r.split(`-`)[0])??n.get(`en`)??n.values().next().value??``}function fr(e){try{e()}catch(e){setTimeout(()=>{throw e})}}function pr(e,t){let n=new Set,r=null;return{add(i){if(n.has(i))return;n.add(i);let a=r;a!==null&&fr(()=>i.start(a,e)),t()},delete(e){return n.delete(e)?(r!==null&&fr(()=>e.stop()),t(),!0):!1},has:e=>n.has(e),get list(){return[...n]},begin(i){if(r!==null||i!==null){if(r!==null)for(let e of n)fr(()=>e.stop());if(r=i,i!==null)for(let t of n)fr(()=>t.start(i,e));t()}}}}function mr(e){let t=[];for(let n of Array.from(e.children)){let e=n.localName===`mbx-video-track`?n.getAttribute(`src`):null;if(e===null)continue;let r=n.getAttribute(`type`),i=n.getAttribute(`label`),a=n.getAttribute(`srclang`);t.push(F(F(F({url:e,kind:n.getAttribute(`kind`)??`alternative`},r===null?{}:{type:r}),i===null?{}:{label:i}),a===null?{}:{language:a}))}return t}function hr(e,t){return F(F({url:e.url},e.type===void 0?{}:{type:e.type}),t&&e.drm!==void 0?{drm:e.drm}:{})}function gr(e,t,n){let r=()=>{e.removeEventListener(`emptied`,i),t!==null&&Be(e,t),n&&e.play().catch(()=>void 0)},i=()=>{e.removeEventListener(`loadedmetadata`,r)};e.readyState>=1?r():(e.addEventListener(`loadedmetadata`,r,{once:!0}),e.addEventListener(`emptied`,i,{once:!0}))}function _r(e){return e===null?null:{audio:e.tracks.active(`audio`),text:e.tracks.active(`text`)}}function vr(e,t){return e.lang===t.lang&&u(e)===u(t)&&p(e)===p(t)&&e.forced===t.forced}function yr(e,t){if(e===null||t===null)return;let n=()=>{let{available:n}=e.tracks;for(let[r,i]of[[`audio`,t.audio],[`text`,t.text]]){if(i===null){r===`text`&&e.tracks.deselect(`text`);continue}let t=n.find(t=>t.contentType===r&&e.tracks.selectable(t.id)&&vr(t,i));t!==void 0&&e.tracks.select(t.id)}};if(e.tracks.available.length>0){n();return}let r=e.on(`tracks:changed`,()=>{r(),n()})}function br(e){if(e.readyState<2||e.videoWidth===0)return null;let t=document.createElement(`canvas`);t.width=e.videoWidth,t.height=e.videoHeight;let n;try{var r;(r=t.getContext(`2d`))==null||r.drawImage(e,0,0),n=t.toDataURL(`image/jpeg`,.9)}catch{return null}let i=e.getAttribute(`poster`);return e.setAttribute(`poster`,n),()=>{e.getAttribute(`poster`)===n&&(i===null?e.removeAttribute(`poster`):e.setAttribute(`poster`,i))}}function xr(e,t,n){let r=[`playing`,t===null?`loadeddata`:`seeked`],i=()=>{for(let t of r)e.removeEventListener(t,i);n()};for(let t of r)e.addEventListener(t,i)}function Sr(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Cr(e,t){if(e==null)return{};var n,r,i=Sr(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}var wr=[`drm`],Tr=`native-hls`,Er=[`autoplay`,`muted`,`poster`,`crossorigin`,`disablepictureinpicture`],Dr=`license-url`,Or=`language`,kr=`switching`;function Ar(){return jn().without===void 0}function jr(e){let{drm:t}=e;return Cr(e,wr)}var Mr=`certificate-url`,Nr=[`src`,`type`,`preset`,Dr,Mr,`thumbnails`,Tr],Pr=`chapters`,Fr=`controls`,Ir=`playsinline`,Lr=`layout`,Rr=[`compact`,`regular`,`wide`],zr=`seekable`,Br=`drawer`,Vr=480,Hr=320,Ur=1280,Wr=700,Gr=[`play`,`pause`,`ended`,`seeked`,`emptied`,`volumechange`,`loadedmetadata`,`resize`,`playing`,`waiting`,`canplay`],Kr=[`timeupdate`,`progress`,`durationchange`],qr=1e3,Jr=1e3;function Yr(e,t,n){return e||t&&(cn(t,n||void 0)??t)||``}var Xr=[`eme-fairplay`,`eme-cenc`],Zr=`full`,Qr={};(class e extends HTMLElement{static get observedAttributes(){return[...Er,...Nr,Fr,Pr,Ir,Lr,Or,`lang`,zr]}static addLocale(e,...t){hn(e,t)}static define(t){t!==void 0&&(Qr=t),customElements.get(`mattebox-player`)===void 0&&customElements.define(Pn,e)}constructor(e){super(),this.own=e??null,this.focusable=!1,this.track=null,this.given=null,this.list=null,this.tried=``,this.core=null,this.current=null,this.failure=null,this.stop=null,this.reflecting=!1,this.sizes=null,this.fixed=!1,this.started=!1,this.waiting=!1,this.offs=[],this.attached=new Map,this.interruption=null,this.device=null,this.away=!1,this.uncast=null,this.target=null,this.handoff=null,this.frozenLive=!1,this.queue=Promise.resolve(),this.pending=!1,this.original=null,this.version=null,this.switching=!1,this.switched=null,this.held=null,this.words={},this.shown=``,this.wordsEpoch=0,this.unwatch=null,this.slow=void 0,this.due=void 0,this.heardAudio=void 0,this.heardText=void 0,this.offTracks=null,this.node=document.createElement(`video`),this.playback=En(this.node),this.node.controls=!0,this.node.setAttribute(Ir,``);for(let e of Gr)this.playback.media.addEventListener(e,()=>{let t=this.waiting;this.note(e),this.reflect(),this.tell(e,t)});for(let e of Kr)this.playback.media.addEventListener(e,()=>{this.due===void 0&&(this.due=setTimeout(()=>{this.due=void 0,this.place()},qr))});let t=this.node;for(let e of[t.audioTracks,t.textTracks])e?.addEventListener(`change`,()=>{this.tracks()});this.node.addEventListener(`playing`,()=>{this.failure=null,this.reflect()}),this.node.addEventListener(`play`,()=>{this.away&&this.node.pause()}),this.node.addEventListener(`webkitcurrentplaybacktargetiswirelesschanged`,()=>{if(this.device!==null)return;let e=this.node.webkitCurrentPlaybackTargetIsWireless===!0;this.aim(e?{kind:`airplay`,name:``}:null)}),this.marks=on(this.playback.media,(e,t)=>this.emit(e,t)),this.breakMarks=mt(e=>this.emit(`breakschange`,e)),this.spotMarks=sn(e=>this.emit(`spotschange`,e)),this.tracking=pr(this,()=>this.emit(`trackerschange`,this.tracking.list)),this.stage=document.createElement(`div`),this.stage.setAttribute(`part`,`stage`);let n=document.createElement(`slot`);n.addEventListener(`slotchange`,()=>{this.current===null&&JSON.stringify(this.wanted())!==this.tried&&this.reload()}),this.layer=Mt(this,this.node,e=>this.emit(`captionschange`,e)),this.unlayer=null,this.stage.append(this.layer.root,n),this.surface=Nn(()=>{this.retry()},()=>this.words.retry??`Retry`),this.voice=pt(this,e=>this.words[e]);let r=this.attachShadow({mode:`open`}),i=document.createElement(`style`);i.textContent=Mn,r.append(i,this.stage,this.surface.root,this.voice.root)}get media(){return this.playback.media}get chapters(){return $t(this.node,this.engine)}get markers(){return this.marks}get breaks(){return this.breakMarks}get spots(){return this.spotMarks}get captions(){return this.layer.captions}get sources(){return this.list}set sources(e){this.list=e,this.marks.list.length>0&&this.marks.set([]),this.interruption=null,this.unblock(),this.reload()}get language(){return this.getAttribute(Or)??``}set language(e){e===``?this.removeAttribute(Or):this.setAttribute(Or,e)}get locale(){return this.shown}message(e){return this.words[e]}drawer(e,t){if(this.getAttribute(Lr)!==`compact`)return null;let n=e[0]?.getRootNode(),r=(n instanceof ShadowRoot?n.host:null)?.getAttribute(Br)??this.getAttribute(Br);return r===null||r===`off`?null:rn(e,t)}watchLanguage(){let e=gn(()=>{this.relocale()}),t=new MutationObserver(()=>{this.relocale()});t.observe(document.documentElement,{attributes:!0,attributeFilter:[`lang`]}),this.unwatch=()=>{e(),t.disconnect()},this.relocale()}relocale(){let e=this.getAttribute(Or)??this.closest(`[lang]`)?.getAttribute(`lang`)??``,t=++this.wordsEpoch,n=n=>{t===this.wordsEpoch&&(this.shown=e,this.words=n,this.showBlock(),this.emit(`localechange`,e))},r=_n(e);if(r===null){n({});return}let i=vn(r);i===null?yn(r).then(n,()=>void 0):n(i)}retry(){let e=this.version===null?this.switched:hr(this.version,Ar());e===null?this.reload():this.swap(e,null,!1,null,!1)}switchSource(e){let t=this.playback.media,n=Number.isFinite(t.duration)?t.currentTime:null,r=!t.paused,i=_r(this.current?.engine??null),a=Ar()?e:jr(e),o=this.version;this.original=a,this.switched=a,this.version=null,o!==null&&this.emit(`videosourcechange`,null),this.swap(a,n,r,i,!0)}interrupt(e){var t=this;let n=this.playback.media;return this.interruption??={at:Number.isFinite(n.duration)?n.currentTime:null,playing:!n.paused,had:_r(this.current?.engine??null)},this.queued(I(function*(){let n=yield t.ensure();yield n.interrupt(e),t.current=n.session,t.away?t.hand(e,null,!0,!1):t.node.play().catch(()=>void 0)}))}resume(e={}){var t=this;let n=this.interruption;if(n===null)return Promise.resolve();this.interruption=null;let r=e.at===void 0?n.at:e.at,i=e.playing??n.playing;return this.queued(I(function*(){let e=yield t.ensure();yield e.resume(r??void 0),t.current=e.session,yr(t.current?.engine??null,n.had);let a=t.current;t.device!==null&&a!==null?t.hand(a.source,r,i,!0):i&&t.node.play().catch(()=>void 0)}))}get interrupted(){return this.interruption!==null}queued(e){return new Promise((t,n)=>{this.enqueue(()=>e().then(t,n))})}get videoSources(){return this.original?.videoTracks??[]}get projection(){var e;if(this.version!==null)return null;let t=this.original?.projection;if(t!==void 0)return t;let n=(e=this.current)==null||(e=e.engine)==null?void 0:e.tracks.active(`video`);for(let e of n?.renditions??[])if(e.projection!==void 0)return e.projection;return null}get framePacking(){var e;if(this.version!==null)return null;let t=this.original?.framePacking;if(t!==void 0)return t;let n=(e=this.current)==null||(e=e.engine)==null?void 0:e.tracks.active(`video`);for(let e of n?.renditions??[])if(e.framePacking!==void 0)return e.framePacking;return null}get videoSource(){return this.version}selectVideoSource(e){let t=this.original;if(t===null||e===this.version||e!==null&&t.videoTracks?.includes(e)!==!0)return;let n=this.playback.media,r=Number.isFinite(n.duration)?n.currentTime:null,i=!n.paused,a=_r(this.current?.engine??null);this.version=e,this.emit(`videosourcechange`,e),this.swap(e===null?t:hr(e,Ar()),r,i,a,!0)}swap(e,t,n,r,i){var a=this,o;let s=this.node;(o=this.held)==null||o.call(this);let c=null;if(i){let e=br(s),t=()=>{e?.(),this.held===t&&(this.held=null,this.removeAttribute(kr),this.reflect())};this.held=t,this.setAttribute(kr,n?`playing`:`paused`),c=t}this.enqueue(I(function*(){let i=yield a.ensure();a.switching=!0,a.away&&(a.handoff={at:t,playing:n});try{yield i.load([e])}catch{c?.();return}finally{a.switching=!1}a.away?c?.():(gr(s,t,n),c!==null&&xr(s,t,c)),yr(a.current?.engine??null,r)}))}get casting(){return this.target}cast(e,t={}){var n;(n=this.uncast)==null||n.call(this),this.device=e,this.aim(e.target);let r=this.current;this.interruption!==null||(t.adopted===!0||r===null?(this.freeze(),this.away=!0,this.playback.attach(e.media)):this.hand(r.source,this.position(),!this.node.paused,!0));let i=()=>{var t;if(this.device!==e)return;let n=e.media.currentTime,r=!e.media.paused,i=this.away;this.device=null,this.away=!1,this.uncast=null,this.playback.detach(),this.aim(null),i&&((t=this.current)==null||(t=t.engine)==null||t.resume(),this.current!==null&&!this.frozenLive&&Number.isFinite(n)&&Be(this.node,n),r&&this.node.play().catch(()=>void 0))};return this.uncast=i,i}position(){let e=this.node,t=this.current?.engine??null,n=P(t);if(n!==void 0){if(n.atEdge)return null;let r=t===null?null:Nt(t).pdt?.toWallClock(e.currentTime)??null;return r===null?null:{date:r}}return Number.isFinite(e.duration)?e.currentTime:null}freeze(){let e=this.current?.engine??null;this.frozenLive=P(e)!==void 0,this.node.pause(),e?.suspend()}hand(e,t,n,r){let i=this.device;if(i===null)return;this.freeze(),this.away||(this.away=!0,this.playback.attach(i.media));let a={};if(r)for(let e of this.attached.keys()){let t=e.remoteData?.call(e,this);t!==void 0&&(a[e.name]=t)}let o=r?this.getAttribute(Pr):null,s=r?this.getAttribute(`thumbnails`):null,c=F(F(F({programme:r?this.programme:null,at:t,playing:n,live:this.frozenLive,markers:r?this.marks.list:[]},o===null?{}:{chapters:o}),s===null?{}:{thumbnails:s}),{},{textTracks:r?this.textFiles():[],addons:a});i.load(e,c).catch(()=>{this.device===i&&this.report({category:`remote`,code:`REMOTE_LOAD_FAILED`,fatal:!1,recoverable:!0,handler:this.current?.handler??null})})}textFiles(){let e=[];for(let t of Array.from(this.node.querySelectorAll(`track[src]`)))(t.kind===`subtitles`||t.kind===`captions`)&&e.push({url:t.src,kind:t.kind,label:t.label,language:t.srclang});return e}aim(e){(this.target!==null||e!==null)&&(this.target=e,e===null?this.removeAttribute(`casting`):this.setAttribute(`casting`,e.kind),this.emit(`castingchange`,e))}get player(){return this.core}get engine(){return this.current?.engine??null}get error(){return this.failure}block(e){this.refuse(e),this.enqueue(()=>this.teardown())}refuse(e){this.stop=e,this.node.pause(),clearTimeout(this.slow);let[t,n]=this.blockWords(e);this.querySelector(`mbx-error-screen`)===null&&this.voice.tell(n===``?t:`${t}. ${n}`),this.showBlock(),this.reflect(),this.emit(`blockchange`,e)}unblock(){this.stop!==null&&(this.stop=null,this.surface.clear(),this.reflect(),this.emit(`blockchange`,null))}get blocked(){return this.stop}get programme(){return this.core?.programme??null}get trackers(){return this.tracking}programmed(e){let t=e?.metadata;t?.markers!==void 0&&this.marks.set(t.markers),this.hasAttribute(`poster`)||(t?.poster===void 0?this.node.removeAttribute(`poster`):this.node.poster=t.poster),e?.block!==void 0&&this.refuse(e.block),this.emit(`programmechange`,e),this.tracking.begin(e)}blockWords(e){return[e.title===void 0?this.words.blocked??`Not available`:dr(e.title,this.shown),e.message===void 0?``:dr(e.message,this.shown)]}showBlock(){if(this.stop===null||this.getAttribute(Fr)===`custom`)return;let[e,t]=this.blockWords(this.stop);this.surface.inform(e,t)}connectedCallback(){this.node.parentNode!==this&&this.prepend(this.node);for(let e of Er)this.forward(e);this.reflect(),typeof ResizeObserver<`u`&&(this.sizes=new ResizeObserver(()=>{this.measure()}),this.sizes.observe(this)),this.measure(),this.unlayer=this.layer.watch(),this.watchLanguage(),this.attachAddons(),this.reload()}attachAddons(){for(let e of this.options.addons??[])this.attached.has(e)||this.attached.set(e,e.attach?.call(e,this))}measure(){if(this.fixed)return;let e=this.clientWidth,t=this.clientHeight;if(e===0||t===0)return;let n=e<Vr||t<Hr?`compact`:e>=Ur&&t>=Wr?`wide`:`regular`;this.getAttribute(Lr)!==n&&(this.reflecting=!0,this.setAttribute(Lr,n),this.reflecting=!1,this.emit(`layoutchange`,n))}note(e){e===`playing`?(this.started||this.tracks(),this.started=!0,this.waiting=!1):e===`waiting`?this.waiting=!0:e===`canplay`||e===`pause`&&this.away?this.waiting=!1:e===`emptied`&&(this.held===null&&(this.started=!1),this.waiting=!1,this.heardAudio=void 0,this.heardText=void 0)}tell(e,t){e===`play`&&this.held===null&&this.voice.say(`playing`,`saidPlaying`,`Playing`),e===`pause`&&!this.playback.media.ended&&this.held===null&&this.voice.say(`paused`,`saidPaused`,`Paused`),this.waiting!==t&&(clearTimeout(this.slow),this.waiting&&(this.slow=setTimeout(()=>{this.voice.say(`loading`,`loading`,`Loading`)},Jr)))}tracks(){let e=this.current?.engine??null,t,n;if(e!==null){let r=e.tracks.active(`audio`),i=e.tracks.active(`text`);t=r===null?``:Yr(r.name,r.lang,this.locale),n=i===null||i.forced===!0?null:Yr(i.name,i.lang,this.locale)}else{let e=this.node,r=Array.from(e.audioTracks??[]).find(e=>e.enabled),i=Array.from(this.node.textTracks).find(e=>(e.kind===`subtitles`||e.kind===`captions`)&&e.mode===`showing`);t=r===void 0?``:Yr(r.label,r.language,this.locale),n=i===void 0?null:Yr(i.label,i.language,this.locale)}let{heardAudio:r,heardText:i}=this;this.heardAudio=t,this.heardText=n,this.started&&(r!==void 0&&t!==r&&this.voice.say(`audio`,`saidAudio`,`Audio: {track}`,t),i!==void 0&&n!==i&&(n===null?this.voice.say(`subtitles-off`,`saidSubtitlesOff`,`Subtitles off`):this.voice.say(`subtitles`,`saidSubtitles`,`Subtitles: {track}`,n)))}reflect(){let e=this.playback.media;this.reflecting=!0;let t=this.getAttribute(kr),n=t===null?e.paused:t===`paused`;this.toggleAttribute(`paused`,n),this.toggleAttribute(`playing`,!n),this.toggleAttribute(`ended`,e.ended),this.toggleAttribute(`muted`,e.muted),this.toggleAttribute(`audio`,this.audio());let r=this.projection;r===null?this.removeAttribute(`projection`):this.setAttribute(`projection`,r);let i=this.framePacking;i===null?this.removeAttribute(`frame-packing`):this.setAttribute(`frame-packing`,i),this.toggleAttribute(`started`,this.started),this.toggleAttribute(`waiting`,this.waiting),this.toggleAttribute(`error`,this.failure!==null),this.toggleAttribute(`blocked`,this.stop!==null),this.reflecting=!1,this.place()}place(){let e=this.playback.media,t=1,n=1;if(P(this.engine)===void 0||this.hasAttribute(zr)){let r=Vt(e,this.engine),i=e.currentTime;t=n=j(i,r);for(let a of Ft(e.buffered))a.start<=i&&i<=a.end&&(n=Math.max(t,j(a.end,r)))}for(let[e,r]of[[`--mbx-progress`,t],[`--mbx-buffered`,n]]){let t=String(Math.round(r*1e3)/1e3);this.style.getPropertyValue(e)!==t&&this.style.setProperty(e,t)}}audio(){let e=this.node;if(e.readyState>=HTMLMediaElement.HAVE_METADATA)return e.videoWidth===0&&e.videoHeight===0;let t=this.getAttribute(`src`);return(this.getAttribute(`type`)??(t===null?void 0:Je(t)))?.startsWith(`audio/`)===!0}disconnectedCallback(){var e,t,n;(e=this.sizes)==null||e.disconnect(),this.sizes=null,(t=this.unlayer)==null||t.call(this),this.unlayer=null,(n=this.unwatch)==null||n.call(this),this.unwatch=null,queueMicrotask(()=>{if(!this.isConnected){for(let e of this.attached.values())e?.();this.attached.clear(),this.enqueue(()=>this.teardown())}})}attributeChangedCallback(e){if(e===zr)this.place();else if(e===Or||e===`lang`)this.relocale();else if(Er.includes(e))this.reflecting||this.forward(e);else if(e===Fr)this.mode();else if(e===Pr)this.chaptersAttribute();else if(e===Lr){if(this.reflecting)return;let e=this.getAttribute(Lr);this.fixed=e!==null&&Rr.includes(e),this.fixed?this.emit(`layoutchange`,e):this.measure()}else e===Ir?this.node.toggleAttribute(Ir,this.getAttribute(Ir)!==`false`):(e===`preset`&&this.enqueue(()=>this.discard()),(e===`src`||e===`type`)&&this.toggleAttribute(`audio`,this.audio()),e===`src`&&this.marks.list.length>0&&this.marks.set([]),e===`src`&&(this.interruption=null),e===`src`&&this.unblock(),this.reload())}mode(){let e=this.getAttribute(Fr),t=e===`custom`;this.node.controls=!t&&e!==`none`,t?this.surface.clear():this.showBlock(),t?this.hasAttribute(`tabindex`)||(this.tabIndex=0,this.focusable=!0):(this.focusable&&this.removeAttribute(`tabindex`),this.focusable=!1)}chaptersAttribute(){let e=this.getAttribute(Pr),t=this.current?.engine??null,n=t===null?void 0:Nt(t).chapters;if(n!==void 0){var r;if((r=this.track)==null||r.remove(),this.track=null,e===this.given)return;this.given=e,e===null?n.set([]):n.load(e).catch(()=>void 0);return}if(e===null){var i;(i=this.track)==null||i.remove(),this.track=null;return}let a=this.track;if(a!==null&&a.parentNode===this.node&&a.getAttribute(`src`)===e)return;a?.remove();let o=document.createElement(`track`);o.kind=`chapters`,o.src=e,this.track=o,this.node.append(o),o.track.mode=`hidden`}forward(e){let t=this.getAttribute(e);t===null?this.node.removeAttribute(e):this.node.setAttribute(e,t),e===`muted`&&(this.node.muted=t!==null)}enqueue(e){this.queue=this.queue.then(e,e).catch(()=>void 0)}reload(){this.pending||(this.pending=!0,this.enqueue(()=>(this.pending=!1,this.run())))}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}report(e){e.fatal&&(this.failure=e,clearTimeout(this.slow),this.querySelector(`mbx-error-screen`)===null&&this.voice.say(`error`,`playbackFailed`,`Playback failed`),this.getAttribute(Fr)!==`custom`&&this.surface.show(e),this.reflect()),this.emit(`error`,e)}run(){var e=this;return I(function*(){if(e.unmount(),e.hasAttribute(`poster`)||e.node.removeAttribute(`poster`),!e.isConnected)return;let t=e.wanted();if(e.tried=JSON.stringify(t),t.length===0)return;let n=yield e.ensure();e.failure=null,e.surface.clear(),e.reflect();try{yield n.load(t)}catch{return}e.isConnected||(yield n.unload())})()}wanted(){let e=mr(this),t=e.length===0?{}:{videoTracks:e},n=this.getAttribute(`src`);if(n!==null){let e=this.getAttribute(`type`);return[F(F({url:n},e===null?{}:{type:e}),t)]}let r=Ar();if(this.list!==null)return r?this.list:this.list.map(e=>`url`in e?jr(e):e);let i=[];for(let e of Array.from(this.children)){let n=e.localName===`source`?e.getAttribute(`src`):null;if(n===null)continue;let a=e.getAttribute(`type`),o=e.getAttribute(Dr),s=e.getAttribute(Mr);i.push(F(F(F({url:n},a===null?{}:{type:a}),t),!r||o===null&&s===null?{}:{drm:F(F({},o===null?{}:{licenseUrl:o}),s===null?{}:{certificateUrl:s})}))}return i}adopt(e){var t;this.given=null,this.configure(e);let n=(t=this.core)==null||(t=t.programme)==null||(t=t.metadata)==null?void 0:t.chapters;if(n!==void 0&&e.engine!==null&&this.getAttribute(Pr)===null){var r;(r=Nt(e.engine).chapters)==null||r.set(n)}this.chaptersAttribute()}ensure(){var e=this;return I(function*(){if(e.core!==null)return e.core;let t=e.options.connectors,n=lt(e.node,F({handlers:yield e.chain()},t===void 0?{}:{connectors:t}));return e.offs.push(n.on(`programme`,t=>{e.programmed(t)}),n.on(`sourcechange`,t=>{var n,r;if(e.current=t,!e.switching){var i;let n=e.version;e.original=t?.source??null,e.switched=null,e.version=null,(i=e.held)==null||i.call(e),n!==null&&e.emit(`videosourcechange`,null)}(n=e.offTracks)==null||n.call(e),e.offTracks=(t==null||(r=t.engine)==null?void 0:r.on(`tracks:selected`,()=>e.tracks()))??null,t!==null&&e.isConnected&&e.adopt(t);let a=e.handoff;e.handoff=null,t!==null&&e.away&&e.hand(t.source,a?.at??t.source.start??null,a?.playing??!0,!0),e.emit(`sourcechange`,t)}),n.on(`error`,t=>{e.report(t)})),e.core=n,n})()}needsEngine(){if((this.options.addons??[]).some(e=>e.engine===!0))return!0;for(let e of this.querySelectorAll(`*`))if(e.needsEngine===!0)return!0;return!1}get options(){return this.own??Qr}chain(){var e=this;return I(function*(){if(e.options.handlers!==void 0)return e.options.handlers;let t=e.options.config===void 0?{}:{config:e.options.config},n=t=>Ke({prefer:(t,n)=>{let r=e.getAttribute(Tr);return r===`off`||r!==`on`&&e.needsEngine()?!1:Ge(t,n)},drm:()=>e.drm(t)});e.isConnected&&e.attachAddons();let r=(e.options.addons??[]).flatMap(e=>e.stages?.call(e)??[]);if(e.options.stages!==void 0){let i=e.options.stages,a=[...i,...r.filter(e=>!i.some(t=>t.name===e.name))];return[Ie(F({stages:a},t)),n(()=>a)]}let i=e.getAttribute(`preset`)??Zr,a=yield kn(i);if(a===null)return e.report({category:`config`,code:`CONFIG_INVALID`,fatal:!0,recoverable:!1,handler:null,context:{preset:i}}),[Ke()];let o=r.length===0?{}:{stages:r};return[Ie(F(F(F({preset:a},o),t),jn())),n(()=>a.stages())]})()}drm(e){if(jn().without!==void 0)return;let t=e().filter(e=>Xr.includes(e.name)),n=this.getAttribute(Dr),r=this.getAttribute(Mr),i=this.options.drm;if(t.length!==0||n!==null||i!==void 0)return F(F(F({keySystems:t},i),n===null?{}:{licenseUrl:n}),r===null?{}:{certificateUrl:r})}configure(e){var t;let n=e.engine;if(n===null)return;let r=Nt(n),i=e.source.drm,a=this.getAttribute(Dr);a!==null&&i?.licenseUrl===void 0&&((t=r.drm)==null||t.setLicenseUrl(a));let o=this.getAttribute(Mr);if(o!==null&&i?.certificateUrl===void 0){var s;(s=r.drm)==null||s.setCertificateUrl(o)}let c=this.getAttribute(`thumbnails`);c!==null&&r.thumbnails!==void 0&&r.thumbnails.load(c).catch(()=>void 0)}unmount(){this.current=null}teardown(){var e=this;return I(function*(){e.unmount(),e.core!==null&&(yield e.core.unload())})()}discard(){var e=this;return I(function*(){yield e.teardown();for(let t of e.offs)t();e.offs=[],e.core=null})()}}).define();var $r=`webkitcurrentplaybacktargetiswirelesschanged`;function ei(e){let t=e;return`WebKitPlaybackTargetAvailabilityEvent`in globalThis&&typeof t.webkitShowPlaybackTargetPicker==`function`?{supported:!0,offered:()=>e.disableRemotePlayback!==!0,active:()=>t.webkitCurrentPlaybackTargetIsWireless===!0,show(){var e;(e=t.webkitShowPlaybackTargetPicker)==null||e.call(t)},watch(t){return e.addEventListener($r,t),()=>{e.removeEventListener($r,t)}}}:{supported:!1,offered:()=>!1,active:()=>!1,show(){},watch:()=>()=>{}}}var ti={play:`M9 5L26 16L9 27z`,pause:`M8 6h5.5v20h-5.5zM18.5 6h5.5v20h-5.5z`,replay:`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8z`,mute:`M4 12L9 12L16 6L16 26L9 20L4 20zM24 17.77L20.99 20.77L19.23 19.01L22.23 16L19.23 12.99L20.99 11.23L24 14.23L27.01 11.23L28.77 12.99L25.77 16L28.77 19.01L27.01 20.77z`,"volume-low":`M4 12L9 12L16 6L16 26L9 20L4 20zM21.13 10.87A7.25 7.25 0 0 1 21.13 21.13L19.36 19.36A4.75 4.75 0 0 0 19.36 12.64z`,"volume-high":`M4 12L9 12L16 6L16 26L9 20L4 20zM21.13 10.87A7.25 7.25 0 0 1 21.13 21.13L19.36 19.36A4.75 4.75 0 0 0 19.36 12.64zM24.31 7.69A11.75 11.75 0 0 1 24.31 24.31L22.54 22.54A9.25 9.25 0 0 0 22.54 9.46z`,fullscreen:`M5 5L14 5L11 8L8 8L8 11L5 14zM18 5L27 5L27 14L24 11L24 8L21 8zM5 18L8 21L8 24L11 24L14 27L5 27zM27 18L27 27L18 27L21 24L24 24L24 21z`,"fullscreen-exit":`M13 4L13 13L4 13L7 10L10 10L10 7zM19 4L22 7L22 10L25 10L28 13L19 13zM4 19L13 19L13 28L10 25L10 22L7 22zM19 19L28 19L25 22L22 22L22 25L19 28z`,quality:`M5 22L10 18.1L10 27L5 27zM13.5 15.4L18.5 11.6L18.5 27L13.5 27zM22 8.9L27 5L27 27L22 27z`,audio:`M4.75 13h2.5v6h-2.5zM9.75 9h2.5v14h-2.5zM14.75 5h2.5v22h-2.5zM19.75 10.5h2.5v11h-2.5zM24.75 13.5h2.5v5h-2.5z`,video:`M4 9h16v14H4zM6.5 11.5h11v9h-11zM21 14l7-4v12l-7-4z`,subtitles:`M4 6h20l4 4v16H4zM6.5 8.5H22.96L25.5 11.04V23.5H6.5zM9 14h8v2.5h-8zM19 14h4v2.5h-4zM9 18.5h4v2.5h-4zM15 18.5h8v2.5h-8z`,"subtitles-on":`M4 6h20l4 4v16H4zM9 14h8v2.5h-8zM19 14h4v2.5h-4zM9 18.5h4v2.5h-4zM15 18.5h8v2.5h-8z`,"lock-closed":`M7 14h18v13H7zM14.75 18.5v4.5h2.5v-4.5zM9.75 14V11A6.25 6.25 0 0 1 22.25 11V14H19.75V11A3.75 3.75 0 0 0 12.25 11V14z`,"seek-backward":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8z`,"seek-forward":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5z`,"seek-backward-5":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM13 13.5h6v2h-6zM13 15.5h2v0.5h-2zM13 16h6v2h-6zM17 18h2v0.5h-2zM13 18.5h6v2h-6z`,"seek-forward-5":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM13 13.5h6v2h-6zM13 15.5h2v0.5h-2zM13 16h6v2h-6zM17 18h2v0.5h-2zM13 18.5h6v2h-6z`,"seek-backward-10":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM11.5 13.5h2.2v7h-2.2zM15.5 13.5h5.5v7h-5.5zM17.6 15.6v2.8h1.3v-2.8z`,"seek-forward-10":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM11.5 13.5h2.2v7h-2.2zM15.5 13.5h5.5v7h-5.5zM17.6 15.6v2.8h1.3v-2.8z`,"seek-backward-15":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM10.5 13.5h2.2v7h-2.2zM14.7 13.5h5.8v2h-5.8zM14.7 15.5h2v0.5h-2zM14.7 16h5.8v2h-5.8zM18.5 18h2v0.5h-2zM14.7 18.5h5.8v2h-5.8z`,"seek-forward-15":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM10.5 13.5h2.2v7h-2.2zM14.7 13.5h5.8v2h-5.8zM14.7 15.5h2v0.5h-2zM14.7 16h5.8v2h-5.8zM18.5 18h2v0.5h-2zM14.7 18.5h5.8v2h-5.8z`,"seek-backward-30":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM13 13.5h2v7h-2zM10 13.5h3v2h-3zM11 16h2v2h-2zM10 18.5h3v2h-3zM16.5 13.5h5.5v7h-5.5zM18.6 15.6v2.8h1.3v-2.8z`,"seek-forward-30":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM13 13.5h2v7h-2zM10 13.5h3v2h-3zM11 16h2v2h-2zM10 18.5h3v2h-3zM16.5 13.5h5.5v7h-5.5zM18.6 15.6v2.8h1.3v-2.8z`,"playback-speed":`M7.69 26.31A11.75 11.75 0 1 1 24.31 26.31L22.54 24.54A9.25 9.25 0 1 0 9.46 24.54zM16.41 20.31L21.14 11.87L13.66 17.99z`,"picture-in-picture":`M4 6h24v20H4zM6.5 8.5v15h19v-15zM15 15h8v6h-8z`,"picture-in-picture-exit":`M4 6h24v20H4zM6.5 8.5v15h19v-15zM9.5 11.5L16 11.5L9.5 18zM13.63 13.87L19.29 19.52L17.52 21.29L11.87 15.63z`,airplay:`M4 6H28V23.25H23V20.75H25.5V8.5H6.5V20.75H9V23.25H4zM16 17.5L23.5 27L8.5 27z`,"airplay-active":`M4 6H28V23.25H22.1L16 15.5L9.9 23.25H4zM16 17.5L23.5 27L8.5 27z`,cast:`M4 6H28V26H17.5V23.5H25.5V8.5H6.5V12H4zM4 22.5A3.5 3.5 0 0 1 7.5 26H4zM4 16A10 10 0 0 1 14 26H11.5A7.5 7.5 0 0 0 4 18.5z`,chapters:`M5 6.5h4v4h-4zM12 7.25h15v2.5h-15zM5 14h4v4h-4zM12 14.75h15v2.5h-15zM5 21.5h4v4h-4zM12 22.25h15v2.5h-15z`,"fast-forward":`M4 7L15 16L4 25zM16 7L27 16L16 25z`,"fast-backward":`M28 7L17 16L28 25zM16 7L5 16L16 25z`,"audio-description":`M1.5 23L4.8 9h2.6L10.7 23H8.4l-.75-3.2H4.55L3.8 23zM5.1 17.4h2L6.1 12.9zM12.2 9h2.8a7 7 0 0 1 0 14h-2.8zM14.6 11.4v9.2h.4a4.6 4.6 0 0 0 0-9.2zM24.2 9.96A9.4 9.4 0 0 1 24.2 22.04L22.82 20.89A7.6 7.6 0 0 0 22.82 11.11zM27.11 7.52A13.2 13.2 0 0 1 27.11 24.48L25.73 23.33A11.4 11.4 0 0 0 25.73 8.67z`,sdh:`M9.7 13.2L10.3 10.4L11.6 8.5L13.6 7.2L16 6.8L18.7 7.3L20.8 8.6L22.2 10.6L22.7 13L22.5 14.9L21.8 16.3L20.8 17.5L19.6 18.7L18.5 19.9L17.9 21.3L17.5 22.5L17.1 23.5L16.7 24.5L16 25.2L15.2 25.6L14.3 25.7L13.3 25.6L12.6 25.1L12 24.4L11.7 23.4L9.3 24.2L9.8 25.7L10.9 27L12.5 27.9L14.3 28.3L16 28L17.6 27.2L18.7 26L19.5 24.5L19.8 23.3L20.2 22.2L20.6 21.3L21.4 20.3L22.6 19.2L23.9 17.7L24.9 15.7L25.3 13L24.6 9.5L22.6 6.7L19.6 4.9L16 4.2L12.7 4.9L9.9 6.6L7.9 9.4L7.3 12.8zM13.7 13.2L13.9 12.1L14.4 11.4L15.1 10.9L16 10.8L16.9 10.9L17.6 11.4L18.1 12.1L18.3 13.2L20.7 12.8L20.4 11.1L19.4 9.6L17.9 8.6L16 8.2L14.1 8.6L12.6 9.6L11.6 11.1L11.3 12.8z`,"closed-captions":`M14.24 20.24A6 6 0 1 1 14.24 11.76L12.47 13.53A3.5 3.5 0 1 0 12.47 18.47zM26.24 20.24A6 6 0 1 1 26.24 11.76L24.47 13.53A3.5 3.5 0 1 0 24.47 18.47z`,"text-size":`M2.5 23L5.9 13L8.1 13L11.5 23zM7 16.53L7.64 18.4L6.36 18.4zM5.65 20.5L8.35 20.5L9.2 23L4.8 23zM12.5 23L19.5 6L22.5 6L29.5 23zM21 9.64L23.45 15.6L18.55 15.6zM17.48 18.2L24.52 18.2L26.5 23L15.5 23z`,"text-background":`M4 6h24v20h-24zM9 22.5L14.6 9.5L17.4 9.5L23 22.5zM16 12.75L17.66 16.6L14.34 16.6zM13.35 18.9L18.65 18.9L20.2 22.5L11.8 22.5z`,settings:`M13.92 6.99L14.15 3.64L17.85 3.64L18.08 6.99L20.9 8.16L23.44 5.95L26.05 8.56L23.84 11.1L25.01 13.92L28.36 14.15L28.36 17.85L25.01 18.08L23.84 20.9L26.05 23.44L23.44 26.05L20.9 23.84L18.08 25.01L17.85 28.36L14.15 28.36L13.92 25.01L11.1 23.84L8.56 26.05L5.95 23.44L8.16 20.9L6.99 18.08L3.64 17.85L3.64 14.15L6.99 13.92L8.16 11.1L5.95 8.56L8.56 5.95L11.1 8.16zM16 11.75A4.25 4.25 0 1 1 16 20.25A4.25 4.25 0 1 1 16 11.75z`,"data-saver":`M5 22L10 18.1V27H5zM13.5 15.4L18.5 11.6V27H13.5zM22 8.9L27 5V27H22zM23.5 9.63V25.5H25.5V8.07z`,hd:`M3 9h2.5v5.75h5V9h2.5v14h-2.5v-5.75h-5V23h-2.5zM16 9h6a7 7 0 0 1 0 14h-6zM18.5 11.5v9h3.5a4.5 4.5 0 0 0 0-9z`,"4k":`M9.2 9H12V17H14V19.5H12V23H9.5V19.5H3V17.1zM9.5 12.9V17H6.4zM17 9h2.5v5.9L25 9h3.3L22.6 15.2L28.6 23h-3.2L20.8 17L19.5 18.4V23H17z`,"8k":`M6 9h6l2 2v4l-1 1l1 1v4l-2 2h-6l-2-2v-4l1-1l-1-1V11zM6.5 11.5v3.25h5v-3.25zM6.5 17.25v3.25h5v-3.25zM17 9h2.5v5.9L25 9h3.3L22.6 15.2L28.6 23h-3.2L20.8 17L19.5 18.4V23H17z`,"fps-50":`M5 9h9v2.5h-6.5v3.25h5l2 2v4.25l-2 2h-6l-2-2v-1.5h2.5v1h5v-3.25h-7zM19.5 9h6l2 2v10l-2 2h-6l-2-2V11zM20 11.5v9h5v-9z`,"fps-60":`M6.5 9h7v2.5h-6.5v3.25h5.5l2 2v4.25l-2 2h-6l-2-2V11zM7 17.25v3.25h5v-3.25zM19.5 9h6l2 2v10l-2 2h-6l-2-2V11zM20 11.5v9h5v-9z`,hdr:`M1.2 9h2.2v5.9h4V9h2.2v14h-2.2v-5.9h-4V23h-2.2zM11.8 9h4.2a4.2 4.2 0 0 1 4.2 4.2v5.6a4.2 4.2 0 0 1-4.2 4.2h-4.2zM14 11.2v9.6h2a2 2 0 0 0 2-2v-5.6a2 2 0 0 0-2-2zM22.4 9H26.7a4.1 4.1 0 0 1 1.7 7.83L31 23h-2.5L26.1 17.2H24.6V23h-2.2zM24.6 11.2v3.8H26.7a1.9 1.9 0 0 0 0-3.8z`},ni=`http://www.w3.org/2000/svg`;function L(e){let t=document.createElementNS(ni,`svg`);t.setAttribute(`viewBox`,`0 0 32 32`),t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`part`,`icon`);let n=document.createElementNS(ni,`path`);return n.setAttribute(`fill-rule`,`evenodd`),n.setAttribute(`d`,ti[e]),t.append(n),t}function ri(e){return e.querySelector(`:scope > video`)}function ii(e){let t=e.parentNode;return t===null?e instanceof ShadowRoot?e.host:null:t}function ai(e){for(let t=e;t!==null;t=ii(t))if(t instanceof HTMLElement&&(t.localName===`mattebox-player`||t.localName.includes(`-`)&&t.hasAttribute(`for`)))return t;return null}function oi(e,t){let n=e.getRootNode();for(;;){let e=`getElementById`in n?n.getElementById(t):null;if(e!==null)return e.localName===`mattebox-player`?e:null;if(!(n instanceof ShadowRoot))return null;n=n.host.getRootNode()}}function si(e,t){let n=null,r=null,i=0,a=new MutationObserver(()=>{s()}),o=t=>{if(t!==r&&(r=t,a.disconnect(),a.observe(e,{attributes:!0,attributeFilter:[`for`]}),t))for(let t=e.getRootNode();a.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`,`for`]}),t instanceof ShadowRoot;t=t.host.getRootNode());},s=()=>{let r=ai(e),a=r!==null&&r.localName===`mattebox-player`;o(!a);let s=a||r===null?r:oi(r,r.getAttribute(`for`)??``),c=r!==null&&!a;for(let t=e;t!==null&&c;t=ii(t))c=t!==s;if(e.toggleAttribute(`outside`,c),s===n||(n!==null&&t(null,!1),n=s,i+=1,s===null))return;let l=i,u=()=>{l===i&&(customElements.upgrade(s),`media`in s&&t(s,c))};`media`in s?u():customElements.whenDefined(Pn).then(u)};return s(),()=>{i+=1,a.disconnect(),e.removeAttribute(`outside`)}}var ci=`:host{--mbx-surface:#1c1c20;--mbx-text:#f3ede4;--mbx-muted:#aaa49a;--mbx-accent:#e0543c;--mbx-error:#ffb4ab;--mbx-live:#ff4d4d;--mbx-radius:.25em;--mbx-gap:.625em;--mbx-pad:.5em;--mbx-font:system-ui, -apple-system, "Segoe UI", Roboto, sans-serif}[part~=button][aria-label]:after,[part~=popup],[part~=preview],[part~=tooltip]{color:var(--mbx-text)}:host(:hover),:host(:focus-within),:host([open]),:host([dragging]){z-index:1001;position:relative}`,R=class extends HTMLElement{constructor(){super(),this.player=null,this.leaves=null,this.offs=[],this.unfollow=null}connectedCallback(){this.unfollow=si(this,(e,t)=>{if(this.release(),e===null)return;this.player=e;let n=()=>{let n=t?null:e.getAttribute(`layout`);n===null?this.removeAttribute(`layout`):this.setAttribute(`layout`,n)};this.listen(e,[`layoutchange`],()=>{n(),this.render()}),this.listen(e,[`localechange`],()=>{this.render()});let r=()=>{let t=this.leaves!==null&&e.hasAttribute(`casting`)&&(this.leaves===`device`||this.remote());this.toggleAttribute(`away`,t)};if(this.listen(e,[`castingchange`],()=>{r(),this.render()}),t&&this.shadowRoot!==null){let e=document.createElement(`style`);e.textContent=ci,this.shadowRoot.prepend(e),this.offs.push(()=>{e.remove()})}n(),r(),this.attach(e)})}disconnectedCallback(){var e;(e=this.unfollow)==null||e.call(this),this.unfollow=null,this.release()}release(){for(let e of this.offs)e();this.offs=[];let e=this.player;e!==null&&(this.player=null,this.detach(e))}attributeChangedCallback(){this.player!==null&&this.render()}listen(e,t,n){for(let r of t)e.addEventListener(r,n);this.offs.push(()=>{for(let r of t)e.removeEventListener(r,n)})}remote(){let e=this.player?.casting??null;return e!==null&&e.kind!==`airplay`}word(e,t,n){return this.getAttribute(e)??this.player?.message(t)??n}pageText(e){return dr(e,this.player?.locale??``)}keep(e){this.offs.push(e)}follow(e,t){let n,r=()=>{n?.(),n=t(e.engine)};this.listen(e,[`sourcechange`],r),this.offs.push(()=>{n?.(),n=void 0}),r()}observe(e,t,n,r=!1){let i=new MutationObserver(n);i.observe(e,{attributes:!0,attributeFilter:[...t],subtree:r}),this.offs.push(()=>{i.disconnect()})}detach(e){}render(){}},li=`:host{display:inline-flex}:host([hidden]),:host([away]){display:none}[part~=button]{width:2.5em;height:2.5em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex;position:relative}[part~=button][aria-label]:after{content:attr(aria-label);display:var(--mbx-tooltip,block);background:var(--mbx-surface);border-radius:var(--mbx-radius);white-space:nowrap;pointer-events:none;opacity:0;margin-bottom:.4615em;padding:.3077em .6154em;font-size:.8125em;transition:opacity .1s;position:absolute;bottom:100%;left:50%;transform:translate(-50%)}[part~=button][aria-label]:focus:after{opacity:1;transition-delay:.4s}[part~=button][aria-label]:focus:not(:focus-visible):after{opacity:var(--mbx-focus-tooltip,0);transition-delay:0s}@media (hover:hover){[part~=button][aria-label]:hover:after{opacity:1;transition-delay:.4s}}:host(:last-child) [part~=button][aria-label]:after{left:auto;right:0;transform:none}[part~=button]:hover{opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}slot[hidden]{display:none}`,ui=`:host{display:block}:host([hidden]){display:none}[part~=slider]{border-radius:var(--mbx-radius);cursor:pointer;touch-action:none;height:2.5em;position:relative}[part~=slider]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=slider]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=rail]{position:absolute;top:0;bottom:0;left:.5em;right:.5em}[part~=track]{background:var(--mbx-track,#ffffff59);border-radius:2px;height:.25em;position:absolute;top:50%;left:0;right:0;overflow:hidden;transform:translateY(-50%)}[part~=fill]{background:var(--mbx-accent);position:absolute;top:0;bottom:0;left:0}[part~=thumb]{background:var(--mbx-text);pointer-events:none;border-radius:50%;width:.75em;height:.75em;margin:-.375em 0 0 -.375em;position:absolute;top:50%}`,z=li,di=ui;function B(e,t,n){let r=e.getAttribute(t),i=r===null?NaN:Number(r);return Number.isFinite(i)&&i>=0?i:n}var fi=`:host{display:inline-flex}:host([hidden]),:host([away]){display:none}[part~=button]{width:2.5em;height:2.5em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex;position:relative}[part~=button][aria-label]:after{content:attr(aria-label);display:var(--mbx-tooltip,block);background:var(--mbx-surface);border-radius:var(--mbx-radius);white-space:nowrap;pointer-events:none;opacity:0;margin-bottom:.4615em;padding:.3077em .6154em;font-size:.8125em;transition:opacity .1s;position:absolute;bottom:100%;left:50%;transform:translate(-50%)}[part~=button][aria-label]:focus:after{opacity:1;transition-delay:.4s}[part~=button][aria-label]:focus:not(:focus-visible):after{opacity:var(--mbx-focus-tooltip,0);transition-delay:0s}@media (hover:hover){[part~=button][aria-label]:hover:after{opacity:1;transition-delay:.4s}}:host(:last-child) [part~=button][aria-label]:after{left:auto;right:0;transform:none}[part~=button]:hover{opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}slot[hidden]{display:none}:host{position:relative}[part~=popup]{z-index:2;box-sizing:border-box;overscroll-behavior:contain;background:var(--mbx-popup,#1c1c20f2);border-radius:var(--mbx-radius);flex-direction:column;min-width:16em;margin-bottom:.5714em;padding:.4286em;font-size:.875em;display:flex;position:absolute;bottom:100%;right:0;overflow-y:auto;box-shadow:0 4px 16px #00000080}[part~=popup][hidden],[part~=value]{display:none}[part~=section]{flex-direction:column;display:flex}[part~=section]+[part~=section],[part~=page-item]+[part~=section]{border-top:1px solid var(--mbx-line,#ffffff1f);margin-top:.4286em;padding-top:.4286em}[part~=section-label]{letter-spacing:.06em;text-transform:uppercase;color:var(--mbx-muted);padding:.3636em 1.0909em .1818em;font-size:.7857em;font-weight:600}[part~=glyph-item]>svg{margin-right:.75em}[part~=item]{width:100%;font:inherit;color:inherit;text-align:left;white-space:nowrap;border-radius:var(--mbx-radius);cursor:pointer;background:0 0;border:0;align-items:center;padding:.7857em 1em .7857em 2.2857em;display:flex}[part~=glyph-item]{padding-left:1em}[part~=item]:hover{background:var(--mbx-tint,#ffffff1f)}[part~=item-image]+[part~=item-text]{white-space:normal;-webkit-line-clamp:2;-webkit-box-orient:vertical;min-width:0;max-width:16em;display:-webkit-box;overflow:hidden}[part~=item-note]{color:var(--mbx-muted);margin-top:.1667em;font-size:.8571em;display:block}[part~=item-image]{object-fit:cover;background:var(--mbx-tint,#ffffff14);border-radius:2px;flex:none;width:4.5714em;height:2.5714em;margin-right:.8571em}[part~=item-badge]{border:1px solid;border-radius:2px;flex:none;margin-left:auto;padding:0 .381em;font-size:.75em;font-weight:600;line-height:1.5}[part~=item-glyph]{border:0;margin-top:-.25em;margin-bottom:-.25em;padding:0 0 0 .5714em;font-size:1em;display:inline-flex}[part~=item-glyph] svg,[part~=glyph-item]>svg{fill:currentColor;flex:none;width:1.5em;height:1.5em}[part~=badge-text]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}[part~=item-detail]{color:var(--mbx-muted);font-variant-numeric:tabular-nums;margin-left:auto;padding-left:.8571em}[part~=item-badge]~[part~=item-badge],[part~=item-badge]~[part~=item-detail]{margin-left:.7619em}[part~=item-badge]~[part~=item-glyph]{margin-left:0}[part~=item]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=item]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=page-item]{padding-right:2em;position:relative}[part~=page-item]>[part~=item-detail]{text-overflow:ellipsis;max-width:16ch;overflow:hidden}[part~=section]~[part~=glyph-item]{padding-left:.4643em}[part~=section]~[part~=glyph-item]>svg{margin:-.25em .3214em -.25em 0}[part~=page-item]:after{content:"";opacity:.7;border:1.5px solid;border-width:1.5px 1.5px 0 0;width:.5em;height:.5em;margin-top:-.2857em;position:absolute;top:50%;right:.8571em;transform:rotate(45deg)}[part~=title],[part~=back-item]{letter-spacing:.06em;text-transform:uppercase;color:var(--mbx-muted);font-size:.8125em;font-weight:600}[part~=title]{border-bottom:1px solid var(--mbx-line,#ffffff1f);margin:-.5275em -.5275em .5275em;padding:.9231em 1.4066em}[part~=back-item]{border-bottom:1px solid var(--mbx-line,#ffffff1f);border-radius:0;border-top-left-radius:inherit;border-top-right-radius:inherit;width:auto;margin:-.5275em -.5275em .5275em;padding:.9231em 1.7583em .9231em 2.989em;position:relative}[part~=back-item]:before{content:"";opacity:.7;border:0 solid;border-width:1.5px 0 0 1.5px;width:.5em;height:.5em;margin-top:-.2857em;position:absolute;top:50%;left:1.5275em;transform:rotate(-45deg)}[part~=checked]{background:var(--mbx-tint,#ffffff14);position:relative}[part~=checked]:before{content:"";background:var(--mbx-accent);border-radius:50%;width:.4286em;height:.4286em;margin-top:-.2143em;position:absolute;top:50%;left:1em}:host([layout=compact]) [part~=popup]{z-index:1000;padding-bottom:calc(.4286em + env(safe-area-inset-bottom,0px));background:var(--mbx-popup,#1c1c20);box-shadow:none;border-radius:.75em .75em 0 0;margin:0;font-size:1em;right:auto}[part~=backdrop]{z-index:999;background:#00000080;position:absolute}[part~=backdrop][hidden]{display:none}`;function pi(e){e.parentElement?.localName===`mbx-control-bar`&&!e.hasAttribute(`slot`)&&(e.slot=`seek`)}function V(e){let t=document.createElement(`style`);return t.textContent=e,t}function mi(e,t){let n={};for(let r of e){let e=document.createElement(`slot`);e.name=`icon-${r}`,e.append(t(r)),e.hidden=!0,n[r]=e}return n}function H(e,t){for(let n of Object.keys(e))e[n].hidden=n!==t}var hi=[`scrubbing`,`switching`];function gi(e,t=hi){for(let n of t){let t=e.getAttribute(n);if(t!==null)return t===`paused`}return e.media.paused}var _i=[`default`,`active`],vi=class extends R{static get observedAttributes(){return[`label`,`label-active`]}constructor(){super(),this.api=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=mi(_i,e=>L(e===`active`?`airplay-active`:`airplay`));for(let e of _i)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.api)==null||e.show()}),e.append(V(z),this.button)}attach(e){let t=ei(e.media);this.api=t,this.keep(t.watch(()=>{this.render()})),this.follow(e,()=>{this.render()})}detach(e){this.api=null,e.removeAttribute(`airplay`)}render(){let e=this.player;if(e===null||this.api===null)return;let t=this.api.active();this.hidden=!this.api.supported||!this.api.offered(),H(this.slots,t?`active`:`default`),this.button.setAttribute(`aria-label`,t?this.word(`label-active`,`stopAirplay`,`Stop AirPlay`):this.word(`label`,`airplay`,`AirPlay`)),e.toggleAttribute(`airplay`,t)}};customElements.get(`mbx-airplay-button`)===void 0&&customElements.define(Un,vi);function yi(e,t){let n=e.player?.session;if(n==null||n.engine!==null)return;let r=e.media[t];return r===void 0?void 0:Array.from(r)}function bi(e,t,n){let r=e[t];if(r===void 0)return;let i=[`change`,`addtrack`,`removetrack`];for(let e of i)r.addEventListener(e,n);return()=>{for(let e of i)r.removeEventListener(e,n)}}var xi=8,Si=96,Ci=22;function wi(e){let t=k(`img`,`item-image`);return t.alt=``,t.loading=`lazy`,t.decoding=`async`,t.src=e,t}function Ti(e){return`entries`in e}function Ei(e){let{host:t}=e,n=k(`button`,`button`);n.type=`button`,n.setAttribute(`aria-haspopup`,`menu`),n.setAttribute(`aria-expanded`,`false`);let r=k(`div`,`popup`);r.setAttribute(`role`,`menu`),r.hidden=!0;let i=k(`div`,`backdrop`);i.hidden=!0,i.addEventListener(`click`,()=>{w()});let a=!1,o=typeof MutationObserver>`u`?null:new MutationObserver(()=>{var e;if(!a)return;let t=r.contains(g());te(),C(),t&&((e=h()??m()[0])==null||e.focus())}),s=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>{a&&v()}),c=null,l=!1,u=``,d=[],f=[],p=new WeakMap;function m(){return[...r.querySelectorAll(`button`)]}function h(){return m().find(e=>e.getAttribute(`aria-checked`)===`true`)}function g(){return r.getRootNode().activeElement}function _(e){e.composedPath().includes(t)||w()}function v(){let o=t.getAttribute(`layout`)===`compact`,s=e.frame()?.getBoundingClientRect()??null;i.hidden=!0;for(let e of[r,i])e.style.left=e.style.bottom=e.style.width=``;i.style.height=``;for(let e of[`top`,`right`,`marginTop`,`marginBottom`])r.style[e]=``;if(c!==null&&(r.style.maxHeight=r.style.maxWidth=``),s===null||c!==null)return;let l=(o?s.bottom:n.getBoundingClientRect().top)-s.top-xi;if(t.hasAttribute(`outside`)||l<Si){b(o?s:null);return}if(o){i.hidden=!a;let e=t.getBoundingClientRect();for(let t of[r,i])t.style.left=`${s.left-e.left}px`,t.style.bottom=`${e.bottom-s.bottom}px`,t.style.width=`${s.width}px`;i.style.height=`${s.height}px`,r.style.maxHeight=`${Math.floor(l)}px`,r.style.maxWidth=``;return}r.style.maxHeight=`${Math.floor(Math.min(y(),l))}px`;let u=t.getBoundingClientRect().right-s.left-xi;r.style.maxWidth=`${Math.max(0,Math.floor(u))}px`}function y(){return Number.parseFloat(getComputedStyle(t).getPropertyValue(`--mbx-menu-max-height`))||Ci*(Number.parseFloat(getComputedStyle(t).fontSize)||16)}function b(e){let n=t.getBoundingClientRect(),i=document.documentElement,a=n.top-xi,o=i.clientHeight-n.bottom-xi,s=y(),c=a<s&&o>a;if(c&&(r.style.top=`100%`,r.style.bottom=`auto`,r.style.marginTop=getComputedStyle(r).marginBottom,r.style.marginBottom=`0`),r.style.maxHeight=`${Math.max(0,Math.floor(Math.min(s,c?o:a)))}px`,e!==null){r.style.left=`${e.left-n.left}px`,r.style.width=`${e.width}px`,r.style.maxWidth=``;return}let l=n.right-xi,u=i.clientWidth-n.left-xi;u>l&&(r.style.left=`0`,r.style.right=`auto`),r.style.maxWidth=`${Math.max(0,Math.floor(Math.max(l,u)))}px`}function x(){for(let e of m()){let t=p.get(e);t!==void 0&&e.removeEventListener(`click`,t)}ut(r)}function S(e,t,n){let r=k(`button`,e,t);return r.type=`button`,r.tabIndex=-1,p.set(r,n),r.addEventListener(`click`,n),r}function C(){x();let i=f[f.length-1];if(i===void 0)return;let a=!0;if(l=t.getAttribute(`layout`)===`compact`,f.length===1&&u!==``&&l){let t=S(`item back-item`,u,()=>{w(),n.focus()});t.setAttribute(`role`,`menuitem`),t.setAttribute(`aria-label`,e.back(u)),r.append(t)}else if(f.length===1&&u!==``){let e=k(`div`,`title`,u);e.setAttribute(`aria-hidden`,`true`),r.append(e)}if(f.length>1){let t=S(`item back-item`,i.label,()=>{var e;f.pop(),C(),(e=m()[0])==null||e.focus()});t.setAttribute(`role`,`menuitem`),t.setAttribute(`aria-label`,e.back(i.label)),r.append(t)}for(let e of i.entries){if(!(`items`in e)){let t=`item ${Ti(e)?`page`:`action`}-item ${e.name}-item`,i=S(t,e.label,Ti(e)?()=>{var t;f.push(e),C(),(t=m()[0])==null||t.focus()}:()=>{w(),n.focus(),e.onSelect()});i.setAttribute(`role`,`menuitem`),Ti(e)&&i.setAttribute(`aria-haspopup`,`menu`),e.glyph!==void 0&&(i.prepend(e.glyph()),dt(i,t,{"glyph-item":!0})),e.detail!==void 0&&i.append(k(`span`,`item-detail`,e.detail)),r.append(i);continue}let t=k(`div`,`section ${e.name}-section`);t.setAttribute(`role`,`group`),e.label!==void 0&&(t.setAttribute(`aria-label`,e.label),e.hideLabel!==!0&&t.append(k(`div`,`section-label ${e.name}-label`,e.label)));for(let[n,r,i,o,s,c]of e.items){let l=S(`item ${e.name}-item`,r,()=>{e.onSelect(n)});for(let t of s??[]){let n=e.badgeGlyphs?.[t];if(n===void 0){l.append(k(`span`,`item-badge`,t));continue}let r=k(`span`,`item-badge item-glyph`);r.title=t,r.append(n(),k(`span`,`badge-text`,t)),l.append(r)}if(i!==void 0&&l.append(k(`span`,`item-detail`,i)),o!==void 0||c!==void 0){let[,...e]=l.childNodes,t=k(`span`,`item-text`,r);c!==void 0&&t.append(k(`span`,`item-note`,c)),ut(l,t,...e),o!==void 0&&l.prepend(wi(o))}l.value=n,l.setAttribute(`role`,`menuitemradio`);let u=n===e.value;l.setAttribute(`aria-checked`,String(u)),dt(l,`item ${e.name}-item`,{checked:u}),u&&a&&(l.tabIndex=0,a=!1),t.append(l)}r.append(t)}v()}function ee(){if(f.length>1){var e;f.pop(),C(),(e=m()[0])==null||e.focus()}else w(),n.focus()}function te(){c?.(),c=a?e.drawer([r],{label:u,dismiss:ee}):null}function w(){a&&(a=!1,te(),o?.disconnect(),s?.disconnect(),r.hidden=!0,i.hidden=!0,n.setAttribute(`aria-expanded`,`false`),t.removeAttribute(`open`),document.removeEventListener(`pointerdown`,_,!0),f.length>1&&(f=f.slice(0,1),C()))}function ne(){var i;if(a)return;a=!0,t.getAttribute(`layout`)===`compact`!==l&&C(),r.hidden=!1,te(),n.setAttribute(`aria-expanded`,`true`),t.setAttribute(`open`,``),document.addEventListener(`pointerdown`,_,!0),o?.observe(t,{attributes:!0,attributeFilter:[`layout`]});let c=e.frame();c!==null&&s?.observe(c),v(),(i=h()??m()[0])==null||i.focus()}function re(){a?w():ne()}function ie(e){var t;if(e.defaultPrevented)return;let n=m(),r=n.indexOf(g()),i;switch(e.key){case`ArrowDown`:i=(r+1)%n.length;break;case`ArrowUp`:i=(r-1+n.length)%n.length;break;case`Home`:i=0;break;case`End`:i=n.length-1;break;case`Escape`:e.preventDefault(),ee();return;default:return}e.preventDefault(),(t=n[i])==null||t.focus()}return n.addEventListener(`click`,re),r.addEventListener(`keydown`,ie),{button:n,popup:r,backdrop:i,label(e){u=e,n.setAttribute(`aria-label`,e),r.setAttribute(`aria-label`,e);let t=f[0];t!==void 0&&(f[0]=F(F({},t),{},{label:e}))},fill(e){var t;d=e;let n=f.slice(1).map(e=>e.name);f=[{name:`menu`,label:u,entries:d}];for(let e of n){let t=f[f.length-1]?.entries.find(t=>Ti(t)&&t.name===e);if(t===void 0)break;f.push(t)}let i=m().indexOf(g()),a=r.scrollTop;if(C(),i===-1)return;r.scrollTop=a;let o=m();(t=o[Math.min(i,o.length-1)])==null||t.focus({preventScroll:!0})},close:w,dispose(){w(),x(),n.removeEventListener(`click`,re),r.removeEventListener(`keydown`,ie)}}}function Di(e,t,n){let r=(e.badges??[]).map(e=>(e.glyph!==void 0&&(n[e.label]=e.glyph),e.label));return[t,e.label,e.detail,e.image,r,e.note]}function Oi(e){return`items`in e?F(F(F({name:e.name},e.label===void 0?{}:{label:e.label}),e.hideLabel===void 0?{}:{hideLabel:e.hideLabel}),{},{items:e.items.map(([t,n,r,i,a,o])=>F(F(F(F({value:t,label:n},r===void 0?{}:{detail:r}),i===void 0?{}:{image:i}),o===void 0?{}:{note:o}),{},{badges:(a??[]).map(t=>{let n=e.badgeGlyphs?.[t];return n===void 0?{label:t}:{label:t,glyph:n}})})),value:e.value,onSelect:e.onSelect}):`entries`in e?F(F({},e),{},{entries:e.entries.map(Oi)}):e}var ki=class e extends R{constructor(e,t){super();let n=this.attachShadow({mode:`open`});this.menu=Ei({host:this,frame:()=>this.player,back:e=>A(this.word(`label-back`,`menuBack`,`Back from {page}`),{page:e}),drawer:(e,t)=>this.hasAttribute(`outside`)?null:this.player?.drawer(e,t)??null}),this.slots=mi(e,t);for(let t of e)this.menu.button.append(this.slots[t]);n.append(V(fi),this.menu.button,this.menu.backdrop,this.menu.popup),this.revision=0,this.page=null,this.draws=0,this.told=``,this.telling=!1;let r=()=>{this.revision+=1,this.player!==null&&this.render()};this.addEventListener(`menuchange`,e=>{e.target!==this&&(e.stopPropagation(),r())}),new MutationObserver(r).observe(this,{childList:!0})}detach(){this.menu.close(),this.page=null}render(){this.menu.label(this.word(`label`,...this.name())),this.tell()}nested(){return this.parentElement instanceof e}glyph(){return Object.keys(this.slots).map(e=>this.slots[e]).find(e=>!e.hidden)}offered(){return this.player!==null&&this.page!==null&&!this.hidden&&!this.hasAttribute(`away`)}tell(){!this.telling&&this.nested()&&(this.telling=!0,Promise.resolve().then(()=>{this.telling=!1;let e=[this.draws,this.offered(),this.menu.button.getAttribute(`aria-label`),this.glyph()?.name].join(`|`);e!==this.told&&this.nested()&&(this.told=e,this.dispatchEvent(new Event(`menuchange`,{bubbles:!0})))}))}menuAddition(){let e=this.page;if(e===null||!this.offered())return null;let t=this.glyph(),n=t===void 0?null:this.querySelector(`:scope > svg[slot="${t.name}"]`)??t.querySelector(`svg`);return{entries:[F(F(F({name:this.name()[0],label:this.word(`label`,...this.name())},n===null?{}:{glyph:()=>{let e=n.cloneNode(!0);return e.removeAttribute(`slot`),e.setAttribute(`aria-hidden`,`true`),e}}),e.detail===void 0?{}:{detail:e.detail}),{},{entries:e.entries.map(Oi)})],active:!1,clear:()=>{},independent:!0}}compose(e,t=[],n={}){let r=[];for(let e of Array.from(this.children)){if(typeof e.menuAddition!=`function`)continue;let t=e.menuAddition();t!==null&&r.push(t)}let i=e=>{for(let t of r)t!==e&&t.independent!==!0&&t.clear()},a=F({},e.badgeGlyphs),o=new Map,s=[],c=[],l=null,u=(e,t)=>{if(!(`items`in e))return`entries`in e?F(F({},e),{},{entries:e.entries.map(e=>u(e,t))}):e;let n={};return F(F(F({name:e.name},e.label===void 0?{}:{label:e.label}),e.hideLabel===void 0?{}:{hideLabel:e.hideLabel}),{},{items:e.items.map(e=>Di(e,e.value,n)),badgeGlyphs:n,value:e.value??``,onSelect:n=>{t.independent!==!0&&i(t),e.onSelect(n)}})};for(let e of r){for(let t of e.items??[]){let n=`mbx-added-${o.size}`;o.set(n,[e,t.value]),s.push(Di(t,n,a)),e.value===t.value&&(l=n)}for(let t of e.entries??[])c.push(u(t,e))}let d=r.some(e=>e.active),f=n.at??e.items.length,p=[...e.items.slice(0,f),...s,...e.items.slice(f)],m=l??(d?``:e.value),h=F(F({},e),{},{items:p,badgeGlyphs:a,value:m,onSelect:t=>{var r,a,s;let c=o.get(t);c===void 0?(i(null),e.onSelect(t)):(i(c[0]),(r=n.off)==null||r.call(n),(a=(s=c[0]).onSelect)==null||a.call(s,c[1]))}}),g=[...p.length===0?[]:[h],...c,...t],_=typeof n.detail==`string`?n.detail:n.detail===!1?void 0:p.find(([e])=>e===m)?.[1];return this.page=F({entries:g},_===void 0?{}:{detail:_}),this.draws+=1,this.nested()||this.menu.fill(g),{added:s.length>0||c.length>0,active:d}}};function Ai(e){return[[`default`],()=>L(e)]}function ji(e,t){let n=e.renditions[0];return n?.channels===void 0?void 0:un(`${n.channels}${n.audioObjects?`/${n.audioObjects}`:``}`,t)}function Mi(e,t,n=()=>[],r=()=>!0,i={}){let a=e.tracks,o=a.available.filter(e=>e.contentType===t&&a.selectable(e.id)&&r(e)),s=o.map(e=>[e.id,e.name,e.lang,n(e),[ji(e,i),e.role===`main`?void 0:e.role]]),c=a.active(t)?.id;return[s,o.some(e=>e.id===c)?c:null]}function Ni(e,t){let n=[e.on(`tracks:changed`,t),e.on(`tracks:selected`,t)];return()=>{for(let e of n)e()}}var Pi=class extends ki{static get observedAttributes(){return[`label`,`label-back`,`label-ad`,`label-original`,`label-track`,`label-mono`,`label-stereo`]}constructor(){super(...Ai(`audio`)),this.leaves=`remote`,this.engine=null,H(this.slots,`default`)}name(){return[`audio`,`Audio`]}attach(e){this.follow(e,t=>{this.engine=t,this.render();let n=()=>{this.render()};return t===null?bi(e.media,`audioTracks`,n):Ni(t,n)})}native(e){let t=this.word(`label-ad`,`audioDescription`,`AD`),n=e.map((e,n)=>[String(n),e.label,e.language,e.kind===`description`||e.kind===`main-desc`?[t]:[],[]]),r=e.findIndex(e=>e.enabled);return[n,r===-1?null:String(r)]}render(){super.render();let e=this.engine,t=this.player,n=e===null&&t!==null?yi(t,`audioTracks`):void 0;if(e===null&&n===void 0){this.hidden=!0;return}let r=this.word(`label-ad`,`audioDescription`,`AD`),i=this.word(`label-original`,`original`,`Original`),[a,o]=n===void 0?Mi(e,`audio`,e=>[...u(e)?[r]:[],...c(e)?[i]:[]],void 0,{1:this.word(`label-mono`,`mono`,`Mono`),2:this.word(`label-stereo`,`stereo`,`Stereo`)}):this.native(n),s=dn(a,this.word(`label-track`,`track`,`Track`),this.player?.locale||void 0),{added:l}=this.compose({name:`track`,items:s,badgeGlyphs:{[r]:()=>L(`audio-description`)},value:o??``,onSelect:t=>{n===void 0?e?.tracks.select(t):n.forEach((e,n)=>{e.enabled=String(n)===t}),this.render()}});this.hidden=s.length<2&&!l}};customElements.get(`mbx-audio-menu`)===void 0&&customElements.define(ir,Pi);var Fi=`:host{color:var(--mbx-text);font-family:var(--mbx-font);pointer-events:none;background:#000;justify-content:center;align-items:center;display:none;position:absolute;top:0;bottom:0;left:0;right:0}:host([casting]){display:flex}:host([hidden]){display:none}[part~=poster]{object-fit:contain;opacity:.35;width:100%;height:100%;position:absolute;top:0;left:0}[part~=device]{max-width:100%;padding:0 var(--mbx-pad) var(--mbx-bar-rows,0px);text-align:center;text-shadow:0 1px 3px #0009;flex-direction:column;align-items:center;display:flex;position:relative}[part~=icon]{fill:currentColor;filter:drop-shadow(0 1px 3px #0009);width:3.5em;height:3.5em;margin-bottom:.6em}[part~=label]{font-size:1.25em;font-weight:600;line-height:1.3}:host([layout=compact]) [part~=icon]{width:2.5em;height:2.5em;margin-bottom:.4em}:host([layout=compact]) [part~=label]{font-size:1em}`,Ii=class extends R{static get observedAttributes(){return[`label`,`label-airplay`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.poster=k(`img`,`poster`),this.poster.alt=``,this.poster.hidden=!0,this.device=k(`div`,`device`),this.label=k(`div`,`label`),this.label.setAttribute(`role`,`status`),this.device.append(this.label),this.glyph=null,e.append(V(Fi),this.poster,this.device)}attach(e){this.listen(e,[`programmechange`],()=>{this.render()}),this.render()}detach(){this.removeAttribute(`casting`)}render(){let e=this.player,t=e?.casting??null;if(t===null?this.removeAttribute(`casting`):this.setAttribute(`casting`,t.kind),e===null||t===null)return;let n=e.programme?.metadata,r=n?.poster??n?.image??e.getAttribute(`poster`);this.poster.hidden=r==null,r!=null&&this.poster.getAttribute(`src`)!==r&&(this.poster.src=r);let i=t.kind===`airplay`?`airplay-active`:`cast`;if(i!==this.glyph){var a;this.glyph=i,(a=this.device.querySelector(`svg`))==null||a.remove(),this.device.insertBefore(L(i),this.label)}this.label.textContent=t.name===``?t.kind===`airplay`?this.word(`label-airplay`,`playingOnAirplay`,`Playing on AirPlay`):``:A(this.word(`label`,`castingTo`,`Casting to {device}`),{device:t.name})}};customElements.get(`mbx-casting`)===void 0&&customElements.define(Xn,Ii);var Li=class extends ki{static get observedAttributes(){return[`label`,`label-back`]}constructor(){super(...Ai(`chapters`)),this.drawn=``,H(this.slots,`default`)}name(){return[`chapters`,`Chapters`]}attach(e){let t=()=>{this.render()};this.keep(tn(e,t)),this.listen(e.media,[`timeupdate`,`seeked`,`emptied`,`loadedmetadata`],t),this.listen(e,[`sourcechange`],t),this.render()}render(){super.render();let e=this.player?.media;if(e===void 0)return;let t=$t(e,this.player?.engine??null);this.hidden=t.length===0;let n=String(en(t,e.currentTime)),r=t.every(e=>e.image!==void 0),i=t.map((e,t)=>r&&e.image!==void 0?[String(t),e.title,M(e.start),e.image]:[String(t),e.title,M(e.start)]),a=`${this.revision}|${n}|${i.map(e=>e.slice(1).join(` `)).join(`
`)}`;a!==this.drawn&&(this.drawn=a,this.compose({name:`chapter`,items:i,value:n,onSelect:n=>{let r=t[Number(n)];r!==void 0&&(e.currentTime=r.start)}},[],{detail:!1}))}};customElements.get(`mbx-chapters-menu`)===void 0&&customElements.define(lr,Li);function Ri(e,t){return n=>{for(let r of t)e.addEventListener(r,n);return()=>{for(let r of t)e.removeEventListener(r,n)}}}function zi(e,t){let n=document,r=e,i=t;if(typeof e.requestFullscreen==`function`){let t=()=>e.matches(`:fullscreen`);return{supported:!0,active:t,toggle(){(t()?document.exitFullscreen():e.requestFullscreen()).catch(()=>void 0)},watch:Ri(document,[`fullscreenchange`])}}if(typeof r.webkitRequestFullscreen==`function`){let t=()=>n.webkitFullscreenElement===e;return{supported:!0,active:t,toggle(){var e,i;t()?(e=n.webkitExitFullscreen)==null||e.call(n):(i=r.webkitRequestFullscreen)==null||i.call(r)},watch:Ri(document,[`webkitfullscreenchange`])}}return typeof i.webkitEnterFullscreen==`function`?{supported:!0,active:()=>i.webkitDisplayingFullscreen===!0,toggle(){var e,t;i.webkitDisplayingFullscreen===!0?(e=i.webkitExitFullscreen)==null||e.call(i):(t=i.webkitEnterFullscreen)==null||t.call(i)},watch:Ri(t,[`webkitbeginfullscreen`,`webkitendfullscreen`])}:{supported:!1,active:()=>!1,toggle(){},watch:()=>()=>{}}}var Bi=`:host{box-sizing:border-box;color:var(--mbx-text);font:500 1em / 1.2 var(--mbx-font);background:linear-gradient(#0000,#0009);flex-direction:column;padding:2.5em 1em .75em;transition:opacity .2s;display:flex;position:absolute;bottom:0;left:0;right:0}:host([menu]){z-index:2;--mbx-tooltip:none}:host([idle]){opacity:0;pointer-events:none}[part~=row]{align-items:center;margin:0 -.25em;display:flex}[part~=buttons-row]{margin-top:.25em}[part~=seek-row]{margin:0 -.5em}slot:not([name])::slotted(*){margin:0 .25em}slot[name=seek]::slotted(*){margin:0 .5em}::slotted([collapsed]){display:none}slot:not([name])::slotted(mbx-seek-bar){min-width:6em}[part~=ground]{z-index:-1;border-radius:inherit;pointer-events:none;display:none;position:absolute;top:0;bottom:0;left:0;right:0}:host([fade-children]){isolation:isolate;background:0 0}:host([fade-children][idle]){opacity:1}:host([fade-children]) [part~=ground]{background:linear-gradient(#0000,#0009);display:block}:host([fade-children]) [part~=ground],:host([fade-children]) ::slotted(*){transition:opacity .2s}:host([fade-children][idle]) [part~=ground],:host([fade-children][idle]) ::slotted(*){opacity:0}@media (prefers-reduced-motion:reduce){:host,:host([fade-children]) [part~=ground],:host([fade-children]) ::slotted(*){transition:none}}:host([layout=compact]){padding:1.5em .5em .25em}`,Vi=3e3,Hi=5,Ui={[Vn]:6,[zn]:5,[sr]:4,[nr]:4,[lr]:4,[ir]:3,[rr]:3,[Hn]:3,[Un]:2,[Bn]:2,[or]:1,[ar]:1,[ur]:1,[cr]:1,[Rn]:1},Wi=5,Gi=.5,Ki=`data-mattebox-collapse`;function qi(e){return e.getClientRects().length>0}function Ji(e){return e.hasAttribute(`collapsed`)||e.hasAttribute(`hidden`)}function Yi(e){return e.getAttribute(`orientation`)!==`vertical`}function Xi(e){let t=e.getAttribute(`priority`);if(t!==null){let e=Number(t);return Number.isFinite(e)&&e>0?e:0}return Ui[e.localName]??0}function Zi(e){if(Number.isFinite(e.duration))return e.duration;let t=e.seekable;return t.length>0?t.end(t.length-1):e.currentTime}function Qi(e){return Array.from(e.children).filter(e=>e.hasAttribute(`open`)&&e.localName.includes(`-`))}function $i(e,t){let n=e.getAttribute(`click-shows`);if(n===null)return!1;let r=n.split(/\s+/).filter(e=>e!==``);return r.length===0||r.indexOf(t.getAttribute(`layout`)??``)!==-1}function ea(e){e.paused?e.play().catch(()=>void 0):e.pause()}function ta(e){let t=e.getRootNode(),n=t instanceof ShadowRoot?t:document.head;if(n.querySelector(`style[${Ki}]`)!==null)return;let r=V(`${Fn} [collapsed]{display:none}`);r.setAttribute(Ki,``);let i=n.querySelector(`style[data-mattebox-cue]`);i===null?n.prepend(r):i.after(r)}var na=class extends R{static get observedAttributes(){return[`idle-ms`,`seek-step`]}constructor(){super(),this.timer=void 0,this.keyboard=!1,this.touch=!1,this.shownAtPress=!1,this.openAtPress=!1,this.cues=null,this.screen=null,this.resizer=null;let e=this.attachShadow({mode:`open`});this.seekRow=document.createElement(`div`),this.seekRow.setAttribute(`part`,`row seek-row`);let t=document.createElement(`slot`);t.name=`seek`,this.seekRow.append(t),this.buttonsRow=document.createElement(`div`),this.buttonsRow.setAttribute(`part`,`row buttons-row`),this.buttons=document.createElement(`slot`),this.buttonsRow.append(this.buttons),e.append(V(Bi),k(`div`,`ground`),this.seekRow,this.buttonsRow)}em(){return Number.parseFloat(getComputedStyle(this).fontSize)||16}needed(e,t){let n=0;for(let t of e){if(t.localName===`mbx-spacer`||!qi(t))continue;let e=getComputedStyle(t);n+=Number.parseFloat(e.marginLeft)+Number.parseFloat(e.marginRight),e.flexGrow===`0`?n+=t.getBoundingClientRect().width:e.minWidth.endsWith(`px`)&&(n+=Number.parseFloat(e.minWidth))}for(let e of t)qi(e)&&(n+=Math.max(0,Wi*this.em()-e.getBoundingClientRect().width));return n}collapse(){let e=this.buttons.assignedElements(),t=[],n=[],r=e=>{e.removeAttribute(`collapsed`),t.push({node:e,index:t.length,priority:Xi(e)})},i=e=>{for(let t of e){r(t);let e=t.localName===`mbx-volume`?t.querySelector(zn):null;e!==null&&(e.removeAttribute(`collapsed`),Yi(e)&&(r(e),n.push(e))),t.localName.includes(`-`)||t.childElementCount===0||(ta(this),i(Array.from(t.children)),Array.from(t.children).every(Ji)&&t.setAttribute(`collapsed`,``))}};i(e),t.sort((e,t)=>t.priority-e.priority||t.index-e.index);let a=this.buttonsRow.clientWidth-Gi*this.em();for(let{node:r,priority:i}of t){if(i===0||this.needed(e,n)<=a)return;if(qi(r)){r.setAttribute(`collapsed`,``);for(let e=r.parentElement;e!==null&&e!==this&&Array.from(e.children).every(Ji);e=e.parentElement)e.setAttribute(`collapsed`,``)}}}covered(){return{top:this.seekRow.getBoundingClientRect().top,bottom:this.getBoundingClientRect().bottom}}held(e){if(gi(e,[`switching`])||e.hasAttribute(`casting`)||this.querySelector(`[open]`)!==null)return!0;if(!this.keyboard)return!1;let t=this.getRootNode().activeElement;return t!==null&&this.contains(t)}idle(e,t){var n;this.hasAttribute(`idle`)!==t&&(this.toggleAttribute(`idle`,t),e.toggleAttribute(`idle`,t),(n=this.cues)==null||n.lifted(!t))}sleep(e){this.timer=void 0,this.held(e)?this.timer=setTimeout(()=>this.sleep(e),B(this,`idle-ms`,Vi)):this.idle(e,!0)}rest(e){clearTimeout(this.timer),this.timer=void 0,this.idle(e,!0)}wake(e){clearTimeout(this.timer),this.idle(e,!1),this.timer=setTimeout(()=>this.sleep(e),B(this,`idle-ms`,Vi))}seekBy(e,t){let n=new CustomEvent(`seekkey`,{detail:{by:t},cancelable:!0});if(!e.dispatchEvent(n))return;let r=e.media;r.currentTime=Math.min(Zi(r),Math.max(0,r.currentTime+t))}key(e,t){if(this.keyboard=!0,this.touch=!1,this.wake(e),t.defaultPrevented||t.altKey||t.ctrlKey||t.metaKey)return;let n=e.media,r=t.composedPath()[0]instanceof HTMLButtonElement;switch(t.key){case` `:if(r)return;ea(n);break;case`k`:case`K`:ea(n);break;case`m`:case`M`:n.muted=!n.muted;break;case`f`:case`F`:var i;(i=this.screen)==null||i.toggle();break;case`MediaPlayPause`:ea(n);break;case`MediaPlay`:n.play().catch(()=>void 0);break;case`MediaPause`:case`MediaStop`:n.pause();break;case`ArrowLeft`:case`MediaRewind`:this.seekBy(e,-B(this,`seek-step`,Hi));break;case`ArrowRight`:case`MediaFastForward`:this.seekBy(e,B(this,`seek-step`,Hi));break;default:return}t.preventDefault()}attach(e){let t=e.media;Tt(),this.cues=Et(t,e,()=>this.covered(),()=>jt(e));let n=zi(e,t);this.screen=n;let r=()=>{e.toggleAttribute(`fullscreen`,n.active())};this.keep(n.watch(r)),r();let i=new MutationObserver(()=>{this.toggleAttribute(`menu`,this.querySelector(`[open]`)!==null)});i.observe(this,{subtree:!0,attributes:!0,attributeFilter:[`open`]}),this.keep(()=>{i.disconnect(),this.removeAttribute(`menu`)});let a=()=>{this.keyboard=!1,this.wake(e)},o=e=>{this.touch=e.pointerType===`touch`,this.shownAtPress=!this.hasAttribute(`idle`),a()},s=t=>{this.key(e,t)},c=()=>{this.openAtPress=this.querySelector(`[open]`)!==null||Qi(e).length>0};window.addEventListener(`pointerdown`,c,!0),this.keep(()=>{window.removeEventListener(`pointerdown`,c,!0)});let l=n=>{let r=this.openAtPress;this.openAtPress=!1;let i=n.composedPath()[0];if(i!==ri(e)&&i!==e.shadowRoot?.querySelector(`[part~="stage"]`))return;let a=Qi(e);if(r||a.length>0)for(let e of a)e.removeAttribute(`open`);else!(this.touch?this.hasAttribute(`tap-plays`):!$i(this,e))&&!e.hasAttribute(`casting`)?this.shownAtPress&&this.rest(e):ea(t)};this.listen(e,[`pointermove`],a),this.listen(e,[`pointerdown`],o),e.addEventListener(`keydown`,s),e.addEventListener(`click`,l),this.keep(()=>{e.removeEventListener(`keydown`,s),e.removeEventListener(`click`,l)}),this.listen(t,[`play`,`pause`,`ended`],()=>{e.hasAttribute(`switching`)||this.wake(e)}),this.wake(e),this.cues.lifted(!0);let u=()=>{this.collapse()},d=new MutationObserver(u);d.observe(this,{childList:!0,subtree:!0}),this.keep(()=>{d.disconnect()}),this.observe(this,[`hidden`,`priority`,`slot`],u,!0),typeof ResizeObserver<`u`&&(this.resizer=new ResizeObserver(u),this.resizer.observe(this.buttonsRow)),u()}detach(e){var t,n;clearTimeout(this.timer),this.timer=void 0,(t=this.resizer)==null||t.disconnect(),this.resizer=null;for(let e of Array.from(this.querySelectorAll(`[collapsed]`)))e.removeAttribute(`collapsed`);(n=this.cues)==null||n.dispose(),this.cues=null,this.screen=null,this.removeAttribute(`idle`),e.removeAttribute(`idle`),e.removeAttribute(`fullscreen`)}};customElements.get(`mbx-control-bar`)===void 0&&customElements.define(Fn,na);var ra=`:host{white-space:nowrap;font-variant-numeric:tabular-nums;min-width:3ch;display:inline-block}:host([hidden]){display:none}`,ia=[`timeupdate`,`durationchange`,`loadedmetadata`,`seeking`,`seeked`,`emptied`],aa=class extends R{constructor(e=``){super();let t=this.attachShadow({mode:`open`});this.text=document.createTextNode(`0:00`),t.append(V(ra+e),this.text)}connectedCallback(){pi(this),super.connectedCallback()}attach(e){let t=()=>{this.render()};this.listen(e.media,ia,t),this.listen(e,[`sourcechange`],t),this.observe(e,[`live`,`seekable`],t),this.render()}},oa=class extends aa{render(){let e=this.player;if(e===null)return;let t=e.media,n=e.engine,r=P(n)!==void 0,i=t.currentTime;this.text.data=r?Wt(n,i)??`-${M(Vt(t,n).end-i)}`:M(i),this.hidden=r&&e.hasAttribute(`live`)&&!e.hasAttribute(`seekable`)||!r&&this.getAttribute(`layout`)===`compact`}};customElements.get(`mbx-current-time`)===void 0&&customElements.define(Zn,oa);var sa=`:host{width:2.5em;height:2.5em;color:var(--mbx-muted);border-radius:var(--mbx-radius);cursor:default;justify-content:center;align-items:center;display:inline-flex;position:relative}:host([hidden]){display:none}:host(:focus){outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}:host(:focus:not(:focus-visible)){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}[part~=tooltip]{background:var(--mbx-popup,#1c1c20f2);border-radius:var(--mbx-radius);color:var(--mbx-text);text-align:left;white-space:nowrap;pointer-events:none;margin-bottom:.6154em;padding:.6154em .7692em;font-size:.8125em;line-height:1.4;position:absolute;bottom:100%;right:0;box-shadow:0 4px 16px #00000080}[part~=tooltip][hidden]{display:none}[part~=tooltip-title]{font-weight:600}[part~=tooltip-text]{color:var(--mbx-muted)}`;function ca(e){return e.startsWith(`com.widevine`)?`Widevine`:e.startsWith(`com.microsoft.playready`)?`PlayReady`:e.startsWith(`com.apple.fps`)?`FairPlay`:e}var la=class extends R{static get observedAttributes(){return[`label`,`label-key`,`label-keys`,`label-no-key`]}constructor(){super(),this.drm=void 0;let e=this.attachShadow({mode:`open`}),t=document.createElement(`slot`);t.name=`icon`,t.append(L(`lock-closed`)),this.tooltip=k(`div`,`tooltip`),this.tooltip.setAttribute(`role`,`tooltip`),this.system=k(`div`,`tooltip-title`),this.system_id=k(`div`,`tooltip-text`),this.keys=k(`div`,`tooltip-text`),this.tooltip.append(this.system,this.system_id,this.keys),this.tooltip.hidden=!0,e.append(V(sa),t,this.tooltip);let n=()=>{this.tooltip.hidden=!1},r=()=>{this.tooltip.hidden=!0};this.addEventListener(`pointerenter`,n),this.addEventListener(`pointerleave`,r),this.addEventListener(`focus`,n),this.addEventListener(`blur`,r)}connectedCallback(){this.hasAttribute(`role`)||this.setAttribute(`role`,`img`),this.hasAttribute(`tabindex`)||(this.tabIndex=0),this.player===null&&(this.hidden=!0),super.connectedCallback()}sessionsText(e){if(e.length===0)return this.word(`label-no-key`,`drmNoKey`,`no key yet`);let t=new Map;for(let n of e)t.set(n.status,(t.get(n.status)??0)+1);let n=[];for(let[e,r]of t)n.push(r>1?`${e} ×${r}`:e);return A(e.length===1?this.word(`label-key`,`drmKey`,`{count} key: {statuses}`):this.word(`label-keys`,`drmKeys`,`{count} keys: {statuses}`),{count:e.length,statuses:n.join(`, `)})}attach(e){this.follow(e,t=>{var n;let r=(n=e.player)==null||(n=n.session)==null?void 0:n.eme,i=t??r;if(this.drm=t===null?r?.drm:Nt(t).drm,this.render(),i===void 0||this.drm===void 0)return;let a=()=>{this.render()},o=[`drm:keysystem`,`drm:keystatus`,`drm:encrypted`].map(e=>i.on(e,a));return()=>{for(let e of o)e()}})}detach(){this.tooltip.hidden=!0}render(){let e=this.drm,t=e?.keySystem??null;if(this.hidden=t===null,e===void 0||t===null)return;let n=this.sessionsText(e.sessions),r=ca(t);this.system.textContent=r,this.system_id.textContent=t,this.keys.textContent=n,this.setAttribute(`aria-label`,A(this.word(`label`,`drmProtected`,`Protected by {system}, {keys}`),{system:r,keys:n}))}};customElements.get(`mbx-drm-badge`)===void 0&&customElements.define(sr,la);var ua=`:host{text-align:right}`,da=class extends aa{constructor(){super(ua)}render(){let e=this.player;if(e===null)return;let t=e.engine,n=P(t)!==void 0;if(this.hidden=n,n)return;let r=Vt(e.media,t).end;this.text.data=this.getAttribute(`layout`)===`compact`?`-${M(Math.max(0,r-e.media.currentTime))}`:M(r)}};customElements.get(`mbx-duration`)===void 0&&customElements.define(Qn,da);var fa=`:host{color:var(--mbx-text);font:400 .9375em / 1.4 var(--mbx-font);text-align:center;background:#000000bf;justify-content:center;align-items:center;padding:1.0667em;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}:host([hidden]){display:none}[part~=box]{flex-direction:column;align-items:center;display:flex}[part~=box]>:not([hidden])~:not([hidden]){margin-top:.5333em}[part~=title]{font-size:1.2em;font-weight:600}[part~=detail]{color:var(--mbx-error);font-family:monospace;font-size:.8667em}[part~=message]{max-width:32em}[part~=actions]>:not([hidden])~:not([hidden]){margin-left:.5333em}::slotted(*){box-sizing:border-box;margin-left:.5333em;line-height:calc(2.4em - 2px);text-decoration:none;display:inline-block}[part~=action],::slotted(*){height:2.4em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;background:0 0;border:1px solid;padding:0 1.0667em;font-weight:600}[part~=action]:focus,::slotted(:focus){outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}::slotted(:focus:not(:focus-visible)){outline-style:var(--mbx-focus-ring,none)}[part~=action]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}`,pa=class extends R{static get observedAttributes(){return[`label-title`,`label-retry`,`label-blocked`]}constructor(){super();let e=this.attachShadow({mode:`open`}),t=k(`div`,`box`);this.title_=k(`div`,`title`),this.category=k(`span`,`category`),this.code=k(`span`,`code`),this.detail=k(`div`,`detail`),this.detail.append(this.category,k(`span`,`separator`,` · `),this.code),this.message=k(`div`,`message`),this.block=null,this.retry=k(`button`,`action retry`),this.retry.type=`button`,this.retry.addEventListener(`click`,()=>{var e;(e=this.player)==null||e.retry()}),this.more=document.createElement(`slot`);let n=k(`div`,`actions`);n.append(this.retry,this.more),t.append(this.title_,this.detail,this.message,n),e.append(V(fa),t)}connectedCallback(){this.player===null&&(this.hidden=!0),this.hasAttribute(`role`)||this.setAttribute(`role`,`alert`),super.connectedCallback()}show(e){this.block=null,this.category.textContent=e.category,this.code.textContent=e.code,this.render(),this.hidden=!1}showBlock(e){this.block=e,this.render(),this.hidden=e===null}attach(e){let t=e=>{let t=e.detail;t.fatal&&this.show(t)};e.addEventListener(`error`,t),this.keep(()=>{e.removeEventListener(`error`,t)}),this.listen(e.media,[`playing`,`loadstart`],()=>{this.block===null&&(this.hidden=!0)}),this.listen(e,[`sourcechange`],()=>{this.block===null&&(this.hidden=!0)}),this.listen(e,[`blockchange`],()=>{this.showBlock(e.blocked)}),e.error!==null&&this.show(e.error),e.blocked!==null&&this.showBlock(e.blocked),this.render()}detach(){this.hidden=!0}render(){let e=this.block;this.detail.hidden=e!==null,this.retry.hidden=e!==null,this.more.hidden=e!==null,this.message.hidden=e?.message===void 0,e===null?(this.title_.textContent=this.word(`label-title`,`playbackFailed`,`Playback failed`),this.retry.textContent=this.word(`label-retry`,`retry`,`Retry`)):(this.title_.textContent=e.title===void 0?this.word(`label-blocked`,`blocked`,`Not available`):this.pageText(e.title),this.message.textContent=e.message===void 0?``:this.pageText(e.message))}};customElements.get(`mbx-error-screen`)===void 0&&customElements.define(qn,pa);var ma=[`enter`,`exit`],ha=class extends R{static get observedAttributes(){return[`label-enter`,`label-exit`]}constructor(){super(),this.leaves=`device`,this.api=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=mi(ma,e=>L(e===`enter`?`fullscreen`:`fullscreen-exit`));for(let e of ma)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.api)==null||e.toggle()}),e.append(V(z),this.button)}attach(e){let t=zi(e,e.media);this.api=t,this.hidden=!t.supported,this.keep(t.watch(()=>{this.render()})),this.render()}detach(){this.api=null}render(){let e=this.player;if(e===null||this.api===null)return;let t=this.api.active();H(this.slots,t?`exit`:`enter`),this.button.setAttribute(`aria-label`,t?this.word(`label-exit`,`exitFullscreen`,`Exit fullscreen`):this.word(`label-enter`,`enterFullscreen`,`Enter fullscreen`)),e.toggleAttribute(`fullscreen`,t)}};customElements.get(`mbx-fullscreen-button`)===void 0&&customElements.define(Wn,ha);var ga=`:host{display:inline-flex}:host([hidden]){display:none}[part~=button]{height:2.5em;font:inherit;letter-spacing:.06em;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;align-items:center;padding:0 .5em;font-size:.75em;font-weight:700;display:inline-flex}[part~=button]:hover{opacity:1}[part~=button]:disabled{cursor:default;opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=dot]{background:var(--mbx-muted);border-radius:50%;width:.625em;height:.625em;margin-right:.375em;transition:background .2s}:host([at-edge]) [part~=dot]{background:var(--mbx-live);box-shadow:0 0 6px var(--mbx-live)}@media (prefers-reduced-motion:reduce){[part~=dot]{transition:none}}`,_a=class extends R{static get observedAttributes(){return[`text`,`label-live`,`label-at-edge`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=k(`button`,`button`),this.button.type=`button`,this.text=k(`span`,`text`),this.button.append(k(`span`,`dot`),this.text),this.button.addEventListener(`click`,()=>{var e;(e=P(this.player?.engine??null))==null||e.seekToEdge()}),e.append(V(ga),this.button)}connectedCallback(){pi(this),super.connectedCallback()}attach(e){let t=()=>{this.render()};this.listen(e.media,[`timeupdate`,`emptied`],t),this.listen(e,[`sourcechange`],t),this.observe(e,[`live`,`seekable`],t),this.render()}render(){let e=this.player;if(e===null)return;let t=P(e.engine);if(this.hidden=t===void 0,this.text.textContent=this.word(`text`,`live`,`LIVE`),t===void 0)return;let n=e.hasAttribute(`live`)&&!e.hasAttribute(`seekable`)||t.atEdge;this.button.disabled=n,this.toggleAttribute(`at-edge`,n),this.button.setAttribute(`aria-label`,n?this.word(`label-at-edge`,`atLiveEdge`,`At the live edge`):this.word(`label-live`,`goLive`,`Go to the live edge`))}};customElements.get(`mbx-live-button`)===void 0&&customElements.define(tr,_a);var va=`:host{right:calc(var(--mbx-pad,.5em) + .5em);bottom:calc(var(--mbx-marker-lift,3.5em) + .75em);z-index:1;position:absolute}:host([hidden]){display:none}[part~=button]{border-radius:var(--mbx-radius);backdrop-filter:blur(12px);width:auto;height:2.75em;color:var(--mbx-text);font:inherit;white-space:nowrap;background:#1c1c20b8;border:0;align-items:center;padding:0 .85em 0 1.1em;font-size:1.07em;font-weight:600;display:inline-flex}[part~=button]:hover{background:#1c1c20e6}[part~=icon]{fill:none;stroke:currentColor;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round;width:1.25em;height:1.25em;margin-inline-start:.3em}`,ya={"opening-credits":[`skipIntro`,`Skip intro`],"closing-credits":[`skipCredits`,`Skip credits`]},ba=class extends R{static get observedAttributes(){return[`label-opening-credits`,`label-closing-credits`,`label-skip`]}constructor(){super(),this.marker=null,this.resizer=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.text=document.createElement(`span`),this.text.textContent=`Skip`;let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`viewBox`,`0 0 32 32`),t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`part`,`icon`);let n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);n.setAttribute(`d`,`M12 8l8 8l-8 8`),t.append(n),this.button.append(this.text,t),this.button.addEventListener(`click`,()=>{let e=this.player?.media;e!==void 0&&this.marker!==null&&(e.currentTime=this.marker.end)}),e.append(V(z+va),this.button)}connectedCallback(){this.hidden=!0,super.connectedCallback()}attach(e){if(this.listen(e.media,[`timeupdate`,`seeking`,`emptied`],()=>{this.render()}),this.listen(e,[`markerschange`],()=>{this.render()}),this.observe(e,[`upnext`],()=>{this.render()}),typeof ResizeObserver<`u`){this.resizer=new ResizeObserver(()=>{this.fit(e)}),this.resizer.observe(e);let t=e.querySelector(`mbx-control-bar`);t!==null&&this.resizer.observe(t)}this.fit(e),this.render()}detach(){var e;(e=this.resizer)==null||e.disconnect(),this.resizer=null}fit(e){let t=e.querySelector(`mbx-control-bar`),n=t===null?0:Number.parseFloat(getComputedStyle(t).paddingTop)||0,r=t===null?0:t.getBoundingClientRect().height-n;this.style.setProperty(`--mbx-marker-lift`,`${Math.max(0,r)}px`)}render(){let e=this.player;if(this.marker=e?.markers.within(e.media.currentTime).find(e=>e.kind!==`blocked`)??null,this.marker?.kind===`closing-credits`&&e?.hasAttribute(`upnext`)===!0&&(this.marker=null),this.hidden=this.marker===null,this.marker===null)return;let t=this.marker.kind,n=this.word(`label-skip`,`skip`,`Skip`),r=ya[t];this.text.textContent=r===void 0?this.getAttribute(`label-${t}`)??(this.marker.label===void 0?n:`${n} ${this.pageText(this.marker.label)}`):this.word(`label-${t}`,...r)}};customElements.get(`mbx-marker-button`)===void 0&&customElements.define(Kn,ba);var xa=[`mute`,`low`,`high`],Sa=class extends R{static get observedAttributes(){return[`label-mute`,`label-unmute`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=mi(xa,e=>L(e===`mute`?`mute`:e===`low`?`volume-low`:`volume-high`));for(let e of xa)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{this.toggle()}),e.append(V(z),this.button)}toggle(){let e=this.player?.media;e!==void 0&&(e.muted?(e.muted=!1,e.volume===0&&(e.volume=1)):e.muted=!0)}attach(e){this.listen(e.media,[`volumechange`,`emptied`],()=>{this.render()}),this.render()}render(){let e=this.player?.media;if(e===void 0)return;let t=e.muted||e.volume===0;H(this.slots,t?`mute`:e.volume<=.5?`low`:`high`),this.button.setAttribute(`aria-label`,t?this.word(`label-unmute`,`unmute`,`Unmute`):this.word(`label-mute`,`mute`,`Mute`)),this.button.setAttribute(`aria-pressed`,String(e.muted))}};customElements.get(`mbx-mute-button`)===void 0&&customElements.define(Rn,Sa);var Ca=`disablepictureinpicture`;function wa(e,t){return n=>{for(let r of t)e.addEventListener(r,n);let r=new MutationObserver(n);return r.observe(e,{attributes:!0,attributeFilter:[Ca]}),()=>{for(let r of t)e.removeEventListener(r,n);r.disconnect()}}}function Ta(e){let t=e,n=()=>!e.hasAttribute(Ca);return typeof e.requestPictureInPicture==`function`&&document.pictureInPictureEnabled?{supported:!0,allowed:n,active:()=>document.pictureInPictureElement===e,toggle(){(document.pictureInPictureElement===e?document.exitPictureInPicture():e.requestPictureInPicture()).catch(()=>void 0)},watch:wa(e,[`enterpictureinpicture`,`leavepictureinpicture`])}:typeof t.webkitSetPresentationMode==`function`&&t.webkitSupportsPresentationMode?.call(t,`picture-in-picture`)===!0?{supported:!0,allowed:n,active:()=>t.webkitPresentationMode===`picture-in-picture`,toggle(){var e;let n=t.webkitPresentationMode===`picture-in-picture`?`inline`:`picture-in-picture`;(e=t.webkitSetPresentationMode)==null||e.call(t,n)},watch:wa(e,[`webkitpresentationmodechanged`])}:{supported:!1,allowed:n,active:()=>!1,toggle(){},watch:()=>()=>{}}}var Ea=[`enter`,`exit`],Da=class extends R{static get observedAttributes(){return[`label-enter`,`label-exit`]}constructor(){super(),this.leaves=`device`,this.api=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=mi(Ea,e=>L(e===`enter`?`picture-in-picture`:`picture-in-picture-exit`));for(let e of Ea)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.api)==null||e.toggle()}),e.append(V(z),this.button)}attach(e){let t=ri(e);if(t===null)return;let n=Ta(t);this.api=n,this.keep(n.watch(()=>{this.render()})),this.render()}detach(e){this.api=null,e.removeAttribute(`pip`)}render(){let e=this.player;if(e===null||this.api===null)return;let t=this.api.active();this.hidden=!this.api.supported||!this.api.allowed()&&!t,H(this.slots,t?`exit`:`enter`),this.button.setAttribute(`aria-label`,t?this.word(`label-exit`,`exitPip`,`Leave picture in picture`):this.word(`label-enter`,`enterPip`,`Picture in picture`)),e.toggleAttribute(`pip`,t)}};customElements.get(`mbx-pip-button`)===void 0&&customElements.define(Hn,Da);var Oa=[`play`,`pause`,`replay`],ka={play:`Play`,pause:`Pause`,replay:`Replay`},Aa=class extends R{static get observedAttributes(){return Oa.map(e=>`label-${e}`)}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=mi(Oa,L);for(let e of Oa)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{this.toggle()}),e.append(V(z),this.button)}toggle(){let e=this.player?.media;e!==void 0&&(e.paused?e.play().catch(()=>void 0):e.pause())}attach(e){this.listen(e.media,[`play`,`pause`,`ended`,`emptied`],()=>{this.render()}),this.observe(e,hi,()=>{this.render()}),this.render()}render(){let e=this.player;if(e===null)return;let t=e.media.ended?`replay`:gi(e)?`play`:`pause`;H(this.slots,t),this.button.setAttribute(`aria-label`,this.word(`label-${t}`,t,ka[t]))}};customElements.get(`mbx-play-button`)===void 0&&customElements.define(Ln,Aa);var ja=[[/^av(c1|c3)/,`H.264`],[/^h(vc1|ev1)/,`HEVC`],[/^vp0?9/,`VP9`],[/^av01/,`AV1`]];function Ma(e){let t=`${e.codecs??``},${e.supplementalCodecs??``}`;return/(^|[,/])\s*(dvh1|dvhe|dav1|dva1)/.test(t)}function Na(e){return Ma(e)?2:+(e.videoRange===`PQ`||e.videoRange===`HLG`)}function Pa(e){return Math.round(e.frameRate??0)}function Fa(e){let t=e.averageBitrate??e.bitrate;return t<1e6?`${Math.round(t/1e3)} kbps`:`${(t/1e6).toFixed(1)} Mbps`}function Ia(e){let t=e.codecs??``;return ja.find(([e])=>e.test(t))?.[1]}function La(e){if(!(e===void 0||e<720))return e<2160?`HD`:e<4320?`4K`:`8K`}var Ra=[``,`HDR`,`Dolby Vision`];function za(e){let t=[...e].sort((e,t)=>(t.height??0)-(e.height??0)||Pa(t)-Pa(e)||Na(t)-Na(e)||(t.averageBitrate??t.bitrate)-(e.averageBitrate??e.bitrate)),n=t.map(e=>{let t=e.height===void 0?Fa(e):`${e.height}p`,n=Pa(e)>30?String(Pa(e)):``,r=Ra[Na(e)];return[t,[La(e.height),n,r].filter(e=>!!e),`${t}${n}${r&&` ${r}`}`]}),r=n.map(([,,e])=>e),i=r;for(let e of[Fa,Ia])i=i.map((n,r)=>{let a=i.some((e,t)=>t!==r&&e===n),o=e(t[r]);return a&&o!==void 0&&!n.endsWith(o)?`${n} · ${o}`:n});return i=i.map((e,t)=>r.every((n,a)=>n!==r[t]||i[a]===e)?r[t]:e),t.map((e,t)=>{let[r,a,o]=n[t],s=i[t];return[e.id,`${r}${s.slice(o.length)}`,a,s]})}function Ba(e){let t=new Set;return za(e).filter(([,,,e])=>!t.has(e)&&(t.add(e),!0))}var Va=[[`balanced`,2500],[`strong`,1200],[`maximum`,500]];function Ha(e,t){if(e===`off`)return null;let n=Number(e);return Number.isFinite(n)&&n>0?n:t}function Ua(e,t){return Math.max(t,Math.min(...e.map(e=>e.bitrate)))}function Wa(e){let t=e*3600/8e6;return t<100?[Math.round(t),!1]:[Math.round(t/100)/10,!0]}var Ga=`auto`,Ka=`off`,U=`saver`,qa={balanced:[`saverBalanced`,`Balanced`],strong:[`saverStrong`,`Strong`],maximum:[`saverMaximum`,`Maximum`]},Ja=`mbx-data-saver`,Ya={HD:`hd`,"4K":`4k`,"8K":`8k`,50:`fps-50`,60:`fps-60`,HDR:`hdr`},Xa={};for(let e of Object.keys(Ya))Xa[e]=()=>L(Ya[e]);var Za=class extends ki{static get observedAttributes(){return[`label`,`label-auto`,`label-back`,U,`label-saver`,`label-saver-off`,`saver-balanced`,`saver-strong`,`saver-maximum`,`label-saver-balanced`,`label-saver-strong`,`label-saver-maximum`,`label-saver-gb`,`label-saver-mb`]}constructor(){super(...Ai(`quality`)),this.leaves=`device`,this.engine=null,this.playing=void 0,this.capped=!1,H(this.slots,`default`)}name(){return[`quality`,`Quality`]}attach(e){this.observe(e,[U],()=>{this.render()}),this.follow(e,t=>{if(this.engine=t,this.render(),t===null)return;let n=()=>{this.render()},r=()=>{this.playingName()!==this.playing&&this.render()};e.media.addEventListener(`timeupdate`,r);let i=[()=>e.media.removeEventListener(`timeupdate`,r),t.on(`tracks:changed`,n),t.on(`tracks:selected`,n),t.on(`quality:constraints-unsatisfiable`,n),t.on(`quality:pin-unsatisfiable`,n)];return()=>{for(let e of i)e();this.cap(t.quality,null)}})}render(){super.render();let e=this.engine,t=this.player;if(e===null||t===null){this.hidden=!0;return}let n=e.quality,r=Ba(n.selectable),i=[];if(this.hasAttribute(U)&&new Set(n.selectable.map(e=>e.bitrate)).size>1)for(let[e,t]of Va){let n=Ha(this.getAttribute(`${U}-${e}`),t);n!==null&&i.push([e,n])}let a=t.getAttribute(U),o=i.find(([e])=>e===a),s=o===void 0?null:Ua(n.selectable,o[1]*1e3);this.cap(n,n.pinned===null?s:null),this.playing=this.playingName();let c=this.word(`label-auto`,`qualityAuto`,`Auto`),l=[Ga,c,this.playing],u=r.map(([e,t,n])=>[e,t,void 0,void 0,n]),d=e=>({name:`rendition`,items:e,badgeGlyphs:Xa,value:n.pinned??Ga,onSelect:e=>{e===Ga?n.auto():n.pin(e),this.render()}}),f=n.pinned,p=f===null?c:za(n.selectable).find(([e])=>e===f)?.[3]??!1,{added:m}=this.compose(d(i.length>0?[l]:[l,...u]),i.length>0?[this.saver(t,n,i,o?.[0]),d(u)]:[],{detail:p});this.hidden=r.length===0&&!m}saver(e,t,n,r){let i=this.word(`label-saver`,`qualitySaver`,`Data saver`),a=this.word(`label-saver-off`,`saverOff`,`Off`),o=e=>this.word(`label-saver-${e}`,...qa[e]);return{name:U,label:i,glyph:()=>L(`data-saver`),detail:r===void 0?a:o(r),entries:[{name:U,label:i,hideLabel:!0,items:[[Ka,a],...n.map(([e,t])=>[e,o(e),void 0,void 0,[],this.cost(t*1e3)])],value:r??Ka,onSelect:n=>{n===Ka?e.removeAttribute(U):(e.setAttribute(U,n),t.auto()),this.render()}}]}}cost(e){let[t,n]=Wa(e),r=+!!n,i=t.toFixed(r);try{i=t.toLocaleString(this.player?.locale||`en`,{minimumFractionDigits:r,maximumFractionDigits:r})}catch{}return A(n?this.word(`label-saver-gb`,`saverGigabytes`,`up to {amount} GB an hour`):this.word(`label-saver-mb`,`saverMegabytes`,`up to {amount} MB an hour`),{amount:i})}cap(e,t){t===null?(this.capped&&e.release(Ja),this.capped=!1):(e.constraints.get(Ja)?.maxBitrate!==t&&e.constrain(Ja,{maxBitrate:t}),this.capped=!0)}playingName(){let e=this.engine?.quality;if(e===void 0||e.pinned!==null)return;let t=e.playing?.id;return za(e.selectable).find(([e])=>e===t)?.[3]}};customElements.get(`mbx-quality-menu`)===void 0&&customElements.define(rr,Za);var Qa=`:host{text-align:right}`,$a=class extends aa{constructor(){super(Qa)}render(){let e=this.player;if(e===null)return;let t=e.media,n=e.engine,r=P(n)!==void 0;this.hidden=r,r||(this.text.data=`-${M(Math.max(0,Vt(t,n).end-t.currentTime))}`)}};customElements.get(`mbx-remaining-time`)===void 0&&customElements.define($n,$a);var eo=`[part~=button]{position:relative}[part~=rate]{font-variant-numeric:tabular-nums;font-size:.625em;font-weight:700;line-height:1;position:absolute;bottom:.2em;right:0}[part~=rate][hidden]{display:none}`,to=[4,8,16],no=2,ro=[`trick:rate`,`tracks:changed`],io=z+eo,ao=class extends R{static get observedAttributes(){return[`direction`,`rates`,`label`]}constructor(){super(),this.leaves=`device`;let e=this.attachShadow({mode:`open`});this.button=k(`button`,`button`),this.button.type=`button`,this.glyph=document.createElement(`slot`),this.glyph.name=`icon`,this.badge=k(`span`,`rate`),this.badge.hidden=!0,this.button.append(this.glyph,this.badge),this.button.addEventListener(`click`,()=>{this.step()}),e.append(V(io),this.button)}connectedCallback(){this.hidden=!0,super.connectedCallback()}backward(){return this.getAttribute(`direction`)===`backward`}rates(){let e=(this.getAttribute(`rates`)??``).split(/\s+/).map(Number).filter(e=>Number.isFinite(e)&&e>no);return e.length>0?e:to}step(){let e=N(this.player?.engine??null).trick;if(e?.available!==!0)return;let t=this.backward()?-1:1,n=this.rates(),r=e.rate*t,i=r>no?n[n.indexOf(r)+1]:n[0];e.setRate(i===void 0?1:i*t),this.render()}attach(e){let t=()=>{this.render()};this.listen(e.media,[`emptied`],t),this.observe(e,[`live`,`seekable`],t),this.follow(e,e=>{if(t(),e===null)return;let n=ro.map(n=>e.on(n,t));return()=>{for(let e of n)e()}})}render(){let e=N(this.player?.engine??null).trick,t=this.backward(),n=this.player,r=n?.hasAttribute(`live`)===!0&&!n.hasAttribute(`seekable`);this.hidden=e?.available!==!0||r;let i=e?.rate??1,a=t?i<-2:i>no;this.toggleAttribute(`scanning`,a),this.button.setAttribute(`aria-pressed`,String(a)),this.badge.hidden=!a,this.badge.textContent=a?`${Math.abs(i)}×`:``,ut(this.glyph,L(t?`fast-backward`:`fast-forward`));let o=t?this.word(`label`,`rewind`,`Rewind`):this.word(`label`,`fastForward`,`Fast forward`);this.button.setAttribute(`aria-label`,o)}};customElements.get(`mbx-scan-button`)===void 0&&customElements.define(Vn,ao);function oo(e,t,n){return Math.min(n,Math.max(t,e))}function so(e){let{onInput:t}=e,n=k(`div`,`slider`);n.setAttribute(`role`,`slider`),n.tabIndex=0;let r=k(`div`,`rail`),i=k(`div`,`track`),a=k(`div`,`fill`),o=k(`div`,`thumb`);i.append(a),r.append(i,o),n.append(r);let s=0,c=1,l=0,u=!1,d=!1;function f(){let e=`:${(c>s?(l-s)/(c-s):0)*100}%`;a.style.cssText=(d?`height`:`width`)+e,o.style.cssText=(d?`bottom`:`left`)+e}function p(e){let t=r.getBoundingClientRect(),n=d?t.height:t.width;if(n===0)return s;let i=d?t.bottom-e.clientY:e.clientX-t.left;return s+oo(i/n,0,1)*(c-s)}function m(t){u=t,e.onDrag(t)}function h(e){if(e.button===0){e.preventDefault(),m(!0);try{n.setPointerCapture(e.pointerId)}catch{}t(p(e),!1)}}function g(e){u&&(e.buttons===0?_(e):t(p(e),!1))}function _(e){u&&(m(!1),t(p(e),!1))}function v(){u&&m(!1)}function y(n){if(n.defaultPrevented)return;let r;switch(n.key){case`ArrowRight`:case`ArrowUp`:r=l+e.step();break;case`ArrowLeft`:case`ArrowDown`:r=l-e.step();break;case`PageUp`:r=l+e.page();break;case`PageDown`:r=l-e.page();break;case`Home`:r=s;break;case`End`:r=c;break;default:return}n.preventDefault(),t(oo(r,s,c),!0)}return n.addEventListener(`pointerdown`,h),n.addEventListener(`pointermove`,g),n.addEventListener(`pointerup`,_),n.addEventListener(`pointercancel`,v),n.addEventListener(`lostpointercapture`,v),n.addEventListener(`keydown`,y),{root:n,track:i,rail:r,label(e){n.setAttribute(`aria-label`,e)},dragging(){return u},range(e,t){s=e,c=t,n.setAttribute(`aria-valuemin`,String(e)),n.setAttribute(`aria-valuemax`,String(t)),f()},set(e,t){l=oo(e,s,c),n.setAttribute(`aria-valuenow`,String(l)),n.setAttribute(`aria-valuetext`,t),f()},vertical(e){d=e,e?n.setAttribute(`aria-orientation`,`vertical`):n.removeAttribute(`aria-orientation`),f()},dispose(){n.removeEventListener(`pointerdown`,h),n.removeEventListener(`pointermove`,g),n.removeEventListener(`pointerup`,_),n.removeEventListener(`pointercancel`,v),n.removeEventListener(`lostpointercapture`,v),n.removeEventListener(`keydown`,y)}}}var co=`:host,[part~=slider]{flex:1}[part~=thumb]{width:1em;height:1em;margin:-.5em 0 0 -.5em;box-shadow:0 1px 3px #0006}[part~=buffered]{position:absolute;top:0;bottom:0;left:0;right:0}[part~=blocked]{pointer-events:none;position:absolute;top:0;bottom:0;left:0;right:0}[part~=blocked-range]{background:var(--mbx-blocked,#000000bf);position:absolute;top:0;bottom:0}[part~=break]{background:var(--mbx-ad,#f5c518);width:.25em;margin-left:-.125em;position:absolute;top:0;bottom:0}[part~=break][part~=span]{margin-left:0}[part~=break][part~=played]{opacity:.4}[part~=spot]{background:var(--mbx-spot,var(--mbx-text));opacity:.75;pointer-events:none;border-radius:1px;width:.125em;height:.875em;margin:-.4375em 0 0 -.0625em;position:absolute;top:50%}[part~=spot][part~=current]{opacity:1;height:1.25em;margin-top:-.625em}[part~=buffered-range]{background:var(--mbx-tint,#ffffff4d);position:absolute;top:0;bottom:0}[part~=hover]{background:var(--mbx-text);width:.125em;margin-left:-1px;position:absolute;top:0;bottom:0}[part~=edge]{background:var(--mbx-live);width:.125em;margin-left:-1px;position:absolute;top:0;bottom:0}[part~=preview]{z-index:1;background:var(--mbx-surface);border-radius:var(--mbx-radius);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;flex-direction:column;align-items:center;margin-bottom:.3077em;padding:.1538em;font-size:.8125em;display:flex;position:absolute;bottom:100%;transform:translate(-50%)}[part~=preview]>:not([hidden])~:not([hidden]){margin-top:.125em}[part~=preview-image]{border-radius:2px;position:relative;overflow:hidden}[part~=preview-frame]{border-radius:2px;display:block}[part~=preview-tile]{transform-origin:0 0;background-repeat:no-repeat;position:absolute;top:0;left:0}[part~=preview-time]{padding:0 .3077em}[part~=preview-title]{text-overflow:ellipsis;max-width:18.4615em;padding:0 .3077em;overflow:hidden}[hidden]{display:none}`,lo=5,uo=1e3,fo=400,po=8,mo=12,ho=500,go=[`Escape`,`GoBack`,`BrowserBack`],_o=30,vo=3,yo=10,bo=30,xo=2,So=[`timeupdate`,`progress`,`durationchange`,`loadedmetadata`,`seeking`,`seeked`,`emptied`],Co=di+co;function wo(e){return`${e*100}%`}function To(e,t){if(e.length===0)return``;let n=[`#000 0`];for(let r of e){let e=wo(j(r,t)),i=`calc(${e} - ${xo/2}px)`,a=`calc(${e} + ${xo/2}px)`;n.push(`#000 ${i}`,`transparent ${i}`,`transparent ${a}`,`#000 ${a}`)}return n.push(`#000 100%`),`linear-gradient(to right, ${n.join(`, `)})`}var Eo=class extends R{static get observedAttributes(){return[`label`,`label-of`,`label-behind`,`label-blocked`,`live-window`,`chapters`,`scrub`,`preview`,`key-mode`]}constructor(){super(),this.range=Pt,this.pending=null,this.written=null,this.since=0,this.frame=0,this.divided=``,this.list=[],this.drag=`none`,this.dragged=null,this.resume=!1,this.asked=0,this.shown=0,this.target=null,this.commitTimer=0,this.moves=0,this.lastMove=0;let e=this.attachShadow({mode:`open`});this.bar=so({step:()=>this.keyStep(),page:()=>B(this,`page`,_o),onInput:(e,t)=>{t&&this.previewing()?this.aim(e):this.input(e)},onDrag:e=>{this.toggleAttribute(`dragging`,e),e?this.dragStart():this.dragEnd()}}),this.buffered=k(`div`,`buffered`),this.blocked=k(`div`,`blocked`),this.breaks=k(`div`,`breaks`),this.hover=k(`div`,`hover`),this.edge=k(`div`,`edge`),this.hover.hidden=!0,this.edge.hidden=!0,this.bar.track.prepend(this.buffered),this.bar.track.append(this.blocked,this.breaks,this.hover,this.edge),this.spots=k(`div`,`spots`),this.bar.track.after(this.spots),this.preview=k(`div`,`preview`),this.image=k(`div`,`preview-image`),this.tile=k(`div`,`preview-tile`),this.time=k(`span`,`preview-time`),this.caption=k(`span`,`preview-title`),this.caption.hidden=!0,this.image.append(this.tile),this.image.hidden=!0,this.frameCanvas=k(`canvas`,`preview-frame`),this.frameCanvas.hidden=!0,this.preview.append(this.frameCanvas,this.image,this.caption,this.time),this.preview.hidden=!0,this.bar.root.append(this.preview),this.bar.root.addEventListener(`pointermove`,e=>{this.point(e)}),this.bar.root.addEventListener(`pointerleave`,()=>{this.target===null&&this.leave()}),this.bar.root.addEventListener(`blur`,()=>{this.target!==null&&this.commit()}),e.append(V(Co),this.bar.root)}connectedCallback(){pi(this),super.connectedCallback()}isLive(){return P(this.player?.engine??null)!==void 0}chaptered(e){if(this.list.length===0)return!1;let t=this.getAttribute(`chapters`);if(t===null)return!0;let n=t.split(/\s+/);return n.includes(e)||!n.some(e=>e===`divided`||e===`titles`||e===`none`)}paintChapters(){let e=To(this.chaptered(`divided`)&&this.list.length>1?this.list.slice(1).map(e=>e.start):[],this.range),t=`${e}|${this.range.start}|${this.range.end}`;if(t===this.divided)return;this.divided=t;let n=this.bar.track.style;n.setProperty(`mask-image`,e===``?``:e),n.setProperty(`-webkit-mask-image`,e===``?``:e)}say(e){let t=this.player?.engine??null;if(!this.isLive()){let t=this.word(`label-of`,`seekOf`,`{current} of {duration}`);return Number.isFinite(this.range.end)&&this.range.end>0?A(t,{current:M(e),duration:M(this.range.end)}):M(e)}let n=A(this.word(`label-behind`,`behindLive`,`{time} behind live`),{time:M(this.range.end-e)}),r=Wt(t,e);return r===null?n:`${r}, ${n}`}label(e){return this.isLive()?Wt(this.player?.engine??null,e)??`-${M(this.range.end-e)}`:M(e)}dragStart(){var e;let t=N(this.player?.engine??null).trick,n=this.getAttribute(`scrub`),r=n!==null&&n!==`false`&&n!==`off`;this.dragged=null;let i=this.player?.media.paused===!1?`playing`:`paused`;if((e=this.player)==null||e.setAttribute(`scrubbing`,i),this.remote())this.resume=!1,this.drag=`hold`;else if(r&&t?.available===!0)t.scrubStart(),this.drag=`scrub`;else{let e=this.player?.media;this.resume=e!==void 0&&!e.paused,e?.pause(),this.drag=`seek`}}dragEnd(){queueMicrotask(()=>{this.drag!==`none`&&this.settle(this.dragged)})}settle(e){let t=this.drag;this.drag=`none`,this.dragged=null;let n=this.written;this.written=null;let r=this.player;if(r!==null){if(t===`scrub`){let t=N(r.engine).trick;e===null?t?.scrubEnd():t?.scrubEnd(e)}else e!==null&&e!==n&&(r.media.currentTime=e),this.resume&&r.media.play().catch(()=>void 0),this.resume=!1;r.removeAttribute(`scrubbing`)}}previewing(){return this.getAttribute(`key-mode`)===`preview`}keyStep(){let e=B(this,`step`,lo);return this.previewing()?e*this.growth():e}growth(){let e=performance.now();return e-this.lastMove>fo&&(this.moves=0),this.moves+=1,this.lastMove=e,Math.min(mo,1+Math.floor(this.moves/po))}aim(e){let t=Math.min(this.range.end,Math.max(this.range.start,e));this.target=t,this.bar.set(t,this.say(t));let n=this.range.end-this.range.start;n>0&&this.previewAt((t-this.range.start)/n),clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>{this.commit()},uo)}commit(){let e=this.target;this.stopAiming();let t=this.player?.media;e!==null&&t!==void 0&&(t.currentTime=e)}cancel(){this.stopAiming(),this.render()}stopAiming(){clearTimeout(this.commitTimer),this.commitTimer=0,this.target=null,this.moves=0,this.leave()}input(e){let t=this.player?.media;if(t!==void 0){if(this.bar.set(e,this.say(e)),!this.bar.dragging())this.pending=null,this.drag===`none`?t.currentTime=e:this.settle(e);else if(this.dragged=e,this.drag!==`hold`){if(this.drag===`scrub`){var n;(n=N(this.player?.engine??null).trick)==null||n.scrubTo(e)}else this.pending=e,this.queue()}}}queue(){this.frame===0&&(this.frame=requestAnimationFrame(()=>{this.frame=0,this.flush()}))}flush(){let e=this.player?.media,t=this.pending;if(t===null||e===void 0)return;let n=performance.now();e.seeking&&n-this.since<ho?this.queue():(this.pending=null,t!==e.currentTime&&(e.currentTime=t,this.since=n,this.drag===`seek`&&(this.written=t)))}previewWidth(){let e=Number.parseFloat(getComputedStyle(this.preview).getPropertyValue(`--mbx-preview-width`));return Number.isFinite(e)&&e>0?e:yo*(Number.parseFloat(getComputedStyle(this).fontSize)||16)}sources(){let e=this.getAttribute(`preview`);if(e===`none`)return[];let t=(e??``).split(/\s+/).filter(e=>e===`frames`||e===`tiles`);return t.length>0?t:[`frames`,`tiles`]}paintTile(e){if(this.image.hidden=e===null,e===null)return;let t=this.previewWidth()/e.width;this.image.style.width=`${e.width*t}px`,this.image.style.height=`${e.height*t}px`,this.tile.style.width=`${e.width}px`,this.tile.style.height=`${e.height}px`,this.tile.style.backgroundImage=`url("${e.url}")`,this.tile.style.backgroundPosition=`-${e.x}px -${e.y}px`,this.tile.style.transform=`scale(${t})`}paintPicture(e){let t=this.drag===`scrub`?[]:this.sources(),n=N(this.player?.engine??null),r=n.trick,i=t.includes(`frames`)&&r?.previews===!0,a=t.includes(`tiles`)?n.thumbnails?.at(e)??null:null;if(a!==null&&(t[0]===`tiles`||!i)){this.asked+=1,this.shown=this.asked,this.frameCanvas.hidden=!0,this.paintTile(a);return}if(!i||r===void 0){this.frameCanvas.hidden=!0,this.paintTile(null);return}this.asked+=1;let o=this.asked,s=this.previewWidth();r.frameAt(e,{width:Math.round(s*devicePixelRatio)}).then(e=>{var t;if(e===null||o<this.shown||this.preview.hidden)return;this.shown=o;let n=this.frameCanvas;n.width=e.width,n.height=e.height,n.style.width=`${s}px`,n.style.height=`${e.height/e.width*s}px`,(t=n.getContext(`2d`))==null||t.drawImage(e,0,0),n.hidden=!1,this.image.hidden=!0},()=>void 0),this.frameCanvas.hidden&&this.paintTile(a)}blockedRanges(){return(this.player?.markers.list??[]).filter(e=>e.kind===`blocked`)}paintRanges(e,t,n){var r;let i=Rt(t,this.range);for(;e.childElementCount>i.length;)(r=e.lastElementChild)==null||r.remove();for(;e.childElementCount<i.length;)e.append(k(`div`,n));let a=0;for(let t of e.children){let e=i[a];if(a+=1,e===void 0)break;let n=t;n.style.left=wo(e[0]),n.style.width=wo(e[1]-e[0])}}paintBreaks(){var e;let{start:t,end:n}=this.range,r=(this.player?.breaks.list??[]).filter(e=>e.start>=t&&e.start<=n);for(;this.breaks.childElementCount>r.length;)(e=this.breaks.lastElementChild)==null||e.remove();for(;this.breaks.childElementCount<r.length;)this.breaks.append(k(`div`,`break`));r.forEach((e,t)=>{let r=this.breaks.children[t],i=e.end!==void 0&&e.end>e.start;r.setAttribute(`part`,`break${i?` span`:``}${e.played===!0?` played`:``}`),r.style.left=wo(j(e.start,this.range)),r.style.width=i?wo(j(Math.min(e.end??n,n),this.range)-j(e.start,this.range)):``})}paintSpots(){var e;let{start:t,end:n}=this.range,r=(this.player?.spots.list??[]).filter(e=>e.time>=t&&e.time<=n);for(;this.spots.childElementCount>r.length;)(e=this.spots.lastElementChild)==null||e.remove();for(;this.spots.childElementCount<r.length;)this.spots.append(k(`div`,`spot`));r.forEach((e,t)=>{let n=this.spots.children[t];n.setAttribute(`part`,e.current===!0?`spot current`:`spot`),n.style.left=wo(j(e.time,this.range))})}worthSeeking(){let e=B(this,`live-window`,vo);if(e===0)return!0;let t=Ut(this.player?.engine??null)??bo;return this.range.end-this.range.start>=e*t}point(e){let t=this.bar.rail.getBoundingClientRect();if(t.width===0||this.range.end<=this.range.start)return;let n=Math.min(1,Math.max(0,(e.clientX-t.left)/t.width));this.hover.hidden=!1,this.hover.style.left=wo(n),this.previewAt(n)}previewAt(e){let t=this.bar.rail.getBoundingClientRect();if(t.width===0||this.range.end<=this.range.start)return;this.preview.hidden=!1;let n=Lt(e,this.range);this.time.textContent=this.label(n);let r=this.chaptered(`titles`)?this.list[en(this.list,n)]:void 0,i=this.player?.markers.within(n).find(e=>e.kind===`blocked`),a=i?i.label===void 0?this.word(`label-blocked`,`blocked`,`Not available`):this.pageText(i.label):r?.title??``;this.caption.hidden=a===``,this.caption.textContent=a,i?(this.image.hidden=!0,this.frameCanvas.hidden=!0):this.paintPicture(n);let o=this.bar.root.getBoundingClientRect(),s=this.preview.offsetWidth/2,c=t.left-o.left+e*t.width;this.preview.style.left=`${Math.min(o.width-s,Math.max(s,c))}px`}leave(){this.hover.hidden=!0,this.preview.hidden=!0,this.frameCanvas.hidden=!0}attach(e){let t=()=>{this.render()};this.listen(e.media,So,t),this.listen(e.media,[`seeked`],()=>{this.flush()}),this.keep(tn(e,t)),this.listen(e,[`markerschange`,`breakschange`,`spotschange`],t),this.listen(e,[`sourcechange`],()=>{this.drag=`none`,this.stopAiming(),this.render()}),this.listen(e,[`seekkey`],t=>{let n=t;!this.previewing()||this.hidden||n.defaultPrevented||(n.preventDefault(),this.aim((this.target??e.media.currentTime)+n.detail.by*this.growth()))}),this.listen(e,[`keydown`],e=>{let t=e;if(!(this.target===null||t.defaultPrevented)){if(t.key===`Enter`&&!(t.composedPath()[0]instanceof HTMLButtonElement))this.commit();else if(go.includes(t.key))this.cancel();else return;t.preventDefault()}}),this.render()}detach(e){cancelAnimationFrame(this.frame),this.frame=0,this.pending=null,this.drag!==`none`&&this.settle(null),this.stopAiming(),e.removeAttribute(`live`),e.removeAttribute(`seekable`),e.removeAttribute(`scrubbing`)}render(){let e=this.player;if(e===null)return;let t=e.media,n=e.engine,r=P(n),i=r!==void 0;this.range=Vt(t,n),this.list=$t(t,n),this.bar.label(this.word(`label`,`seek`,`Seek`)),this.bar.range(this.range.start,this.range.end),this.paintRanges(this.buffered,Ft(t.buffered),`buffered-range`),this.paintRanges(this.blocked,this.blockedRanges(),`blocked-range`),this.paintBreaks(),this.paintSpots(),this.paintChapters(),this.edge.hidden=!i,r!==void 0&&r.edge!==null&&(this.edge.style.left=wo(j(r.edge,this.range)));let a=!i||this.worthSeeking();this.hidden=!a,e.toggleAttribute(`live`,i),e.toggleAttribute(`seekable`,a),!this.bar.dragging()&&this.target===null&&this.bar.set(t.currentTime,this.say(t.currentTime))}};customElements.get(`mbx-seek-bar`)===void 0&&customElements.define(er,Eo);var Do=class extends ki{static get observedAttributes(){return[`label`,`label-back`]}constructor(){super(...Ai(`settings`)),H(this.slots,`default`)}name(){return[`settings`,`Settings`]}attach(e){this.render()}render(){super.render();let{added:e}=this.compose({name:`setting`,items:[],value:``,onSelect:()=>{}});this.hidden=!e}};customElements.get(`mbx-settings-menu`)===void 0&&customElements.define(ur,Do);var Oo=10;function ko(e,t){let n=e?`seek-backward`:`seek-forward`;return t===5||t===10||t===15||t===30?`${n}-${t}`:n}var Ao=class extends R{static get observedAttributes(){return[`seconds`,`label`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.glyph=document.createElement(`slot`),this.glyph.name=`icon`,this.button.append(this.glyph),this.button.addEventListener(`click`,()=>{this.skip()}),e.append(V(z),this.button)}seconds(){let e=Number(this.getAttribute(`seconds`)??Oo);return Number.isFinite(e)?e:Oo}skip(){let e=this.player?.media;if(e===void 0)return;let t=e.seekable,n=Number.isFinite(e.duration)?e.duration:t.length>0?t.end(t.length-1):e.currentTime;e.currentTime=Math.min(n,Math.max(0,e.currentTime+this.seconds()))}attach(e){this.render()}render(){let e=this.seconds(),t=e<0,n=Math.abs(e);ut(this.glyph,L(ko(t,n)));let r=t?this.word(`label`,`skipBack`,`Back {seconds} seconds`):this.word(`label`,`skipForward`,`Forward {seconds} seconds`);this.button.setAttribute(`aria-label`,A(r,{seconds:n}))}};customElements.get(`mbx-skip-button`)===void 0&&customElements.define(Bn,Ao);var jo=`:host{flex:auto;display:block}`,Mo=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`}).append(V(jo))}};customElements.get(`mbx-spacer`)===void 0&&customElements.define(In,Mo);var No=[.5,.75,1,1.25,1.5,2],Po=class extends ki{static get observedAttributes(){return[`rates`,`label`,`label-normal`,`label-back`]}constructor(){super(...Ai(`playback-speed`)),this.value=k(`span`,`value`),this.menu.button.append(this.value),this.leaves=`device`,H(this.slots,`default`)}name(){return[`speed`,`Playback speed`]}rates(){let e=this.getAttribute(`rates`);if(e===null)return No;let t=e.split(/\s+/).map(Number).filter(e=>Number.isFinite(e)&&e>0);return t.length===0?No:t}attach(e){this.listen(e.media,[`ratechange`],()=>{this.render()}),this.render()}render(){super.render();let e=this.player?.media;if(e===void 0)return;let t=this.word(`label-normal`,`speedNormal`,`Normal`),n=this.rates().map(e=>[String(e),e===1?t:`${e}×`]),r=String(e.playbackRate);n.some(([e])=>e===r)||n.push([r,`${r}×`]),this.value.textContent=n.find(([e])=>e===r)?.[1]??``,this.compose({name:`rate`,items:n,value:r,onSelect:t=>{e.playbackRate=Number(t)}})}};customElements.get(`mbx-speed-menu`)===void 0&&customElements.define(nr,Po);var Fo=`:host{pointer-events:none;width:2.75em;height:2.75em;color:var(--mbx-text);filter:drop-shadow(0 1px 3px #00000080);margin:-1.375em 0 0 -1.375em;display:none;position:absolute;top:50%;left:50%}:host([waiting]){display:block}:host([hidden]){display:none}[part~=ring]{box-sizing:border-box;border:3px solid #ffffff38;border-top-color:currentColor;border-radius:50%;width:100%;height:100%;animation:.8s linear infinite mbx-turn}[part~=ring][hidden],slot[hidden]{display:none}::slotted(*){width:100%;height:100%}@keyframes mbx-turn{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){[part~=ring]{animation:none}}`,Io=[`waiting`,`playing`,`canplay`,`emptied`,`play`,`pause`],Lo=class extends R{static get observedAttributes(){return[`label`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.ring=document.createElement(`div`),this.ring.setAttribute(`part`,`ring`),this.slot_=document.createElement(`slot`),this.slot_.name=`icon`,this.slot_.addEventListener(`slotchange`,()=>{this.ring.hidden=this.slot_.assignedNodes().length>0}),e.append(V(Fo),this.ring,this.slot_)}connectedCallback(){this.hasAttribute(`role`)||this.setAttribute(`role`,`status`),super.connectedCallback()}attach(e){let t=e.media;this.listen(t,Io,()=>{this.render()}),this.observe(e,hi,()=>{this.render()}),this.render()}detach(){this.removeAttribute(`waiting`)}render(){let e=this.player;e!==null&&(this.setAttribute(`aria-label`,this.word(`label`,`loading`,`Loading`)),this.toggleAttribute(`waiting`,e.hasAttribute(`waiting`)&&!gi(e)))}};customElements.get(`mbx-spinner`)===void 0&&customElements.define(Jn,Lo);var Ro=`:host{--mbx-tooltip:none;top:var(--mbx-start-top,50%);margin:-2.5em 0 0 -2.5em;position:absolute;left:50%}[part~=button]{z-index:0;width:5em;height:5em;color:var(--mbx-text);background:0 0;border:0;transition:color .15s;position:relative}[part~=button]:before{content:"";display:var(--mbx-start-plate,block);z-index:-1;background:var(--mbx-surface);opacity:.88;clip-path:polygon(0 0,79% 0,100% 21%,100% 100%,21% 100%,0 79%);transition:opacity .15s,background .15s;position:absolute;top:0;bottom:0;left:0;right:0}[part~=button]:hover{color:var(--mbx-surface)}[part~=button]:hover:before{background:var(--mbx-accent);opacity:1}:host([cramped]){display:none}[part~=icon],::slotted(*){width:3em;height:3em}slot[name=icon-play]>[part~=icon]{margin-left:.125em}@media (prefers-reduced-motion:reduce){[part~=button],[part~=button]:before{transition:none}}`,zo=[`play`,`replay`],Bo=z+Ro,Vo=class extends R{static get observedAttributes(){return[`label-play`,`label-replay`]}constructor(){super(),this.failed=!1,this.resizer=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=mi(zo,L);for(let e of zo)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.player)==null||e.media.play().catch(()=>void 0)}),e.append(V(Bo),this.button)}attach(e){let t=e.media;this.listen(t,[`play`,`pause`,`ended`,`waiting`,`canplay`],()=>{this.render()}),this.listen(t,[`playing`,`loadstart`],()=>{this.failed=!1,this.render()}),this.listen(e,[`sourcechange`],()=>{this.failed=!1,this.render()}),this.observe(e,hi,()=>{this.render()});let n=e=>{e.detail.fatal&&(this.failed=!0,this.render())};if(e.addEventListener(`error`,n),this.keep(()=>{e.removeEventListener(`error`,n)}),this.failed=e.error!==null,typeof ResizeObserver<`u`){this.resizer=new ResizeObserver(()=>{this.fit(e)}),this.resizer.observe(e);let t=e.querySelector(`mbx-control-bar`);t!==null&&this.resizer.observe(t)}this.fit(e),this.render()}detach(){var e;(e=this.resizer)==null||e.disconnect(),this.resizer=null,this.removeAttribute(`cramped`),this.style.removeProperty(`--mbx-start-top`)}fit(e){let t=e.querySelector(`mbx-control-bar`);if(t===null){this.removeAttribute(`cramped`),this.style.removeProperty(`--mbx-start-top`);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=r.top+(Number.parseFloat(getComputedStyle(t).paddingTop)||0);this.style.setProperty(`--mbx-start-top`,`${(n.height+i-n.top)/4}px`);let a=this.hidden,o=this.hasAttribute(`cramped`);this.hidden=!1,this.removeAttribute(`cramped`);let s=this.button.getBoundingClientRect().bottom>r.top;this.hidden=a,this.toggleAttribute(`cramped`,s),s!==o&&this.render()}render(){let e=this.player?.media;if(e===void 0)return;let t=e.ended?`replay`:`play`;H(this.slots,t),this.button.setAttribute(`aria-label`,t===`play`?this.word(`label-play`,`play`,`Play`):this.word(`label-replay`,`replay`,`Replay`));let n=this.player;this.hidden=this.failed||n!==null&&!gi(n)}};customElements.get(`mbx-start-button`)===void 0&&customElements.define(Gn,Vo);var Ho=`off`,Uo=`subtitle-size`,Wo=`subtitle-background`,Go=[[`small`,`sizeSmall`,`Small`],[`medium`,`sizeMedium`,`Medium`],[`large`,`sizeLarge`,`Large`],[`xlarge`,`sizeExtraLarge`,`Extra large`]],Ko=[[`none`,`backgroundNone`,`None`],[`dark`,`backgroundDark`,`Dark`],[`solid`,`backgroundSolid`,`Solid`]],qo=[`off`,`on`],Jo=class extends ki{static get observedAttributes(){return[`label`,`label-back`,`label-off`,`label-track`,`label-settings`,`label-size`,`label-background`,`label-sdh`,`label-cc`,...Go.map(([e])=>`label-${e}`),...Ko.map(([e])=>`label-${e}`)]}constructor(){super(qo,e=>L(e===`on`?`subtitles-on`:`subtitles`)),this.leaves=`remote`,this.engine=null,H(this.slots,`off`)}name(){return[`subtitles`,`Subtitles`]}looks(e,t,n,r,i,a,o,s){let c=e.getAttribute(t),l=c!==null&&a.some(([e])=>e===c)?c:o,u=this.word(`label-${n}`,r,i),d=a.map(([e,t,n])=>[e,this.word(`label-${e}`,t,n)]);return{name:n,label:u,glyph:()=>L(s),detail:d.find(([e])=>e===l)?.[1]??``,entries:[{name:n,label:u,hideLabel:!0,items:d,value:l,onSelect:n=>{e.setAttribute(t,n),this.render()}}]}}attach(e){this.follow(e,t=>{this.engine=t,this.render();let n=()=>{this.render()};return t===null?bi(e.media,`textTracks`,n):Ni(t,n)})}native(e){let t=this.word(`label-sdh`,`sdh`,`SDH`),n=e.map((e,n)=>[String(n),e.label,e.language,e.kind===`captions`?[t]:[],[]]),r=e.findIndex(e=>e.mode===`showing`);return[n,r===-1?null:String(r)]}render(){super.render();let e=this.engine,t=this.player,n=e===null&&t!==null?yi(t,`textTracks`)?.filter(e=>e.kind===`subtitles`||e.kind===`captions`):void 0;if(t===null||e===null&&n===void 0){this.hidden=!0;return}let r=this.word(`label-cc`,`closedCaptions`,`CC`),i=this.word(`label-sdh`,`sdh`,`SDH`),[a,o]=n===void 0?Mi(e,`text`,e=>[...e.instreamId===void 0?[]:[r],...p(e)?[i]:[]],e=>e.forced!==!0):this.native(n),s=this.word(`label-track`,`track`,`Track`),c=[[Ho,this.word(`label-off`,`subtitlesOff`,`Off`)],...dn(a,s,t.locale||void 0)],l=t=>{if(n!==void 0){for(let e of n)e.mode=`disabled`;let e=n[Number(t)];e!==void 0&&(e.mode=`showing`)}else t===Ho?e?.tracks.deselect(`text`):e?.tracks.select(t)},{added:u,active:d}=this.compose({name:`track`,label:s,hideLabel:!0,items:c,badgeGlyphs:{[r]:()=>L(`closed-captions`),[i]:()=>L(`sdh`)},value:o??Ho,onSelect:e=>{l(e),this.render()}},[{name:`settings`,label:this.word(`label-settings`,`subtitleSettings`,`Settings`),entries:[this.looks(t,Uo,`size`,`subtitleSize`,`Size`,Go,`medium`,`text-size`),this.looks(t,Wo,`background`,`subtitleBackground`,`Background`,Ko,`dark`,`text-background`)]}],{at:1,off:()=>{l(Ho)}});H(this.slots,o===null&&!d?`off`:`on`),this.hidden=a.length===0&&!u}};customElements.get(`mbx-subtitles-menu`)===void 0&&customElements.define(or,Jo);var Yo=`:host{padding:4.5em calc(var(--mbx-pad) + .5em) calc(var(--mbx-bar-rows,0px) + .75em);color:var(--mbx-text);font:400 1em / 1.35 var(--mbx-font);text-shadow:0 1px 2px #0006;pointer-events:none;background:linear-gradient(#0000,#0000004d 55%,#0000008c);align-items:flex-end;display:flex;position:absolute;bottom:0;left:0;right:0}:host([playing]),:host([empty]),:host([hidden]){display:none}[part~=artwork]{border-radius:var(--mbx-radius);object-fit:cover;flex:none;width:auto;max-width:8em;height:4.5em;margin-right:.875em;box-shadow:0 0 0 1px #ffffff24}[part~=artwork][hidden]{display:none}[part~=text]{flex-direction:column;min-width:0;max-width:60ch;font-size:.875em;display:flex}[part~=text]>:not([hidden])~:not([hidden]){margin-top:.1429em}[part~=heading]{letter-spacing:-.01em;white-space:nowrap;text-overflow:ellipsis;font-size:1.4286em;font-weight:600;line-height:1.2;overflow:hidden}[part~=subheading]{color:#ffffffc7;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}[part~=heading]:empty,[part~=subheading]:empty{display:none}:host([artwork]) [part~=heading]:not(:empty){white-space:normal;-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box}:host([artwork][subheading]) [part~=heading]:not(:empty){-webkit-line-clamp:2}:host([layout=compact]){padding:.75em calc(var(--mbx-pad) + .5em) 2.5em;background:linear-gradient(#0000008c,#0000);align-items:flex-start;top:0;bottom:auto}:host([layout=compact]:not([full])) [part~=artwork],:host([layout=compact]:not([full])) [part~=subheading]{display:none}:host([layout=compact]:not([full])) [part~=text] [part~=heading]:not(:empty){white-space:nowrap;font-size:1.1429em;display:block}`,Xo=class extends R{static get observedAttributes(){return[`heading`,`subheading`,`artwork`]}constructor(){super(),this.resizer=null;let e=this.attachShadow({mode:`open`});this.artwork=k(`img`,`artwork`),this.artwork.alt=``,this.artwork.hidden=!0;let t=k(`div`,`text`);this.heading=k(`div`,`heading`),this.subheading=k(`div`,`subheading`),t.append(this.heading,this.subheading),e.append(V(Yo),this.artwork,t)}attach(e){if(this.listen(e.media,[`play`,`pause`,`ended`,`emptied`],()=>{this.state(e)}),this.observe(e,hi,()=>{this.state(e)}),this.listen(e,[`programmechange`],()=>{this.render()}),typeof ResizeObserver<`u`){this.resizer=new ResizeObserver(()=>{this.fit(e)}),this.resizer.observe(e);let t=e.querySelector(`mbx-control-bar`);t!==null&&this.resizer.observe(t)}this.fit(e),this.state(e),this.render()}detach(){var e;(e=this.resizer)==null||e.disconnect(),this.resizer=null,this.removeAttribute(`playing`),this.style.removeProperty(`--mbx-bar-rows`)}state(e){this.toggleAttribute(`playing`,!gi(e))}fit(e){let t=e.querySelector(`mbx-control-bar`),n=0;if(t!==null){let e=Number.parseFloat(getComputedStyle(t).paddingTop)||0;n=Math.max(0,t.getBoundingClientRect().height-e)}this.style.setProperty(`--mbx-bar-rows`,`${n}px`)}render(){var e;let t=(e=this.player)==null||(e=e.programme)==null?void 0:e.metadata,n=this.getAttribute(`heading`)??t?.title??``,r=this.getAttribute(`subheading`)??t?.subtitle??``,i=this.getAttribute(`artwork`);this.heading.textContent=n,this.subheading.textContent=r,i===null?(this.artwork.removeAttribute(`src`),this.artwork.hidden=!0):(this.artwork.src=i,this.artwork.hidden=!1),this.toggleAttribute(`empty`,n===``&&r===``&&i===null)}};customElements.get(`mbx-title`)===void 0&&customElements.define(Yn,Xo);var Zo={main:[`videoMain`,`Main`],alternative:[`videoAlternative`,`Alternative`],sign:[`videoSign`,`Sign language`],captions:[`videoCaptions`,`Captions`],subtitles:[`videoSubtitles`,`Subtitles`],commentary:[`videoCommentary`,`Commentary`]},Qo=`source:`,$o=class extends ki{static get observedAttributes(){return[`label`,`label-back`,`label-track`,...Object.keys(Zo).map(e=>`label-${e}`)]}constructor(){super(...Ai(`video`)),this.leaves=`device`,this.engine=null,H(this.slots,`default`)}name(){return[`video`,`Video`]}attach(e){this.listen(e,[`videosourcechange`],()=>{this.render()}),this.follow(e,t=>{this.engine=t,this.render();let n=()=>{this.render()};return t===null?bi(e.media,`videoTracks`,n):Ni(t,n)})}kindName(e){let t=e===``?`main`:e,n=Zo[t];return n===void 0?this.getAttribute(`label-${t}`)??void 0:this.word(`label-${t}`,...n)}tracks(e){let t=e.tracks.active(`video`)?.id??null,n=new Map;for(let r of e.tracks.available){if(r.contentType!==`video`||r.role===`trick`||!e.tracks.selectable(r.id))continue;let i=[m(r),r.lang,r.name].join(`|`);(n.get(i)===void 0||r.id===t)&&n.set(i,r)}let r=[...n.values()].map(e=>[e.id,e.name??this.kindName(m(e)),e.lang,[],[]]);return[r,r.some(([e])=>e===t)?t:null]}native(e){let t=e.map((e,t)=>[String(t),e.label||this.kindName(e.kind),e.language,[],[]]),n=e.findIndex(e=>e.selected);return[t,n===-1?null:String(n)]}sources(e){return e.map((e,t)=>[`${Qo}${t}`,e.label??this.kindName(e.kind),e.language,[],[]])}render(){super.render();let e=this.player;if(e===null){this.hidden=!0;return}let t=this.engine,n=e.videoSources,r=e.videoSource,i=t===null?yi(e,`videoTracks`):void 0,[a,o]=r===null?i===void 0?t===null?[[],null]:this.tracks(t):this.native(i):[[[Qo,this.kindName(`main`),void 0,[],[]]],null],s=[...a,...this.sources(n)],c=r===null?o:`${Qo}${n.indexOf(r)}`,l=dn(s,this.word(`label-track`,`track`,`Track`),e.locale||void 0),{added:u}=this.compose({name:`track`,items:l,value:c??``,onSelect:r=>{if(r===Qo)e.selectVideoSource(null);else if(r.startsWith(Qo)){let t=n[Number(r.slice(7))];t!==void 0&&e.selectVideoSource(t)}else if(i!==void 0){let e=i[Number(r)];e!==void 0&&(e.selected=!0)}else t?.tracks.select(r);this.render()}});this.hidden=l.length<2&&!u}};customElements.get(`mbx-video-menu`)===void 0&&customElements.define(ar,$o);var es=`:host{flex:none;width:5em}:host([orientation=vertical]){width:2.5em;height:6em}:host([orientation=vertical]) [part~=slider]{height:100%}:host([orientation=vertical]) [part~=rail]{top:.5em;bottom:.5em;left:0;right:0}:host([orientation=vertical]) [part~=track]{width:.25em;height:auto;top:0;bottom:0;left:50%;right:auto;transform:translate(-50%)}:host([orientation=vertical]) [part~=fill]{top:auto;right:0}:host([orientation=vertical]) [part~=thumb]{margin:0 0 -.375em -.375em;top:auto;left:50%}`,ts=.05,ns=.2,rs=class extends R{static get observedAttributes(){return[`label`,`orientation`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.bar=so({step:()=>B(this,`step`,ts),page:()=>B(this,`page`,ns),onInput:e=>{let t=this.player?.media;t!==void 0&&(t.volume=e,e>0&&(t.muted=!1))},onDrag:e=>{this.toggleAttribute(`dragging`,e)}}),this.bar.range(0,1),e.append(V(di+es),this.bar.root)}attach(e){this.listen(e.media,[`volumechange`,`emptied`],()=>{this.render()}),this.render()}render(){let e=this.player?.media;if(e===void 0)return;this.bar.vertical(this.getAttribute(`orientation`)===`vertical`),this.bar.label(this.word(`label`,`volume`,`Volume`));let t=e.muted?0:e.volume;this.bar.set(t,`${Math.round(t*100)}%`)}};customElements.get(`mbx-volume-slider`)===void 0&&customElements.define(zn,rs);var is=`:host{align-items:center;display:inline-flex;position:relative}:host([hidden]){display:none}::slotted(mbx-volume-slider){opacity:0;width:0;transition:width .2s,opacity .2s;overflow:hidden}::slotted(mbx-volume-slider[collapsed]){display:none}::slotted(mbx-volume-slider[orientation=vertical]){z-index:2;bottom:calc(100% + var(--mbx-volume-gap,0px));background:var(--mbx-surface);border-radius:var(--mbx-radius);max-width:100%;transition-property:opacity;position:absolute;left:0}:host(:hover) ::slotted(mbx-volume-slider),:host(:focus-within:not([pointer])) ::slotted(mbx-volume-slider),:host([touch]) ::slotted(mbx-volume-slider[orientation=vertical]){opacity:1;width:5em}[part~=gap]{display:none}:host([vertical]) [part~=gap]{z-index:2;width:100%;height:var(--mbx-volume-gap,0px);pointer-events:none;display:block;position:absolute;bottom:100%;left:0}:host([vertical]:hover) [part~=gap],:host([vertical][touch]) [part~=gap]{pointer-events:auto}:host([vertical]){--mbx-tooltip:none}@media (prefers-reduced-motion:reduce){::slotted(mbx-volume-slider){transition:none}}`,as=8,os=class extends R{constructor(){super(),this.gap=k(`div`,`gap`),this.attachShadow({mode:`open`}).append(V(is),document.createElement(`slot`),this.gap)}connectedCallback(){this.childElementCount===0&&this.append(document.createElement(Rn),document.createElement(zn)),super.connectedCallback()}attach(e){this.listen(this,[`pointerdown`],e=>{this.toggleAttribute(`pointer`,!0),this.toggleAttribute(`touch`,e.pointerType===`touch`)}),this.listen(this,[`keydown`,`focusout`],()=>{this.removeAttribute(`pointer`)}),this.listen(document,[`pointerdown`],e=>{e.composedPath().includes(this)||this.removeAttribute(`touch`)});let t=()=>{let t=this.querySelector(zn),n=t?.getAttribute(`orientation`)===`vertical`;if(this.toggleAttribute(`vertical`,n),t===null)return;let r=this.hasAttribute(`outside`)?0:e.getBoundingClientRect().top,i=this.gap.getBoundingClientRect().height;t.style.maxHeight=n?`${Math.max(0,this.getBoundingClientRect().top-i-r-as)}px`:``};this.listen(this,[`pointerenter`,`focusin`],t),t()}detach(){for(let e of[`pointer`,`vertical`,`touch`])this.removeAttribute(e)}};customElements.get(`mbx-volume`)===void 0&&customElements.define(cr,os);function ss(e,...t){for(;e.firstChild!==null;)e.firstChild.remove();e.append(...t)}function W(e){return!Number.isFinite(e)||e<=0?`0 bps`:e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)} Mbps`:e>=1e3?`${Math.round(e/1e3)} kbps`:`${Math.round(e)} bps`}function G(e){if(!Number.isFinite(e))return`–`;let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>e<10?`0${e}`:`${e}`;return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`}function cs(e,t=1){return e==null||!Number.isFinite(e)?`–`:e.toFixed(t)}function ls(e,t){return t>0?`${(e/t*100).toFixed(2)}%`:`0%`}function us(e){return e.length===0?`none`:e.map(e=>`${e.start.toFixed(1)}–${e.end.toFixed(1)}`).join(`, `)}function ds(e){return e===null?`–`:e.height===void 0?W(e.bitrate):`${e.height}p, ${W(e.bitrate)}`}var fs=[`buffer`,`throughput`,`stalls`,`frames`,`switches`];function ps(e,t){let n=e/Math.max(t,1),r=10**Math.floor(Math.log10(Math.max(n,1e-9)));for(let e of[1,2,5,10])if(n<=e*r)return e*r;return 10*r}function ms(e,t){let n=document.createElement(`canvas`).getContext(`2d`);if(n===null)return e;n.fillStyle=e;let r=n.fillStyle;return/^#[0-9a-f]{6}$/i.test(r)?`rgba(${Number.parseInt(r.slice(1,3),16)}, ${Number.parseInt(r.slice(3,5),16)}, ${Number.parseInt(r.slice(5,7),16)}, ${t})`:e}function hs(e,t,n){function r(){let t=e.getContext(`2d`);if(t===null)return null;let n=window.devicePixelRatio||1,r=e.clientWidth,i=e.clientHeight;if(r===0||i===0)return null;let a=Math.round(r*n),o=Math.round(i*n);return(e.width!==a||e.height!==o)&&(e.width=a,e.height=o),t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,r,i),t.font=`10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,{ctx:t,w:r,h:i,left:44,right:r-8,top:8,bottom:i-18}}function i(e,t,n,r){let i=r=>e.left+(r-t)/(n-t)*(e.right-e.left),a=(n-t)/1e3,o=ps(a,6);e.ctx.strokeStyle=ms(r.muted,.25),e.ctx.fillStyle=r.muted,e.ctx.textAlign=`center`,e.ctx.textBaseline=`top`;for(let t=0;t<=a;t+=o){let r=i(n-t*1e3);e.ctx.beginPath(),e.ctx.moveTo(r,e.top),e.ctx.lineTo(r,e.bottom),e.ctx.stroke();let a=t===0?`now`:t<60?`-${t}s`:`-${G(t)}`;e.ctx.fillText(a,r,e.bottom+3)}return i}function a(e,t,n,r){let i=n=>e.bottom-n/t*(e.bottom-e.top),a=ps(t,4);e.ctx.strokeStyle=ms(r.muted,.25),e.ctx.fillStyle=r.muted,e.ctx.textAlign=`right`,e.ctx.textBaseline=`middle`;for(let r=0;r<=t;r+=a){let t=i(r);e.ctx.beginPath(),e.ctx.moveTo(e.left,t),e.ctx.lineTo(e.right,t),e.ctx.stroke(),e.ctx.fillText(n(r),e.left-4,t)}return i}function o(e,t,n,r={}){if(t.length===0)return;e.ctx.save(),e.ctx.strokeStyle=n,e.ctx.lineWidth=r.width??2,e.ctx.setLineDash(r.dashed===!0?[4,4]:[]),e.ctx.beginPath();let i;for(let n of t)i===void 0?e.ctx.moveTo(n[0],n[1]):(r.step===!0&&e.ctx.lineTo(n[0],i[1]),e.ctx.lineTo(n[0],n[1])),i=n;e.ctx.stroke(),e.ctx.restore()}function s(e,t,n,r,i=2.5){e.ctx.fillStyle=r,e.ctx.beginPath(),e.ctx.arc(t,n,i,0,Math.PI*2),e.ctx.fill()}function c(e,t,n,r){e.ctx.save(),e.ctx.strokeStyle=n,e.ctx.lineWidth=1,e.ctx.setLineDash([2,3]),e.ctx.beginPath(),e.ctx.moveTo(t,e.top),e.ctx.lineTo(t,e.bottom),e.ctx.stroke(),e.ctx.restore(),e.ctx.fillStyle=n,e.ctx.textAlign=`center`,e.ctx.textBaseline=`top`,e.ctx.fillText(r,t,e.top)}function l(e){ss(t);for(let[n,r]of e){let e=document.createElement(`span`);e.setAttribute(`part`,`legend-item`);let i=document.createElement(`span`);i.setAttribute(`part`,`swatch`),i.style.background=r,e.append(i,n),t.append(e)}}function u(e,t){let n=e.findIndex(e=>e.t>=t);return n<0?e.length>0?[e[e.length-1]]:[]:e.slice(Math.max(0,n-1))}function d(e){return e?.quality.renditions??[]}function f(e,t){var r;let{video:i,engine:a,palette:o}=t,s=a?.stats.snapshot()??null,u=(s==null||(r=s.presentation)==null?void 0:r.duration)??i.duration,f=s?.live??null,p=i.currentTime,m=0,h=Number.isFinite(u)&&u>0?u:Math.max(p+10,10);f===null?h>600&&(m=Math.max(0,p-60),h=p+180):(m=f.span.start,h=Math.max(f.span.end,p+10));let g=t=>e.left+(t-m)/(h-m)*(e.right-e.left),_=s===null?[{label:`video`,ranges:Array.from({length:i.buffered.length},(e,t)=>({start:i.buffered.start(t),end:i.buffered.end(t)}))}]:[...s.buffers.entries()].map(([e,t])=>({label:e.replace(`sb:`,``),ranges:t.ranges}));_.length===0&&_.push({label:`video`,ranges:[]});let v=d(a),y=Math.min(34,(e.bottom-e.top-8*(_.length-1))/_.length);e.ctx.textAlign=`left`,e.ctx.textBaseline=`middle`,_.forEach((t,n)=>{let r=e.top+n*(y+8);if(e.ctx.fillStyle=ms(o.muted,.15),e.ctx.fillRect(e.left,r,e.right-e.left,y),s!==null)for(let[t,n]of s.quality.appendLog){let i=v.findIndex(e=>e.id===n);e.ctx.fillStyle=ms(o.series[Math.max(0,i)%o.series.length]??o.accent,.3),e.ctx.fillRect(g(t.start),r,Math.max(1,g(t.end)-g(t.start)),y)}e.ctx.fillStyle=o.ink;for(let n of t.ranges)e.ctx.fillRect(g(n.start),r+y-4,Math.max(1,g(n.end)-g(n.start)),3);e.ctx.fillStyle=o.muted,e.ctx.fillText(t.label,e.left+4,r+y/2)}),f!==null&&c(e,g(f.edge),o.warn,`edge`),e.ctx.fillStyle=o.accent,e.ctx.fillRect(g(p)-1,e.top,2,e.bottom-e.top),e.ctx.fillStyle=o.muted,e.ctx.textAlign=`left`,e.ctx.textBaseline=`top`,e.ctx.fillText(G(m),e.left,e.bottom+3),e.ctx.textAlign=`right`,e.ctx.fillText(G(h),e.right,e.bottom+3),l([...v.map((e,t)=>[e.height===void 0?W(e.bitrate):`${e.height}p`,o.series[t%o.series.length]??o.accent]),[`buffered`,o.ink],[`playhead`,o.accent]]);let b=t.samples[t.samples.length-1]?.ahead??0;n.textContent=`${G(p)} of ${G(h)}, ${b.toFixed(1)}s buffered ahead${f===null?``:`, window ${G(f.span.start)} to ${G(f.span.end)}`}`}function p(e,t,r,c){let d=t.palette,f=u(t.samples,r),p=t.marks.filter(e=>e.kind===`segment`&&e.t>=r),m=a(e,Math.max(1e6,...f.map(e=>Math.max(e.slow,e.fast,e.playingBitrate)),...p.map(e=>e.value))*1.15,e=>(e/1e6).toFixed(e>=1e7?0:1),d),h=i(e,r,c,d);for(let t of p){let n=t.trackId?.startsWith(`aud`)===!0||t.trackId?.includes(`audio`)===!0;s(e,h(t.t),m(t.value),(n?d.series[4]:d.series[0])??d.accent)}o(e,f.map(e=>[h(e.t),m(e.slow)]),d.series[1]??d.accent),o(e,f.map(e=>[h(e.t),m(e.fast)]),d.series[2]??d.accent,{dashed:!0}),o(e,f.map(e=>[h(e.t),m(e.playingBitrate)]),d.muted,{step:!0,width:1.5}),l([[`video segment`,d.series[0]??d.accent],[`audio segment`,d.series[4]??d.accent],[`slow estimate`,d.series[1]??d.accent],[`fast estimate`,d.series[2]??d.accent],[`playing bitrate`,d.muted]]);let g=f[f.length-1];n.textContent=g===void 0?`Mbps`:`Mbps. Now: slow ${W(g.slow)}, fast ${W(g.fast)}, playing ${W(g.playingBitrate)}`}function m(e,t,r,s){let d=t.palette,f=u(t.samples,r),p=a(e,Math.max(5,...f.map(e=>e.ahead))*1.15,e=>`${e.toFixed(0)}s`,d),m=i(e,r,s,d);e.ctx.fillStyle=ms(d.series[3]??d.accent,.25);let h=null;for(let[t,n]of f.entries()){n.stalled&&h===null&&(h=n.t);let r=t===f.length-1;(!n.stalled||r)&&h!==null&&(e.ctx.fillRect(m(h),e.top,Math.max(2,m(n.t)-m(h)),e.bottom-e.top),h=null)}o(e,f.map(e=>[m(e.t),p(e.ahead)]),d.series[0]??d.accent);for(let n of t.marks)n.t<r||n.kind===`segment`||n.kind===`switch`||(n.kind===`stall`?c(e,m(n.t),d.accent,`!`):n.kind===`seek`?c(e,m(n.t),d.muted,`>`):c(e,m(n.t),d.warn,n.kind.charAt(0).toUpperCase()));l([[`buffered ahead`,d.series[0]??d.accent],[`stalled`,d.series[3]??d.accent],[`! stall`,d.accent],[`> seek`,d.muted],[`N F S G recovery`,d.warn]]);let g=t.counters,_=f[f.length-1]?.stalled===!0?`, stalled now`:``;n.textContent=`${g.stalls} stalls, ${g.stalledSeconds.toFixed(1)}s stalled in total${_}`}function h(e,t,r,s){let c=t.palette,d=u(t.samples,r),f=d.map((e,t)=>{let n=d[t-1],r=n===void 0?.5:Math.max((e.t-n.t)/1e3,.05);return e.decoded/r}),p=a(e,Math.max(30,...f)*1.15,e=>e.toFixed(0),c),m=i(e,r,s,c),h=Math.max(1,...d.map(e=>e.dropped));e.ctx.fillStyle=c.accent;for(let t of d){if(t.dropped===0)continue;let n=t.dropped/h*(e.bottom-e.top)*.6;e.ctx.fillRect(m(t.t)-1.5,e.bottom-n,3,n)}o(e,d.map((e,t)=>[m(e.t),p(f[t]??0)]),c.series[0]??c.accent),l([[`decoded per second`,c.series[0]??c.accent],[`dropped, relative`,c.accent]]);let g=t.counters,_=g.decoded>0?(g.dropped/g.decoded*100).toFixed(2):`0.00`;n.textContent=`${g.decoded} decoded, ${g.dropped} dropped (${_}%) this session`}function g(e,t,r,a){let s=t.palette,f=u(t.samples,r),p=d(t.engine),m=p.some(e=>e.height!==void 0),h=p.map(e=>m?e.height??0:e.bitrate),g=Math.max(1,...h,...f.map(e=>m?e.playingHeight:e.playingBitrate))*1.15,_=t=>e.bottom-t/g*(e.bottom-e.top);e.ctx.strokeStyle=ms(s.muted,.25),e.ctx.fillStyle=s.muted,e.ctx.textAlign=`right`,e.ctx.textBaseline=`middle`;for(let t of h){let n=_(t);e.ctx.beginPath(),e.ctx.moveTo(e.left,n),e.ctx.lineTo(e.right,n),e.ctx.stroke(),e.ctx.fillText(m?`${t}p`:W(t),e.left-4,n)}let v=i(e,r,a,s);o(e,f.map(e=>[v(e.t),_(m?e.playingHeight:e.playingBitrate)]),s.series[0]??s.accent,{step:!0});for(let n of t.marks)n.kind===`switch`&&n.t>=r&&c(e,v(n.t),s.warn,`S`);l([[`playing`,s.series[0]??s.accent],[`S switch`,s.warn]]);let y=f[f.length-1],b=y===void 0||y.playingId===null?`–`:m?`${y.playingHeight}p`:W(y.playingBitrate);n.textContent=`${t.counters.switches} switches this session, now ${b}`}return{draw(e){let t=r();if(t===null)return;if(e.engine===null&&(e.tab===`throughput`||e.tab===`switches`)){l([]),n.textContent=`A native session: the browser holds this, and says nothing.`;return}let i=performance.now(),a=i-e.window*1e3;switch(e.tab){case`buffer`:f(t,e);break;case`throughput`:p(t,e,a,i);break;case`stalls`:m(t,e,a,i);break;case`frames`:h(t,e,a,i);break;case`switches`:g(t,e,a,i)}}}}var gs=`mattebox-player`;function _s(e){let t=e.parentNode;return t===null?e instanceof ShadowRoot?e.host:null:t}function vs(e){for(let t=e;t!==null;t=_s(t))if(t instanceof HTMLElement&&(t.localName===gs||t.localName.includes(`-`)&&t.hasAttribute(`for`)))return t;return null}function ys(e,t){let n=e.getRootNode();for(;;){let e=`getElementById`in n?n.getElementById(t):null;if(e!==null)return e.localName===gs?e:null;if(!(n instanceof ShadowRoot))return null;n=n.host.getRootNode()}}function bs(e,t){let n=null,r=null,i=0,a=new MutationObserver(()=>{s()}),o=t=>{if(t!==r&&(r=t,a.disconnect(),a.observe(e,{attributes:!0,attributeFilter:[`for`]}),t))for(let t=e.getRootNode();a.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`,`for`]}),t instanceof ShadowRoot;t=t.host.getRootNode());},s=()=>{let r=vs(e),a=r!==null&&r.localName===gs;o(!a);let s=a||r===null?r:ys(r,r.getAttribute(`for`)??``),c=r!==null&&!a;for(let t=e;t!==null&&c;t=_s(t))c=t!==s;if(e.toggleAttribute(`outside`,c),s===n||(n!==null&&t(null,!1),n=s,i+=1,s===null))return;let l=i,u=()=>{l===i&&(customElements.upgrade(s),`media`in s&&t(s,c))};`media`in s?u():customElements.whenDefined(gs).then(u)};return s(),()=>{i+=1,a.disconnect(),e.removeAttribute(`outside`)}}var xs=`M16 4.5A11.5 11.5 0 1 0 16 27.5A11.5 11.5 0 1 0 16 4.5zM16 7A9 9 0 1 1 16 25A9 9 0 1 1 16 7zM14.75 14h2.5v8.5h-2.5zM14.75 9.5h2.5v2.5h-2.5z`,Ss=`http://www.w3.org/2000/svg`;function Cs(){let e=document.createElementNS(Ss,`svg`);e.setAttribute(`viewBox`,`0 0 32 32`),e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`part`,`icon`);let t=document.createElementNS(Ss,`path`);return t.setAttribute(`fill-rule`,`evenodd`),t.setAttribute(`d`,xs),e.append(t),e}function ws(e){return(e.trackers?.list??[]).map(e=>({name:e.name,session:e.session??null,device:e.device??null}))}function Ts(e){return Array.from({length:e.length},(t,n)=>({start:e.start(n),end:e.end(n)}))}function Es(e){let t=e.getVideoPlaybackQuality?.call(e);return{currentTime:e.currentTime,duration:e.duration,paused:e.paused,ended:e.ended,seeking:e.seeking,readyState:e.readyState,networkState:e.networkState,playbackRate:e.playbackRate,volume:e.volume,muted:e.muted,videoWidth:e.videoWidth,videoHeight:e.videoHeight,buffered:Ts(e.buffered),seekable:Ts(e.seekable),frames:t===void 0?null:{decoded:t.totalVideoFrames,dropped:t.droppedVideoFrames},mediaError:e.error===null?null:{code:e.error.code,message:e.error.message}}}function Ds(e){let t=e.stats.snapshot(),n=e,r=e.error;return{phase:t.lifecycle.phase,capabilities:[...e.capabilities()],throughput:{slow:t.stats.throughputEwma,fast:t.stats.throughputFastEwma},bufferGoal:t.scheduling.bufferGoal,buffers:[...t.buffers.entries()].map(([e,t])=>({id:e,codecs:t.codecs,ranges:t.ranges.map(e=>({start:e.start,end:e.end}))})),inflight:[...t.scheduling.inflight.values()].map(e=>({trackId:e.trackId,seq:e.seq,url:e.url})),live:t.live===null?null:{start:t.live.span.start,end:t.live.span.end,edge:t.live.edge,latency:n.live?.latency??null},tracks:{active:Object.fromEntries([`video`,`audio`,`text`].map(t=>[t,e.tracks.active(t)?.id??null])),available:e.tracks.available.map(e=>({id:e.id,contentType:e.contentType,mimeType:e.mimeType,lang:e.lang??null,role:e.role??null,renditions:e.renditions.length}))},quality:{playing:e.quality.playing?.id??null,active:e.quality.active?.id??null,pinned:e.quality.pinned,allowed:e.quality.allowed.map(e=>e.id),renditions:e.quality.renditions.map(e=>({id:e.id,bitrate:e.bitrate,width:e.width??null,height:e.height??null,frameRate:e.frameRate??null,codecs:e.codecs}))},drm:n.drm===void 0?null:{keySystem:n.drm.keySystem,sessions:[...n.drm.sessions]},qoe:n.qoe===void 0?null:{startupTime:n.qoe.startupTime,rebuffers:n.qoe.rebuffers,rebufferDuration:n.qoe.rebufferDuration,switches:n.qoe.switches},error:r===null?null:{category:r.category,code:r.code,fatal:r.fatal,recoverable:r.recoverable,context:r.context??null}}}var Os=12e4;function ks(e){var t;let{player:n}=e,r=n.engine,i=e.samples.slice(-240),a=performance.now()-Os;return{at:new Date().toISOString(),userAgent:navigator.userAgent,source:{url:n.getAttribute(`src`),type:n.getAttribute(`type`),handler:((t=n.player)==null||(t=t.session)==null?void 0:t.handler)??null},playback:Es(n.media),error:n.error,engine:r===null?null:Ds(r),counters:e.counters,samples:i,marks:e.marks.filter(e=>e.t>=a),support:e.support,trace:r===null?null:e.history,trackers:ws(n)}}function As(e){"@babel/helpers - typeof";return As=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},As(e)}function js(e,t){if(As(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(As(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Ms(e){var t=js(e,`string`);return As(t)==`symbol`?t:t+``}function Ns(e,t,n){return(t=Ms(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ps(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function K(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Ps(Object(n),!0).forEach(function(t){Ns(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ps(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Fs(e){return Array.isArray(e)?e.length:typeof e==`object`&&e&&`kind`in e?String(e.kind):0}function Is(e){return{id:e.id,isLive:e.isLive,duration:e.duration??null,live:e.live??null,periods:e.periods.map(e=>({id:e.id,start:e.start,duration:e.duration??null,tracks:e.tracks.map(e=>({id:e.id,contentType:e.contentType,mimeType:e.mimeType,lang:e.lang??null,role:e.role??null,protected:e.protection!==null&&e.protection.schemes.length>0,renditions:e.renditions.map(e=>({id:e.id,bitrate:e.bitrate,width:e.width??null,height:e.height??null,codecs:e.codecs,segments:Fs(e.segments)}))}))}))}}function Ls(e){switch(e.type){case`MANIFEST_LOADED`:return{type:e.type,presentation:Is(e.presentation)};case`PLAYLIST_REFRESHED`:return K(K({},e),{},{segments:Fs(e.segments)});case`SEGMENT_LOADED`:return K(K({},e),{},{bytes:Rs(e.bytes)});default:return e}}function Rs(e){return e instanceof ArrayBuffer||ArrayBuffer.isView(e)?e.byteLength:e}function zs(e){if(e.kind===`emit`&&e.event===`tracks:changed`)return{kind:e.kind,event:e.event};if(e.kind===`schedule`)return K(K({},e),{},{then:Ls(e.then)});let t={};for(let[n,r]of Object.entries(e))t[n]=Rs(r);return t}function Bs(e,t){return t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:t instanceof Map?Object.fromEntries(t):t instanceof Set?[...t]:typeof t==`function`?`[function]`:typeof Node<`u`&&t instanceof Node?`[${t.nodeName}]`:t}function Vs(e){let t={t:e.t,msg:Ls(e.msg),effects:e.effects.map(zs),digest:e.digest};return JSON.parse(JSON.stringify(t,Bs))}var Hs=2400,Us=500,Ws=new Set([`nudge`,`flush`,`skip`,`gap-jump`]);function Gs(e){return e.height===void 0?`${Math.round(e.bitrate/1e3)} kbps`:`${e.height}p`}function Ks(){let e=[],t=[],n=[],r=new WeakSet,i=null,a=null,o=0,s=null,c=null,l=null,u=0,d=0,f=0,p=0,m=0;function h(e){t.push(e),t.length>Hs*2&&t.splice(0,t.length-Hs*2)}function g(e){let t=e.stats.trace(),n=0;if(a!==null){let e=t.indexOf(a);n=e>=0?e+1:t.findIndex(e=>e.t>o),n<0&&(n=t.length)}let r=t[t.length-1];return r!==void 0&&(a=r,o=r.t),t.slice(n)}function _(e,t){if(!r.has(e)){r.add(e),n.push(Vs(e)),n.length>Us&&n.splice(0,n.length-Us);{let n=e.msg;n.type===`SEGMENT_LOADED`&&n.trackId!==`manifest`&&n.size>0?h({t:e.t,kind:`segment`,value:n.size*8e3/Math.max(n.rtt,1),label:`${n.trackId} #${n.seq}`,trackId:n.trackId}):n.type===`STALLED`?h({t:e.t,kind:`stall`,value:n.at,label:`stalled at ${n.at.toFixed(1)}s`}):n.type===`SEEKING`&&h({t:e.t,kind:`seek`,value:n.to,label:`seek to ${n.to.toFixed(1)}s`});for(let n of e.effects){if(n.kind!==`emit`)continue;let r=n.event.replace(`recovery:`,``);Ws.has(r)&&h({t:e.t,kind:r,value:t.currentTime,label:`recovery ${r}`})}}}}function v(){e=[],t=[],n=[],r=new WeakSet,a=null,o=0,s=null,c=null,l=null,u=0,d=0,f=0,p=0,m=0}function y(){i?.(),i=null}return{attach(e,t){y(),v(),t!==null&&(i=t.on(`trace`,t=>{_(t,e)}))},release:y,poll(t,n){let r=performance.now();if(n!==null)for(let e of g(n))_(e,t);let i=n?.stats.snapshot()??null,a=n?.quality.playing??null,o=t.getVideoPlaybackQuality?.call(t);p=o?.totalVideoFrames??0,m=o?.droppedVideoFrames??0;let v=s===null?0:Math.max(0,m-s.dropped),y=s===null?0:Math.max(0,p-s.decoded);s={dropped:m,decoded:p};let b=0;for(let e=0;e<t.buffered.length;e+=1)t.buffered.start(e)<=t.currentTime+.25&&t.buffered.end(e)>t.currentTime&&(b=t.buffered.end(e)-t.currentTime);let x=!t.paused&&!t.ended&&!t.seeking&&t.readyState<3&&t.currentTime>0;x&&l===null?(l=r,u+=1):!x&&l!==null&&(d+=(r-l)/1e3,l=null),a!==null&&c!==null&&a.id!==c&&(f+=1,h({t:r,kind:`switch`,value:a.height??a.bitrate,label:`now ${Gs(a)}`})),a!==null&&(c=a.id),e.push({t:r,currentTime:t.currentTime,slow:i?.stats.throughputEwma??0,fast:i?.stats.throughputFastEwma??0,ahead:b,stalled:x,dropped:v,decoded:y,playingId:a?.id??null,playingBitrate:a?.bitrate??0,playingHeight:a?.height??0}),e.length>Hs&&e.splice(0,e.length-Hs)},get samples(){return e},get marks(){return t},get history(){return n},get counters(){let e=l===null?0:(performance.now()-l)/1e3;return{stalls:u,stalledSeconds:d+e,switches:f,decoded:p,dropped:m}}}}var qs=`:host{--mbx-chart-1:#5aa9e0;--mbx-chart-2:#6fbf8f;--mbx-chart-3:#d9a83f;--mbx-chart-4:#e05a6e;--mbx-chart-5:#a98fe0;display:inline-flex;position:relative}:host([hidden]){display:none}:host([inline]){display:block}[part~=button]{width:2.5em;height:2.5em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex}[part~=button]:hover{opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}:host([inline]) [part~=button]{display:none}[part~=panel]{z-index:2;box-sizing:border-box;width:46.6667em;color:var(--mbx-text,#f3ede4);border-radius:var(--mbx-radius,4px);font:400 .75em / 1.5 var(--mbx-mono,ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);text-align:left;white-space:normal;background:#1c1c20f2;flex-direction:column;margin-bottom:.6667em;display:flex;position:absolute;bottom:100%;right:0;overflow:hidden;box-shadow:0 4px 16px #00000080}[part~=panel][hidden]{display:none}:host([inline]) [part~=panel]{width:auto;max-height:none;box-shadow:none;border-radius:0;margin:0;position:static}[part~=head]{border-bottom:1px solid #ffffff1f;align-items:center;padding:.5em;display:flex}[part~=tab],[part~=chart-tab]{font:inherit;color:var(--mbx-muted,#aaa49a);border-radius:var(--mbx-radius,4px);cursor:pointer;background:0 0;border:0;padding:.25em .6667em}[part~=tab][aria-selected=true],[part~=chart-tab][aria-selected=true]{color:var(--mbx-text,#f3ede4);background:#ffffff1f}[part~=copy],[part~=close],[part~=window]{font:inherit;color:inherit;border-radius:var(--mbx-radius,4px);cursor:pointer;background:0 0;border:1px solid #ffffff40;padding:.1667em .6667em}[part~=head]>*,[part~=tabs]>*{margin:0 .1667em}[part~=tabs]{align-items:center;margin:0;display:flex}[part~=head]>[part~=copy],[part~=chart-tabs]>[part~=window]{margin-left:auto}[part~=window] option{color:#000}[part~=tab]:focus,[part~=chart-tab]:focus,[part~=copy]:focus,[part~=close]:focus,[part~=window]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent,#e0543c));outline-offset:-2px}[part~=tab]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=chart-tab]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=copy]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=close]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=window]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=body]{overscroll-behavior:contain;min-height:0;padding:.6667em;overflow:auto}[part~=body]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent,#e0543c));outline-offset:-2px}[part~=body]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=page][hidden]{display:none}[part~=rows]{grid-template-columns:max-content 1fr;gap:.1667em 1em;margin:0;display:grid}[part~=key]{color:var(--mbx-muted,#aaa49a);white-space:nowrap}[part~=value]{overflow-wrap:anywhere;margin:0}[part~=heading]{letter-spacing:.06em;text-transform:uppercase;color:var(--mbx-muted,#aaa49a);margin:.9091em 0 .3636em;font-size:.9167em;font-weight:600}[part~=heading]:first-child{margin-top:0}[part~=note]{color:var(--mbx-muted,#aaa49a);margin:0}[part~=chart-tabs]{flex-wrap:wrap;align-items:center;margin:-.1667em -.1667em .3333em;display:flex}[part~=chart-tabs]>*,[part~=chart-tablist]>*{margin:.1667em}[part~=chart-tabs]>[part~=chart-tablist]{flex-wrap:wrap;margin:0;display:flex}[part~=chart]{width:100%;height:13.3333em;display:block}[part~=legend]{color:var(--mbx-muted,#aaa49a);flex-wrap:wrap;margin:.25em -.5em -1px;display:flex}[part~=legend]>*{margin:1px .5em}[part~=swatch]{vertical-align:middle;border-radius:2px;width:.8333em;height:.8333em;margin-right:.3333em;display:inline-block}[part~=readout]{margin-top:.3333em}[part~=table]{border-collapse:collapse;width:100%;margin-bottom:.3333em}[part~=cell]{text-align:left;white-space:nowrap;border-bottom:1px solid #ffffff14;padding:.1667em .5em;font-weight:400}[part~=label]{color:var(--mbx-muted,#aaa49a)}[part~=ok]{color:var(--mbx-chart-2)}[part~=bad]{color:var(--mbx-chart-4)}[part~=na]{color:var(--mbx-muted,#aaa49a)}[part~=ok],[part~=bad],[part~=na],[part~=maybe]{font-weight:600}`;function Js(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function Ys(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){Js(a,r,i,o,s,`next`,e)}function s(e){Js(a,r,i,o,s,`throw`,e)}o(void 0)})}}var Xs=[{label:`H.264 High 4.0`,codec:`avc1.640028`,kind:`video`,containers:[`mp4`]},{label:`H.264 Baseline`,codec:`avc1.42e01e`,kind:`video`,containers:[`mp4`]},{label:`H.265 / HEVC Main`,codec:`hvc1.1.6.L123.B0`,kind:`video`,containers:[`mp4`]},{label:`VP9 Profile 0`,codec:`vp09.00.40.08`,kind:`video`,containers:[`mp4`,`webm`]},{label:`AV1 Main`,codec:`av01.0.08M.08`,kind:`video`,containers:[`mp4`,`webm`]},{label:`AAC-LC`,codec:`mp4a.40.2`,kind:`audio`,containers:[`mp4`]},{label:`HE-AAC`,codec:`mp4a.40.5`,kind:`audio`,containers:[`mp4`]},{label:`Opus`,codec:`opus`,kind:`audio`,containers:[`mp4`,`webm`]},{label:`FLAC`,codec:`flac`,kind:`audio`,containers:[`mp4`]},{label:`AC-3`,codec:`ac-3`,kind:`audio`,containers:[`mp4`]},{label:`E-AC-3`,codec:`ec-3`,kind:`audio`,containers:[`mp4`]}],Zs=[{label:`Widevine`,keySystems:[`com.widevine.alpha`],levels:[[`HW_SECURE_ALL`,`L1`],[`HW_SECURE_DECODE`,`L1`],[`HW_SECURE_CRYPTO`,`L2`],[`SW_SECURE_DECODE`,`L3`],[`SW_SECURE_CRYPTO`,`L3`]]},{label:`PlayReady`,keySystems:[`com.microsoft.playready.recommendation`,`com.microsoft.playready`],levels:[[`3000`,`SL3000`],[`2000`,`SL2000`],[`150`,`SL150`]]},{label:`FairPlay`,keySystems:[`com.apple.fps`,`com.apple.fps.1_0`],levels:[]},{label:`ClearKey`,keySystems:[`org.w3.clearkey`],levels:[]}],Qs=[`1.0`,`1.1`,`1.2`,`1.3`,`1.4`,`2.0`,`2.1`,`2.2`,`2.3`],$s=`video/mp4; codecs="avc1.42e01e"`,ec=`video/mp4; codecs="vp09.00.10.08"`,tc=`audio/mp4; codecs="mp4a.40.2"`,nc=`audio/mp4; codecs="opus"`;function rc(e,t,n=4e3){return new Promise(r=>{let i=setTimeout(()=>r(t),n);e.then(e=>{clearTimeout(i),r(e)},()=>{clearTimeout(i),r(t)})})}function ic(e){return e in globalThis?`yes`:`no`}function ac(){let e=`no`;try{typeof MediaSource<`u`&&`changeType`in SourceBuffer.prototype&&(e=`yes`)}catch{e=`no`}return[{label:`Secure context`,value:window.isSecureContext?`yes`:`no`},{label:`MediaSource`,value:ic(`MediaSource`)},{label:`ManagedMediaSource`,value:ic(`ManagedMediaSource`)},{label:`SourceBuffer.changeType`,value:e},{label:`Encrypted Media (EME)`,value:ic(`MediaKeys`)},{label:`MediaCapabilities`,value:navigator.mediaCapabilities===void 0?`no`:`yes`},{label:`WebCodecs`,value:ic(`VideoDecoder`)}]}function oc(e){try{return typeof MediaSource<`u`&&MediaSource.isTypeSupported(e)}catch{return!1}}function sc(e){let t=document.createElement(`video`).canPlayType(e);return t===`probably`?`yes`:t===`maybe`?`maybe`:`no`}function cc(e){return lc.apply(this,arguments)}function lc(){return lc=Ys(function*(e){let t=navigator.mediaCapabilities;if(t?.decodingInfo===void 0)return{smooth:`na`,efficient:`na`};let n=`${e.kind}/${e.containers[0]}; codecs="${e.codec}"`,r=e.kind===`video`?{type:`media-source`,video:{contentType:n,width:1920,height:1080,bitrate:6e6,framerate:30}}:{type:`media-source`,audio:{contentType:n,channels:`2`,bitrate:128e3}},i=yield rc(t.decodingInfo(r),null);return i===null?{smooth:`na`,efficient:`na`}:i.supported?{smooth:i.smooth?`yes`:`no`,efficient:i.powerEfficient?`yes`:`no`}:{smooth:`no`,efficient:`no`}}),lc.apply(this,arguments)}function uc(e){return dc.apply(this,arguments)}function dc(){return dc=Ys(function*(e){let t=t=>e.containers.includes(t)?oc(`${e.kind}/${t}; codecs="${e.codec}"`)?`yes`:`no`:`na`,{smooth:n,efficient:r}=yield cc(e);return{label:e.label,codec:e.codec,kind:e.kind,mse:t(`mp4`),webm:t(`webm`),element:sc(`${e.kind}/${e.containers[0]}; codecs="${e.codec}"`),smooth:n,efficient:r}}),dc.apply(this,arguments)}function fc(e={}){return[K({contentType:$s},e),K({contentType:ec},e)]}function pc(e={}){return K({initDataTypes:[`cenc`,`keyids`,`sinf`,`skd`],videoCapabilities:fc(),audioCapabilities:[{contentType:tc},{contentType:nc}]},e)}function mc(e,t){return typeof navigator.requestMediaKeySystemAccess==`function`?rc(navigator.requestMediaKeySystemAccess(e,[t]).then(e=>e,()=>null),null):Promise.resolve(null)}var hc=e=>({label:e,keySystem:null,level:`na`,schemes:`na`,persistent:`na`,identifier:`na`,hdcp:`na`});function gc(e){return _c.apply(this,arguments)}function _c(){return _c=Ys(function*(e){let t=null,n=null;for(let r of e.keySystems)if(n=yield mc(r,pc()),n!==null){t=r;break}if(t===null||n===null)return hc(e.label);let r=e.levels.length===0?`n/a for this system`:`none granted`;for(let[n,i]of e.levels)if((yield mc(t,pc({videoCapabilities:fc({robustness:n})})))!==null){r=`${i} (${n})`;break}let i=[],a=!1;for(let e of[`cenc`,`cbcs`]){var o;let n=yield mc(t,pc({videoCapabilities:fc({encryptionScheme:e})})),r=n==null||(o=n.getConfiguration().videoCapabilities)==null||(o=o.find(e=>e.contentType!==``))==null?void 0:o.encryptionScheme;r!=null&&(a=!0),r===e&&i.push(e)}let s=a?i.length===0?`none`:i.join(`, `):`unknown (no API)`,c=yield mc(t,pc({persistentState:`required`,sessionTypes:[`persistent-license`]})),l=yield mc(t,pc({distinctiveIdentifier:`required`})),u=`na`;try{let e=yield rc(n.createMediaKeys(),null);if(e!==null&&typeof e.getStatusForPolicy==`function`){let t=null;for(let n of Qs){if((yield rc(e.getStatusForPolicy({minHdcpVersion:n}),`unknown`))!==`usable`)break;t=n}u=t===null?`no output protection`:`up to ${t}`}}catch{u=`na`}return{label:e.label,keySystem:t,level:r,schemes:s,persistent:c===null?`no`:`yes`,identifier:l===null?`no`:`yes`,hdcp:u}}),_c.apply(this,arguments)}var vc=null;function yc(){return vc===null&&(vc=Ys(function*(){return{userAgent:navigator.userAgent,platform:ac(),codecs:yield Promise.all(Xs.map(uc)),drm:yield Promise.all(Zs.map(gc))}})()),vc}var bc=500,xc=250,Sc=120,Cc=[30,60,120,300,600],wc=35,Tc=8,Ec=`mbx-error-screen`,Dc=`data-mattebox-diagnostics`,Oc=`4`,kc=`persistent`,Ac=[`playback`,`charts`,`engine`,`browser`],jc={playback:`Playback`,charts:`Charts`,engine:`Engine`,browser:`Browser`},Mc=[`nothing`,`metadata`,`current data`,`future data`,`enough data`],Nc=[`empty`,`idle`,`loading`,`no source`];function q(e,t,n){let r=document.createElement(e);return r.setAttribute(`part`,t),n!==void 0&&(r.textContent=n),r}function Pc(e,t){let n=q(`button`,e,t);return n.type=`button`,n}function Fc(e){switch(e){case`yes`:return[`✓`,`cell ok`];case`no`:return[`✕`,`cell bad`];case`na`:return[`–`,`cell na`];case`maybe`:return[`maybe`,`cell maybe`];default:return[e,`cell`]}}var Ic=class extends HTMLElement{static get observedAttributes(){return[`label`,`label-copy`,`label-copied`,`label-close`,`window`]}constructor(){super(),this.player=null,this.action=null,this.kept=null,this.cancel=null,this.offs=[],this.sampler=Ks(),this.timer=void 0,this.drawer=void 0,this.copied=void 0,this.tab=`playback`,this.chartTab=`buffer`,this.support=null,this.probing=!1;let e=this.attachShadow({mode:`open`}),t=document.createElement(`style`);t.textContent=qs,this.toggle=Pc(`button`),this.toggle.setAttribute(`aria-haspopup`,`dialog`),this.toggle.setAttribute(`aria-expanded`,`false`);let n=document.createElement(`slot`);n.name=`icon`,n.append(Cs()),this.toggle.append(n),this.toggle.addEventListener(`click`,()=>{this.panel.hidden?this.show():this.hide()}),this.panel=q(`div`,`panel`),this.panel.setAttribute(`role`,`dialog`),this.panel.hidden=!0,this.panel.addEventListener(`keydown`,e=>{e.key!==`Escape`||this.hasAttribute(`inline`)||(e.preventDefault(),this.hide(),this.toggle.focus())});let r=q(`div`,`head`),i=q(`div`,`tabs`);i.setAttribute(`role`,`tablist`),r.append(i),this.tabs={},this.pages={},this.body=q(`div`,`body`),this.body.tabIndex=0;for(let e of Ac){let t=Pc(`tab tab-${e}`,jc[e]);t.setAttribute(`role`,`tab`),t.addEventListener(`click`,()=>{this.select(e)}),this.tabs[e]=t,i.append(t);let n=q(`div`,`page page-${e}`);n.setAttribute(`role`,`tabpanel`),n.hidden=!0,this.pages[e]=n,this.body.append(n)}this.copy=Pc(`copy`),this.copy.addEventListener(`click`,()=>{this.copyReport()}),this.closer=Pc(`close`,`✕`),this.closer.addEventListener(`click`,()=>{this.hide(),this.toggle.focus()}),r.append(this.copy,this.closer);let a=q(`div`,`chart-tabs`),o=q(`div`,`chart-tablist`);o.setAttribute(`role`,`tablist`),a.append(o),this.chartTabs={};for(let e of fs){let t=Pc(`chart-tab chart-tab-${e}`,e);t.setAttribute(`role`,`tab`),t.addEventListener(`click`,()=>{this.chartTab=e,this.markChartTab(),this.draw()}),this.chartTabs[e]=t,o.append(t)}this.windowSelect=q(`select`,`window`),this.windowSelect.setAttribute(`aria-label`,`Window`);for(let e of Cc){let t=document.createElement(`option`);t.value=String(e),t.textContent=e<60?`${e} s`:`${e/60} min`,this.windowSelect.append(t)}this.windowSelect.addEventListener(`change`,()=>{this.draw()}),a.append(this.windowSelect),this.canvas=q(`canvas`,`chart`);let s=q(`div`,`legend`),c=q(`p`,`readout`);this.pages.charts.append(a,this.canvas,s,c),this.charts=hs(this.canvas,s,c),this.outside=e=>{e.composedPath().includes(this)||this.hide()},this.refit=()=>{this.fit()},this.panel.append(r,this.body),e.append(t,this.toggle,this.panel),this.markTab(),this.markChartTab(),this.renderLabels()}connectedCallback(){var e;let t=this.parentElement?.localName!==`mbx-control-bar`;this.toggleAttribute(`inline`,t),!t&&!this.hasAttribute(`priority`)&&this.setAttribute(`priority`,Oc),(e=this.cancel)==null||e.call(this),this.cancel=bs(this,e=>{this.detach(),e!==null&&this.attach(e)})}disconnectedCallback(){var e;(e=this.cancel)==null||e.call(this),this.cancel=null,this.detach()}attributeChangedCallback(){this.renderLabels()}attach(e){this.player=e,this.renderLabels(),this.sampler.attach(e.media,e.engine);let t=(e,t,n)=>{e.addEventListener(t,n),this.offs.push(()=>{e.removeEventListener(t,n)})};t(e,`localechange`,()=>{this.renderLabels()}),t(e,`sourcechange`,()=>{this.sampler.attach(e.media,e.engine),this.poll()}),t(e,`error`,e=>{let t=e.detail;this.offer(),t.fatal&&this.dispatchEvent(new CustomEvent(`report`,{detail:this.report(),bubbles:!0,composed:!0}))}),this.timer=setInterval(()=>{this.poll()},bc),this.poll(),this.offer(),this.hasAttribute(`inline`)&&this.show()}offer(){var e;let t=this.player?.querySelector(Ec)??null;if(this.action?.parentNode===t&&t!==null||((e=this.action)==null||e.remove(),this.action=null,t===null||this.hasAttribute(`inline`)))return;let n=document.createElement(`button`);n.type=`button`,n.setAttribute(Dc,``),n.addEventListener(`click`,()=>{this.show()}),this.action=n,this.renderLabels(),t.append(n)}keep(e){if(!e){var t;(t=this.kept)==null||t.removeAttribute(kc),this.kept=null;return}let n=this;for(;n!==null&&n.parentElement!==this.player;)n=n.parentElement;n===null||n.hasAttribute(kc)||(n.setAttribute(kc,``),this.kept=n)}detach(){var e;for(let e of this.offs)e();this.offs=[],clearInterval(this.timer),this.timer=void 0,this.sampler.release(),this.hide(),(e=this.action)==null||e.remove(),this.action=null,this.player=null}report(){let e=this.player;if(e===null)throw Error(`mbx-diagnostics is not inside a player`);return ks({player:e,samples:this.sampler.samples,marks:this.sampler.marks,counters:this.sampler.counters,history:this.sampler.history,support:this.support})}poll(){let e=this.player;e!==null&&(this.sampler.poll(e.media,e.engine),this.panel.hidden||this.paint())}show(){if(this.panel.hidden){if(this.panel.hidden=!1,this.keep(!0),!this.hasAttribute(`inline`)){var e;(e=this.player)==null||e.toggleAttribute(`diagnostics`,!0),this.setAttribute(`open`,``),this.toggle.setAttribute(`aria-expanded`,`true`),document.addEventListener(`pointerdown`,this.outside,!0),window.addEventListener(`resize`,this.refit),this.fit()}this.paint(),this.drawer=setInterval(()=>{this.draw()},xc),this.hasAttribute(`inline`)||this.tabs[this.tab].focus()}}hide(){var e;clearInterval(this.drawer),this.drawer=void 0,this.panel.hidden||(this.panel.hidden=!0,this.keep(!1),(e=this.player)==null||e.removeAttribute(`diagnostics`),this.removeAttribute(`open`),this.toggle.setAttribute(`aria-expanded`,`false`),document.removeEventListener(`pointerdown`,this.outside,!0),window.removeEventListener(`resize`,this.refit))}fit(){let e=this.player;if(e===null)return;let t=e.getBoundingClientRect(),n=this.getBoundingClientRect(),r=e.media.getBoundingClientRect().top,i=n.top-r-Tc;this.panel.style.maxHeight=`${Math.max(120,Math.floor(i))}px`;let a=Number.parseFloat(getComputedStyle(this).fontSize)||16,o=Math.min(wc*a,Math.max(200,t.width-16));this.panel.style.width=`${o}px`;let s=Math.max(t.left+Tc,Math.min(n.right-o,t.right-Tc-o));this.panel.style.right=`auto`,this.panel.style.left=`${s-n.left}px`}select(e){this.tab=e,this.markTab(),this.tabs[e].focus(),this.paint(),this.draw()}markTab(){for(let e of Ac)this.tabs[e].setAttribute(`aria-selected`,String(e===this.tab)),this.tabs[e].tabIndex=e===this.tab?0:-1,this.pages[e].hidden=e!==this.tab}markChartTab(){for(let e of fs)this.chartTabs[e].setAttribute(`aria-selected`,String(e===this.chartTab))}word(e,t,n){return this.getAttribute(e)??this.player?.message(t)??n}renderLabels(){let e=this.word(`label`,`diagnostics`,`Diagnostics`);this.action!==null&&(this.action.textContent=e),this.toggle.setAttribute(`aria-label`,e),this.panel.setAttribute(`aria-label`,e),this.closer.setAttribute(`aria-label`,this.word(`label-close`,`diagnosticsClose`,`Close`)),this.copied===void 0&&(this.copy.textContent=this.word(`label-copy`,`diagnosticsCopy`,`Copy report`));let t=Number(this.getAttribute(`window`)),n=Number.isFinite(t)&&t>0?t:Sc;if(!Cc.includes(n)){let e=document.createElement(`option`);e.value=String(n),e.textContent=`${n} s`,this.windowSelect.append(e)}this.windowSelect.value=String(n)}copyReport(){var e=this;return Ys(function*(){let t=JSON.stringify(e.report(),null,2);try{yield navigator.clipboard.writeText(t)}catch{return}e.copy.textContent=e.word(`label-copied`,`diagnosticsCopied`,`Copied`),clearTimeout(e.copied),e.copied=setTimeout(()=>{e.copied=void 0,e.renderLabels()},1500)})()}palette(){let e=getComputedStyle(this),t=(t,n)=>e.getPropertyValue(t).trim()||n;return{ink:t(`--mbx-text`,`#f3ede4`),muted:t(`--mbx-muted`,`#aaa49a`),accent:t(`--mbx-accent`,`#e0543c`),warn:t(`--mbx-chart-3`,`#d9a83f`),series:[1,2,3,4,5].map(e=>t(`--mbx-chart-${e}`,`#888`))}}draw(){let e=this.player;e===null||this.panel.hidden||this.tab!==`charts`||this.charts.draw({tab:this.chartTab,window:Number(this.windowSelect.value)||Sc,samples:this.sampler.samples,marks:this.sampler.marks,counters:this.sampler.counters,video:e.media,engine:e.engine,palette:this.palette()})}paint(){let e=this.player;if(!(e===null||this.panel.hidden))switch(this.tab){case`playback`:this.sections(this.pages.playback,this.playbackSections(e));break;case`engine`:this.sections(this.pages.engine,this.engineSections(e.engine));break;case`browser`:this.browser()}}playbackSections(e){var t;let n=e.media,r=e.engine,i=n.getVideoPlaybackQuality?.call(n),a=this.sampler.counters,o=this.sampler.samples[this.sampler.samples.length-1],s=n.paused?n.ended?`ended`:`paused`:`playing`,c=[[`source`,e.getAttribute(`src`)??`–`],[`type`,e.getAttribute(`type`)??`–`],[`handler`,((t=e.player)==null||(t=t.session)==null?void 0:t.handler)??`–`]];r!==null&&c.push([`phase`,r.stats.snapshot().lifecycle.phase]),e.error===null?n.error!==null&&c.push([`media error`,`${n.error.code} ${n.error.message}`]):c.push([`error`,`${e.error.category}: ${e.error.code}`]);let l=[[`time`,`${G(n.currentTime)} of ${G(n.duration)}`],[`state`,`${s}, ${Mc[n.readyState]??n.readyState}, network ${Nc[n.networkState]??n.networkState}`],[`rate`,`${n.playbackRate}×`],[`picture`,n.videoWidth>0?`${n.videoWidth}×${n.videoHeight}`:`–`],[`frames`,i===void 0?`–`:`${i.totalVideoFrames} decoded, ${i.droppedVideoFrames} dropped (${ls(i.droppedVideoFrames,i.totalVideoFrames)})`],[`buffered`,`${cs(o?.ahead??0)}s ahead: ${us(Lc(n))}`],[`stalls`,`${a.stalls}, ${a.stalledSeconds.toFixed(1)}s in total`]];if(r!==null){let e=r.stats.snapshot();l.push([`throughput`,`slow ${W(e.stats.throughputEwma)}, fast ${W(e.stats.throughputFastEwma)}`],[`playing`,ds(r.quality.playing)],[`switches`,String(a.switches)])}let u=r?.qoe,d=ws(e).map(e=>[e.name,[e.session===null?``:`session ${e.session}`,e.device===null?``:`device ${e.device}`].filter(e=>e!==``).join(`, `)||`–`]);return[{title:`Source`,rows:c},{title:`Playback`,rows:l},...d.length===0?[]:[{title:`Trackers`,rows:d}],...u===void 0?[]:[{title:`Quality of experience`,rows:[[`startup`,u.startupTime===null?`–`:`${u.startupTime.toFixed(2)}s`],[`rebuffers`,`${u.rebuffers}, ${u.rebufferDuration.toFixed(1)}s in total`],[`quality changes`,String(u.switches)]]}]]}engineSections(e){if(e===null)return[{title:null,rows:[],note:`A native session: the browser plays this, and there is no engine to ask.`}];let t=e.stats.snapshot(),n=e,r=t.live,i=[[`capabilities`,[...e.capabilities()].join(`, `)||`none`],[`phase`,t.lifecycle.phase],[`buffer goal`,`${t.scheduling.bufferGoal}s`],[`throughput`,`slow ${W(t.stats.throughputEwma)}, fast ${W(t.stats.throughputFastEwma)}`],[`in flight`,[...t.scheduling.inflight.values()].map(e=>`${e.trackId} #${e.seq}`).join(`, `)||`none`],[`live`,r===null?`VOD`:`window ${G(r.span.start)} to ${G(r.span.end)}, edge ${G(r.edge)}${n.live?.latency===null||n.live?.latency===void 0?``:`, ${n.live.latency.toFixed(1)}s behind`}`],[`trace`,`${e.stats.trace().length} entries`]],a=e.error;a!==null&&i.push([`last error`,`${a.category}: ${a.code}`]);let o=[...t.buffers.entries()].map(([e,t])=>[e.replace(`sb:`,``),`${t.codecs}: ${us(t.ranges)}${t.pendingAppends>0?`, ${t.pendingAppends} pending`:``}`]),s=e.tracks.available.map(t=>{let n=e.tracks.active(t.contentType)?.id===t.id,r=[t.lang,t.role].filter(e=>e!==void 0).join(` · `);return[`${t.contentType}${n?` ●`:``}`,`${t.id}${r===``?``:` (${r})`}, ${t.renditions.length} renditions`]}),c=e.quality.playing?.id??null,l=e.quality.active?.id??null,u=new Set(e.quality.allowed.map(e=>e.id)),d=e.quality.renditions.map(t=>{let n=[t.id===c?`playing`:``,t.id===l&&l!==c?`next`:``,t.id===e.quality.pinned?`pinned`:``,u.has(t.id)?``:`capped`].filter(e=>e!==``),r=[t.width!==void 0&&t.height!==void 0?`${t.width}×${t.height}`:``,W(t.bitrate),t.frameRate===void 0?``:`${t.frameRate} fps`,t.codecs??``].filter(e=>e!==``).join(`, `);return[t.id,`${r}${n.length>0?` [${n.join(`, `)}]`:``}`]}),f=n.drm===void 0?[]:[[`key system`,n.drm.keySystem??`none yet`],[`keys`,n.drm.sessions.length===0?`none yet`:n.drm.sessions.map(e=>`${e.keyId}: ${e.status}`).join(`, `)]];return[{title:`Engine`,rows:i},{title:`Source buffers`,rows:o,note:o.length===0?`none yet`:void 0},{title:`Tracks`,rows:s,note:s.length===0?`none yet`:void 0},{title:`Renditions`,rows:d,note:d.length===0?`none yet`:void 0},...n.drm===void 0?[]:[{title:`DRM`,rows:f}]]}sections(e,t){var n;let r=t.flatMap(e=>{let t=[];return e.title!==null&&t.push([`heading`,e.title]),e.note!==void 0&&e.rows.length===0?t.push([`note`,e.note]):t.push([`rows`,e.rows]),t});for(;e.childElementCount>r.length;)(n=e.lastElementChild)==null||n.remove();r.forEach(([t,n],r)=>{var i;let a=e.children[r],o=t===`heading`?`h3`:t===`note`?`p`:`dl`;if(a===void 0||a.localName!==o){let n=q(o,t);a===void 0?e.append(n):a.replaceWith(n),a=n}if(typeof n==`string`)a.textContent!==n&&(a.textContent=n);else{for(;a.childElementCount>n.length*2;)(i=a.lastElementChild)==null||i.remove();n.forEach(([e,t],n)=>{let r=a.children[n*2],i=a.children[n*2+1];(r===void 0||i===void 0)&&(r=q(`dt`,`key`),i=q(`dd`,`value`),a.append(r,i)),r.textContent!==e&&(r.textContent=e),i.textContent!==t&&(i.textContent=t)})}})}browser(){let e=this.pages.browser;this.support!==null||this.probing||(this.probing=!0,ss(e,q(`p`,`note`,`Probing the browser…`)),yc().then(t=>{this.support=t,this.probing=!1,this.tables(e,t)}))}tables(e,t){ss(e),e.append(q(`h3`,`heading`,`Platform`),q(`p`,`note`,t.userAgent));let n=q(`table`,`table`);for(let e of t.platform){let t=document.createElement(`tr`),[r,i]=Fc(e.value);t.append(q(`th`,`cell label`,e.label),q(`td`,i,r)),n.append(t)}e.append(n),e.append(q(`h3`,`heading`,`Codecs`));let r=q(`table`,`table`),i=document.createElement(`tr`);for(let e of[`Codec`,`MSE fMP4`,`MSE WebM`,`<video>`,`Smooth`,`Efficient`])i.append(q(`th`,`cell label`,e));r.append(i);for(let e of t.codecs){let t=document.createElement(`tr`),n=q(`th`,`cell label`,e.label);n.title=e.codec,t.append(n);for(let n of[e.mse,e.webm,e.element,e.smooth,e.efficient]){let[e,r]=Fc(n);t.append(q(`td`,r,e))}r.append(t)}e.append(r),e.append(q(`h3`,`heading`,`DRM`));let a=q(`table`,`table`),o=document.createElement(`tr`);for(let e of[`System`,`Available`,`Level`,`Schemes`,`Persistent`,`Identifier`,`HDCP`])o.append(q(`th`,`cell label`,e));a.append(o);for(let e of t.drm){let t=document.createElement(`tr`),n=q(`th`,`cell label`,e.label);e.keySystem!==null&&(n.title=e.keySystem),t.append(n);let r=[e.keySystem===null?`no`:`yes`,e.level,e.schemes,e.persistent,e.identifier,e.hdcp];for(let e of r){let[n,r]=Fc(e);t.append(q(`td`,r,n))}a.append(t)}e.append(a)}};function Lc(e){return Array.from({length:e.buffered.length},(t,n)=>({start:e.buffered.start(n),end:e.buffered.end(n)}))}customElements.get(`mbx-diagnostics`)===void 0&&customElements.define(`mbx-diagnostics`,Ic);var Rc=/<mattebox-player(\s[^>]*)?>/i,zc=/<mbx-title(\s[^>]*)?>/i,Bc=[`src`,`type`,`license-url`,`poster`,`chapters`,`crossorigin`];function Vc(e){return RegExp(`\\s+${e}\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+)`,`gi`)}function Hc(e){return`"${e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`)}"`}function Uc(e,t){let n=Vc(t).exec(e);return n===null?void 0:Wc(n[0].replace(/^\s+[\w-]+\s*=\s*/,``))}function Wc(e){return(e.startsWith(`"`)&&e.endsWith(`"`)||e.startsWith(`'`)&&e.endsWith(`'`)?e.slice(1,-1):e).replace(/&quot;/g,`"`).replace(/&amp;/g,`&`)}function Gc(e){let t=Rc.exec(e);if(t===null)return null;let n=t[1]??``,r=e=>Uc(n,e),i=r(`src`);if(i===void 0)return null;let a=r(`type`),o=r(`license-url`),s=r(`poster`),c=r(`chapters`),l=r(`crossorigin`),u=zc.exec(e)?.[1]??``,d=Uc(u,`heading`),f=Uc(u,`subheading`);return{url:i,...a===void 0?{}:{type:a},...o===void 0?{}:{licenseUrl:o},...s===void 0?{}:{poster:s},...c===void 0?{}:{chapters:c},...l===`anonymous`?{crossorigin:l}:{},...d===void 0?{}:{heading:d},...f===void 0?{}:{subheading:f}}}function Kc(e,t){let n=zc.exec(e);if(n===null)return e;let r=n[1]??``,i=(e,t,n)=>{Uc(r,e)!==void 0&&(t===void 0?n&&(r=r.replace(Vc(e),``)):r=r.replace(Vc(e),` ${e}=${Hc(t)}`))};return i(`heading`,t.heading,!1),i(`subheading`,t.subheading,!1),i(`artwork`,t.poster,!0),`${e.slice(0,n.index)}<mbx-title${r}>${e.slice(n.index+n[0].length)}`}function qc(e,t){let n=Rc.exec(e),r=[` src=${Hc(t.url)}`];if(t.type!==void 0&&r.push(` type=${Hc(t.type)}`),t.licenseUrl!==void 0&&r.push(` license-url=${Hc(t.licenseUrl)}`),t.poster!==void 0&&r.push(` poster=${Hc(t.poster)}`),t.chapters!==void 0&&r.push(` chapters=${Hc(t.chapters)}`),t.crossorigin!==void 0&&r.push(` crossorigin=${Hc(t.crossorigin)}`),n===null)return`<mattebox-player${r.join(``)}></mattebox-player>
${e}`;let i=n[1]??``;for(let e of Bc)i=i.replace(Vc(e),``);let a=i.trimEnd(),o=`<mattebox-player${r.join(``)}${a===``?``:` ${a.trimStart()}`}>`;return Kc(e.slice(0,n.index)+o+e.slice(n.index+n[0].length),t)}function Jc(e){let t=document.createElement(`template`);t.innerHTML=e;let n=t.content;for(let e of n.querySelectorAll(`script`))e.remove();for(let e of n.querySelectorAll(`*`))for(let t of[...e.attributes]){let n=t.name.toLowerCase(),r=t.value.trim().toLowerCase();(n.startsWith(`on`)||n===`srcdoc`||r.startsWith(`javascript:`))&&e.removeAttribute(t.name)}return n}var Yc=new Set([`checked`]),Xc=new Set([`hover`]);function Zc(e){return typeof Element<`u`&&e instanceof Element}function Qc(e){return e.localName===`mattebox-player`||e.localName.startsWith(`mbx-`)}function $c(e){let t=(e.getAttribute(`part`)??``).split(/\s+/).filter(e=>e!==``).filter(e=>!Yc.has(e));return t[t.length-1]??null}function el(e,t,n){let r=e=>{let t=e.getBoundingClientRect();return n.x>=t.left&&n.x<=t.right&&n.y>=t.top&&n.y<=t.bottom?t.width*t.height:0},i=e,a=r(e);for(let e of t.querySelectorAll(`[part]`)){let t=$c(e);if(t===null||Xc.has(t))continue;let n=r(e);n>0&&(a===0||n<a)&&(i=e,a=n)}return i}function tl(e,t){for(let[n,r]of e.entries()){if(!Zc(r))continue;let i=r.getRootNode(),a=i instanceof ShadowRoot?i.host:null;if($c(r)!==null&&i instanceof ShadowRoot&&Qc(i.host)){let e=t===void 0?r:el(r,i,t);return{selector:`${i.host.localName}::part(${$c(e)})`,node:e}}if(Qc(r))return{selector:r.localName,node:r};if(a!==null&&Qc(a)||!e.slice(n+1).some(e=>Zc(e)&&Qc(e)))continue;if(r.localName===`video`)return{selector:`mattebox-player > video`,node:r};let o=r.classList[0];return{selector:o===void 0?`mattebox-player ${r.localName}`:`.${o}`,node:r}}return null}function nl(e){return`
${e} {
  
}
`}var rl=[`right`,`left`,`bottom`,`top`],il=[`fill`,`16:9`,`4:3`,`1:1`,`9:16`,`21:9`],al=`mattebox.editor.ui`,ol={dock:`right`,split:50,ratio:`fill`,tab:`css`};function sl(e){return Number.isFinite(e)?Math.min(85,Math.max(15,Math.round(e))):ol.split}function cl(e){return rl.includes(e)}function ll(e){return il.includes(e)}function ul(e){let t={};try{let n=e.getItem(al),r=n===null?null:JSON.parse(n);typeof r==`object`&&r&&(t=r)}catch{}return{dock:cl(t.dock)?t.dock:ol.dock,split:typeof t.split==`number`?sl(t.split):ol.split,ratio:ll(t.ratio)?t.ratio:ol.ratio,tab:t.tab===`css`||t.tab===`html`?t.tab:ol.tab}}function dl(e,t){try{e.setItem(al,JSON.stringify(t))}catch{}}var fl=[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`,`dblclick`],pl=`
@layer preview {
  :host { display: flex; overflow: auto; }
  [part~="stage"] {
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    container-type: size;
  }
  /* The player fills the pane, and the picture is centred and letterboxed
     in it by the player (its guide, chapter 03): what a page gets when it
     gives the element a height. Container units measure the stage. */
  mattebox-player { display: block; width: 100%; height: 100%; }
  /* A fixed ratio: the box takes it, as large as the pane allows, and the
     player letterboxes or pillarboxes the picture inside it the same way. */
  :host([ratio]) mattebox-player {
    height: auto;
    aspect-ratio: var(--mbe-ratio);
    width: min(100%, calc(100cqh * var(--mbe-ratio)));
  }
  /* The picker's frame: a box over what the pointer is on, and its
     selector on a label. It is the preview's own, beside the stage, so
     nothing is written into the player. */
  :host([picking]) { cursor: crosshair; }
  [part~="pick"] {
    position: fixed;
    z-index: 10;
    box-sizing: border-box;
    border: 2px solid #ff7a59;
    background: rgba(255, 122, 89, 0.18);
    pointer-events: none;
  }
  [part~="pick"][hidden] { display: none; }
  [part~="pick-label"] {
    position: absolute;
    left: -2px;
    bottom: 100%;
    padding: 2px 6px;
    background: #ff7a59;
    color: #1c1c20;
    font: 500 12px / 1.4 ui-monospace, "JetBrains Mono", monospace;
    white-space: nowrap;
  }
  /* Under the top edge there is no room above the box. */
  [part~="pick"][data-below] [part~="pick-label"] { bottom: auto; top: 100%; }
}
`,ml=class e extends HTMLElement{static get observedAttributes(){return[`ratio`,`picking`]}static define(){customElements.get(`mbe-preview`)===void 0&&customElements.define(`mbe-preview`,e)}theme;stage;frame;label;cues=null;size=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.measure());constructor(){super();let e=this.attachShadow({mode:`open`}),t=document.createElement(`style`);t.textContent=pl,this.theme=document.createElement(`style`),this.theme.setAttribute(`data-theme`,``),this.stage=document.createElement(`div`),this.stage.setAttribute(`part`,`stage`),this.frame=document.createElement(`div`),this.frame.setAttribute(`part`,`pick`),this.frame.hidden=!0,this.label=document.createElement(`span`),this.label.setAttribute(`part`,`pick-label`),this.frame.append(this.label),e.append(t,this.theme,this.stage,this.frame)}connectedCallback(){this.watchCues()}disconnectedCallback(){this.cues?.disconnect(),this.cues=null,this.picking=!1}attributeChangedCallback(e){if(e===`picking`){this.watchPointer(this.picking);return}let t=this.ratio;t===`fill`?this.style.removeProperty(`--mbe-ratio`):this.style.setProperty(`--mbe-ratio`,t.replace(`:`,` / `))}get picking(){return this.hasAttribute(`picking`)}set picking(e){this.toggleAttribute(`picking`,e)}pickAt(e){let{clientX:t,clientY:n}=e,r=typeof t==`number`&&typeof n==`number`;return tl(e.composedPath(),r?{x:t,y:n}:void 0)}onMove=e=>{let t=this.pickAt(e);if(this.frame.hidden=t===null,t===null)return;let n=t.node.getBoundingClientRect();this.frame.style.left=`${n.left}px`,this.frame.style.top=`${n.top}px`,this.frame.style.width=`${n.width}px`,this.frame.style.height=`${n.height}px`,this.frame.toggleAttribute(`data-below`,n.top-this.getBoundingClientRect().top<24),this.label.textContent=t.selector};onPress=e=>{if(e.stopPropagation(),e.preventDefault(),e.type!==`click`)return;let t=this.pickAt(e);if(this.picking=!1,t===null)return;let n={selector:t.selector};this.dispatchEvent(new CustomEvent(`part-pick`,{detail:n}))};onKey=e=>{e.key===`Escape`&&(this.picking=!1)};watchPointer(e){let t=e?`addEventListener`:`removeEventListener`;this[t](`pointermove`,this.onMove,!0);for(let e of fl)this[t](e,this.onPress,!0);window[t](`keydown`,this.onKey,!0),e||(this.frame.hidden=!0,this.dispatchEvent(new CustomEvent(`pick-end`)))}get ratio(){let e=this.getAttribute(`ratio`);return ll(e)?e:`fill`}set ratio(e){e===`fill`?this.removeAttribute(`ratio`):this.setAttribute(`ratio`,e)}get player(){return this.stage.querySelector(`mattebox-player`)}set css(e){this.theme.textContent!==e&&(this.theme.textContent=e)}get css(){return this.theme.textContent??``}set html(e){this.stage.replaceChildren(Jc(e)),this.size?.disconnect();let t=this.player;t!==null&&this.size?.observe(t),this.measure()}measure(){let e=this.player,t=e===null?{width:0,height:0}:{width:Math.round(e.offsetWidth),height:Math.round(e.offsetHeight)};this.dispatchEvent(new CustomEvent(`player-size`,{detail:t}))}watchCues(){let e=()=>{let e=document.head.querySelector(`style[data-mattebox-cue]`);return e!==null&&(this.shadowRoot?.querySelector(`style[data-mattebox-cue]`)===null&&this.shadowRoot.insertBefore(e.cloneNode(!0),this.theme),!0)};e()||(this.cues=new MutationObserver(()=>{e()&&this.disconnectedCallback()}),this.cues.observe(document.head,{childList:!0}))}},hl=`
:host {
  display: flex;
  flex-direction: row;
  min-width: 0;
  min-height: 0;
  --mbe-split: 50%;
  --mbe-bar: 10px;
}
:host([dock="left"]) { flex-direction: row-reverse; }
:host([dock="bottom"]) { flex-direction: column; }
:host([dock="top"]) { flex-direction: column-reverse; }
::slotted([slot="primary"]) { flex: 1 1 0; min-width: 0; min-height: 0; }
::slotted([slot="secondary"]) { flex: 0 0 var(--mbe-split); min-width: 0; min-height: 0; }
/* The bar is a visible strip with a grip in the middle, so it reads as a
   handle and not a border. The hit area is wider than the strip. */
[part~="bar"] {
  flex: none;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--mbe-bar-track, rgba(128, 128, 128, 0.18));
  border-radius: 3px;
  cursor: col-resize;
  touch-action: none;
  outline: none;
  transition: background 0.15s;
}
[part~="bar"]::before { content: ""; position: absolute; inset: 0 -4px; }
[part~="grip"] {
  width: 3px;
  height: 36px;
  border-radius: 2px;
  background: var(--mbe-bar-color, currentColor);
  opacity: 0.45;
  pointer-events: none;
  transition: opacity 0.15s;
}
[part~="bar"]:hover, [part~="bar"]:focus-visible, :host([dragging]) [part~="bar"] {
  background: var(--mbe-bar-hover, rgba(128, 128, 128, 0.35));
}
[part~="bar"]:hover [part~="grip"], [part~="bar"]:focus-visible [part~="grip"], :host([dragging]) [part~="grip"] {
  opacity: 1;
}
:host(:not([dock="bottom"]):not([dock="top"])) [part~="bar"] { width: var(--mbe-bar); }
:host([dock="bottom"]) [part~="bar"], :host([dock="top"]) [part~="bar"] {
  height: var(--mbe-bar);
  cursor: row-resize;
}
:host([dock="bottom"]) [part~="bar"]::before, :host([dock="top"]) [part~="bar"]::before { inset: -4px 0; }
:host([dock="bottom"]) [part~="grip"], :host([dock="top"]) [part~="grip"] { width: 36px; height: 3px; }
:host([dragging]) { user-select: none; }
`,gl=5,_l=class e extends HTMLElement{static get observedAttributes(){return[`dock`,`split`]}static define(){customElements.get(`mbe-split-view`)===void 0&&customElements.define(`mbe-split-view`,e)}bar;constructor(){super();let e=this.attachShadow({mode:`open`}),t=document.createElement(`style`);t.textContent=hl;let n=document.createElement(`slot`);n.name=`primary`;let r=document.createElement(`slot`);r.name=`secondary`,this.bar=document.createElement(`div`),this.bar.setAttribute(`part`,`bar`),this.bar.setAttribute(`role`,`separator`),this.bar.setAttribute(`aria-label`,`Resize the preview`),this.bar.title=`Drag to resize the preview. Double-click for half and half.`,this.bar.tabIndex=0;let i=document.createElement(`div`);i.setAttribute(`part`,`grip`),this.bar.append(i),e.append(t,n,this.bar,r),this.bar.addEventListener(`pointerdown`,this.onPointerDown),this.bar.addEventListener(`keydown`,this.onKeyDown),this.bar.addEventListener(`dblclick`,()=>this.moveTo(ol.split))}connectedCallback(){this.hasAttribute(`dock`)||this.setAttribute(`dock`,`right`),this.paint()}attributeChangedCallback(){this.paint()}get dock(){let e=this.getAttribute(`dock`);return cl(e)?e:`right`}set dock(e){this.setAttribute(`dock`,e)}get split(){let e=this.getAttribute(`split`);return e===null?ol.split:sl(Number(e))}set split(e){this.setAttribute(`split`,String(sl(e)))}get vertical(){let e=this.dock;return e===`bottom`||e===`top`}get reversed(){let e=this.dock;return e===`left`||e===`top`}paint(){this.style.setProperty(`--mbe-split`,`${this.split}%`),this.bar.setAttribute(`aria-orientation`,this.vertical?`horizontal`:`vertical`),this.bar.setAttribute(`aria-valuenow`,String(this.split))}splitAt(e,t){let n=this.getBoundingClientRect(),r=this.vertical?(t-n.top)/Math.max(n.height,1):(e-n.left)/Math.max(n.width,1);return(this.reversed?r:1-r)*100}moveTo(e){let t=sl(e);t!==this.split&&(this.split=t,this.dispatchEvent(new CustomEvent(`split-change`,{detail:{split:t}})))}onPointerDown=e=>{if(e.button!==0)return;e.preventDefault(),this.bar.setPointerCapture(e.pointerId),this.toggleAttribute(`dragging`,!0);let t=e=>{this.moveTo(this.splitAt(e.clientX,e.clientY))},n=()=>{this.bar.removeEventListener(`pointermove`,t),this.bar.removeEventListener(`pointerup`,n),this.bar.removeEventListener(`pointercancel`,n),this.removeAttribute(`dragging`)};this.bar.addEventListener(`pointermove`,t),this.bar.addEventListener(`pointerup`,n),this.bar.addEventListener(`pointercancel`,n)};onKeyDown=e=>{let t=this.vertical?`ArrowUp`:`ArrowLeft`,n=this.vertical?`ArrowDown`:`ArrowRight`,r=this.reversed?-1:1;if(e.key===t)this.moveTo(this.split+gl*r);else if(e.key===n)this.moveTo(this.split-gl*r);else return;e.preventDefault()}},vl=`[role^="menuitem"]:not([disabled])`;function yl(e,t){let n=()=>[...t.querySelectorAll(vl)],r=()=>t.matches(`:popover-open`),i=()=>{let n=e.getBoundingClientRect();t.style.top=`${n.bottom+4}px`;let r=t.offsetWidth,i=n.right-r;t.style.left=`${Math.max(8,i<8?n.left:i)}px`};t.addEventListener(`toggle`,t=>{let a=t.newState,o=a===void 0?r():a===`open`;e.setAttribute(`aria-expanded`,String(o)),o&&(i(),n()[0]?.focus())}),t.addEventListener(`keydown`,e=>{let t=n(),r=t.indexOf(document.activeElement),i;e.key===`ArrowDown`?i=(r+1)%t.length:e.key===`ArrowUp`?i=(r-1+t.length)%t.length:e.key===`Home`?i=0:e.key===`End`&&(i=t.length-1),i!==void 0&&(e.preventDefault(),t[i]?.focus())}),t.addEventListener(`click`,n=>{let r=n.target.closest(vl);r!==null&&t.contains(r)&&(typeof t.hidePopover==`function`&&t.hidePopover(),e.focus())}),e.setAttribute(`aria-haspopup`,`menu`),e.setAttribute(`aria-expanded`,`false`)}var bl=`/assets/broadcast-BRX0fsbw.jpg`,xl=`/assets/default-CAmHruNh.jpg`,Sl=`/assets/frost-DL3qfrVk.jpg`,Cl=`/assets/phone-Cm5_19TC.jpg`,wl=`/assets/podcast-DhvmxskC.jpg`,Tl=`/assets/radio-llBh6Rq7.jpg`,El=`/assets/reel-ClLDtjfi.jpg`,Dl=`/assets/strip-mwsO4jz0.jpg`,Ol=`/assets/tube-ENimh4J6.jpg`,kl=`/*
 * Broadcast: a broadcaster's player, after the SRG SSR theme of Pillarbox.
 * The times sit at the ends of the seek bar, which is dark red where it has
 * played. The start button is a red disc. The menus are near black, with
 * tall rows. A compact box (the player's own \`layout\`
 * tier) dims the picture and moves play and the skips to its middle, where
 * a tap on the picture hides and shows them.
 */
mattebox-player {
  display: block;
  --mbx-surface: #141411;
  --mbx-text: #ffffff;
  --mbx-muted: #b8b6ad;
  --mbx-accent: #e31f2b;
  --mbx-live: #ff6669;
  --mbx-radius: 0.25em;
  --mbx-font: "SRG SSR Type Text", "Helvetica Neue", Arial, sans-serif;
  /* The red has no contrast as a focus ring, so the ring has its own colour. */
  --mbx-focus: #78aeda;
  --mbx-popup: #141411;
  --mbx-track: rgba(255, 255, 255, 0.24);
  /* The start button is a disc of its own, without the stock plate. */
  --mbx-start-plate: none;
}

/* The foot: a shade that is dark from a third of its height down. */
mbx-control-bar {
  padding: 3.5em 2em 0.5em;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.6) 35%);
}

mbx-control-bar::part(buttons-row) {
  margin-top: 0;
}

/* A glyph dims a little under the pointer, and nothing else moves. */
mbx-control-bar *::part(button):hover {
  color: #dadad2;
}

/* The times: a column each, as wide as the longest reading. */
mbx-current-time,
mbx-duration {
  min-width: 4.5em;
  font-weight: 500;
  text-align: center;
}

/* Live is a label, grey behind the edge and red at it. The dot goes. */
mbx-live-button::part(button) {
  height: auto;
  padding: 0.1429em 0.4286em;
  border-radius: 0.1429em;
  background: #6b6960;
  font-size: 0.875em;
  font-weight: 500;
  letter-spacing: 0;
  opacity: 1;
}

mbx-live-button[at-edge]::part(button) {
  background: var(--mbx-live);
}

mbx-live-button::part(dot) {
  display: none;
}

/* The seek bar: a rounded track, pale where it has buffered, dark red
   where it has played, a white thumb. */
mbx-seek-bar::part(track) {
  border-radius: 1em;
}

mbx-seek-bar::part(buffered-range) {
  background: rgba(255, 255, 255, 0.5);
}

mbx-seek-bar::part(fill) {
  background: #af001e;
}

mbx-seek-bar::part(thumb) {
  width: 1.125em;
  height: 1.125em;
  margin: -0.5625em 0 0 -0.5625em;
  background: #ffffff;
  box-shadow: none;
}

/* The preview is a white label with black text. */
mbx-seek-bar::part(preview) {
  padding: 0.2857em;
  border-radius: 0.2857em;
  background: #ffffff;
  color: #000000;
  font-size: 0.875em;
  font-weight: 500;
}

mbx-volume-slider::part(fill) {
  background: #ffffff;
}

/* The menus: near black, round, tall rows. The chosen row is bold. */
mbx-control-bar *::part(popup) {
  min-width: 17.5em;
  margin-bottom: 0.25em;
  padding: 0.5em 0;
  border-radius: 0.5em;
  font-size: 1em;
}

mbx-control-bar *::part(item) {
  min-height: 3em;
  padding: 0 1.5em 0 3.5em;
  border-radius: 0;
}

mbx-control-bar *::part(item):hover {
  background: #2e2d29;
}

mbx-control-bar *::part(checked) {
  background: none;
  font-weight: 700;
}

/* The chosen row's dot moves in with the rows' inset. */
mbx-control-bar *::part(checked)::before {
  left: 1.5em;
}

/* The menu's name and the way back keep the rows' inset. */
mbx-control-bar *::part(title),
mbx-control-bar *::part(back-item) {
  margin: -0.6154em 0 0.6154em;
}

/* The start button: a red disc, darker under the pointer. */
mbx-start-button {
  margin: -2em 0 0 -2em;
}

mbx-start-button::part(button) {
  width: 4em;
  height: 4em;
  border-radius: 50%;
  background: var(--mbx-accent);
  color: #ffffff;
  transition: background 0.25s;
}

mbx-start-button::part(button):hover {
  background: #c91024;
  color: #ffffff;
}

mbx-start-button::part(icon) {
  width: 2.25em;
  height: 2.25em;
}

/* AirPlay sits in the top right corner of the picture, out of the row.
   The bar is the nearest positioned box, so the corner is found from it. */
mbx-airplay-button {
  position: absolute;
  top: 0.5em;
  right: 2em;
}

/*
 * The compact tier. The bar covers the whole picture and dims it, and
 * takes no pointer itself, so a click or a tap falls through to the video;
 * its controls take theirs back. Play and the skips leave the row for the
 * middle of the picture: a slotted child is placed against the bar, the
 * nearest positioned box.
 */
mattebox-player[layout="compact"] mbx-control-bar {
  top: 0;
  justify-content: flex-end;
  padding: 0 0.75em 0.25em;
  background: rgba(0, 0, 0, 0.6);
  pointer-events: none;
}

mattebox-player[layout="compact"] mbx-control-bar > * {
  pointer-events: auto;
}

/* A hidden bar hides its controls from the pointer too. */
mattebox-player[layout="compact"] mbx-control-bar[idle] > * {
  pointer-events: none;
}

mattebox-player[layout="compact"] mbx-play-button,
mattebox-player[layout="compact"] mbx-skip-button {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: 0;
  transform: translate(-50%, -50%);
}

mattebox-player[layout="compact"] mbx-skip-button[seconds^="-"] {
  margin-left: -5.25em;
}

mattebox-player[layout="compact"] mbx-skip-button:not([seconds^="-"]) {
  margin-left: 5.25em;
}

mattebox-player[layout="compact"] mbx-play-button::part(button) {
  width: 4em;
  height: 4em;
}

mattebox-player[layout="compact"] mbx-play-button::part(icon) {
  width: 2.75em;
  height: 2.75em;
}

mattebox-player[layout="compact"] mbx-skip-button::part(button) {
  width: 3em;
  height: 3em;
}

mattebox-player[layout="compact"] mbx-skip-button::part(icon) {
  width: 2em;
  height: 2em;
}

/* The play button in the middle does the start button's job, and the ring
   turns around it. */
mattebox-player[layout="compact"] mbx-start-button {
  display: none;
}

mattebox-player[layout="compact"] mbx-spinner {
  width: 5em;
  height: 5em;
  margin: -2.5em 0 0 -2.5em;
}

mattebox-player[layout="compact"] mbx-current-time,
mattebox-player[layout="compact"] mbx-duration {
  min-width: 3.5em;
  font-size: 0.75em;
}

mattebox-player[layout="compact"] mbx-airplay-button {
  right: 0.5em;
}

/* A compact player's menu is a sheet from the foot, and the rows keep
   their room. */
mattebox-player[layout="compact"] mbx-control-bar *::part(popup) {
  border-radius: 0.5em 0.5em 0 0;
}
`,Al=`<!-- A broadcaster's player, after the SRG SSR theme: the times at the ends of the seek bar, the transport at the left of the row under it, the menus at its right. The skips carry priority="0" so they stay when the bar collapses: a compact box moves them and play to the middle. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-start-button></mbx-start-button>
  <mbx-marker-button></mbx-marker-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <mbx-control-bar>
    <mbx-current-time></mbx-current-time>
    <mbx-seek-bar></mbx-seek-bar>
    <mbx-duration></mbx-duration>
    <mbx-live-button text="Live"></mbx-live-button>
    <mbx-skip-button seconds="-10" priority="0"></mbx-skip-button>
    <mbx-play-button></mbx-play-button>
    <mbx-skip-button seconds="10" priority="0"></mbx-skip-button>
    <mbx-volume></mbx-volume>
    <mbx-spacer></mbx-spacer>
    <mbx-audio-menu></mbx-audio-menu>
    <mbx-speed-menu></mbx-speed-menu>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-chapters-menu></mbx-chapters-menu>
    <mbx-airplay-button></mbx-airplay-button>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`,jl=`/*
 * The player's look is page CSS. The tokens below are set on the element
 * and inherited by every control; ::part() rules reach inside a control.
 * These are the defaults. Change one and the preview follows. The sizes
 * are in em of the player's font size, so the controls grow with it.
 */
mattebox-player {
  display: block;
  --mbx-surface: #1c1c20;
  --mbx-text: #f3ede4;
  --mbx-muted: #aaa49a;
  --mbx-accent: #e0543c;
  --mbx-error: #ffb4ab;
  --mbx-live: #ff4d4d;
  --mbx-radius: 0.25em;
  --mbx-gap: 0.625em;
  --mbx-pad: 0.5em;
  --mbx-font: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  /* The seek bar's thumbnail tile. */
  --mbx-preview-width: 10em;
}

/* A control by its tag, its insides by their part. */
mbx-play-button::part(button) {
  border-radius: var(--mbx-radius);
}

/* State is an attribute on the element, so a selector reads it. */
mattebox-player[playing] mbx-play-button::part(icon) {
  fill: var(--mbx-text);
}
`,Ml=`<!-- The stock bar: the composition the player's guide gives to start from, with most of the controls. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-title></mbx-title>
  <mbx-start-button></mbx-start-button>
  <mbx-marker-button></mbx-marker-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <mbx-control-bar>
    <mbx-current-time></mbx-current-time>
    <mbx-seek-bar></mbx-seek-bar>
    <mbx-duration></mbx-duration>
    <mbx-live-button></mbx-live-button>
    <mbx-skip-button seconds="-10"></mbx-skip-button>
    <mbx-play-button></mbx-play-button>
    <mbx-skip-button seconds="10"></mbx-skip-button>
    <mbx-volume></mbx-volume>
    <mbx-spacer></mbx-spacer>
    <mbx-speed-menu></mbx-speed-menu>
    <mbx-chapters-menu></mbx-chapters-menu>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-audio-menu></mbx-audio-menu>
    <mbx-quality-menu></mbx-quality-menu>
    <mbx-airplay-button></mbx-airplay-button>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`,Nl=`/*
 * Frost: one thin row in a pane of frosted glass that floats over the
 * foot of the picture. The seek bar sits among the buttons, between the
 * time and the duration. The volume opens upward over its button. A
 * narrow box drops controls by the bar's own collapse and keeps play, the
 * seek bar and fullscreen.
 */
mattebox-player {
  display: block;
  --mbx-surface: #1d1f24;
  --mbx-text: #ffffff;
  --mbx-muted: #c3c8d0;
  --mbx-accent: #ffffff;
  --mbx-radius: 0.5em;
  /* The start button is a disc of its own, without the stock plate. */
  --mbx-start-plate: none;
}

/* The pane: inset from the box, a blur of the picture behind it, a light
   edge. The bar's own fade goes. */
mbx-control-bar {
  right: 0.75em;
  bottom: 0.75em;
  left: 0.75em;
  padding: 0.25em 0.5em;
  border-radius: 0.875em;
  background: rgba(30, 32, 38, 0.55);
  -webkit-backdrop-filter: blur(1.25em) saturate(1.6);
  backdrop-filter: blur(1.25em) saturate(1.6);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.14),
    0 0.5em 1.5em rgba(0, 0, 0, 0.35);
  font-size: 1em;
}

/* The seek row is empty: everything is in the buttons row. */
mbx-control-bar::part(buttons-row) {
  margin-top: 0;
}

/* Every button: smaller than stock, a disc of light under the pointer. */
mbx-control-bar *::part(button) {
  width: 2.25em;
  height: 2.25em;
  transition: background 0.15s;
}

mbx-control-bar *::part(button):hover {
  background: rgba(255, 255, 255, 0.16);
}

mbx-control-bar *::part(icon) {
  width: 1.5em;
  height: 1.5em;
}

mbx-current-time,
mbx-duration {
  font-size: 0.8125em;
  color: var(--mbx-muted);
}

/* Live is a dot and a word, not a disc: as wide as they are. */
mbx-live-button::part(button) {
  width: auto;
  padding: 0 0.75em;
}

/* A live stream with nothing behind it has no seek bar, and the seek bar
   is what fills the row. The room goes after Live, so the menus stay at
   the right. */
mattebox-player[live]:not([seekable]) mbx-live-button {
  margin-right: auto;
}

/* The seek bar: a hair of a track that thickens under the pointer, and a
   thumb that shows only then. */
mbx-seek-bar::part(slider) {
  height: 2.25em;
}

mbx-seek-bar::part(track) {
  height: 0.1875em;
  border-radius: 0.1875em;
  background: rgba(255, 255, 255, 0.28);
  transition: height 0.15s;
}

mbx-seek-bar:hover::part(track),
mbx-seek-bar[dragging]::part(track) {
  height: 0.3125em;
}

mbx-seek-bar::part(thumb) {
  width: 0.75em;
  height: 0.75em;
  margin: -0.375em 0 0 -0.375em;
  transform: scale(0);
  transition: transform 0.15s;
}

mbx-seek-bar:hover::part(thumb),
mbx-seek-bar[dragging]::part(thumb) {
  transform: scale(1);
}

/* The preview tile rises above the pane, not from inside it. */
mbx-seek-bar::part(preview) {
  margin-bottom: 0.7692em;
  background: rgba(30, 32, 38, 0.92);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}

/* The volume sits beside play. Its slider has orientation="vertical" in
   the markup, so it opens upward over the mute button (the player's
   guide, chapter 03).

   A workaround of the player. Wanted: the slider floats over the pane
   with air under it, as the menus do. The player opens it flush on the
   group's top edge, so the pointer never leaves the group on its way up,
   and a margin there would close it. So the slider's own box has no
   ground and keeps touching the group: its foot is padding the pointer
   crosses, and the glass is on its slider part, above that. A length for
   the gap, on the volume group, would be one line. */
mbx-volume-slider {
  height: 7em;
  padding-bottom: 0.75em;
  border-radius: 0;
  background: none;
}

/* Glass like the menus, and near opaque for the same reason. */
mbx-volume-slider::part(slider) {
  border-radius: 0.75em;
  background: rgba(30, 32, 38, 0.94);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}

/* Air at both ends, so the thumb never touches the glass's edge. */
mbx-volume-slider::part(rail) {
  top: 1em;
  bottom: 1em;
}

mbx-volume-slider::part(track) {
  width: 0.1875em;
}

/* The menus are glass too. A blur inside the bar would blur the bar and
   not the picture, so the popups are near opaque instead. */
mbx-control-bar *::part(popup) {
  margin-bottom: 0.8571em;
  border-radius: 0.8571em;
  background: rgba(30, 32, 38, 0.94);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.14),
    0 0.5em 1.5em rgba(0, 0, 0, 0.4);
}

/* The start button is a disc of the same glass. */
mbx-start-button {
  margin: -2.25em 0 0 -2.25em;
}

mbx-start-button::part(button) {
  width: 4.5em;
  height: 4.5em;
  border-radius: 50%;
  background: rgba(30, 32, 38, 0.55);
  -webkit-backdrop-filter: blur(1.25em) saturate(1.6);
  backdrop-filter: blur(1.25em) saturate(1.6);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}

mbx-start-button::part(button):hover {
  background: rgba(60, 64, 74, 0.7);
  color: var(--mbx-text);
}
`,Pl=`<!-- One thin row in a pane of frosted glass: play, the volume, the time, the seek bar, the duration, then the menus. The volume slider opens upward with orientation="vertical". The times and the seek bar leave the seek row with slot="" and sit among the buttons. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-start-button></mbx-start-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <mbx-control-bar>
    <mbx-play-button></mbx-play-button>
    <mbx-volume>
      <mbx-mute-button></mbx-mute-button>
      <mbx-volume-slider orientation="vertical"></mbx-volume-slider>
    </mbx-volume>
    <mbx-current-time slot=""></mbx-current-time>
    <mbx-seek-bar slot=""></mbx-seek-bar>
    <mbx-duration slot=""></mbx-duration>
    <mbx-live-button slot=""></mbx-live-button>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-speed-menu></mbx-speed-menu>
    <mbx-quality-menu></mbx-quality-menu>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`,Fl=`/*
 * Phone: a shade over the whole picture, play and the skips in its middle,
 * the title at the top, the seek bar and three buttons at the foot. A tap
 * on the picture hides all of it and the next tap brings it back, which is
 * the bar's own handling of a finger (the player's guide, chapter 03,
 * "Click and tap on the video"). The bar has click-shows in the markup, so
 * a mouse click does the same and never plays or pauses.
 * Hold the preview to 9:16 to see it as a phone would.
 */
mattebox-player {
  display: block;
  /* The skips below go by a container query on the player's width. */
  container-type: inline-size;
  --mbx-surface: #16161a;
  --mbx-text: #ffffff;
  --mbx-muted: #b9bec6;
  --mbx-accent: #ffffff;
  --mbx-radius: 999px;
}

/* The shade is an element of the page's own. It takes no pointer, so a tap
   goes through it to the video. The bar sets \`idle\` on the player as well
   as on itself, and everything of the page's follows that one attribute. */
.shade {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: rgba(0, 0, 0, 0.5);
  pointer-events: none;
  transition: opacity 0.25s;
}

.middle,
.corner {
  position: absolute;
  display: flex;
  align-items: center;
  /* These inherit the page's colour, not the bar's. */
  color: var(--mbx-text);
  transition: opacity 0.25s;
}

.middle {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.corner {
  top: 0.375em;
  right: 0.5em;
}

mattebox-player[idle] .shade,
mattebox-player[idle] .middle,
mattebox-player[idle] .corner {
  opacity: 0;
}

mattebox-player[idle] .middle,
mattebox-player[idle] .corner {
  pointer-events: none;
}

/* Nothing but the picture and the error screen shows over an error, and
   the page's own elements are not the player's to hide. */
mattebox-player[error] .shade,
mattebox-player[error] .middle,
mattebox-player[error] .corner,
mattebox-player[blocked] .shade,
mattebox-player[blocked] .middle,
mattebox-player[blocked] .corner {
  display: none;
}

/* 1.5em between the buttons, as margins on the middle one: flex gap needs
   Chromium 84. The play button stays centred when the skips go. */
.middle mbx-play-button {
  margin: 0 1.5em;
}

.middle mbx-play-button::part(button) {
  width: 4.5em;
  height: 4.5em;
  opacity: 1;
}

.middle mbx-play-button::part(icon) {
  width: 3.25em;
  height: 3.25em;
}

.middle mbx-skip-button::part(button) {
  width: 3.25em;
  height: 3.25em;
}

.middle mbx-skip-button::part(icon) {
  width: 2.25em;
  height: 2.25em;
}

/* A press shows under the finger: a disc that fades. */
.middle *::part(button),
.corner *::part(button) {
  transition: background 0.3s;
}

.middle *::part(button):active,
.corner *::part(button):active {
  background: rgba(255, 255, 255, 0.25);
  transition: none;
}

/* Below 250px the three would touch the edges, so the skips go and the
   play button stays alone in the middle. Chromium 76 drops the rule and
   keeps the skips, which fit a TV. */
@container (width < 250px) {
  .middle mbx-skip-button {
    display: none;
  }

  .middle mbx-play-button {
    margin: 0;
  }
}

/* The ring turns around the play button, not over it. */
mbx-spinner {
  width: 5.5em;
  height: 5.5em;
  margin: -2.75em 0 0 -2.75em;
}

/* The title is one line at the top at any size, beside the corner's two
   buttons, and it goes with the rest. The shade is the scrim, so the
   title's own band goes. */
mbx-title {
  top: 0;
  bottom: auto;
  display: flex;
  align-items: flex-start;
  padding: 1em 6.5em 0 1em;
  background: none;
  transition: opacity 0.25s;
}

mattebox-player[idle] mbx-title {
  opacity: 0;
}

mbx-title::part(heading) {
  font-size: 1.1429em;
}

/* The foot: the times at the ends of the seek row, three buttons under it.
   The shade is the scrim, so the bar's own fade goes. */
mbx-control-bar {
  padding: 0 0.75em 0.5em;
  background: none;
  transition: opacity 0.25s;
}

mbx-control-bar::part(buttons-row) {
  margin-top: -0.25em;
}

mbx-current-time,
mbx-duration {
  font-size: 0.8125em;
}

mbx-seek-bar::part(track) {
  height: 0.1875em;
  background: rgba(255, 255, 255, 0.3);
}

mbx-seek-bar::part(thumb) {
  width: 0.875em;
  height: 0.875em;
  margin: -0.4375em 0 0 -0.4375em;
}

/* The radius token is a pill, which a popup, its items and the seek bar's
   tooltip should not be: a chapter title in a pill runs into the curve. */
mbx-seek-bar::part(preview) {
  padding: 0.4615em 0.9231em;
  border-radius: 0.9231em;
}

mbx-control-bar *::part(popup) {
  border-radius: 1em;
}

mbx-control-bar *::part(item) {
  border-radius: 0.7143em;
}
`,Il=`<!-- A phone player: a shade over the picture, play and the skips in its middle, mute and picture in picture in a top corner, the seek bar and three buttons at the foot. The shade, the middle and the corner are the page's own elements inside the player. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <div class="shade"></div>
  <mbx-title heading="Tears of Steel" subheading="Blender Studio"></mbx-title>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <div class="corner">
    <mbx-mute-button></mbx-mute-button>
    <mbx-pip-button></mbx-pip-button>
  </div>
  <div class="middle">
    <mbx-skip-button seconds="-10"></mbx-skip-button>
    <mbx-play-button></mbx-play-button>
    <mbx-skip-button seconds="10"></mbx-skip-button>
  </div>
  <mbx-control-bar click-shows>
    <mbx-current-time></mbx-current-time>
    <mbx-seek-bar></mbx-seek-bar>
    <mbx-duration></mbx-duration>
    <mbx-live-button></mbx-live-button>
    <mbx-spacer></mbx-spacer>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-quality-menu></mbx-quality-menu>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`,Ll=`/*
 * Podcast: a light card for a stream without a picture. The artwork and
 * the name are the title element's own, the buttons are rings, and the
 * seek bar is a thick line. The stock controls are drawn for a dark
 * picture, and five tokens recolour them for a light ground (the player's
 * guide, chapter 03).
 *
 * Nothing here is laid over a picture. The title and the bar are in flow,
 * one under the other, so the player is as tall as they are.
 */
mattebox-player {
  display: block;
  background: #e8e5de;
  --mbx-surface: #17171a;
  --mbx-text: #17171a;
  --mbx-muted: #6d6a64;
  --mbx-accent: #17171a;
  --mbx-popup: #ffffff;
  --mbx-track: #dcd9d1;
  --mbx-tint: rgba(23, 23, 26, 0.1);
  --mbx-line: rgba(23, 23, 26, 0.1);
  --mbx-radius: 999px;
  --mbx-font: "Helvetica Neue", Inter, Arial, sans-serif;
}

/* The player's guide gives this rule for sound alone (chapter 03): the
   video keeps playing and takes no room. */
mattebox-player > video {
  height: 0;
}

/* The card is two elements, one on the other: the title is its top and
   the bar its foot. */
mbx-title,
mbx-control-bar {
  position: static;
  flex: none;
  align-self: center;
  box-sizing: border-box;
  width: min(100% - 2.5em, 26em);
  background: #faf9f6;
}

/* The title, shown in every state: the artwork a square at the left, the
   show over the name at its right. The markup writes \`full\` on it, so a
   compact player keeps the artwork and the show. */
mbx-title {
  display: flex;
  align-items: center;
  margin-top: 1.25em;
  padding: 1.25em 1.25em 0.75em;
  border-radius: 1.25em 1.25em 0 0;
  color: var(--mbx-text);
  text-shadow: none;
}

mbx-title::part(artwork) {
  width: 5.5em;
  height: 5.5em;
  max-width: none;
  margin-right: 1em;
  border-radius: 0.875em;
  box-shadow: 0 0.25em 0.75em rgba(0, 0, 0, 0.18);
}

mbx-title::part(text) {
  flex-direction: column-reverse;
}

mbx-title::part(heading) {
  font-size: 1.2857em;
  font-weight: 700;
}

mbx-title::part(subheading) {
  margin: 0 0 0.25em;
  color: var(--mbx-muted);
}

/* The bar never hides. The buttons come first and the seek bar under
   them, so the rows swap. */
mbx-control-bar {
  margin-bottom: 1.25em;
  padding: 0.25em 1.25em 1em;
  border-radius: 0 0 1.25em 1.25em;
  box-shadow: 0 1.5em 2.5em -1.5em rgba(0, 0, 0, 0.35);
}

mbx-control-bar[idle] {
  opacity: 1;
  pointer-events: auto;
}

mbx-control-bar::part(buttons-row) {
  order: -1;
  margin-top: 0;
  margin-bottom: 0.5em;
}

/* The buttons are rings. Play is the large one. */
mbx-play-button::part(button),
mbx-skip-button::part(button) {
  width: 2.875em;
  height: 2.875em;
  border: 1.5px solid #b9b6ae;
  opacity: 1;
  transition:
    background 0.15s,
    border-color 0.15s;
}

mbx-play-button::part(button) {
  width: 4.25em;
  height: 4.25em;
  border: 3px solid #b9b6ae;
}

mbx-play-button::part(button):hover,
mbx-skip-button::part(button):hover {
  border-color: var(--mbx-text);
  background: #efede7;
}

mbx-play-button {
  margin-right: 0.75em;
}

mbx-play-button::part(icon) {
  width: 2.75em;
  height: 2.75em;
}

/* The seek bar: a thick line, pale ahead and black behind, a black
   thumb. */
mbx-seek-bar::part(track),
mbx-volume-slider::part(track) {
  height: 0.375em;
  border-radius: 999px;
}

mbx-seek-bar::part(thumb),
mbx-volume-slider::part(thumb) {
  width: 1.125em;
  height: 1.125em;
  margin: -0.5625em 0 0 -0.5625em;
  background: var(--mbx-text);
  box-shadow: none;
}

mbx-seek-bar::part(hover) {
  background: var(--mbx-muted);
}

mbx-seek-bar::part(preview) {
  padding: 0.3077em 0.7692em;
  color: #faf9f6;
}

mbx-current-time,
mbx-duration {
  font:
    500 0.8125em / 1 ui-monospace,
    "JetBrains Mono",
    monospace;
  color: var(--mbx-muted);
}

/* The volume slider is always unfolded: the card has the room. */
mbx-volume-slider {
  width: 5em;
  opacity: 1;
}

/* The names over the buttons are light text on the dark surface. */
mbx-control-bar *::part(button)::after {
  color: #faf9f6;
}

/* The speed menu: a light popup, coloured by the tokens above. */
mbx-speed-menu::part(popup) {
  border-radius: 1em;
  color: var(--mbx-text);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.08),
    0 0.75em 2em rgba(0, 0, 0, 0.22);
}

mbx-speed-menu::part(item) {
  border-radius: 0.7143em;
}
`,Rl=`<!-- A light card for a stream without a picture. The title draws the artwork beside the name, the bar sits under it, and both are in flow: the card is as tall as its content. The title has \`full\`, so a compact player keeps the artwork and the show. The seek bar shows no picture: preview="none" leaves the time and the chapter in its preview, and scrub="false" keeps a drag from writing frames. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8?filter=(type%3D%3D%22audio%22)" poster="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-title full heading="Tears of Steel" subheading="Blender Studio, sound only" artwork="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png"></mbx-title>
  <mbx-error-screen></mbx-error-screen>
  <mbx-control-bar>
    <mbx-current-time></mbx-current-time>
    <mbx-seek-bar preview="none" scrub="false"></mbx-seek-bar>
    <mbx-duration></mbx-duration>
    <mbx-live-button></mbx-live-button>
    <mbx-play-button></mbx-play-button>
    <mbx-skip-button seconds="-10"></mbx-skip-button>
    <mbx-skip-button seconds="30"></mbx-skip-button>
    <mbx-spacer></mbx-spacer>
    <mbx-volume></mbx-volume>
    <mbx-speed-menu></mbx-speed-menu>
  </mbx-control-bar>
</mattebox-player>
`,zl=`/*
 * Radio: sound alone, after the audio layout of the SRG SSR theme of
 * Pillarbox. The poster fills the box and the bar never hides, since there
 * is no picture to clear. The times sit at the ends of the seek bar. Under
 * it, play is a white disc in the middle of the row, between the skips,
 * with the volume at the left and the speed at the right.
 */
mattebox-player {
  display: block;
  background: #000000;
  --mbx-surface: #141411;
  --mbx-text: #ffffff;
  --mbx-muted: #b8b6ad;
  --mbx-accent: #e31f2b;
  --mbx-live: #ff6669;
  --mbx-radius: 0.25em;
  --mbx-font: "SRG SSR Type Text", "Helvetica Neue", Arial, sans-serif;
  /* The red has no contrast as a focus ring, so the ring has its own colour. */
  --mbx-focus: #78aeda;
  --mbx-popup: #141411;
  --mbx-track: rgba(255, 255, 255, 0.24);
}

/* For sound alone the video shows the poster. It fills the box and crops
   the poster to it, a little above its middle. */
mattebox-player > video {
  height: 100%;
  object-fit: cover;
  object-position: 50% 32%;
}

/* The title: at the top of the box, on a shade, in every state. The
   stock title leaves while the stream plays. */
mbx-title,
mbx-title[playing] {
  top: 0;
  bottom: auto;
  display: flex;
  align-items: flex-start;
  padding: 1.5em 2em 4em;
  background: linear-gradient(rgba(0, 0, 0, 0.65), transparent);
}

mbx-title::part(heading) {
  font-weight: 700;
}

/* The foot: a shade that is dark from under the seek bar down, and a bar
   that stays when the player goes idle. */
mbx-control-bar {
  padding: 5em 2em 1.25em;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.78) 50%);
}

mbx-control-bar[idle] {
  opacity: 1;
  pointer-events: auto;
}

mbx-control-bar::part(buttons-row) {
  margin-top: 0.5em;
}

/* A glyph dims a little under the pointer, and nothing else moves. */
mbx-control-bar *::part(button):hover {
  color: #dadad2;
}

/* The times: a column each, as wide as the longest reading. */
mbx-current-time,
mbx-duration {
  min-width: 4.5em;
  font-weight: 500;
  text-align: center;
}

/* Live is a label, grey behind the edge and red at it. The dot goes. */
mbx-live-button::part(button) {
  height: auto;
  padding: 0.1429em 0.4286em;
  border-radius: 0.1429em;
  background: #6b6960;
  font-size: 0.875em;
  font-weight: 500;
  letter-spacing: 0;
  opacity: 1;
}

mbx-live-button[at-edge]::part(button) {
  background: var(--mbx-live);
}

mbx-live-button::part(dot) {
  display: none;
}

/* The seek bar: a rounded track, pale where it has buffered, dark red
   where it has played, a white thumb. */
mbx-seek-bar::part(track) {
  border-radius: 1em;
}

mbx-seek-bar::part(buffered-range) {
  background: rgba(255, 255, 255, 0.5);
}

mbx-seek-bar::part(fill) {
  background: #af001e;
}

mbx-seek-bar::part(thumb) {
  width: 1.125em;
  height: 1.125em;
  margin: -0.5625em 0 0 -0.5625em;
  background: #ffffff;
  box-shadow: none;
}

mbx-seek-bar::part(preview) {
  padding: 0.2857em;
  border-radius: 0.2857em;
  background: #ffffff;
  color: #000000;
  font-size: 0.875em;
  font-weight: 500;
}

mbx-volume-slider::part(fill) {
  background: #ffffff;
}

/* The volume keeps the width of its button, as the speed menu has at the
   other end, so play stays in the middle of the row. The slider unfolds
   over the empty space beside it and moves nothing. */
mbx-volume {
  width: 2.5em;
}

mbx-mute-button {
  flex: none;
}

/* Play is a white disc with a black glyph, and the skips are larger than
   the other buttons. */
mbx-play-button {
  margin: 0 0.75em;
}

mbx-play-button::part(button) {
  width: 3.5em;
  height: 3.5em;
  border-radius: 50%;
  background: #ffffff;
  color: #000000;
  opacity: 1;
  transition: background 0.25s;
}

mbx-play-button::part(button):hover {
  background: #dadad2;
  color: #000000;
}

mbx-play-button::part(icon) {
  width: 2.375em;
  height: 2.375em;
}

mbx-skip-button::part(button) {
  width: 3em;
  height: 3em;
}

mbx-skip-button::part(icon) {
  width: 2em;
  height: 2em;
}

/* The speed menu: near black, round, tall rows. The chosen row is bold. */
mbx-speed-menu::part(popup) {
  min-width: 14em;
  margin-bottom: 0.25em;
  padding: 0.5em 0;
  border-radius: 0.5em;
  font-size: 1em;
}

mbx-speed-menu::part(item) {
  min-height: 3em;
  padding: 0 1.5em 0 3.5em;
  border-radius: 0;
}

mbx-speed-menu::part(item):hover {
  background: #2e2d29;
}

mbx-speed-menu::part(checked) {
  background: none;
  font-weight: 700;
}

mbx-speed-menu::part(checked)::before {
  left: 1.5em;
}

/* A compact box has less room around the bar. */
mattebox-player[layout="compact"] mbx-control-bar {
  padding: 3em 0.75em 0.5em;
}

mattebox-player[layout="compact"] mbx-title {
  padding: 0.75em 1em 2.5em;
}
`,Bl=`<!-- Sound alone, after the audio layout of the SRG SSR theme: the poster fills the box, the title sits at its top, and the bar stays at its foot. Play is a white disc in the middle of the row, between the skips. The seek bar shows no picture: preview="none" leaves the time and the chapter in its preview, and scrub="false" keeps a drag from writing frames. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8?filter=(type%3D%3D%22audio%22)" poster="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-title heading="Tears of Steel" subheading="Blender Studio, sound only"></mbx-title>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <mbx-control-bar>
    <mbx-current-time></mbx-current-time>
    <mbx-seek-bar preview="none" scrub="false"></mbx-seek-bar>
    <mbx-duration></mbx-duration>
    <mbx-live-button text="Live"></mbx-live-button>
    <mbx-volume></mbx-volume>
    <mbx-spacer></mbx-spacer>
    <mbx-skip-button seconds="-10" priority="0"></mbx-skip-button>
    <mbx-play-button></mbx-play-button>
    <mbx-skip-button seconds="10" priority="0"></mbx-skip-button>
    <mbx-spacer></mbx-spacer>
    <mbx-speed-menu></mbx-speed-menu>
  </mbx-control-bar>
</mattebox-player>
`,Vl=`/*
 * Reel: the seek bar is the bottom edge of the box, always shown, and the
 * buttons sit on top of it and fade when the pointer rests. The time left
 * goes with the buttons, and the start button is a disc. A narrow box
 * keeps play, the time left and fullscreen, and drops the rest in tiers.
 */
mattebox-player {
  display: block;
  /* The tiers below are container queries on the player's width. */
  container-type: inline-size;
  --mbx-surface: #0b0c0e;
  --mbx-text: #f3ede4;
  --mbx-muted: #9aa09c;
  --mbx-accent: #e0543c;
  --mbx-radius: 0.1875em;
  /* The start button is a disc of its own, without the stock plate. */
  --mbx-start-plate: none;
}

/* The bar itself never fades: the seek bar is part of the picture's frame.
   The shade is the foot of the box, under both rows, and it goes with the
   buttons: a layer of the bar's own, behind its rows, faded when idle. */
mbx-control-bar {
  padding: 0;
  background: none;
  isolation: isolate;
}

mbx-control-bar::before {
  content: "";
  position: absolute;
  top: -2em;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
  pointer-events: none;
  transition: opacity 0.2s;
}

mbx-control-bar[idle]::before {
  opacity: 0;
}

mbx-control-bar[idle] {
  opacity: 1;
  pointer-events: auto;
}

/* The rows swap: buttons first, the seek bar on the floor. The buttons
   are what goes when the pointer rests. */
mbx-control-bar::part(buttons-row) {
  order: 1;
  /* The inset is a margin, not a padding: the bar measures the room it has
     for its buttons with the row's clientWidth, which a padding is inside.
     0.25em here and the 0.25em each button has on its sides make 0.5em. */
  margin: 0 0.25em;
  padding: 2em 0 0.125em;
  transition: opacity 0.2s;
}

mbx-control-bar[idle]::part(buttons-row) {
  opacity: 0;
  pointer-events: none;
}

/* The seek row is earlier in the bar and later on screen. */
mbx-control-bar::part(seek-row) {
  order: 2;
}

/* Edge to edge, a thin track that thickens under the pointer, the thumb only then. */
mbx-seek-bar::part(slider) {
  height: 1em;
  border-radius: 0;
}

mbx-seek-bar::part(rail) {
  left: 0;
  right: 0;
}

mbx-seek-bar::part(track) {
  top: auto;
  bottom: 0;
  height: 0.25em;
  transform: none;
  border-radius: 0;
  background: rgba(255, 255, 255, 0.25);
  transition: height 0.15s;
}

mbx-seek-bar:hover::part(track),
mbx-seek-bar[dragging]::part(track) {
  height: 0.5em;
}

mbx-seek-bar::part(thumb) {
  top: auto;
  bottom: -0.125em;
  width: 0.75em;
  height: 0.75em;
  margin: 0 0 0 -0.375em;
  background: var(--mbx-accent);
  box-shadow: none;
  opacity: 0;
  transition: opacity 0.15s;
}

mbx-seek-bar:hover::part(thumb),
mbx-seek-bar[dragging]::part(thumb) {
  opacity: 1;
}

/* The thumbnail tile sits above the strip. */
mbx-seek-bar::part(preview) {
  margin-bottom: 0.9231em;
}

/* The tiers. Below 520px the menus and picture in picture go; below 400px
   the volume and the subtitles go too. Play, the time left and fullscreen
   stay at any width. The bar's own collapse, by priority, is the safety
   net between the steps, and all there is on Chromium 76, which drops
   these rules. */
@container (width < 520px) {
  mbx-speed-menu,
  mbx-chapters-menu,
  mbx-audio-menu,
  mbx-quality-menu,
  mbx-pip-button {
    display: none;
  }
}

@container (width < 400px) {
  mbx-volume,
  mbx-subtitles-menu {
    display: none;
  }
}

/* The time left, among the buttons, 1em from the next one. The next one
   has 0.25em on its side. */
mbx-remaining-time {
  margin-right: 0.9231em;
  color: var(--mbx-muted);
  font:
    500 0.8125em / 1 ui-monospace,
    "JetBrains Mono",
    monospace;
}

/* The start button is a disc, on a backdrop heavy enough that the picture
   does not show through it. Its own margin centres a 104 by 64 box, so the
   margin follows the new size. */
mbx-start-button {
  margin: -2.25em 0 0 -2.25em;
}

mbx-start-button::part(button) {
  width: 4.5em;
  height: 4.5em;
  border-radius: 50%;
  background: rgba(11, 12, 14, 0.75);
}

mbx-start-button::part(button):hover {
  background: rgba(11, 12, 14, 0.9);
}
`,Hl=`<!-- The seek bar on the floor of the box, the buttons above it, no skips. The time left leaves the seek row with slot="". -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-start-button></mbx-start-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-control-bar>
    <mbx-seek-bar></mbx-seek-bar>
    <mbx-play-button></mbx-play-button>
    <mbx-remaining-time slot=""></mbx-remaining-time>
    <mbx-live-button slot=""></mbx-live-button>
    <mbx-volume></mbx-volume>
    <mbx-spacer></mbx-spacer>
    <mbx-speed-menu></mbx-speed-menu>
    <mbx-chapters-menu></mbx-chapters-menu>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-audio-menu></mbx-audio-menu>
    <mbx-quality-menu></mbx-quality-menu>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`,Ul=`/*
 * Audio bar: sound alone as one black row, after the audio only mode of
 * the SRG SSR theme of Pillarbox. There is no picture: the player is as
 * tall as its bar, and a page gives it its width. Play, the skips, the
 * time, the seek bar, the duration, the speed and the volume share the
 * row. The speed shows as its value in a white pill. A narrow row drops
 * the speed, the skips and the volume, by the bar's own collapse.
 */
mattebox-player {
  display: block;
  /* The black is the bar's. In a box taller than the bar, the rest is the page. */
  background: none;
  --mbx-surface: #141411;
  --mbx-text: #ffffff;
  --mbx-muted: #b8b6ad;
  --mbx-accent: #e31f2b;
  --mbx-live: #ff6669;
  --mbx-radius: 0.25em;
  --mbx-font: "SRG SSR Type Text", "Helvetica Neue", Arial, sans-serif;
  /* The red has no contrast as a focus ring, so the ring has its own colour. */
  --mbx-focus: #78aeda;
  --mbx-popup: #141411;
  --mbx-track: rgba(255, 255, 255, 0.24);
}

/* The player's guide gives this rule for sound alone (chapter 03): the
   video keeps playing and takes no room. */
mattebox-player > video {
  height: 0;
}

/* The bar is the whole player: in flow, on black, and never hidden. */
mbx-control-bar {
  position: static;
  padding: 0.25em 0.75em 0.25em 0.25em;
  background: #000000;
}

mbx-control-bar[idle] {
  opacity: 1;
  pointer-events: auto;
}

/* The seek row is empty: everything is in the buttons row. */
mbx-control-bar::part(buttons-row) {
  margin-top: 0;
}

mbx-control-bar *::part(button):hover {
  color: #dadad2;
}

mbx-current-time,
mbx-duration {
  min-width: 3.5em;
  font-size: 0.8125em;
  font-weight: 500;
  text-align: center;
}

/* Live is a label, grey behind the edge and red at it. The dot goes. */
mbx-live-button::part(button) {
  height: auto;
  padding: 0.1429em 0.4286em;
  border-radius: 0.1429em;
  background: #6b6960;
  font-size: 0.875em;
  font-weight: 500;
  letter-spacing: 0;
  opacity: 1;
}

mbx-live-button[at-edge]::part(button) {
  background: var(--mbx-live);
}

mbx-live-button::part(dot) {
  display: none;
}

/* A live stream with nothing behind it has no seek bar, and the seek bar
   is what fills the row. The room goes after Live, so the volume stays at
   the right. */
mattebox-player[live]:not([seekable]) mbx-live-button {
  margin-right: auto;
}

/* The seek bar: a rounded track, dark red where it has played, a white
   thumb. */
mbx-seek-bar::part(track) {
  border-radius: 1em;
}

mbx-seek-bar::part(buffered-range) {
  background: rgba(255, 255, 255, 0.5);
}

mbx-seek-bar::part(fill) {
  background: #af001e;
}

mbx-seek-bar::part(thumb) {
  width: 1em;
  height: 1em;
  margin: -0.5em 0 0 -0.5em;
  background: #ffffff;
  box-shadow: none;
}

mbx-seek-bar::part(preview) {
  padding: 0.2857em;
  border-radius: 0.2857em;
  background: #ffffff;
  color: #000000;
  font-size: 0.875em;
  font-weight: 500;
}

mbx-volume-slider::part(fill) {
  background: #ffffff;
}

/* The speed: the rate in force in a white pill, in place of the glyph.
   The button holds it in its value part, which shows once a rule of the
   page displays it (the player's guide, chapter 03). */
mbx-speed-menu::part(icon) {
  display: none;
}

mbx-speed-menu::part(button) {
  width: auto;
  padding: 0 0.375em;
}

mbx-speed-menu::part(value) {
  display: block;
  min-width: 2em;
  padding: 0.1538em 0.4615em;
  border-radius: 1em;
  background: #ffffff;
  color: #000000;
  font-size: 0.8125em;
  font-weight: 700;
  text-align: center;
}

mbx-speed-menu:hover::part(value) {
  background: #dadad2;
}

/* The speed menu: near black, round, tall rows. The chosen row is bold.
   A row has no picture to open over, so the player opens the popup over
   the page, above the row or under it. */
mbx-speed-menu::part(popup) {
  min-width: 14em;
  padding: 0.5em 0;
  border-radius: 0.5em;
  font-size: 1em;
}

mbx-speed-menu::part(item) {
  min-height: 3em;
  padding: 0 1.5em 0 3.5em;
  border-radius: 0;
}

mbx-speed-menu::part(item):hover {
  background: #2e2d29;
}

mbx-speed-menu::part(checked) {
  background: none;
  font-weight: 700;
}

mbx-speed-menu::part(checked)::before {
  left: 1.5em;
}
`,Wl=`<!-- Sound alone as one black bar, after the audio only mode of the SRG SSR theme: no picture, and a row as wide as the page gives it. The times and the seek bar leave the seek row with slot="" and sit among the buttons. The speed shows as its value, and label-normal names the normal rate "1×" in the menu and on the button. layout="regular" fixes the size tier: a box this low is compact by its height, and a compact bar shows one time. The seek bar shows no picture: preview="none" leaves the time and the chapter in its preview, and scrub="false" keeps a drag from writing frames. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8?filter=(type%3D%3D%22audio%22)" poster="https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom" layout="regular">
  <mbx-error-screen></mbx-error-screen>
  <mbx-control-bar>
    <mbx-play-button></mbx-play-button>
    <mbx-skip-button seconds="-10"></mbx-skip-button>
    <mbx-skip-button seconds="10"></mbx-skip-button>
    <mbx-current-time slot=""></mbx-current-time>
    <mbx-seek-bar slot="" preview="none" scrub="false"></mbx-seek-bar>
    <mbx-duration slot=""></mbx-duration>
    <mbx-live-button slot="" text="Live"></mbx-live-button>
    <mbx-speed-menu label-normal="1×"></mbx-speed-menu>
    <mbx-volume></mbx-volume>
  </mbx-control-bar>
</mattebox-player>
`,Gl=`/*
 * Tube: the bar of a video site. The seek bar runs across the box on its
 * own row, red where it has played. The buttons sit under it in pills of
 * dark glass, and each pill is a div of the page's own around the controls
 * it groups.
 */
mattebox-player {
  display: block;
  --mbx-surface: #212121;
  --mbx-text: #ffffff;
  --mbx-muted: #aaaaaa;
  --mbx-accent: #ff0033;
  --mbx-radius: 0.5em;
  --mbx-font: Roboto, "Segoe UI", system-ui, sans-serif;
  /* The start button is a disc of its own, without the stock plate. */
  --mbx-start-plate: none;
}

/* The bar has fade-children: it stays opaque while it hides, and each
   child and the ground fade in its place, so a pill keeps its blur through
   the fade (the player's guide, chapter 03). The shade is the ground's. */
mbx-control-bar {
  padding: 3em 0.75em 0.625em;
  background: none;
}

mbx-control-bar::part(ground) {
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
}

/* A pill: a row of controls on dark glass. The controls inside keep the
   player they are in, so they work as they do in the bar itself. */
.pill {
  display: flex;
  align-items: center;
  height: 2.75em;
  padding: 0 0.25em;
  border-radius: 1.375em;
  background: rgba(20, 20, 20, 0.55);
  -webkit-backdrop-filter: blur(0.75em);
  backdrop-filter: blur(0.75em);
}

.pill *::part(button) {
  width: 2.25em;
  height: 2.25em;
  border-radius: 50%;
  transition: background 0.15s;
}

.pill *::part(button):hover {
  background: rgba(255, 255, 255, 0.16);
}

.pill *::part(icon) {
  width: 1.5em;
  height: 1.5em;
}

/* The clock reads "2:06 / 12:14": the slash is the page's, before the
   duration. */
.clock {
  padding: 0 0.875em;
  font-size: 0.875em;
  /* The pill's own sizes are ems of the bar's text, not of this smaller one. */
  height: 3.1429em;
  border-radius: 1.5714em;
}

.clock mbx-duration {
  color: var(--mbx-muted);
}

.clock mbx-duration::before {
  content: "/";
  margin: 0 0.3571em;
}

/* A compact player shows one time, the time left, in the duration's
   place, and the slash has nothing before it. */
mattebox-player[layout="compact"] .clock mbx-duration::before {
  content: none;
}

/* Live is a pill of its own, and a workaround of the player. Wanted: a
   pill goes when every control in it hides itself, as the live button
   does on a film and the two times do on a live stream with nothing
   behind it. The bar marks a group \`collapsed\` only while it collapses a
   control inside it, so in a row that fits, the empty pill keeps its box.
   The two pills follow the player's state instead. A bar that marked a
   group whose controls are all \`hidden\`, as the guide's chapter 03 says it
   does, would need neither rule. */
mattebox-player:not([live]) .live,
mattebox-player[live]:not([seekable]) .clock {
  display: none;
}

.live mbx-live-button::part(button) {
  width: auto;
  padding: 0 0.75em;
  border-radius: 1.5em;
}

/* The seek bar: edge to edge, a thin track that thickens under the
   pointer, and a thumb that shows only then. */
mbx-seek-bar::part(slider) {
  height: 1.25em;
}

mbx-seek-bar::part(track) {
  height: 0.1875em;
  border-radius: 0;
  background: rgba(255, 255, 255, 0.3);
  transition: height 0.1s;
}

mbx-seek-bar:hover::part(track),
mbx-seek-bar[dragging]::part(track) {
  height: 0.3125em;
}

mbx-seek-bar::part(thumb) {
  width: 0.875em;
  height: 0.875em;
  margin: -0.4375em 0 0 -0.4375em;
  background: var(--mbx-accent);
  box-shadow: none;
  transform: scale(0);
  transition: transform 0.1s;
}

mbx-seek-bar:hover::part(thumb),
mbx-seek-bar[dragging]::part(thumb) {
  transform: scale(1);
}

mbx-seek-bar::part(preview) {
  padding: 0.3077em;
  border-radius: 0.9231em;
  background: rgba(28, 28, 28, 0.92);
}

mbx-seek-bar::part(preview-image),
mbx-seek-bar::part(preview-frame) {
  border-radius: 0.6154em;
}

mbx-volume-slider::part(fill) {
  background: var(--mbx-text);
}

mbx-volume-slider::part(track) {
  height: 0.1875em;
}

/* The menus: dark, round, the chosen item marked with the accent. */
.pill *::part(popup) {
  margin-bottom: 1em;
  padding: 0.5714em;
  border-radius: 0.8571em;
  background: rgba(28, 28, 28, 0.94);
}

.pill *::part(item) {
  border-radius: 0.5714em;
}

/* The title sits at the top of the picture and goes with the bar. */
mbx-title {
  top: 0;
  bottom: auto;
  display: flex;
  align-items: flex-start;
  padding: 1em 1.25em 3em;
  background: linear-gradient(rgba(0, 0, 0, 0.6), transparent);
  transition: opacity 0.2s;
}

mattebox-player[idle] mbx-title {
  opacity: 0;
}

/* The start button: a dark disc that turns red under the pointer. */
mbx-start-button {
  margin: -2.25em 0 0 -2.25em;
}

mbx-start-button::part(button) {
  width: 4.5em;
  height: 4.5em;
  border-radius: 50%;
  background: rgba(20, 20, 20, 0.7);
  color: var(--mbx-text);
  transition: background 0.15s;
}

mbx-start-button::part(button):hover {
  background: var(--mbx-accent);
  color: var(--mbx-text);
}

mbx-start-button::part(icon) {
  width: 2.5em;
  height: 2.5em;
}
`,Kl=`<!-- The video site bar: the seek bar alone on its row, the buttons in pills under it. A pill is a div of the page's own around the controls it groups. The glyphs are the player's own. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-title heading="Tears of Steel" subheading="Blender Studio"></mbx-title>
  <mbx-start-button></mbx-start-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <mbx-control-bar fade-children>
    <mbx-seek-bar></mbx-seek-bar>
    <div class="pill">
      <mbx-play-button></mbx-play-button>
    </div>
    <div class="pill">
      <mbx-volume></mbx-volume>
    </div>
    <div class="pill clock">
      <mbx-current-time></mbx-current-time>
      <mbx-duration></mbx-duration>
    </div>
    <div class="pill live">
      <mbx-live-button></mbx-live-button>
    </div>
    <mbx-spacer></mbx-spacer>
    <div class="pill">
      <mbx-chapters-menu></mbx-chapters-menu>
      <mbx-subtitles-menu></mbx-subtitles-menu>
      <mbx-speed-menu></mbx-speed-menu>
      <mbx-quality-menu></mbx-quality-menu>
      <mbx-pip-button></mbx-pip-button>
      <mbx-fullscreen-button></mbx-fullscreen-button>
    </div>
  </mbx-control-bar>
</mattebox-player>
`,ql=Object.assign({"./previews/broadcast.jpg":bl,"./previews/default.jpg":xl,"./previews/frost.jpg":Sl,"./previews/phone.jpg":Cl,"./previews/podcast.jpg":wl,"./previews/radio.jpg":Tl,"./previews/reel.jpg":El,"./previews/strip.jpg":Dl,"./previews/tube.jpg":Ol});function J(e){return ql[`./previews/${e}.jpg`]??``}var Jl=[{id:`default`,name:`Default`,description:`The stock bar and every token at its default, as a starting point.`,media:`video`,shape:`fill`,shows:[`tokens`,`::part()`,`state attributes`],preview:J(`default`),css:jl,html:Ml},{id:`frost`,name:`Frost`,description:`One thin row in a pane of frosted glass. The volume opens upward beside play, and the seek bar sits among the buttons, between the time and the duration.`,media:`video`,shape:`16:9`,shows:[`slot=""`,`a vertical slider`,`collapse by priority`],preview:J(`frost`),css:Nl,html:Pl},{id:`tube`,name:`Tube`,description:`The video site bar: a red seek bar across the box, the title at its top, the buttons in pills under the bar.`,media:`video`,shape:`16:9`,shows:[`grouping elements`,`fade-children`,`collapse by priority`],preview:J(`tube`),css:Gl,html:Kl},{id:`broadcast`,name:`Broadcast`,description:`A broadcaster’s player after the SRG SSR theme: the times at the ends of the seek bar, a red start disc, near black menus. A compact box moves play and the skips to the middle.`,media:`video`,shape:`16:9`,shows:[`layout tiers`,`menu parts`,`live button`],preview:J(`broadcast`),css:kl,html:Al},{id:`reel`,name:`Reel`,description:`The seek bar on the floor of the box, always shown, the buttons and the time left above it, fewer of them as the box narrows.`,media:`video`,shape:`16:9`,shows:[`row order`,`container queries`,`idle`],preview:J(`reel`),css:Vl,html:Hl},{id:`phone`,name:`Phone`,description:`A shade over the picture, play and the skips in its middle, the seek bar at the foot. A tap or a click on the picture hides the controls and the next one shows them.`,media:`video`,shape:`9:16`,shows:[`page elements`,`idle`,`click-shows`],preview:J(`phone`),css:Fl,html:Il},{id:`radio`,name:`Radio`,description:`Sound alone, after the audio layout of the SRG SSR theme: the poster fills the box, the bar stays, and play is a white disc between the skips.`,media:`audio`,shape:`16:9`,shows:[`audio`,`the poster as the picture`,`a bar that stays`],preview:J(`radio`),css:zl,html:Bl},{id:`strip`,name:`Audio bar`,description:`Sound alone as one black row, after the audio only mode of the SRG SSR theme: no picture, a player as tall as its bar, and the speed as a value in a pill.`,media:`audio`,shape:`fill`,shows:[`audio`,`slot=""`,`the speed as a value`],preview:J(`strip`),css:Ul,html:Wl},{id:`podcast`,name:`Podcast`,description:`A light card: the artwork and the title, a round play button, the skips, the speed, and a thick seek bar.`,media:`audio`,shape:`fill`,shows:[`audio`,`light theme tokens`,`controls in flow`],preview:J(`podcast`),css:Ll,html:Rl}],Yl=Jl[0];function Xl(e){return Jl.find(t=>t.id===e)}var Zl=`https://storage.googleapis.com/shaka-asset-icons`,Ql=`https://demo.mattebox.ch/chapters`,$l=[{label:`Video, with chapters`,media:`video`,heading:`Tears of Steel`,subheading:`Blender Studio`,url:`https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8`,poster:`${Zl}/tears_of_steel.png`,chapters:`${Ql}/tears-of-steel.vtt`,crossorigin:`anonymous`},{label:`Video with DRM`,media:`video`,heading:`Angel One`,subheading:`Widevine`,url:`https://storage.googleapis.com/shaka-demo-assets/angel-one-widevine/dash.mpd`,licenseUrl:`https://cwip-shaka-proxy.appspot.com/no_auth`,poster:`${Zl}/angel_one.png`},{label:`Audio only`,media:`audio`,heading:`Tears of Steel`,subheading:`Blender Studio, sound only`,url:`https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8?filter=(type%3D%3D%22audio%22)`,poster:`https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png`,chapters:`${Ql}/tears-of-steel.vtt`,crossorigin:`anonymous`},{label:`Live`,media:`video`,heading:`Test picture`,subheading:`DASH-IF live simulator`,url:`https://livesim2.dashif.org/livesim2/testpic_2s/Manifest.mpd`},{label:`Live with DVR`,media:`video`,heading:`RTS Info`,subheading:`Live, with two hours behind it`,url:`https://rtsinfo-d.akamaized.net/out/v1/lsvs/rts-info/cmaf/hls-master.m3u8?dw=7201`}];function eu(e){return $l.find(t=>t.url===e)}var tu=[`css`,`html`],nu={css:`theme.css`,html:`player.html`},ru=`mattebox.editor.workspace`;function iu(){return{css:Yl.css,html:Yl.html,preset:Yl.id}}function au(e){let t=Xl(e.preset);return t!==void 0&&t.css===e.css&&t.html===e.html}function ou(e,t){let n=Gc(e.html),r=n===null?void 0:eu(n.url),i=n!==null&&(r===void 0||r.media===t.media)?qc(t.html,n):t.html;return{css:t.css,html:i,preset:t.id}}function su(e){if(typeof e!=`object`||!e)return null;let{css:t,html:n,preset:r}=e;return typeof t!=`string`||typeof n!=`string`||typeof r!=`string`?null:{css:t,html:n,preset:r}}function cu(e){try{let t=e.getItem(ru);return t===null?null:su(JSON.parse(t))}catch{return null}}function lu(e,t){try{e.setItem(ru,JSON.stringify(t))}catch{}}function uu(e){try{e.removeItem(ru)}catch{}}var du=`#share=`;function fu(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function pu(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(Math.ceil(e.length/4)*4,`=`);return Uint8Array.from(atob(t),e=>e.charCodeAt(0))}async function mu(e,t){let n=new ReadableStream({start(t){t.enqueue(e),t.close()}});return new Uint8Array(await new Response(n.pipeThrough(t)).arrayBuffer())}async function hu(e){return du+fu(await mu(new TextEncoder().encode(JSON.stringify(e)),new CompressionStream(`deflate-raw`)))}async function gu(e){if(!e.startsWith(`#share=`))return null;try{let t=await mu(pu(e.slice(7)),new DecompressionStream(`deflate-raw`));return su(JSON.parse(new TextDecoder().decode(t)))}catch{return null}}function _u(e,t){let n=[...e.querySelectorAll(`[role="tab"][data-tab]`)];if(n.length===0)throw Error(`the tab list has no tabs`);let r=e=>e.dataset.tab??``,i=r(n[0]),a=()=>{for(let e of n){let t=r(e)===i;e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}},o=(e,o)=>{if(!n.some(t=>r(t)===e))throw Error(`${e} is not a tab`);let s=e!==i;i=e,a(),s&&o&&t(e)};for(let[e,t]of n.entries())t.addEventListener(`click`,()=>o(r(t),!0)),t.addEventListener(`keydown`,t=>{let i=t.key===`ArrowRight`?1:t.key===`ArrowLeft`?-1:0;if(i===0)return;t.preventDefault();let a=n[(e+i+n.length)%n.length];o(r(a),!0),a.focus()});return a(),{select:e=>o(e,!1),get active(){return i}}}_l.define(),ml.define(),ye.define(),xe.define();function Y(e){let t=document.getElementById(e);if(t===null)throw Error(`#${e} is not on the page`);return t}Y(`logo`).src=_;var vu=Y(`editor`),X=Y(`preview`),yu=Y(`split`),bu=Y(`status`);function Z(e){bu.textContent=e}var xu=Y(`confirm`),Su=Y(`confirm-text`);function Cu(e){return Su.textContent=e,xu.returnValue=``,xu.showModal(),new Promise(e=>{xu.addEventListener(`close`,()=>e(xu.returnValue===`ok`),{once:!0})})}yl(Y(`theme-menu-button`),Y(`theme-menu`)),yl(Y(`view-menu-button`),Y(`view-menu`));var wu=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,Tu=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,Eu=`mattebox.editor.theme`,Du=Y(`theme-toggle`),Ou=window.matchMedia(`(prefers-color-scheme: dark)`);function ku(){let e=document.documentElement.dataset.theme;return e===`light`||e===`dark`?e:Ou.matches?`dark`:`light`}function Au(){let e=ku()===`dark`;Du.innerHTML=e?Tu:wu;let t=`Colour scheme: ${e?`dark`:`light`}. Switch to ${e?`light`:`dark`}`;Du.title=t,Du.setAttribute(`aria-label`,t),vu.theme=e}Du.addEventListener(`click`,()=>{document.documentElement.dataset.theme=ku()===`dark`?`light`:`dark`;try{localStorage.setItem(Eu,ku())}catch{}Au()}),Ou.addEventListener(`change`,Au);async function ju(){let e=await gu(location.hash);return e===null?cu(localStorage)??iu():(Z(`Opened a shared theme.`),e)}var Q=await ju(),Mu=Y(`preset-button`),Nu=Y(`gallery`),Pu=Y(`stream`);Nu.presets=Jl;for(let[e,t]of $l.entries())Pu.append(new Option(t.label,String(e)));var Fu=new Option(`Another URL, in the markup`,`other`);Pu.append(Fu);function Iu(){let e=Xl(Q.preset),t=e===void 0?`Your own`:au(Q)?e.name:`${e.name}, edited`;Mu.textContent=t,Mu.setAttribute(`aria-label`,`Preset: ${t}. Open the gallery`);let n=Gc(Q.html),r=n===null?void 0:eu(n.url);Fu.hidden=r!==void 0,Pu.value=r===void 0?`other`:String($l.indexOf(r))}function Lu(){vu.open(`css`,`css`,Q.css),vu.open(`html`,`html`,Q.html),X.css=Q.css,X.html=Q.html,lu(localStorage,Q),Iu()}var Ru={css:50,html:300},zu=new Map;function Bu(e){e===`css`?X.css=Q.css:X.html=Q.html}vu.addEventListener(`document-change`,e=>{let{id:t,value:n}=e.detail;(t===`css`||t===`html`)&&(Q={...Q,[t]:n},clearTimeout(zu.get(t)),zu.set(t,setTimeout(()=>{zu.delete(t),Bu(t)},Ru[t])),lu(localStorage,Q),Iu())});function Vu(e){for(let e of tu)clearTimeout(zu.get(e));zu.clear(),Q=e,Lu()}Lu();var $=ul(localStorage);function Hu(e){$={...$,...e},dl(localStorage,$)}var Uu=_u(Y(`tabs`),e=>{vu.show(e),vu.focus(),Hu({tab:e})});Uu.select($.tab),vu.show($.tab);var Wu=[...document.querySelectorAll(`[data-dock]`)];function Gu(){for(let e of Wu)e.setAttribute(`aria-checked`,String(e.dataset.dock===$.dock))}for(let e of Wu)e.addEventListener(`click`,()=>{let t=rl.find(t=>t===e.dataset.dock)??`right`;yu.dock=t,Hu({dock:t}),Gu()});yu.dock=$.dock,yu.split=$.split,Gu(),yu.addEventListener(`split-change`,()=>{Hu({split:yu.split})});var Ku=Y(`ratio`);for(let e of il)Ku.append(new Option(e===`fill`?`Fill the pane`:e,e));function qu(e){Ku.value=e,X.ratio=e,Hu({ratio:e})}qu($.ratio),Ku.addEventListener(`change`,()=>{qu(ll(Ku.value)?Ku.value:`fill`)});var Ju=Y(`player-size`);X.addEventListener(`player-size`,e=>{let{width:t,height:n}=e.detail;Ju.textContent=t===0?``:`${t} × ${n}`}),Au();var Yu=Y(`pick`);Yu.addEventListener(`click`,()=>{X.picking=!X.picking,Yu.setAttribute(`aria-pressed`,String(X.picking)),X.picking&&Z(`Point at the player and press. A rule for what you press goes into theme.css.`)}),X.addEventListener(`pick-end`,()=>{Yu.setAttribute(`aria-pressed`,`false`)}),X.addEventListener(`part-pick`,e=>{let{selector:t}=e.detail;Uu.select(`css`),Hu({tab:`css`}),vu.appendText(`css`,nl(t),3),Z(`Added a rule for ${t} to theme.css.`)}),Mu.addEventListener(`click`,()=>{Nu.open(Q.preset)}),Nu.addEventListener(`preset-choose`,async e=>{let t=Xl(e.detail.id);if(t===void 0||!(au(Q)||await Cu(`Replace both documents with the ${t.name} preset? Your edits will be lost.`)))return;let n=Gc(Q.html)?.url;Vu(ou(Q,t)),ll(t.shape)&&qu(t.shape);let r=Gc(Q.html),i=r===null?void 0:eu(r.url);Z(i!==void 0&&r?.url!==n?`Applied the ${t.name} preset. It plays ${i.label}, the kind of stream it is drawn for.`:`Applied the ${t.name} preset.`)}),Pu.addEventListener(`change`,()=>{let e=$l[Number(Pu.value)];e===void 0?Iu():(Vu({...Q,html:qc(Q.html,e)}),Z(`The markup now plays ${e.label}.`))});async function Xu(e,t){try{await navigator.clipboard.writeText(e),Z(`Copied ${t}.`)}catch{Z(`Could not copy ${t}: the browser refused the clipboard.`)}}Y(`copy-css`).addEventListener(`click`,()=>Xu(Q.css,nu.css)),Y(`copy-html`).addEventListener(`click`,()=>Xu(Q.html,nu.html));function Zu(e,t,n){let r=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement(`a`);i.href=r,i.download=e,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}Y(`download`).addEventListener(`click`,()=>{Zu(nu.css,Q.css,`text/css`),Zu(nu.html,Q.html,`text/html`),Z(`Downloaded ${nu.css} and ${nu.html}.`)}),Y(`share`).addEventListener(`click`,async()=>{let e=await hu(Q),t=new URL(location.href);t.hash=e,history.replaceState(history.state,``,t),await Xu(t.href,`a link to this theme`)}),Y(`reset`).addEventListener(`click`,async()=>{if(!await Cu(`Forget the documents and start again from the default preset?`))return;uu(localStorage);let e=new URL(location.href);e.hash=``,history.replaceState(history.state,``,e),Vu(iu()),Z(`Back to the default preset.`)});