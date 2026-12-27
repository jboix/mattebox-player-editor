const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/html-Bsmb0O0W.js","assets/editor.api-DhyniU8v.js","assets/editor-h5yhy8_2.css","assets/cssMode-XN2qZcei.js","assets/lspLanguageFeatures-CcfuolB8.js","assets/wordOperations-CwGkOPXg.js","assets/wordOperations-DSpoXDHr.css","assets/lspLanguageFeatures-CHezP6gz.css","assets/htmlMode-CINNTYmu.js","assets/dash-CMQPIzD2.js","assets/define-CSc2vO5l.js","assets/es2015-Ba6fo_9I.js","assets/objectSpread2-Dmsyfy1i.js","assets/live-shared-PvLEqCCU.js","assets/base64-CWafy2m6.js","assets/sei-Dw4Ip2hz.js","assets/dash-D2Pb6h80.js","assets/dash-live-B9iyvstv.js","assets/dash-drm-DVosCB0G.js","assets/drm-FrQq1QaL.js","assets/eme-core-C0sp3xBs.js","assets/dual-Dk2_TCpu.js","assets/hls-BwP5Iue8.js","assets/aes-128-DkeEE5vX.js","assets/dual-drm-B_fTvuA4.js","assets/dual-ts-Cpm0DaUg.js","assets/ts-DEIH1VQs.js","assets/sniff-C_IwJrI_.js","assets/preload-helper-BX4g8YCu.js","assets/dual-ts-drm-DI5sbkp9.js","assets/full-DnXyuxKA.js","assets/demux-zMe3-5gA.js","assets/hls-3vGGodrq.js","assets/hls-drm-DecYs6GI.js","assets/hls-ts-BqcVTcZ-.js","assets/hls-ts-drm-KfFQG9yw.js","assets/kernel-GaoCwHao.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,o as n,r,t as i}from"./editor.api-DhyniU8v.js";import{t as a}from"./preload-helper-BX4g8YCu.js";import{it as o}from"./wordOperations-CwGkOPXg.js";import{C as s,_ as c,c as l,g as u,n as d,t as f,v as p,y as m}from"./es2015-Ba6fo_9I.js";import{t as h}from"./eme-core-C0sp3xBs.js";import{t as g}from"./objectSpread2-Dmsyfy1i.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var _={},v={},y=class e{static getOrCreate(t){return v[t]||(v[t]=new e(t)),v[t]}constructor(e){this._languageId=e,this._loadingTriggered=!1,this._lazyLoadPromise=new Promise((e,t)=>{this._lazyLoadPromiseResolve=e,this._lazyLoadPromiseReject=t})}load(){return this._loadingTriggered||(this._loadingTriggered=!0,_[this._languageId].loader().then(e=>this._lazyLoadPromiseResolve(e),e=>this._lazyLoadPromiseReject(e))),this._lazyLoadPromise}};function b(e){let t=e.id;_[t]=e,n.register(e);let r=y.getOrCreate(t);n.registerTokensProviderFactory(t,{create:async()=>(await r.load()).language}),n.onLanguageEncountered(t,async()=>{let e=await r.load();n.setLanguageConfiguration(t,e.conf)})}b({id:`css`,extensions:[`.css`],aliases:[`CSS`,`css`],mimetypes:[`text/css`],loader:()=>a(()=>import(`./css-DIMkf-bt.js`),[])}),b({id:`html`,extensions:[`.html`,`.htm`,`.shtml`,`.xhtml`,`.mdoc`,`.jsp`,`.asp`,`.aspx`,`.jshtm`],aliases:[`HTML`,`htm`,`html`,`xhtml`],mimetypes:[`text/html`,`text/x-jshtm`,`text/template`,`text/ng-template`],loader:()=>a(()=>import(`./html-Bsmb0O0W.js`),__vite__mapDeps([0,1,2]))});var x=class{constructor(e,t,n){this._onDidChange=new i,this._languageId=e,this.setOptions(t),this.setModeConfiguration(n)}get onDidChange(){return this._onDidChange.event}get languageId(){return this._languageId}get modeConfiguration(){return this._modeConfiguration}get diagnosticsOptions(){return this.options}get options(){return this._options}setOptions(e){this._options=e||Object.create(null),this._onDidChange.fire(this)}setDiagnosticsOptions(e){this.setOptions(e)}setModeConfiguration(e){this._modeConfiguration=e||Object.create(null),this._onDidChange.fire(this)}},S={validate:!0,lint:{compatibleVendorPrefixes:`ignore`,vendorPrefix:`warning`,duplicateProperties:`warning`,emptyRules:`warning`,importStatement:`ignore`,boxModel:`ignore`,universalSelector:`ignore`,zeroUnits:`ignore`,fontFaceProperties:`warning`,hexColorLength:`error`,argumentsInColorFunction:`error`,unknownProperties:`warning`,ieHack:`ignore`,unknownVendorSpecificProperties:`ignore`,propertyIgnoredDueToDisplay:`warning`,important:`ignore`,float:`ignore`,idSelector:`ignore`},data:{useDefaultDataProvider:!0},format:{newlineBetweenSelectors:!0,newlineBetweenRules:!0,spaceAroundSelectorSeparator:!1,braceStyle:`collapse`,maxPreserveNewLines:void 0,preserveNewLines:!0}},C={completionItems:!0,hovers:!0,documentSymbols:!0,definitions:!0,references:!0,documentHighlights:!0,rename:!0,colors:!0,foldingRanges:!0,diagnostics:!0,selectionRanges:!0,documentFormattingEdits:!0,documentRangeFormattingEdits:!0},ee=new x(`css`,S,C),te=new x(`scss`,S,C),w=new x(`less`,S,C);function ne(){return a(()=>import(`./cssMode-XN2qZcei.js`),__vite__mapDeps([3,4,1,2,5,6,7]))}n.onLanguage(`less`,()=>{ne().then(e=>e.setupMode(w))}),n.onLanguage(`scss`,()=>{ne().then(e=>e.setupMode(te))}),n.onLanguage(`css`,()=>{ne().then(e=>e.setupMode(ee))});var re=class{constructor(e,t,n){this._onDidChange=new i,this._languageId=e,this.setOptions(t),this.setModeConfiguration(n)}get onDidChange(){return this._onDidChange.event}get languageId(){return this._languageId}get options(){return this._options}get modeConfiguration(){return this._modeConfiguration}setOptions(e){this._options=e||Object.create(null),this._onDidChange.fire(this)}setModeConfiguration(e){this._modeConfiguration=e||Object.create(null),this._onDidChange.fire(this)}},ie={format:{tabSize:4,insertSpaces:!1,wrapLineLength:120,unformatted:`default": "a, abbr, acronym, b, bdo, big, br, button, cite, code, dfn, em, i, img, input, kbd, label, map, object, q, samp, select, small, span, strong, sub, sup, textarea, tt, var`,contentUnformatted:`pre`,indentInnerHtml:!1,preserveNewLines:!0,maxPreserveNewLines:void 0,indentHandlebars:!1,endWithNewline:!1,extraLiners:`head, body, /html`,wrapAttributes:`auto`},suggest:{},data:{useDefaultDataProvider:!0}};function ae(e){return{completionItems:!0,hovers:!0,documentSymbols:!0,links:!0,documentHighlights:!0,rename:!0,colors:!0,foldingRanges:!0,selectionRanges:!0,diagnostics:e===oe,documentFormattingEdits:e===oe,documentRangeFormattingEdits:e===oe}}var oe=`html`,se=`handlebars`,ce=`razor`;le(oe,ie,ae(oe)).defaults,le(se,ie,ae(se)).defaults,le(ce,ie,ae(ce)).defaults;function le(e,t=ie,r=ae(e)){let i=new re(e,t,r),o,s=n.onLanguage(e,async()=>{o=(await a(()=>import(`./htmlMode-CINNTYmu.js`),__vite__mapDeps([8,4,1,2,5,6,7]))).setupMode(i)});return{defaults:i,dispose(){s.dispose(),o?.dispose(),o=void 0}}}var ue=`__monacoFindWidgetTabIndexPatchApplied`,de=`__monacoFindWidgetOriginalTabIndex`;function fe(e,t){let n=e?._domNode;if(!n)return;let r=n.querySelectorAll(`input, textarea, [tabindex], [role="button"], [role="checkbox"]`);for(let e of r)if(e instanceof HTMLElement){if(t){if(!(de in e.dataset))continue;let t=e.dataset[de];t===``?e.removeAttribute(`tabindex`):e.tabIndex=Number(t),delete e.dataset[de]}else de in e.dataset||(e.dataset[de]=e.getAttribute(`tabindex`)??``),e.tabIndex=-1}}if(!o[ue]){let e=o.prototype._reveal,t=o.prototype._hide;o.prototype._reveal=function(...t){e.apply(this,t),fe(this,!0)},o.prototype._hide=function(...e){t.apply(this,e),fe(this,!1)},o[ue]=!0}function pe(e){return new Worker(`/assets/editor.worker-665jy1n2.js`,{name:e?.name})}var me={css:function(e){return new Worker(`/assets/css.worker-EDKYm3Ks.js`,{name:e?.name})},html:function(e){return new Worker(`/assets/html.worker-B9jltwAP.js`,{name:e?.name})}};self.MonacoEnvironment={getWorker:(e,t)=>new(me[t]??pe)},e.defineTheme(`mattebox-light`,{base:`vs`,inherit:!0,rules:[{token:`attribute.name`,foreground:`d70000`},{token:`metatag.content.html`,foreground:`d70000`},{token:`number`,foreground:`087a50`},{token:`attribute.value.number`,foreground:`087a50`},{token:`attribute.value.unit`,foreground:`087a50`},{token:`comment`,foreground:`007c00`}],colors:{"editor.background":`#fbf8f3`,"editor.lineHighlightBackground":`#f3ede4`,"editorLineNumber.foreground":`#6e6a64`,"editorLineNumber.dimmedForeground":`#6e6a64`,"editorLineNumber.activeForeground":`#2b2b30`}}),e.defineTheme(`mattebox-dark`,{base:`vs-dark`,inherit:!0,rules:[{token:`comment`,foreground:`799e6a`}],colors:{"editor.background":`#24242a`,"editor.lineHighlightBackground":`#2b2b30`,"editorLineNumber.foreground":`#97938c`,"editorLineNumber.dimmedForeground":`#97938c`,"editorLineNumber.activeForeground":`#f3ede4`}});var he=class n extends HTMLElement{static define(){customElements.get(`mbe-code-editor`)===void 0&&customElements.define(`mbe-code-editor`,n)}editor=null;opened=new Map;shown=null;dark=!1;writing=!1;connectedCallback(){this.editor===null&&(this.editor=e.create(this,{automaticLayout:!0,minimap:{enabled:!1},fixedOverflowWidgets:!0,scrollBeyondLastLine:!1,tabSize:2,fontSize:13,theme:this.dark?`mattebox-dark`:`mattebox-light`,model:null}),this.editor.onDidChangeModelContent(()=>{if(this.writing||this.shown===null)return;let e={id:this.shown,value:this.value(this.shown)};this.dispatchEvent(new CustomEvent(`document-change`,{detail:e}))}),this.shown!==null&&this.show(this.shown))}disconnectedCallback(){this.editor?.dispose(),this.editor=null}open(n,r,i){let a=this.opened.get(n);if(a!==void 0){this.write(a.model,i);return}let o=e.createModel(i,r,t.parse(`inmemory://mbe/${n}`));this.opened.set(n,{model:o,viewState:null}),this.shown===null&&this.show(n)}show(e){let t=this.opened.get(e);if(t===void 0)throw Error(`${e} is not open`);let n=this.editor;if(n===null||n.getModel()!==t.model){if(n!==null){let e=this.shown===null?void 0:this.opened.get(this.shown);e!==void 0&&e!==t&&(e.viewState=n.saveViewState()),n.setModel(t.model),t.viewState!==null&&n.restoreViewState(t.viewState)}this.shown=e}}get active(){return this.shown}value(e){let t=this.opened.get(e);if(t===void 0)throw Error(`${e} is not open`);return t.model.getValue()}appendText(e,t,n=0){let i=this.opened.get(e);if(i===void 0)throw Error(`${e} is not open`);this.show(e);let{model:a}=i,o=a.getLineCount(),s=a.getLineMaxColumn(o);a.pushEditOperations([],[{range:new r(o,s,o,s),text:t}],()=>null);let c=a.getPositionAt(Math.max(0,a.getValueLength()-n));this.editor?.setPosition(c),this.editor?.revealPositionInCenter(c),this.editor?.focus()}set theme(e){this.dark=e,this.editor?.updateOptions({theme:e?`mattebox-dark`:`mattebox-light`})}focus(){this.editor?.focus()}write(e,t){if(e.getValue()!==t){this.writing=!0;try{e.setValue(t)}finally{this.writing=!1}}}},ge=[[`all`,`All`],[`video`,`Video`],[`audio`,`Audio only`]];function T(e,t,n){let r=document.createElement(e);return t!==``&&(r.className=t),n!==void 0&&(r.textContent=n),r}var _e=class e extends HTMLElement{static define(){customElements.get(`mbe-preset-gallery`)===void 0&&customElements.define(`mbe-preset-gallery`,e)}dialog=T(`dialog`,`gallery`);grid=T(`div`,`gallery-grid`);filters=new Map;empty=T(`p`,`gallery-empty`,`No preset is drawn for this kind.`);list=[];filter=`all`;current=``;random=Math.random;constructor(){super(),this.dialog.setAttribute(`aria-labelledby`,`gallery-title`);let e=T(`header`,`gallery-head`),t=T(`h2`,``,`Presets`);t.id=`gallery-title`;let n=T(`div`,`gallery-filters`);n.setAttribute(`role`,`group`),n.setAttribute(`aria-label`,`Show presets for`);for(let[e,t]of ge){let r=T(`button`,``,t);r.type=`button`,r.addEventListener(`click`,()=>{this.filter=e,this.render()}),this.filters.set(e,r),n.append(r)}let r=T(`button`,``,`Surprise me`);r.type=`button`,r.addEventListener(`click`,()=>this.surprise());let i=T(`button`,`gallery-close`,`Close`);i.type=`button`,i.addEventListener(`click`,()=>this.dialog.close()),e.append(t,n,r,i),this.grid.addEventListener(`click`,e=>{let t=e.target.closest(`[data-preset]`);t!==null&&this.choose(t.dataset.preset??``)}),this.grid.addEventListener(`keydown`,e=>this.key(e)),this.dialog.append(e,this.grid,this.empty)}connectedCallback(){this.dialog.parentNode!==this&&this.append(this.dialog)}set presets(e){this.list=e,this.render()}open(e){this.current=e,this.filter=`all`,this.render(),this.dialog.open||this.dialog.showModal(),(this.card(e)??this.cards()[0])?.focus()}close(){this.dialog.open&&this.dialog.close()}cards(){return[...this.grid.querySelectorAll(`[data-preset]`)]}card(e){return this.cards().find(t=>t.dataset.preset===e)}shown(){return this.filter===`all`?this.list:this.list.filter(e=>e.media===this.filter)}choose(e){this.close();let t={id:e};this.dispatchEvent(new CustomEvent(`preset-choose`,{detail:t}))}surprise(){let e=this.shown(),t=e.filter(e=>e.id!==this.current),n=t.length>0?t:e,r=n[Math.min(n.length-1,Math.floor(this.random()*n.length))];r!==void 0&&this.choose(r.id)}key(e){let t=this.cards(),n=t.indexOf(document.activeElement),r;n!==-1&&(e.key===`ArrowRight`||e.key===`ArrowDown`?r=n+1:e.key===`ArrowLeft`||e.key===`ArrowUp`?r=n-1:e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),r!==void 0&&(e.preventDefault(),t[Math.min(t.length-1,Math.max(0,r))]?.focus()))}render(){for(let[e,t]of this.filters)t.setAttribute(`aria-pressed`,String(e===this.filter));let e=this.shown();this.empty.hidden=e.length>0,this.grid.replaceChildren(...e.map(e=>this.draw(e)))}draw(e){let t=T(`button`,`gallery-card`);t.type=`button`,t.dataset.preset=e.id,e.id===this.current&&t.setAttribute(`aria-current`,`true`);let n=T(`span`,`gallery-shot`);if(e.preview!==``){let t=T(`img`,``);t.src=e.preview,t.alt=``,t.loading=`lazy`,n.append(t)}let r=T(`span`,`gallery-name`,e.name),i=T(`span`,`gallery-kind`,e.media===`audio`?`Audio only`:`Video`),a=T(`span`,`gallery-line`);a.append(r,i),e.id===this.current&&a.append(T(`span`,`gallery-current`,`In use`));let o=T(`span`,`gallery-description`,e.description),s=T(`span`,`gallery-shows`);for(let t of e.shows)s.append(T(`span`,``,t));return t.append(n,a,o,s),t}};function et(e){"@babel/helpers - typeof";return et=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},et(e)}function tt(e,t){if(et(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(et(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function nt(e,t,n){return(t=function(e){var t=tt(e,`string`);return et(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function rt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function E(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?rt(Object(n),!0).forEach(function(t){nt(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rt(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var it=class extends Error{},at=class extends Error{constructor(e){super(`blocked`),this.block=e}},ot=[``,`MEDIA_ERR_ABORTED`,`MEDIA_ERR_NETWORK`,`MEDIA_ERR_DECODE`,`MEDIA_ERR_SRC_NOT_SUPPORTED`];function st(e,t){let n=e.error?.code??0;return n===0||n===1?null:{category:`media`,code:n===4?`MEDIA_CODEC_UNSUPPORTED`:`MEDIA_DECODE_ERROR`,fatal:!0,recoverable:!1,handler:t,context:{mediaError:ot[n]??n,message:e.error?.message??``}}}function ct(e,t){if(typeof e!=`object`||!e)return null;let n=e;return typeof n.code!=`string`||typeof n.category!=`string`?null:E({category:n.category,code:n.code,fatal:n.fatal===!0,recoverable:n.recoverable===!0,handler:t},n.context===void 0?{}:{context:n.context})}function lt(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function D(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){lt(a,r,i,o,s,`next`,e)}function s(e){lt(a,r,i,o,s,`throw`,e)}o(void 0)})}}var ut=`mattebox`;function dt(e){let t={};return e.stages!==void 0&&(t.stages=e.stages),e.config!==void 0&&(t.config=e.config),e.transport!==void 0&&(t.transport=e.transport),e.without!==void 0&&(t.without=e.without),t}function ft(e={}){let t=null;function n(){if(t===null){let n=dt(e);t=e.preset===void 0?f(n):e.preset(n)}return t}function r(){return(r=D(function*(t,r){let i=n(),a=e.airplay!==!1&&function(e,t){return e.type!==void 0&&t.canPlayType(e.type)!==``}(t,r);yield i.attach(r,a?{airplay:E({url:t.url},t.type===void 0?{}:{type:t.type})}:{});let o=i.drm;if(t.drm!==void 0&&o!==void 0){let{licenseUrl:e,licenseUrls:n,certificateUrl:r}=t.drm;e!==void 0&&o.setLicenseUrl(e),n!==void 0&&o.setLicenseUrls(n),r!==void 0&&o.setCertificateUrl(r)}function s(){return c.apply(this,arguments)}function c(){return(c=D(function*(){i.unload(),yield i.detach()})).apply(this,arguments)}let l={handler:ut,engine:i,dispose:s};return new Promise((e,n)=>{let r=!1,a=[];function o(e){if(!r){r=!0;for(let e of a)e();e()}}a.push(i.on(`error`,t=>{let r=t;r?.fatal===!0&&(r.code===`MANIFEST_UNSUPPORTED`?o(()=>{s().then(()=>n(new it(r.code)),()=>n(new it(r.code)))}):o(()=>e(l)))})),a.push(i.on(`tracks:changed`,()=>o(()=>e(l)))),i.load(t.url,E(E({},t.type===void 0?{}:{mimeType:t.type}),t.start===void 0?{}:{start:t.start})),i.stats.snapshot().lifecycle.phase===`ready`&&o(()=>e(l))})})).apply(this,arguments)}return{name:ut,canHandle:function(e,t){return t.mse?e.type===void 0?`maybe`:n().accepts(e.type)?`probably`:``:``},handle:function(e,t){return r.apply(this,arguments)},preload:function(e,t={}){return n().preload(e.url,E(E({},t),e.type===void 0?{}:{mimeType:e.type}))}}}var pt=[`keySystems`,`requestHook`],O=()=>{};function mt(e,t={}){let{keySystems:n=[],requestHook:r}=t,i=l(t,pt),a=new Map,o,c={element:e,registerNamespace:(e,t)=>{o=t},request(e,t){let n={url:e,headers:g({},t.headers)};return r?.(n),d((e,t)=>fetch(e,t),n.url,g({method:t.method??(t.body===void 0?`GET`:`POST`),headers:n.headers},t.body===void 0?{}:{body:t.body}),t.timeoutMs??null,t.signal)},emit(e,t){for(let n of[...a.get(e)??[]])n(t)},on(e,t){let n=a.get(e)??new Set;return a.set(e,n.add(t)),()=>n.delete(t)},registerSink:O,registerParser:O,registerTransform:O,registerChooser:O,registerSwitchPolicy:O,registerTypeProbe:O,registerTimeProbe:O,registerChunkSplitter:O,parseCues:function(){var e=s(function*(){return[]});return function(){return e.apply(this,arguments)}}(),reduce:O,dispatch:O,load:O,preload:function(){var e=s(function*(){});return function(){return e.apply(this,arguments)}}(),addRequestHook:()=>O,addResponseHook:()=>O,capabilities:()=>[],getState:()=>{throw Error(`attachEme runs without an engine`)}},u=[];for(let e of[...n,h(i)]){let t=e.install(c);typeof t==`function`&&u.push(t)}return{drm:o,on:c.on,detach(){for(let e of u.splice(0).reverse())e();a.clear()}}}var ht;function gt(e,t){let n=ht?.get(e);n===void 0?e.currentTime=t:n.time=t}function _t(e){var t;return(ht==null||(t=ht.get(e))==null?void 0:t.time)??null}function en(e){if(!navigator.vendor.startsWith(`Apple`))return()=>void 0;let t={time:null},n=ht??new WeakMap;ht=n,n.set(e,t);let r=()=>{e.removeEventListener(`loadeddata`,i),n.get(e)===t&&n.delete(e)},i=()=>{r(),t.time!==null&&(e.currentTime=t.time)};return e.addEventListener(`loadeddata`,i),r}var tn=`native`,nn=[`application/vnd.apple.mpegurl`,`application/x-mpegurl`];function rn(e,t){let n=e.type?.toLowerCase();return n!==void 0&&nn.includes(n)&&t.video.canPlayType(nn[0])!==``&&navigator.vendor.startsWith(`Apple`)}function an(e={}){function t(e,t){return e.type===void 0?`maybe`:t.video.canPlayType(e.type)}function n(e,t){return r.apply(this,arguments)}function r(){return(r=D(function*(t,n){let r=f.from(n);r!==null&&(yield r.detach()),n.disableRemotePlayback=!1;let i=typeof e.drm==`function`?e.drm(t):e.drm,a=t.drm===void 0?i:E(E({},i),t.drm),o=a!==void 0&&typeof mt==`function`?mt(n,a):void 0;n.src=t.url;let s=en(n);t.start!==void 0&&gt(n,t.start);function c(){return l.apply(this,arguments)}function l(){return(l=D(function*(){s(),n.removeAttribute(`src`),n.load(),o?.detach()})).apply(this,arguments)}return o===void 0?{handler:tn,engine:null,dispose:c}:{handler:tn,engine:null,eme:o,dispose:c}})).apply(this,arguments)}return e.prefer===void 0?{name:tn,canHandle:t,handle:n}:{name:tn,canHandle:t,prefers:e.prefer,handle:n}}var on={m3u8:`application/vnd.apple.mpegurl`,mpd:`application/dash+xml`,mp4:`video/mp4`,m4v:`video/mp4`,webm:`video/webm`,mp3:`audio/mpeg`,m4a:`audio/mp4`,aac:`audio/aac`,ogg:`audio/ogg`,wav:`audio/wav`};function sn(e){let t=e;try{t=new URL(e,`http://localhost/`).pathname}catch{}let n=t.slice(t.lastIndexOf(`/`)+1),r=n.lastIndexOf(`.`);if(r!==-1)return on[n.slice(r+1).toLowerCase()]}var cn=class extends Error{constructor(e){super(e.code),this.error=e}};function ln(e,t,n,r){return new cn({category:`connector`,code:e,fatal:!0,recoverable:!1,handler:null,context:E(E({type:t},n===void 0?{}:{id:n}),r===void 0?{}:{message:String(r?.message??r)})})}function un(e){if(`url`in e&&e.url!==void 0)return{id:e.url,data:void 0};let t=e;return{id:t.id,data:t.data}}function dn(e,t,n,r){return fn.apply(this,arguments)}function fn(){return(fn=D(function*(e,t,n,r){let i=n;if(i===void 0){if(r.aborted)throw Error(`aborted`);if(t===void 0)throw Error(`a connector source needs an id or data`);if(e.fetch===void 0)throw Error(`the ${e.type} connector takes data only`);i=yield e.fetch(t,r)}return{data:i,resolution:yield e.resolve(i,r)}})).apply(this,arguments)}function pn(e,t){return e.type===void 0?void 0:t.find(t=>t.type===e.type)}function mn(e,t,n,r){return hn.apply(this,arguments)}function hn(){return(hn=D(function*(e,t,n,r){let i=[],a=null;for(let o of e){let e=pn(o,t);if((`url`in o?o.url:void 0)!==void 0&&e===void 0){i.push(o);continue}let s=o;if(e===void 0)throw ln(`CONNECTOR_UNKNOWN`,s.type,s.id);let{id:c,data:l}=un(o),u,d;try{let t=r?.(e.type,c,l,n),i=yield t===void 0?dn(e,c,l,n):t.catch(()=>dn(e,c,l,n));u=i.data,d=i.resolution}catch(t){throw n.aborted?t:ln(`CONNECTOR_FAILED`,e.type,c,t)}a===null&&(a=E(E(E({type:e.type},c===void 0?{}:{id:c}),{},{data:u},d.metadata===void 0?{}:{metadata:d.metadata}),d.block===void 0?{}:{block:d.block})),d.block===void 0&&i.push(...d.sources)}if(a!==null&&a.block===void 0&&i.length===0)throw ln(`CONNECTOR_NO_SOURCE`,a.type,a.id);return E({given:e,sources:i},a??{})})).apply(this,arguments)}function gn(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function _n(e,t){if(e==null)return{};var n,r,i=gn(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}var er=[`start`];function tr(e){return{category:`manifest`,code:`MANIFEST_UNSUPPORTED`,fatal:!0,recoverable:!1,handler:null,context:e.type===void 0?{url:e.url}:{url:e.url,mimeType:e.type}}}var nr=30;function rr(e,t){let n={programme:new Set,sourcechange:new Set,error:new Set},r=t.connectors??[],i=null,a=null,o=null,s=null,c=null,l=0,u=Promise.resolve(),d=null,f=[],p=0,m=!1,h=null;function g(e,t){let r=n[e];for(let e of[...r])e(t)}function _(e,t){h===null&&g(`error`,p<f.length-1?E(E({},e),{},{fatal:!1,source:t}):e)}function v(t,n,r){if(t===null||h!==null)return;if(!t.fatal||!m||r!==l||p>=f.length-1){g(`error`,t);return}d?.(),d=null,_(t,n.source);let i=e.paused===!1,a=function(){var t=D(function*(){r===l&&(yield b(),p+=1,yield te(r),i&&r===l&&e.play().catch(()=>void 0))});return function(){return t.apply(this,arguments)}}();u=u.then(a,a).catch(()=>void 0)}function y(t,n){let r=()=>{m=!1};e.addEventListener(`playing`,r);let i=[()=>e.removeEventListener(`playing`,r)];if(t.engine!==null)i.push(t.engine.on(`error`,e=>{(function(e){let t=e?.interstitials;return t!==void 0&&t.playing!==null})(t.engine)||v(ct(e,t.handler),t,n)}));else{let r=()=>{v(st(e,t.handler),t,n)};e.addEventListener(`error`,r),i.push(()=>e.removeEventListener(`error`,r));let a=t.eme?.on(`error`,e=>{v(ct(e,t.handler),t,n)});a!==void 0&&i.push(a)}return()=>{for(let e of i)e()}}function b(){return x.apply(this,arguments)}function x(){return(x=D(function*(){let e=i;i=null,d?.(),d=null,e!==null&&(yield e.dispose())})).apply(this,arguments)}function S(){return{video:e,mse:`MediaSource`in globalThis||`ManagedMediaSource`in globalThis}}function C(e){let t=e.type??sn(e.url);return t===void 0?e:E(E({},e),{},{type:t})}function ee(e,n){let r=t.handlers.filter(t=>t.prefers?.call(t,e,n)===!0),i=t.handlers.filter(e=>!r.includes(e));return[...r,...i]}function te(e){return w.apply(this,arguments)}function w(){return(w=D(function*(t,n=!1){let r=S(),a=``;for(;p<f.length;p+=1){let o=C(f[p]);a=o.url;for(let a of ee(o,r)){if(a.canHandle(o,r)===``)continue;let s;try{s=yield a.handle(o,e)}catch(e){if(e instanceof it)continue;throw e}let c=E(E({},s),{},{source:o});return t===l?(i=c,d=y(c,t),n||g(`sourcechange`,c),v(c.engine===null?null:ct(c.engine.error,c.handler),c,t),c):(yield c.dispose(),c)}if(t!==l)break;_(tr(o),o)}throw Error(`no handler for ${a}`)})).apply(this,arguments)}function ne(e){let t=++l;o?.abort(),o=null;let n=function(){var n=D(function*(){return yield b(),f=[e],p=0,m=!1,te(t,!0)});return function(){return n.apply(this,arguments)}}(),r=u.then(n,n);return u=r.catch(()=>void 0),r}function re(){return(re=D(function*(e){let t=h;if(t===null)return null;let{start:n}=t,r=_n(t,er),i=yield ne(e===void 0?r:E(E({},r),{},{start:e}));return h=null,i})).apply(this,arguments)}function ie(e,t,n,r){let i=s;if(i!==null&&i.type===e&&(n===void 0?t!==void 0&&i.id===t:i.data===n)){if(s=null,Date.now()>i.until)i.control.abort();else return r.addEventListener(`abort`,()=>i.control.abort()),i.result}}function ae(e,t){return oe.apply(this,arguments)}function oe(){return(oe=D(function*(e,t){let n=S();for(let i of e){var r;let e=C(i),a=ee(e,n).find(t=>t.canHandle(e,n)!==``);if(a!==void 0){yield(r=a.preload)==null||(r=r.call(a,e,t))==null?void 0:r.catch(()=>void 0);return}}})).apply(this,arguments)}function se(){return(se=D(function*(e,t){let n=Array.isArray(e)?e:[e],i=n.findIndex(e=>!(`url`in e)||pn(e,r)!==void 0);if(i!==0)return ae(n.slice(0,i===-1?void 0:i),t);let a=n[0],o=pn(a,r);if(o===void 0)return;let{id:l,data:u}=un(a);s?.control.abort();let d=new AbortController,f=dn(o,l,u,d.signal),p={type:o.type,id:l,data:u,until:Date.now()+(t?.keepSeconds??nr)*1e3,result:f,control:d},m;s=p;try{m=yield f}catch{s===p&&(s=null);return}let{resolution:h}=m;c=E(E(E({given:n,sources:h.sources,type:o.type},l===void 0?{}:{id:l}),{},{data:m.data},h.metadata===void 0?{}:{metadata:h.metadata}),h.block===void 0?{}:{block:h.block}),h.block===void 0&&s===p&&(yield ae(h.sources,t))})).apply(this,arguments)}return{interrupt:function(e){return h??=i?.source??f[p]??null,ne(e)},resume:function(e){return re.apply(this,arguments)},get interrupted(){return h!==null},load:function(e){h=null;let t=++l;o?.abort();let n=new AbortController;o=n;let i=function(){var i=D(function*(){yield b();let i=Array.isArray(e)?e:[e],o;try{o=yield mn(i,r,n.signal,ie)}catch(e){if(t===l&&e instanceof cn){let t=e.error.context;a=E({given:i,sources:[],type:t.type},t.id===void 0?{}:{id:t.id}),g(`programme`,a),g(`error`,e.error)}throw e}if(t===l&&(a=o,g(`programme`,o),o.block!==void 0))throw new at(o.block);return f=o.sources,p=0,m=!0,te(t)});return function(){return i.apply(this,arguments)}}(),s=u.then(i,i);return u=s.catch(()=>void 0),s},unload:function(){l+=1,o?.abort();let e=u.then(b,b).then(()=>{g(`sourcechange`,null),a!==null&&(a=null,g(`programme`,null))});return u=e.catch(()=>void 0),e},preload:function(e,t){return se.apply(this,arguments)},get session(){return i},get programme(){return a},get preloaded(){return c},on(e,t){let r=n[e];return r.add(t),()=>{r.delete(t)}}}}function ir(e,...t){for(;e.firstChild!==null;)e.firstChild.remove();e.append(...t)}function k(e,t,n){let r=document.createElement(e);return r.setAttribute(`part`,t),n!==void 0&&(r.textContent=n),r}function ar(e,t,n){let r=[t];for(let e of Object.keys(n))n[e]===!0&&r.push(e);e.setAttribute(`part`,r.join(` `))}function A(e,t){return e.replace(/\{(\w+)\}/g,(e,n)=>{let r=t[n];return r===void 0?e:String(r)})}var or=100;function sr(e,t){let n=k(`div`,`announcer`);n.setAttribute(`role`,`status`),n.setAttribute(`aria-live`,`polite`);let r,i=t=>{e.getAttribute(`announce`)!==`off`&&(n.textContent=``,clearTimeout(r),r=setTimeout(()=>{n.textContent=t},or))};return{root:n,say(n,r,a,o=``){i(A(e.getAttribute(`label-${n}`)??t(r)??a,{track:o}))},tell:i}}function cr(e){let t=new Map,n=[];return{get list(){return n},set(r,i){i.length===0?t.delete(r):t.set(r,i),n=[...t.values()].flat().sort((e,t)=>e.start-t.start),e(n)}}}var lr=`mattebox-player>video::cue{background-color:#0009}mattebox-player>video::-webkit-media-text-track-display-backdrop{background-color:#0000}mattebox-player[subtitle-size=small]>video::cue{font-size:75%}mattebox-player[subtitle-size=large]>video::cue{font-size:150%}mattebox-player[subtitle-size=xlarge]>video::cue{font-size:200%}mattebox-player[subtitle-background=none]>video::cue{background-color:#0000}mattebox-player[subtitle-background=solid]>video::cue{background-color:#000}mattebox-player[subtitle-background=none]>video::-webkit-media-text-track-display-backdrop{background-color:#0000}mattebox-player[subtitle-background=solid]>video::-webkit-media-text-track-display-backdrop{background-color:#000}`,ur={small:.75,medium:1,large:1.5,xlarge:2},dr=`data-mattebox-cue`,fr=.05,pr=1.2,mr=.96,hr=6,gr=1;function _r(e,t,n,r){return r&&n>0&&n<t?Math.ceil((n+hr)/e):gr}function ei(){if(document.head.querySelector(`style[${dr}]`)!==null)return;let e=document.createElement(`style`);e.setAttribute(dr,``),e.textContent=lr,document.head.prepend(e)}function ti(e,t,n,r=()=>0){let i=new Map,a=!1,o=!0,s;function c(){let t=[];for(let n of e.textTracks)n.mode===`showing`&&t.push(n);return t}function l(e){let t=``,n=0;for(let r of e)r===`<`?n+=1:r===`>`?n=Math.max(0,n-1):n===0&&(t+=r);return t}function u(e,t,n){let r=(s===void 0&&(s=document.createElement(`canvas`).getContext(`2d`)),s),i=0;for(let a of l(e.text).split(`
`))r===null?i+=1:(r.font=`${t}px sans-serif`,i+=Math.max(1,Math.ceil(r.measureText(a).width/(n*mr))));return i}function d(){let s=e.getBoundingClientRect(),l=s.height,d=n(),f=d.bottom-d.top,p=o&&l>0,m=function(e){let n=ur[t.getAttribute(`subtitle-size`)??``]??1;return e*fr*n}(l),h=m*pr,g=_r(h,l,f,a)+(p?function(e,t){return t>0&&e>0?Math.ceil((t+hr)/e):0}(h,r()):0);for(let e of c()){let t=[...e.activeCues??[]].filter(e=>e instanceof VTTCue).sort((e,t)=>e.startTime-t.startTime),n=null,r=!1;for(let e of t){let t=i.get(e);if(!p){if(t===void 0)continue;e.line=t.line,e.snapToLines=t.snapToLines,e.lineAlign=t.lineAlign,i.delete(e),r=!0;continue}if(t===void 0&&e.line!==`auto`)continue;t===void 0&&i.set(e,{line:e.line,snapToLines:e.snapToLines,lineAlign:e.lineAlign});let a=u(e,m,s.width),o=n===null?g+a:n.line+Math.max(a,n.height);e.line===-o&&e.snapToLines||(r=!0),e.snapToLines=!0,e.line=-o,n={line:o,height:a}}r&&(e.mode=`hidden`,e.mode=`showing`)}}function f(){for(let t of e.textTracks)t.removeEventListener(`cuechange`,d),t.addEventListener(`cuechange`,d);d()}return e.textTracks.addEventListener(`change`,f),e.textTracks.addEventListener(`addtrack`,f),t.addEventListener(`captionschange`,d),f(),{lifted(e){a=e,d()},dispose(){a=!1,o=!1,d(),e.textTracks.removeEventListener(`change`,f),e.textTracks.removeEventListener(`addtrack`,f),t.removeEventListener(`captionschange`,d);for(let t of e.textTracks)t.removeEventListener(`cuechange`,d)}}}var ni=`captions`,ri=`mbx-control-bar`,ii=[`subtitle-size`,`idle`,`layout`,`controls`];function ai(e){let t=e.shadowRoot?.querySelector(`[part~="${ni}"]`);return t==null?0:t.getBoundingClientRect().height}function oi(e,t,n){let r=new Map,i=[],a=document.createElement(`div`);a.setAttribute(`part`,ni),a.setAttribute(`aria-hidden`,`true`),a.hidden=!0;function o(){var n;if(a.hidden)return;let r=t.getBoundingClientRect();if(r.height===0)return;let i=ur[e.getAttribute(`subtitle-size`)??``]??1,o=r.height*fr*i,s=o*pr,c=e.querySelector(ri),l=c==null||(n=c.covered)==null?void 0:n.call(c),u=c!=null&&l!==void 0&&!c.hasAttribute(`idle`),d=_r(s,r.height,l===void 0?0:l.bottom-l.top,u),f=(a.parentElement??e).getBoundingClientRect();a.style.setProperty(`--mbx-captions-size`,`${Math.round(o)}px`),a.style.setProperty(`--mbx-captions-lift`,`${Math.round(f.bottom-r.bottom+d*s)}px`)}function s(){var e;let t=a.children;for(;t.length>i.length;)(e=t[t.length-1])==null||e.remove();for(;t.length<i.length;){let e=document.createElement(`p`),t=document.createElement(`span`);t.setAttribute(`part`,`caption-text`),e.append(t),a.append(e)}i.forEach((e,n)=>{let r=t[n],i=r?.firstElementChild;if(r==null||i==null)return;let a=e.notice===!0?`caption notice`:`caption`;r.getAttribute(`part`)!==a&&r.setAttribute(`part`,a),i.textContent!==e.text&&(i.textContent=e.text)}),a.hidden=i.length===0,o()}return{captions:{get list(){return i},set(e,t){let a=t.filter(e=>e.text!==``).map(({text:e,notice:t})=>t===!0?{text:e,notice:t}:{text:e});(function(e,t){return e.length===t.length&&e.every((e,n)=>e.text===t[n]?.text&&!e.notice==!t[n]?.notice)})(r.get(e)??[],a)||(a.length===0?r.delete(e):r.set(e,a),i=[...r.values()].reverse().flat(),s(),n(i))}},root:a,watch(){let n=new MutationObserver(o);n.observe(e,{attributes:!0,attributeFilter:ii});let r=typeof ResizeObserver>`u`?null:new ResizeObserver(o);return r?.observe(t),o(),()=>{n.disconnect(),r?.disconnect()}}}}function si(e){return e}var ci={start:0,end:0};function li(e){let t=[];for(let n=0;n<e.length;n+=1)t.push({start:e.start(n),end:e.end(n)});return t}function ui(e,t,n){if(n){let e=t[t.length-1];if(e!==void 0&&e.end>e.start)return e}return Number.isFinite(e)&&e>0?{start:0,end:e}:ci}function j(e,t){let n=t.end-t.start;return n<=0?0:Math.min(1,Math.max(0,(e-t.start)/n))}function di(e,t){return t.start+Math.min(1,Math.max(0,e))*(t.end-t.start)}function fi(e,t){let n=[];for(let r of e){let e=j(r.start,t),i=j(r.end,t);i>e&&n.push([e,i])}return n}function pi(e){return e<10?`0${e}`:`${e}`}function M(e){let t=Number.isFinite(e)&&e>0?Math.floor(e):0,n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}:${pi(r)}:${pi(i)}`:`${r}:${pi(i)}`}function N(e){return e===null?{}:si(e)}function P(e){let t=N(e).live;return t!==void 0&&t.edge!==null?t:void 0}function mi(e,t){var n;let r=P(t)!==void 0,i=r?(t==null||(n=t.stats.snapshot().live)==null?void 0:n.span)??null:null;return i!==null&&i.end>i.start?i:ui(e.duration,r?li(e.seekable):[],r)}var hi=new WeakMap;function gi(e){if(e===null)return null;let t=N(e).trick;if(t!==void 0&&(t.rate!==1||t.scrubbing))return hi.get(e)??null;let n=e.stats.snapshot().scheduling.bufferGoal;return hi.set(e,n),n}function _i(e,t){let n=N(e).pdt?.toWallClock(t)??null;return n===null?null:function(e){return new Date(e*1e3).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`,second:`2-digit`})}(n)}function ea(e){"@babel/helpers - typeof";return ea=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},ea(e)}function ta(e,t){if(ea(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(ea(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function na(e,t,n){return(t=function(e){var t=ta(e,`string`);return ea(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ra(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function F(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ra(Object(n),!0).forEach(function(t){na(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ra(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function ia(e){for(let t of e.textTracks)if(t.kind===`chapters`)return t;return null}function aa(e){let t=ia(e);if(t===null||t.cues===null)return[];let n=[];for(let e of t.cues){let t=e instanceof VTTCue?e.text:``;n.push({start:e.startTime,end:e.endTime,title:t.trim()})}return n.sort((e,t)=>e.start-t.start)}function oa(e,t){let n=function(e){let t=N(e).chapters;return t===void 0?[]:t.all.map(e=>F({start:e.start,end:e.end,title:e.title},e.image===void 0?{}:{image:e.image.url}))}(t);return n.length>0?n:aa(e)}function sa(e,t){let n=-1;for(let[r,i]of e.entries())i.start<=t&&(n=r);return n}function ca(e,t){let n=e.media,r=(e,t,n)=>(e.addEventListener(t,n),()=>{e.removeEventListener(t,n)}),i=[],a=()=>void 0,o=()=>{for(let e of i)e();i=[];for(let e of n.textTracks)e.kind===`chapters`&&(e.mode===`disabled`&&(e.mode=`hidden`),i.push(r(e,`cuechange`,t)));for(let e of n.querySelectorAll(`track`))e.kind===`chapters`&&i.push(r(e,`load`,t));t()},s=()=>{a(),a=e.engine?.on(`chapters:changed`,t)??(()=>void 0),t()},c=[r(n.textTracks,`addtrack`,o),r(n.textTracks,`removetrack`,o),r(e,`sourcechange`,s)];return o(),s(),()=>{for(let e of[...c,...i])e();a(),i=[]}}var la=`dialog[part~=drawer]{box-sizing:border-box;width:100%;max-width:none;height:100%;max-height:none;color:inherit;touch-action:none;background:#00000080;border:0;flex-direction:column;justify-content:flex-end;align-items:center;margin:0;padding:0;display:flex;position:fixed;top:0;bottom:0;left:0;right:0;overflow:hidden}dialog[part~=drawer]::backdrop{background:0 0}dialog[part~=drawer]>*{box-sizing:border-box;width:100%;max-width:30em;max-height:80%;position:static}`;function ua(e,t){let n=e[e.length-1],r=n?.parentNode??null;if(n===void 0||r===null||typeof HTMLDialogElement>`u`||!(`showModal`in HTMLDialogElement.prototype))return null;let i=document.createElement(`dialog`);i.setAttribute(`part`,`drawer`),i.setAttribute(`aria-label`,t.label);let a=document.createElement(`style`);a.textContent=la,r.insertBefore(i,n.nextSibling),i.append(a,...e);let o=!1;i.addEventListener(`cancel`,e=>{e.preventDefault(),t.dismiss()}),i.addEventListener(`close`,()=>{o||t.dismiss()}),i.addEventListener(`click`,e=>{e.target===i&&t.dismiss()});let s=t=>{let n=t.composedPath();e.some(e=>e.scrollHeight>e.clientHeight&&n.includes(e))||t.preventDefault()};return i.addEventListener(`wheel`,s,{passive:!1}),i.addEventListener(`touchmove`,s,{passive:!1}),i.showModal(),()=>{var t;if(!o){o=!0;for(let n of e)(t=i.parentNode)==null||t.insertBefore(n,i);i.close(),i.remove()}}}var da=.1;function fa(e,t){let n=[],r=e=>n.filter(t=>t.start<=e&&e<t.end),i=()=>{let n=r(e.currentTime).find(e=>e.kind===`blocked`);n!==void 0&&(e.currentTime=Math.min(n.end+da,e.duration||1/0),t(`blocked`,n))};return e.addEventListener(`seeking`,i),e.addEventListener(`timeupdate`,i),{get list(){return n},set(e){n=[...e].sort((e,t)=>e.start-t.start),t(`markerschange`,n),i()},within:r}}var pa=[[`balanced`,2500],[`strong`,1200],[`maximum`,500]],I=`saver`,ma=[I,...pa.map(([e])=>`${I}-${e}`)],ha=`mbx-data-saver`;function ga(e){let t=null,n=[],r=!1,i=()=>{let t=e.engine?.quality.selectable??[];if(new Set(t.map(e=>e.bitrate)).size<2)return[];let n=[];for(let[t,r]of pa){let i=_a(e.getAttribute(`${I}-${t}`),r);i!==null&&n.push([t,i])}return n},a=()=>{let t=e.getAttribute(I);return t===null?void 0:i().find(([e])=>e===t)},o=()=>{let t=e.engine?.quality;if(t===void 0)return;let n=a();if(n===void 0||t.pinned!==null){r&&t.release(ha),r=!1;return}let i=function(e,t){return Math.max(t,Math.min(...e.map(e=>e.bitrate)))}(t.selectable,n[1]*1e3);t.constraints.get(ha)?.maxBitrate!==i&&t.constrain(ha,{maxBitrate:i}),r=!0};return{get levels(){return i()},get level(){return a()?.[0]??null},apply:o,follow(e){if(e!==t){for(let e of n)e();t=e,r=!1,n=e===null?[]:[e.on(`tracks:changed`,o),e.on(`tracks:selected`,o),e.on(`quality:constraints-unsatisfiable`,o),e.on(`quality:pinned`,o)]}o()}}}function _a(e,t){if(e===`off`)return null;let n=Number(e);return Number.isFinite(n)&&n>0?n:t}function eo(e){let t=e*3600/8e6;return t<100?[Math.round(t),!1]:[Math.round(t/100)/10,!0]}function to(e){let t=new Map,n=[];return{get list(){return n},set(r,i){(i.length!==0||t.has(r))&&(i.length===0?t.delete(r):t.set(r,i),n=[...t.values()].flat().sort((e,t)=>e.time-t.time),e(n))}}}function no(e,t){try{let n=new Intl.DisplayNames(t,{type:`language`,fallback:`none`}).of(e);return n.charAt(0).toUpperCase()+n.slice(1)}catch{}}var ro={1:`Mono`,2:`Stereo`,6:`5.1`,8:`7.1`};function io(e,t={}){return e&&(/\/JOC$/.test(e)?`Dolby Atmos`:t[e]||ro[e]||e)}function ao(e,t,n=document.documentElement.lang||navigator.language){let r=e.map(([,e,r],i)=>e||r&&(no(r,n)||r)||`${t||`Track`} ${i+1}`);for(let t=0;t<3;t++){let n=r.map((t,n)=>t+e[n][3]),i=n=>t<2?e[n][4][t]:String(n+1);r=r.map((e,t)=>i(t)&&n.some((e,r)=>r!==t&&e===n[t]&&i(r)!==i(t))?`${e} (${i(t)})`:e)}return e.map(([e,,,t],n)=>[e,r[n],void 0,void 0,t])}function oo(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function L(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){oo(a,r,i,o,s,`next`,e)}function s(e){oo(a,r,i,o,s,`throw`,e)}o(void 0)})}}var so=new Map,co=new Set;function lo(e,t){let n=e.toLowerCase();so.set(n,[...so.get(n)??[],...t]);for(let e of co)e()}function uo(e){return co.add(e),()=>{co.delete(e)}}function fo(e){let t=e.toLowerCase();if(so.has(t))return t;let n=t.split(`-`)[0];return so.has(n)?n:null}function po(e){let t=so.get(e)??[];return t.some(e=>typeof e==`function`)?null:Object.assign({},...t)}function mo(e){return ho.apply(this,arguments)}function ho(){return(ho=L(function*(e){let t=so.get(e)??[],n=yield Promise.all(t.map(function(){var e=L(function*(e){if(typeof e!=`function`)return e;let t=yield e();return`default`in t?t.default:t});return function(t){return e.apply(this,arguments)}}()));return so.set(e,[...n,...(so.get(e)??[]).slice(t.length)]),po(e)??Object.assign({},...n)})).apply(this,arguments)}var go=new Set([`play`,`pause`,`playing`,`waiting`,`timeupdate`,`seeking`,`seeked`,`durationchange`,`ended`,`volumechange`,`ratechange`]),_o=[`durationchange`,`timeupdate`,`volumechange`];function es(e){return typeof e==`boolean`?e:e?.capture===!0}function ts(e,t,n){typeof e==`function`?e.call(t,n):e.handleEvent(n)}function ns(e,t){let n=Object.getPrototypeOf(e);for(;n!==null;){let e=Object.getOwnPropertyDescriptor(n,t);if(e!==void 0)return typeof e.value==`function`;n=Object.getPrototypeOf(n)}return!1}function rs(e){let t=null,n=[],r=new Map,i=e=>t!==null&&typeof e==`string`&&e in t&&!(e in EventTarget.prototype),a=n=>t!==null&&go.has(n)?t:e,o=(e,t,r)=>n.findIndex(n=>n.type===e&&n.listener===t&&n.capture===r);function s(t,r,i){if(r==null)return;let s=es(i);if(o(t,r,s)!==-1)return;let c=r;typeof i==`object`&&i.once===!0&&(c=i=>{let a=o(t,r,s);a!==-1&&n.splice(a,1),ts(r,i.currentTarget??e,i)}),n.push({type:t,listener:r,capture:s,options:i,given:c}),a(t).addEventListener(t,c,i)}function c(e,t,r){if(t==null)return;let i=o(e,t,es(r));if(i===-1)return;let[s]=n.splice(i,1);a(e).removeEventListener(e,s.given,r)}function l(e,t,r){let i=n.filter(e=>go.has(e.type));for(let n of i)e.removeEventListener(n.type,n.given,n.options),t.addEventListener(n.type,n.given,n.options);let a=[..._o,r?`pause`:`play`];for(let e of a)for(let r of i)r.type===e&&n.includes(r)&&ts(r.given,t,new Event(e))}return{media:new Proxy(e,{get(e,n){if(n===`addEventListener`)return s;if(n===`removeEventListener`)return c;if(i(n)){let e=t[n];return typeof e==`function`?e.bind(t):e}if(n===`currentTime`){let t=_t(e);if(t!==null)return t}let a=Reflect.get(e,n,e);if(typeof a!=`function`)return a;let o=r.get(n);return o===void 0&&(o=ns(e,n)&&{of:null,fn:null},r.set(n,o)),o===!1||Object.getOwnPropertyDescriptor(e,n)!==void 0?a:(o.of!==a&&(o.of=a,o.fn=a.bind(e)),o.fn)},set(r,a,o){return i(a)?(t[a]=o,!0):a===`currentTime`&&typeof o==`number`?(gt(r,o),_t(r)!==null&&function(){for(let t of[...n])t.type===`timeupdate`&&n.includes(t)&&ts(t.given,e,new Event(`timeupdate`))}(),!0):Reflect.set(r,a,o,r)}}),attach(n){let r=t??e;t=n,l(r,n,n.paused)},detach(){if(t===null)return;let n=t;t=null,l(n,e,e.paused)}}}var is=[`eme-core`,`eme-cenc`,`eme-fairplay`,`eme-wiseplay`],as={dash:()=>a(()=>import(`./dash-CMQPIzD2.js`),__vite__mapDeps([9,10,11,12,13,14,15,16,17])),"dash-drm":()=>a(()=>import(`./dash-drm-DVosCB0G.js`),__vite__mapDeps([18,10,11,12,13,14,15,16,17,19,20])),dual:()=>a(()=>import(`./dual-Dk2_TCpu.js`),__vite__mapDeps([21,10,11,12,13,14,15,16,17,22,23])),"dual-drm":()=>a(()=>import(`./dual-drm-B_fTvuA4.js`),__vite__mapDeps([24,10,11,12,13,14,15,16,17,19,20,22,23])),"dual-ts":()=>a(()=>import(`./dual-ts-Cpm0DaUg.js`),__vite__mapDeps([25,10,11,12,13,14,15,16,17,22,23,26,27,28])),"dual-ts-drm":()=>a(()=>import(`./dual-ts-drm-DI5sbkp9.js`),__vite__mapDeps([29,10,11,12,13,14,15,16,17,19,20,22,23,26,27,28])),full:()=>a(()=>import(`./full-DnXyuxKA.js`),__vite__mapDeps([30,11,12,13,14,15,26,27,28,31,10,17,19,20,23])),hls:()=>a(()=>import(`./hls-3vGGodrq.js`),__vite__mapDeps([32,10,11,12,13,14,15,22,23])),"hls-drm":()=>a(()=>import(`./hls-drm-DecYs6GI.js`),__vite__mapDeps([33,10,11,12,13,14,15,19,20,22,23])),"hls-ts":()=>a(()=>import(`./hls-ts-BqcVTcZ-.js`),__vite__mapDeps([34,10,11,12,13,14,15,22,23,26,27,28])),"hls-ts-drm":()=>a(()=>import(`./hls-ts-drm-KfFQG9yw.js`),__vite__mapDeps([35,10,11,12,13,14,15,19,20,22,23,26,27,28])),kernel:()=>a(()=>import(`./kernel-GaoCwHao.js`),__vite__mapDeps([36,10,11,12]))};function os(e){return ss.apply(this,arguments)}function ss(){return(ss=L(function*(e){let t=globalThis.mattebox;if(t?.preset!==void 0)return t.preset;let n=as[e];if(n===void 0)return null;try{return(yield n()).default}catch{return null}})).apply(this,arguments)}function cs(){return`setMediaKeys`in HTMLMediaElement.prototype?{}:{without:is}}var ls=`:host{--mbx-surface:#1c1c20;--mbx-text:#f3ede4;--mbx-muted:#aaa49a;--mbx-accent:#e0543c;--mbx-error:#ffb4ab;--mbx-live:#ff4d4d;--mbx-radius:.25em;--mbx-gap:.625em;--mbx-pad:.5em;--mbx-font:system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;background:#000;outline:none;font-size:16px;display:block;position:relative}:host([hidden]){display:none}[part~=stage]{flex-direction:column;justify-content:center;height:100%;display:flex;position:relative}::slotted(video){object-fit:contain;width:100%;min-height:0;max-height:100%;display:block}::slotted(source){display:none}@supports (aspect-ratio:1){::slotted(video){aspect-ratio:auto 16/9}}:host([ended]) ::slotted(mbx-marker-button),:host([error]) ::slotted(:not(video):not(mbx-error-screen):not([persistent])),:host([blocked]) ::slotted(:not(video):not(mbx-error-screen):not([persistent])),:host([controls=none]) ::slotted(:not(video)){display:none}:host(:focus) [part~=stage]{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}:host(:focus:not(:focus-visible)) [part~=stage]{outline:none}[part~=error]{padding:calc(var(--mbx-pad) - var(--mbx-gap) / 2);background:var(--mbx-surface);color:var(--mbx-error);font:400 .8125em / 1.4 var(--mbx-font);flex-wrap:wrap;align-items:center;display:flex}:host(:fullscreen) ::slotted(video){flex:1}:host(:fullscreen) [part~=error]{position:absolute;bottom:0;left:0;right:0}:host(:-webkit-full-screen) ::slotted(video){flex:1}:host(:-webkit-full-screen) [part~=error]{position:absolute;bottom:0;left:0;right:0}[part~=error]>*{margin:calc(var(--mbx-gap) / 2)}[part~=value]{color:var(--mbx-accent)}[part~=captions]{z-index:1;left:0;right:0;bottom:var(--mbx-captions-lift,4%);pointer-events:none;font:500 var(--mbx-captions-size,18px) / 1.3 var(--mbx-font);color:#fff;flex-direction:column;align-items:center;display:flex;position:absolute}[part~=captions][hidden],:host([controls=none]) [part~=captions],:host([error]) [part~=captions],:host([blocked]) [part~=captions]{display:none}[part~=caption]{text-align:center;white-space:pre-line;max-width:80%;margin:0}[part~=caption-text]{-webkit-box-decoration-break:clone;box-decoration-break:clone;background:#0009;border-radius:.15em;padding:.1em .4em}[part~=notice] [part~=caption-text]{font-style:italic}:host([subtitle-background=solid]) [part~=caption-text]{background:#000}:host([subtitle-background=none]) [part~=caption-text]{text-shadow:0 0 .15em #000,0 0 .3em #000;background:0 0}[part~=announcer]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}[part~=button]{font:inherit;color:inherit;border-radius:var(--mbx-radius);background:0 0;border:1px solid;padding:.125em .375em}[hidden]{display:none}:host([focus-ring]){--mbx-focus-ring:solid;--mbx-focus-tooltip:1}:host([tooltips=off]){--mbx-tooltip:none}:host([layout=wide]){font-size:20px}`;function us(e,t){let n=k(`div`,`error`),r=k(`span`,`value error-category`),i=k(`span`,`value error-code`),a=k(`button`,`button error-retry`);return a.type=`button`,a.addEventListener(`click`,e),n.append(r,i,a),n.hidden=!0,{root:n,show(e){r.textContent=e.category,i.textContent=e.code,a.textContent=t(),a.hidden=!1,n.hidden=!1},inform(e,t){r.textContent=e,i.textContent=t,a.hidden=!0,n.hidden=!1},clear(){n.hidden=!0}}}var ds=`mattebox-player`,fs=`mbx-control-bar`,ps=`mbx-mute-button`,ms=`mbx-volume-slider`,hs=`mbx-skip-button`,gs=`mbx-scan-button`,_s=`mbx-pip-button`,ec=`mbx-airplay-button`,tc=`mbx-speed-menu`,nc=`mbx-quality-menu`,rc=`mbx-audio-menu`,ic=`mbx-video-menu`,ac=`mbx-subtitles-menu`,oc=`mbx-drm-badge`,sc=`mbx-volume`,cc=`mbx-chapters-menu`,lc=`mbx-settings-menu`;function uc(e,t){if(typeof e==`string`)return e;let n=new Map;for(let t of Object.keys(e))n.set(t.toLowerCase(),e[t]);let r=t.toLowerCase();return n.get(r)??n.get(r.split(`-`)[0])??n.get(`en`)??n.values().next().value??``}function dc(e){try{e()}catch(e){setTimeout(()=>{throw e})}}function fc(e,t){let n=new Set,r=null;return{add(i){if(n.has(i))return;n.add(i);let a=r;a!==null&&dc(()=>i.start(a,e)),t()},delete(e){return n.delete(e)?(r!==null&&dc(()=>e.stop()),t(),!0):!1},has:e=>n.has(e),get list(){return[...n]},begin(i){if(r!==null||i!==null){if(r!==null)for(let e of n)dc(()=>e.stop());if(r=i,i!==null)for(let t of n)dc(()=>t.start(i,e));t()}}}}function pc(e){let t=[];for(let n of Array.from(e.children)){let e=n.localName===`mbx-video-track`?n.getAttribute(`src`):null;if(e===null)continue;let r=n.getAttribute(`type`),i=n.getAttribute(`label`),a=n.getAttribute(`srclang`);t.push(F(F(F({url:e,kind:n.getAttribute(`kind`)??`alternative`},r===null?{}:{type:r}),i===null?{}:{label:i}),a===null?{}:{language:a}))}return t}function mc(e,t){return F(F({url:e.url},e.type===void 0?{}:{type:e.type}),t&&e.drm!==void 0?{drm:e.drm}:{})}function hc(e,t,n,r){let i=()=>{r()&&(t!==null&&gt(e,t),n&&e.play().catch(()=>void 0))};e.readyState>=1?i():e.addEventListener(`loadedmetadata`,i,{once:!0})}function gc(e){return e===null?null:{audio:e.tracks.active(`audio`),text:e.tracks.active(`text`)}}function _c(e,t){return e.lang===t.lang&&u(e)===u(t)&&p(e)===p(t)&&e.forced===t.forced}function el(e,t){if(e===null||t===null)return;let n=()=>{let{available:n}=e.tracks;for(let[r,i]of[[`audio`,t.audio],[`text`,t.text]]){if(i===null){r===`text`&&e.tracks.deselect(`text`);continue}let t=n.find(t=>t.contentType===r&&e.tracks.selectable(t.id)&&_c(t,i));t!==void 0&&e.tracks.select(t.id)}};if(e.tracks.available.length>0){n();return}let r=e.on(`tracks:changed`,()=>{r(),n()})}function tl(e){if(e.readyState<2||e.videoWidth===0)return null;let t=document.createElement(`canvas`);t.width=e.videoWidth,t.height=e.videoHeight;let n;try{var r;(r=t.getContext(`2d`))==null||r.drawImage(e,0,0),n=t.toDataURL(`image/jpeg`,.9)}catch{return null}let i=e.getAttribute(`poster`);return e.setAttribute(`poster`,n),()=>{e.getAttribute(`poster`)===n&&(i===null?e.removeAttribute(`poster`):e.setAttribute(`poster`,i))}}function nl(e,t,n){let r=[`playing`,t===null?`loadeddata`:`seeked`],i=()=>{for(let t of r)e.removeEventListener(t,i);n()};for(let t of r)e.addEventListener(t,i)}function rl(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function il(e,t){if(e==null)return{};var n,r,i=rl(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}var al=[`drm`],ol=`native-hls`,sl=[`autoplay`,`muted`,`poster`,`crossorigin`,`disablepictureinpicture`],cl=`license-url`,ll=`language`,ul=`switching`;function dl(){return cs().without===void 0}function fl(e){let{drm:t}=e;return il(e,al)}var pl=`certificate-url`,ml=[`src`,`type`,`preset`,cl,pl,`thumbnails`,ol],hl=`chapters`,gl=`controls`,_l=`playsinline`,eu=`layout`,tu=[`compact`,`regular`,`wide`],nu=`seekable`,ru=`drawer`,iu=480,au=320,ou=1280,su=700,cu=[`play`,`pause`,`ended`,`seeked`,`emptied`,`volumechange`,`loadedmetadata`,`resize`,`playing`,`waiting`,`canplay`],lu=[`timeupdate`,`progress`,`durationchange`],uu=1e3,du=1e3;function fu(e,t,n){return e||t&&(no(t,n||void 0)??t)||``}var pu=[`eme-fairplay`,`eme-cenc`],mu=`full`,hu={};(class e extends HTMLElement{static get observedAttributes(){return[...sl,...ml,gl,hl,_l,eu,ll,`lang`,nu,...ma]}static addLocale(e,...t){lo(e,t)}static define(t){t!==void 0&&(hu=t),customElements.get(`mattebox-player`)===void 0&&customElements.define(ds,e)}constructor(e){super(),this.own=e??null,this.focusable=!1,this.track=null,this.given=null,this.list=null,this.tried=``,this.core=null,this.current=null,this.failure=null,this.stop=null,this.reflecting=!1,this.sizes=null,this.fixed=!1,this.started=!1,this.waiting=!1,this.offs=[],this.attached=new Map,this.interruption=null,this.device=null,this.away=!1,this.uncast=null,this.target=null,this.handoff=null,this.frozenLive=!1,this.queue=Promise.resolve(),this.pending=!1,this.original=null,this.version=null,this.switching=!1,this.switched=null,this.held=null,this.words={},this.shown=``,this.wordsEpoch=0,this.unwatch=null,this.slow=void 0,this.due=void 0,this.heardAudio=void 0,this.heardText=void 0,this.offTracks=null,this.node=document.createElement(`video`),this.playback=rs(this.node),this.node.controls=!0,this.node.setAttribute(_l,``);for(let e of cu)this.playback.media.addEventListener(e,()=>{let t=this.waiting;this.note(e),this.reflect(),this.tell(e,t)});for(let e of lu)this.playback.media.addEventListener(e,()=>{this.due===void 0&&(this.due=setTimeout(()=>{this.due=void 0,this.place()},uu))});let t=this.node;for(let e of[t.audioTracks,t.textTracks])e?.addEventListener(`change`,()=>{this.tracks()});this.node.addEventListener(`playing`,()=>{this.failure=null,this.reflect()}),this.node.addEventListener(`play`,()=>{this.away&&this.node.pause()}),this.node.addEventListener(`webkitcurrentplaybacktargetiswirelesschanged`,()=>{if(this.device!==null)return;let e=this.node.webkitCurrentPlaybackTargetIsWireless===!0;this.aim(e?{kind:`airplay`,name:``}:null)}),this.marks=fa(this.playback.media,(e,t)=>this.emit(e,t)),this.breakMarks=cr(e=>this.emit(`breakschange`,e)),this.spotMarks=to(e=>this.emit(`spotschange`,e)),this.saving=ga(this),this.tracking=fc(this,()=>this.emit(`trackerschange`,this.tracking.list)),this.stage=document.createElement(`div`),this.stage.setAttribute(`part`,`stage`);let n=document.createElement(`slot`);n.addEventListener(`slotchange`,()=>{this.current===null&&JSON.stringify(this.wanted())!==this.tried&&this.reload()}),this.layer=oi(this,this.node,e=>this.emit(`captionschange`,e)),this.unlayer=null,this.stage.append(this.layer.root,n),this.surface=us(()=>{this.retry()},()=>this.words.retry??`Retry`),this.voice=sr(this,e=>this.words[e]);let r=this.attachShadow({mode:`open`}),i=document.createElement(`style`);i.textContent=ls,r.append(i,this.stage,this.surface.root,this.voice.root)}get media(){return this.playback.media}get chapters(){return oa(this.node,this.engine)}get markers(){return this.marks}get breaks(){return this.breakMarks}get spots(){return this.spotMarks}get dataSaver(){return this.saving}get captions(){return this.layer.captions}get sources(){return this.list}set sources(e){this.list=e,this.marks.list.length>0&&this.marks.set([]),this.interruption=null,this.unblock(),this.reload()}get language(){return this.getAttribute(ll)??``}set language(e){e===``?this.removeAttribute(ll):this.setAttribute(ll,e)}get locale(){return this.shown}message(e){return this.words[e]}drawer(e,t){if(this.getAttribute(eu)!==`compact`)return null;let n=e[0]?.getRootNode(),r=(n instanceof ShadowRoot?n.host:null)?.getAttribute(ru)??this.getAttribute(ru);return r===null||r===`off`?null:ua(e,t)}watchLanguage(){let e=uo(()=>{this.relocale()}),t=new MutationObserver(()=>{this.relocale()});t.observe(document.documentElement,{attributes:!0,attributeFilter:[`lang`]}),this.unwatch=()=>{e(),t.disconnect()},this.relocale()}relocale(){let e=this.getAttribute(ll)??this.closest(`[lang]`)?.getAttribute(`lang`)??``,t=++this.wordsEpoch,n=n=>{t===this.wordsEpoch&&(this.shown=e,this.words=n,this.showBlock(),this.emit(`localechange`,e))},r=fo(e);if(r===null){n({});return}let i=po(r);i===null?mo(r).then(n,()=>void 0):n(i)}retry(){let e=this.version===null?this.switched:mc(this.version,dl());e===null?this.reload():this.swap(e,null,!1,null,!1)}switchSource(e){let t=this.playback.media,n=Number.isFinite(t.duration)?t.currentTime:null,r=!t.paused,i=gc(this.current?.engine??null),a=dl()?e:fl(e),o=this.version;this.original=a,this.switched=a,this.version=null,o!==null&&this.emit(`videosourcechange`,null),this.swap(a,n,r,i,!0)}interrupt(e){var t=this;let n=this.playback.media;return this.interruption??={at:Number.isFinite(n.duration)?n.currentTime:null,playing:!n.paused,had:gc(this.current?.engine??null)},this.queued(L(function*(){let n=yield t.ensure();yield n.interrupt(e),t.current=n.session,t.saving.follow(t.engine),t.away?t.hand(e,null,!0,!1):t.node.play().catch(()=>void 0)}))}resume(e={}){var t=this;let n=this.interruption;if(n===null)return Promise.resolve();this.interruption=null;let r=e.at===void 0?n.at:e.at,i=e.playing??n.playing;return this.queued(L(function*(){let e=yield t.ensure();yield e.resume(r??void 0),t.current=e.session,el(t.current?.engine??null,n.had),t.saving.follow(t.engine);let a=t.current;t.device!==null&&a!==null?t.hand(a.source,r,i,!0):i&&t.node.play().catch(()=>void 0)}))}get interrupted(){return this.interruption!==null}queued(e){return new Promise((t,n)=>{this.enqueue(()=>e().then(t,n))})}get videoSources(){return this.original?.videoTracks??[]}get projection(){var e;if(this.version!==null)return null;let t=this.original?.projection;if(t!==void 0)return t;let n=(e=this.current)==null||(e=e.engine)==null?void 0:e.tracks.active(`video`);for(let e of n?.renditions??[])if(e.projection!==void 0)return e.projection;return null}get framePacking(){var e;if(this.version!==null)return null;let t=this.original?.framePacking;if(t!==void 0)return t;let n=(e=this.current)==null||(e=e.engine)==null?void 0:e.tracks.active(`video`);for(let e of n?.renditions??[])if(e.framePacking!==void 0)return e.framePacking;return null}get videoSource(){return this.version}selectVideoSource(e){let t=this.original;if(t===null||e===this.version||e!==null&&t.videoTracks?.includes(e)!==!0)return;let n=this.playback.media,r=Number.isFinite(n.duration)?n.currentTime:null,i=!n.paused,a=gc(this.current?.engine??null);this.version=e,this.emit(`videosourcechange`,e),this.swap(e===null?t:mc(e,dl()),r,i,a,!0)}swap(e,t,n,r,i){var a=this,o;let s=this.node;(o=this.held)==null||o.call(this);let c=null;if(i){let e=tl(s),t=()=>{e?.(),this.held===t&&(this.held=null,this.removeAttribute(ul),this.reflect())};this.held=t,this.setAttribute(ul,n?`playing`:`paused`),c=t}this.enqueue(L(function*(){let i=yield a.ensure();a.switching=!0,a.away&&(a.handoff={at:t,playing:n});try{yield i.load([e])}catch{c?.();return}finally{a.switching=!1}if(a.away)c?.();else{let e=a.current;hc(s,t,n,()=>a.current===e),c!==null&&nl(s,t,c)}el(a.current?.engine??null,r)}))}get casting(){return this.target}cast(e,t={}){var n;(n=this.uncast)==null||n.call(this),this.device=e,this.aim(e.target);let r=this.current;this.interruption!==null||(t.adopted===!0||r===null?(this.freeze(),this.away=!0,this.playback.attach(e.media)):this.hand(r.source,this.position(),!this.node.paused,!0));let i=()=>{var t;if(this.device!==e)return;let n=e.media.currentTime,r=!e.media.paused,i=this.away;this.device=null,this.away=!1,this.uncast=null,this.playback.detach(),this.aim(null),i&&((t=this.current)==null||(t=t.engine)==null||t.resume(),this.current!==null&&!this.frozenLive&&Number.isFinite(n)&&gt(this.node,n),r&&this.node.play().catch(()=>void 0))};return this.uncast=i,i}position(){let e=this.node,t=this.current?.engine??null,n=P(t);if(n!==void 0){if(n.atEdge)return null;let r=t===null?null:si(t).pdt?.toWallClock(e.currentTime)??null;return r===null?null:{date:r}}return Number.isFinite(e.duration)?e.currentTime:null}freeze(){let e=this.current?.engine??null;this.frozenLive=P(e)!==void 0,this.node.pause(),e?.suspend()}hand(e,t,n,r){let i=this.device;if(i===null)return;this.freeze(),this.away||(this.away=!0,this.playback.attach(i.media));let a={};if(r)for(let e of this.attached.keys()){let t=e.remoteData?.call(e,this);t!==void 0&&(a[e.name]=t)}let o=r?this.getAttribute(hl):null,s=r?this.getAttribute(`thumbnails`):null,c=F(F(F({programme:r?this.programme:null,at:t,playing:n,live:this.frozenLive,markers:r?this.marks.list:[]},o===null?{}:{chapters:o}),s===null?{}:{thumbnails:s}),{},{textTracks:r?this.textFiles():[],addons:a});i.load(e,c).catch(()=>{this.device===i&&this.report({category:`remote`,code:`REMOTE_LOAD_FAILED`,fatal:!1,recoverable:!0,handler:this.current?.handler??null})})}textFiles(){let e=[];for(let t of Array.from(this.node.querySelectorAll(`track[src]`)))(t.kind===`subtitles`||t.kind===`captions`)&&t.src!==`data:text/vtt,WEBVTT`&&e.push({url:t.src,kind:t.kind,label:t.label,language:t.srclang});return e}aim(e){(this.target!==null||e!==null)&&(this.target=e,e===null?this.removeAttribute(`casting`):this.setAttribute(`casting`,e.kind),this.emit(`castingchange`,e))}get player(){return this.core}get engine(){return this.current?.engine??null}get error(){return this.failure}block(e){this.refuse(e),this.enqueue(()=>this.teardown())}refuse(e){this.stop=e,this.node.pause(),clearTimeout(this.slow);let[t,n]=this.blockWords(e);this.querySelector(`mbx-error-screen`)===null&&this.voice.tell(n===``?t:`${t}. ${n}`),this.showBlock(),this.reflect(),this.emit(`blockchange`,e)}unblock(){this.stop!==null&&(this.stop=null,this.surface.clear(),this.reflect(),this.emit(`blockchange`,null))}get blocked(){return this.stop}get programme(){return this.core?.programme??null}get trackers(){return this.tracking}programmed(e){let t=e?.metadata;t?.markers!==void 0&&this.marks.set(t.markers),this.hasAttribute(`poster`)||(t?.poster===void 0?this.node.removeAttribute(`poster`):this.node.poster=t.poster),e?.block!==void 0&&this.refuse(e.block),this.emit(`programmechange`,e),this.tracking.begin(e)}blockWords(e){return[e.title===void 0?this.words.blocked??`Not available`:uc(e.title,this.shown),e.message===void 0?``:uc(e.message,this.shown)]}showBlock(){if(this.stop===null||this.getAttribute(gl)===`custom`)return;let[e,t]=this.blockWords(this.stop);this.surface.inform(e,t)}connectedCallback(){this.node.parentNode!==this&&this.prepend(this.node);for(let e of sl)this.forward(e);this.reflect(),typeof ResizeObserver<`u`&&(this.sizes=new ResizeObserver(()=>{this.measure()}),this.sizes.observe(this)),this.measure(),this.unlayer=this.layer.watch(),this.watchLanguage(),this.attachAddons(),this.reload()}attachAddons(){for(let e of this.options.addons??[])this.attached.has(e)||this.attached.set(e,e.attach?.call(e,this))}measure(){if(this.fixed)return;let e=this.clientWidth,t=this.clientHeight;if(e===0||t===0)return;let n=e<iu||t<au?`compact`:e>=ou&&t>=su?`wide`:`regular`;this.getAttribute(eu)!==n&&(this.reflecting=!0,this.setAttribute(eu,n),this.reflecting=!1,this.emit(`layoutchange`,n))}note(e){e===`playing`?(this.started||this.tracks(),this.started=!0,this.waiting=!1):e===`waiting`?this.waiting=!0:e===`canplay`||e===`pause`&&this.away?this.waiting=!1:e===`emptied`&&(this.held===null&&(this.started=!1),this.waiting=!1,this.heardAudio=void 0,this.heardText=void 0)}tell(e,t){e===`play`&&this.held===null&&this.voice.say(`playing`,`saidPlaying`,`Playing`),e===`pause`&&!this.playback.media.ended&&this.held===null&&this.voice.say(`paused`,`saidPaused`,`Paused`),this.waiting!==t&&(clearTimeout(this.slow),this.waiting&&(this.slow=setTimeout(()=>{this.voice.say(`loading`,`loading`,`Loading`)},du)))}tracks(){let e=this.current?.engine??null,t,n;if(e!==null){let r=e.tracks.active(`audio`),i=e.tracks.active(`text`);t=r===null?``:fu(r.name,r.lang,this.locale),n=i===null||i.forced===!0?null:fu(i.name,i.lang,this.locale)}else{let e=this.node,r=Array.from(e.audioTracks??[]).find(e=>e.enabled),i=Array.from(this.node.textTracks).find(e=>(e.kind===`subtitles`||e.kind===`captions`)&&e.mode===`showing`);t=r===void 0?``:fu(r.label,r.language,this.locale),n=i===void 0?null:fu(i.label,i.language,this.locale)}let{heardAudio:r,heardText:i}=this;this.heardAudio=t,this.heardText=n,this.started&&(r!==void 0&&t!==r&&this.voice.say(`audio`,`saidAudio`,`Audio: {track}`,t),i!==void 0&&n!==i&&(n===null?this.voice.say(`subtitles-off`,`saidSubtitlesOff`,`Subtitles off`):this.voice.say(`subtitles`,`saidSubtitles`,`Subtitles: {track}`,n)))}reflect(){let e=this.playback.media;this.reflecting=!0;let t=this.getAttribute(ul),n=t===null?e.paused:t===`paused`;this.toggleAttribute(`paused`,n),this.toggleAttribute(`playing`,!n),this.toggleAttribute(`ended`,e.ended),this.toggleAttribute(`muted`,e.muted),this.toggleAttribute(`audio`,this.audio());let r=this.projection;r===null?this.removeAttribute(`projection`):this.setAttribute(`projection`,r);let i=this.framePacking;i===null?this.removeAttribute(`frame-packing`):this.setAttribute(`frame-packing`,i),this.toggleAttribute(`started`,this.started),this.toggleAttribute(`waiting`,this.waiting),this.toggleAttribute(`error`,this.failure!==null),this.toggleAttribute(`blocked`,this.stop!==null),this.reflecting=!1,this.place()}place(){let e=this.playback.media,t=1,n=1;if(P(this.engine)===void 0||this.hasAttribute(nu)){let r=mi(e,this.engine),i=e.currentTime;t=n=j(i,r);for(let a of li(e.buffered))a.start<=i&&i<=a.end&&(n=Math.max(t,j(a.end,r)))}for(let[e,r]of[[`--mbx-progress`,t],[`--mbx-buffered`,n]]){let t=String(Math.round(r*1e3)/1e3);this.style.getPropertyValue(e)!==t&&this.style.setProperty(e,t)}}audio(){let e=this.node;if(e.readyState>=HTMLMediaElement.HAVE_METADATA)return e.videoWidth===0&&e.videoHeight===0;let t=this.getAttribute(`src`);return(this.getAttribute(`type`)??(t===null?void 0:sn(t)))?.startsWith(`audio/`)===!0}disconnectedCallback(){var e,t,n;(e=this.sizes)==null||e.disconnect(),this.sizes=null,(t=this.unlayer)==null||t.call(this),this.unlayer=null,(n=this.unwatch)==null||n.call(this),this.unwatch=null,queueMicrotask(()=>{if(!this.isConnected){for(let e of this.attached.values())e?.();this.attached.clear(),this.enqueue(()=>this.teardown())}})}attributeChangedCallback(e){if(e===nu)this.place();else if(ma.includes(e))this.saving.apply();else if(e===ll||e===`lang`)this.relocale();else if(sl.includes(e))this.reflecting||this.forward(e);else if(e===gl)this.mode();else if(e===hl)this.chaptersAttribute();else if(e===eu){if(this.reflecting)return;let e=this.getAttribute(eu);this.fixed=e!==null&&tu.includes(e),this.fixed?this.emit(`layoutchange`,e):this.measure()}else e===_l?this.node.toggleAttribute(_l,this.getAttribute(_l)!==`false`):(e===`preset`&&this.enqueue(()=>this.discard()),(e===`src`||e===`type`)&&this.toggleAttribute(`audio`,this.audio()),e===`src`&&this.marks.list.length>0&&this.marks.set([]),e===`src`&&(this.interruption=null),e===`src`&&this.unblock(),this.reload())}mode(){let e=this.getAttribute(gl),t=e===`custom`;this.node.controls=!t&&e!==`none`,t?this.surface.clear():this.showBlock(),t?this.hasAttribute(`tabindex`)||(this.tabIndex=0,this.focusable=!0):(this.focusable&&this.removeAttribute(`tabindex`),this.focusable=!1)}chaptersAttribute(){let e=this.getAttribute(hl),t=this.current?.engine??null,n=t===null?void 0:si(t).chapters;if(n!==void 0){var r;if((r=this.track)==null||r.remove(),this.track=null,e===this.given)return;this.given=e,e===null?n.set([]):n.load(e).catch(()=>void 0);return}if(e===null){var i;(i=this.track)==null||i.remove(),this.track=null;return}let a=this.track;if(a!==null&&a.parentNode===this.node&&a.getAttribute(`src`)===e)return;a?.remove();let o=document.createElement(`track`);o.kind=`chapters`,o.src=e,this.track=o,this.node.append(o),o.track.mode=`hidden`}forward(e){let t=this.getAttribute(e);t===null?this.node.removeAttribute(e):this.node.setAttribute(e,t),e===`muted`&&(this.node.muted=t!==null)}enqueue(e){this.queue=this.queue.then(e,e).catch(()=>void 0)}reload(){this.pending||(this.pending=!0,this.enqueue(()=>(this.pending=!1,this.run())))}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}report(e){e.fatal&&(this.failure=e,clearTimeout(this.slow),this.querySelector(`mbx-error-screen`)===null&&this.voice.say(`error`,`playbackFailed`,`Playback failed`),this.getAttribute(gl)!==`custom`&&this.surface.show(e),this.reflect()),this.emit(`error`,e)}run(){var e=this;return L(function*(){if(e.unmount(),e.hasAttribute(`poster`)||e.node.removeAttribute(`poster`),!e.isConnected)return;let t=e.wanted();if(e.tried=JSON.stringify(t),t.length===0)return;let n=yield e.ensure();e.failure=null,e.surface.clear(),e.reflect();try{yield n.load(t)}catch{return}e.isConnected||(yield n.unload())})()}wanted(){let e=pc(this),t=e.length===0?{}:{videoTracks:e},n=this.getAttribute(`src`);if(n!==null){let e=this.getAttribute(`type`);return[F(F({url:n},e===null?{}:{type:e}),t)]}let r=dl();if(this.list!==null)return r?this.list:this.list.map(e=>`url`in e?fl(e):e);let i=[];for(let e of Array.from(this.children)){let n=e.localName===`source`?e.getAttribute(`src`):null;if(n===null)continue;let a=e.getAttribute(`type`),o=e.getAttribute(cl),s=e.getAttribute(pl);i.push(F(F(F({url:n},a===null?{}:{type:a}),t),!r||o===null&&s===null?{}:{drm:F(F({},o===null?{}:{licenseUrl:o}),s===null?{}:{certificateUrl:s})}))}return i}adopt(e){var t;this.given=null,this.configure(e);let n=(t=this.core)==null||(t=t.programme)==null||(t=t.metadata)==null?void 0:t.chapters;if(n!==void 0&&e.engine!==null&&this.getAttribute(hl)===null){var r;(r=si(e.engine).chapters)==null||r.set(n)}this.chaptersAttribute()}ensure(){var e=this;return L(function*(){if(e.core!==null)return e.core;let t=e.options.connectors,n=rr(e.node,F({handlers:yield e.chain()},t===void 0?{}:{connectors:t}));return e.offs.push(n.on(`programme`,t=>{e.programmed(t)}),n.on(`sourcechange`,t=>{var n,r;if(e.current=t,!e.switching){var i;let n=e.version;e.original=t?.source??null,e.switched=null,e.version=null,(i=e.held)==null||i.call(e),n!==null&&e.emit(`videosourcechange`,null)}(n=e.offTracks)==null||n.call(e),e.offTracks=(t==null||(r=t.engine)==null?void 0:r.on(`tracks:selected`,()=>e.tracks()))??null,t!==null&&e.isConnected&&e.adopt(t),e.saving.follow(e.engine);let a=e.handoff;e.handoff=null,t!==null&&e.away&&e.hand(t.source,a?.at??t.source.start??null,a?.playing??!0,!0),e.emit(`sourcechange`,t)}),n.on(`error`,t=>{e.report(t)})),e.core=n,n})()}needsEngine(){if((this.options.addons??[]).some(e=>e.engine===!0))return!0;for(let e of this.querySelectorAll(`*`))if(e.needsEngine===!0)return!0;return!1}get options(){return this.own??hu}chain(){var e=this;return L(function*(){if(e.options.handlers!==void 0)return e.options.handlers;let t=e.options.config===void 0?{}:{config:e.options.config},n=t=>an({prefer:(t,n)=>{let r=e.getAttribute(ol);return r===`off`||r!==`on`&&e.needsEngine()?!1:rn(t,n)},drm:()=>e.drm(t)});e.isConnected&&e.attachAddons();let r=(e.options.addons??[]).flatMap(e=>e.stages?.call(e)??[]);if(e.options.stages!==void 0){let i=e.options.stages,a=[...i,...r.filter(e=>!i.some(t=>t.name===e.name))];return[ft(F({stages:a},t)),n(()=>a)]}let i=e.getAttribute(`preset`)??mu,a=yield os(i);if(a===null)return e.report({category:`config`,code:`CONFIG_INVALID`,fatal:!0,recoverable:!1,handler:null,context:{preset:i}}),[an()];let o=r.length===0?{}:{stages:r};return[ft(F(F(F({preset:a},o),t),cs())),n(()=>a.stages())]})()}drm(e){if(cs().without!==void 0)return;let t=e().filter(e=>pu.includes(e.name)),n=this.getAttribute(cl),r=this.getAttribute(pl),i=this.options.drm;if(t.length!==0||n!==null||i!==void 0)return F(F(F({keySystems:t},i),n===null?{}:{licenseUrl:n}),r===null?{}:{certificateUrl:r})}configure(e){var t;let n=e.engine;if(n===null)return;let r=si(n),i=e.source.drm,a=this.getAttribute(cl);a!==null&&i?.licenseUrl===void 0&&((t=r.drm)==null||t.setLicenseUrl(a));let o=this.getAttribute(pl);if(o!==null&&i?.certificateUrl===void 0){var s;(s=r.drm)==null||s.setCertificateUrl(o)}let c=this.getAttribute(`thumbnails`);c!==null&&r.thumbnails!==void 0&&r.thumbnails.load(c).catch(()=>void 0)}unmount(){this.current=null}teardown(){var e=this;return L(function*(){e.unmount(),e.core!==null&&(yield e.core.unload())})()}discard(){var e=this;return L(function*(){yield e.teardown();for(let t of e.offs)t();e.offs=[],e.core=null})()}}).define();var gu=`webkitcurrentplaybacktargetiswirelesschanged`;function _u(e){let t=e;return`WebKitPlaybackTargetAvailabilityEvent`in globalThis&&typeof t.webkitShowPlaybackTargetPicker==`function`?{supported:!0,offered:()=>e.disableRemotePlayback!==!0,active:()=>t.webkitCurrentPlaybackTargetIsWireless===!0,show(){var e;(e=t.webkitShowPlaybackTargetPicker)==null||e.call(t)},watch(t){return e.addEventListener(gu,t),()=>{e.removeEventListener(gu,t)}}}:{supported:!1,offered:()=>!1,active:()=>!1,show(){},watch:()=>()=>{}}}var ed={play:`M9 5L26 16L9 27z`,pause:`M8 6h5.5v20h-5.5zM18.5 6h5.5v20h-5.5z`,replay:`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8z`,mute:`M4 12L9 12L16 6L16 26L9 20L4 20zM24 17.77L20.99 20.77L19.23 19.01L22.23 16L19.23 12.99L20.99 11.23L24 14.23L27.01 11.23L28.77 12.99L25.77 16L28.77 19.01L27.01 20.77z`,"volume-low":`M4 12L9 12L16 6L16 26L9 20L4 20zM21.13 10.87A7.25 7.25 0 0 1 21.13 21.13L19.36 19.36A4.75 4.75 0 0 0 19.36 12.64z`,"volume-high":`M4 12L9 12L16 6L16 26L9 20L4 20zM21.13 10.87A7.25 7.25 0 0 1 21.13 21.13L19.36 19.36A4.75 4.75 0 0 0 19.36 12.64zM24.31 7.69A11.75 11.75 0 0 1 24.31 24.31L22.54 22.54A9.25 9.25 0 0 0 22.54 9.46z`,fullscreen:`M5 5L14 5L11 8L8 8L8 11L5 14zM18 5L27 5L27 14L24 11L24 8L21 8zM5 18L8 21L8 24L11 24L14 27L5 27zM27 18L27 27L18 27L21 24L24 24L24 21z`,"fullscreen-exit":`M13 4L13 13L4 13L7 10L10 10L10 7zM19 4L22 7L22 10L25 10L28 13L19 13zM4 19L13 19L13 28L10 25L10 22L7 22zM19 19L28 19L25 22L22 22L22 25L19 28z`,quality:`M5 22L10 18.1L10 27L5 27zM13.5 15.4L18.5 11.6L18.5 27L13.5 27zM22 8.9L27 5L27 27L22 27z`,audio:`M4.75 13h2.5v6h-2.5zM9.75 9h2.5v14h-2.5zM14.75 5h2.5v22h-2.5zM19.75 10.5h2.5v11h-2.5zM24.75 13.5h2.5v5h-2.5z`,video:`M4 9h16v14H4zM6.5 11.5h11v9h-11zM21 14l7-4v12l-7-4z`,subtitles:`M4 6h20l4 4v16H4zM6.5 8.5H22.96L25.5 11.04V23.5H6.5zM9 14h8v2.5h-8zM19 14h4v2.5h-4zM9 18.5h4v2.5h-4zM15 18.5h8v2.5h-8z`,"subtitles-on":`M4 6h20l4 4v16H4zM9 14h8v2.5h-8zM19 14h4v2.5h-4zM9 18.5h4v2.5h-4zM15 18.5h8v2.5h-8z`,"lock-closed":`M7 14h18v13H7zM14.75 18.5v4.5h2.5v-4.5zM9.75 14V11A6.25 6.25 0 0 1 22.25 11V14H19.75V11A3.75 3.75 0 0 0 12.25 11V14z`,"seek-backward":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8z`,"seek-forward":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5z`,"seek-backward-5":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM13 13.5h6v2h-6zM13 15.5h2v0.5h-2zM13 16h6v2h-6zM17 18h2v0.5h-2zM13 18.5h6v2h-6z`,"seek-forward-5":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM13 13.5h6v2h-6zM13 15.5h2v0.5h-2zM13 16h6v2h-6zM17 18h2v0.5h-2zM13 18.5h6v2h-6z`,"seek-backward-10":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM11.5 13.5h2.2v7h-2.2zM15.5 13.5h5.5v7h-5.5zM17.6 15.6v2.8h1.3v-2.8z`,"seek-forward-10":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM11.5 13.5h2.2v7h-2.2zM15.5 13.5h5.5v7h-5.5zM17.6 15.6v2.8h1.3v-2.8z`,"seek-backward-15":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM10.5 13.5h2.2v7h-2.2zM14.7 13.5h5.8v2h-5.8zM14.7 15.5h2v0.5h-2zM14.7 16h5.8v2h-5.8zM18.5 18h2v0.5h-2zM14.7 18.5h5.8v2h-5.8z`,"seek-forward-15":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM10.5 13.5h2.2v7h-2.2zM14.7 13.5h5.8v2h-5.8zM14.7 15.5h2v0.5h-2zM14.7 16h5.8v2h-5.8zM18.5 18h2v0.5h-2zM14.7 18.5h5.8v2h-5.8z`,"seek-backward-30":`M16 6.75A10.25 10.25 0 1 1 7.12 11.88L9.29 13.12A7.75 7.75 0 1 0 16 9.25zM16 3.5L16 12.5L10 8zM13 13.5h2v7h-2zM10 13.5h3v2h-3zM11 16h2v2h-2zM10 18.5h3v2h-3zM16.5 13.5h5.5v7h-5.5zM18.6 15.6v2.8h1.3v-2.8z`,"seek-forward-30":`M24.88 11.88A10.25 10.25 0 1 1 16 6.75L16 9.25A7.75 7.75 0 1 0 22.71 13.12zM16 3.5L22 8L16 12.5zM13 13.5h2v7h-2zM10 13.5h3v2h-3zM11 16h2v2h-2zM10 18.5h3v2h-3zM16.5 13.5h5.5v7h-5.5zM18.6 15.6v2.8h1.3v-2.8z`,"playback-speed":`M7.69 26.31A11.75 11.75 0 1 1 24.31 26.31L22.54 24.54A9.25 9.25 0 1 0 9.46 24.54zM16.41 20.31L21.14 11.87L13.66 17.99z`,"picture-in-picture":`M4 6h24v20H4zM6.5 8.5v15h19v-15zM15 15h8v6h-8z`,"picture-in-picture-exit":`M4 6h24v20H4zM6.5 8.5v15h19v-15zM9.5 11.5L16 11.5L9.5 18zM13.63 13.87L19.29 19.52L17.52 21.29L11.87 15.63z`,airplay:`M4 6H28V23.25H23V20.75H25.5V8.5H6.5V20.75H9V23.25H4zM16 17.5L23.5 27L8.5 27z`,"airplay-active":`M4 6H28V23.25H22.1L16 15.5L9.9 23.25H4zM16 17.5L23.5 27L8.5 27z`,cast:`M4 6H28V26H17.5V23.5H25.5V8.5H6.5V12H4zM4 22.5A3.5 3.5 0 0 1 7.5 26H4zM4 16A10 10 0 0 1 14 26H11.5A7.5 7.5 0 0 0 4 18.5z`,chapters:`M5 6.5h4v4h-4zM12 7.25h15v2.5h-15zM5 14h4v4h-4zM12 14.75h15v2.5h-15zM5 21.5h4v4h-4zM12 22.25h15v2.5h-15z`,"fast-forward":`M4 7L15 16L4 25zM16 7L27 16L16 25z`,"fast-backward":`M28 7L17 16L28 25zM16 7L5 16L16 25z`,"audio-description":`M1.5 23L4.8 9h2.6L10.7 23H8.4l-.75-3.2H4.55L3.8 23zM5.1 17.4h2L6.1 12.9zM12.2 9h2.8a7 7 0 0 1 0 14h-2.8zM14.6 11.4v9.2h.4a4.6 4.6 0 0 0 0-9.2zM24.2 9.96A9.4 9.4 0 0 1 24.2 22.04L22.82 20.89A7.6 7.6 0 0 0 22.82 11.11zM27.11 7.52A13.2 13.2 0 0 1 27.11 24.48L25.73 23.33A11.4 11.4 0 0 0 25.73 8.67z`,sdh:`M9.7 13.2L10.3 10.4L11.6 8.5L13.6 7.2L16 6.8L18.7 7.3L20.8 8.6L22.2 10.6L22.7 13L22.5 14.9L21.8 16.3L20.8 17.5L19.6 18.7L18.5 19.9L17.9 21.3L17.5 22.5L17.1 23.5L16.7 24.5L16 25.2L15.2 25.6L14.3 25.7L13.3 25.6L12.6 25.1L12 24.4L11.7 23.4L9.3 24.2L9.8 25.7L10.9 27L12.5 27.9L14.3 28.3L16 28L17.6 27.2L18.7 26L19.5 24.5L19.8 23.3L20.2 22.2L20.6 21.3L21.4 20.3L22.6 19.2L23.9 17.7L24.9 15.7L25.3 13L24.6 9.5L22.6 6.7L19.6 4.9L16 4.2L12.7 4.9L9.9 6.6L7.9 9.4L7.3 12.8zM13.7 13.2L13.9 12.1L14.4 11.4L15.1 10.9L16 10.8L16.9 10.9L17.6 11.4L18.1 12.1L18.3 13.2L20.7 12.8L20.4 11.1L19.4 9.6L17.9 8.6L16 8.2L14.1 8.6L12.6 9.6L11.6 11.1L11.3 12.8z`,"closed-captions":`M14.24 20.24A6 6 0 1 1 14.24 11.76L12.47 13.53A3.5 3.5 0 1 0 12.47 18.47zM26.24 20.24A6 6 0 1 1 26.24 11.76L24.47 13.53A3.5 3.5 0 1 0 24.47 18.47z`,"text-size":`M2.5 23L5.9 13L8.1 13L11.5 23zM7 16.53L7.64 18.4L6.36 18.4zM5.65 20.5L8.35 20.5L9.2 23L4.8 23zM12.5 23L19.5 6L22.5 6L29.5 23zM21 9.64L23.45 15.6L18.55 15.6zM17.48 18.2L24.52 18.2L26.5 23L15.5 23z`,"text-background":`M4 6h24v20h-24zM9 22.5L14.6 9.5L17.4 9.5L23 22.5zM16 12.75L17.66 16.6L14.34 16.6zM13.35 18.9L18.65 18.9L20.2 22.5L11.8 22.5z`,settings:`M13.92 6.99L14.15 3.64L17.85 3.64L18.08 6.99L20.9 8.16L23.44 5.95L26.05 8.56L23.84 11.1L25.01 13.92L28.36 14.15L28.36 17.85L25.01 18.08L23.84 20.9L26.05 23.44L23.44 26.05L20.9 23.84L18.08 25.01L17.85 28.36L14.15 28.36L13.92 25.01L11.1 23.84L8.56 26.05L5.95 23.44L8.16 20.9L6.99 18.08L3.64 17.85L3.64 14.15L6.99 13.92L8.16 11.1L5.95 8.56L8.56 5.95L11.1 8.16zM16 11.75A4.25 4.25 0 1 1 16 20.25A4.25 4.25 0 1 1 16 11.75z`,"data-saver":`M5 22L10 18.1V27H5zM13.5 15.4L18.5 11.6V27H13.5zM22 8.9L27 5V27H22zM23.5 9.63V25.5H25.5V8.07z`,hd:`M3 9h2.5v5.75h5V9h2.5v14h-2.5v-5.75h-5V23h-2.5zM16 9h6a7 7 0 0 1 0 14h-6zM18.5 11.5v9h3.5a4.5 4.5 0 0 0 0-9z`,"4k":`M9.2 9H12V17H14V19.5H12V23H9.5V19.5H3V17.1zM9.5 12.9V17H6.4zM17 9h2.5v5.9L25 9h3.3L22.6 15.2L28.6 23h-3.2L20.8 17L19.5 18.4V23H17z`,"8k":`M6 9h6l2 2v4l-1 1l1 1v4l-2 2h-6l-2-2v-4l1-1l-1-1V11zM6.5 11.5v3.25h5v-3.25zM6.5 17.25v3.25h5v-3.25zM17 9h2.5v5.9L25 9h3.3L22.6 15.2L28.6 23h-3.2L20.8 17L19.5 18.4V23H17z`,"fps-50":`M5 9h9v2.5h-6.5v3.25h5l2 2v4.25l-2 2h-6l-2-2v-1.5h2.5v1h5v-3.25h-7zM19.5 9h6l2 2v10l-2 2h-6l-2-2V11zM20 11.5v9h5v-9z`,"fps-60":`M6.5 9h7v2.5h-6.5v3.25h5.5l2 2v4.25l-2 2h-6l-2-2V11zM7 17.25v3.25h5v-3.25zM19.5 9h6l2 2v10l-2 2h-6l-2-2V11zM20 11.5v9h5v-9z`,hdr:`M1.2 9h2.2v5.9h4V9h2.2v14h-2.2v-5.9h-4V23h-2.2zM11.8 9h4.2a4.2 4.2 0 0 1 4.2 4.2v5.6a4.2 4.2 0 0 1-4.2 4.2h-4.2zM14 11.2v9.6h2a2 2 0 0 0 2-2v-5.6a2 2 0 0 0-2-2zM22.4 9H26.7a4.1 4.1 0 0 1 1.7 7.83L31 23h-2.5L26.1 17.2H24.6V23h-2.2zM24.6 11.2v3.8H26.7a1.9 1.9 0 0 0 0-3.8z`},td=`http://www.w3.org/2000/svg`;function R(e){let t=document.createElementNS(td,`svg`);t.setAttribute(`viewBox`,`0 0 32 32`),t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`part`,`icon`);let n=document.createElementNS(td,`path`);return n.setAttribute(`fill-rule`,`evenodd`),n.setAttribute(`d`,ed[e]),t.append(n),t}function nd(e){return e.querySelector(`:scope > video`)}function rd(e){let t=e.parentNode;return t===null?e instanceof ShadowRoot?e.host:null:t}function id(e){for(let t=e;t!==null;t=rd(t))if(t instanceof HTMLElement&&(t.localName===`mattebox-player`||t.localName.includes(`-`)&&t.hasAttribute(`for`)))return t;return null}function ad(e,t){let n=e.getRootNode();for(;;){let e=`getElementById`in n?n.getElementById(t):null;if(e!==null)return e.localName===`mattebox-player`?e:null;if(!(n instanceof ShadowRoot))return null;n=n.host.getRootNode()}}function od(e,t){let n=null,r=null,i=0,a=new MutationObserver(()=>{s()}),o=t=>{if(t!==r&&(r=t,a.disconnect(),a.observe(e,{attributes:!0,attributeFilter:[`for`]}),t))for(let t=e.getRootNode();a.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`,`for`]}),t instanceof ShadowRoot;t=t.host.getRootNode());},s=()=>{let r=id(e),a=r!==null&&r.localName===`mattebox-player`;o(!a);let s=a||r===null?r:ad(r,r.getAttribute(`for`)??``),c=r!==null&&!a;for(let t=e;t!==null&&c;t=rd(t))c=t!==s;if(e.toggleAttribute(`outside`,c),s===n||(n!==null&&t(null,!1),n=s,i+=1,s===null))return;let l=i,u=()=>{l===i&&(customElements.upgrade(s),`media`in s&&t(s,c))};`media`in s?u():customElements.whenDefined(ds).then(u)};return s(),()=>{i+=1,a.disconnect(),e.removeAttribute(`outside`)}}var sd=`:host{--mbx-surface:#1c1c20;--mbx-text:#f3ede4;--mbx-muted:#aaa49a;--mbx-accent:#e0543c;--mbx-error:#ffb4ab;--mbx-live:#ff4d4d;--mbx-radius:.25em;--mbx-gap:.625em;--mbx-pad:.5em;--mbx-font:system-ui, -apple-system, "Segoe UI", Roboto, sans-serif}[part~=button][aria-label]:after,[part~=popup],[part~=preview],[part~=tooltip]{color:var(--mbx-text)}:host(:hover),:host(:focus-within),:host([open]),:host([dragging]){z-index:1001;position:relative}`,z=class extends HTMLElement{constructor(){super(),this.player=null,this.leaves=null,this.offs=[],this.unfollow=null}connectedCallback(){this.unfollow=od(this,(e,t)=>{if(this.release(),e===null)return;this.player=e;let n=()=>{let n=t?null:e.getAttribute(`layout`);n===null?this.removeAttribute(`layout`):this.setAttribute(`layout`,n)};this.listen(e,[`layoutchange`],()=>{n(),this.render()}),this.listen(e,[`localechange`],()=>{this.render()});let r=()=>{let t=this.leaves!==null&&e.hasAttribute(`casting`)&&(this.leaves===`device`||this.remote());this.toggleAttribute(`away`,t)};if(this.listen(e,[`castingchange`],()=>{r(),this.render()}),t&&this.shadowRoot!==null){let e=document.createElement(`style`);e.textContent=sd,this.shadowRoot.prepend(e),this.offs.push(()=>{e.remove()})}n(),r(),this.attach(e)})}disconnectedCallback(){var e;(e=this.unfollow)==null||e.call(this),this.unfollow=null,this.release()}release(){for(let e of this.offs)e();this.offs=[];let e=this.player;e!==null&&(this.player=null,this.detach(e))}attributeChangedCallback(){this.player!==null&&this.render()}listen(e,t,n){for(let r of t)e.addEventListener(r,n);this.offs.push(()=>{for(let r of t)e.removeEventListener(r,n)})}remote(){let e=this.player?.casting??null;return e!==null&&e.kind!==`airplay`}word(e,t,n){return this.getAttribute(e)??this.player?.message(t)??n}pageText(e){return uc(e,this.player?.locale??``)}keep(e){this.offs.push(e)}follow(e,t){let n,r=()=>{n?.(),n=t(e.engine)};this.listen(e,[`sourcechange`],r),this.offs.push(()=>{n?.(),n=void 0}),r()}observe(e,t,n,r=!1){let i=new MutationObserver(n);i.observe(e,{attributes:!0,attributeFilter:[...t],subtree:r}),this.offs.push(()=>{i.disconnect()})}detach(e){}render(){}},B=`:host{display:inline-flex}:host([hidden]),:host([away]){display:none}[part~=button]{width:2.5em;height:2.5em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex;position:relative}[part~=button][aria-label]:after{content:attr(aria-label);display:var(--mbx-tooltip,block);background:var(--mbx-surface);border-radius:var(--mbx-radius);white-space:nowrap;pointer-events:none;opacity:0;margin-bottom:.4615em;padding:.3077em .6154em;font-size:.8125em;transition:opacity .1s;position:absolute;bottom:100%;left:50%;transform:translate(-50%)}[part~=button][aria-label]:focus:after{opacity:1;transition-delay:.4s}[part~=button][aria-label]:focus:not(:focus-visible):after{opacity:var(--mbx-focus-tooltip,0);transition-delay:0s}@media (hover:hover){[part~=button][aria-label]:hover:after{opacity:1;transition-delay:.4s}}:host(:last-child) [part~=button][aria-label]:after{left:auto;right:0;transform:none}[part~=button]:hover{opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}slot[hidden]{display:none}`,cd=`:host{display:block}:host([hidden]){display:none}[part~=slider]{border-radius:var(--mbx-radius);cursor:pointer;touch-action:none;height:2.5em;position:relative}[part~=slider]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=slider]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=rail]{position:absolute;top:0;bottom:0;left:.5em;right:.5em}[part~=track]{background:var(--mbx-track,#ffffff59);border-radius:2px;height:.25em;position:absolute;top:50%;left:0;right:0;overflow:hidden;transform:translateY(-50%)}[part~=fill]{background:var(--mbx-accent);position:absolute;top:0;bottom:0;left:0}[part~=thumb]{background:var(--mbx-text);pointer-events:none;border-radius:50%;width:.75em;height:.75em;margin:-.375em 0 0 -.375em;position:absolute;top:50%}`;function V(e,t,n){let r=e.getAttribute(t),i=r===null?NaN:Number(r);return Number.isFinite(i)&&i>=0?i:n}var ld=B+`:host{position:relative}[part~=popup]{z-index:2;box-sizing:border-box;overscroll-behavior:contain;background:var(--mbx-popup,#1c1c20f2);border-radius:var(--mbx-radius);flex-direction:column;min-width:16em;margin-bottom:.5714em;padding:.4286em;font-size:.875em;display:flex;position:absolute;bottom:100%;right:0;overflow-y:auto;box-shadow:0 4px 16px #00000080}[part~=popup][hidden],[part~=value]{display:none}[part~=section]{flex-direction:column;display:flex}[part~=section]+[part~=section],[part~=page-item]+[part~=section]{border-top:1px solid var(--mbx-line,#ffffff1f);margin-top:.4286em;padding-top:.4286em}[part~=section-label]{letter-spacing:.06em;text-transform:uppercase;color:var(--mbx-muted);padding:.3636em 1.0909em .1818em;font-size:.7857em;font-weight:600}[part~=glyph-item]>svg{margin-right:.75em}[part~=item]{width:100%;font:inherit;color:inherit;text-align:left;white-space:nowrap;border-radius:var(--mbx-radius);cursor:pointer;background:0 0;border:0;align-items:center;padding:.7857em 1em .7857em 2.2857em;display:flex}[part~=glyph-item]{padding-left:1em}[part~=item]:hover{background:var(--mbx-tint,#ffffff1f)}[part~=item-image]+[part~=item-text]{white-space:normal;-webkit-line-clamp:2;-webkit-box-orient:vertical;min-width:0;max-width:16em;display:-webkit-box;overflow:hidden}[part~=item-note]{color:var(--mbx-muted);margin-top:.1667em;font-size:.8571em;display:block}[part~=item-image]{object-fit:cover;background:var(--mbx-tint,#ffffff14);border-radius:2px;flex:none;width:4.5714em;height:2.5714em;margin-right:.8571em}[part~=item-badge]{border:1px solid;border-radius:2px;flex:none;margin-left:auto;padding:0 .381em;font-size:.75em;font-weight:600;line-height:1.5}[part~=item-glyph]{border:0;margin-top:-.25em;margin-bottom:-.25em;padding:0 0 0 .5714em;font-size:1em;display:inline-flex}[part~=item-glyph] svg,[part~=glyph-item]>svg{fill:currentColor;flex:none;width:1.5em;height:1.5em}[part~=badge-text]{clip:rect(0 0 0 0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}[part~=item-detail]{color:var(--mbx-muted);font-variant-numeric:tabular-nums;margin-left:auto;padding-left:.8571em}[part~=item-badge]~[part~=item-badge],[part~=item-badge]~[part~=item-detail]{margin-left:.7619em}[part~=item-badge]~[part~=item-glyph]{margin-left:0}[part~=item]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=item]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=page-item]{padding-right:2em;position:relative}[part~=page-item]>[part~=item-detail]{text-overflow:ellipsis;max-width:16ch;overflow:hidden}[part~=section]~[part~=glyph-item]{padding-left:.4643em}[part~=section]~[part~=glyph-item]>svg{margin:-.25em .3214em -.25em 0}[part~=page-item]:after{content:"";opacity:.7;border:1.5px solid;border-width:1.5px 1.5px 0 0;width:.5em;height:.5em;margin-top:-.2857em;position:absolute;top:50%;right:.8571em;transform:rotate(45deg)}[part~=title],[part~=back-item]{letter-spacing:.06em;text-transform:uppercase;color:var(--mbx-muted);font-size:.8125em;font-weight:600}[part~=title]{border-bottom:1px solid var(--mbx-line,#ffffff1f);margin:-.5275em -.5275em .5275em;padding:.9231em 1.4066em}[part~=back-item]{border-bottom:1px solid var(--mbx-line,#ffffff1f);border-radius:0;border-top-left-radius:inherit;border-top-right-radius:inherit;width:auto;margin:-.5275em -.5275em .5275em;padding:.9231em 1.7583em .9231em 2.989em;position:relative}[part~=back-item]:before{content:"";opacity:.7;border:0 solid;border-width:1.5px 0 0 1.5px;width:.5em;height:.5em;margin-top:-.2857em;position:absolute;top:50%;left:1.5275em;transform:rotate(-45deg)}[part~=checked]{background:var(--mbx-tint,#ffffff14);position:relative}[part~=checked]:before{content:"";background:var(--mbx-accent);border-radius:50%;width:.4286em;height:.4286em;margin-top:-.2143em;position:absolute;top:50%;left:1em}:host([layout=compact]) [part~=popup]{z-index:1000;padding-bottom:calc(.4286em + env(safe-area-inset-bottom,0px));background:var(--mbx-popup,#1c1c20);box-shadow:none;border-radius:.75em .75em 0 0;margin:0;font-size:1em;right:auto}[part~=backdrop]{z-index:999;background:#00000080;position:absolute}[part~=backdrop][hidden]{display:none}`;function ud(e){e.parentElement?.localName===`mbx-control-bar`&&!e.hasAttribute(`slot`)&&(e.slot=`seek`)}function H(e){let t=document.createElement(`style`);return t.textContent=e,t}function dd(e,t){let n={};for(let r of e){let e=document.createElement(`slot`);e.name=`icon-${r}`,e.append(t(r)),e.hidden=!0,n[r]=e}return n}function U(e,t){for(let n of Object.keys(e))e[n].hidden=n!==t}var fd=[`scrubbing`,`switching`];function pd(e,t=fd){for(let n of t){let t=e.getAttribute(n);if(t!==null)return t===`paused`}return e.media.paused}var md=[`default`,`active`],hd=class extends z{static get observedAttributes(){return[`label`,`label-active`]}constructor(){super(),this.api=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=dd(md,e=>R(e===`active`?`airplay-active`:`airplay`));for(let e of md)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.api)==null||e.show()}),e.append(H(B),this.button)}attach(e){let t=_u(e.media);this.api=t,this.keep(t.watch(()=>{this.render()})),this.follow(e,()=>{this.render()})}detach(e){this.api=null,e.removeAttribute(`airplay`)}render(){let e=this.player;if(e===null||this.api===null)return;let t=this.api.active();this.hidden=!this.api.supported||!this.api.offered(),U(this.slots,t?`active`:`default`),this.button.setAttribute(`aria-label`,t?this.word(`label-active`,`stopAirplay`,`Stop AirPlay`):this.word(`label`,`airplay`,`AirPlay`)),e.toggleAttribute(`airplay`,t)}};customElements.get(`mbx-airplay-button`)===void 0&&customElements.define(ec,hd);function gd(e,t){let n=e.player?.session;if(n==null||n.engine!==null)return;let r=e.media[t];return r===void 0?void 0:Array.from(r)}function _d(e,t,n){let r=e[t];if(r===void 0)return;let i=[`change`,`addtrack`,`removetrack`];for(let e of i)r.addEventListener(e,n);return()=>{for(let e of i)r.removeEventListener(e,n)}}var ef=8,tf=96,nf=22;function rf(e){let t=k(`img`,`item-image`);return t.alt=``,t.loading=`lazy`,t.decoding=`async`,t.src=e,t}function af(e){return`entries`in e}function of(e){let{host:t}=e,n=k(`button`,`button`);n.type=`button`,n.setAttribute(`aria-haspopup`,`menu`),n.setAttribute(`aria-expanded`,`false`);let r=k(`div`,`popup`);r.setAttribute(`role`,`menu`),r.hidden=!0;let i=k(`div`,`backdrop`);i.hidden=!0,i.addEventListener(`click`,()=>{w()});let a=!1,o=typeof MutationObserver>`u`?null:new MutationObserver(()=>{var e;if(!a)return;let t=r.contains(g());te(),C(),t&&((e=h()??m()[0])==null||e.focus())}),s=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>{a&&v()}),c=null,l=!1,u=``,d=[],f=[],p=new WeakMap;function m(){return[...r.querySelectorAll(`button`)]}function h(){return m().find(e=>e.getAttribute(`aria-checked`)===`true`)}function g(){return r.getRootNode().activeElement}function _(e){e.composedPath().includes(t)||w()}function v(){let o=t.getAttribute(`layout`)===`compact`,s=e.frame()?.getBoundingClientRect()??null;i.hidden=!0;for(let e of[r,i])e.style.left=e.style.bottom=e.style.width=``;i.style.height=``;for(let e of[`top`,`right`,`marginTop`,`marginBottom`])r.style[e]=``;if(c!==null&&(r.style.maxHeight=r.style.maxWidth=``),s===null||c!==null)return;let l=(o?s.bottom:n.getBoundingClientRect().top)-s.top-ef;if(t.hasAttribute(`outside`)||l<tf){b(o?s:null);return}if(o){i.hidden=!a;let e=t.getBoundingClientRect();for(let t of[r,i])t.style.left=`${s.left-e.left}px`,t.style.bottom=`${e.bottom-s.bottom}px`,t.style.width=`${s.width}px`;i.style.height=`${s.height}px`,r.style.maxHeight=`${Math.floor(l)}px`,r.style.maxWidth=``;return}r.style.maxHeight=`${Math.floor(Math.min(y(),l))}px`;let u=t.getBoundingClientRect().right-s.left-ef;r.style.maxWidth=`${Math.max(0,Math.floor(u))}px`}function y(){return Number.parseFloat(getComputedStyle(t).getPropertyValue(`--mbx-menu-max-height`))||nf*(Number.parseFloat(getComputedStyle(t).fontSize)||16)}function b(e){let n=t.getBoundingClientRect(),i=document.documentElement,a=n.top-ef,o=i.clientHeight-n.bottom-ef,s=y(),c=a<s&&o>a;if(c&&(r.style.top=`100%`,r.style.bottom=`auto`,r.style.marginTop=getComputedStyle(r).marginBottom,r.style.marginBottom=`0`),r.style.maxHeight=`${Math.max(0,Math.floor(Math.min(s,c?o:a)))}px`,e!==null){r.style.left=`${e.left-n.left}px`,r.style.width=`${e.width}px`,r.style.maxWidth=``;return}let l=n.right-ef,u=i.clientWidth-n.left-ef;u>l&&(r.style.left=`0`,r.style.right=`auto`),r.style.maxWidth=`${Math.max(0,Math.floor(Math.max(l,u)))}px`}function x(){for(let e of m()){let t=p.get(e);t!==void 0&&e.removeEventListener(`click`,t)}ir(r)}function S(e,t,n){let r=k(`button`,e,t);return r.type=`button`,r.tabIndex=-1,p.set(r,n),r.addEventListener(`click`,n),r}function C(){x();let i=f[f.length-1];if(i===void 0)return;let a=!0;if(l=t.getAttribute(`layout`)===`compact`,f.length===1&&u!==``&&l){let t=S(`item back-item`,u,()=>{w(),n.focus()});t.setAttribute(`role`,`menuitem`),t.setAttribute(`aria-label`,e.back(u)),r.append(t)}else if(f.length===1&&u!==``){let e=k(`div`,`title`,u);e.setAttribute(`aria-hidden`,`true`),r.append(e)}if(f.length>1){let t=S(`item back-item`,i.label,()=>{var e;f.pop(),C(),(e=m()[0])==null||e.focus()});t.setAttribute(`role`,`menuitem`),t.setAttribute(`aria-label`,e.back(i.label)),r.append(t)}for(let e of i.entries){if(!(`items`in e)){let t=`item ${af(e)?`page`:`action`}-item ${e.name}-item`,i=S(t,e.label,af(e)?()=>{var t;f.push(e),C(),(t=m()[0])==null||t.focus()}:()=>{w(),n.focus(),e.onSelect()});i.setAttribute(`role`,`menuitem`),af(e)&&i.setAttribute(`aria-haspopup`,`menu`),e.glyph!==void 0&&(i.prepend(e.glyph()),ar(i,t,{"glyph-item":!0})),e.detail!==void 0&&i.append(k(`span`,`item-detail`,e.detail)),r.append(i);continue}let t=k(`div`,`section ${e.name}-section`);t.setAttribute(`role`,`group`),e.label!==void 0&&(t.setAttribute(`aria-label`,e.label),e.hideLabel!==!0&&t.append(k(`div`,`section-label ${e.name}-label`,e.label)));for(let[n,r,i,o,s,c]of e.items){let l=S(`item ${e.name}-item`,r,()=>{e.onSelect(n)});for(let t of s??[]){let n=e.badgeGlyphs?.[t];if(n===void 0){l.append(k(`span`,`item-badge`,t));continue}let r=k(`span`,`item-badge item-glyph`);r.title=t,r.append(n(),k(`span`,`badge-text`,t)),l.append(r)}if(i!==void 0&&l.append(k(`span`,`item-detail`,i)),o!==void 0||c!==void 0){let[,...e]=l.childNodes,t=k(`span`,`item-text`,r);c!==void 0&&t.append(k(`span`,`item-note`,c)),ir(l,t,...e),o!==void 0&&l.prepend(rf(o))}l.value=n,l.setAttribute(`role`,`menuitemradio`);let u=n===e.value;l.setAttribute(`aria-checked`,String(u)),ar(l,`item ${e.name}-item`,{checked:u}),u&&a&&(l.tabIndex=0,a=!1),t.append(l)}r.append(t)}v()}function ee(){if(f.length>1){var e;f.pop(),C(),(e=m()[0])==null||e.focus()}else w(),n.focus()}function te(){c?.(),c=a?e.drawer([r],{label:u,dismiss:ee}):null}function w(){a&&(a=!1,te(),o?.disconnect(),s?.disconnect(),r.hidden=!0,i.hidden=!0,n.setAttribute(`aria-expanded`,`false`),t.removeAttribute(`open`),document.removeEventListener(`pointerdown`,_,!0),f.length>1&&(f=f.slice(0,1),C()))}function ne(){var i;if(a)return;a=!0,t.getAttribute(`layout`)===`compact`!==l&&C(),r.hidden=!1,te(),n.setAttribute(`aria-expanded`,`true`),t.setAttribute(`open`,``),document.addEventListener(`pointerdown`,_,!0),o?.observe(t,{attributes:!0,attributeFilter:[`layout`]});let c=e.frame();c!==null&&s?.observe(c),v(),(i=h()??m()[0])==null||i.focus()}function re(){a?w():ne()}function ie(e){var t;if(e.defaultPrevented)return;let n=m(),r=n.indexOf(g()),i;switch(e.key){case`ArrowDown`:i=(r+1)%n.length;break;case`ArrowUp`:i=(r-1+n.length)%n.length;break;case`Home`:i=0;break;case`End`:i=n.length-1;break;case`Escape`:e.preventDefault(),ee();return;default:return}e.preventDefault(),(t=n[i])==null||t.focus()}return n.addEventListener(`click`,re),r.addEventListener(`keydown`,ie),{button:n,popup:r,backdrop:i,label(e){u=e,n.setAttribute(`aria-label`,e),r.setAttribute(`aria-label`,e);let t=f[0];t!==void 0&&(f[0]=F(F({},t),{},{label:e}))},fill(e){var t;d=e;let n=f.slice(1).map(e=>e.name);f=[{name:`menu`,label:u,entries:d}];for(let e of n){let t=f[f.length-1]?.entries.find(t=>af(t)&&t.name===e);if(t===void 0)break;f.push(t)}let i=m().indexOf(g()),a=r.scrollTop;if(C(),i===-1)return;r.scrollTop=a;let o=m();(t=o[Math.min(i,o.length-1)])==null||t.focus({preventScroll:!0})},close:w,dispose(){w(),x(),n.removeEventListener(`click`,re),r.removeEventListener(`keydown`,ie)}}}function sf(e,t,n){let r=(e.badges??[]).map(e=>(e.glyph!==void 0&&(n[e.label]=e.glyph),e.label));return[t,e.label,e.detail,e.image,r,e.note]}function cf(e){return`items`in e?F(F(F({name:e.name},e.label===void 0?{}:{label:e.label}),e.hideLabel===void 0?{}:{hideLabel:e.hideLabel}),{},{items:e.items.map(([t,n,r,i,a,o])=>F(F(F(F({value:t,label:n},r===void 0?{}:{detail:r}),i===void 0?{}:{image:i}),o===void 0?{}:{note:o}),{},{badges:(a??[]).map(t=>{let n=e.badgeGlyphs?.[t];return n===void 0?{label:t}:{label:t,glyph:n}})})),value:e.value,onSelect:e.onSelect}):`entries`in e?F(F({},e),{},{entries:e.entries.map(cf)}):e}var lf=class e extends z{constructor(e,t){super();let n=this.attachShadow({mode:`open`});this.menu=of({host:this,frame:()=>this.player,back:e=>A(this.word(`label-back`,`menuBack`,`Back from {page}`),{page:e}),drawer:(e,t)=>this.hasAttribute(`outside`)?null:this.player?.drawer(e,t)??null}),this.slots=dd(e,t);for(let t of e)this.menu.button.append(this.slots[t]);n.append(H(ld),this.menu.button,this.menu.backdrop,this.menu.popup),this.revision=0,this.page=null,this.draws=0,this.told=``,this.telling=!1;let r=()=>{this.revision+=1,this.player!==null&&this.render()};this.addEventListener(`menuchange`,e=>{e.target!==this&&(e.stopPropagation(),r())}),new MutationObserver(r).observe(this,{childList:!0})}caption(){return this.word(`label`,...this.name())}detach(){this.menu.close(),this.page=null}render(){this.menu.label(this.caption()),this.tell()}nested(){return this.parentElement instanceof e}glyph(){return Object.keys(this.slots).map(e=>this.slots[e]).find(e=>!e.hidden)}offered(){return this.player!==null&&this.page!==null&&!this.hidden&&!this.hasAttribute(`away`)}tell(){!this.telling&&this.nested()&&(this.telling=!0,Promise.resolve().then(()=>{this.telling=!1;let e=[this.draws,this.offered(),this.menu.button.getAttribute(`aria-label`),this.glyph()?.name].join(`|`);e!==this.told&&this.nested()&&(this.told=e,this.dispatchEvent(new Event(`menuchange`,{bubbles:!0})))}))}menuAddition(){let e=this.page;if(e===null||!this.offered())return null;let t=this.glyph(),n=t===void 0?null:this.querySelector(`:scope > svg[slot="${t.name}"]`)??t.querySelector(`svg`);return{entries:[F(F(F({name:this.name()[0],label:this.caption()},n===null?{}:{glyph:()=>{let e=n.cloneNode(!0);return e.removeAttribute(`slot`),e.setAttribute(`aria-hidden`,`true`),e}}),e.detail===void 0?{}:{detail:e.detail}),{},{entries:e.entries.map(cf)})],active:!1,clear:()=>{},independent:!0}}compose(e,t=[],n={}){let r=[];for(let e of Array.from(this.children)){if(typeof e.menuAddition!=`function`)continue;let t=e.menuAddition();t!==null&&r.push(t)}let i=e=>{for(let t of r)t!==e&&t.independent!==!0&&t.clear()},a=F({},e.badgeGlyphs),o=new Map,s=[],c=[],l=null,u=(e,t)=>{if(!(`items`in e))return`entries`in e?F(F({},e),{},{entries:e.entries.map(e=>u(e,t))}):e;let n={};return F(F(F({name:e.name},e.label===void 0?{}:{label:e.label}),e.hideLabel===void 0?{}:{hideLabel:e.hideLabel}),{},{items:e.items.map(e=>sf(e,e.value,n)),badgeGlyphs:n,value:e.value??``,onSelect:n=>{t.independent!==!0&&i(t),e.onSelect(n)}})};for(let e of r){for(let t of e.items??[]){let n=`mbx-added-${o.size}`;o.set(n,[e,t.value]),s.push(sf(t,n,a)),e.value===t.value&&(l=n)}for(let t of e.entries??[])c.push(u(t,e))}let d=r.some(e=>e.active),f=n.at??e.items.length,p=[...e.items.slice(0,f),...s,...e.items.slice(f)],m=l??(d?``:e.value),h=F(F({},e),{},{items:p,badgeGlyphs:a,value:m,onSelect:t=>{var r,a,s;let c=o.get(t);c===void 0?(i(null),e.onSelect(t)):(i(c[0]),(r=n.off)==null||r.call(n),(a=(s=c[0]).onSelect)==null||a.call(s,c[1]))}}),g=[...p.length===0?[]:[h],...c,...t],_=typeof n.detail==`string`?n.detail:n.detail===!1?void 0:p.find(([e])=>e===m)?.[1];return this.page=F({entries:g},_===void 0?{}:{detail:_}),this.draws+=1,this.nested()||this.menu.fill(g),{added:s.length>0||c.length>0,active:d}}};function uf(e){return[[`default`],()=>R(e)]}function df(e,t,n=()=>[],r=()=>!0,i={}){let a=e.tracks,o=a.available.filter(e=>e.contentType===t&&a.selectable(e.id)&&r(e)),s=o.map(e=>[e.id,e.name,e.lang,n(e),[function(e,t){let n=e.renditions[0];return n?.channels===void 0?void 0:io(`${n.channels}${n.audioObjects?`/${n.audioObjects}`:``}`,t)}(e,i),e.role===`main`?void 0:e.role]]),c=a.active(t)?.id;return[s,o.some(e=>e.id===c)?c:null]}function ff(e,t){let n=[e.on(`tracks:changed`,t),e.on(`tracks:selected`,t)];return()=>{for(let e of n)e()}}var pf=class extends lf{static get observedAttributes(){return[`label`,`label-back`,`label-ad`,`label-original`,`label-track`,`label-mono`,`label-stereo`]}constructor(){super(...uf(`audio`)),this.leaves=`remote`,this.engine=null,U(this.slots,`default`)}name(){return[`audio`,`Audio`]}attach(e){this.follow(e,t=>{this.engine=t,this.render();let n=()=>{this.render()};return t===null?_d(e.media,`audioTracks`,n):ff(t,n)})}native(e){let t=this.word(`label-ad`,`audioDescription`,`AD`),n=e.map((e,n)=>[String(n),e.label,e.language,e.kind===`description`||e.kind===`main-desc`?[t]:[],[]]),r=e.findIndex(e=>e.enabled);return[n,r===-1?null:String(r)]}render(){super.render();let e=this.engine,t=this.player,n=e===null&&t!==null?gd(t,`audioTracks`):void 0;if(e===null&&n===void 0){this.hidden=!0;return}let r=this.word(`label-ad`,`audioDescription`,`AD`),i=this.word(`label-original`,`original`,`Original`),[a,o]=n===void 0?df(e,`audio`,e=>[...u(e)?[r]:[],...c(e)?[i]:[]],void 0,{1:this.word(`label-mono`,`mono`,`Mono`),2:this.word(`label-stereo`,`stereo`,`Stereo`)}):this.native(n),s=ao(a,this.word(`label-track`,`track`,`Track`),this.player?.locale||void 0),{added:l}=this.compose({name:`track`,items:s,badgeGlyphs:{[r]:()=>R(`audio-description`)},value:o??``,onSelect:t=>{n===void 0?e?.tracks.select(t):n.forEach((e,n)=>{e.enabled=String(n)===t}),this.render()}});this.hidden=s.length<2&&!l}};customElements.get(`mbx-audio-menu`)===void 0&&customElements.define(rc,pf);var mf=`:host{color:var(--mbx-text);font-family:var(--mbx-font);pointer-events:none;background:#000;justify-content:center;align-items:center;display:none;position:absolute;top:0;bottom:0;left:0;right:0}:host([casting]){display:flex}:host([hidden]){display:none}[part~=poster]{object-fit:contain;opacity:.35;width:100%;height:100%;position:absolute;top:0;left:0}[part~=device]{max-width:100%;padding:0 var(--mbx-pad) var(--mbx-bar-rows,0px);text-align:center;text-shadow:0 1px 3px #0009;flex-direction:column;align-items:center;display:flex;position:relative}[part~=icon]{fill:currentColor;filter:drop-shadow(0 1px 3px #0009);width:3.5em;height:3.5em;margin-bottom:.6em}[part~=label]{font-size:1.25em;font-weight:600;line-height:1.3}:host([layout=compact]) [part~=icon]{width:2.5em;height:2.5em;margin-bottom:.4em}:host([layout=compact]) [part~=label]{font-size:1em}`,hf=class extends z{static get observedAttributes(){return[`label`,`label-airplay`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.poster=k(`img`,`poster`),this.poster.alt=``,this.poster.hidden=!0,this.device=k(`div`,`device`),this.label=k(`div`,`label`),this.label.setAttribute(`role`,`status`),this.device.append(this.label),this.glyph=null,e.append(H(mf),this.poster,this.device)}attach(e){this.listen(e,[`programmechange`],()=>{this.render()}),this.render()}detach(){this.removeAttribute(`casting`)}render(){let e=this.player,t=e?.casting??null;if(t===null?this.removeAttribute(`casting`):this.setAttribute(`casting`,t.kind),e===null||t===null)return;let n=e.programme?.metadata,r=n?.poster??n?.image??e.getAttribute(`poster`);this.poster.hidden=r==null,r!=null&&this.poster.getAttribute(`src`)!==r&&(this.poster.src=r);let i=t.kind===`airplay`?`airplay-active`:`cast`;if(i!==this.glyph){var a;this.glyph=i,(a=this.device.querySelector(`svg`))==null||a.remove(),this.device.insertBefore(R(i),this.label)}this.label.textContent=t.name===``?t.kind===`airplay`?this.word(`label-airplay`,`playingOnAirplay`,`Playing on AirPlay`):``:A(this.word(`label`,`castingTo`,`Casting to {device}`),{device:t.name})}};customElements.get(`mbx-casting`)===void 0&&customElements.define(`mbx-casting`,hf);var gf=class extends lf{static get observedAttributes(){return[`label`,`label-back`]}constructor(){super(...uf(`chapters`)),this.drawn=``,U(this.slots,`default`)}name(){return[`chapters`,`Chapters`]}attach(e){let t=()=>{this.render()};this.keep(ca(e,t)),this.listen(e.media,[`timeupdate`,`seeked`,`emptied`,`loadedmetadata`],t),this.listen(e,[`sourcechange`],t),this.render()}render(){super.render();let e=this.player?.media;if(e===void 0)return;let t=oa(e,this.player?.engine??null);this.hidden=t.length===0;let n=String(sa(t,e.currentTime)),r=t.every(e=>e.image!==void 0),i=t.map((e,t)=>r&&e.image!==void 0?[String(t),e.title,M(e.start),e.image]:[String(t),e.title,M(e.start)]),a=`${this.revision}|${n}|${i.map(e=>e.slice(1).join(` `)).join(`
`)}`;a!==this.drawn&&(this.drawn=a,this.compose({name:`chapter`,items:i,value:n,onSelect:n=>{let r=t[Number(n)];r!==void 0&&(e.currentTime=r.start)}},[],{detail:!1}))}};customElements.get(`mbx-chapters-menu`)===void 0&&customElements.define(cc,gf);function _f(e,t){return n=>{for(let r of t)e.addEventListener(r,n);return()=>{for(let r of t)e.removeEventListener(r,n)}}}function ep(e,t){let n=document,r=e,i=t;if(typeof e.requestFullscreen==`function`){let t=()=>e.matches(`:fullscreen`);return{supported:!0,active:t,toggle(){(t()?document.exitFullscreen():e.requestFullscreen()).catch(()=>void 0)},watch:_f(document,[`fullscreenchange`])}}if(typeof r.webkitRequestFullscreen==`function`){let t=()=>n.webkitFullscreenElement===e;return{supported:!0,active:t,toggle(){var e,i;t()?(e=n.webkitExitFullscreen)==null||e.call(n):(i=r.webkitRequestFullscreen)==null||i.call(r)},watch:_f(document,[`webkitfullscreenchange`])}}return typeof i.webkitEnterFullscreen==`function`?{supported:!0,active:()=>i.webkitDisplayingFullscreen===!0,toggle(){var e,t;i.webkitDisplayingFullscreen===!0?(e=i.webkitExitFullscreen)==null||e.call(i):(t=i.webkitEnterFullscreen)==null||t.call(i)},watch:_f(t,[`webkitbeginfullscreen`,`webkitendfullscreen`])}:{supported:!1,active:()=>!1,toggle(){},watch:()=>()=>{}}}var tp=`:host{box-sizing:border-box;color:var(--mbx-text);font:500 1em / 1.2 var(--mbx-font);background:linear-gradient(#0000,#0009);flex-direction:column;padding:2.5em 1em .75em;transition:opacity .2s;display:flex;position:absolute;bottom:0;left:0;right:0}:host([menu]){z-index:2;--mbx-tooltip:none}:host([idle]){opacity:0;pointer-events:none}[part~=row]{align-items:center;margin:0 -.25em;display:flex}[part~=buttons-row]{margin-top:.25em}[part~=seek-row]{margin:0 -.5em}slot:not([name])::slotted(*){margin:0 .25em}slot[name=seek]::slotted(*){margin:0 .5em}::slotted([collapsed]){display:none}slot:not([name])::slotted(mbx-seek-bar){min-width:6em}[part~=ground]{z-index:-1;border-radius:inherit;pointer-events:none;display:none;position:absolute;top:0;bottom:0;left:0;right:0}:host([fade-children]){isolation:isolate;background:0 0}:host([fade-children][idle]){opacity:1}:host([fade-children]) [part~=ground]{background:linear-gradient(#0000,#0009);display:block}:host([fade-children]) [part~=ground],:host([fade-children]) ::slotted(*){transition:opacity .2s}:host([fade-children][idle]) [part~=ground],:host([fade-children][idle]) ::slotted(*){opacity:0}@media (prefers-reduced-motion:reduce){:host,:host([fade-children]) [part~=ground],:host([fade-children]) ::slotted(*){transition:none}}:host([layout=compact]){padding:1.5em .5em .25em}`,np=3e3,rp=5,ip={[gs]:6,[ms]:5,[oc]:4,[tc]:4,[cc]:4,[rc]:3,[nc]:3,[_s]:3,[ec]:2,[hs]:2,[ac]:1,[ic]:1,[lc]:1,[sc]:1,[ps]:1},ap=5,op=.5,sp=`data-mattebox-collapse`;function cp(e){return e.getClientRects().length>0}function lp(e){return e.hasAttribute(`collapsed`)||e.hasAttribute(`hidden`)}function up(e){return e.getAttribute(`orientation`)!==`vertical`}function dp(e){let t=e.getAttribute(`priority`);if(t!==null){let e=Number(t);return Number.isFinite(e)&&e>0?e:0}return ip[e.localName]??0}function fp(e){if(Number.isFinite(e.duration))return e.duration;let t=e.seekable;return t.length>0?t.end(t.length-1):e.currentTime}function pp(e){return Array.from(e.children).filter(e=>e.hasAttribute(`open`)&&e.localName.includes(`-`))}function mp(e,t){let n=e.getAttribute(`click-shows`);if(n===null)return!1;let r=n.split(/\s+/).filter(e=>e!==``);return r.length===0||r.indexOf(t.getAttribute(`layout`)??``)!==-1}function hp(e){e.paused?e.play().catch(()=>void 0):e.pause()}function gp(e){let t=e.getRootNode(),n=t instanceof ShadowRoot?t:document.head;if(n.querySelector(`style[${sp}]`)!==null)return;let r=H(`${fs} [collapsed]{display:none}`);r.setAttribute(sp,``);let i=n.querySelector(`style[data-mattebox-cue]`);i===null?n.prepend(r):i.after(r)}var _p=class extends z{static get observedAttributes(){return[`idle-ms`,`seek-step`]}constructor(){super(),this.timer=void 0,this.keyboard=!1,this.touch=!1,this.shownAtPress=!1,this.openAtPress=!1,this.cues=null,this.screen=null,this.resizer=null;let e=this.attachShadow({mode:`open`});this.seekRow=document.createElement(`div`),this.seekRow.setAttribute(`part`,`row seek-row`);let t=document.createElement(`slot`);t.name=`seek`,this.seekRow.append(t),this.buttonsRow=document.createElement(`div`),this.buttonsRow.setAttribute(`part`,`row buttons-row`),this.buttons=document.createElement(`slot`),this.buttonsRow.append(this.buttons),e.append(H(tp),k(`div`,`ground`),this.seekRow,this.buttonsRow)}em(){return Number.parseFloat(getComputedStyle(this).fontSize)||16}needed(e,t){let n=0;for(let t of e){if(t.localName===`mbx-spacer`||!cp(t))continue;let e=getComputedStyle(t);n+=Number.parseFloat(e.marginLeft)+Number.parseFloat(e.marginRight),e.flexGrow===`0`?n+=t.getBoundingClientRect().width:e.minWidth.endsWith(`px`)&&(n+=Number.parseFloat(e.minWidth))}for(let e of t)cp(e)&&(n+=Math.max(0,ap*this.em()-e.getBoundingClientRect().width));return n}collapse(){let e=this.buttons.assignedElements(),t=[],n=[],r=e=>{e.removeAttribute(`collapsed`),t.push({node:e,index:t.length,priority:dp(e)})},i=e=>{for(let t of e){r(t);let e=t.localName===`mbx-volume`?t.querySelector(ms):null;e!==null&&(e.removeAttribute(`collapsed`),up(e)&&(r(e),n.push(e))),t.localName.includes(`-`)||t.childElementCount===0||(gp(this),i(Array.from(t.children)),Array.from(t.children).every(lp)&&t.setAttribute(`collapsed`,``))}};i(e),t.sort((e,t)=>t.priority-e.priority||t.index-e.index);let a=this.buttonsRow.clientWidth-op*this.em();for(let{node:r,priority:i}of t){if(i===0||this.needed(e,n)<=a)return;if(cp(r)){r.setAttribute(`collapsed`,``);for(let e=r.parentElement;e!==null&&e!==this&&Array.from(e.children).every(lp);e=e.parentElement)e.setAttribute(`collapsed`,``)}}}covered(){return{top:this.seekRow.getBoundingClientRect().top,bottom:this.getBoundingClientRect().bottom}}held(e){if(pd(e,[`switching`])||e.hasAttribute(`casting`)||this.querySelector(`[open]`)!==null)return!0;if(!this.keyboard)return!1;let t=this.getRootNode().activeElement;return t!==null&&this.contains(t)}idle(e,t){var n;this.hasAttribute(`idle`)!==t&&(this.toggleAttribute(`idle`,t),e.toggleAttribute(`idle`,t),(n=this.cues)==null||n.lifted(!t))}sleep(e){this.timer=void 0,this.held(e)?this.timer=setTimeout(()=>this.sleep(e),V(this,`idle-ms`,np)):this.idle(e,!0)}rest(e){clearTimeout(this.timer),this.timer=void 0,this.idle(e,!0)}wake(e){clearTimeout(this.timer),this.idle(e,!1),this.timer=setTimeout(()=>this.sleep(e),V(this,`idle-ms`,np))}seekBy(e,t){let n=new CustomEvent(`seekkey`,{detail:{by:t},cancelable:!0});if(!e.dispatchEvent(n))return;let r=e.media;r.currentTime=Math.min(fp(r),Math.max(0,r.currentTime+t))}key(e,t){if(this.keyboard=!0,this.touch=!1,this.wake(e),t.defaultPrevented||t.altKey||t.ctrlKey||t.metaKey)return;let n=e.media,r=t.composedPath()[0]instanceof HTMLButtonElement;switch(t.key){case` `:if(r)return;hp(n);break;case`k`:case`K`:hp(n);break;case`m`:case`M`:n.muted=!n.muted;break;case`f`:case`F`:var i;(i=this.screen)==null||i.toggle();break;case`MediaPlayPause`:hp(n);break;case`MediaPlay`:n.play().catch(()=>void 0);break;case`MediaPause`:case`MediaStop`:n.pause();break;case`ArrowLeft`:case`MediaRewind`:this.seekBy(e,-V(this,`seek-step`,rp));break;case`ArrowRight`:case`MediaFastForward`:this.seekBy(e,V(this,`seek-step`,rp));break;default:return}t.preventDefault()}attach(e){let t=e.media;ei(),this.cues=ti(t,e,()=>this.covered(),()=>ai(e));let n=ep(e,t);this.screen=n;let r=()=>{e.toggleAttribute(`fullscreen`,n.active())};this.keep(n.watch(r)),r();let i=new MutationObserver(()=>{this.toggleAttribute(`menu`,this.querySelector(`[open]`)!==null)});i.observe(this,{subtree:!0,attributes:!0,attributeFilter:[`open`]}),this.keep(()=>{i.disconnect(),this.removeAttribute(`menu`)});let a=()=>{this.keyboard=!1,this.wake(e)},o=e=>{this.touch=e.pointerType===`touch`,this.shownAtPress=!this.hasAttribute(`idle`),a()},s=t=>{this.key(e,t)},c=()=>{this.openAtPress=this.querySelector(`[open]`)!==null||pp(e).length>0};window.addEventListener(`pointerdown`,c,!0),this.keep(()=>{window.removeEventListener(`pointerdown`,c,!0)});let l=n=>{let r=this.openAtPress;this.openAtPress=!1;let i=n.composedPath()[0];if(i!==nd(e)&&i!==e.shadowRoot?.querySelector(`[part~="stage"]`))return;let a=pp(e);if(r||a.length>0)for(let e of a)e.removeAttribute(`open`);else!(this.touch?this.hasAttribute(`tap-plays`):!mp(this,e))&&!e.hasAttribute(`casting`)?this.shownAtPress&&this.rest(e):hp(t)};this.listen(e,[`pointermove`],a),this.listen(e,[`pointerdown`],o),e.addEventListener(`keydown`,s),e.addEventListener(`click`,l),this.keep(()=>{e.removeEventListener(`keydown`,s),e.removeEventListener(`click`,l)}),this.listen(t,[`play`,`pause`,`ended`],()=>{e.hasAttribute(`switching`)||this.wake(e)}),this.wake(e),this.cues.lifted(!0);let u=()=>{this.collapse()},d=new MutationObserver(u);d.observe(this,{childList:!0,subtree:!0}),this.keep(()=>{d.disconnect()}),this.observe(this,[`hidden`,`priority`,`slot`],u,!0),typeof ResizeObserver<`u`&&(this.resizer=new ResizeObserver(u),this.resizer.observe(this.buttonsRow)),u()}detach(e){var t,n;clearTimeout(this.timer),this.timer=void 0,(t=this.resizer)==null||t.disconnect(),this.resizer=null;for(let e of Array.from(this.querySelectorAll(`[collapsed]`)))e.removeAttribute(`collapsed`);(n=this.cues)==null||n.dispose(),this.cues=null,this.screen=null,this.removeAttribute(`idle`),e.removeAttribute(`idle`),e.removeAttribute(`fullscreen`)}};customElements.get(`mbx-control-bar`)===void 0&&customElements.define(fs,_p);var em=`:host{white-space:nowrap;font-variant-numeric:tabular-nums;min-width:3ch;display:inline-block}:host([hidden]){display:none}`,tm=[`timeupdate`,`durationchange`,`loadedmetadata`,`seeking`,`seeked`,`emptied`],nm=class extends z{constructor(e=``){super();let t=this.attachShadow({mode:`open`});this.text=document.createTextNode(`0:00`),t.append(H(em+e),this.text)}connectedCallback(){ud(this),super.connectedCallback()}attach(e){let t=()=>{this.render()};this.listen(e.media,tm,t),this.listen(e,[`sourcechange`],t),this.observe(e,[`live`,`seekable`],t),this.render()}},rm=class extends nm{render(){let e=this.player;if(e===null)return;let t=e.media,n=e.engine,r=P(n)!==void 0,i=t.currentTime;this.text.data=r?_i(n,i)??`-${M(mi(t,n).end-i)}`:M(i),this.hidden=r&&e.hasAttribute(`live`)&&!e.hasAttribute(`seekable`)||!r&&this.getAttribute(`layout`)===`compact`}};customElements.get(`mbx-current-time`)===void 0&&customElements.define(`mbx-current-time`,rm);var im=`:host{width:2.5em;height:2.5em;color:var(--mbx-muted);border-radius:var(--mbx-radius);cursor:default;justify-content:center;align-items:center;display:inline-flex;position:relative}:host([hidden]){display:none}:host(:focus){outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}:host(:focus:not(:focus-visible)){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}[part~=tooltip]{background:var(--mbx-popup,#1c1c20f2);border-radius:var(--mbx-radius);color:var(--mbx-text);text-align:left;white-space:nowrap;pointer-events:none;margin-bottom:.6154em;padding:.6154em .7692em;font-size:.8125em;line-height:1.4;position:absolute;bottom:100%;right:0;box-shadow:0 4px 16px #00000080}[part~=tooltip][hidden]{display:none}[part~=tooltip-title]{font-weight:600}[part~=tooltip-text]{color:var(--mbx-muted)}`;function am(e){return e.startsWith(`com.widevine`)?`Widevine`:e.startsWith(`com.microsoft.playready`)?`PlayReady`:e.startsWith(`com.apple.fps`)?`FairPlay`:e}var om=class extends z{static get observedAttributes(){return[`label`,`label-key`,`label-keys`,`label-no-key`]}constructor(){super(),this.drm=void 0;let e=this.attachShadow({mode:`open`}),t=document.createElement(`slot`);t.name=`icon`,t.append(R(`lock-closed`)),this.tooltip=k(`div`,`tooltip`),this.tooltip.setAttribute(`role`,`tooltip`),this.system=k(`div`,`tooltip-title`),this.system_id=k(`div`,`tooltip-text`),this.keys=k(`div`,`tooltip-text`),this.tooltip.append(this.system,this.system_id,this.keys),this.tooltip.hidden=!0,e.append(H(im),t,this.tooltip);let n=()=>{this.tooltip.hidden=!1},r=()=>{this.tooltip.hidden=!0};this.addEventListener(`pointerenter`,n),this.addEventListener(`pointerleave`,r),this.addEventListener(`focus`,n),this.addEventListener(`blur`,r)}connectedCallback(){this.hasAttribute(`role`)||this.setAttribute(`role`,`img`),this.hasAttribute(`tabindex`)||(this.tabIndex=0),this.player===null&&(this.hidden=!0),super.connectedCallback()}sessionsText(e){if(e.length===0)return this.word(`label-no-key`,`drmNoKey`,`no key yet`);let t=new Map;for(let n of e)t.set(n.status,(t.get(n.status)??0)+1);let n=[];for(let[e,r]of t)n.push(r>1?`${e} ×${r}`:e);return A(e.length===1?this.word(`label-key`,`drmKey`,`{count} key: {statuses}`):this.word(`label-keys`,`drmKeys`,`{count} keys: {statuses}`),{count:e.length,statuses:n.join(`, `)})}attach(e){this.follow(e,t=>{var n;let r=(n=e.player)==null||(n=n.session)==null?void 0:n.eme,i=t??r;if(this.drm=t===null?r?.drm:si(t).drm,this.render(),i===void 0||this.drm===void 0)return;let a=()=>{this.render()},o=[`drm:keysystem`,`drm:keystatus`,`drm:encrypted`].map(e=>i.on(e,a));return()=>{for(let e of o)e()}})}detach(){this.tooltip.hidden=!0}render(){let e=this.drm,t=e?.keySystem??null;if(this.hidden=t===null,e===void 0||t===null)return;let n=this.sessionsText(e.sessions),r=am(t);this.system.textContent=r,this.system_id.textContent=t,this.keys.textContent=n,this.setAttribute(`aria-label`,A(this.word(`label`,`drmProtected`,`Protected by {system}, {keys}`),{system:r,keys:n}))}};customElements.get(`mbx-drm-badge`)===void 0&&customElements.define(oc,om);var sm=`:host{text-align:right}`,cm=class extends nm{constructor(){super(sm)}render(){let e=this.player;if(e===null)return;let t=e.engine,n=P(t)!==void 0;if(this.hidden=n,n)return;let r=mi(e.media,t).end;this.text.data=this.getAttribute(`layout`)===`compact`?`-${M(Math.max(0,r-e.media.currentTime))}`:M(r)}};customElements.get(`mbx-duration`)===void 0&&customElements.define(`mbx-duration`,cm);var lm=`:host{color:var(--mbx-text);font:400 .9375em / 1.4 var(--mbx-font);text-align:center;background:#000000bf;justify-content:center;align-items:center;padding:1.0667em;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}:host([hidden]){display:none}[part~=box]{flex-direction:column;align-items:center;display:flex}[part~=box]>:not([hidden])~:not([hidden]){margin-top:.5333em}[part~=title]{font-size:1.2em;font-weight:600}[part~=detail]{color:var(--mbx-error);font-family:monospace;font-size:.8667em}[part~=message]{max-width:32em}[part~=actions]>:not([hidden])~:not([hidden]){margin-left:.5333em}::slotted(*){box-sizing:border-box;margin-left:.5333em;line-height:calc(2.4em - 2px);text-decoration:none;display:inline-block}[part~=action],::slotted(*){height:2.4em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;background:0 0;border:1px solid;padding:0 1.0667em;font-weight:600}[part~=action]:focus,::slotted(:focus){outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}::slotted(:focus:not(:focus-visible)){outline-style:var(--mbx-focus-ring,none)}[part~=action]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}`,um=class extends z{static get observedAttributes(){return[`label-title`,`label-retry`,`label-blocked`]}constructor(){super();let e=this.attachShadow({mode:`open`}),t=k(`div`,`box`);this.title_=k(`div`,`title`),this.category=k(`span`,`category`),this.code=k(`span`,`code`),this.detail=k(`div`,`detail`),this.detail.append(this.category,k(`span`,`separator`,` · `),this.code),this.message=k(`div`,`message`),this.block=null,this.retry=k(`button`,`action retry`),this.retry.type=`button`,this.retry.addEventListener(`click`,()=>{var e;(e=this.player)==null||e.retry()}),this.more=document.createElement(`slot`);let n=k(`div`,`actions`);n.append(this.retry,this.more),t.append(this.title_,this.detail,this.message,n),e.append(H(lm),t)}connectedCallback(){this.player===null&&(this.hidden=!0),this.hasAttribute(`role`)||this.setAttribute(`role`,`alert`),super.connectedCallback()}show(e){this.block=null,this.category.textContent=e.category,this.code.textContent=e.code,this.render(),this.hidden=!1}showBlock(e){this.block=e,this.render(),this.hidden=e===null}attach(e){let t=e=>{let t=e.detail;t.fatal&&this.show(t)};e.addEventListener(`error`,t),this.keep(()=>{e.removeEventListener(`error`,t)}),this.listen(e.media,[`playing`,`loadstart`],()=>{this.block===null&&(this.hidden=!0)}),this.listen(e,[`sourcechange`],()=>{this.block===null&&(this.hidden=!0)}),this.listen(e,[`blockchange`],()=>{this.showBlock(e.blocked)}),e.error!==null&&this.show(e.error),e.blocked!==null&&this.showBlock(e.blocked),this.render()}detach(){this.hidden=!0}render(){let e=this.block;this.detail.hidden=e!==null,this.retry.hidden=e!==null,this.more.hidden=e!==null,this.message.hidden=e?.message===void 0,e===null?(this.title_.textContent=this.word(`label-title`,`playbackFailed`,`Playback failed`),this.retry.textContent=this.word(`label-retry`,`retry`,`Retry`)):(this.title_.textContent=e.title===void 0?this.word(`label-blocked`,`blocked`,`Not available`):this.pageText(e.title),this.message.textContent=e.message===void 0?``:this.pageText(e.message))}};customElements.get(`mbx-error-screen`)===void 0&&customElements.define(`mbx-error-screen`,um);var dm=[`enter`,`exit`],fm=class extends z{static get observedAttributes(){return[`label-enter`,`label-exit`]}constructor(){super(),this.leaves=`device`,this.api=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=dd(dm,e=>R(e===`enter`?`fullscreen`:`fullscreen-exit`));for(let e of dm)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.api)==null||e.toggle()}),e.append(H(B),this.button)}attach(e){let t=ep(e,e.media);this.api=t,this.hidden=!t.supported,this.keep(t.watch(()=>{this.render()})),this.render()}detach(){this.api=null}render(){let e=this.player;if(e===null||this.api===null)return;let t=this.api.active();U(this.slots,t?`exit`:`enter`),this.button.setAttribute(`aria-label`,t?this.word(`label-exit`,`exitFullscreen`,`Exit fullscreen`):this.word(`label-enter`,`enterFullscreen`,`Enter fullscreen`)),e.toggleAttribute(`fullscreen`,t)}};customElements.get(`mbx-fullscreen-button`)===void 0&&customElements.define(`mbx-fullscreen-button`,fm);var pm=`:host{display:inline-flex}:host([hidden]){display:none}[part~=button]{height:2.5em;font:inherit;letter-spacing:.06em;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;align-items:center;padding:0 .5em;font-size:.75em;font-weight:700;display:inline-flex}[part~=button]:hover{opacity:1}[part~=button]:disabled{cursor:default;opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=dot]{background:var(--mbx-muted);border-radius:50%;width:.625em;height:.625em;margin-right:.375em;transition:background .2s}:host([at-edge]) [part~=dot]{background:var(--mbx-live);box-shadow:0 0 6px var(--mbx-live)}@media (prefers-reduced-motion:reduce){[part~=dot]{transition:none}}`,mm=class extends z{static get observedAttributes(){return[`text`,`label-live`,`label-at-edge`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=k(`button`,`button`),this.button.type=`button`,this.text=k(`span`,`text`),this.button.append(k(`span`,`dot`),this.text),this.button.addEventListener(`click`,()=>{var e;(e=P(this.player?.engine??null))==null||e.seekToEdge()}),e.append(H(pm),this.button)}connectedCallback(){ud(this),super.connectedCallback()}attach(e){let t=()=>{this.render()};this.listen(e.media,[`timeupdate`,`emptied`],t),this.listen(e,[`sourcechange`],t),this.observe(e,[`live`,`seekable`],t),this.render()}render(){let e=this.player;if(e===null)return;let t=P(e.engine);if(this.hidden=t===void 0,this.text.textContent=this.word(`text`,`live`,`LIVE`),t===void 0)return;let n=e.hasAttribute(`live`)&&!e.hasAttribute(`seekable`)||t.atEdge;this.button.disabled=n,this.toggleAttribute(`at-edge`,n),this.button.setAttribute(`aria-label`,n?this.word(`label-at-edge`,`atLiveEdge`,`At the live edge`):this.word(`label-live`,`goLive`,`Go to the live edge`))}};customElements.get(`mbx-live-button`)===void 0&&customElements.define(`mbx-live-button`,mm);var hm=`:host{right:calc(var(--mbx-pad,.5em) + .5em);bottom:calc(var(--mbx-marker-lift,3.5em) + .75em);z-index:1;position:absolute}:host([hidden]){display:none}[part~=button]{border-radius:var(--mbx-radius);backdrop-filter:blur(12px);width:auto;height:2.75em;color:var(--mbx-text);font:inherit;white-space:nowrap;background:#1c1c20b8;border:0;align-items:center;padding:0 .85em 0 1.1em;font-size:1.07em;font-weight:600;display:inline-flex}[part~=button]:hover{background:#1c1c20e6}[part~=icon]{fill:none;stroke:currentColor;stroke-width:3px;stroke-linecap:round;stroke-linejoin:round;width:1.25em;height:1.25em;margin-inline-start:.3em}`,gm={"opening-credits":[`skipIntro`,`Skip intro`],"closing-credits":[`skipCredits`,`Skip credits`]},_m=class extends z{static get observedAttributes(){return[`label-opening-credits`,`label-closing-credits`,`label-skip`]}constructor(){super(),this.marker=null,this.resizer=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.text=document.createElement(`span`),this.text.textContent=`Skip`;let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`viewBox`,`0 0 32 32`),t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`part`,`icon`);let n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);n.setAttribute(`d`,`M12 8l8 8l-8 8`),t.append(n),this.button.append(this.text,t),this.button.addEventListener(`click`,()=>{let e=this.player?.media;e!==void 0&&this.marker!==null&&(e.currentTime=this.marker.end)}),e.append(H(B+hm),this.button)}connectedCallback(){this.hidden=!0,super.connectedCallback()}attach(e){if(this.listen(e.media,[`timeupdate`,`seeking`,`emptied`],()=>{this.render()}),this.listen(e,[`markerschange`],()=>{this.render()}),this.observe(e,[`upnext`],()=>{this.render()}),typeof ResizeObserver<`u`){this.resizer=new ResizeObserver(()=>{this.fit(e)}),this.resizer.observe(e);let t=e.querySelector(`mbx-control-bar`);t!==null&&this.resizer.observe(t)}this.fit(e),this.render()}detach(){var e;(e=this.resizer)==null||e.disconnect(),this.resizer=null}fit(e){let t=e.querySelector(`mbx-control-bar`),n=t===null?0:Number.parseFloat(getComputedStyle(t).paddingTop)||0,r=t===null?0:t.getBoundingClientRect().height-n;this.style.setProperty(`--mbx-marker-lift`,`${Math.max(0,r)}px`)}render(){let e=this.player;if(this.marker=e?.markers.within(e.media.currentTime).find(e=>e.kind!==`blocked`)??null,this.marker?.kind===`closing-credits`&&e?.hasAttribute(`upnext`)===!0&&(this.marker=null),this.hidden=this.marker===null,this.marker===null)return;let t=this.marker.kind,n=this.word(`label-skip`,`skip`,`Skip`),r=gm[t];this.text.textContent=r===void 0?this.getAttribute(`label-${t}`)??(this.marker.label===void 0?n:`${n} ${this.pageText(this.marker.label)}`):this.word(`label-${t}`,...r)}};customElements.get(`mbx-marker-button`)===void 0&&customElements.define(`mbx-marker-button`,_m);var eh=[`mute`,`low`,`high`],th=class extends z{static get observedAttributes(){return[`label-mute`,`label-unmute`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=dd(eh,e=>R(e===`mute`?`mute`:e===`low`?`volume-low`:`volume-high`));for(let e of eh)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{this.toggle()}),e.append(H(B),this.button)}toggle(){let e=this.player?.media;e!==void 0&&(e.muted?(e.muted=!1,e.volume===0&&(e.volume=1)):e.muted=!0)}attach(e){this.listen(e.media,[`volumechange`,`emptied`],()=>{this.render()}),this.render()}render(){let e=this.player?.media;if(e===void 0)return;let t=e.muted||e.volume===0;U(this.slots,t?`mute`:e.volume<=.5?`low`:`high`),this.button.setAttribute(`aria-label`,t?this.word(`label-unmute`,`unmute`,`Unmute`):this.word(`label-mute`,`mute`,`Mute`)),this.button.setAttribute(`aria-pressed`,String(e.muted))}};customElements.get(`mbx-mute-button`)===void 0&&customElements.define(ps,th);var nh=`disablepictureinpicture`;function rh(e,t){return n=>{for(let r of t)e.addEventListener(r,n);let r=new MutationObserver(n);return r.observe(e,{attributes:!0,attributeFilter:[nh]}),()=>{for(let r of t)e.removeEventListener(r,n);r.disconnect()}}}function ih(e){let t=e,n=()=>!e.hasAttribute(nh);return typeof e.requestPictureInPicture==`function`&&document.pictureInPictureEnabled?{supported:!0,allowed:n,active:()=>document.pictureInPictureElement===e,toggle(){(document.pictureInPictureElement===e?document.exitPictureInPicture():e.requestPictureInPicture()).catch(()=>void 0)},watch:rh(e,[`enterpictureinpicture`,`leavepictureinpicture`])}:typeof t.webkitSetPresentationMode==`function`&&t.webkitSupportsPresentationMode?.call(t,`picture-in-picture`)===!0?{supported:!0,allowed:n,active:()=>t.webkitPresentationMode===`picture-in-picture`,toggle(){var e;let n=t.webkitPresentationMode===`picture-in-picture`?`inline`:`picture-in-picture`;(e=t.webkitSetPresentationMode)==null||e.call(t,n)},watch:rh(e,[`webkitpresentationmodechanged`])}:{supported:!1,allowed:n,active:()=>!1,toggle(){},watch:()=>()=>{}}}var ah=[`enter`,`exit`],oh=class extends z{static get observedAttributes(){return[`label-enter`,`label-exit`]}constructor(){super(),this.leaves=`device`,this.api=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=dd(ah,e=>R(e===`enter`?`picture-in-picture`:`picture-in-picture-exit`));for(let e of ah)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.api)==null||e.toggle()}),e.append(H(B),this.button)}attach(e){let t=nd(e);if(t===null)return;let n=ih(t);this.api=n,this.keep(n.watch(()=>{this.render()})),this.render()}detach(e){this.api=null,e.removeAttribute(`pip`)}render(){let e=this.player;if(e===null||this.api===null)return;let t=this.api.active();this.hidden=!this.api.supported||!this.api.allowed()&&!t,U(this.slots,t?`exit`:`enter`),this.button.setAttribute(`aria-label`,t?this.word(`label-exit`,`exitPip`,`Leave picture in picture`):this.word(`label-enter`,`enterPip`,`Picture in picture`)),e.toggleAttribute(`pip`,t)}};customElements.get(`mbx-pip-button`)===void 0&&customElements.define(_s,oh);var sh=[`play`,`pause`,`replay`],ch={play:`Play`,pause:`Pause`,replay:`Replay`},lh=class extends z{static get observedAttributes(){return sh.map(e=>`label-${e}`)}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=dd(sh,R);for(let e of sh)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{this.toggle()}),e.append(H(B),this.button)}toggle(){let e=this.player?.media;e!==void 0&&(e.paused?e.play().catch(()=>void 0):e.pause())}attach(e){this.listen(e.media,[`play`,`pause`,`ended`,`emptied`],()=>{this.render()}),this.observe(e,fd,()=>{this.render()}),this.render()}render(){let e=this.player;if(e===null)return;let t=e.media.ended?`replay`:pd(e)?`play`:`pause`;U(this.slots,t),this.button.setAttribute(`aria-label`,this.word(`label-${t}`,t,ch[t]))}};customElements.get(`mbx-play-button`)===void 0&&customElements.define(`mbx-play-button`,lh);var uh=[[/^av(c1|c3)/,`H.264`],[/^h(vc1|ev1)/,`HEVC`],[/^vp0?9/,`VP9`],[/^av01/,`AV1`]];function dh(e){return function(e){let t=`${e.codecs??``},${e.supplementalCodecs??``}`;return/(^|[,/])\s*(dvh1|dvhe|dav1|dva1)/.test(t)}(e)?2:+(e.videoRange===`PQ`||e.videoRange===`HLG`)}function fh(e){return Math.round(e.frameRate??0)}function ph(e){let t=e.averageBitrate??e.bitrate;return t<1e6?`${Math.round(t/1e3)} kbps`:`${(t/1e6).toFixed(1)} Mbps`}function mh(e){let t=e.codecs??``;return uh.find(([e])=>e.test(t))?.[1]}var hh=[``,`HDR`,`Dolby Vision`];function gh(e){let t=[...e].sort((e,t)=>(t.height??0)-(e.height??0)||fh(t)-fh(e)||dh(t)-dh(e)||(t.averageBitrate??t.bitrate)-(e.averageBitrate??e.bitrate)),n=t.map(e=>{let t=e.height===void 0?ph(e):`${e.height}p`,n=fh(e)>30?String(fh(e)):``,r=hh[dh(e)];return[t,[function(e){if(!(e===void 0||e<720))return e<2160?`HD`:e<4320?`4K`:`8K`}(e.height),n,r].filter(e=>!!e),`${t}${n}${r&&` ${r}`}`]}),r=n.map(([,,e])=>e),i=r;for(let e of[ph,mh])i=i.map((n,r)=>{let a=i.some((e,t)=>t!==r&&e===n),o=e(t[r]);return a&&o!==void 0&&!n.endsWith(o)?`${n} · ${o}`:n});return i=i.map((e,t)=>r.every((n,a)=>n!==r[t]||i[a]===e)?r[t]:e),t.map((e,t)=>{let[r,a,o]=n[t],s=i[t];return[e.id,`${r}${s.slice(o.length)}`,a,s]})}function _h(e){let t=new Set;return gh(e).filter(([,,,e])=>!t.has(e)&&(t.add(e),!0))}var eg=`auto`,tg=`off`,ng=`only`,rg={balanced:[`saverBalanced`,`Balanced`],strong:[`saverStrong`,`Strong`],maximum:[`saverMaximum`,`Maximum`]},ig={HD:`hd`,"4K":`4k`,"8K":`8k`,50:`fps-50`,60:`fps-60`,HDR:`hdr`},ag={};for(let e of Object.keys(ig))ag[e]=()=>R(ig[e]);var og=class extends lf{static get observedAttributes(){return[`label`,`label-auto`,`label-back`,I,`label-saver`,`label-saver-off`,`label-saver-balanced`,`label-saver-strong`,`label-saver-maximum`,`label-saver-gb`,`label-saver-mb`]}constructor(){super([`default`,`saver`],e=>R(e===`saver`?`data-saver`:`quality`)),this.leaves=`device`,this.engine=null,this.playing=void 0,U(this.slots,`default`)}name(){return[`quality`,`Quality`]}only(){return this.getAttribute(I)===ng}caption(){return this.only()&&!this.hasAttribute(`label`)?this.saverLabel():super.caption()}saverLabel(){return this.word(`label-saver`,`qualitySaver`,`Data saver`)}attach(e){this.observe(e,ma,()=>{this.render()}),this.follow(e,t=>{if(this.engine=t,this.render(),t===null)return;let n=()=>{this.render()},r=()=>{this.playingName()!==this.playing&&this.render()};e.media.addEventListener(`timeupdate`,r);let i=[()=>e.media.removeEventListener(`timeupdate`,r),t.on(`tracks:changed`,n),t.on(`tracks:selected`,n),t.on(`quality:constraints-unsatisfiable`,n),t.on(`quality:pinned`,n),t.on(`quality:pin-unsatisfiable`,n)];return()=>{for(let e of i)e()}})}render(){super.render();let e=this.only();U(this.slots,e?`saver`:`default`);let t=this.engine,n=this.player;if(t===null||n===null){this.hidden=!0;return}let r=t.quality,i=_h(r.selectable),a=this.hasAttribute(`saver`)?n.dataSaver.levels:[],o=n.dataSaver.level??void 0;this.playing=this.playingName();let s=this.levels(n,r,a,o),c=this.levelName(o);if(e){let{added:e}=this.compose(a.length>0?s:F(F({},s),{},{items:[]}),[],{detail:a.length>0&&c});this.hidden=a.length===0&&!e;return}let l=this.word(`label-auto`,`qualityAuto`,`Auto`),u=[eg,l,this.playing],d=i.map(([e,t,n])=>[e,t,void 0,void 0,n]),f=e=>({name:`rendition`,items:e,badgeGlyphs:ag,value:r.pinned??eg,onSelect:e=>{e===eg?r.auto():r.pin(e),this.render()}}),p=r.pinned,m=p===null?l:gh(r.selectable).find(([e])=>e===p)?.[3]??!1,{added:h}=this.compose(f(a.length>0?[u]:[u,...d]),a.length>0?[{name:I,label:this.saverLabel(),glyph:()=>R(`data-saver`),detail:c,entries:[s]},f(d)]:[],{detail:m});this.hidden=i.length===0&&!h}levelName(e){return e===void 0?this.word(`label-saver-off`,`saverOff`,`Off`):this.word(`label-saver-${e}`,...rg[e])}levels(e,t,n,r){return{name:I,label:this.saverLabel(),hideLabel:!0,items:[[tg,this.levelName(void 0)],...n.map(([e,t])=>[e,this.levelName(e),void 0,void 0,[],this.cost(t*1e3)])],value:r??tg,onSelect:n=>{n===tg?e.removeAttribute(I):e.setAttribute(I,n),(n!==tg||this.only())&&t.auto(),this.render()}}}cost(e){let[t,n]=eo(e),r=+!!n,i=t.toFixed(r);try{i=t.toLocaleString(this.player?.locale||`en`,{minimumFractionDigits:r,maximumFractionDigits:r})}catch{}return A(n?this.word(`label-saver-gb`,`saverGigabytes`,`up to {amount} GB an hour`):this.word(`label-saver-mb`,`saverMegabytes`,`up to {amount} MB an hour`),{amount:i})}playingName(){let e=this.engine?.quality;if(e===void 0||e.pinned!==null)return;let t=e.playing?.id;return gh(e.selectable).find(([e])=>e===t)?.[3]}};customElements.get(`mbx-quality-menu`)===void 0&&customElements.define(nc,og);var sg=`:host{text-align:right}`,cg=class extends nm{constructor(){super(sg)}render(){let e=this.player;if(e===null)return;let t=e.media,n=e.engine,r=P(n)!==void 0;this.hidden=r,r||(this.text.data=`-${M(Math.max(0,mi(t,n).end-t.currentTime))}`)}};customElements.get(`mbx-remaining-time`)===void 0&&customElements.define(`mbx-remaining-time`,cg);var lg=[4,8,16],ug=2,dg=[`trick:rate`,`tracks:changed`],fg=B+`[part~=button]{position:relative}[part~=rate]{font-variant-numeric:tabular-nums;font-size:.625em;font-weight:700;line-height:1;position:absolute;bottom:.2em;right:0}[part~=rate][hidden]{display:none}`,pg=class extends z{static get observedAttributes(){return[`direction`,`rates`,`label`]}constructor(){super(),this.leaves=`device`;let e=this.attachShadow({mode:`open`});this.button=k(`button`,`button`),this.button.type=`button`,this.glyph=document.createElement(`slot`),this.glyph.name=`icon`,this.badge=k(`span`,`rate`),this.badge.hidden=!0,this.button.append(this.glyph,this.badge),this.button.addEventListener(`click`,()=>{this.step()}),e.append(H(fg),this.button)}connectedCallback(){this.hidden=!0,super.connectedCallback()}backward(){return this.getAttribute(`direction`)===`backward`}rates(){let e=(this.getAttribute(`rates`)??``).split(/\s+/).map(Number).filter(e=>Number.isFinite(e)&&e>ug);return e.length>0?e:lg}step(){let e=N(this.player?.engine??null).trick;if(e?.available!==!0)return;let t=this.backward()?-1:1,n=this.rates(),r=e.rate*t,i=r>ug?n[n.indexOf(r)+1]:n[0];e.setRate(i===void 0?1:i*t),this.render()}attach(e){let t=()=>{this.render()};this.listen(e.media,[`emptied`],t),this.observe(e,[`live`,`seekable`],t),this.follow(e,e=>{if(t(),e===null)return;let n=dg.map(n=>e.on(n,t));return()=>{for(let e of n)e()}})}render(){let e=N(this.player?.engine??null).trick,t=this.backward(),n=this.player,r=n?.hasAttribute(`live`)===!0&&!n.hasAttribute(`seekable`);this.hidden=e?.available!==!0||r;let i=e?.rate??1,a=t?i<-2:i>ug;this.toggleAttribute(`scanning`,a),this.button.setAttribute(`aria-pressed`,String(a)),this.badge.hidden=!a,this.badge.textContent=a?`${Math.abs(i)}×`:``,ir(this.glyph,R(t?`fast-backward`:`fast-forward`));let o=t?this.word(`label`,`rewind`,`Rewind`):this.word(`label`,`fastForward`,`Fast forward`);this.button.setAttribute(`aria-label`,o)}};customElements.get(`mbx-scan-button`)===void 0&&customElements.define(gs,pg);function mg(e,t,n){return Math.min(n,Math.max(t,e))}function hg(e){let{onInput:t}=e,n=k(`div`,`slider`);n.setAttribute(`role`,`slider`),n.tabIndex=0;let r=k(`div`,`rail`),i=k(`div`,`track`),a=k(`div`,`fill`),o=k(`div`,`thumb`);i.append(a),r.append(i,o),n.append(r);let s=0,c=1,l=0,u=!1,d=!1;function f(){let e=`:${(c>s?(l-s)/(c-s):0)*100}%`;a.style.cssText=(d?`height`:`width`)+e,o.style.cssText=(d?`bottom`:`left`)+e}function p(e){let t=r.getBoundingClientRect(),n=d?t.height:t.width;if(n===0)return s;let i=d?t.bottom-e.clientY:e.clientX-t.left;return s+mg(i/n,0,1)*(c-s)}function m(t){u=t,e.onDrag(t)}function h(e){if(e.button===0){e.preventDefault(),m(!0);try{n.setPointerCapture(e.pointerId)}catch{}t(p(e),!1)}}function g(e){u&&(e.buttons===0?_(e):t(p(e),!1))}function _(e){u&&(m(!1),t(p(e),!1))}function v(){u&&m(!1)}function y(n){if(n.defaultPrevented)return;let r;switch(n.key){case`ArrowRight`:case`ArrowUp`:r=l+e.step();break;case`ArrowLeft`:case`ArrowDown`:r=l-e.step();break;case`PageUp`:r=l+e.page();break;case`PageDown`:r=l-e.page();break;case`Home`:r=s;break;case`End`:r=c;break;default:return}n.preventDefault(),t(mg(r,s,c),!0)}return n.addEventListener(`pointerdown`,h),n.addEventListener(`pointermove`,g),n.addEventListener(`pointerup`,_),n.addEventListener(`pointercancel`,v),n.addEventListener(`lostpointercapture`,v),n.addEventListener(`keydown`,y),{root:n,track:i,rail:r,label(e){n.setAttribute(`aria-label`,e)},dragging(){return u},range(e,t){s=e,c=t,n.setAttribute(`aria-valuemin`,String(e)),n.setAttribute(`aria-valuemax`,String(t)),f()},set(e,t){l=mg(e,s,c),n.setAttribute(`aria-valuenow`,String(l)),n.setAttribute(`aria-valuetext`,t),f()},vertical(e){d=e,e?n.setAttribute(`aria-orientation`,`vertical`):n.removeAttribute(`aria-orientation`),f()},dispose(){n.removeEventListener(`pointerdown`,h),n.removeEventListener(`pointermove`,g),n.removeEventListener(`pointerup`,_),n.removeEventListener(`pointercancel`,v),n.removeEventListener(`lostpointercapture`,v),n.removeEventListener(`keydown`,y)}}}var gg=5,_g=1e3,e_=400,t_=8,n_=12,r_=500,i_=[`Escape`,`GoBack`,`BrowserBack`],a_=30,o_=3,s_=10,c_=30,l_=2,u_=[`timeupdate`,`progress`,`durationchange`,`loadedmetadata`,`seeking`,`seeked`,`emptied`],d_=cd+`:host,[part~=slider]{flex:1}[part~=thumb]{width:1em;height:1em;margin:-.5em 0 0 -.5em;box-shadow:0 1px 3px #0006}[part~=buffered]{position:absolute;top:0;bottom:0;left:0;right:0}[part~=blocked]{pointer-events:none;position:absolute;top:0;bottom:0;left:0;right:0}[part~=blocked-range]{background:var(--mbx-blocked,#000000bf);position:absolute;top:0;bottom:0}[part~=break]{background:var(--mbx-ad,#f5c518);width:.25em;margin-left:-.125em;position:absolute;top:0;bottom:0}[part~=break][part~=span]{margin-left:0}[part~=break][part~=played]{opacity:.4}[part~=spot]{background:var(--mbx-spot,var(--mbx-text));opacity:.75;pointer-events:none;border-radius:1px;width:.125em;height:.875em;margin:-.4375em 0 0 -.0625em;position:absolute;top:50%}[part~=spot][part~=current]{opacity:1;height:1.25em;margin-top:-.625em}[part~=buffered-range]{background:var(--mbx-tint,#ffffff4d);position:absolute;top:0;bottom:0}[part~=hover]{background:var(--mbx-text);width:.125em;margin-left:-1px;position:absolute;top:0;bottom:0}[part~=edge]{background:var(--mbx-live);width:.125em;margin-left:-1px;position:absolute;top:0;bottom:0}[part~=preview]{z-index:1;background:var(--mbx-surface);border-radius:var(--mbx-radius);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;flex-direction:column;align-items:center;margin-bottom:.3077em;padding:.1538em;font-size:.8125em;display:flex;position:absolute;bottom:100%;transform:translate(-50%)}[part~=preview]>:not([hidden])~:not([hidden]){margin-top:.125em}[part~=preview-image]{border-radius:2px;position:relative;overflow:hidden}[part~=preview-frame]{border-radius:2px;display:block}[part~=preview-tile]{transform-origin:0 0;background-repeat:no-repeat;position:absolute;top:0;left:0}[part~=preview-time]{padding:0 .3077em}[part~=preview-title]{text-overflow:ellipsis;max-width:18.4615em;padding:0 .3077em;overflow:hidden}[hidden]{display:none}`;function f_(e){return`${e*100}%`}function p_(e,t){if(e.length===0)return``;let n=[`#000 0`];for(let r of e){let e=f_(j(r,t)),i=`calc(${e} - ${l_/2}px)`,a=`calc(${e} + ${l_/2}px)`;n.push(`#000 ${i}`,`transparent ${i}`,`transparent ${a}`,`#000 ${a}`)}return n.push(`#000 100%`),`linear-gradient(to right, ${n.join(`, `)})`}var m_=class extends z{static get observedAttributes(){return[`label`,`label-of`,`label-behind`,`label-blocked`,`live-window`,`chapters`,`scrub`,`preview`,`key-mode`]}constructor(){super(),this.range=ci,this.pending=null,this.written=null,this.since=0,this.frame=0,this.divided=``,this.list=[],this.drag=`none`,this.dragged=null,this.resume=!1,this.asked=0,this.shown=0,this.target=null,this.commitTimer=0,this.moves=0,this.lastMove=0;let e=this.attachShadow({mode:`open`});this.bar=hg({step:()=>this.keyStep(),page:()=>V(this,`page`,a_),onInput:(e,t)=>{t&&this.previewing()?this.aim(e):this.input(e)},onDrag:e=>{this.toggleAttribute(`dragging`,e),e?this.dragStart():this.dragEnd()}}),this.buffered=k(`div`,`buffered`),this.blocked=k(`div`,`blocked`),this.breaks=k(`div`,`breaks`),this.hover=k(`div`,`hover`),this.edge=k(`div`,`edge`),this.hover.hidden=!0,this.edge.hidden=!0,this.bar.track.prepend(this.buffered),this.bar.track.append(this.blocked,this.breaks,this.hover,this.edge),this.spots=k(`div`,`spots`),this.bar.track.after(this.spots),this.preview=k(`div`,`preview`),this.image=k(`div`,`preview-image`),this.tile=k(`div`,`preview-tile`),this.time=k(`span`,`preview-time`),this.caption=k(`span`,`preview-title`),this.caption.hidden=!0,this.image.append(this.tile),this.image.hidden=!0,this.frameCanvas=k(`canvas`,`preview-frame`),this.frameCanvas.hidden=!0,this.preview.append(this.frameCanvas,this.image,this.caption,this.time),this.preview.hidden=!0,this.bar.root.append(this.preview),this.bar.root.addEventListener(`pointermove`,e=>{this.point(e)}),this.bar.root.addEventListener(`pointerleave`,()=>{this.target===null&&this.leave()}),this.bar.root.addEventListener(`blur`,()=>{this.target!==null&&this.commit()}),e.append(H(d_),this.bar.root)}connectedCallback(){ud(this),super.connectedCallback()}isLive(){return P(this.player?.engine??null)!==void 0}chaptered(e){if(this.list.length===0)return!1;let t=this.getAttribute(`chapters`);if(t===null)return!0;let n=t.split(/\s+/);return n.includes(e)||!n.some(e=>e===`divided`||e===`titles`||e===`none`)}paintChapters(){let e=p_(this.chaptered(`divided`)&&this.list.length>1?this.list.slice(1).map(e=>e.start):[],this.range),t=`${e}|${this.range.start}|${this.range.end}`;if(t===this.divided)return;this.divided=t;let n=this.bar.track.style;n.setProperty(`mask-image`,e===``?``:e),n.setProperty(`-webkit-mask-image`,e===``?``:e)}say(e){let t=this.player?.engine??null;if(!this.isLive()){let t=this.word(`label-of`,`seekOf`,`{current} of {duration}`);return Number.isFinite(this.range.end)&&this.range.end>0?A(t,{current:M(e),duration:M(this.range.end)}):M(e)}let n=A(this.word(`label-behind`,`behindLive`,`{time} behind live`),{time:M(this.range.end-e)}),r=_i(t,e);return r===null?n:`${r}, ${n}`}label(e){return this.isLive()?_i(this.player?.engine??null,e)??`-${M(this.range.end-e)}`:M(e)}dragStart(){var e;let t=N(this.player?.engine??null).trick,n=this.getAttribute(`scrub`),r=n!==null&&n!==`false`&&n!==`off`;this.dragged=null;let i=this.player?.media.paused===!1?`playing`:`paused`;if((e=this.player)==null||e.setAttribute(`scrubbing`,i),this.remote())this.resume=!1,this.drag=`hold`;else if(r&&t?.available===!0)t.scrubStart(),this.drag=`scrub`;else{let e=this.player?.media;this.resume=e!==void 0&&!e.paused,e?.pause(),this.drag=`seek`}}dragEnd(){queueMicrotask(()=>{this.drag!==`none`&&this.settle(this.dragged)})}settle(e){let t=this.drag;this.drag=`none`,this.dragged=null;let n=this.written;this.written=null;let r=this.player;if(r!==null){if(t===`scrub`){let t=N(r.engine).trick;e===null?t?.scrubEnd():t?.scrubEnd(e)}else e!==null&&e!==n&&(r.media.currentTime=e),this.resume&&r.media.play().catch(()=>void 0),this.resume=!1;r.removeAttribute(`scrubbing`)}}previewing(){return this.getAttribute(`key-mode`)===`preview`}keyStep(){let e=V(this,`step`,gg);return this.previewing()?e*this.growth():e}growth(){let e=performance.now();return e-this.lastMove>e_&&(this.moves=0),this.moves+=1,this.lastMove=e,Math.min(n_,1+Math.floor(this.moves/t_))}aim(e){let t=Math.min(this.range.end,Math.max(this.range.start,e));this.target=t,this.bar.set(t,this.say(t));let n=this.range.end-this.range.start;n>0&&this.previewAt((t-this.range.start)/n),clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>{this.commit()},_g)}commit(){let e=this.target;this.stopAiming();let t=this.player?.media;e!==null&&t!==void 0&&(t.currentTime=e)}cancel(){this.stopAiming(),this.render()}stopAiming(){clearTimeout(this.commitTimer),this.commitTimer=0,this.target=null,this.moves=0,this.leave()}input(e){let t=this.player?.media;if(t!==void 0){if(this.bar.set(e,this.say(e)),!this.bar.dragging())this.pending=null,this.drag===`none`?t.currentTime=e:this.settle(e);else if(this.dragged=e,this.drag!==`hold`){if(this.drag===`scrub`){var n;(n=N(this.player?.engine??null).trick)==null||n.scrubTo(e)}else this.pending=e,this.queue()}}}queue(){this.frame===0&&(this.frame=requestAnimationFrame(()=>{this.frame=0,this.flush()}))}flush(){let e=this.player?.media,t=this.pending;if(t===null||e===void 0)return;let n=performance.now();e.seeking&&n-this.since<r_?this.queue():(this.pending=null,t!==e.currentTime&&(e.currentTime=t,this.since=n,this.drag===`seek`&&(this.written=t)))}previewWidth(){let e=Number.parseFloat(getComputedStyle(this.preview).getPropertyValue(`--mbx-preview-width`));return Number.isFinite(e)&&e>0?e:s_*(Number.parseFloat(getComputedStyle(this).fontSize)||16)}sources(){let e=this.getAttribute(`preview`);if(e===`none`)return[];let t=(e??``).split(/\s+/).filter(e=>e===`frames`||e===`tiles`);return t.length>0?t:[`frames`,`tiles`]}paintTile(e){if(this.image.hidden=e===null,e===null)return;let t=this.previewWidth()/e.width;this.image.style.width=`${e.width*t}px`,this.image.style.height=`${e.height*t}px`,this.tile.style.width=`${e.width}px`,this.tile.style.height=`${e.height}px`,this.tile.style.backgroundImage=`url("${e.url}")`,this.tile.style.backgroundPosition=`-${e.x}px -${e.y}px`,this.tile.style.transform=`scale(${t})`}paintPicture(e){let t=this.drag===`scrub`?[]:this.sources(),n=N(this.player?.engine??null),r=n.trick,i=t.includes(`frames`)&&r?.previews===!0,a=t.includes(`tiles`)?n.thumbnails?.at(e)??null:null;if(a!==null&&(t[0]===`tiles`||!i)){this.asked+=1,this.shown=this.asked,this.frameCanvas.hidden=!0,this.paintTile(a);return}if(!i||r===void 0){this.frameCanvas.hidden=!0,this.paintTile(null);return}this.asked+=1;let o=this.asked,s=this.previewWidth();r.frameAt(e,{width:Math.round(s*devicePixelRatio)}).then(e=>{var t;if(e===null||o<this.shown||this.preview.hidden)return;this.shown=o;let n=this.frameCanvas;n.width=e.width,n.height=e.height,n.style.width=`${s}px`,n.style.height=`${e.height/e.width*s}px`,(t=n.getContext(`2d`))==null||t.drawImage(e,0,0),n.hidden=!1,this.image.hidden=!0},()=>void 0),this.frameCanvas.hidden&&this.paintTile(a)}blockedRanges(){return(this.player?.markers.list??[]).filter(e=>e.kind===`blocked`)}paintRanges(e,t,n){var r;let i=fi(t,this.range);for(;e.childElementCount>i.length;)(r=e.lastElementChild)==null||r.remove();for(;e.childElementCount<i.length;)e.append(k(`div`,n));let a=0;for(let t of e.children){let e=i[a];if(a+=1,e===void 0)break;let n=t;n.style.left=f_(e[0]),n.style.width=f_(e[1]-e[0])}}paintBreaks(){var e;let{start:t,end:n}=this.range,r=(this.player?.breaks.list??[]).filter(e=>e.start>=t&&e.start<=n);for(;this.breaks.childElementCount>r.length;)(e=this.breaks.lastElementChild)==null||e.remove();for(;this.breaks.childElementCount<r.length;)this.breaks.append(k(`div`,`break`));r.forEach((e,t)=>{let r=this.breaks.children[t],i=e.end!==void 0&&e.end>e.start;r.setAttribute(`part`,`break${i?` span`:``}${e.played===!0?` played`:``}`),r.style.left=f_(j(e.start,this.range)),r.style.width=i?f_(j(Math.min(e.end??n,n),this.range)-j(e.start,this.range)):``})}paintSpots(){var e;let{start:t,end:n}=this.range,r=(this.player?.spots.list??[]).filter(e=>e.time>=t&&e.time<=n);for(;this.spots.childElementCount>r.length;)(e=this.spots.lastElementChild)==null||e.remove();for(;this.spots.childElementCount<r.length;)this.spots.append(k(`div`,`spot`));r.forEach((e,t)=>{let n=this.spots.children[t];n.setAttribute(`part`,e.current===!0?`spot current`:`spot`),n.style.left=f_(j(e.time,this.range))})}worthSeeking(){let e=V(this,`live-window`,o_);if(e===0)return!0;let t=gi(this.player?.engine??null)??c_;return this.range.end-this.range.start>=e*t}point(e){let t=this.bar.rail.getBoundingClientRect();if(t.width===0||this.range.end<=this.range.start)return;let n=Math.min(1,Math.max(0,(e.clientX-t.left)/t.width));this.hover.hidden=!1,this.hover.style.left=f_(n),this.previewAt(n)}previewAt(e){let t=this.bar.rail.getBoundingClientRect();if(t.width===0||this.range.end<=this.range.start)return;this.preview.hidden=!1;let n=di(e,this.range);this.time.textContent=this.label(n);let r=this.chaptered(`titles`)?this.list[sa(this.list,n)]:void 0,i=this.player?.markers.within(n).find(e=>e.kind===`blocked`),a=i?i.label===void 0?this.word(`label-blocked`,`blocked`,`Not available`):this.pageText(i.label):r?.title??``;this.caption.hidden=a===``,this.caption.textContent=a,i?(this.image.hidden=!0,this.frameCanvas.hidden=!0):this.paintPicture(n);let o=this.bar.root.getBoundingClientRect(),s=this.preview.offsetWidth/2,c=t.left-o.left+e*t.width;this.preview.style.left=`${Math.min(o.width-s,Math.max(s,c))}px`}leave(){this.hover.hidden=!0,this.preview.hidden=!0,this.frameCanvas.hidden=!0}attach(e){let t=()=>{this.render()};this.listen(e.media,u_,t),this.listen(e.media,[`seeked`],()=>{this.flush()}),this.keep(ca(e,t)),this.listen(e,[`markerschange`,`breakschange`,`spotschange`],t),this.listen(e,[`sourcechange`],()=>{this.drag=`none`,this.stopAiming(),this.render()}),this.listen(e,[`seekkey`],t=>{let n=t;!this.previewing()||this.hidden||n.defaultPrevented||(n.preventDefault(),this.aim((this.target??e.media.currentTime)+n.detail.by*this.growth()))}),this.listen(e,[`keydown`],e=>{let t=e;if(!(this.target===null||t.defaultPrevented)){if(t.key===`Enter`&&!(t.composedPath()[0]instanceof HTMLButtonElement))this.commit();else if(i_.includes(t.key))this.cancel();else return;t.preventDefault()}}),this.render()}detach(e){cancelAnimationFrame(this.frame),this.frame=0,this.pending=null,this.drag!==`none`&&this.settle(null),this.stopAiming(),e.removeAttribute(`live`),e.removeAttribute(`seekable`),e.removeAttribute(`scrubbing`)}render(){let e=this.player;if(e===null)return;let t=e.media,n=e.engine,r=P(n),i=r!==void 0;this.range=mi(t,n),this.list=oa(t,n),this.bar.label(this.word(`label`,`seek`,`Seek`)),this.bar.range(this.range.start,this.range.end),this.paintRanges(this.buffered,li(t.buffered),`buffered-range`),this.paintRanges(this.blocked,this.blockedRanges(),`blocked-range`),this.paintBreaks(),this.paintSpots(),this.paintChapters(),this.edge.hidden=!i,r!==void 0&&r.edge!==null&&(this.edge.style.left=f_(j(r.edge,this.range)));let a=!i||this.worthSeeking();this.hidden=!a,e.toggleAttribute(`live`,i),e.toggleAttribute(`seekable`,a),!this.bar.dragging()&&this.target===null&&this.bar.set(t.currentTime,this.say(t.currentTime))}};customElements.get(`mbx-seek-bar`)===void 0&&customElements.define(`mbx-seek-bar`,m_);var h_=class extends lf{static get observedAttributes(){return[`label`,`label-back`]}constructor(){super(...uf(`settings`)),U(this.slots,`default`)}name(){return[`settings`,`Settings`]}attach(e){this.render()}render(){super.render();let{added:e}=this.compose({name:`setting`,items:[],value:``,onSelect:()=>{}});this.hidden=!e}};customElements.get(`mbx-settings-menu`)===void 0&&customElements.define(lc,h_);var g_=10;function __(e,t){let n=e?`seek-backward`:`seek-forward`;return t===5||t===10||t===15||t===30?`${n}-${t}`:n}var e1=class extends z{static get observedAttributes(){return[`seconds`,`label`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.glyph=document.createElement(`slot`),this.glyph.name=`icon`,this.button.append(this.glyph),this.button.addEventListener(`click`,()=>{this.skip()}),e.append(H(B),this.button)}seconds(){let e=Number(this.getAttribute(`seconds`)??g_);return Number.isFinite(e)?e:g_}skip(){let e=this.player?.media;if(e===void 0)return;let t=e.seekable,n=Number.isFinite(e.duration)?e.duration:t.length>0?t.end(t.length-1):e.currentTime;e.currentTime=Math.min(n,Math.max(0,e.currentTime+this.seconds()))}attach(e){this.render()}render(){let e=this.seconds(),t=e<0,n=Math.abs(e);ir(this.glyph,R(__(t,n)));let r=t?this.word(`label`,`skipBack`,`Back {seconds} seconds`):this.word(`label`,`skipForward`,`Forward {seconds} seconds`);this.button.setAttribute(`aria-label`,A(r,{seconds:n}))}};customElements.get(`mbx-skip-button`)===void 0&&customElements.define(hs,e1);var t1=`:host{flex:auto;display:block}`,n1=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`}).append(H(t1))}};customElements.get(`mbx-spacer`)===void 0&&customElements.define(`mbx-spacer`,n1);var r1=[.5,.75,1,1.25,1.5,2],i1=class extends lf{static get observedAttributes(){return[`rates`,`label`,`label-normal`,`label-back`]}constructor(){super(...uf(`playback-speed`)),this.value=k(`span`,`value`),this.menu.button.append(this.value),this.leaves=`device`,U(this.slots,`default`)}name(){return[`speed`,`Playback speed`]}rates(){let e=this.getAttribute(`rates`);if(e===null)return r1;let t=e.split(/\s+/).map(Number).filter(e=>Number.isFinite(e)&&e>0);return t.length===0?r1:t}attach(e){this.listen(e.media,[`ratechange`],()=>{this.render()}),this.render()}render(){super.render();let e=this.player?.media;if(e===void 0)return;let t=this.word(`label-normal`,`speedNormal`,`Normal`),n=this.rates().map(e=>[String(e),e===1?t:`${e}×`]),r=String(e.playbackRate);n.some(([e])=>e===r)||n.push([r,`${r}×`]),this.value.textContent=n.find(([e])=>e===r)?.[1]??``,this.compose({name:`rate`,items:n,value:r,onSelect:t=>{e.playbackRate=Number(t)}})}};customElements.get(`mbx-speed-menu`)===void 0&&customElements.define(tc,i1);var a1=`:host{pointer-events:none;width:2.75em;height:2.75em;color:var(--mbx-text);filter:drop-shadow(0 1px 3px #00000080);margin:-1.375em 0 0 -1.375em;display:none;position:absolute;top:50%;left:50%}:host([waiting]){display:block}:host([hidden]){display:none}[part~=ring]{box-sizing:border-box;border:3px solid #ffffff38;border-top-color:currentColor;border-radius:50%;width:100%;height:100%;animation:.8s linear infinite mbx-turn}[part~=ring][hidden],slot[hidden]{display:none}::slotted(*){width:100%;height:100%}@keyframes mbx-turn{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){[part~=ring]{animation:none}}`,o1=[`waiting`,`playing`,`canplay`,`emptied`,`play`,`pause`],s1=class extends z{static get observedAttributes(){return[`label`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.ring=document.createElement(`div`),this.ring.setAttribute(`part`,`ring`),this.slot_=document.createElement(`slot`),this.slot_.name=`icon`,this.slot_.addEventListener(`slotchange`,()=>{this.ring.hidden=this.slot_.assignedNodes().length>0}),e.append(H(a1),this.ring,this.slot_)}connectedCallback(){this.hasAttribute(`role`)||this.setAttribute(`role`,`status`),super.connectedCallback()}attach(e){let t=e.media;this.listen(t,o1,()=>{this.render()}),this.observe(e,fd,()=>{this.render()}),this.render()}detach(){this.removeAttribute(`waiting`)}render(){let e=this.player;e!==null&&(this.setAttribute(`aria-label`,this.word(`label`,`loading`,`Loading`)),this.toggleAttribute(`waiting`,e.hasAttribute(`waiting`)&&!pd(e)))}};customElements.get(`mbx-spinner`)===void 0&&customElements.define(`mbx-spinner`,s1);var c1=[`play`,`replay`],l1=B+`:host{--mbx-tooltip:none;top:var(--mbx-start-top,50%);margin:-2.5em 0 0 -2.5em;position:absolute;left:50%}[part~=button]{z-index:0;width:5em;height:5em;color:var(--mbx-text);background:0 0;border:0;transition:color .15s;position:relative}[part~=button]:before{content:"";display:var(--mbx-start-plate,block);z-index:-1;background:var(--mbx-surface);opacity:.88;clip-path:polygon(0 0,79% 0,100% 21%,100% 100%,21% 100%,0 79%);transition:opacity .15s,background .15s;position:absolute;top:0;bottom:0;left:0;right:0}[part~=button]:hover{color:var(--mbx-surface)}[part~=button]:hover:before{background:var(--mbx-accent);opacity:1}:host([cramped]){display:none}[part~=icon],::slotted(*){width:3em;height:3em}slot[name=icon-play]>[part~=icon]{margin-left:.125em}@media (prefers-reduced-motion:reduce){[part~=button],[part~=button]:before{transition:none}}`,u1=class extends z{static get observedAttributes(){return[`label-play`,`label-replay`]}constructor(){super(),this.failed=!1,this.resizer=null;let e=this.attachShadow({mode:`open`});this.button=document.createElement(`button`),this.button.type=`button`,this.button.setAttribute(`part`,`button`),this.slots=dd(c1,R);for(let e of c1)this.button.append(this.slots[e]);this.button.addEventListener(`click`,()=>{var e;(e=this.player)==null||e.media.play().catch(()=>void 0)}),e.append(H(l1),this.button)}attach(e){let t=e.media;this.listen(t,[`play`,`pause`,`ended`,`waiting`,`canplay`],()=>{this.render()}),this.listen(t,[`playing`,`loadstart`],()=>{this.failed=!1,this.render()}),this.listen(e,[`sourcechange`],()=>{this.failed=!1,this.render()}),this.observe(e,fd,()=>{this.render()});let n=e=>{e.detail.fatal&&(this.failed=!0,this.render())};if(e.addEventListener(`error`,n),this.keep(()=>{e.removeEventListener(`error`,n)}),this.failed=e.error!==null,typeof ResizeObserver<`u`){this.resizer=new ResizeObserver(()=>{this.fit(e)}),this.resizer.observe(e);let t=e.querySelector(`mbx-control-bar`);t!==null&&this.resizer.observe(t)}this.fit(e),this.render()}detach(){var e;(e=this.resizer)==null||e.disconnect(),this.resizer=null,this.removeAttribute(`cramped`),this.style.removeProperty(`--mbx-start-top`)}fit(e){let t=e.querySelector(`mbx-control-bar`);if(t===null){this.removeAttribute(`cramped`),this.style.removeProperty(`--mbx-start-top`);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=r.top+(Number.parseFloat(getComputedStyle(t).paddingTop)||0);this.style.setProperty(`--mbx-start-top`,`${(n.height+i-n.top)/4}px`);let a=this.hidden,o=this.hasAttribute(`cramped`);this.hidden=!1,this.removeAttribute(`cramped`);let s=this.button.getBoundingClientRect().bottom>r.top;this.hidden=a,this.toggleAttribute(`cramped`,s),s!==o&&this.render()}render(){let e=this.player?.media;if(e===void 0)return;let t=e.ended?`replay`:`play`;U(this.slots,t),this.button.setAttribute(`aria-label`,t===`play`?this.word(`label-play`,`play`,`Play`):this.word(`label-replay`,`replay`,`Replay`));let n=this.player;this.hidden=this.failed||n!==null&&!pd(n)}};customElements.get(`mbx-start-button`)===void 0&&customElements.define(`mbx-start-button`,u1);var d1=`off`,f1=`subtitle-size`,p1=`subtitle-background`,m1=[[`small`,`sizeSmall`,`Small`],[`medium`,`sizeMedium`,`Medium`],[`large`,`sizeLarge`,`Large`],[`xlarge`,`sizeExtraLarge`,`Extra large`]],h1=[[`none`,`backgroundNone`,`None`],[`dark`,`backgroundDark`,`Dark`],[`solid`,`backgroundSolid`,`Solid`]],g1=[`off`,`on`],_1=class extends lf{static get observedAttributes(){return[`label`,`label-back`,`label-off`,`label-track`,`label-settings`,`label-size`,`label-background`,`label-sdh`,`label-cc`,...m1.map(([e])=>`label-${e}`),...h1.map(([e])=>`label-${e}`)]}constructor(){super(g1,e=>R(e===`on`?`subtitles-on`:`subtitles`)),this.leaves=`remote`,this.engine=null,U(this.slots,`off`)}name(){return[`subtitles`,`Subtitles`]}looks(e,t,n,r,i,a,o,s){let c=e.getAttribute(t),l=c!==null&&a.some(([e])=>e===c)?c:o,u=this.word(`label-${n}`,r,i),d=a.map(([e,t,n])=>[e,this.word(`label-${e}`,t,n)]);return{name:n,label:u,glyph:()=>R(s),detail:d.find(([e])=>e===l)?.[1]??``,entries:[{name:n,label:u,hideLabel:!0,items:d,value:l,onSelect:n=>{e.setAttribute(t,n),this.render()}}]}}attach(e){this.follow(e,t=>{this.engine=t,this.render();let n=()=>{this.render()};return t===null?_d(e.media,`textTracks`,n):ff(t,n)})}native(e){let t=this.word(`label-sdh`,`sdh`,`SDH`),n=e.map((e,n)=>[String(n),e.label,e.language,e.kind===`captions`?[t]:[],[]]),r=e.findIndex(e=>e.mode===`showing`);return[n,r===-1?null:String(r)]}render(){super.render();let e=this.engine,t=this.player,n=e===null&&t!==null?gd(t,`textTracks`)?.filter(e=>e.kind===`subtitles`||e.kind===`captions`):void 0;if(t===null||e===null&&n===void 0){this.hidden=!0;return}let r=this.word(`label-cc`,`closedCaptions`,`CC`),i=this.word(`label-sdh`,`sdh`,`SDH`),[a,o]=n===void 0?df(e,`text`,e=>[...e.instreamId===void 0?[]:[r],...p(e)?[i]:[]],e=>e.forced!==!0):this.native(n),s=this.word(`label-track`,`track`,`Track`),c=[[d1,this.word(`label-off`,`subtitlesOff`,`Off`)],...ao(a,s,t.locale||void 0)],l=t=>{if(n!==void 0){for(let e of n)e.mode=`disabled`;let e=n[Number(t)];e!==void 0&&(e.mode=`showing`)}else t===d1?e?.tracks.deselect(`text`):e?.tracks.select(t)},{added:u,active:d}=this.compose({name:`track`,label:s,hideLabel:!0,items:c,badgeGlyphs:{[r]:()=>R(`closed-captions`),[i]:()=>R(`sdh`)},value:o??d1,onSelect:e=>{l(e),this.render()}},[{name:`settings`,label:this.word(`label-settings`,`subtitleSettings`,`Settings`),entries:[this.looks(t,f1,`size`,`subtitleSize`,`Size`,m1,`medium`,`text-size`),this.looks(t,p1,`background`,`subtitleBackground`,`Background`,h1,`dark`,`text-background`)]}],{at:1,off:()=>{l(d1)}});U(this.slots,o===null&&!d?`off`:`on`),this.hidden=a.length===0&&!u}};customElements.get(`mbx-subtitles-menu`)===void 0&&customElements.define(ac,_1);var e0=`:host{padding:4.5em calc(var(--mbx-pad) + .5em) calc(var(--mbx-bar-rows,0px) + .75em);color:var(--mbx-text);font:400 1em / 1.35 var(--mbx-font);text-shadow:0 1px 2px #0006;pointer-events:none;background:linear-gradient(#0000,#0000004d 55%,#0000008c);align-items:flex-end;display:flex;position:absolute;bottom:0;left:0;right:0}:host([playing]),:host([empty]),:host([hidden]){display:none}[part~=artwork]{border-radius:var(--mbx-radius);object-fit:cover;flex:none;width:auto;max-width:8em;height:4.5em;margin-right:.875em;box-shadow:0 0 0 1px #ffffff24}[part~=artwork][hidden]{display:none}[part~=text]{flex-direction:column;min-width:0;max-width:60ch;font-size:.875em;display:flex}[part~=text]>:not([hidden])~:not([hidden]){margin-top:.1429em}[part~=heading]{letter-spacing:-.01em;white-space:nowrap;text-overflow:ellipsis;font-size:1.4286em;font-weight:600;line-height:1.2;overflow:hidden}[part~=subheading]{color:#ffffffc7;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}[part~=heading]:empty,[part~=subheading]:empty{display:none}:host([artwork]) [part~=heading]:not(:empty){white-space:normal;-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box}:host([artwork][subheading]) [part~=heading]:not(:empty){-webkit-line-clamp:2}:host([layout=compact]){padding:.75em calc(var(--mbx-pad) + .5em) 2.5em;background:linear-gradient(#0000008c,#0000);align-items:flex-start;top:0;bottom:auto}:host([layout=compact]:not([full])) [part~=artwork],:host([layout=compact]:not([full])) [part~=subheading]{display:none}:host([layout=compact]:not([full])) [part~=text] [part~=heading]:not(:empty){white-space:nowrap;font-size:1.1429em;display:block}`,t0=class extends z{static get observedAttributes(){return[`heading`,`subheading`,`artwork`]}constructor(){super(),this.resizer=null;let e=this.attachShadow({mode:`open`});this.artwork=k(`img`,`artwork`),this.artwork.alt=``,this.artwork.hidden=!0;let t=k(`div`,`text`);this.heading=k(`div`,`heading`),this.subheading=k(`div`,`subheading`),t.append(this.heading,this.subheading),e.append(H(e0),this.artwork,t)}attach(e){if(this.listen(e.media,[`play`,`pause`,`ended`,`emptied`],()=>{this.state(e)}),this.observe(e,fd,()=>{this.state(e)}),this.listen(e,[`programmechange`],()=>{this.render()}),typeof ResizeObserver<`u`){this.resizer=new ResizeObserver(()=>{this.fit(e)}),this.resizer.observe(e);let t=e.querySelector(`mbx-control-bar`);t!==null&&this.resizer.observe(t)}this.fit(e),this.state(e),this.render()}detach(){var e;(e=this.resizer)==null||e.disconnect(),this.resizer=null,this.removeAttribute(`playing`),this.style.removeProperty(`--mbx-bar-rows`)}state(e){this.toggleAttribute(`playing`,!pd(e))}fit(e){let t=e.querySelector(`mbx-control-bar`),n=0;if(t!==null){let e=Number.parseFloat(getComputedStyle(t).paddingTop)||0;n=Math.max(0,t.getBoundingClientRect().height-e)}this.style.setProperty(`--mbx-bar-rows`,`${n}px`)}render(){var e;let t=(e=this.player)==null||(e=e.programme)==null?void 0:e.metadata,n=this.getAttribute(`heading`)??t?.title??``,r=this.getAttribute(`subheading`)??t?.subtitle??``,i=this.getAttribute(`artwork`);this.heading.textContent=n,this.subheading.textContent=r,i===null?(this.artwork.removeAttribute(`src`),this.artwork.hidden=!0):(this.artwork.src=i,this.artwork.hidden=!1),this.toggleAttribute(`empty`,n===``&&r===``&&i===null)}};customElements.get(`mbx-title`)===void 0&&customElements.define(`mbx-title`,t0);var n0={main:[`videoMain`,`Main`],alternative:[`videoAlternative`,`Alternative`],sign:[`videoSign`,`Sign language`],captions:[`videoCaptions`,`Captions`],subtitles:[`videoSubtitles`,`Subtitles`],commentary:[`videoCommentary`,`Commentary`]},r0=`source:`,i0=class extends lf{static get observedAttributes(){return[`label`,`label-back`,`label-track`,...Object.keys(n0).map(e=>`label-${e}`)]}constructor(){super(...uf(`video`)),this.leaves=`device`,this.engine=null,U(this.slots,`default`)}name(){return[`video`,`Video`]}attach(e){this.listen(e,[`videosourcechange`],()=>{this.render()}),this.follow(e,t=>{this.engine=t,this.render();let n=()=>{this.render()};return t===null?_d(e.media,`videoTracks`,n):ff(t,n)})}kindName(e){let t=e===``?`main`:e,n=n0[t];return n===void 0?this.getAttribute(`label-${t}`)??void 0:this.word(`label-${t}`,...n)}tracks(e){let t=e.tracks.active(`video`)?.id??null,n=new Map;for(let r of e.tracks.available){if(r.contentType!==`video`||r.role===`trick`||!e.tracks.selectable(r.id))continue;let i=[m(r),r.lang,r.name].join(`|`);(n.get(i)===void 0||r.id===t)&&n.set(i,r)}let r=[...n.values()].map(e=>[e.id,e.name??this.kindName(m(e)),e.lang,[],[]]);return[r,r.some(([e])=>e===t)?t:null]}native(e){let t=e.map((e,t)=>[String(t),e.label||this.kindName(e.kind),e.language,[],[]]),n=e.findIndex(e=>e.selected);return[t,n===-1?null:String(n)]}sources(e){return e.map((e,t)=>[`${r0}${t}`,e.label??this.kindName(e.kind),e.language,[],[]])}render(){super.render();let e=this.player;if(e===null){this.hidden=!0;return}let t=this.engine,n=e.videoSources,r=e.videoSource,i=t===null?gd(e,`videoTracks`):void 0,[a,o]=r===null?i===void 0?t===null?[[],null]:this.tracks(t):this.native(i):[[[r0,this.kindName(`main`),void 0,[],[]]],null],s=[...a,...this.sources(n)],c=r===null?o:`${r0}${n.indexOf(r)}`,l=ao(s,this.word(`label-track`,`track`,`Track`),e.locale||void 0),{added:u}=this.compose({name:`track`,items:l,value:c??``,onSelect:r=>{if(r===r0)e.selectVideoSource(null);else if(r.startsWith(r0)){let t=n[Number(r.slice(7))];t!==void 0&&e.selectVideoSource(t)}else if(i!==void 0){let e=i[Number(r)];e!==void 0&&(e.selected=!0)}else t?.tracks.select(r);this.render()}});this.hidden=l.length<2&&!u}};customElements.get(`mbx-video-menu`)===void 0&&customElements.define(ic,i0);var a0=`:host{flex:none;width:5em}:host([orientation=vertical]){width:2.5em;height:6em}:host([orientation=vertical]) [part~=slider]{height:100%}:host([orientation=vertical]) [part~=rail]{top:.5em;bottom:.5em;left:0;right:0}:host([orientation=vertical]) [part~=track]{width:.25em;height:auto;top:0;bottom:0;left:50%;right:auto;transform:translate(-50%)}:host([orientation=vertical]) [part~=fill]{top:auto;right:0}:host([orientation=vertical]) [part~=thumb]{margin:0 0 -.375em -.375em;top:auto;left:50%}`,o0=.05,s0=.2,c0=class extends z{static get observedAttributes(){return[`label`,`orientation`]}constructor(){super();let e=this.attachShadow({mode:`open`});this.bar=hg({step:()=>V(this,`step`,o0),page:()=>V(this,`page`,s0),onInput:e=>{let t=this.player?.media;t!==void 0&&(t.volume=e,e>0&&(t.muted=!1))},onDrag:e=>{this.toggleAttribute(`dragging`,e)}}),this.bar.range(0,1),e.append(H(cd+a0),this.bar.root)}attach(e){this.listen(e.media,[`volumechange`,`emptied`],()=>{this.render()}),this.render()}render(){let e=this.player?.media;if(e===void 0)return;this.bar.vertical(this.getAttribute(`orientation`)===`vertical`),this.bar.label(this.word(`label`,`volume`,`Volume`));let t=e.muted?0:e.volume;this.bar.set(t,`${Math.round(t*100)}%`)}};customElements.get(`mbx-volume-slider`)===void 0&&customElements.define(ms,c0);var l0=`:host{align-items:center;display:inline-flex;position:relative}:host([hidden]){display:none}::slotted(mbx-volume-slider){opacity:0;width:0;transition:width .2s,opacity .2s;overflow:hidden}::slotted(mbx-volume-slider[collapsed]){display:none}::slotted(mbx-volume-slider[orientation=vertical]){z-index:2;bottom:calc(100% + var(--mbx-volume-gap,0px));background:var(--mbx-surface);border-radius:var(--mbx-radius);max-width:100%;transition-property:opacity;position:absolute;left:0}:host(:hover) ::slotted(mbx-volume-slider),:host(:focus-within:not([pointer])) ::slotted(mbx-volume-slider),:host([touch]) ::slotted(mbx-volume-slider[orientation=vertical]){opacity:1;width:5em}[part~=gap]{display:none}:host([vertical]) [part~=gap]{z-index:2;width:100%;height:var(--mbx-volume-gap,0px);pointer-events:none;display:block;position:absolute;bottom:100%;left:0}:host([vertical]:hover) [part~=gap],:host([vertical][touch]) [part~=gap]{pointer-events:auto}:host([vertical]){--mbx-tooltip:none}@media (prefers-reduced-motion:reduce){::slotted(mbx-volume-slider){transition:none}}`,u0=8,d0=class extends z{constructor(){super(),this.gap=k(`div`,`gap`),this.attachShadow({mode:`open`}).append(H(l0),document.createElement(`slot`),this.gap)}connectedCallback(){this.childElementCount===0&&this.append(document.createElement(ps),document.createElement(ms)),super.connectedCallback()}attach(e){this.listen(this,[`pointerdown`],e=>{this.toggleAttribute(`pointer`,!0),this.toggleAttribute(`touch`,e.pointerType===`touch`)}),this.listen(this,[`keydown`,`focusout`],()=>{this.removeAttribute(`pointer`)}),this.listen(document,[`pointerdown`],e=>{e.composedPath().includes(this)||this.removeAttribute(`touch`)});let t=()=>{let t=this.querySelector(ms),n=t?.getAttribute(`orientation`)===`vertical`;if(this.toggleAttribute(`vertical`,n),t===null)return;let r=this.hasAttribute(`outside`)?0:e.getBoundingClientRect().top,i=this.gap.getBoundingClientRect().height;t.style.maxHeight=n?`${Math.max(0,this.getBoundingClientRect().top-i-r-u0)}px`:``};this.listen(this,[`pointerenter`,`focusin`],t),t()}detach(){for(let e of[`pointer`,`vertical`,`touch`])this.removeAttribute(e)}};customElements.get(`mbx-volume`)===void 0&&customElements.define(sc,d0);function f0(e,...t){for(;e.firstChild!==null;)e.firstChild.remove();e.append(...t)}function W(e){return!Number.isFinite(e)||e<=0?`0 bps`:e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)} Mbps`:e>=1e3?`${Math.round(e/1e3)} kbps`:`${Math.round(e)} bps`}function G(e){if(!Number.isFinite(e))return`–`;let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>e<10?`0${e}`:`${e}`;return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`}function p0(e,t=1){return e==null||!Number.isFinite(e)?`–`:e.toFixed(t)}function m0(e,t){return t>0?`${(e/t*100).toFixed(2)}%`:`0%`}function h0(e){return e.length===0?`none`:e.map(e=>`${e.start.toFixed(1)}–${e.end.toFixed(1)}`).join(`, `)}function g0(e){return e===null?`–`:e.height===void 0?W(e.bitrate):`${e.height}p, ${W(e.bitrate)}`}var _0=[`buffer`,`throughput`,`stalls`,`frames`,`switches`];function ev(e,t){let n=e/Math.max(t,1),r=10**Math.floor(Math.log10(Math.max(n,1e-9)));for(let e of[1,2,5,10])if(n<=e*r)return e*r;return 10*r}function tv(e,t){let n=document.createElement(`canvas`).getContext(`2d`);if(n===null)return e;n.fillStyle=e;let r=n.fillStyle;return/^#[0-9a-f]{6}$/i.test(r)?`rgba(${Number.parseInt(r.slice(1,3),16)}, ${Number.parseInt(r.slice(3,5),16)}, ${Number.parseInt(r.slice(5,7),16)}, ${t})`:e}function nv(e,t,n){function r(){let t=e.getContext(`2d`);if(t===null)return null;let n=window.devicePixelRatio||1,r=e.clientWidth,i=e.clientHeight;if(r===0||i===0)return null;let a=Math.round(r*n),o=Math.round(i*n);return(e.width!==a||e.height!==o)&&(e.width=a,e.height=o),t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,r,i),t.font=`10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,{ctx:t,w:r,h:i,left:44,right:r-8,top:8,bottom:i-18}}function i(e,t,n,r){let i=r=>e.left+(r-t)/(n-t)*(e.right-e.left),a=(n-t)/1e3,o=ev(a,6);e.ctx.strokeStyle=tv(r.muted,.25),e.ctx.fillStyle=r.muted,e.ctx.textAlign=`center`,e.ctx.textBaseline=`top`;for(let t=0;t<=a;t+=o){let r=i(n-t*1e3);e.ctx.beginPath(),e.ctx.moveTo(r,e.top),e.ctx.lineTo(r,e.bottom),e.ctx.stroke();let a=t===0?`now`:t<60?`-${t}s`:`-${G(t)}`;e.ctx.fillText(a,r,e.bottom+3)}return i}function a(e,t,n,r){let i=n=>e.bottom-n/t*(e.bottom-e.top),a=ev(t,4);e.ctx.strokeStyle=tv(r.muted,.25),e.ctx.fillStyle=r.muted,e.ctx.textAlign=`right`,e.ctx.textBaseline=`middle`;for(let r=0;r<=t;r+=a){let t=i(r);e.ctx.beginPath(),e.ctx.moveTo(e.left,t),e.ctx.lineTo(e.right,t),e.ctx.stroke(),e.ctx.fillText(n(r),e.left-4,t)}return i}function o(e,t,n,r={}){if(t.length===0)return;e.ctx.save(),e.ctx.strokeStyle=n,e.ctx.lineWidth=r.width??2,e.ctx.setLineDash(r.dashed===!0?[4,4]:[]),e.ctx.beginPath();let i;for(let n of t)i===void 0?e.ctx.moveTo(n[0],n[1]):(r.step===!0&&e.ctx.lineTo(n[0],i[1]),e.ctx.lineTo(n[0],n[1])),i=n;e.ctx.stroke(),e.ctx.restore()}function s(e,t,n,r,i=2.5){e.ctx.fillStyle=r,e.ctx.beginPath(),e.ctx.arc(t,n,i,0,Math.PI*2),e.ctx.fill()}function c(e,t,n,r){e.ctx.save(),e.ctx.strokeStyle=n,e.ctx.lineWidth=1,e.ctx.setLineDash([2,3]),e.ctx.beginPath(),e.ctx.moveTo(t,e.top),e.ctx.lineTo(t,e.bottom),e.ctx.stroke(),e.ctx.restore(),e.ctx.fillStyle=n,e.ctx.textAlign=`center`,e.ctx.textBaseline=`top`,e.ctx.fillText(r,t,e.top)}function l(e){f0(t);for(let[n,r]of e){let e=document.createElement(`span`);e.setAttribute(`part`,`legend-item`);let i=document.createElement(`span`);i.setAttribute(`part`,`swatch`),i.style.background=r,e.append(i,n),t.append(e)}}function u(e,t){let n=e.findIndex(e=>e.t>=t);return n<0?e.length>0?[e[e.length-1]]:[]:e.slice(Math.max(0,n-1))}function d(e){return e?.quality.renditions??[]}function f(e,t){var r;let{video:i,engine:a,palette:o}=t,s=a?.stats.snapshot()??null,u=(s==null||(r=s.presentation)==null?void 0:r.duration)??i.duration,f=s?.live??null,p=i.currentTime,m=0,h=Number.isFinite(u)&&u>0?u:Math.max(p+10,10);f===null?h>600&&(m=Math.max(0,p-60),h=p+180):(m=f.span.start,h=Math.max(f.span.end,p+10));let g=t=>e.left+(t-m)/(h-m)*(e.right-e.left),_=s===null?[{label:`video`,ranges:Array.from({length:i.buffered.length},(e,t)=>({start:i.buffered.start(t),end:i.buffered.end(t)}))}]:[...s.buffers.entries()].map(([e,t])=>({label:e.replace(`sb:`,``),ranges:t.ranges}));_.length===0&&_.push({label:`video`,ranges:[]});let v=d(a),y=Math.min(34,(e.bottom-e.top-8*(_.length-1))/_.length);e.ctx.textAlign=`left`,e.ctx.textBaseline=`middle`,_.forEach((t,n)=>{let r=e.top+n*(y+8);if(e.ctx.fillStyle=tv(o.muted,.15),e.ctx.fillRect(e.left,r,e.right-e.left,y),s!==null)for(let[t,n]of s.quality.appendLog){let i=v.findIndex(e=>e.id===n);e.ctx.fillStyle=tv(o.series[Math.max(0,i)%o.series.length]??o.accent,.3),e.ctx.fillRect(g(t.start),r,Math.max(1,g(t.end)-g(t.start)),y)}e.ctx.fillStyle=o.ink;for(let n of t.ranges)e.ctx.fillRect(g(n.start),r+y-4,Math.max(1,g(n.end)-g(n.start)),3);e.ctx.fillStyle=o.muted,e.ctx.fillText(t.label,e.left+4,r+y/2)}),f!==null&&c(e,g(f.edge),o.warn,`edge`),e.ctx.fillStyle=o.accent,e.ctx.fillRect(g(p)-1,e.top,2,e.bottom-e.top),e.ctx.fillStyle=o.muted,e.ctx.textAlign=`left`,e.ctx.textBaseline=`top`,e.ctx.fillText(G(m),e.left,e.bottom+3),e.ctx.textAlign=`right`,e.ctx.fillText(G(h),e.right,e.bottom+3),l([...v.map((e,t)=>[e.height===void 0?W(e.bitrate):`${e.height}p`,o.series[t%o.series.length]??o.accent]),[`buffered`,o.ink],[`playhead`,o.accent]]);let b=t.samples[t.samples.length-1]?.ahead??0;n.textContent=`${G(p)} of ${G(h)}, ${b.toFixed(1)}s buffered ahead${f===null?``:`, window ${G(f.span.start)} to ${G(f.span.end)}`}`}function p(e,t,r,c){let d=t.palette,f=u(t.samples,r),p=t.marks.filter(e=>e.kind===`segment`&&e.t>=r),m=a(e,Math.max(1e6,...f.map(e=>Math.max(e.slow,e.fast,e.playingBitrate)),...p.map(e=>e.value))*1.15,e=>(e/1e6).toFixed(e>=1e7?0:1),d),h=i(e,r,c,d);for(let t of p){let n=t.trackId?.startsWith(`aud`)===!0||t.trackId?.includes(`audio`)===!0;s(e,h(t.t),m(t.value),(n?d.series[4]:d.series[0])??d.accent)}o(e,f.map(e=>[h(e.t),m(e.slow)]),d.series[1]??d.accent),o(e,f.map(e=>[h(e.t),m(e.fast)]),d.series[2]??d.accent,{dashed:!0}),o(e,f.map(e=>[h(e.t),m(e.playingBitrate)]),d.muted,{step:!0,width:1.5}),l([[`video segment`,d.series[0]??d.accent],[`audio segment`,d.series[4]??d.accent],[`slow estimate`,d.series[1]??d.accent],[`fast estimate`,d.series[2]??d.accent],[`playing bitrate`,d.muted]]);let g=f[f.length-1];n.textContent=g===void 0?`Mbps`:`Mbps. Now: slow ${W(g.slow)}, fast ${W(g.fast)}, playing ${W(g.playingBitrate)}`}function m(e,t,r,s){let d=t.palette,f=u(t.samples,r),p=a(e,Math.max(5,...f.map(e=>e.ahead))*1.15,e=>`${e.toFixed(0)}s`,d),m=i(e,r,s,d);e.ctx.fillStyle=tv(d.series[3]??d.accent,.25);let h=null;for(let[t,n]of f.entries()){n.stalled&&h===null&&(h=n.t);let r=t===f.length-1;(!n.stalled||r)&&h!==null&&(e.ctx.fillRect(m(h),e.top,Math.max(2,m(n.t)-m(h)),e.bottom-e.top),h=null)}o(e,f.map(e=>[m(e.t),p(e.ahead)]),d.series[0]??d.accent);for(let n of t.marks)n.t<r||n.kind===`segment`||n.kind===`switch`||(n.kind===`stall`?c(e,m(n.t),d.accent,`!`):n.kind===`seek`?c(e,m(n.t),d.muted,`>`):c(e,m(n.t),d.warn,n.kind.charAt(0).toUpperCase()));l([[`buffered ahead`,d.series[0]??d.accent],[`stalled`,d.series[3]??d.accent],[`! stall`,d.accent],[`> seek`,d.muted],[`N F S G recovery`,d.warn]]);let g=t.counters,_=f[f.length-1]?.stalled===!0?`, stalled now`:``;n.textContent=`${g.stalls} stalls, ${g.stalledSeconds.toFixed(1)}s stalled in total${_}`}function h(e,t,r,s){let c=t.palette,d=u(t.samples,r),f=d.map((e,t)=>{let n=d[t-1],r=n===void 0?.5:Math.max((e.t-n.t)/1e3,.05);return e.decoded/r}),p=a(e,Math.max(30,...f)*1.15,e=>e.toFixed(0),c),m=i(e,r,s,c),h=Math.max(1,...d.map(e=>e.dropped));e.ctx.fillStyle=c.accent;for(let t of d){if(t.dropped===0)continue;let n=t.dropped/h*(e.bottom-e.top)*.6;e.ctx.fillRect(m(t.t)-1.5,e.bottom-n,3,n)}o(e,d.map((e,t)=>[m(e.t),p(f[t]??0)]),c.series[0]??c.accent),l([[`decoded per second`,c.series[0]??c.accent],[`dropped, relative`,c.accent]]);let g=t.counters,_=g.decoded>0?(g.dropped/g.decoded*100).toFixed(2):`0.00`;n.textContent=`${g.decoded} decoded, ${g.dropped} dropped (${_}%) this session`}function g(e,t,r,a){let s=t.palette,f=u(t.samples,r),p=d(t.engine),m=p.some(e=>e.height!==void 0),h=p.map(e=>m?e.height??0:e.bitrate),g=Math.max(1,...h,...f.map(e=>m?e.playingHeight:e.playingBitrate))*1.15,_=t=>e.bottom-t/g*(e.bottom-e.top);e.ctx.strokeStyle=tv(s.muted,.25),e.ctx.fillStyle=s.muted,e.ctx.textAlign=`right`,e.ctx.textBaseline=`middle`;for(let t of h){let n=_(t);e.ctx.beginPath(),e.ctx.moveTo(e.left,n),e.ctx.lineTo(e.right,n),e.ctx.stroke(),e.ctx.fillText(m?`${t}p`:W(t),e.left-4,n)}let v=i(e,r,a,s);o(e,f.map(e=>[v(e.t),_(m?e.playingHeight:e.playingBitrate)]),s.series[0]??s.accent,{step:!0});for(let n of t.marks)n.kind===`switch`&&n.t>=r&&c(e,v(n.t),s.warn,`S`);l([[`playing`,s.series[0]??s.accent],[`S switch`,s.warn]]);let y=f[f.length-1],b=y===void 0||y.playingId===null?`–`:m?`${y.playingHeight}p`:W(y.playingBitrate);n.textContent=`${t.counters.switches} switches this session, now ${b}`}return{draw(e){let t=r();if(t===null)return;if(e.engine===null&&(e.tab===`throughput`||e.tab===`switches`)){l([]),n.textContent=`A native session: the browser holds this, and says nothing.`;return}let i=performance.now(),a=i-e.window*1e3;switch(e.tab){case`buffer`:f(t,e);break;case`throughput`:p(t,e,a,i);break;case`stalls`:m(t,e,a,i);break;case`frames`:h(t,e,a,i);break;case`switches`:g(t,e,a,i)}}}}var rv=`mattebox-player`;function iv(e){let t=e.parentNode;return t===null?e instanceof ShadowRoot?e.host:null:t}function av(e){for(let t=e;t!==null;t=iv(t))if(t instanceof HTMLElement&&(t.localName===rv||t.localName.includes(`-`)&&t.hasAttribute(`for`)))return t;return null}function ov(e,t){let n=e.getRootNode();for(;;){let e=`getElementById`in n?n.getElementById(t):null;if(e!==null)return e.localName===rv?e:null;if(!(n instanceof ShadowRoot))return null;n=n.host.getRootNode()}}function sv(e,t){let n=null,r=null,i=0,a=new MutationObserver(()=>{s()}),o=t=>{if(t!==r&&(r=t,a.disconnect(),a.observe(e,{attributes:!0,attributeFilter:[`for`]}),t))for(let t=e.getRootNode();a.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`id`,`for`]}),t instanceof ShadowRoot;t=t.host.getRootNode());},s=()=>{let r=av(e),a=r!==null&&r.localName===rv;o(!a);let s=a||r===null?r:ov(r,r.getAttribute(`for`)??``),c=r!==null&&!a;for(let t=e;t!==null&&c;t=iv(t))c=t!==s;if(e.toggleAttribute(`outside`,c),s===n||(n!==null&&t(null,!1),n=s,i+=1,s===null))return;let l=i,u=()=>{l===i&&(customElements.upgrade(s),`media`in s&&t(s,c))};`media`in s?u():customElements.whenDefined(rv).then(u)};return s(),()=>{i+=1,a.disconnect(),e.removeAttribute(`outside`)}}var cv=`M16 4.5A11.5 11.5 0 1 0 16 27.5A11.5 11.5 0 1 0 16 4.5zM16 7A9 9 0 1 1 16 25A9 9 0 1 1 16 7zM14.75 14h2.5v8.5h-2.5zM14.75 9.5h2.5v2.5h-2.5z`,lv=`http://www.w3.org/2000/svg`;function uv(){let e=document.createElementNS(lv,`svg`);e.setAttribute(`viewBox`,`0 0 32 32`),e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`part`,`icon`);let t=document.createElementNS(lv,`path`);return t.setAttribute(`fill-rule`,`evenodd`),t.setAttribute(`d`,cv),e.append(t),e}function dv(e){return(e.trackers?.list??[]).map(e=>({name:e.name,session:e.session??null,device:e.device??null}))}function fv(e){return Array.from({length:e.length},(t,n)=>({start:e.start(n),end:e.end(n)}))}function pv(e){let t=e.getVideoPlaybackQuality?.call(e);return{currentTime:e.currentTime,duration:e.duration,paused:e.paused,ended:e.ended,seeking:e.seeking,readyState:e.readyState,networkState:e.networkState,playbackRate:e.playbackRate,volume:e.volume,muted:e.muted,videoWidth:e.videoWidth,videoHeight:e.videoHeight,buffered:fv(e.buffered),seekable:fv(e.seekable),frames:t===void 0?null:{decoded:t.totalVideoFrames,dropped:t.droppedVideoFrames},mediaError:e.error===null?null:{code:e.error.code,message:e.error.message}}}function mv(e){let t=e.stats.snapshot(),n=e,r=e.error;return{phase:t.lifecycle.phase,capabilities:[...e.capabilities()],throughput:{slow:t.stats.throughputEwma,fast:t.stats.throughputFastEwma},bufferGoal:t.scheduling.bufferGoal,buffers:[...t.buffers.entries()].map(([e,t])=>({id:e,codecs:t.codecs,ranges:t.ranges.map(e=>({start:e.start,end:e.end}))})),inflight:[...t.scheduling.inflight.values()].map(e=>({trackId:e.trackId,seq:e.seq,url:e.url})),live:t.live===null?null:{start:t.live.span.start,end:t.live.span.end,edge:t.live.edge,latency:n.live?.latency??null},tracks:{active:Object.fromEntries([`video`,`audio`,`text`].map(t=>[t,e.tracks.active(t)?.id??null])),available:e.tracks.available.map(e=>({id:e.id,contentType:e.contentType,mimeType:e.mimeType,lang:e.lang??null,role:e.role??null,renditions:e.renditions.length}))},quality:{playing:e.quality.playing?.id??null,active:e.quality.active?.id??null,pinned:e.quality.pinned,allowed:e.quality.allowed.map(e=>e.id),renditions:e.quality.renditions.map(e=>({id:e.id,bitrate:e.bitrate,width:e.width??null,height:e.height??null,frameRate:e.frameRate??null,codecs:e.codecs}))},drm:n.drm===void 0?null:{keySystem:n.drm.keySystem,sessions:[...n.drm.sessions]},qoe:n.qoe===void 0?null:{startupTime:n.qoe.startupTime,rebuffers:n.qoe.rebuffers,rebufferDuration:n.qoe.rebufferDuration,switches:n.qoe.switches},error:r===null?null:{category:r.category,code:r.code,fatal:r.fatal,recoverable:r.recoverable,context:r.context??null}}}var hv=12e4;function gv(e){var t;let{player:n}=e,r=n.engine,i=e.samples.slice(-240),a=performance.now()-hv;return{at:new Date().toISOString(),userAgent:navigator.userAgent,source:{url:n.getAttribute(`src`),type:n.getAttribute(`type`),handler:((t=n.player)==null||(t=t.session)==null?void 0:t.handler)??null},playback:pv(n.media),error:n.error,engine:r===null?null:mv(r),counters:e.counters,samples:i,marks:e.marks.filter(e=>e.t>=a),support:e.support,trace:r===null?null:e.history,trackers:dv(n)}}function _v(e){"@babel/helpers - typeof";return _v=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},_v(e)}function ey(e,t){if(_v(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(_v(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function ty(e,t,n){return(t=function(e){var t=ey(e,`string`);return _v(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ny(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function K(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ny(Object(n),!0).forEach(function(t){ty(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ny(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function ry(e){return Array.isArray(e)?e.length:typeof e==`object`&&e&&`kind`in e?String(e.kind):0}function iy(e){return{id:e.id,isLive:e.isLive,duration:e.duration??null,live:e.live??null,periods:e.periods.map(e=>({id:e.id,start:e.start,duration:e.duration??null,tracks:e.tracks.map(e=>({id:e.id,contentType:e.contentType,mimeType:e.mimeType,lang:e.lang??null,role:e.role??null,protected:e.protection!==null&&e.protection.schemes.length>0,renditions:e.renditions.map(e=>({id:e.id,bitrate:e.bitrate,width:e.width??null,height:e.height??null,codecs:e.codecs,segments:ry(e.segments)}))}))}))}}function ay(e){switch(e.type){case`MANIFEST_LOADED`:return{type:e.type,presentation:iy(e.presentation)};case`PLAYLIST_REFRESHED`:return K(K({},e),{},{segments:ry(e.segments)});case`SEGMENT_LOADED`:return K(K({},e),{},{bytes:oy(e.bytes)});default:return e}}function oy(e){return e instanceof ArrayBuffer||ArrayBuffer.isView(e)?e.byteLength:e}function sy(e){if(e.kind===`emit`&&e.event===`tracks:changed`)return{kind:e.kind,event:e.event};if(e.kind===`schedule`)return K(K({},e),{},{then:ay(e.then)});let t={};for(let[n,r]of Object.entries(e))t[n]=oy(r);return t}function cy(e,t){return t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:t instanceof Map?Object.fromEntries(t):t instanceof Set?[...t]:typeof t==`function`?`[function]`:typeof Node<`u`&&t instanceof Node?`[${t.nodeName}]`:t}var ly=2400,uy=500,dy=new Set([`nudge`,`flush`,`skip`,`gap-jump`]);function fy(){let e=[],t=[],n=[],r=new WeakSet,i=null,a=null,o=0,s=null,c=null,l=null,u=0,d=0,f=0,p=0,m=0;function h(e){t.push(e),t.length>ly*2&&t.splice(0,t.length-ly*2)}function g(e){let t=e.stats.trace(),n=0;if(a!==null){let e=t.indexOf(a);(n=e>=0?e+1:t.findIndex(e=>e.t>o))<0&&(n=t.length)}let r=t[t.length-1];return r!==void 0&&(a=r,o=r.t),t.slice(n)}function _(e,t){if(!r.has(e)){r.add(e),n.push(function(e){let t={t:e.t,msg:ay(e.msg),effects:e.effects.map(sy),digest:e.digest};return JSON.parse(JSON.stringify(t,cy))}(e)),n.length>uy&&n.splice(0,n.length-uy);{let n=e.msg;n.type===`SEGMENT_LOADED`&&n.trackId!==`manifest`&&n.size>0?h({t:e.t,kind:`segment`,value:n.size*8e3/Math.max(n.rtt,1),label:`${n.trackId} #${n.seq}`,trackId:n.trackId}):n.type===`STALLED`?h({t:e.t,kind:`stall`,value:n.at,label:`stalled at ${n.at.toFixed(1)}s`}):n.type===`SEEKING`&&h({t:e.t,kind:`seek`,value:n.to,label:`seek to ${n.to.toFixed(1)}s`});for(let n of e.effects){if(n.kind!==`emit`)continue;let r=n.event.replace(`recovery:`,``);dy.has(r)&&h({t:e.t,kind:r,value:t.currentTime,label:`recovery ${r}`})}}}}function v(){i?.(),i=null}return{attach(h,g){v(),e=[],t=[],n=[],r=new WeakSet,a=null,o=0,s=null,c=null,l=null,u=0,d=0,f=0,p=0,m=0,g!==null&&(i=g.on(`trace`,e=>{_(e,h)}))},release:v,poll(t,n){let r=performance.now();if(n!==null)for(let e of g(n))_(e,t);let i=n?.stats.snapshot()??null,a=n?.quality.playing??null,o=t.getVideoPlaybackQuality?.call(t);p=o?.totalVideoFrames??0,m=o?.droppedVideoFrames??0;let v=s===null?0:Math.max(0,m-s.dropped),y=s===null?0:Math.max(0,p-s.decoded);s={dropped:m,decoded:p};let b=0;for(let e=0;e<t.buffered.length;e+=1)t.buffered.start(e)<=t.currentTime+.25&&t.buffered.end(e)>t.currentTime&&(b=t.buffered.end(e)-t.currentTime);let x=!t.paused&&!t.ended&&!t.seeking&&t.readyState<3&&t.currentTime>0;x&&l===null?(l=r,u+=1):!x&&l!==null&&(d+=(r-l)/1e3,l=null),a!==null&&c!==null&&a.id!==c&&(f+=1,h({t:r,kind:`switch`,value:a.height??a.bitrate,label:`now ${a.height===void 0?`${Math.round(a.bitrate/1e3)} kbps`:`${a.height}p`}`})),a!==null&&(c=a.id),e.push({t:r,currentTime:t.currentTime,slow:i?.stats.throughputEwma??0,fast:i?.stats.throughputFastEwma??0,ahead:b,stalled:x,dropped:v,decoded:y,playingId:a?.id??null,playingBitrate:a?.bitrate??0,playingHeight:a?.height??0}),e.length>ly&&e.splice(0,e.length-ly)},get samples(){return e},get marks(){return t},get history(){return n},get counters(){let e=l===null?0:(performance.now()-l)/1e3;return{stalls:u,stalledSeconds:d+e,switches:f,decoded:p,dropped:m}}}}var py=`:host{--mbx-chart-1:#5aa9e0;--mbx-chart-2:#6fbf8f;--mbx-chart-3:#d9a83f;--mbx-chart-4:#e05a6e;--mbx-chart-5:#a98fe0;display:inline-flex;position:relative}:host([hidden]){display:none}:host([inline]){display:block}[part~=button]{width:2.5em;height:2.5em;font:inherit;color:inherit;border-radius:var(--mbx-radius);cursor:pointer;opacity:.9;background:0 0;border:0;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex}[part~=button]:hover{opacity:1}[part~=button]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent));outline-offset:-2px}[part~=button]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=icon],::slotted(*){fill:currentColor;width:1.75em;height:1.75em}:host([inline]) [part~=button]{display:none}[part~=panel]{z-index:2;box-sizing:border-box;width:46.6667em;color:var(--mbx-text,#f3ede4);border-radius:var(--mbx-radius,4px);font:400 .75em / 1.5 var(--mbx-mono,ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);text-align:left;white-space:normal;background:#1c1c20f2;flex-direction:column;margin-bottom:.6667em;display:flex;position:absolute;bottom:100%;right:0;overflow:hidden;box-shadow:0 4px 16px #00000080}[part~=panel][hidden]{display:none}:host([inline]) [part~=panel]{width:auto;max-height:none;box-shadow:none;border-radius:0;margin:0;position:static}[part~=head]{border-bottom:1px solid #ffffff1f;align-items:center;padding:.5em;display:flex}[part~=tab],[part~=chart-tab]{font:inherit;color:var(--mbx-muted,#aaa49a);border-radius:var(--mbx-radius,4px);cursor:pointer;background:0 0;border:0;padding:.25em .6667em}[part~=tab][aria-selected=true],[part~=chart-tab][aria-selected=true]{color:var(--mbx-text,#f3ede4);background:#ffffff1f}[part~=copy],[part~=close],[part~=window]{font:inherit;color:inherit;border-radius:var(--mbx-radius,4px);cursor:pointer;background:0 0;border:1px solid #ffffff40;padding:.1667em .6667em}[part~=head]>*,[part~=tabs]>*{margin:0 .1667em}[part~=tabs]{align-items:center;margin:0;display:flex}[part~=head]>[part~=copy],[part~=chart-tabs]>[part~=window]{margin-left:auto}[part~=window] option{color:#000}[part~=tab]:focus,[part~=chart-tab]:focus,[part~=copy]:focus,[part~=close]:focus,[part~=window]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent,#e0543c));outline-offset:-2px}[part~=tab]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=chart-tab]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=copy]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=close]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=window]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=body]{overscroll-behavior:contain;min-height:0;padding:.6667em;overflow:auto}[part~=body]:focus{outline:2px solid var(--mbx-focus,var(--mbx-accent,#e0543c));outline-offset:-2px}[part~=body]:focus:not(:focus-visible){outline-style:var(--mbx-focus-ring,none)}[part~=page][hidden]{display:none}[part~=rows]{grid-template-columns:max-content 1fr;gap:.1667em 1em;margin:0;display:grid}[part~=key]{color:var(--mbx-muted,#aaa49a);white-space:nowrap}[part~=value]{overflow-wrap:anywhere;margin:0}[part~=heading]{letter-spacing:.06em;text-transform:uppercase;color:var(--mbx-muted,#aaa49a);margin:.9091em 0 .3636em;font-size:.9167em;font-weight:600}[part~=heading]:first-child{margin-top:0}[part~=note]{color:var(--mbx-muted,#aaa49a);margin:0}[part~=chart-tabs]{flex-wrap:wrap;align-items:center;margin:-.1667em -.1667em .3333em;display:flex}[part~=chart-tabs]>*,[part~=chart-tablist]>*{margin:.1667em}[part~=chart-tabs]>[part~=chart-tablist]{flex-wrap:wrap;margin:0;display:flex}[part~=chart]{width:100%;height:13.3333em;display:block}[part~=legend]{color:var(--mbx-muted,#aaa49a);flex-wrap:wrap;margin:.25em -.5em -1px;display:flex}[part~=legend]>*{margin:1px .5em}[part~=swatch]{vertical-align:middle;border-radius:2px;width:.8333em;height:.8333em;margin-right:.3333em;display:inline-block}[part~=readout]{margin-top:.3333em}[part~=table]{border-collapse:collapse;width:100%;margin-bottom:.3333em}[part~=cell]{text-align:left;white-space:nowrap;border-bottom:1px solid #ffffff14;padding:.1667em .5em;font-weight:400}[part~=label]{color:var(--mbx-muted,#aaa49a)}[part~=ok]{color:var(--mbx-chart-2)}[part~=bad]{color:var(--mbx-chart-4)}[part~=na]{color:var(--mbx-muted,#aaa49a)}[part~=ok],[part~=bad],[part~=na],[part~=maybe]{font-weight:600}`;function my(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function hy(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){my(a,r,i,o,s,`next`,e)}function s(e){my(a,r,i,o,s,`throw`,e)}o(void 0)})}}var gy=[{label:`H.264 High 4.0`,codec:`avc1.640028`,kind:`video`,containers:[`mp4`]},{label:`H.264 Baseline`,codec:`avc1.42e01e`,kind:`video`,containers:[`mp4`]},{label:`H.265 / HEVC Main`,codec:`hvc1.1.6.L123.B0`,kind:`video`,containers:[`mp4`]},{label:`VP9 Profile 0`,codec:`vp09.00.40.08`,kind:`video`,containers:[`mp4`,`webm`]},{label:`AV1 Main`,codec:`av01.0.08M.08`,kind:`video`,containers:[`mp4`,`webm`]},{label:`AAC-LC`,codec:`mp4a.40.2`,kind:`audio`,containers:[`mp4`]},{label:`HE-AAC`,codec:`mp4a.40.5`,kind:`audio`,containers:[`mp4`]},{label:`Opus`,codec:`opus`,kind:`audio`,containers:[`mp4`,`webm`]},{label:`FLAC`,codec:`flac`,kind:`audio`,containers:[`mp4`]},{label:`AC-3`,codec:`ac-3`,kind:`audio`,containers:[`mp4`]},{label:`E-AC-3`,codec:`ec-3`,kind:`audio`,containers:[`mp4`]}],_y=[{label:`Widevine`,keySystems:[`com.widevine.alpha`],levels:[[`HW_SECURE_ALL`,`L1`],[`HW_SECURE_DECODE`,`L1`],[`HW_SECURE_CRYPTO`,`L2`],[`SW_SECURE_DECODE`,`L3`],[`SW_SECURE_CRYPTO`,`L3`]]},{label:`PlayReady`,keySystems:[`com.microsoft.playready.recommendation`,`com.microsoft.playready`],levels:[[`3000`,`SL3000`],[`2000`,`SL2000`],[`150`,`SL150`]]},{label:`FairPlay`,keySystems:[`com.apple.fps`,`com.apple.fps.1_0`],levels:[]},{label:`ClearKey`,keySystems:[`org.w3.clearkey`],levels:[]}],e2=[`1.0`,`1.1`,`1.2`,`1.3`,`1.4`,`2.0`,`2.1`,`2.2`,`2.3`],t2=`video/mp4; codecs="avc1.42e01e"`,n2=`video/mp4; codecs="vp09.00.10.08"`,r2=`audio/mp4; codecs="mp4a.40.2"`,i2=`audio/mp4; codecs="opus"`;function a2(e,t,n=4e3){return new Promise(r=>{let i=setTimeout(()=>r(t),n);e.then(e=>{clearTimeout(i),r(e)},()=>{clearTimeout(i),r(t)})})}function o2(e){return e in globalThis?`yes`:`no`}function s2(){let e=`no`;try{typeof MediaSource<`u`&&`changeType`in SourceBuffer.prototype&&(e=`yes`)}catch{e=`no`}return[{label:`Secure context`,value:window.isSecureContext?`yes`:`no`},{label:`MediaSource`,value:o2(`MediaSource`)},{label:`ManagedMediaSource`,value:o2(`ManagedMediaSource`)},{label:`SourceBuffer.changeType`,value:e},{label:`Encrypted Media (EME)`,value:o2(`MediaKeys`)},{label:`MediaCapabilities`,value:navigator.mediaCapabilities===void 0?`no`:`yes`},{label:`WebCodecs`,value:o2(`VideoDecoder`)}]}function c2(){return(c2=hy(function*(e){let t=navigator.mediaCapabilities;if(t?.decodingInfo===void 0)return{smooth:`na`,efficient:`na`};let n=`${e.kind}/${e.containers[0]}; codecs="${e.codec}"`,r=e.kind===`video`?{type:`media-source`,video:{contentType:n,width:1920,height:1080,bitrate:6e6,framerate:30}}:{type:`media-source`,audio:{contentType:n,channels:`2`,bitrate:128e3}},i=yield a2(t.decodingInfo(r),null);return i===null?{smooth:`na`,efficient:`na`}:i.supported?{smooth:i.smooth?`yes`:`no`,efficient:i.powerEfficient?`yes`:`no`}:{smooth:`no`,efficient:`no`}})).apply(this,arguments)}function l2(e){return u2.apply(this,arguments)}function u2(){return(u2=hy(function*(e){let t=t=>e.containers.includes(t)?function(e){try{return typeof MediaSource<`u`&&MediaSource.isTypeSupported(e)}catch{return!1}}(`${e.kind}/${t}; codecs="${e.codec}"`)?`yes`:`no`:`na`,{smooth:n,efficient:r}=yield function(e){return c2.apply(this,arguments)}(e);return{label:e.label,codec:e.codec,kind:e.kind,mse:t(`mp4`),webm:t(`webm`),element:function(e){let t=document.createElement(`video`).canPlayType(e);return t===`probably`?`yes`:t===`maybe`?`maybe`:`no`}(`${e.kind}/${e.containers[0]}; codecs="${e.codec}"`),smooth:n,efficient:r}})).apply(this,arguments)}function d2(e={}){return[K({contentType:t2},e),K({contentType:n2},e)]}function f2(e={}){return K({initDataTypes:[`cenc`,`keyids`,`sinf`,`skd`],videoCapabilities:d2(),audioCapabilities:[{contentType:r2},{contentType:i2}]},e)}function p2(e,t){return typeof navigator.requestMediaKeySystemAccess==`function`?a2(navigator.requestMediaKeySystemAccess(e,[t]).then(e=>e,()=>null),null):Promise.resolve(null)}var m2=e=>({label:e,keySystem:null,level:`na`,schemes:`na`,persistent:`na`,identifier:`na`,hdcp:`na`});function h2(e){return g2.apply(this,arguments)}function g2(){return(g2=hy(function*(e){let t=null,n=null;for(let r of e.keySystems)if((n=yield p2(r,f2()))!==null){t=r;break}if(t===null||n===null)return m2(e.label);let r=e.levels.length===0?`n/a for this system`:`none granted`;for(let[n,i]of e.levels)if((yield p2(t,f2({videoCapabilities:d2({robustness:n})})))!==null){r=`${i} (${n})`;break}let i=[],a=!1;for(let e of[`cenc`,`cbcs`]){var o;let n=yield p2(t,f2({videoCapabilities:d2({encryptionScheme:e})})),r=n==null||(o=n.getConfiguration().videoCapabilities)==null||(o=o.find(e=>e.contentType!==``))==null?void 0:o.encryptionScheme;r!=null&&(a=!0),r===e&&i.push(e)}let s=a?i.length===0?`none`:i.join(`, `):`unknown (no API)`,c=yield p2(t,f2({persistentState:`required`,sessionTypes:[`persistent-license`]})),l=yield p2(t,f2({distinctiveIdentifier:`required`})),u=`na`;try{let e=yield a2(n.createMediaKeys(),null);if(e!==null&&typeof e.getStatusForPolicy==`function`){let t=null;for(let n of e2){if((yield a2(e.getStatusForPolicy({minHdcpVersion:n}),`unknown`))!==`usable`)break;t=n}u=t===null?`no output protection`:`up to ${t}`}}catch{u=`na`}return{label:e.label,keySystem:t,level:r,schemes:s,persistent:c===null?`no`:`yes`,identifier:l===null?`no`:`yes`,hdcp:u}})).apply(this,arguments)}var _2=null;function e4(){return _2===null&&(_2=hy(function*(){return{userAgent:navigator.userAgent,platform:s2(),codecs:yield Promise.all(gy.map(l2)),drm:yield Promise.all(_y.map(h2))}})()),_2}var t4=500,n4=250,r4=120,i4=[30,60,120,300,600],a4=35,o4=8,s4=`mbx-error-screen`,c4=`data-mattebox-diagnostics`,l4=`4`,u4=`persistent`,d4=[`playback`,`charts`,`engine`,`browser`],f4={playback:`Playback`,charts:`Charts`,engine:`Engine`,browser:`Browser`},p4=[`nothing`,`metadata`,`current data`,`future data`,`enough data`],m4=[`empty`,`idle`,`loading`,`no source`];function q(e,t,n){let r=document.createElement(e);return r.setAttribute(`part`,t),n!==void 0&&(r.textContent=n),r}function h4(e,t){let n=q(`button`,e,t);return n.type=`button`,n}function g4(e){switch(e){case`yes`:return[`✓`,`cell ok`];case`no`:return[`✕`,`cell bad`];case`na`:return[`–`,`cell na`];case`maybe`:return[`maybe`,`cell maybe`];default:return[e,`cell`]}}var _4=class extends HTMLElement{static get observedAttributes(){return[`label`,`label-copy`,`label-copied`,`label-close`,`window`]}constructor(){super(),this.player=null,this.action=null,this.kept=null,this.cancel=null,this.offs=[],this.sampler=fy(),this.timer=void 0,this.drawer=void 0,this.copied=void 0,this.tab=`playback`,this.chartTab=`buffer`,this.support=null,this.probing=!1;let e=this.attachShadow({mode:`open`}),t=document.createElement(`style`);t.textContent=py,this.toggle=h4(`button`),this.toggle.setAttribute(`aria-haspopup`,`dialog`),this.toggle.setAttribute(`aria-expanded`,`false`);let n=document.createElement(`slot`);n.name=`icon`,n.append(uv()),this.toggle.append(n),this.toggle.addEventListener(`click`,()=>{this.panel.hidden?this.show():this.hide()}),this.panel=q(`div`,`panel`),this.panel.setAttribute(`role`,`dialog`),this.panel.hidden=!0,this.panel.addEventListener(`keydown`,e=>{e.key!==`Escape`||this.hasAttribute(`inline`)||(e.preventDefault(),this.hide(),this.toggle.focus())});let r=q(`div`,`head`),i=q(`div`,`tabs`);i.setAttribute(`role`,`tablist`),r.append(i),this.tabs={},this.pages={},this.body=q(`div`,`body`),this.body.tabIndex=0;for(let e of d4){let t=h4(`tab tab-${e}`,f4[e]);t.setAttribute(`role`,`tab`),t.addEventListener(`click`,()=>{this.select(e)}),this.tabs[e]=t,i.append(t);let n=q(`div`,`page page-${e}`);n.setAttribute(`role`,`tabpanel`),n.hidden=!0,this.pages[e]=n,this.body.append(n)}this.copy=h4(`copy`),this.copy.addEventListener(`click`,()=>{this.copyReport()}),this.closer=h4(`close`,`✕`),this.closer.addEventListener(`click`,()=>{this.hide(),this.toggle.focus()}),r.append(this.copy,this.closer);let a=q(`div`,`chart-tabs`),o=q(`div`,`chart-tablist`);o.setAttribute(`role`,`tablist`),a.append(o),this.chartTabs={};for(let e of _0){let t=h4(`chart-tab chart-tab-${e}`,e);t.setAttribute(`role`,`tab`),t.addEventListener(`click`,()=>{this.chartTab=e,this.markChartTab(),this.draw()}),this.chartTabs[e]=t,o.append(t)}this.windowSelect=q(`select`,`window`),this.windowSelect.setAttribute(`aria-label`,`Window`);for(let e of i4){let t=document.createElement(`option`);t.value=String(e),t.textContent=e<60?`${e} s`:`${e/60} min`,this.windowSelect.append(t)}this.windowSelect.addEventListener(`change`,()=>{this.draw()}),a.append(this.windowSelect),this.canvas=q(`canvas`,`chart`);let s=q(`div`,`legend`),c=q(`p`,`readout`);this.pages.charts.append(a,this.canvas,s,c),this.charts=nv(this.canvas,s,c),this.outside=e=>{e.composedPath().includes(this)||this.hide()},this.refit=()=>{this.fit()},this.panel.append(r,this.body),e.append(t,this.toggle,this.panel),this.markTab(),this.markChartTab(),this.renderLabels()}connectedCallback(){var e;let t=this.parentElement?.localName!==`mbx-control-bar`;this.toggleAttribute(`inline`,t),!t&&!this.hasAttribute(`priority`)&&this.setAttribute(`priority`,l4),(e=this.cancel)==null||e.call(this),this.cancel=sv(this,e=>{this.detach(),e!==null&&this.attach(e)})}disconnectedCallback(){var e;(e=this.cancel)==null||e.call(this),this.cancel=null,this.detach()}attributeChangedCallback(){this.renderLabels()}attach(e){this.player=e,this.renderLabels(),this.sampler.attach(e.media,e.engine);let t=(e,t,n)=>{e.addEventListener(t,n),this.offs.push(()=>{e.removeEventListener(t,n)})};t(e,`localechange`,()=>{this.renderLabels()}),t(e,`sourcechange`,()=>{this.sampler.attach(e.media,e.engine),this.poll()}),t(e,`error`,e=>{let t=e.detail;this.offer(),t.fatal&&this.dispatchEvent(new CustomEvent(`report`,{detail:this.report(),bubbles:!0,composed:!0}))}),this.timer=setInterval(()=>{this.poll()},t4),this.poll(),this.offer(),this.hasAttribute(`inline`)&&this.show()}offer(){var e;let t=this.player?.querySelector(s4)??null;if(this.action?.parentNode===t&&t!==null||((e=this.action)==null||e.remove(),this.action=null,t===null||this.hasAttribute(`inline`)))return;let n=document.createElement(`button`);n.type=`button`,n.setAttribute(c4,``),n.addEventListener(`click`,()=>{this.show()}),this.action=n,this.renderLabels(),t.append(n)}keep(e){if(!e){var t;(t=this.kept)==null||t.removeAttribute(u4),this.kept=null;return}let n=this;for(;n!==null&&n.parentElement!==this.player;)n=n.parentElement;n===null||n.hasAttribute(u4)||(n.setAttribute(u4,``),this.kept=n)}detach(){var e;for(let e of this.offs)e();this.offs=[],clearInterval(this.timer),this.timer=void 0,this.sampler.release(),this.hide(),(e=this.action)==null||e.remove(),this.action=null,this.player=null}report(){let e=this.player;if(e===null)throw Error(`mbx-diagnostics is not inside a player`);return gv({player:e,samples:this.sampler.samples,marks:this.sampler.marks,counters:this.sampler.counters,history:this.sampler.history,support:this.support})}poll(){let e=this.player;e!==null&&(this.sampler.poll(e.media,e.engine),this.panel.hidden||this.paint())}show(){if(this.panel.hidden){if(this.panel.hidden=!1,this.keep(!0),!this.hasAttribute(`inline`)){var e;(e=this.player)==null||e.toggleAttribute(`diagnostics`,!0),this.setAttribute(`open`,``),this.toggle.setAttribute(`aria-expanded`,`true`),document.addEventListener(`pointerdown`,this.outside,!0),window.addEventListener(`resize`,this.refit),this.fit()}this.paint(),this.drawer=setInterval(()=>{this.draw()},n4),this.hasAttribute(`inline`)||this.tabs[this.tab].focus()}}hide(){var e;clearInterval(this.drawer),this.drawer=void 0,this.panel.hidden||(this.panel.hidden=!0,this.keep(!1),(e=this.player)==null||e.removeAttribute(`diagnostics`),this.removeAttribute(`open`),this.toggle.setAttribute(`aria-expanded`,`false`),document.removeEventListener(`pointerdown`,this.outside,!0),window.removeEventListener(`resize`,this.refit))}fit(){let e=this.player;if(e===null)return;let t=e.getBoundingClientRect(),n=this.getBoundingClientRect(),r=e.media.getBoundingClientRect().top,i=n.top-r-o4;this.panel.style.maxHeight=`${Math.max(120,Math.floor(i))}px`;let a=Number.parseFloat(getComputedStyle(this).fontSize)||16,o=Math.min(a4*a,Math.max(200,t.width-16));this.panel.style.width=`${o}px`;let s=Math.max(t.left+o4,Math.min(n.right-o,t.right-o4-o));this.panel.style.right=`auto`,this.panel.style.left=`${s-n.left}px`}select(e){this.tab=e,this.markTab(),this.tabs[e].focus(),this.paint(),this.draw()}markTab(){for(let e of d4)this.tabs[e].setAttribute(`aria-selected`,String(e===this.tab)),this.tabs[e].tabIndex=e===this.tab?0:-1,this.pages[e].hidden=e!==this.tab}markChartTab(){for(let e of _0)this.chartTabs[e].setAttribute(`aria-selected`,String(e===this.chartTab))}word(e,t,n){return this.getAttribute(e)??this.player?.message(t)??n}renderLabels(){let e=this.word(`label`,`diagnostics`,`Diagnostics`);this.action!==null&&(this.action.textContent=e),this.toggle.setAttribute(`aria-label`,e),this.panel.setAttribute(`aria-label`,e),this.closer.setAttribute(`aria-label`,this.word(`label-close`,`diagnosticsClose`,`Close`)),this.copied===void 0&&(this.copy.textContent=this.word(`label-copy`,`diagnosticsCopy`,`Copy report`));let t=Number(this.getAttribute(`window`)),n=Number.isFinite(t)&&t>0?t:r4;if(!i4.includes(n)){let e=document.createElement(`option`);e.value=String(n),e.textContent=`${n} s`,this.windowSelect.append(e)}this.windowSelect.value=String(n)}copyReport(){var e=this;return hy(function*(){let t=JSON.stringify(e.report(),null,2);try{yield navigator.clipboard.writeText(t)}catch{return}e.copy.textContent=e.word(`label-copied`,`diagnosticsCopied`,`Copied`),clearTimeout(e.copied),e.copied=setTimeout(()=>{e.copied=void 0,e.renderLabels()},1500)})()}palette(){let e=getComputedStyle(this),t=(t,n)=>e.getPropertyValue(t).trim()||n;return{ink:t(`--mbx-text`,`#f3ede4`),muted:t(`--mbx-muted`,`#aaa49a`),accent:t(`--mbx-accent`,`#e0543c`),warn:t(`--mbx-chart-3`,`#d9a83f`),series:[1,2,3,4,5].map(e=>t(`--mbx-chart-${e}`,`#888`))}}draw(){let e=this.player;e===null||this.panel.hidden||this.tab!==`charts`||this.charts.draw({tab:this.chartTab,window:Number(this.windowSelect.value)||r4,samples:this.sampler.samples,marks:this.sampler.marks,counters:this.sampler.counters,video:e.media,engine:e.engine,palette:this.palette()})}paint(){let e=this.player;if(!(e===null||this.panel.hidden))switch(this.tab){case`playback`:this.sections(this.pages.playback,this.playbackSections(e));break;case`engine`:this.sections(this.pages.engine,this.engineSections(e.engine));break;case`browser`:this.browser()}}playbackSections(e){var t;let n=e.media,r=e.engine,i=n.getVideoPlaybackQuality?.call(n),a=this.sampler.counters,o=this.sampler.samples[this.sampler.samples.length-1],s=n.paused?n.ended?`ended`:`paused`:`playing`,c=[[`source`,e.getAttribute(`src`)??`–`],[`type`,e.getAttribute(`type`)??`–`],[`handler`,((t=e.player)==null||(t=t.session)==null?void 0:t.handler)??`–`]];r!==null&&c.push([`phase`,r.stats.snapshot().lifecycle.phase]),e.error===null?n.error!==null&&c.push([`media error`,`${n.error.code} ${n.error.message}`]):c.push([`error`,`${e.error.category}: ${e.error.code}`]);let l=[[`time`,`${G(n.currentTime)} of ${G(n.duration)}`],[`state`,`${s}, ${p4[n.readyState]??n.readyState}, network ${m4[n.networkState]??n.networkState}`],[`rate`,`${n.playbackRate}×`],[`picture`,n.videoWidth>0?`${n.videoWidth}×${n.videoHeight}`:`–`],[`frames`,i===void 0?`–`:`${i.totalVideoFrames} decoded, ${i.droppedVideoFrames} dropped (${m0(i.droppedVideoFrames,i.totalVideoFrames)})`],[`buffered`,`${p0(o?.ahead??0)}s ahead: ${h0(e3(n))}`],[`stalls`,`${a.stalls}, ${a.stalledSeconds.toFixed(1)}s in total`]];if(r!==null){let e=r.stats.snapshot();l.push([`throughput`,`slow ${W(e.stats.throughputEwma)}, fast ${W(e.stats.throughputFastEwma)}`],[`playing`,g0(r.quality.playing)],[`switches`,String(a.switches)])}let u=r?.qoe,d=dv(e).map(e=>[e.name,[e.session===null?``:`session ${e.session}`,e.device===null?``:`device ${e.device}`].filter(e=>e!==``).join(`, `)||`–`]);return[{title:`Source`,rows:c},{title:`Playback`,rows:l},...d.length===0?[]:[{title:`Trackers`,rows:d}],...u===void 0?[]:[{title:`Quality of experience`,rows:[[`startup`,u.startupTime===null?`–`:`${u.startupTime.toFixed(2)}s`],[`rebuffers`,`${u.rebuffers}, ${u.rebufferDuration.toFixed(1)}s in total`],[`quality changes`,String(u.switches)]]}]]}engineSections(e){if(e===null)return[{title:null,rows:[],note:`A native session: the browser plays this, and there is no engine to ask.`}];let t=e.stats.snapshot(),n=e,r=t.live,i=[[`capabilities`,[...e.capabilities()].join(`, `)||`none`],[`phase`,t.lifecycle.phase],[`buffer goal`,`${t.scheduling.bufferGoal}s`],[`throughput`,`slow ${W(t.stats.throughputEwma)}, fast ${W(t.stats.throughputFastEwma)}`],[`in flight`,[...t.scheduling.inflight.values()].map(e=>`${e.trackId} #${e.seq}`).join(`, `)||`none`],[`live`,r===null?`VOD`:`window ${G(r.span.start)} to ${G(r.span.end)}, edge ${G(r.edge)}${n.live?.latency===null||n.live?.latency===void 0?``:`, ${n.live.latency.toFixed(1)}s behind`}`],[`trace`,`${e.stats.trace().length} entries`]],a=e.error;a!==null&&i.push([`last error`,`${a.category}: ${a.code}`]);let o=[...t.buffers.entries()].map(([e,t])=>[e.replace(`sb:`,``),`${t.codecs}: ${h0(t.ranges)}${t.pendingAppends>0?`, ${t.pendingAppends} pending`:``}`]),s=e.tracks.available.map(t=>{let n=e.tracks.active(t.contentType)?.id===t.id,r=[t.lang,t.role].filter(e=>e!==void 0).join(` · `);return[`${t.contentType}${n?` ●`:``}`,`${t.id}${r===``?``:` (${r})`}, ${t.renditions.length} renditions`]}),c=e.quality.playing?.id??null,l=e.quality.active?.id??null,u=new Set(e.quality.allowed.map(e=>e.id)),d=e.quality.renditions.map(t=>{let n=[t.id===c?`playing`:``,t.id===l&&l!==c?`next`:``,t.id===e.quality.pinned?`pinned`:``,u.has(t.id)?``:`capped`].filter(e=>e!==``),r=[t.width!==void 0&&t.height!==void 0?`${t.width}×${t.height}`:``,W(t.bitrate),t.frameRate===void 0?``:`${t.frameRate} fps`,t.codecs??``].filter(e=>e!==``).join(`, `);return[t.id,`${r}${n.length>0?` [${n.join(`, `)}]`:``}`]}),f=n.drm===void 0?[]:[[`key system`,n.drm.keySystem??`none yet`],[`keys`,n.drm.sessions.length===0?`none yet`:n.drm.sessions.map(e=>`${e.keyId}: ${e.status}`).join(`, `)]];return[{title:`Engine`,rows:i},{title:`Source buffers`,rows:o,note:o.length===0?`none yet`:void 0},{title:`Tracks`,rows:s,note:s.length===0?`none yet`:void 0},{title:`Renditions`,rows:d,note:d.length===0?`none yet`:void 0},...n.drm===void 0?[]:[{title:`DRM`,rows:f}]]}sections(e,t){var n;let r=t.flatMap(e=>{let t=[];return e.title!==null&&t.push([`heading`,e.title]),e.note!==void 0&&e.rows.length===0?t.push([`note`,e.note]):t.push([`rows`,e.rows]),t});for(;e.childElementCount>r.length;)(n=e.lastElementChild)==null||n.remove();r.forEach(([t,n],r)=>{var i;let a=e.children[r],o=t===`heading`?`h3`:t===`note`?`p`:`dl`;if(a===void 0||a.localName!==o){let n=q(o,t);a===void 0?e.append(n):a.replaceWith(n),a=n}if(typeof n==`string`)a.textContent!==n&&(a.textContent=n);else{for(;a.childElementCount>n.length*2;)(i=a.lastElementChild)==null||i.remove();n.forEach(([e,t],n)=>{let r=a.children[n*2],i=a.children[n*2+1];(r===void 0||i===void 0)&&(r=q(`dt`,`key`),i=q(`dd`,`value`),a.append(r,i)),r.textContent!==e&&(r.textContent=e),i.textContent!==t&&(i.textContent=t)})}})}browser(){let e=this.pages.browser;this.support!==null||this.probing||(this.probing=!0,f0(e,q(`p`,`note`,`Probing the browser…`)),e4().then(t=>{this.support=t,this.probing=!1,this.tables(e,t)}))}tables(e,t){f0(e),e.append(q(`h3`,`heading`,`Platform`),q(`p`,`note`,t.userAgent));let n=q(`table`,`table`);for(let e of t.platform){let t=document.createElement(`tr`),[r,i]=g4(e.value);t.append(q(`th`,`cell label`,e.label),q(`td`,i,r)),n.append(t)}e.append(n),e.append(q(`h3`,`heading`,`Codecs`));let r=q(`table`,`table`),i=document.createElement(`tr`);for(let e of[`Codec`,`MSE fMP4`,`MSE WebM`,`<video>`,`Smooth`,`Efficient`])i.append(q(`th`,`cell label`,e));r.append(i);for(let e of t.codecs){let t=document.createElement(`tr`),n=q(`th`,`cell label`,e.label);n.title=e.codec,t.append(n);for(let n of[e.mse,e.webm,e.element,e.smooth,e.efficient]){let[e,r]=g4(n);t.append(q(`td`,r,e))}r.append(t)}e.append(r),e.append(q(`h3`,`heading`,`DRM`));let a=q(`table`,`table`),o=document.createElement(`tr`);for(let e of[`System`,`Available`,`Level`,`Schemes`,`Persistent`,`Identifier`,`HDCP`])o.append(q(`th`,`cell label`,e));a.append(o);for(let e of t.drm){let t=document.createElement(`tr`),n=q(`th`,`cell label`,e.label);e.keySystem!==null&&(n.title=e.keySystem),t.append(n);let r=[e.keySystem===null?`no`:`yes`,e.level,e.schemes,e.persistent,e.identifier,e.hdcp];for(let e of r){let[n,r]=g4(e);t.append(q(`td`,r,n))}a.append(t)}e.append(a)}};function e3(e){return Array.from({length:e.buffered.length},(t,n)=>({start:e.buffered.start(n),end:e.buffered.end(n)}))}customElements.get(`mbx-diagnostics`)===void 0&&customElements.define(`mbx-diagnostics`,_4);var t3=/<mattebox-player(\s[^>]*)?>/i,n3=/<mbx-title(\s[^>]*)?>/i,r3=[`src`,`type`,`license-url`,`poster`,`chapters`,`crossorigin`];function i3(e){return RegExp(`\\s+${e}\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+)`,`gi`)}function a3(e){return`"${e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`)}"`}function o3(e,t){let n=i3(t).exec(e);return n===null?void 0:s3(n[0].replace(/^\s+[\w-]+\s*=\s*/,``))}function s3(e){return(e.startsWith(`"`)&&e.endsWith(`"`)||e.startsWith(`'`)&&e.endsWith(`'`)?e.slice(1,-1):e).replace(/&quot;/g,`"`).replace(/&amp;/g,`&`)}function c3(e){let t=t3.exec(e);if(t===null)return null;let n=t[1]??``,r=e=>o3(n,e),i=r(`src`);if(i===void 0)return null;let a=r(`type`),o=r(`license-url`),s=r(`poster`),c=r(`chapters`),l=r(`crossorigin`),u=n3.exec(e)?.[1]??``,d=o3(u,`heading`),f=o3(u,`subheading`);return{url:i,...a===void 0?{}:{type:a},...o===void 0?{}:{licenseUrl:o},...s===void 0?{}:{poster:s},...c===void 0?{}:{chapters:c},...l===`anonymous`?{crossorigin:l}:{},...d===void 0?{}:{heading:d},...f===void 0?{}:{subheading:f}}}function l3(e,t){let n=n3.exec(e);if(n===null)return e;let r=n[1]??``,i=(e,t,n)=>{o3(r,e)!==void 0&&(t===void 0?n&&(r=r.replace(i3(e),``)):r=r.replace(i3(e),` ${e}=${a3(t)}`))};return i(`heading`,t.heading,!1),i(`subheading`,t.subheading,!1),i(`artwork`,t.poster,!0),`${e.slice(0,n.index)}<mbx-title${r}>${e.slice(n.index+n[0].length)}`}function u3(e,t){let n=t3.exec(e),r=[` src=${a3(t.url)}`];if(t.type!==void 0&&r.push(` type=${a3(t.type)}`),t.licenseUrl!==void 0&&r.push(` license-url=${a3(t.licenseUrl)}`),t.poster!==void 0&&r.push(` poster=${a3(t.poster)}`),t.chapters!==void 0&&r.push(` chapters=${a3(t.chapters)}`),t.crossorigin!==void 0&&r.push(` crossorigin=${a3(t.crossorigin)}`),n===null)return`<mattebox-player${r.join(``)}></mattebox-player>
${e}`;let i=n[1]??``;for(let e of r3)i=i.replace(i3(e),``);let a=i.trimEnd(),o=`<mattebox-player${r.join(``)}${a===``?``:` ${a.trimStart()}`}>`;return l3(e.slice(0,n.index)+o+e.slice(n.index+n[0].length),t)}function d3(e){let t=document.createElement(`template`);t.innerHTML=e;let n=t.content;for(let e of n.querySelectorAll(`script`))e.remove();for(let e of n.querySelectorAll(`*`))for(let t of[...e.attributes]){let n=t.name.toLowerCase(),r=t.value.trim().toLowerCase();(n.startsWith(`on`)||n===`srcdoc`||r.startsWith(`javascript:`))&&e.removeAttribute(t.name)}return n}var f3=new Set([`checked`]),p3=new Set([`hover`]);function m3(e){return typeof Element<`u`&&e instanceof Element}function h3(e){return e.localName===`mattebox-player`||e.localName.startsWith(`mbx-`)}function g3(e){let t=(e.getAttribute(`part`)??``).split(/\s+/).filter(e=>e!==``).filter(e=>!f3.has(e));return t[t.length-1]??null}function _3(e,t,n){let r=e=>{let t=e.getBoundingClientRect();return n.x>=t.left&&n.x<=t.right&&n.y>=t.top&&n.y<=t.bottom?t.width*t.height:0},i=e,a=r(e);for(let e of t.querySelectorAll(`[part]`)){let t=g3(e);if(t===null||p3.has(t))continue;let n=r(e);n>0&&(a===0||n<a)&&(i=e,a=n)}return i}function e6(e,t){for(let[n,r]of e.entries()){if(!m3(r))continue;let i=r.getRootNode(),a=i instanceof ShadowRoot?i.host:null;if(g3(r)!==null&&i instanceof ShadowRoot&&h3(i.host)){let e=t===void 0?r:_3(r,i,t);return{selector:`${i.host.localName}::part(${g3(e)})`,node:e}}if(h3(r))return{selector:r.localName,node:r};if(a!==null&&h3(a)||!e.slice(n+1).some(e=>m3(e)&&h3(e)))continue;if(r.localName===`video`)return{selector:`mattebox-player > video`,node:r};let o=r.classList[0];return{selector:o===void 0?`mattebox-player ${r.localName}`:`.${o}`,node:r}}return null}var t6=[`right`,`left`,`bottom`,`top`],n6=[`fill`,`16:9`,`4:3`,`1:1`,`9:16`,`21:9`],r6=`mattebox.editor.ui`,i6={dock:`right`,split:50,ratio:`fill`,tab:`css`};function a6(e){return Number.isFinite(e)?Math.min(85,Math.max(15,Math.round(e))):i6.split}function o6(e){return t6.includes(e)}function s6(e){return n6.includes(e)}var c6=[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`,`dblclick`],l6=`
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
`,u6=class e extends HTMLElement{static get observedAttributes(){return[`ratio`,`picking`]}static define(){customElements.get(`mbe-preview`)===void 0&&customElements.define(`mbe-preview`,e)}theme;stage;frame;label;cues=null;size=typeof ResizeObserver>`u`?null:new ResizeObserver(()=>this.measure());constructor(){super();let e=this.attachShadow({mode:`open`}),t=document.createElement(`style`);t.textContent=l6,this.theme=document.createElement(`style`),this.theme.setAttribute(`data-theme`,``),this.stage=document.createElement(`div`),this.stage.setAttribute(`part`,`stage`),this.frame=document.createElement(`div`),this.frame.setAttribute(`part`,`pick`),this.frame.hidden=!0,this.label=document.createElement(`span`),this.label.setAttribute(`part`,`pick-label`),this.frame.append(this.label),e.append(t,this.theme,this.stage,this.frame)}connectedCallback(){this.watchCues()}disconnectedCallback(){this.cues?.disconnect(),this.cues=null,this.picking=!1}attributeChangedCallback(e){if(e===`picking`){this.watchPointer(this.picking);return}let t=this.ratio;t===`fill`?this.style.removeProperty(`--mbe-ratio`):this.style.setProperty(`--mbe-ratio`,t.replace(`:`,` / `))}get picking(){return this.hasAttribute(`picking`)}set picking(e){this.toggleAttribute(`picking`,e)}pickAt(e){let{clientX:t,clientY:n}=e,r=typeof t==`number`&&typeof n==`number`;return e6(e.composedPath(),r?{x:t,y:n}:void 0)}onMove=e=>{let t=this.pickAt(e);if(this.frame.hidden=t===null,t===null)return;let n=t.node.getBoundingClientRect();this.frame.style.left=`${n.left}px`,this.frame.style.top=`${n.top}px`,this.frame.style.width=`${n.width}px`,this.frame.style.height=`${n.height}px`,this.frame.toggleAttribute(`data-below`,n.top-this.getBoundingClientRect().top<24),this.label.textContent=t.selector};onPress=e=>{if(e.stopPropagation(),e.preventDefault(),e.type!==`click`)return;let t=this.pickAt(e);if(this.picking=!1,t===null)return;let n={selector:t.selector};this.dispatchEvent(new CustomEvent(`part-pick`,{detail:n}))};onKey=e=>{e.key===`Escape`&&(this.picking=!1)};watchPointer(e){let t=e?`addEventListener`:`removeEventListener`;this[t](`pointermove`,this.onMove,!0);for(let e of c6)this[t](e,this.onPress,!0);window[t](`keydown`,this.onKey,!0),e||(this.frame.hidden=!0,this.dispatchEvent(new CustomEvent(`pick-end`)))}get ratio(){let e=this.getAttribute(`ratio`);return s6(e)?e:`fill`}set ratio(e){e===`fill`?this.removeAttribute(`ratio`):this.setAttribute(`ratio`,e)}get player(){return this.stage.querySelector(`mattebox-player`)}set css(e){this.theme.textContent!==e&&(this.theme.textContent=e)}get css(){return this.theme.textContent??``}set html(e){this.stage.replaceChildren(d3(e)),this.size?.disconnect();let t=this.player;t!==null&&this.size?.observe(t),this.measure()}measure(){let e=this.player,t=e===null?{width:0,height:0}:{width:Math.round(e.offsetWidth),height:Math.round(e.offsetHeight)};this.dispatchEvent(new CustomEvent(`player-size`,{detail:t}))}watchCues(){let e=()=>{let e=document.head.querySelector(`style[data-mattebox-cue]`);return e!==null&&(this.shadowRoot?.querySelector(`style[data-mattebox-cue]`)===null&&this.shadowRoot.insertBefore(e.cloneNode(!0),this.theme),!0)};e()||(this.cues=new MutationObserver(()=>{e()&&this.disconnectedCallback()}),this.cues.observe(document.head,{childList:!0}))}},d6=`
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
`,f6=5,p6=class e extends HTMLElement{static get observedAttributes(){return[`dock`,`split`]}static define(){customElements.get(`mbe-split-view`)===void 0&&customElements.define(`mbe-split-view`,e)}bar;constructor(){super();let e=this.attachShadow({mode:`open`}),t=document.createElement(`style`);t.textContent=d6;let n=document.createElement(`slot`);n.name=`primary`;let r=document.createElement(`slot`);r.name=`secondary`,this.bar=document.createElement(`div`),this.bar.setAttribute(`part`,`bar`),this.bar.setAttribute(`role`,`separator`),this.bar.setAttribute(`aria-label`,`Resize the preview`),this.bar.title=`Drag to resize the preview. Double-click for half and half.`,this.bar.tabIndex=0;let i=document.createElement(`div`);i.setAttribute(`part`,`grip`),this.bar.append(i),e.append(t,n,this.bar,r),this.bar.addEventListener(`pointerdown`,this.onPointerDown),this.bar.addEventListener(`keydown`,this.onKeyDown),this.bar.addEventListener(`dblclick`,()=>this.moveTo(i6.split))}connectedCallback(){this.hasAttribute(`dock`)||this.setAttribute(`dock`,`right`),this.paint()}attributeChangedCallback(){this.paint()}get dock(){let e=this.getAttribute(`dock`);return o6(e)?e:`right`}set dock(e){this.setAttribute(`dock`,e)}get split(){let e=this.getAttribute(`split`);return e===null?i6.split:a6(Number(e))}set split(e){this.setAttribute(`split`,String(a6(e)))}get vertical(){let e=this.dock;return e===`bottom`||e===`top`}get reversed(){let e=this.dock;return e===`left`||e===`top`}paint(){this.style.setProperty(`--mbe-split`,`${this.split}%`),this.bar.setAttribute(`aria-orientation`,this.vertical?`horizontal`:`vertical`),this.bar.setAttribute(`aria-valuenow`,String(this.split))}splitAt(e,t){let n=this.getBoundingClientRect(),r=this.vertical?(t-n.top)/Math.max(n.height,1):(e-n.left)/Math.max(n.width,1);return(this.reversed?r:1-r)*100}moveTo(e){let t=a6(e);t!==this.split&&(this.split=t,this.dispatchEvent(new CustomEvent(`split-change`,{detail:{split:t}})))}onPointerDown=e=>{if(e.button!==0)return;e.preventDefault(),this.bar.setPointerCapture(e.pointerId),this.toggleAttribute(`dragging`,!0);let t=e=>{this.moveTo(this.splitAt(e.clientX,e.clientY))},n=()=>{this.bar.removeEventListener(`pointermove`,t),this.bar.removeEventListener(`pointerup`,n),this.bar.removeEventListener(`pointercancel`,n),this.removeAttribute(`dragging`)};this.bar.addEventListener(`pointermove`,t),this.bar.addEventListener(`pointerup`,n),this.bar.addEventListener(`pointercancel`,n)};onKeyDown=e=>{let t=this.vertical?`ArrowUp`:`ArrowLeft`,n=this.vertical?`ArrowDown`:`ArrowRight`,r=this.reversed?-1:1;if(e.key===t)this.moveTo(this.split+f6*r);else if(e.key===n)this.moveTo(this.split-f6*r);else return;e.preventDefault()}},m6=`[role^="menuitem"]:not([disabled])`;function h6(e,t){let n=()=>[...t.querySelectorAll(m6)],r=()=>t.matches(`:popover-open`),i=()=>{let n=e.getBoundingClientRect();t.style.top=`${n.bottom+4}px`;let r=t.offsetWidth,i=n.right-r;t.style.left=`${Math.max(8,i<8?n.left:i)}px`};t.addEventListener(`toggle`,t=>{let a=t.newState,o=a===void 0?r():a===`open`;e.setAttribute(`aria-expanded`,String(o)),o&&(i(),n()[0]?.focus())}),t.addEventListener(`keydown`,e=>{let t=n(),r=t.indexOf(document.activeElement),i;e.key===`ArrowDown`?i=(r+1)%t.length:e.key===`ArrowUp`?i=(r-1+t.length)%t.length:e.key===`Home`?i=0:e.key===`End`&&(i=t.length-1),i!==void 0&&(e.preventDefault(),t[i]?.focus())}),t.addEventListener(`click`,n=>{let r=n.target.closest(m6);r!==null&&t.contains(r)&&(typeof t.hidePopover==`function`&&t.hidePopover(),e.focus())}),e.setAttribute(`aria-haspopup`,`menu`),e.setAttribute(`aria-expanded`,`false`)}var g6=Object.assign({"./previews/broadcast.jpg":`/assets/broadcast-B3uWSlFn.jpg`,"./previews/default.jpg":`/assets/default-CAmHruNh.jpg`,"./previews/frost.jpg":`/assets/frost-CYUzPGQ9.jpg`,"./previews/phone.jpg":`/assets/phone-BUcM1C1s.jpg`,"./previews/podcast.jpg":`/assets/podcast-BXSb8L3h.jpg`,"./previews/radio.jpg":`/assets/radio-CVT8xRnu.jpg`,"./previews/reel.jpg":`/assets/reel-CvEfzaIN.jpg`,"./previews/strip.jpg":`/assets/strip-mwsO4jz0.jpg`,"./previews/tube.jpg":`/assets/tube-BDPwWoGs.jpg`});function J(e){return g6[`./previews/${e}.jpg`]??``}var _6=[{id:`default`,name:`Default`,description:`The stock bar with no rule of the page: the look the player has by itself.`,media:`video`,shape:`fill`,shows:[`the stock look`,`most of the controls`,`an empty stylesheet`],preview:J(`default`),css:`/*
 * The stock look needs no rule: the player carries its own styles, so this
 * stylesheet starts empty. Your rules go below.
 *
 * A token set on mattebox-player is inherited by every control, and
 * ::part() reaches inside a control. Sizes are in em of the player's font
 * size. Two tokens are read as pixels: --mbx-preview-width and
 * --mbx-menu-max-height.
 *
 * \`Pick a part\` in the preview writes a rule for what you press.
 */
`,html:`<!-- The stock bar: the composition the player's guide gives to start from, with most of the controls. -->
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
`},{id:`frost`,name:`Frost`,description:`One thin row in a pane of frosted glass. The volume opens upward beside play, and the seek bar sits among the buttons, between the time and the duration. The arrow keys aim on it before they seek, and a lock marks an encrypted stream.`,media:`video`,shape:`16:9`,shows:[`slot=""`,`a vertical slider`,`keys that aim`,`DRM lock`],preview:J(`frost`),css:`/*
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
   thumb that shows then and under the keys, which aim with it. */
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
mbx-seek-bar:focus-within::part(thumb),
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
   the markup, so it opens upward over the mute button, and the gap floats
   it over the pane (the player's guide, chapter 03). */
mbx-volume {
  --mbx-volume-gap: 0.75em;
}

/* Glass like the menus, and near opaque for the same reason. */
mbx-volume-slider {
  height: 7em;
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
`,html:`<!-- One thin row in a pane of frosted glass: play, the volume, the time, the seek bar, the duration, then the menus. The volume slider opens upward with orientation="vertical". The times and the seek bar leave the seek row with slot="" and sit among the buttons. key-mode="preview" makes the arrow keys on the seek bar aim: the thumb and the preview move while the video plays on, and Enter seeks there. The lock shows on an encrypted stream and names its DRM system. -->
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
    <mbx-seek-bar slot="" key-mode="preview"></mbx-seek-bar>
    <mbx-duration slot=""></mbx-duration>
    <mbx-live-button slot=""></mbx-live-button>
    <mbx-drm-badge></mbx-drm-badge>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-speed-menu></mbx-speed-menu>
    <mbx-quality-menu></mbx-quality-menu>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`},{id:`tube`,name:`Tube`,description:`The video site bar: a red seek bar across the box, the title at its top, the buttons in pills under the bar. One settings button holds the quality with Data saver, the speed and the audio.`,media:`video`,shape:`16:9`,shows:[`settings menu`,`data saver`,`grouping elements`,`fade-children`],preview:J(`tube`),css:`/*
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

/* Live is a pill of its own. The bar collapses a group whose controls are
   all hidden, so the pill goes on a film. */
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
`,html:`<!-- The video site bar: the seek bar alone on its row, the buttons in pills under it. A pill is a div of the page's own around the controls it groups. The settings menu folds the quality, the speed and the audio into one button, and saver adds Data saver to the quality. click-shows="compact" makes a click show and hide the controls in a small box, and play or pause in a larger one. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom">
  <mbx-title heading="Tears of Steel" subheading="Blender Studio"></mbx-title>
  <mbx-start-button></mbx-start-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <mbx-control-bar fade-children click-shows="compact">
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
      <mbx-settings-menu>
        <mbx-quality-menu saver></mbx-quality-menu>
        <mbx-speed-menu rates="0.25 0.5 0.75 1 1.25 1.5 1.75 2"></mbx-speed-menu>
        <mbx-audio-menu></mbx-audio-menu>
      </mbx-settings-menu>
      <mbx-airplay-button></mbx-airplay-button>
      <mbx-pip-button></mbx-pip-button>
      <mbx-fullscreen-button></mbx-fullscreen-button>
    </div>
  </mbx-control-bar>
</mattebox-player>
`},{id:`broadcast`,name:`Broadcast`,description:`A broadcaster’s player after the SRG SSR theme: the times at the ends of the seek bar, a red start disc, near black menus. A compact box moves play and the skips to the middle. A stream with another version of the picture, such as sign language, gets a menu for it.`,media:`video`,shape:`16:9`,shows:[`layout tiers`,`menu parts`,`video versions`,`live button`],preview:J(`broadcast`),css:`/*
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
`,html:`<!-- A broadcaster's player, after the SRG SSR theme: the times at the ends of the seek bar, the transport at the left of the row under it, the menus at its right. The skips carry priority="0" so they stay when the bar collapses: a compact box moves them and play to the middle. The video menu shows when the stream has another version of the picture, such as one with sign language. -->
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
    <mbx-video-menu></mbx-video-menu>
    <mbx-audio-menu></mbx-audio-menu>
    <mbx-speed-menu></mbx-speed-menu>
    <mbx-subtitles-menu></mbx-subtitles-menu>
    <mbx-chapters-menu></mbx-chapters-menu>
    <mbx-airplay-button></mbx-airplay-button>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`},{id:`reel`,name:`Reel`,description:`The seek bar on the floor of the box, always shown, the buttons and the time left above it. It starts with Data saver on, offered in place of the qualities, and one settings button keeps every menu in a narrow box.`,media:`video`,shape:`16:9`,shows:[`data saver on`,`settings menu`,`row order`,`container queries`],preview:J(`reel`),css:`/*
 * Reel: the seek bar is the bottom edge of the box, always shown, and the
 * buttons sit on top of it and fade when the pointer rests. The time left
 * goes with the buttons, and the start button is a disc. A narrow box
 * keeps play, the time left, the settings and fullscreen, and drops the
 * rest in tiers. Every menu is in the settings, so none is lost.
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

/* The tiers. Below 520px picture in picture goes; below 400px the volume
   goes too. Play, the time left, the settings and fullscreen stay at any
   width. The bar's own collapse, by priority, is the safety
   net between the steps, and all there is on Chromium 76, which drops
   these rules. */
@container (width < 520px) {
  mbx-pip-button {
    display: none;
  }
}

@container (width < 400px) {
  mbx-volume {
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

/* Under the pointer the stock button gives its glyph the surface colour,
   for the plate this preset removes. The glyph keeps the text colour here,
   or it is dark on the dark disc. */
mbx-start-button::part(button):hover {
  background: rgba(11, 12, 14, 0.9);
  color: var(--mbx-text);
}
`,html:`<!-- The seek bar on the floor of the box, the buttons above it, no skips. The time left leaves the seek row with slot="". The settings menu holds every menu, so a narrow box loses none of them. The player starts with Data saver on: saver="balanced" on the player is the level, and the other saver attributes there are the cap of each level in kilobits per second. saver="only" makes the quality menu Data saver alone, without the qualities. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom" saver="balanced" saver-balanced="1200" saver-strong="950" saver-maximum="500">
  <mbx-start-button></mbx-start-button>
  <mbx-error-screen></mbx-error-screen>
  <mbx-control-bar>
    <mbx-seek-bar></mbx-seek-bar>
    <mbx-play-button></mbx-play-button>
    <mbx-remaining-time slot=""></mbx-remaining-time>
    <mbx-live-button slot=""></mbx-live-button>
    <mbx-volume></mbx-volume>
    <mbx-spacer></mbx-spacer>
    <mbx-settings-menu>
      <mbx-quality-menu saver="only"></mbx-quality-menu>
      <mbx-subtitles-menu></mbx-subtitles-menu>
      <mbx-audio-menu></mbx-audio-menu>
      <mbx-speed-menu></mbx-speed-menu>
      <mbx-chapters-menu></mbx-chapters-menu>
    </mbx-settings-menu>
    <mbx-pip-button></mbx-pip-button>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`},{id:`phone`,name:`Phone`,description:`A shade over the picture, play and the skips in its middle, the seek bar at the foot. The settings open as a sheet, with Data saver in place of the qualities, the speed and the chapters. A tap or a click on the picture hides the controls and the next one shows them.`,media:`video`,shape:`9:16`,shows:[`settings sheet`,`data saver`,`page elements`,`click-shows`],preview:J(`phone`),css:`/*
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

/* The title is one line at the top at any size, beside the corner's three
   buttons, and it goes with the rest. The shade is the scrim, so the
   title's own band goes. */
mbx-title {
  top: 0;
  bottom: auto;
  display: flex;
  align-items: flex-start;
  padding: 1em 9em 0 1em;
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
`,html:`<!-- A phone player: a shade over the picture, play and the skips in its middle, mute, AirPlay and picture in picture in a top corner, the seek bar and three buttons at the foot. The settings menu holds Data saver, the speed, the audio and the chapters, and opens as a sheet from the foot of a small player. saver="only" makes the quality menu Data saver alone, without the qualities. subtitle-size="large" starts the subtitles at a size for a small screen. The shade, the middle and the corner are the page's own elements inside the player. -->
<mattebox-player src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" poster="https://storage.googleapis.com/shaka-asset-icons/tears_of_steel.png" chapters="https://demo.mattebox.ch/chapters/tears-of-steel.vtt" crossorigin="anonymous" controls="custom" subtitle-size="large">
  <div class="shade"></div>
  <mbx-title heading="Tears of Steel" subheading="Blender Studio"></mbx-title>
  <mbx-error-screen></mbx-error-screen>
  <mbx-spinner></mbx-spinner>
  <div class="corner">
    <mbx-mute-button></mbx-mute-button>
    <mbx-airplay-button></mbx-airplay-button>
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
    <mbx-settings-menu>
      <mbx-quality-menu saver="only"></mbx-quality-menu>
      <mbx-speed-menu></mbx-speed-menu>
      <mbx-audio-menu></mbx-audio-menu>
      <mbx-chapters-menu></mbx-chapters-menu>
    </mbx-settings-menu>
    <mbx-fullscreen-button></mbx-fullscreen-button>
  </mbx-control-bar>
</mattebox-player>
`},{id:`radio`,name:`Radio`,description:`Sound alone, after the audio layout of the SRG SSR theme: the poster fills the box, the bar stays, and play is a white disc between the skips. The poster is grey while paused and in colour while it plays.`,media:`audio`,shape:`16:9`,shows:[`audio`,`state attributes`,`the poster as the picture`,`a bar that stays`],preview:J(`radio`),css:`/*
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
  transition: filter 0.6s;
}

/* The poster follows the sound: grey while it is paused, in colour while
   it plays. The player reports its state as attributes on itself (its
   guide, chapter 03). */
mattebox-player[paused] > video {
  filter: grayscale(1) brightness(0.75);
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
`,html:`<!-- Sound alone, after the audio layout of the SRG SSR theme: the poster fills the box, the title sits at its top, and the bar stays at its foot. The poster is grey while the sound is paused and in colour while it plays. Play is a white disc in the middle of the row, between the skips. The seek bar shows no picture: preview="none" leaves the time and the chapter in its preview, and scrub="false" keeps a drag from writing frames. -->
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
`},{id:`strip`,name:`Audio bar`,description:`Sound alone as one black row, after the audio only mode of the SRG SSR theme: no picture, a player as tall as its bar, and the speed as a value in a pill.`,media:`audio`,shape:`fill`,shows:[`audio`,`slot=""`,`the speed as a value`],preview:J(`strip`),css:`/*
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
`,html:`<!-- Sound alone as one black bar, after the audio only mode of the SRG SSR theme: no picture, and a row as wide as the page gives it. The times and the seek bar leave the seek row with slot="" and sit among the buttons. The speed shows as its value, and label-normal names the normal rate "1×" in the menu and on the button. layout="regular" fixes the size tier: a box this low is compact by its height, and a compact bar shows one time. The seek bar shows no picture: preview="none" leaves the time and the chapter in its preview, and scrub="false" keeps a drag from writing frames. -->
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
`},{id:`podcast`,name:`Podcast`,description:`A light card: the artwork and the title, a play button whose ring fills with the position, the skips, the chapters, and a speed up to 3×.`,media:`audio`,shape:`fill`,shows:[`audio`,`--mbx-progress`,`chapters`,`light theme tokens`],preview:J(`podcast`),css:`/*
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
  width: min(100% - 2.5em, 28.5em);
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
}

mbx-skip-button::part(button):hover {
  border-color: var(--mbx-text);
  background: #efede7;
}

/* The ring of play is the position: dark up to it, pale after. The player
   writes --mbx-progress on itself, from 0 to 1. The disc is painted to the
   inside of the border, and the ring under the border. */
mbx-play-button::part(button) {
  --face: #faf9f6;
  border: 4px solid transparent;
  background:
    linear-gradient(var(--face), var(--face)) padding-box,
    conic-gradient(var(--mbx-text) calc(var(--mbx-progress, 0) * 360deg), #cfccc4 0) border-box;
}

mbx-play-button::part(button):hover {
  --face: #efede7;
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

/* The menus: light popups, coloured by the tokens above. */
mbx-control-bar *::part(popup) {
  border-radius: 1em;
  color: var(--mbx-text);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.08),
    0 0.75em 2em rgba(0, 0, 0, 0.22);
}

mbx-control-bar *::part(item) {
  border-radius: 0.7143em;
}
`,html:`<!-- A light card for a stream without a picture. The title draws the artwork beside the name, the bar sits under it, and both are in flow: the card is as tall as its content. The title has \`full\`, so a compact player keeps the artwork and the show. The ring of the play button fills with the position, from the --mbx-progress the player writes. The speed goes up to 3, and its priority="3" keeps it longer than the chapters in a narrow card. The seek bar shows no picture: preview="none" leaves the time and the chapter in its preview, and scrub="false" keeps a drag from writing frames. -->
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
    <mbx-chapters-menu></mbx-chapters-menu>
    <mbx-speed-menu priority="3" rates="0.8 1 1.2 1.5 1.75 2 2.5 3"></mbx-speed-menu>
  </mbx-control-bar>
</mattebox-player>
`}],eb=_6[0];function tb(e){return _6.find(t=>t.id===e)}var nb=`https://storage.googleapis.com/shaka-asset-icons`,rb=`https://demo.mattebox.ch/chapters`,ib=[{label:`Video, with chapters`,media:`video`,heading:`Tears of Steel`,subheading:`Blender Studio`,url:`https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8`,poster:`${nb}/tears_of_steel.png`,chapters:`${rb}/tears-of-steel.vtt`,crossorigin:`anonymous`},{label:`Video with DRM`,media:`video`,heading:`Angel One`,subheading:`Widevine`,url:`https://storage.googleapis.com/shaka-demo-assets/angel-one-widevine/dash.mpd`,licenseUrl:`https://cwip-shaka-proxy.appspot.com/no_auth`,poster:`${nb}/angel_one.png`},{label:`Audio only`,media:`audio`,heading:`Tears of Steel`,subheading:`Blender Studio, sound only`,url:`https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8?filter=(type%3D%3D%22audio%22)`,poster:`https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png`,chapters:`${rb}/tears-of-steel.vtt`,crossorigin:`anonymous`},{label:`Live`,media:`video`,heading:`Test picture`,subheading:`DASH-IF live simulator`,url:`https://livesim2.dashif.org/livesim2/testpic_2s/Manifest.mpd`},{label:`Live with DVR`,media:`video`,heading:`RTS Info`,subheading:`Live, with two hours behind it`,url:`https://rtsinfo-d.akamaized.net/out/v1/lsvs/rts-info/cmaf/hls-master.m3u8?dw=7201`}];function ab(e){return ib.find(t=>t.url===e)}var ob=[`css`,`html`],sb={css:`theme.css`,html:`player.html`},cb=`mattebox.editor.workspace`;function lb(){return{css:eb.css,html:eb.html,preset:eb.id}}function ub(e){let t=tb(e.preset);return t!==void 0&&t.css===e.css&&t.html===e.html}function db(e,t){let n=c3(e.html),r=n===null?void 0:ab(n.url),i=n!==null&&(r===void 0||r.media===t.media)?u3(t.html,n):t.html;return{css:t.css,html:i,preset:t.id}}function fb(e){if(typeof e!=`object`||!e)return null;let{css:t,html:n,preset:r}=e;return typeof t!=`string`||typeof n!=`string`||typeof r!=`string`?null:{css:t,html:n,preset:r}}function pb(e){try{let t=e.getItem(cb);return t===null?null:fb(JSON.parse(t))}catch{return null}}function mb(e,t){try{e.setItem(cb,JSON.stringify(t))}catch{}}var hb=`#share=`;function gb(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function _b(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`).padEnd(Math.ceil(e.length/4)*4,`=`);return Uint8Array.from(atob(t),e=>e.charCodeAt(0))}async function e8(e,t){let n=new ReadableStream({start(t){t.enqueue(e),t.close()}});return new Uint8Array(await new Response(n.pipeThrough(t)).arrayBuffer())}async function t8(e){return hb+gb(await e8(new TextEncoder().encode(JSON.stringify(e)),new CompressionStream(`deflate-raw`)))}async function n8(e){if(!e.startsWith(`#share=`))return null;try{let t=await e8(_b(e.slice(7)),new DecompressionStream(`deflate-raw`));return fb(JSON.parse(new TextDecoder().decode(t)))}catch{return null}}p6.define(),u6.define(),he.define(),_e.define();function Y(e){let t=document.getElementById(e);if(t===null)throw Error(`#${e} is not on the page`);return t}Y(`logo`).src=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20400%20400'%20width='400'%20height='400'%20role='img'%20aria-labelledby='mattebox-logo-title'%3e%3ctitle%20id='mattebox-logo-title'%3eMattebox%3c/title%3e%3crect%20width='400'%20height='400'%20rx='48'%20fill='%23f3ede4'/%3e%3c!--%20light-facing%20panels%20--%3e%3cpolygon%20points='60,72%20340,72%20254,144%20146,144'%20fill='%232b2b30'/%3e%3cpolygon%20points='48,84%20134,156%20134,244%2048,316'%20fill='%232b2b30'/%3e%3c!--%20shadow-facing%20panels%20--%3e%3cpolygon%20points='60,328%20340,328%20254,256%20146,256'%20fill='%23e0543c'/%3e%3cpolygon%20points='352,84%20266,156%20266,244%20352,316'%20fill='%23e0543c'/%3e%3c/svg%3e`;var r8=Y(`editor`),X=Y(`preview`),i8=Y(`split`),a8=Y(`status`);function Z(e){a8.textContent=e}var o8=Y(`confirm`),s8=Y(`confirm-text`);function c8(e){return s8.textContent=e,o8.returnValue=``,o8.showModal(),new Promise(e=>{o8.addEventListener(`close`,()=>e(o8.returnValue===`ok`),{once:!0})})}h6(Y(`theme-menu-button`),Y(`theme-menu`)),h6(Y(`view-menu-button`),Y(`view-menu`));var l8=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,u8=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,d8=`mattebox.editor.theme`,f8=Y(`theme-toggle`),p8=window.matchMedia(`(prefers-color-scheme: dark)`);function m8(){let e=document.documentElement.dataset.theme;return e===`light`||e===`dark`?e:p8.matches?`dark`:`light`}function h8(){let e=m8()===`dark`;f8.innerHTML=e?u8:l8;let t=`Colour scheme: ${e?`dark`:`light`}. Switch to ${e?`light`:`dark`}`;f8.title=t,f8.setAttribute(`aria-label`,t),r8.theme=e}f8.addEventListener(`click`,()=>{document.documentElement.dataset.theme=m8()===`dark`?`light`:`dark`;try{localStorage.setItem(d8,m8())}catch{}h8()}),p8.addEventListener(`change`,h8);var Q=await async function(){let e=await n8(location.hash);return e===null?pb(localStorage)??lb():(Z(`Opened a shared theme.`),e)}(),g8=Y(`preset-button`),_8=Y(`gallery`),ex=Y(`stream`);_8.presets=_6;for(let[e,t]of ib.entries())ex.append(new Option(t.label,String(e)));var tx=new Option(`Another URL, in the markup`,`other`);ex.append(tx);function nx(){let e=tb(Q.preset),t=e===void 0?`Your own`:ub(Q)?e.name:`${e.name}, edited`;g8.textContent=t,g8.setAttribute(`aria-label`,`Preset: ${t}. Open the gallery`);let n=c3(Q.html),r=n===null?void 0:ab(n.url);tx.hidden=r!==void 0,ex.value=r===void 0?`other`:String(ib.indexOf(r))}function rx(){r8.open(`css`,`css`,Q.css),r8.open(`html`,`html`,Q.html),X.css=Q.css,X.html=Q.html,mb(localStorage,Q),nx()}var ix={css:50,html:300},ax=new Map;r8.addEventListener(`document-change`,e=>{let{id:t,value:n}=e.detail;(t===`css`||t===`html`)&&(Q={...Q,[t]:n},clearTimeout(ax.get(t)),ax.set(t,setTimeout(()=>{ax.delete(t),t===`css`?X.css=Q.css:X.html=Q.html},ix[t])),mb(localStorage,Q),nx())});function ox(e){for(let e of ob)clearTimeout(ax.get(e));ax.clear(),Q=e,rx()}rx();var $=function(e){let t={};try{let n=e.getItem(r6),r=n===null?null:JSON.parse(n);typeof r==`object`&&r&&(t=r)}catch{}return{dock:o6(t.dock)?t.dock:i6.dock,split:typeof t.split==`number`?a6(t.split):i6.split,ratio:s6(t.ratio)?t.ratio:i6.ratio,tab:t.tab===`css`||t.tab===`html`?t.tab:i6.tab}}(localStorage);function sx(e){$={...$,...e},function(e,t){try{e.setItem(r6,JSON.stringify(t))}catch{}}(localStorage,$)}var cx=function(e,t){let n=[...e.querySelectorAll(`[role="tab"][data-tab]`)];if(n.length===0)throw Error(`the tab list has no tabs`);let r=e=>e.dataset.tab??``,i=r(n[0]),a=()=>{for(let e of n){let t=r(e)===i;e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}},o=(e,o)=>{if(!n.some(t=>r(t)===e))throw Error(`${e} is not a tab`);let s=e!==i;i=e,a(),s&&o&&t(e)};for(let[e,t]of n.entries())t.addEventListener(`click`,()=>o(r(t),!0)),t.addEventListener(`keydown`,t=>{let i=t.key===`ArrowRight`?1:t.key===`ArrowLeft`?-1:0;if(i===0)return;t.preventDefault();let a=n[(e+i+n.length)%n.length];o(r(a),!0),a.focus()});return a(),{select:e=>o(e,!1),get active(){return i}}}(Y(`tabs`),e=>{r8.show(e),r8.focus(),sx({tab:e})});cx.select($.tab),r8.show($.tab);var lx=[...document.querySelectorAll(`[data-dock]`)];function ux(){for(let e of lx)e.setAttribute(`aria-checked`,String(e.dataset.dock===$.dock))}for(let e of lx)e.addEventListener(`click`,()=>{let t=t6.find(t=>t===e.dataset.dock)??`right`;i8.dock=t,sx({dock:t}),ux()});i8.dock=$.dock,i8.split=$.split,ux(),i8.addEventListener(`split-change`,()=>{sx({split:i8.split})});var dx=Y(`ratio`);for(let e of n6)dx.append(new Option(e===`fill`?`Fill the pane`:e,e));function fx(e){dx.value=e,X.ratio=e,sx({ratio:e})}fx($.ratio),dx.addEventListener(`change`,()=>{fx(s6(dx.value)?dx.value:`fill`)});var px=Y(`player-size`);X.addEventListener(`player-size`,e=>{let{width:t,height:n}=e.detail;px.textContent=t===0?``:`${t} × ${n}`}),h8();var mx=Y(`pick`);mx.addEventListener(`click`,()=>{X.picking=!X.picking,mx.setAttribute(`aria-pressed`,String(X.picking)),X.picking&&Z(`Point at the player and press. A rule for what you press goes into theme.css.`)}),X.addEventListener(`pick-end`,()=>{mx.setAttribute(`aria-pressed`,`false`)}),X.addEventListener(`part-pick`,e=>{let{selector:t}=e.detail;cx.select(`css`),sx({tab:`css`}),r8.appendText(`css`,function(e){return`
${e} {
  
}
`}(t),3),Z(`Added a rule for ${t} to theme.css.`)}),g8.addEventListener(`click`,()=>{_8.open(Q.preset)}),_8.addEventListener(`preset-choose`,async e=>{let t=tb(e.detail.id);if(t===void 0||!(ub(Q)||await c8(`Replace both documents with the ${t.name} preset? Your edits will be lost.`)))return;let n=c3(Q.html)?.url;ox(db(Q,t)),s6(t.shape)&&fx(t.shape);let r=c3(Q.html),i=r===null?void 0:ab(r.url);Z(i!==void 0&&r?.url!==n?`Applied the ${t.name} preset. It plays ${i.label}, the kind of stream it is drawn for.`:`Applied the ${t.name} preset.`)}),ex.addEventListener(`change`,()=>{let e=ib[Number(ex.value)];e===void 0?nx():(ox({...Q,html:u3(Q.html,e)}),Z(`The markup now plays ${e.label}.`))});async function hx(e,t){try{await navigator.clipboard.writeText(e),Z(`Copied ${t}.`)}catch{Z(`Could not copy ${t}: the browser refused the clipboard.`)}}Y(`copy-css`).addEventListener(`click`,()=>hx(Q.css,sb.css)),Y(`copy-html`).addEventListener(`click`,()=>hx(Q.html,sb.html));function gx(e,t,n){let r=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement(`a`);i.href=r,i.download=e,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}Y(`download`).addEventListener(`click`,()=>{gx(sb.css,Q.css,`text/css`),gx(sb.html,Q.html,`text/html`),Z(`Downloaded ${sb.css} and ${sb.html}.`)}),Y(`share`).addEventListener(`click`,async()=>{let e=await t8(Q),t=new URL(location.href);t.hash=e,history.replaceState(history.state,``,t),await hx(t.href,`a link to this theme`)}),Y(`reset`).addEventListener(`click`,async()=>{if(!await c8(`Forget the documents and start again from the default preset?`))return;{let e=localStorage;try{e.removeItem(cb)}catch{}}let e=new URL(location.href);e.hash=``,history.replaceState(history.state,``,e),ox(lb()),Z(`Back to the default preset.`)});