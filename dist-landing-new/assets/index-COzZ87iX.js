(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))u(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const p of f.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&u(p)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function u(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();var dl={exports:{}},Ts={},fl={exports:{}},xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Od;function Rh(){if(Od)return xe;Od=1;var r=Symbol.for("react.element"),o=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),p=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),w=Symbol.iterator;function R(E){return E===null||typeof E!="object"?null:(E=w&&E[w]||E["@@iterator"],typeof E=="function"?E:null)}var z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},O=Object.assign,A={};function P(E,M,oe){this.props=E,this.context=M,this.refs=A,this.updater=oe||z}P.prototype.isReactComponent={},P.prototype.setState=function(E,M){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,M,"setState")},P.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function N(){}N.prototype=P.prototype;function L(E,M,oe){this.props=E,this.context=M,this.refs=A,this.updater=oe||z}var D=L.prototype=new N;D.constructor=L,O(D,P.prototype),D.isPureReactComponent=!0;var $=Array.isArray,H=Object.prototype.hasOwnProperty,K={current:null},Y={key:!0,ref:!0,__self:!0,__source:!0};function me(E,M,oe){var ie,ue={},he=null,ee=null;if(M!=null)for(ie in M.ref!==void 0&&(ee=M.ref),M.key!==void 0&&(he=""+M.key),M)H.call(M,ie)&&!Y.hasOwnProperty(ie)&&(ue[ie]=M[ie]);var ce=arguments.length-2;if(ce===1)ue.children=oe;else if(1<ce){for(var Ne=Array(ce),Qe=0;Qe<ce;Qe++)Ne[Qe]=arguments[Qe+2];ue.children=Ne}if(E&&E.defaultProps)for(ie in ce=E.defaultProps,ce)ue[ie]===void 0&&(ue[ie]=ce[ie]);return{$$typeof:r,type:E,key:he,ref:ee,props:ue,_owner:K.current}}function ge(E,M){return{$$typeof:r,type:E.type,key:M,ref:E.ref,props:E.props,_owner:E._owner}}function Ce(E){return typeof E=="object"&&E!==null&&E.$$typeof===r}function De(E){var M={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(oe){return M[oe]})}var fe=/\/+/g;function ve(E,M){return typeof E=="object"&&E!==null&&E.key!=null?De(""+E.key):M.toString(36)}function ye(E,M,oe,ie,ue){var he=typeof E;(he==="undefined"||he==="boolean")&&(E=null);var ee=!1;if(E===null)ee=!0;else switch(he){case"string":case"number":ee=!0;break;case"object":switch(E.$$typeof){case r:case o:ee=!0}}if(ee)return ee=E,ue=ue(ee),E=ie===""?"."+ve(ee,0):ie,$(ue)?(oe="",E!=null&&(oe=E.replace(fe,"$&/")+"/"),ye(ue,M,oe,"",function(Qe){return Qe})):ue!=null&&(Ce(ue)&&(ue=ge(ue,oe+(!ue.key||ee&&ee.key===ue.key?"":(""+ue.key).replace(fe,"$&/")+"/")+E)),M.push(ue)),1;if(ee=0,ie=ie===""?".":ie+":",$(E))for(var ce=0;ce<E.length;ce++){he=E[ce];var Ne=ie+ve(he,ce);ee+=ye(he,M,oe,Ne,ue)}else if(Ne=R(E),typeof Ne=="function")for(E=Ne.call(E),ce=0;!(he=E.next()).done;)he=he.value,Ne=ie+ve(he,ce++),ee+=ye(he,M,oe,Ne,ue);else if(he==="object")throw M=String(E),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.");return ee}function de(E,M,oe){if(E==null)return E;var ie=[],ue=0;return ye(E,ie,"","",function(he){return M.call(oe,he,ue++)}),ie}function Pe(E){if(E._status===-1){var M=E._result;M=M(),M.then(function(oe){(E._status===0||E._status===-1)&&(E._status=1,E._result=oe)},function(oe){(E._status===0||E._status===-1)&&(E._status=2,E._result=oe)}),E._status===-1&&(E._status=0,E._result=M)}if(E._status===1)return E._result.default;throw E._result}var be={current:null},B={transition:null},te={ReactCurrentDispatcher:be,ReactCurrentBatchConfig:B,ReactCurrentOwner:K};function q(){throw Error("act(...) is not supported in production builds of React.")}return xe.Children={map:de,forEach:function(E,M,oe){de(E,function(){M.apply(this,arguments)},oe)},count:function(E){var M=0;return de(E,function(){M++}),M},toArray:function(E){return de(E,function(M){return M})||[]},only:function(E){if(!Ce(E))throw Error("React.Children.only expected to receive a single React element child.");return E}},xe.Component=P,xe.Fragment=i,xe.Profiler=c,xe.PureComponent=L,xe.StrictMode=u,xe.Suspense=x,xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=te,xe.act=q,xe.cloneElement=function(E,M,oe){if(E==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+E+".");var ie=O({},E.props),ue=E.key,he=E.ref,ee=E._owner;if(M!=null){if(M.ref!==void 0&&(he=M.ref,ee=K.current),M.key!==void 0&&(ue=""+M.key),E.type&&E.type.defaultProps)var ce=E.type.defaultProps;for(Ne in M)H.call(M,Ne)&&!Y.hasOwnProperty(Ne)&&(ie[Ne]=M[Ne]===void 0&&ce!==void 0?ce[Ne]:M[Ne])}var Ne=arguments.length-2;if(Ne===1)ie.children=oe;else if(1<Ne){ce=Array(Ne);for(var Qe=0;Qe<Ne;Qe++)ce[Qe]=arguments[Qe+2];ie.children=ce}return{$$typeof:r,type:E.type,key:ue,ref:he,props:ie,_owner:ee}},xe.createContext=function(E){return E={$$typeof:p,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},E.Provider={$$typeof:f,_context:E},E.Consumer=E},xe.createElement=me,xe.createFactory=function(E){var M=me.bind(null,E);return M.type=E,M},xe.createRef=function(){return{current:null}},xe.forwardRef=function(E){return{$$typeof:h,render:E}},xe.isValidElement=Ce,xe.lazy=function(E){return{$$typeof:g,_payload:{_status:-1,_result:E},_init:Pe}},xe.memo=function(E,M){return{$$typeof:v,type:E,compare:M===void 0?null:M}},xe.startTransition=function(E){var M=B.transition;B.transition={};try{E()}finally{B.transition=M}},xe.unstable_act=q,xe.useCallback=function(E,M){return be.current.useCallback(E,M)},xe.useContext=function(E){return be.current.useContext(E)},xe.useDebugValue=function(){},xe.useDeferredValue=function(E){return be.current.useDeferredValue(E)},xe.useEffect=function(E,M){return be.current.useEffect(E,M)},xe.useId=function(){return be.current.useId()},xe.useImperativeHandle=function(E,M,oe){return be.current.useImperativeHandle(E,M,oe)},xe.useInsertionEffect=function(E,M){return be.current.useInsertionEffect(E,M)},xe.useLayoutEffect=function(E,M){return be.current.useLayoutEffect(E,M)},xe.useMemo=function(E,M){return be.current.useMemo(E,M)},xe.useReducer=function(E,M,oe){return be.current.useReducer(E,M,oe)},xe.useRef=function(E){return be.current.useRef(E)},xe.useState=function(E){return be.current.useState(E)},xe.useSyncExternalStore=function(E,M,oe){return be.current.useSyncExternalStore(E,M,oe)},xe.useTransition=function(){return be.current.useTransition()},xe.version="18.3.1",xe}var Ld;function Dl(){return Ld||(Ld=1,fl.exports=Rh()),fl.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ad;function _h(){if(Ad)return Ts;Ad=1;var r=Dl(),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),u=Object.prototype.hasOwnProperty,c=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function p(h,x,v){var g,w={},R=null,z=null;v!==void 0&&(R=""+v),x.key!==void 0&&(R=""+x.key),x.ref!==void 0&&(z=x.ref);for(g in x)u.call(x,g)&&!f.hasOwnProperty(g)&&(w[g]=x[g]);if(h&&h.defaultProps)for(g in x=h.defaultProps,x)w[g]===void 0&&(w[g]=x[g]);return{$$typeof:o,type:h,key:R,ref:z,props:w,_owner:c.current}}return Ts.Fragment=i,Ts.jsx=p,Ts.jsxs=p,Ts}var Md;function Ph(){return Md||(Md=1,dl.exports=_h()),dl.exports}var a=Ph(),j=Dl(),ai={},pl={exports:{}},Nt={},ml={exports:{}},hl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zd;function Th(){return zd||(zd=1,(function(r){function o(B,te){var q=B.length;B.push(te);e:for(;0<q;){var E=q-1>>>1,M=B[E];if(0<c(M,te))B[E]=te,B[q]=M,q=E;else break e}}function i(B){return B.length===0?null:B[0]}function u(B){if(B.length===0)return null;var te=B[0],q=B.pop();if(q!==te){B[0]=q;e:for(var E=0,M=B.length,oe=M>>>1;E<oe;){var ie=2*(E+1)-1,ue=B[ie],he=ie+1,ee=B[he];if(0>c(ue,q))he<M&&0>c(ee,ue)?(B[E]=ee,B[he]=q,E=he):(B[E]=ue,B[ie]=q,E=ie);else if(he<M&&0>c(ee,q))B[E]=ee,B[he]=q,E=he;else break e}}return te}function c(B,te){var q=B.sortIndex-te.sortIndex;return q!==0?q:B.id-te.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;r.unstable_now=function(){return f.now()}}else{var p=Date,h=p.now();r.unstable_now=function(){return p.now()-h}}var x=[],v=[],g=1,w=null,R=3,z=!1,O=!1,A=!1,P=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(B){for(var te=i(v);te!==null;){if(te.callback===null)u(v);else if(te.startTime<=B)u(v),te.sortIndex=te.expirationTime,o(x,te);else break;te=i(v)}}function $(B){if(A=!1,D(B),!O)if(i(x)!==null)O=!0,Pe(H);else{var te=i(v);te!==null&&be($,te.startTime-B)}}function H(B,te){O=!1,A&&(A=!1,N(me),me=-1),z=!0;var q=R;try{for(D(te),w=i(x);w!==null&&(!(w.expirationTime>te)||B&&!De());){var E=w.callback;if(typeof E=="function"){w.callback=null,R=w.priorityLevel;var M=E(w.expirationTime<=te);te=r.unstable_now(),typeof M=="function"?w.callback=M:w===i(x)&&u(x),D(te)}else u(x);w=i(x)}if(w!==null)var oe=!0;else{var ie=i(v);ie!==null&&be($,ie.startTime-te),oe=!1}return oe}finally{w=null,R=q,z=!1}}var K=!1,Y=null,me=-1,ge=5,Ce=-1;function De(){return!(r.unstable_now()-Ce<ge)}function fe(){if(Y!==null){var B=r.unstable_now();Ce=B;var te=!0;try{te=Y(!0,B)}finally{te?ve():(K=!1,Y=null)}}else K=!1}var ve;if(typeof L=="function")ve=function(){L(fe)};else if(typeof MessageChannel<"u"){var ye=new MessageChannel,de=ye.port2;ye.port1.onmessage=fe,ve=function(){de.postMessage(null)}}else ve=function(){P(fe,0)};function Pe(B){Y=B,K||(K=!0,ve())}function be(B,te){me=P(function(){B(r.unstable_now())},te)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_continueExecution=function(){O||z||(O=!0,Pe(H))},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return R},r.unstable_getFirstCallbackNode=function(){return i(x)},r.unstable_next=function(B){switch(R){case 1:case 2:case 3:var te=3;break;default:te=R}var q=R;R=te;try{return B()}finally{R=q}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(B,te){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var q=R;R=B;try{return te()}finally{R=q}},r.unstable_scheduleCallback=function(B,te,q){var E=r.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?E+q:E):q=E,B){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=q+M,B={id:g++,callback:te,priorityLevel:B,startTime:q,expirationTime:M,sortIndex:-1},q>E?(B.sortIndex=q,o(v,B),i(x)===null&&B===i(v)&&(A?(N(me),me=-1):A=!0,be($,q-E))):(B.sortIndex=M,o(x,B),O||z||(O=!0,Pe(H))),B},r.unstable_shouldYield=De,r.unstable_wrapCallback=function(B){var te=R;return function(){var q=R;R=te;try{return B.apply(this,arguments)}finally{R=q}}}})(hl)),hl}var Dd;function Oh(){return Dd||(Dd=1,ml.exports=Th()),ml.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Id;function Lh(){if(Id)return Nt;Id=1;var r=Dl(),o=Oh();function i(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var u=new Set,c={};function f(e,t){p(e,t),p(e+"Capture",t)}function p(e,t){for(c[e]=t,e=0;e<t.length;e++)u.add(t[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},w={};function R(e){return x.call(w,e)?!0:x.call(g,e)?!1:v.test(e)?w[e]=!0:(g[e]=!0,!1)}function z(e,t,n,s){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return s?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function O(e,t,n,s){if(t===null||typeof t>"u"||z(e,t,n,s))return!0;if(s)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function A(e,t,n,s,l,d,m){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=s,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=d,this.removeEmptyString=m}var P={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){P[e]=new A(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];P[t]=new A(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){P[e]=new A(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){P[e]=new A(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){P[e]=new A(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){P[e]=new A(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){P[e]=new A(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){P[e]=new A(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){P[e]=new A(e,5,!1,e.toLowerCase(),null,!1,!1)});var N=/[\-:]([a-z])/g;function L(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(N,L);P[t]=new A(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(N,L);P[t]=new A(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(N,L);P[t]=new A(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){P[e]=new A(e,1,!1,e.toLowerCase(),null,!1,!1)}),P.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){P[e]=new A(e,1,!1,e.toLowerCase(),null,!0,!0)});function D(e,t,n,s){var l=P.hasOwnProperty(t)?P[t]:null;(l!==null?l.type!==0:s||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(O(t,n,l,s)&&(n=null),s||l===null?R(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,s=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,s?e.setAttributeNS(s,t,n):e.setAttribute(t,n))))}var $=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),K=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),me=Symbol.for("react.strict_mode"),ge=Symbol.for("react.profiler"),Ce=Symbol.for("react.provider"),De=Symbol.for("react.context"),fe=Symbol.for("react.forward_ref"),ve=Symbol.for("react.suspense"),ye=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),Pe=Symbol.for("react.lazy"),be=Symbol.for("react.offscreen"),B=Symbol.iterator;function te(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var q=Object.assign,E;function M(e){if(E===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);E=t&&t[1]||""}return`
`+E+e}var oe=!1;function ie(e,t){if(!e||oe)return"";oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(T){var s=T}Reflect.construct(e,[],t)}else{try{t.call()}catch(T){s=T}e.call(t.prototype)}else{try{throw Error()}catch(T){s=T}e()}}catch(T){if(T&&s&&typeof T.stack=="string"){for(var l=T.stack.split(`
`),d=s.stack.split(`
`),m=l.length-1,y=d.length-1;1<=m&&0<=y&&l[m]!==d[y];)y--;for(;1<=m&&0<=y;m--,y--)if(l[m]!==d[y]){if(m!==1||y!==1)do if(m--,y--,0>y||l[m]!==d[y]){var b=`
`+l[m].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=m&&0<=y);break}}}finally{oe=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?M(e):""}function ue(e){switch(e.tag){case 5:return M(e.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return e=ie(e.type,!1),e;case 11:return e=ie(e.type.render,!1),e;case 1:return e=ie(e.type,!0),e;default:return""}}function he(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case K:return"Portal";case ge:return"Profiler";case me:return"StrictMode";case ve:return"Suspense";case ye:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case De:return(e.displayName||"Context")+".Consumer";case Ce:return(e._context.displayName||"Context")+".Provider";case fe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case de:return t=e.displayName||null,t!==null?t:he(e.type)||"Memo";case Pe:t=e._payload,e=e._init;try{return he(e(t))}catch{}}return null}function ee(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return he(t);case 8:return t===me?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ce(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ne(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qe(e){var t=Ne(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),s=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,d=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(m){s=""+m,d.call(this,m)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return s},setValue:function(m){s=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xn(e){e._valueTracker||(e._valueTracker=Qe(e))}function ot(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=Ne(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function it(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function mt(e,t){var n=t.checked;return q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ur(e,t){var n=t.defaultValue==null?"":t.defaultValue,s=t.checked!=null?t.checked:t.defaultChecked;n=ce(t.value!=null?t.value:n),e._wrapperState={initialChecked:s,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Tt(e,t){t=t.checked,t!=null&&D(e,"checked",t,!1)}function et(e,t){Tt(e,t);var n=ce(t.value),s=t.type;if(n!=null)s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Re(e,t.type,n):t.hasOwnProperty("defaultValue")&&Re(e,t.type,ce(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ne(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var s=t.type;if(!(s!=="submit"&&s!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Re(e,t,n){(t!=="number"||it(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ke=Array.isArray;function at(e,t,n,s){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&s&&(e[n].defaultSelected=!0)}else{for(n=""+ce(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,s&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function gn(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function cr(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(i(92));if(Ke(n)){if(1<n.length)throw Error(i(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ce(n)}}function Kt(e,t){var n=ce(t.value),s=ce(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),s!=null&&(e.defaultValue=""+s)}function Ks(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Gs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dr(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Gs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Wn,qr=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,s,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,s,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Wn=Wn||document.createElement("div"),Wn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Wn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xs=["Webkit","ms","Moz","O"];Object.keys(vn).forEach(function(e){Xs.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),vn[t]=vn[e]})});function Yr(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||vn.hasOwnProperty(e)&&vn[e]?(""+t).trim():t+"px"}function Qr(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var s=n.indexOf("--")===0,l=Yr(n,t[n],s);n==="float"&&(n="cssFloat"),s?e.setProperty(n,l):e[n]=l}}var ae=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function we(e,t){if(t){if(ae[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!="object")throw Error(i(62))}}function We(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fe=null;function ht(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var tt=null,nt=null,Et=null;function Bn(e){if(e=xs(e)){if(typeof tt!="function")throw Error(i(280));var t=e.stateNode;t&&(t=ko(t),tt(e.stateNode,e.type,t))}}function Hn(e){nt?Et?Et.push(e):Et=[e]:nt=e}function Js(){if(nt){var e=nt,t=Et;if(Et=nt=null,Bn(e),t)for(e=0;e<t.length;e++)Bn(t[e])}}function Kr(e,t){return e(t)}function Gt(){}var sn=!1;function Gr(e,t,n){if(sn)return e(t,n);sn=!0;try{return Kr(e,t,n)}finally{sn=!1,(nt!==null||Et!==null)&&(Gt(),Js())}}function wn(e,t){var n=e.stateNode;if(n===null)return null;var s=ko(n);if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(i(231,t,typeof n));return n}var fr=!1;if(h)try{var Be={};Object.defineProperty(Be,"passive",{get:function(){fr=!0}}),window.addEventListener("test",Be,Be),window.removeEventListener("test",Be,Be)}catch{fr=!1}function Ap(e,t,n,s,l,d,m,y,b){var T=Array.prototype.slice.call(arguments,3);try{t.apply(n,T)}catch(F){this.onError(F)}}var Xr=!1,Zs=null,eo=!1,Pi=null,Mp={onError:function(e){Xr=!0,Zs=e}};function zp(e,t,n,s,l,d,m,y,b){Xr=!1,Zs=null,Ap.apply(Mp,arguments)}function Dp(e,t,n,s,l,d,m,y,b){if(zp.apply(this,arguments),Xr){if(Xr){var T=Zs;Xr=!1,Zs=null}else throw Error(i(198));eo||(eo=!0,Pi=T)}}function Vn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function tu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function nu(e){if(Vn(e)!==e)throw Error(i(188))}function Ip(e){var t=e.alternate;if(!t){if(t=Vn(e),t===null)throw Error(i(188));return t!==e?null:e}for(var n=e,s=t;;){var l=n.return;if(l===null)break;var d=l.alternate;if(d===null){if(s=l.return,s!==null){n=s;continue}break}if(l.child===d.child){for(d=l.child;d;){if(d===n)return nu(l),e;if(d===s)return nu(l),t;d=d.sibling}throw Error(i(188))}if(n.return!==s.return)n=l,s=d;else{for(var m=!1,y=l.child;y;){if(y===n){m=!0,n=l,s=d;break}if(y===s){m=!0,s=l,n=d;break}y=y.sibling}if(!m){for(y=d.child;y;){if(y===n){m=!0,n=d,s=l;break}if(y===s){m=!0,s=d,n=l;break}y=y.sibling}if(!m)throw Error(i(189))}}if(n.alternate!==s)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function ru(e){return e=Ip(e),e!==null?su(e):null}function su(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=su(e);if(t!==null)return t;e=e.sibling}return null}var ou=o.unstable_scheduleCallback,iu=o.unstable_cancelCallback,Fp=o.unstable_shouldYield,Up=o.unstable_requestPaint,Ue=o.unstable_now,$p=o.unstable_getCurrentPriorityLevel,Ti=o.unstable_ImmediatePriority,au=o.unstable_UserBlockingPriority,to=o.unstable_NormalPriority,Wp=o.unstable_LowPriority,lu=o.unstable_IdlePriority,no=null,Xt=null;function Bp(e){if(Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(no,e,void 0,(e.current.flags&128)===128)}catch{}}var $t=Math.clz32?Math.clz32:qp,Hp=Math.log,Vp=Math.LN2;function qp(e){return e>>>=0,e===0?32:31-(Hp(e)/Vp|0)|0}var ro=64,so=4194304;function Jr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function oo(e,t){var n=e.pendingLanes;if(n===0)return 0;var s=0,l=e.suspendedLanes,d=e.pingedLanes,m=n&268435455;if(m!==0){var y=m&~l;y!==0?s=Jr(y):(d&=m,d!==0&&(s=Jr(d)))}else m=n&~l,m!==0?s=Jr(m):d!==0&&(s=Jr(d));if(s===0)return 0;if(t!==0&&t!==s&&(t&l)===0&&(l=s&-s,d=t&-t,l>=d||l===16&&(d&4194240)!==0))return t;if((s&4)!==0&&(s|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=s;0<t;)n=31-$t(t),l=1<<n,s|=e[n],t&=~l;return s}function Yp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qp(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,l=e.expirationTimes,d=e.pendingLanes;0<d;){var m=31-$t(d),y=1<<m,b=l[m];b===-1?((y&n)===0||(y&s)!==0)&&(l[m]=Yp(y,t)):b<=t&&(e.expiredLanes|=y),d&=~y}}function Oi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function uu(){var e=ro;return ro<<=1,(ro&4194240)===0&&(ro=64),e}function Li(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Zr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-$t(t),e[t]=n}function Kp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-$t(n),d=1<<l;t[l]=0,s[l]=-1,e[l]=-1,n&=~d}}function Ai(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-$t(n),l=1<<s;l&t|e[s]&t&&(e[s]|=t),n&=~l}}var Se=0;function cu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var du,Mi,fu,pu,mu,zi=!1,io=[],bn=null,kn=null,Nn=null,es=new Map,ts=new Map,jn=[],Gp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hu(e,t){switch(e){case"focusin":case"focusout":bn=null;break;case"dragenter":case"dragleave":kn=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":es.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ts.delete(t.pointerId)}}function ns(e,t,n,s,l,d){return e===null||e.nativeEvent!==d?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:d,targetContainers:[l]},t!==null&&(t=xs(t),t!==null&&Mi(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Xp(e,t,n,s,l){switch(t){case"focusin":return bn=ns(bn,e,t,n,s,l),!0;case"dragenter":return kn=ns(kn,e,t,n,s,l),!0;case"mouseover":return Nn=ns(Nn,e,t,n,s,l),!0;case"pointerover":var d=l.pointerId;return es.set(d,ns(es.get(d)||null,e,t,n,s,l)),!0;case"gotpointercapture":return d=l.pointerId,ts.set(d,ns(ts.get(d)||null,e,t,n,s,l)),!0}return!1}function xu(e){var t=qn(e.target);if(t!==null){var n=Vn(t);if(n!==null){if(t=n.tag,t===13){if(t=tu(n),t!==null){e.blockedOn=t,mu(e.priority,function(){fu(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ao(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ii(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);Fe=s,n.target.dispatchEvent(s),Fe=null}else return t=xs(n),t!==null&&Mi(t),e.blockedOn=n,!1;t.shift()}return!0}function gu(e,t,n){ao(e)&&n.delete(t)}function Jp(){zi=!1,bn!==null&&ao(bn)&&(bn=null),kn!==null&&ao(kn)&&(kn=null),Nn!==null&&ao(Nn)&&(Nn=null),es.forEach(gu),ts.forEach(gu)}function rs(e,t){e.blockedOn===t&&(e.blockedOn=null,zi||(zi=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Jp)))}function ss(e){function t(l){return rs(l,e)}if(0<io.length){rs(io[0],e);for(var n=1;n<io.length;n++){var s=io[n];s.blockedOn===e&&(s.blockedOn=null)}}for(bn!==null&&rs(bn,e),kn!==null&&rs(kn,e),Nn!==null&&rs(Nn,e),es.forEach(t),ts.forEach(t),n=0;n<jn.length;n++)s=jn[n],s.blockedOn===e&&(s.blockedOn=null);for(;0<jn.length&&(n=jn[0],n.blockedOn===null);)xu(n),n.blockedOn===null&&jn.shift()}var pr=$.ReactCurrentBatchConfig,lo=!0;function Zp(e,t,n,s){var l=Se,d=pr.transition;pr.transition=null;try{Se=1,Di(e,t,n,s)}finally{Se=l,pr.transition=d}}function em(e,t,n,s){var l=Se,d=pr.transition;pr.transition=null;try{Se=4,Di(e,t,n,s)}finally{Se=l,pr.transition=d}}function Di(e,t,n,s){if(lo){var l=Ii(e,t,n,s);if(l===null)ta(e,t,s,uo,n),hu(e,s);else if(Xp(l,e,t,n,s))s.stopPropagation();else if(hu(e,s),t&4&&-1<Gp.indexOf(e)){for(;l!==null;){var d=xs(l);if(d!==null&&du(d),d=Ii(e,t,n,s),d===null&&ta(e,t,s,uo,n),d===l)break;l=d}l!==null&&s.stopPropagation()}else ta(e,t,s,null,n)}}var uo=null;function Ii(e,t,n,s){if(uo=null,e=ht(s),e=qn(e),e!==null)if(t=Vn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=tu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return uo=e,null}function yu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($p()){case Ti:return 1;case au:return 4;case to:case Wp:return 16;case lu:return 536870912;default:return 16}default:return 16}}var Sn=null,Fi=null,co=null;function vu(){if(co)return co;var e,t=Fi,n=t.length,s,l="value"in Sn?Sn.value:Sn.textContent,d=l.length;for(e=0;e<n&&t[e]===l[e];e++);var m=n-e;for(s=1;s<=m&&t[n-s]===l[d-s];s++);return co=l.slice(e,1<s?1-s:void 0)}function fo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function po(){return!0}function wu(){return!1}function Ct(e){function t(n,s,l,d,m){this._reactName=n,this._targetInst=l,this.type=s,this.nativeEvent=d,this.target=m,this.currentTarget=null;for(var y in e)e.hasOwnProperty(y)&&(n=e[y],this[y]=n?n(d):d[y]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?po:wu,this.isPropagationStopped=wu,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=po)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=po)},persist:function(){},isPersistent:po}),t}var mr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ui=Ct(mr),os=q({},mr,{view:0,detail:0}),tm=Ct(os),$i,Wi,is,mo=q({},os,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==is&&(is&&e.type==="mousemove"?($i=e.screenX-is.screenX,Wi=e.screenY-is.screenY):Wi=$i=0,is=e),$i)},movementY:function(e){return"movementY"in e?e.movementY:Wi}}),bu=Ct(mo),nm=q({},mo,{dataTransfer:0}),rm=Ct(nm),sm=q({},os,{relatedTarget:0}),Bi=Ct(sm),om=q({},mr,{animationName:0,elapsedTime:0,pseudoElement:0}),im=Ct(om),am=q({},mr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),lm=Ct(am),um=q({},mr,{data:0}),ku=Ct(um),cm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fm[e])?!!t[e]:!1}function Hi(){return pm}var mm=q({},os,{key:function(e){if(e.key){var t=cm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=fo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hi,charCode:function(e){return e.type==="keypress"?fo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?fo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hm=Ct(mm),xm=q({},mo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nu=Ct(xm),gm=q({},os,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hi}),ym=Ct(gm),vm=q({},mr,{propertyName:0,elapsedTime:0,pseudoElement:0}),wm=Ct(vm),bm=q({},mo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),km=Ct(bm),Nm=[9,13,27,32],Vi=h&&"CompositionEvent"in window,as=null;h&&"documentMode"in document&&(as=document.documentMode);var jm=h&&"TextEvent"in window&&!as,ju=h&&(!Vi||as&&8<as&&11>=as),Su=" ",Eu=!1;function Cu(e,t){switch(e){case"keyup":return Nm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ru(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var hr=!1;function Sm(e,t){switch(e){case"compositionend":return Ru(t);case"keypress":return t.which!==32?null:(Eu=!0,Su);case"textInput":return e=t.data,e===Su&&Eu?null:e;default:return null}}function Em(e,t){if(hr)return e==="compositionend"||!Vi&&Cu(e,t)?(e=vu(),co=Fi=Sn=null,hr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ju&&t.locale!=="ko"?null:t.data;default:return null}}var Cm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _u(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Cm[e.type]:t==="textarea"}function Pu(e,t,n,s){Hn(s),t=vo(t,"onChange"),0<t.length&&(n=new Ui("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var ls=null,us=null;function Rm(e){Qu(e,0)}function ho(e){var t=wr(e);if(ot(t))return e}function _m(e,t){if(e==="change")return t}var Tu=!1;if(h){var qi;if(h){var Yi="oninput"in document;if(!Yi){var Ou=document.createElement("div");Ou.setAttribute("oninput","return;"),Yi=typeof Ou.oninput=="function"}qi=Yi}else qi=!1;Tu=qi&&(!document.documentMode||9<document.documentMode)}function Lu(){ls&&(ls.detachEvent("onpropertychange",Au),us=ls=null)}function Au(e){if(e.propertyName==="value"&&ho(us)){var t=[];Pu(t,us,e,ht(e)),Gr(Rm,t)}}function Pm(e,t,n){e==="focusin"?(Lu(),ls=t,us=n,ls.attachEvent("onpropertychange",Au)):e==="focusout"&&Lu()}function Tm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ho(us)}function Om(e,t){if(e==="click")return ho(t)}function Lm(e,t){if(e==="input"||e==="change")return ho(t)}function Am(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wt=typeof Object.is=="function"?Object.is:Am;function cs(e,t){if(Wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var l=n[s];if(!x.call(t,l)||!Wt(e[l],t[l]))return!1}return!0}function Mu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zu(e,t){var n=Mu(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Mu(n)}}function Du(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Du(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Iu(){for(var e=window,t=it();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=it(e.document)}return t}function Qi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Mm(e){var t=Iu(),n=e.focusedElem,s=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Du(n.ownerDocument.documentElement,n)){if(s!==null&&Qi(n)){if(t=s.start,e=s.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,d=Math.min(s.start,l);s=s.end===void 0?d:Math.min(s.end,l),!e.extend&&d>s&&(l=s,s=d,d=l),l=zu(n,d);var m=zu(n,s);l&&m&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==m.node||e.focusOffset!==m.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),d>s?(e.addRange(t),e.extend(m.node,m.offset)):(t.setEnd(m.node,m.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var zm=h&&"documentMode"in document&&11>=document.documentMode,xr=null,Ki=null,ds=null,Gi=!1;function Fu(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gi||xr==null||xr!==it(s)||(s=xr,"selectionStart"in s&&Qi(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ds&&cs(ds,s)||(ds=s,s=vo(Ki,"onSelect"),0<s.length&&(t=new Ui("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=xr)))}function xo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var gr={animationend:xo("Animation","AnimationEnd"),animationiteration:xo("Animation","AnimationIteration"),animationstart:xo("Animation","AnimationStart"),transitionend:xo("Transition","TransitionEnd")},Xi={},Uu={};h&&(Uu=document.createElement("div").style,"AnimationEvent"in window||(delete gr.animationend.animation,delete gr.animationiteration.animation,delete gr.animationstart.animation),"TransitionEvent"in window||delete gr.transitionend.transition);function go(e){if(Xi[e])return Xi[e];if(!gr[e])return e;var t=gr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Uu)return Xi[e]=t[n];return e}var $u=go("animationend"),Wu=go("animationiteration"),Bu=go("animationstart"),Hu=go("transitionend"),Vu=new Map,qu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function En(e,t){Vu.set(e,t),f(t,[e])}for(var Ji=0;Ji<qu.length;Ji++){var Zi=qu[Ji],Dm=Zi.toLowerCase(),Im=Zi[0].toUpperCase()+Zi.slice(1);En(Dm,"on"+Im)}En($u,"onAnimationEnd"),En(Wu,"onAnimationIteration"),En(Bu,"onAnimationStart"),En("dblclick","onDoubleClick"),En("focusin","onFocus"),En("focusout","onBlur"),En(Hu,"onTransitionEnd"),p("onMouseEnter",["mouseout","mouseover"]),p("onMouseLeave",["mouseout","mouseover"]),p("onPointerEnter",["pointerout","pointerover"]),p("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fm=new Set("cancel close invalid load scroll toggle".split(" ").concat(fs));function Yu(e,t,n){var s=e.type||"unknown-event";e.currentTarget=n,Dp(s,t,void 0,e),e.currentTarget=null}function Qu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],l=s.event;s=s.listeners;e:{var d=void 0;if(t)for(var m=s.length-1;0<=m;m--){var y=s[m],b=y.instance,T=y.currentTarget;if(y=y.listener,b!==d&&l.isPropagationStopped())break e;Yu(l,y,T),d=b}else for(m=0;m<s.length;m++){if(y=s[m],b=y.instance,T=y.currentTarget,y=y.listener,b!==d&&l.isPropagationStopped())break e;Yu(l,y,T),d=b}}}if(eo)throw e=Pi,eo=!1,Pi=null,e}function Te(e,t){var n=t[aa];n===void 0&&(n=t[aa]=new Set);var s=e+"__bubble";n.has(s)||(Ku(t,e,2,!1),n.add(s))}function ea(e,t,n){var s=0;t&&(s|=4),Ku(n,e,s,t)}var yo="_reactListening"+Math.random().toString(36).slice(2);function ps(e){if(!e[yo]){e[yo]=!0,u.forEach(function(n){n!=="selectionchange"&&(Fm.has(n)||ea(n,!1,e),ea(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[yo]||(t[yo]=!0,ea("selectionchange",!1,t))}}function Ku(e,t,n,s){switch(yu(t)){case 1:var l=Zp;break;case 4:l=em;break;default:l=Di}n=l.bind(null,t,n,e),l=void 0,!fr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),s?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ta(e,t,n,s,l){var d=s;if((t&1)===0&&(t&2)===0&&s!==null)e:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var y=s.stateNode.containerInfo;if(y===l||y.nodeType===8&&y.parentNode===l)break;if(m===4)for(m=s.return;m!==null;){var b=m.tag;if((b===3||b===4)&&(b=m.stateNode.containerInfo,b===l||b.nodeType===8&&b.parentNode===l))return;m=m.return}for(;y!==null;){if(m=qn(y),m===null)return;if(b=m.tag,b===5||b===6){s=d=m;continue e}y=y.parentNode}}s=s.return}Gr(function(){var T=d,F=ht(n),U=[];e:{var I=Vu.get(e);if(I!==void 0){var Q=Ui,X=e;switch(e){case"keypress":if(fo(n)===0)break e;case"keydown":case"keyup":Q=hm;break;case"focusin":X="focus",Q=Bi;break;case"focusout":X="blur",Q=Bi;break;case"beforeblur":case"afterblur":Q=Bi;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Q=bu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Q=rm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Q=ym;break;case $u:case Wu:case Bu:Q=im;break;case Hu:Q=wm;break;case"scroll":Q=tm;break;case"wheel":Q=km;break;case"copy":case"cut":case"paste":Q=lm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Q=Nu}var J=(t&4)!==0,$e=!J&&e==="scroll",C=J?I!==null?I+"Capture":null:I;J=[];for(var S=T,_;S!==null;){_=S;var W=_.stateNode;if(_.tag===5&&W!==null&&(_=W,C!==null&&(W=wn(S,C),W!=null&&J.push(ms(S,W,_)))),$e)break;S=S.return}0<J.length&&(I=new Q(I,X,null,n,F),U.push({event:I,listeners:J}))}}if((t&7)===0){e:{if(I=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",I&&n!==Fe&&(X=n.relatedTarget||n.fromElement)&&(qn(X)||X[on]))break e;if((Q||I)&&(I=F.window===F?F:(I=F.ownerDocument)?I.defaultView||I.parentWindow:window,Q?(X=n.relatedTarget||n.toElement,Q=T,X=X?qn(X):null,X!==null&&($e=Vn(X),X!==$e||X.tag!==5&&X.tag!==6)&&(X=null)):(Q=null,X=T),Q!==X)){if(J=bu,W="onMouseLeave",C="onMouseEnter",S="mouse",(e==="pointerout"||e==="pointerover")&&(J=Nu,W="onPointerLeave",C="onPointerEnter",S="pointer"),$e=Q==null?I:wr(Q),_=X==null?I:wr(X),I=new J(W,S+"leave",Q,n,F),I.target=$e,I.relatedTarget=_,W=null,qn(F)===T&&(J=new J(C,S+"enter",X,n,F),J.target=_,J.relatedTarget=$e,W=J),$e=W,Q&&X)t:{for(J=Q,C=X,S=0,_=J;_;_=yr(_))S++;for(_=0,W=C;W;W=yr(W))_++;for(;0<S-_;)J=yr(J),S--;for(;0<_-S;)C=yr(C),_--;for(;S--;){if(J===C||C!==null&&J===C.alternate)break t;J=yr(J),C=yr(C)}J=null}else J=null;Q!==null&&Gu(U,I,Q,J,!1),X!==null&&$e!==null&&Gu(U,$e,X,J,!0)}}e:{if(I=T?wr(T):window,Q=I.nodeName&&I.nodeName.toLowerCase(),Q==="select"||Q==="input"&&I.type==="file")var Z=_m;else if(_u(I))if(Tu)Z=Lm;else{Z=Tm;var re=Pm}else(Q=I.nodeName)&&Q.toLowerCase()==="input"&&(I.type==="checkbox"||I.type==="radio")&&(Z=Om);if(Z&&(Z=Z(e,T))){Pu(U,Z,n,F);break e}re&&re(e,I,T),e==="focusout"&&(re=I._wrapperState)&&re.controlled&&I.type==="number"&&Re(I,"number",I.value)}switch(re=T?wr(T):window,e){case"focusin":(_u(re)||re.contentEditable==="true")&&(xr=re,Ki=T,ds=null);break;case"focusout":ds=Ki=xr=null;break;case"mousedown":Gi=!0;break;case"contextmenu":case"mouseup":case"dragend":Gi=!1,Fu(U,n,F);break;case"selectionchange":if(zm)break;case"keydown":case"keyup":Fu(U,n,F)}var se;if(Vi)e:{switch(e){case"compositionstart":var le="onCompositionStart";break e;case"compositionend":le="onCompositionEnd";break e;case"compositionupdate":le="onCompositionUpdate";break e}le=void 0}else hr?Cu(e,n)&&(le="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(le="onCompositionStart");le&&(ju&&n.locale!=="ko"&&(hr||le!=="onCompositionStart"?le==="onCompositionEnd"&&hr&&(se=vu()):(Sn=F,Fi="value"in Sn?Sn.value:Sn.textContent,hr=!0)),re=vo(T,le),0<re.length&&(le=new ku(le,e,null,n,F),U.push({event:le,listeners:re}),se?le.data=se:(se=Ru(n),se!==null&&(le.data=se)))),(se=jm?Sm(e,n):Em(e,n))&&(T=vo(T,"onBeforeInput"),0<T.length&&(F=new ku("onBeforeInput","beforeinput",null,n,F),U.push({event:F,listeners:T}),F.data=se))}Qu(U,t)})}function ms(e,t,n){return{instance:e,listener:t,currentTarget:n}}function vo(e,t){for(var n=t+"Capture",s=[];e!==null;){var l=e,d=l.stateNode;l.tag===5&&d!==null&&(l=d,d=wn(e,n),d!=null&&s.unshift(ms(e,d,l)),d=wn(e,t),d!=null&&s.push(ms(e,d,l))),e=e.return}return s}function yr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Gu(e,t,n,s,l){for(var d=t._reactName,m=[];n!==null&&n!==s;){var y=n,b=y.alternate,T=y.stateNode;if(b!==null&&b===s)break;y.tag===5&&T!==null&&(y=T,l?(b=wn(n,d),b!=null&&m.unshift(ms(n,b,y))):l||(b=wn(n,d),b!=null&&m.push(ms(n,b,y)))),n=n.return}m.length!==0&&e.push({event:t,listeners:m})}var Um=/\r\n?/g,$m=/\u0000|\uFFFD/g;function Xu(e){return(typeof e=="string"?e:""+e).replace(Um,`
`).replace($m,"")}function wo(e,t,n){if(t=Xu(t),Xu(e)!==t&&n)throw Error(i(425))}function bo(){}var na=null,ra=null;function sa(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var oa=typeof setTimeout=="function"?setTimeout:void 0,Wm=typeof clearTimeout=="function"?clearTimeout:void 0,Ju=typeof Promise=="function"?Promise:void 0,Bm=typeof queueMicrotask=="function"?queueMicrotask:typeof Ju<"u"?function(e){return Ju.resolve(null).then(e).catch(Hm)}:oa;function Hm(e){setTimeout(function(){throw e})}function ia(e,t){var n=t,s=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(s===0){e.removeChild(l),ss(t);return}s--}else n!=="$"&&n!=="$?"&&n!=="$!"||s++;n=l}while(n);ss(t)}function Cn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Zu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var vr=Math.random().toString(36).slice(2),Jt="__reactFiber$"+vr,hs="__reactProps$"+vr,on="__reactContainer$"+vr,aa="__reactEvents$"+vr,Vm="__reactListeners$"+vr,qm="__reactHandles$"+vr;function qn(e){var t=e[Jt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[on]||n[Jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Zu(e);e!==null;){if(n=e[Jt])return n;e=Zu(e)}return t}e=n,n=e.parentNode}return null}function xs(e){return e=e[Jt]||e[on],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function wr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function ko(e){return e[hs]||null}var la=[],br=-1;function Rn(e){return{current:e}}function Oe(e){0>br||(e.current=la[br],la[br]=null,br--)}function _e(e,t){br++,la[br]=e.current,e.current=t}var _n={},lt=Rn(_n),yt=Rn(!1),Yn=_n;function kr(e,t){var n=e.type.contextTypes;if(!n)return _n;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===t)return s.__reactInternalMemoizedMaskedChildContext;var l={},d;for(d in n)l[d]=t[d];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function vt(e){return e=e.childContextTypes,e!=null}function No(){Oe(yt),Oe(lt)}function ec(e,t,n){if(lt.current!==_n)throw Error(i(168));_e(lt,t),_e(yt,n)}function tc(e,t,n){var s=e.stateNode;if(t=t.childContextTypes,typeof s.getChildContext!="function")return n;s=s.getChildContext();for(var l in s)if(!(l in t))throw Error(i(108,ee(e)||"Unknown",l));return q({},n,s)}function jo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_n,Yn=lt.current,_e(lt,e),_e(yt,yt.current),!0}function nc(e,t,n){var s=e.stateNode;if(!s)throw Error(i(169));n?(e=tc(e,t,Yn),s.__reactInternalMemoizedMergedChildContext=e,Oe(yt),Oe(lt),_e(lt,e)):Oe(yt),_e(yt,n)}var an=null,So=!1,ua=!1;function rc(e){an===null?an=[e]:an.push(e)}function Ym(e){So=!0,rc(e)}function Pn(){if(!ua&&an!==null){ua=!0;var e=0,t=Se;try{var n=an;for(Se=1;e<n.length;e++){var s=n[e];do s=s(!0);while(s!==null)}an=null,So=!1}catch(l){throw an!==null&&(an=an.slice(e+1)),ou(Ti,Pn),l}finally{Se=t,ua=!1}}return null}var Nr=[],jr=0,Eo=null,Co=0,Ot=[],Lt=0,Qn=null,ln=1,un="";function Kn(e,t){Nr[jr++]=Co,Nr[jr++]=Eo,Eo=e,Co=t}function sc(e,t,n){Ot[Lt++]=ln,Ot[Lt++]=un,Ot[Lt++]=Qn,Qn=e;var s=ln;e=un;var l=32-$t(s)-1;s&=~(1<<l),n+=1;var d=32-$t(t)+l;if(30<d){var m=l-l%5;d=(s&(1<<m)-1).toString(32),s>>=m,l-=m,ln=1<<32-$t(t)+l|n<<l|s,un=d+e}else ln=1<<d|n<<l|s,un=e}function ca(e){e.return!==null&&(Kn(e,1),sc(e,1,0))}function da(e){for(;e===Eo;)Eo=Nr[--jr],Nr[jr]=null,Co=Nr[--jr],Nr[jr]=null;for(;e===Qn;)Qn=Ot[--Lt],Ot[Lt]=null,un=Ot[--Lt],Ot[Lt]=null,ln=Ot[--Lt],Ot[Lt]=null}var Rt=null,_t=null,Le=!1,Bt=null;function oc(e,t){var n=Dt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ic(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Rt=e,_t=Cn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Rt=e,_t=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Qn!==null?{id:ln,overflow:un}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Dt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Rt=e,_t=null,!0):!1;default:return!1}}function fa(e){return(e.mode&1)!==0&&(e.flags&128)===0}function pa(e){if(Le){var t=_t;if(t){var n=t;if(!ic(e,t)){if(fa(e))throw Error(i(418));t=Cn(n.nextSibling);var s=Rt;t&&ic(e,t)?oc(s,n):(e.flags=e.flags&-4097|2,Le=!1,Rt=e)}}else{if(fa(e))throw Error(i(418));e.flags=e.flags&-4097|2,Le=!1,Rt=e}}}function ac(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Rt=e}function Ro(e){if(e!==Rt)return!1;if(!Le)return ac(e),Le=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!sa(e.type,e.memoizedProps)),t&&(t=_t)){if(fa(e))throw lc(),Error(i(418));for(;t;)oc(e,t),t=Cn(t.nextSibling)}if(ac(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){_t=Cn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}_t=null}}else _t=Rt?Cn(e.stateNode.nextSibling):null;return!0}function lc(){for(var e=_t;e;)e=Cn(e.nextSibling)}function Sr(){_t=Rt=null,Le=!1}function ma(e){Bt===null?Bt=[e]:Bt.push(e)}var Qm=$.ReactCurrentBatchConfig;function gs(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(i(309));var s=n.stateNode}if(!s)throw Error(i(147,e));var l=s,d=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===d?t.ref:(t=function(m){var y=l.refs;m===null?delete y[d]:y[d]=m},t._stringRef=d,t)}if(typeof e!="string")throw Error(i(284));if(!n._owner)throw Error(i(290,e))}return e}function _o(e,t){throw e=Object.prototype.toString.call(t),Error(i(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function uc(e){var t=e._init;return t(e._payload)}function cc(e){function t(C,S){if(e){var _=C.deletions;_===null?(C.deletions=[S],C.flags|=16):_.push(S)}}function n(C,S){if(!e)return null;for(;S!==null;)t(C,S),S=S.sibling;return null}function s(C,S){for(C=new Map;S!==null;)S.key!==null?C.set(S.key,S):C.set(S.index,S),S=S.sibling;return C}function l(C,S){return C=In(C,S),C.index=0,C.sibling=null,C}function d(C,S,_){return C.index=_,e?(_=C.alternate,_!==null?(_=_.index,_<S?(C.flags|=2,S):_):(C.flags|=2,S)):(C.flags|=1048576,S)}function m(C){return e&&C.alternate===null&&(C.flags|=2),C}function y(C,S,_,W){return S===null||S.tag!==6?(S=ol(_,C.mode,W),S.return=C,S):(S=l(S,_),S.return=C,S)}function b(C,S,_,W){var Z=_.type;return Z===Y?F(C,S,_.props.children,W,_.key):S!==null&&(S.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Pe&&uc(Z)===S.type)?(W=l(S,_.props),W.ref=gs(C,S,_),W.return=C,W):(W=Zo(_.type,_.key,_.props,null,C.mode,W),W.ref=gs(C,S,_),W.return=C,W)}function T(C,S,_,W){return S===null||S.tag!==4||S.stateNode.containerInfo!==_.containerInfo||S.stateNode.implementation!==_.implementation?(S=il(_,C.mode,W),S.return=C,S):(S=l(S,_.children||[]),S.return=C,S)}function F(C,S,_,W,Z){return S===null||S.tag!==7?(S=rr(_,C.mode,W,Z),S.return=C,S):(S=l(S,_),S.return=C,S)}function U(C,S,_){if(typeof S=="string"&&S!==""||typeof S=="number")return S=ol(""+S,C.mode,_),S.return=C,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case H:return _=Zo(S.type,S.key,S.props,null,C.mode,_),_.ref=gs(C,null,S),_.return=C,_;case K:return S=il(S,C.mode,_),S.return=C,S;case Pe:var W=S._init;return U(C,W(S._payload),_)}if(Ke(S)||te(S))return S=rr(S,C.mode,_,null),S.return=C,S;_o(C,S)}return null}function I(C,S,_,W){var Z=S!==null?S.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return Z!==null?null:y(C,S,""+_,W);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case H:return _.key===Z?b(C,S,_,W):null;case K:return _.key===Z?T(C,S,_,W):null;case Pe:return Z=_._init,I(C,S,Z(_._payload),W)}if(Ke(_)||te(_))return Z!==null?null:F(C,S,_,W,null);_o(C,_)}return null}function Q(C,S,_,W,Z){if(typeof W=="string"&&W!==""||typeof W=="number")return C=C.get(_)||null,y(S,C,""+W,Z);if(typeof W=="object"&&W!==null){switch(W.$$typeof){case H:return C=C.get(W.key===null?_:W.key)||null,b(S,C,W,Z);case K:return C=C.get(W.key===null?_:W.key)||null,T(S,C,W,Z);case Pe:var re=W._init;return Q(C,S,_,re(W._payload),Z)}if(Ke(W)||te(W))return C=C.get(_)||null,F(S,C,W,Z,null);_o(S,W)}return null}function X(C,S,_,W){for(var Z=null,re=null,se=S,le=S=0,Je=null;se!==null&&le<_.length;le++){se.index>le?(Je=se,se=null):Je=se.sibling;var je=I(C,se,_[le],W);if(je===null){se===null&&(se=Je);break}e&&se&&je.alternate===null&&t(C,se),S=d(je,S,le),re===null?Z=je:re.sibling=je,re=je,se=Je}if(le===_.length)return n(C,se),Le&&Kn(C,le),Z;if(se===null){for(;le<_.length;le++)se=U(C,_[le],W),se!==null&&(S=d(se,S,le),re===null?Z=se:re.sibling=se,re=se);return Le&&Kn(C,le),Z}for(se=s(C,se);le<_.length;le++)Je=Q(se,C,le,_[le],W),Je!==null&&(e&&Je.alternate!==null&&se.delete(Je.key===null?le:Je.key),S=d(Je,S,le),re===null?Z=Je:re.sibling=Je,re=Je);return e&&se.forEach(function(Fn){return t(C,Fn)}),Le&&Kn(C,le),Z}function J(C,S,_,W){var Z=te(_);if(typeof Z!="function")throw Error(i(150));if(_=Z.call(_),_==null)throw Error(i(151));for(var re=Z=null,se=S,le=S=0,Je=null,je=_.next();se!==null&&!je.done;le++,je=_.next()){se.index>le?(Je=se,se=null):Je=se.sibling;var Fn=I(C,se,je.value,W);if(Fn===null){se===null&&(se=Je);break}e&&se&&Fn.alternate===null&&t(C,se),S=d(Fn,S,le),re===null?Z=Fn:re.sibling=Fn,re=Fn,se=Je}if(je.done)return n(C,se),Le&&Kn(C,le),Z;if(se===null){for(;!je.done;le++,je=_.next())je=U(C,je.value,W),je!==null&&(S=d(je,S,le),re===null?Z=je:re.sibling=je,re=je);return Le&&Kn(C,le),Z}for(se=s(C,se);!je.done;le++,je=_.next())je=Q(se,C,le,je.value,W),je!==null&&(e&&je.alternate!==null&&se.delete(je.key===null?le:je.key),S=d(je,S,le),re===null?Z=je:re.sibling=je,re=je);return e&&se.forEach(function(Ch){return t(C,Ch)}),Le&&Kn(C,le),Z}function $e(C,S,_,W){if(typeof _=="object"&&_!==null&&_.type===Y&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case H:e:{for(var Z=_.key,re=S;re!==null;){if(re.key===Z){if(Z=_.type,Z===Y){if(re.tag===7){n(C,re.sibling),S=l(re,_.props.children),S.return=C,C=S;break e}}else if(re.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Pe&&uc(Z)===re.type){n(C,re.sibling),S=l(re,_.props),S.ref=gs(C,re,_),S.return=C,C=S;break e}n(C,re);break}else t(C,re);re=re.sibling}_.type===Y?(S=rr(_.props.children,C.mode,W,_.key),S.return=C,C=S):(W=Zo(_.type,_.key,_.props,null,C.mode,W),W.ref=gs(C,S,_),W.return=C,C=W)}return m(C);case K:e:{for(re=_.key;S!==null;){if(S.key===re)if(S.tag===4&&S.stateNode.containerInfo===_.containerInfo&&S.stateNode.implementation===_.implementation){n(C,S.sibling),S=l(S,_.children||[]),S.return=C,C=S;break e}else{n(C,S);break}else t(C,S);S=S.sibling}S=il(_,C.mode,W),S.return=C,C=S}return m(C);case Pe:return re=_._init,$e(C,S,re(_._payload),W)}if(Ke(_))return X(C,S,_,W);if(te(_))return J(C,S,_,W);_o(C,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,S!==null&&S.tag===6?(n(C,S.sibling),S=l(S,_),S.return=C,C=S):(n(C,S),S=ol(_,C.mode,W),S.return=C,C=S),m(C)):n(C,S)}return $e}var Er=cc(!0),dc=cc(!1),Po=Rn(null),To=null,Cr=null,ha=null;function xa(){ha=Cr=To=null}function ga(e){var t=Po.current;Oe(Po),e._currentValue=t}function ya(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function Rr(e,t){To=e,ha=Cr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(wt=!0),e.firstContext=null)}function At(e){var t=e._currentValue;if(ha!==e)if(e={context:e,memoizedValue:t,next:null},Cr===null){if(To===null)throw Error(i(308));Cr=e,To.dependencies={lanes:0,firstContext:e}}else Cr=Cr.next=e;return t}var Gn=null;function va(e){Gn===null?Gn=[e]:Gn.push(e)}function fc(e,t,n,s){var l=t.interleaved;return l===null?(n.next=n,va(t)):(n.next=l.next,l.next=n),t.interleaved=n,cn(e,s)}function cn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Tn=!1;function wa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function pc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function dn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function On(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(ke&2)!==0){var l=s.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),s.pending=t,cn(e,n)}return l=s.interleaved,l===null?(t.next=t,va(s)):(t.next=l.next,l.next=t),s.interleaved=t,cn(e,n)}function Oo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,Ai(e,n)}}function mc(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var l=null,d=null;if(n=n.firstBaseUpdate,n!==null){do{var m={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};d===null?l=d=m:d=d.next=m,n=n.next}while(n!==null);d===null?l=d=t:d=d.next=t}else l=d=t;n={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:d,shared:s.shared,effects:s.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Lo(e,t,n,s){var l=e.updateQueue;Tn=!1;var d=l.firstBaseUpdate,m=l.lastBaseUpdate,y=l.shared.pending;if(y!==null){l.shared.pending=null;var b=y,T=b.next;b.next=null,m===null?d=T:m.next=T,m=b;var F=e.alternate;F!==null&&(F=F.updateQueue,y=F.lastBaseUpdate,y!==m&&(y===null?F.firstBaseUpdate=T:y.next=T,F.lastBaseUpdate=b))}if(d!==null){var U=l.baseState;m=0,F=T=b=null,y=d;do{var I=y.lane,Q=y.eventTime;if((s&I)===I){F!==null&&(F=F.next={eventTime:Q,lane:0,tag:y.tag,payload:y.payload,callback:y.callback,next:null});e:{var X=e,J=y;switch(I=t,Q=n,J.tag){case 1:if(X=J.payload,typeof X=="function"){U=X.call(Q,U,I);break e}U=X;break e;case 3:X.flags=X.flags&-65537|128;case 0:if(X=J.payload,I=typeof X=="function"?X.call(Q,U,I):X,I==null)break e;U=q({},U,I);break e;case 2:Tn=!0}}y.callback!==null&&y.lane!==0&&(e.flags|=64,I=l.effects,I===null?l.effects=[y]:I.push(y))}else Q={eventTime:Q,lane:I,tag:y.tag,payload:y.payload,callback:y.callback,next:null},F===null?(T=F=Q,b=U):F=F.next=Q,m|=I;if(y=y.next,y===null){if(y=l.shared.pending,y===null)break;I=y,y=I.next,I.next=null,l.lastBaseUpdate=I,l.shared.pending=null}}while(!0);if(F===null&&(b=U),l.baseState=b,l.firstBaseUpdate=T,l.lastBaseUpdate=F,t=l.shared.interleaved,t!==null){l=t;do m|=l.lane,l=l.next;while(l!==t)}else d===null&&(l.shared.lanes=0);Zn|=m,e.lanes=m,e.memoizedState=U}}function hc(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var s=e[t],l=s.callback;if(l!==null){if(s.callback=null,s=n,typeof l!="function")throw Error(i(191,l));l.call(s)}}}var ys={},Zt=Rn(ys),vs=Rn(ys),ws=Rn(ys);function Xn(e){if(e===ys)throw Error(i(174));return e}function ba(e,t){switch(_e(ws,t),_e(vs,e),_e(Zt,ys),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:dr(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=dr(t,e)}Oe(Zt),_e(Zt,t)}function _r(){Oe(Zt),Oe(vs),Oe(ws)}function xc(e){Xn(ws.current);var t=Xn(Zt.current),n=dr(t,e.type);t!==n&&(_e(vs,e),_e(Zt,n))}function ka(e){vs.current===e&&(Oe(Zt),Oe(vs))}var Ae=Rn(0);function Ao(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Na=[];function ja(){for(var e=0;e<Na.length;e++)Na[e]._workInProgressVersionPrimary=null;Na.length=0}var Mo=$.ReactCurrentDispatcher,Sa=$.ReactCurrentBatchConfig,Jn=0,Me=null,qe=null,Ge=null,zo=!1,bs=!1,ks=0,Km=0;function ut(){throw Error(i(321))}function Ea(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Wt(e[n],t[n]))return!1;return!0}function Ca(e,t,n,s,l,d){if(Jn=d,Me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Mo.current=e===null||e.memoizedState===null?Zm:eh,e=n(s,l),bs){d=0;do{if(bs=!1,ks=0,25<=d)throw Error(i(301));d+=1,Ge=qe=null,t.updateQueue=null,Mo.current=th,e=n(s,l)}while(bs)}if(Mo.current=Fo,t=qe!==null&&qe.next!==null,Jn=0,Ge=qe=Me=null,zo=!1,t)throw Error(i(300));return e}function Ra(){var e=ks!==0;return ks=0,e}function en(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?Me.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function Mt(){if(qe===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=qe.next;var t=Ge===null?Me.memoizedState:Ge.next;if(t!==null)Ge=t,qe=e;else{if(e===null)throw Error(i(310));qe=e,e={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},Ge===null?Me.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function Ns(e,t){return typeof t=="function"?t(e):t}function _a(e){var t=Mt(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var s=qe,l=s.baseQueue,d=n.pending;if(d!==null){if(l!==null){var m=l.next;l.next=d.next,d.next=m}s.baseQueue=l=d,n.pending=null}if(l!==null){d=l.next,s=s.baseState;var y=m=null,b=null,T=d;do{var F=T.lane;if((Jn&F)===F)b!==null&&(b=b.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),s=T.hasEagerState?T.eagerState:e(s,T.action);else{var U={lane:F,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};b===null?(y=b=U,m=s):b=b.next=U,Me.lanes|=F,Zn|=F}T=T.next}while(T!==null&&T!==d);b===null?m=s:b.next=y,Wt(s,t.memoizedState)||(wt=!0),t.memoizedState=s,t.baseState=m,t.baseQueue=b,n.lastRenderedState=s}if(e=n.interleaved,e!==null){l=e;do d=l.lane,Me.lanes|=d,Zn|=d,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Pa(e){var t=Mt(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var s=n.dispatch,l=n.pending,d=t.memoizedState;if(l!==null){n.pending=null;var m=l=l.next;do d=e(d,m.action),m=m.next;while(m!==l);Wt(d,t.memoizedState)||(wt=!0),t.memoizedState=d,t.baseQueue===null&&(t.baseState=d),n.lastRenderedState=d}return[d,s]}function gc(){}function yc(e,t){var n=Me,s=Mt(),l=t(),d=!Wt(s.memoizedState,l);if(d&&(s.memoizedState=l,wt=!0),s=s.queue,Ta(bc.bind(null,n,s,e),[e]),s.getSnapshot!==t||d||Ge!==null&&Ge.memoizedState.tag&1){if(n.flags|=2048,js(9,wc.bind(null,n,s,l,t),void 0,null),Xe===null)throw Error(i(349));(Jn&30)!==0||vc(n,t,l)}return l}function vc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Me.updateQueue,t===null?(t={lastEffect:null,stores:null},Me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function wc(e,t,n,s){t.value=n,t.getSnapshot=s,kc(t)&&Nc(e)}function bc(e,t,n){return n(function(){kc(t)&&Nc(e)})}function kc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wt(e,n)}catch{return!0}}function Nc(e){var t=cn(e,1);t!==null&&Yt(t,e,1,-1)}function jc(e){var t=en();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:e},t.queue=e,e=e.dispatch=Jm.bind(null,Me,e),[t.memoizedState,e]}function js(e,t,n,s){return e={tag:e,create:t,destroy:n,deps:s,next:null},t=Me.updateQueue,t===null?(t={lastEffect:null,stores:null},Me.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e)),e}function Sc(){return Mt().memoizedState}function Do(e,t,n,s){var l=en();Me.flags|=e,l.memoizedState=js(1|t,n,void 0,s===void 0?null:s)}function Io(e,t,n,s){var l=Mt();s=s===void 0?null:s;var d=void 0;if(qe!==null){var m=qe.memoizedState;if(d=m.destroy,s!==null&&Ea(s,m.deps)){l.memoizedState=js(t,n,d,s);return}}Me.flags|=e,l.memoizedState=js(1|t,n,d,s)}function Ec(e,t){return Do(8390656,8,e,t)}function Ta(e,t){return Io(2048,8,e,t)}function Cc(e,t){return Io(4,2,e,t)}function Rc(e,t){return Io(4,4,e,t)}function _c(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Pc(e,t,n){return n=n!=null?n.concat([e]):null,Io(4,4,_c.bind(null,t,e),n)}function Oa(){}function Tc(e,t){var n=Mt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Ea(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function Oc(e,t){var n=Mt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Ea(t,s[1])?s[0]:(e=e(),n.memoizedState=[e,t],e)}function Lc(e,t,n){return(Jn&21)===0?(e.baseState&&(e.baseState=!1,wt=!0),e.memoizedState=n):(Wt(n,t)||(n=uu(),Me.lanes|=n,Zn|=n,e.baseState=!0),t)}function Gm(e,t){var n=Se;Se=n!==0&&4>n?n:4,e(!0);var s=Sa.transition;Sa.transition={};try{e(!1),t()}finally{Se=n,Sa.transition=s}}function Ac(){return Mt().memoizedState}function Xm(e,t,n){var s=zn(e);if(n={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null},Mc(e))zc(t,n);else if(n=fc(e,t,n,s),n!==null){var l=gt();Yt(n,e,s,l),Dc(n,t,s)}}function Jm(e,t,n){var s=zn(e),l={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null};if(Mc(e))zc(t,l);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=t.lastRenderedReducer,d!==null))try{var m=t.lastRenderedState,y=d(m,n);if(l.hasEagerState=!0,l.eagerState=y,Wt(y,m)){var b=t.interleaved;b===null?(l.next=l,va(t)):(l.next=b.next,b.next=l),t.interleaved=l;return}}catch{}finally{}n=fc(e,t,l,s),n!==null&&(l=gt(),Yt(n,e,s,l),Dc(n,t,s))}}function Mc(e){var t=e.alternate;return e===Me||t!==null&&t===Me}function zc(e,t){bs=zo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Dc(e,t,n){if((n&4194240)!==0){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,Ai(e,n)}}var Fo={readContext:At,useCallback:ut,useContext:ut,useEffect:ut,useImperativeHandle:ut,useInsertionEffect:ut,useLayoutEffect:ut,useMemo:ut,useReducer:ut,useRef:ut,useState:ut,useDebugValue:ut,useDeferredValue:ut,useTransition:ut,useMutableSource:ut,useSyncExternalStore:ut,useId:ut,unstable_isNewReconciler:!1},Zm={readContext:At,useCallback:function(e,t){return en().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:Ec,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Do(4194308,4,_c.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Do(4194308,4,e,t)},useInsertionEffect:function(e,t){return Do(4,2,e,t)},useMemo:function(e,t){var n=en();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var s=en();return t=n!==void 0?n(t):t,s.memoizedState=s.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},s.queue=e,e=e.dispatch=Xm.bind(null,Me,e),[s.memoizedState,e]},useRef:function(e){var t=en();return e={current:e},t.memoizedState=e},useState:jc,useDebugValue:Oa,useDeferredValue:function(e){return en().memoizedState=e},useTransition:function(){var e=jc(!1),t=e[0];return e=Gm.bind(null,e[1]),en().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var s=Me,l=en();if(Le){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Xe===null)throw Error(i(349));(Jn&30)!==0||vc(s,t,n)}l.memoizedState=n;var d={value:n,getSnapshot:t};return l.queue=d,Ec(bc.bind(null,s,d,e),[e]),s.flags|=2048,js(9,wc.bind(null,s,d,n,t),void 0,null),n},useId:function(){var e=en(),t=Xe.identifierPrefix;if(Le){var n=un,s=ln;n=(s&~(1<<32-$t(s)-1)).toString(32)+n,t=":"+t+"R"+n,n=ks++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Km++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},eh={readContext:At,useCallback:Tc,useContext:At,useEffect:Ta,useImperativeHandle:Pc,useInsertionEffect:Cc,useLayoutEffect:Rc,useMemo:Oc,useReducer:_a,useRef:Sc,useState:function(){return _a(Ns)},useDebugValue:Oa,useDeferredValue:function(e){var t=Mt();return Lc(t,qe.memoizedState,e)},useTransition:function(){var e=_a(Ns)[0],t=Mt().memoizedState;return[e,t]},useMutableSource:gc,useSyncExternalStore:yc,useId:Ac,unstable_isNewReconciler:!1},th={readContext:At,useCallback:Tc,useContext:At,useEffect:Ta,useImperativeHandle:Pc,useInsertionEffect:Cc,useLayoutEffect:Rc,useMemo:Oc,useReducer:Pa,useRef:Sc,useState:function(){return Pa(Ns)},useDebugValue:Oa,useDeferredValue:function(e){var t=Mt();return qe===null?t.memoizedState=e:Lc(t,qe.memoizedState,e)},useTransition:function(){var e=Pa(Ns)[0],t=Mt().memoizedState;return[e,t]},useMutableSource:gc,useSyncExternalStore:yc,useId:Ac,unstable_isNewReconciler:!1};function Ht(e,t){if(e&&e.defaultProps){t=q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function La(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Uo={isMounted:function(e){return(e=e._reactInternals)?Vn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var s=gt(),l=zn(e),d=dn(s,l);d.payload=t,n!=null&&(d.callback=n),t=On(e,d,l),t!==null&&(Yt(t,e,l,s),Oo(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=gt(),l=zn(e),d=dn(s,l);d.tag=1,d.payload=t,n!=null&&(d.callback=n),t=On(e,d,l),t!==null&&(Yt(t,e,l,s),Oo(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gt(),s=zn(e),l=dn(n,s);l.tag=2,t!=null&&(l.callback=t),t=On(e,l,s),t!==null&&(Yt(t,e,s,n),Oo(t,e,s))}};function Ic(e,t,n,s,l,d,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,d,m):t.prototype&&t.prototype.isPureReactComponent?!cs(n,s)||!cs(l,d):!0}function Fc(e,t,n){var s=!1,l=_n,d=t.contextType;return typeof d=="object"&&d!==null?d=At(d):(l=vt(t)?Yn:lt.current,s=t.contextTypes,d=(s=s!=null)?kr(e,l):_n),t=new t(n,d),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Uo,e.stateNode=t,t._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=d),t}function Uc(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&Uo.enqueueReplaceState(t,t.state,null)}function Aa(e,t,n,s){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},wa(e);var d=t.contextType;typeof d=="object"&&d!==null?l.context=At(d):(d=vt(t)?Yn:lt.current,l.context=kr(e,d)),l.state=e.memoizedState,d=t.getDerivedStateFromProps,typeof d=="function"&&(La(e,t,d,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Uo.enqueueReplaceState(l,l.state,null),Lo(e,n,l,s),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Pr(e,t){try{var n="",s=t;do n+=ue(s),s=s.return;while(s);var l=n}catch(d){l=`
Error generating stack: `+d.message+`
`+d.stack}return{value:e,source:t,stack:l,digest:null}}function Ma(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function za(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var nh=typeof WeakMap=="function"?WeakMap:Map;function $c(e,t,n){n=dn(-1,n),n.tag=3,n.payload={element:null};var s=t.value;return n.callback=function(){Yo||(Yo=!0,Xa=s),za(e,t)},n}function Wc(e,t,n){n=dn(-1,n),n.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var l=t.value;n.payload=function(){return s(l)},n.callback=function(){za(e,t)}}var d=e.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(n.callback=function(){za(e,t),typeof s!="function"&&(An===null?An=new Set([this]):An.add(this));var m=t.stack;this.componentDidCatch(t.value,{componentStack:m!==null?m:""})}),n}function Bc(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new nh;var l=new Set;s.set(t,l)}else l=s.get(t),l===void 0&&(l=new Set,s.set(t,l));l.has(n)||(l.add(n),e=xh.bind(null,e,t,n),t.then(e,e))}function Hc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Vc(e,t,n,s,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=dn(-1,1),t.tag=2,On(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var rh=$.ReactCurrentOwner,wt=!1;function xt(e,t,n,s){t.child=e===null?dc(t,null,n,s):Er(t,e.child,n,s)}function qc(e,t,n,s,l){n=n.render;var d=t.ref;return Rr(t,l),s=Ca(e,t,n,s,d,l),n=Ra(),e!==null&&!wt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,fn(e,t,l)):(Le&&n&&ca(t),t.flags|=1,xt(e,t,s,l),t.child)}function Yc(e,t,n,s,l){if(e===null){var d=n.type;return typeof d=="function"&&!sl(d)&&d.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=d,Qc(e,t,d,s,l)):(e=Zo(n.type,null,s,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(d=e.child,(e.lanes&l)===0){var m=d.memoizedProps;if(n=n.compare,n=n!==null?n:cs,n(m,s)&&e.ref===t.ref)return fn(e,t,l)}return t.flags|=1,e=In(d,s),e.ref=t.ref,e.return=t,t.child=e}function Qc(e,t,n,s,l){if(e!==null){var d=e.memoizedProps;if(cs(d,s)&&e.ref===t.ref)if(wt=!1,t.pendingProps=s=d,(e.lanes&l)!==0)(e.flags&131072)!==0&&(wt=!0);else return t.lanes=e.lanes,fn(e,t,l)}return Da(e,t,n,s,l)}function Kc(e,t,n){var s=t.pendingProps,l=s.children,d=e!==null?e.memoizedState:null;if(s.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},_e(Or,Pt),Pt|=n;else{if((n&1073741824)===0)return e=d!==null?d.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,_e(Or,Pt),Pt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=d!==null?d.baseLanes:n,_e(Or,Pt),Pt|=s}else d!==null?(s=d.baseLanes|n,t.memoizedState=null):s=n,_e(Or,Pt),Pt|=s;return xt(e,t,l,n),t.child}function Gc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Da(e,t,n,s,l){var d=vt(n)?Yn:lt.current;return d=kr(t,d),Rr(t,l),n=Ca(e,t,n,s,d,l),s=Ra(),e!==null&&!wt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,fn(e,t,l)):(Le&&s&&ca(t),t.flags|=1,xt(e,t,n,l),t.child)}function Xc(e,t,n,s,l){if(vt(n)){var d=!0;jo(t)}else d=!1;if(Rr(t,l),t.stateNode===null)Wo(e,t),Fc(t,n,s),Aa(t,n,s,l),s=!0;else if(e===null){var m=t.stateNode,y=t.memoizedProps;m.props=y;var b=m.context,T=n.contextType;typeof T=="object"&&T!==null?T=At(T):(T=vt(n)?Yn:lt.current,T=kr(t,T));var F=n.getDerivedStateFromProps,U=typeof F=="function"||typeof m.getSnapshotBeforeUpdate=="function";U||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(y!==s||b!==T)&&Uc(t,m,s,T),Tn=!1;var I=t.memoizedState;m.state=I,Lo(t,s,m,l),b=t.memoizedState,y!==s||I!==b||yt.current||Tn?(typeof F=="function"&&(La(t,n,F,s),b=t.memoizedState),(y=Tn||Ic(t,n,y,s,I,b,T))?(U||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(t.flags|=4194308)):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=b),m.props=s,m.state=b,m.context=T,s=y):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{m=t.stateNode,pc(e,t),y=t.memoizedProps,T=t.type===t.elementType?y:Ht(t.type,y),m.props=T,U=t.pendingProps,I=m.context,b=n.contextType,typeof b=="object"&&b!==null?b=At(b):(b=vt(n)?Yn:lt.current,b=kr(t,b));var Q=n.getDerivedStateFromProps;(F=typeof Q=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(y!==U||I!==b)&&Uc(t,m,s,b),Tn=!1,I=t.memoizedState,m.state=I,Lo(t,s,m,l);var X=t.memoizedState;y!==U||I!==X||yt.current||Tn?(typeof Q=="function"&&(La(t,n,Q,s),X=t.memoizedState),(T=Tn||Ic(t,n,T,s,I,X,b)||!1)?(F||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(s,X,b),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(s,X,b)),typeof m.componentDidUpdate=="function"&&(t.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof m.componentDidUpdate!="function"||y===e.memoizedProps&&I===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&I===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=X),m.props=s,m.state=X,m.context=b,s=T):(typeof m.componentDidUpdate!="function"||y===e.memoizedProps&&I===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&I===e.memoizedState||(t.flags|=1024),s=!1)}return Ia(e,t,n,s,d,l)}function Ia(e,t,n,s,l,d){Gc(e,t);var m=(t.flags&128)!==0;if(!s&&!m)return l&&nc(t,n,!1),fn(e,t,d);s=t.stateNode,rh.current=t;var y=m&&typeof n.getDerivedStateFromError!="function"?null:s.render();return t.flags|=1,e!==null&&m?(t.child=Er(t,e.child,null,d),t.child=Er(t,null,y,d)):xt(e,t,y,d),t.memoizedState=s.state,l&&nc(t,n,!0),t.child}function Jc(e){var t=e.stateNode;t.pendingContext?ec(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ec(e,t.context,!1),ba(e,t.containerInfo)}function Zc(e,t,n,s,l){return Sr(),ma(l),t.flags|=256,xt(e,t,n,s),t.child}var Fa={dehydrated:null,treeContext:null,retryLane:0};function Ua(e){return{baseLanes:e,cachePool:null,transitions:null}}function ed(e,t,n){var s=t.pendingProps,l=Ae.current,d=!1,m=(t.flags&128)!==0,y;if((y=m)||(y=e!==null&&e.memoizedState===null?!1:(l&2)!==0),y?(d=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),_e(Ae,l&1),e===null)return pa(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(m=s.children,e=s.fallback,d?(s=t.mode,d=t.child,m={mode:"hidden",children:m},(s&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=m):d=ei(m,s,0,null),e=rr(e,s,n,null),d.return=t,e.return=t,d.sibling=e,t.child=d,t.child.memoizedState=Ua(n),t.memoizedState=Fa,e):$a(t,m));if(l=e.memoizedState,l!==null&&(y=l.dehydrated,y!==null))return sh(e,t,m,s,y,l,n);if(d){d=s.fallback,m=t.mode,l=e.child,y=l.sibling;var b={mode:"hidden",children:s.children};return(m&1)===0&&t.child!==l?(s=t.child,s.childLanes=0,s.pendingProps=b,t.deletions=null):(s=In(l,b),s.subtreeFlags=l.subtreeFlags&14680064),y!==null?d=In(y,d):(d=rr(d,m,n,null),d.flags|=2),d.return=t,s.return=t,s.sibling=d,t.child=s,s=d,d=t.child,m=e.child.memoizedState,m=m===null?Ua(n):{baseLanes:m.baseLanes|n,cachePool:null,transitions:m.transitions},d.memoizedState=m,d.childLanes=e.childLanes&~n,t.memoizedState=Fa,s}return d=e.child,e=d.sibling,s=In(d,{mode:"visible",children:s.children}),(t.mode&1)===0&&(s.lanes=n),s.return=t,s.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=s,t.memoizedState=null,s}function $a(e,t){return t=ei({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function $o(e,t,n,s){return s!==null&&ma(s),Er(t,e.child,null,n),e=$a(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sh(e,t,n,s,l,d,m){if(n)return t.flags&256?(t.flags&=-257,s=Ma(Error(i(422))),$o(e,t,m,s)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(d=s.fallback,l=t.mode,s=ei({mode:"visible",children:s.children},l,0,null),d=rr(d,l,m,null),d.flags|=2,s.return=t,d.return=t,s.sibling=d,t.child=s,(t.mode&1)!==0&&Er(t,e.child,null,m),t.child.memoizedState=Ua(m),t.memoizedState=Fa,d);if((t.mode&1)===0)return $o(e,t,m,null);if(l.data==="$!"){if(s=l.nextSibling&&l.nextSibling.dataset,s)var y=s.dgst;return s=y,d=Error(i(419)),s=Ma(d,s,void 0),$o(e,t,m,s)}if(y=(m&e.childLanes)!==0,wt||y){if(s=Xe,s!==null){switch(m&-m){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(s.suspendedLanes|m))!==0?0:l,l!==0&&l!==d.retryLane&&(d.retryLane=l,cn(e,l),Yt(s,e,l,-1))}return rl(),s=Ma(Error(i(421))),$o(e,t,m,s)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=gh.bind(null,e),l._reactRetry=t,null):(e=d.treeContext,_t=Cn(l.nextSibling),Rt=t,Le=!0,Bt=null,e!==null&&(Ot[Lt++]=ln,Ot[Lt++]=un,Ot[Lt++]=Qn,ln=e.id,un=e.overflow,Qn=t),t=$a(t,s.children),t.flags|=4096,t)}function td(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),ya(e.return,t,n)}function Wa(e,t,n,s,l){var d=e.memoizedState;d===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:l}:(d.isBackwards=t,d.rendering=null,d.renderingStartTime=0,d.last=s,d.tail=n,d.tailMode=l)}function nd(e,t,n){var s=t.pendingProps,l=s.revealOrder,d=s.tail;if(xt(e,t,s.children,n),s=Ae.current,(s&2)!==0)s=s&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&td(e,n,t);else if(e.tag===19)td(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(_e(Ae,s),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ao(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Wa(t,!1,l,n,d);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ao(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Wa(t,!0,n,null,d);break;case"together":Wa(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Wo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function fn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Zn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=In(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=In(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function oh(e,t,n){switch(t.tag){case 3:Jc(t),Sr();break;case 5:xc(t);break;case 1:vt(t.type)&&jo(t);break;case 4:ba(t,t.stateNode.containerInfo);break;case 10:var s=t.type._context,l=t.memoizedProps.value;_e(Po,s._currentValue),s._currentValue=l;break;case 13:if(s=t.memoizedState,s!==null)return s.dehydrated!==null?(_e(Ae,Ae.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?ed(e,t,n):(_e(Ae,Ae.current&1),e=fn(e,t,n),e!==null?e.sibling:null);_e(Ae,Ae.current&1);break;case 19:if(s=(n&t.childLanes)!==0,(e.flags&128)!==0){if(s)return nd(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),_e(Ae,Ae.current),s)break;return null;case 22:case 23:return t.lanes=0,Kc(e,t,n)}return fn(e,t,n)}var rd,Ba,sd,od;rd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Ba=function(){},sd=function(e,t,n,s){var l=e.memoizedProps;if(l!==s){e=t.stateNode,Xn(Zt.current);var d=null;switch(n){case"input":l=mt(e,l),s=mt(e,s),d=[];break;case"select":l=q({},l,{value:void 0}),s=q({},s,{value:void 0}),d=[];break;case"textarea":l=gn(e,l),s=gn(e,s),d=[];break;default:typeof l.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=bo)}we(n,s);var m;n=null;for(T in l)if(!s.hasOwnProperty(T)&&l.hasOwnProperty(T)&&l[T]!=null)if(T==="style"){var y=l[T];for(m in y)y.hasOwnProperty(m)&&(n||(n={}),n[m]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(c.hasOwnProperty(T)?d||(d=[]):(d=d||[]).push(T,null));for(T in s){var b=s[T];if(y=l!=null?l[T]:void 0,s.hasOwnProperty(T)&&b!==y&&(b!=null||y!=null))if(T==="style")if(y){for(m in y)!y.hasOwnProperty(m)||b&&b.hasOwnProperty(m)||(n||(n={}),n[m]="");for(m in b)b.hasOwnProperty(m)&&y[m]!==b[m]&&(n||(n={}),n[m]=b[m])}else n||(d||(d=[]),d.push(T,n)),n=b;else T==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,y=y?y.__html:void 0,b!=null&&y!==b&&(d=d||[]).push(T,b)):T==="children"?typeof b!="string"&&typeof b!="number"||(d=d||[]).push(T,""+b):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(c.hasOwnProperty(T)?(b!=null&&T==="onScroll"&&Te("scroll",e),d||y===b||(d=[])):(d=d||[]).push(T,b))}n&&(d=d||[]).push("style",n);var T=d;(t.updateQueue=T)&&(t.flags|=4)}},od=function(e,t,n,s){n!==s&&(t.flags|=4)};function Ss(e,t){if(!Le)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function ct(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,s|=l.subtreeFlags&14680064,s|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function ih(e,t,n){var s=t.pendingProps;switch(da(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ct(t),null;case 1:return vt(t.type)&&No(),ct(t),null;case 3:return s=t.stateNode,_r(),Oe(yt),Oe(lt),ja(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(Ro(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Bt!==null&&(el(Bt),Bt=null))),Ba(e,t),ct(t),null;case 5:ka(t);var l=Xn(ws.current);if(n=t.type,e!==null&&t.stateNode!=null)sd(e,t,n,s,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!s){if(t.stateNode===null)throw Error(i(166));return ct(t),null}if(e=Xn(Zt.current),Ro(t)){s=t.stateNode,n=t.type;var d=t.memoizedProps;switch(s[Jt]=t,s[hs]=d,e=(t.mode&1)!==0,n){case"dialog":Te("cancel",s),Te("close",s);break;case"iframe":case"object":case"embed":Te("load",s);break;case"video":case"audio":for(l=0;l<fs.length;l++)Te(fs[l],s);break;case"source":Te("error",s);break;case"img":case"image":case"link":Te("error",s),Te("load",s);break;case"details":Te("toggle",s);break;case"input":ur(s,d),Te("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!d.multiple},Te("invalid",s);break;case"textarea":cr(s,d),Te("invalid",s)}we(n,d),l=null;for(var m in d)if(d.hasOwnProperty(m)){var y=d[m];m==="children"?typeof y=="string"?s.textContent!==y&&(d.suppressHydrationWarning!==!0&&wo(s.textContent,y,e),l=["children",y]):typeof y=="number"&&s.textContent!==""+y&&(d.suppressHydrationWarning!==!0&&wo(s.textContent,y,e),l=["children",""+y]):c.hasOwnProperty(m)&&y!=null&&m==="onScroll"&&Te("scroll",s)}switch(n){case"input":xn(s),ne(s,d,!0);break;case"textarea":xn(s),Ks(s);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(s.onclick=bo)}s=l,t.updateQueue=s,s!==null&&(t.flags|=4)}else{m=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Gs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=m.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=m.createElement(n,{is:s.is}):(e=m.createElement(n),n==="select"&&(m=e,s.multiple?m.multiple=!0:s.size&&(m.size=s.size))):e=m.createElementNS(e,n),e[Jt]=t,e[hs]=s,rd(e,t,!1,!1),t.stateNode=e;e:{switch(m=We(n,s),n){case"dialog":Te("cancel",e),Te("close",e),l=s;break;case"iframe":case"object":case"embed":Te("load",e),l=s;break;case"video":case"audio":for(l=0;l<fs.length;l++)Te(fs[l],e);l=s;break;case"source":Te("error",e),l=s;break;case"img":case"image":case"link":Te("error",e),Te("load",e),l=s;break;case"details":Te("toggle",e),l=s;break;case"input":ur(e,s),l=mt(e,s),Te("invalid",e);break;case"option":l=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},l=q({},s,{value:void 0}),Te("invalid",e);break;case"textarea":cr(e,s),l=gn(e,s),Te("invalid",e);break;default:l=s}we(n,l),y=l;for(d in y)if(y.hasOwnProperty(d)){var b=y[d];d==="style"?Qr(e,b):d==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,b!=null&&qr(e,b)):d==="children"?typeof b=="string"?(n!=="textarea"||b!=="")&&yn(e,b):typeof b=="number"&&yn(e,""+b):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(c.hasOwnProperty(d)?b!=null&&d==="onScroll"&&Te("scroll",e):b!=null&&D(e,d,b,m))}switch(n){case"input":xn(e),ne(e,s,!1);break;case"textarea":xn(e),Ks(e);break;case"option":s.value!=null&&e.setAttribute("value",""+ce(s.value));break;case"select":e.multiple=!!s.multiple,d=s.value,d!=null?at(e,!!s.multiple,d,!1):s.defaultValue!=null&&at(e,!!s.multiple,s.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=bo)}switch(n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ct(t),null;case 6:if(e&&t.stateNode!=null)od(e,t,e.memoizedProps,s);else{if(typeof s!="string"&&t.stateNode===null)throw Error(i(166));if(n=Xn(ws.current),Xn(Zt.current),Ro(t)){if(s=t.stateNode,n=t.memoizedProps,s[Jt]=t,(d=s.nodeValue!==n)&&(e=Rt,e!==null))switch(e.tag){case 3:wo(s.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&wo(s.nodeValue,n,(e.mode&1)!==0)}d&&(t.flags|=4)}else s=(n.nodeType===9?n:n.ownerDocument).createTextNode(s),s[Jt]=t,t.stateNode=s}return ct(t),null;case 13:if(Oe(Ae),s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Le&&_t!==null&&(t.mode&1)!==0&&(t.flags&128)===0)lc(),Sr(),t.flags|=98560,d=!1;else if(d=Ro(t),s!==null&&s.dehydrated!==null){if(e===null){if(!d)throw Error(i(318));if(d=t.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(i(317));d[Jt]=t}else Sr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ct(t),d=!1}else Bt!==null&&(el(Bt),Bt=null),d=!0;if(!d)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ae.current&1)!==0?Ye===0&&(Ye=3):rl())),t.updateQueue!==null&&(t.flags|=4),ct(t),null);case 4:return _r(),Ba(e,t),e===null&&ps(t.stateNode.containerInfo),ct(t),null;case 10:return ga(t.type._context),ct(t),null;case 17:return vt(t.type)&&No(),ct(t),null;case 19:if(Oe(Ae),d=t.memoizedState,d===null)return ct(t),null;if(s=(t.flags&128)!==0,m=d.rendering,m===null)if(s)Ss(d,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(m=Ao(e),m!==null){for(t.flags|=128,Ss(d,!1),s=m.updateQueue,s!==null&&(t.updateQueue=s,t.flags|=4),t.subtreeFlags=0,s=n,n=t.child;n!==null;)d=n,e=s,d.flags&=14680066,m=d.alternate,m===null?(d.childLanes=0,d.lanes=e,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=m.childLanes,d.lanes=m.lanes,d.child=m.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=m.memoizedProps,d.memoizedState=m.memoizedState,d.updateQueue=m.updateQueue,d.type=m.type,e=m.dependencies,d.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return _e(Ae,Ae.current&1|2),t.child}e=e.sibling}d.tail!==null&&Ue()>Lr&&(t.flags|=128,s=!0,Ss(d,!1),t.lanes=4194304)}else{if(!s)if(e=Ao(m),e!==null){if(t.flags|=128,s=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ss(d,!0),d.tail===null&&d.tailMode==="hidden"&&!m.alternate&&!Le)return ct(t),null}else 2*Ue()-d.renderingStartTime>Lr&&n!==1073741824&&(t.flags|=128,s=!0,Ss(d,!1),t.lanes=4194304);d.isBackwards?(m.sibling=t.child,t.child=m):(n=d.last,n!==null?n.sibling=m:t.child=m,d.last=m)}return d.tail!==null?(t=d.tail,d.rendering=t,d.tail=t.sibling,d.renderingStartTime=Ue(),t.sibling=null,n=Ae.current,_e(Ae,s?n&1|2:n&1),t):(ct(t),null);case 22:case 23:return nl(),s=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(t.flags|=8192),s&&(t.mode&1)!==0?(Pt&1073741824)!==0&&(ct(t),t.subtreeFlags&6&&(t.flags|=8192)):ct(t),null;case 24:return null;case 25:return null}throw Error(i(156,t.tag))}function ah(e,t){switch(da(t),t.tag){case 1:return vt(t.type)&&No(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _r(),Oe(yt),Oe(lt),ja(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ka(t),null;case 13:if(Oe(Ae),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Oe(Ae),null;case 4:return _r(),null;case 10:return ga(t.type._context),null;case 22:case 23:return nl(),null;case 24:return null;default:return null}}var Bo=!1,dt=!1,lh=typeof WeakSet=="function"?WeakSet:Set,G=null;function Tr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(s){Ie(e,t,s)}else n.current=null}function Ha(e,t,n){try{n()}catch(s){Ie(e,t,s)}}var id=!1;function uh(e,t){if(na=lo,e=Iu(),Qi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var l=s.anchorOffset,d=s.focusNode;s=s.focusOffset;try{n.nodeType,d.nodeType}catch{n=null;break e}var m=0,y=-1,b=-1,T=0,F=0,U=e,I=null;t:for(;;){for(var Q;U!==n||l!==0&&U.nodeType!==3||(y=m+l),U!==d||s!==0&&U.nodeType!==3||(b=m+s),U.nodeType===3&&(m+=U.nodeValue.length),(Q=U.firstChild)!==null;)I=U,U=Q;for(;;){if(U===e)break t;if(I===n&&++T===l&&(y=m),I===d&&++F===s&&(b=m),(Q=U.nextSibling)!==null)break;U=I,I=U.parentNode}U=Q}n=y===-1||b===-1?null:{start:y,end:b}}else n=null}n=n||{start:0,end:0}}else n=null;for(ra={focusedElem:e,selectionRange:n},lo=!1,G=t;G!==null;)if(t=G,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,G=e;else for(;G!==null;){t=G;try{var X=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(X!==null){var J=X.memoizedProps,$e=X.memoizedState,C=t.stateNode,S=C.getSnapshotBeforeUpdate(t.elementType===t.type?J:Ht(t.type,J),$e);C.__reactInternalSnapshotBeforeUpdate=S}break;case 3:var _=t.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(W){Ie(t,t.return,W)}if(e=t.sibling,e!==null){e.return=t.return,G=e;break}G=t.return}return X=id,id=!1,X}function Es(e,t,n){var s=t.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&e)===e){var d=l.destroy;l.destroy=void 0,d!==void 0&&Ha(t,n,d)}l=l.next}while(l!==s)}}function Ho(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var s=n.create;n.destroy=s()}n=n.next}while(n!==t)}}function Va(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ad(e){var t=e.alternate;t!==null&&(e.alternate=null,ad(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Jt],delete t[hs],delete t[aa],delete t[Vm],delete t[qm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ld(e){return e.tag===5||e.tag===3||e.tag===4}function ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ld(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qa(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=bo));else if(s!==4&&(e=e.child,e!==null))for(qa(e,t,n),e=e.sibling;e!==null;)qa(e,t,n),e=e.sibling}function Ya(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(Ya(e,t,n),e=e.sibling;e!==null;)Ya(e,t,n),e=e.sibling}var rt=null,Vt=!1;function Ln(e,t,n){for(n=n.child;n!==null;)cd(e,t,n),n=n.sibling}function cd(e,t,n){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(no,n)}catch{}switch(n.tag){case 5:dt||Tr(n,t);case 6:var s=rt,l=Vt;rt=null,Ln(e,t,n),rt=s,Vt=l,rt!==null&&(Vt?(e=rt,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):rt.removeChild(n.stateNode));break;case 18:rt!==null&&(Vt?(e=rt,n=n.stateNode,e.nodeType===8?ia(e.parentNode,n):e.nodeType===1&&ia(e,n),ss(e)):ia(rt,n.stateNode));break;case 4:s=rt,l=Vt,rt=n.stateNode.containerInfo,Vt=!0,Ln(e,t,n),rt=s,Vt=l;break;case 0:case 11:case 14:case 15:if(!dt&&(s=n.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){l=s=s.next;do{var d=l,m=d.destroy;d=d.tag,m!==void 0&&((d&2)!==0||(d&4)!==0)&&Ha(n,t,m),l=l.next}while(l!==s)}Ln(e,t,n);break;case 1:if(!dt&&(Tr(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=n.memoizedProps,s.state=n.memoizedState,s.componentWillUnmount()}catch(y){Ie(n,t,y)}Ln(e,t,n);break;case 21:Ln(e,t,n);break;case 22:n.mode&1?(dt=(s=dt)||n.memoizedState!==null,Ln(e,t,n),dt=s):Ln(e,t,n);break;default:Ln(e,t,n)}}function dd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new lh),t.forEach(function(s){var l=yh.bind(null,e,s);n.has(s)||(n.add(s),s.then(l,l))})}}function qt(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var l=n[s];try{var d=e,m=t,y=m;e:for(;y!==null;){switch(y.tag){case 5:rt=y.stateNode,Vt=!1;break e;case 3:rt=y.stateNode.containerInfo,Vt=!0;break e;case 4:rt=y.stateNode.containerInfo,Vt=!0;break e}y=y.return}if(rt===null)throw Error(i(160));cd(d,m,l),rt=null,Vt=!1;var b=l.alternate;b!==null&&(b.return=null),l.return=null}catch(T){Ie(l,t,T)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)fd(t,e),t=t.sibling}function fd(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(qt(t,e),tn(e),s&4){try{Es(3,e,e.return),Ho(3,e)}catch(J){Ie(e,e.return,J)}try{Es(5,e,e.return)}catch(J){Ie(e,e.return,J)}}break;case 1:qt(t,e),tn(e),s&512&&n!==null&&Tr(n,n.return);break;case 5:if(qt(t,e),tn(e),s&512&&n!==null&&Tr(n,n.return),e.flags&32){var l=e.stateNode;try{yn(l,"")}catch(J){Ie(e,e.return,J)}}if(s&4&&(l=e.stateNode,l!=null)){var d=e.memoizedProps,m=n!==null?n.memoizedProps:d,y=e.type,b=e.updateQueue;if(e.updateQueue=null,b!==null)try{y==="input"&&d.type==="radio"&&d.name!=null&&Tt(l,d),We(y,m);var T=We(y,d);for(m=0;m<b.length;m+=2){var F=b[m],U=b[m+1];F==="style"?Qr(l,U):F==="dangerouslySetInnerHTML"?qr(l,U):F==="children"?yn(l,U):D(l,F,U,T)}switch(y){case"input":et(l,d);break;case"textarea":Kt(l,d);break;case"select":var I=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!d.multiple;var Q=d.value;Q!=null?at(l,!!d.multiple,Q,!1):I!==!!d.multiple&&(d.defaultValue!=null?at(l,!!d.multiple,d.defaultValue,!0):at(l,!!d.multiple,d.multiple?[]:"",!1))}l[hs]=d}catch(J){Ie(e,e.return,J)}}break;case 6:if(qt(t,e),tn(e),s&4){if(e.stateNode===null)throw Error(i(162));l=e.stateNode,d=e.memoizedProps;try{l.nodeValue=d}catch(J){Ie(e,e.return,J)}}break;case 3:if(qt(t,e),tn(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{ss(t.containerInfo)}catch(J){Ie(e,e.return,J)}break;case 4:qt(t,e),tn(e);break;case 13:qt(t,e),tn(e),l=e.child,l.flags&8192&&(d=l.memoizedState!==null,l.stateNode.isHidden=d,!d||l.alternate!==null&&l.alternate.memoizedState!==null||(Ga=Ue())),s&4&&dd(e);break;case 22:if(F=n!==null&&n.memoizedState!==null,e.mode&1?(dt=(T=dt)||F,qt(t,e),dt=T):qt(t,e),tn(e),s&8192){if(T=e.memoizedState!==null,(e.stateNode.isHidden=T)&&!F&&(e.mode&1)!==0)for(G=e,F=e.child;F!==null;){for(U=G=F;G!==null;){switch(I=G,Q=I.child,I.tag){case 0:case 11:case 14:case 15:Es(4,I,I.return);break;case 1:Tr(I,I.return);var X=I.stateNode;if(typeof X.componentWillUnmount=="function"){s=I,n=I.return;try{t=s,X.props=t.memoizedProps,X.state=t.memoizedState,X.componentWillUnmount()}catch(J){Ie(s,n,J)}}break;case 5:Tr(I,I.return);break;case 22:if(I.memoizedState!==null){hd(U);continue}}Q!==null?(Q.return=I,G=Q):hd(U)}F=F.sibling}e:for(F=null,U=e;;){if(U.tag===5){if(F===null){F=U;try{l=U.stateNode,T?(d=l.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(y=U.stateNode,b=U.memoizedProps.style,m=b!=null&&b.hasOwnProperty("display")?b.display:null,y.style.display=Yr("display",m))}catch(J){Ie(e,e.return,J)}}}else if(U.tag===6){if(F===null)try{U.stateNode.nodeValue=T?"":U.memoizedProps}catch(J){Ie(e,e.return,J)}}else if((U.tag!==22&&U.tag!==23||U.memoizedState===null||U===e)&&U.child!==null){U.child.return=U,U=U.child;continue}if(U===e)break e;for(;U.sibling===null;){if(U.return===null||U.return===e)break e;F===U&&(F=null),U=U.return}F===U&&(F=null),U.sibling.return=U.return,U=U.sibling}}break;case 19:qt(t,e),tn(e),s&4&&dd(e);break;case 21:break;default:qt(t,e),tn(e)}}function tn(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ld(n)){var s=n;break e}n=n.return}throw Error(i(160))}switch(s.tag){case 5:var l=s.stateNode;s.flags&32&&(yn(l,""),s.flags&=-33);var d=ud(e);Ya(e,d,l);break;case 3:case 4:var m=s.stateNode.containerInfo,y=ud(e);qa(e,y,m);break;default:throw Error(i(161))}}catch(b){Ie(e,e.return,b)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ch(e,t,n){G=e,pd(e)}function pd(e,t,n){for(var s=(e.mode&1)!==0;G!==null;){var l=G,d=l.child;if(l.tag===22&&s){var m=l.memoizedState!==null||Bo;if(!m){var y=l.alternate,b=y!==null&&y.memoizedState!==null||dt;y=Bo;var T=dt;if(Bo=m,(dt=b)&&!T)for(G=l;G!==null;)m=G,b=m.child,m.tag===22&&m.memoizedState!==null?xd(l):b!==null?(b.return=m,G=b):xd(l);for(;d!==null;)G=d,pd(d),d=d.sibling;G=l,Bo=y,dt=T}md(e)}else(l.subtreeFlags&8772)!==0&&d!==null?(d.return=l,G=d):md(e)}}function md(e){for(;G!==null;){var t=G;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:dt||Ho(5,t);break;case 1:var s=t.stateNode;if(t.flags&4&&!dt)if(n===null)s.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Ht(t.type,n.memoizedProps);s.componentDidUpdate(l,n.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var d=t.updateQueue;d!==null&&hc(t,d,s);break;case 3:var m=t.updateQueue;if(m!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}hc(t,m,n)}break;case 5:var y=t.stateNode;if(n===null&&t.flags&4){n=y;var b=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":b.autoFocus&&n.focus();break;case"img":b.src&&(n.src=b.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var T=t.alternate;if(T!==null){var F=T.memoizedState;if(F!==null){var U=F.dehydrated;U!==null&&ss(U)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}dt||t.flags&512&&Va(t)}catch(I){Ie(t,t.return,I)}}if(t===e){G=null;break}if(n=t.sibling,n!==null){n.return=t.return,G=n;break}G=t.return}}function hd(e){for(;G!==null;){var t=G;if(t===e){G=null;break}var n=t.sibling;if(n!==null){n.return=t.return,G=n;break}G=t.return}}function xd(e){for(;G!==null;){var t=G;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ho(4,t)}catch(b){Ie(t,n,b)}break;case 1:var s=t.stateNode;if(typeof s.componentDidMount=="function"){var l=t.return;try{s.componentDidMount()}catch(b){Ie(t,l,b)}}var d=t.return;try{Va(t)}catch(b){Ie(t,d,b)}break;case 5:var m=t.return;try{Va(t)}catch(b){Ie(t,m,b)}}}catch(b){Ie(t,t.return,b)}if(t===e){G=null;break}var y=t.sibling;if(y!==null){y.return=t.return,G=y;break}G=t.return}}var dh=Math.ceil,Vo=$.ReactCurrentDispatcher,Qa=$.ReactCurrentOwner,zt=$.ReactCurrentBatchConfig,ke=0,Xe=null,He=null,st=0,Pt=0,Or=Rn(0),Ye=0,Cs=null,Zn=0,qo=0,Ka=0,Rs=null,bt=null,Ga=0,Lr=1/0,pn=null,Yo=!1,Xa=null,An=null,Qo=!1,Mn=null,Ko=0,_s=0,Ja=null,Go=-1,Xo=0;function gt(){return(ke&6)!==0?Ue():Go!==-1?Go:Go=Ue()}function zn(e){return(e.mode&1)===0?1:(ke&2)!==0&&st!==0?st&-st:Qm.transition!==null?(Xo===0&&(Xo=uu()),Xo):(e=Se,e!==0||(e=window.event,e=e===void 0?16:yu(e.type)),e)}function Yt(e,t,n,s){if(50<_s)throw _s=0,Ja=null,Error(i(185));Zr(e,n,s),((ke&2)===0||e!==Xe)&&(e===Xe&&((ke&2)===0&&(qo|=n),Ye===4&&Dn(e,st)),kt(e,s),n===1&&ke===0&&(t.mode&1)===0&&(Lr=Ue()+500,So&&Pn()))}function kt(e,t){var n=e.callbackNode;Qp(e,t);var s=oo(e,e===Xe?st:0);if(s===0)n!==null&&iu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=s&-s,e.callbackPriority!==t){if(n!=null&&iu(n),t===1)e.tag===0?Ym(yd.bind(null,e)):rc(yd.bind(null,e)),Bm(function(){(ke&6)===0&&Pn()}),n=null;else{switch(cu(s)){case 1:n=Ti;break;case 4:n=au;break;case 16:n=to;break;case 536870912:n=lu;break;default:n=to}n=Ed(n,gd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function gd(e,t){if(Go=-1,Xo=0,(ke&6)!==0)throw Error(i(327));var n=e.callbackNode;if(Ar()&&e.callbackNode!==n)return null;var s=oo(e,e===Xe?st:0);if(s===0)return null;if((s&30)!==0||(s&e.expiredLanes)!==0||t)t=Jo(e,s);else{t=s;var l=ke;ke|=2;var d=wd();(Xe!==e||st!==t)&&(pn=null,Lr=Ue()+500,tr(e,t));do try{mh();break}catch(y){vd(e,y)}while(!0);xa(),Vo.current=d,ke=l,He!==null?t=0:(Xe=null,st=0,t=Ye)}if(t!==0){if(t===2&&(l=Oi(e),l!==0&&(s=l,t=Za(e,l))),t===1)throw n=Cs,tr(e,0),Dn(e,s),kt(e,Ue()),n;if(t===6)Dn(e,s);else{if(l=e.current.alternate,(s&30)===0&&!fh(l)&&(t=Jo(e,s),t===2&&(d=Oi(e),d!==0&&(s=d,t=Za(e,d))),t===1))throw n=Cs,tr(e,0),Dn(e,s),kt(e,Ue()),n;switch(e.finishedWork=l,e.finishedLanes=s,t){case 0:case 1:throw Error(i(345));case 2:nr(e,bt,pn);break;case 3:if(Dn(e,s),(s&130023424)===s&&(t=Ga+500-Ue(),10<t)){if(oo(e,0)!==0)break;if(l=e.suspendedLanes,(l&s)!==s){gt(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=oa(nr.bind(null,e,bt,pn),t);break}nr(e,bt,pn);break;case 4:if(Dn(e,s),(s&4194240)===s)break;for(t=e.eventTimes,l=-1;0<s;){var m=31-$t(s);d=1<<m,m=t[m],m>l&&(l=m),s&=~d}if(s=l,s=Ue()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*dh(s/1960))-s,10<s){e.timeoutHandle=oa(nr.bind(null,e,bt,pn),s);break}nr(e,bt,pn);break;case 5:nr(e,bt,pn);break;default:throw Error(i(329))}}}return kt(e,Ue()),e.callbackNode===n?gd.bind(null,e):null}function Za(e,t){var n=Rs;return e.current.memoizedState.isDehydrated&&(tr(e,t).flags|=256),e=Jo(e,t),e!==2&&(t=bt,bt=n,t!==null&&el(t)),e}function el(e){bt===null?bt=e:bt.push.apply(bt,e)}function fh(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var s=0;s<n.length;s++){var l=n[s],d=l.getSnapshot;l=l.value;try{if(!Wt(d(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Dn(e,t){for(t&=~Ka,t&=~qo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-$t(t),s=1<<n;e[n]=-1,t&=~s}}function yd(e){if((ke&6)!==0)throw Error(i(327));Ar();var t=oo(e,0);if((t&1)===0)return kt(e,Ue()),null;var n=Jo(e,t);if(e.tag!==0&&n===2){var s=Oi(e);s!==0&&(t=s,n=Za(e,s))}if(n===1)throw n=Cs,tr(e,0),Dn(e,t),kt(e,Ue()),n;if(n===6)throw Error(i(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,nr(e,bt,pn),kt(e,Ue()),null}function tl(e,t){var n=ke;ke|=1;try{return e(t)}finally{ke=n,ke===0&&(Lr=Ue()+500,So&&Pn())}}function er(e){Mn!==null&&Mn.tag===0&&(ke&6)===0&&Ar();var t=ke;ke|=1;var n=zt.transition,s=Se;try{if(zt.transition=null,Se=1,e)return e()}finally{Se=s,zt.transition=n,ke=t,(ke&6)===0&&Pn()}}function nl(){Pt=Or.current,Oe(Or)}function tr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Wm(n)),He!==null)for(n=He.return;n!==null;){var s=n;switch(da(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&No();break;case 3:_r(),Oe(yt),Oe(lt),ja();break;case 5:ka(s);break;case 4:_r();break;case 13:Oe(Ae);break;case 19:Oe(Ae);break;case 10:ga(s.type._context);break;case 22:case 23:nl()}n=n.return}if(Xe=e,He=e=In(e.current,null),st=Pt=t,Ye=0,Cs=null,Ka=qo=Zn=0,bt=Rs=null,Gn!==null){for(t=0;t<Gn.length;t++)if(n=Gn[t],s=n.interleaved,s!==null){n.interleaved=null;var l=s.next,d=n.pending;if(d!==null){var m=d.next;d.next=l,s.next=m}n.pending=s}Gn=null}return e}function vd(e,t){do{var n=He;try{if(xa(),Mo.current=Fo,zo){for(var s=Me.memoizedState;s!==null;){var l=s.queue;l!==null&&(l.pending=null),s=s.next}zo=!1}if(Jn=0,Ge=qe=Me=null,bs=!1,ks=0,Qa.current=null,n===null||n.return===null){Ye=1,Cs=t,He=null;break}e:{var d=e,m=n.return,y=n,b=t;if(t=st,y.flags|=32768,b!==null&&typeof b=="object"&&typeof b.then=="function"){var T=b,F=y,U=F.tag;if((F.mode&1)===0&&(U===0||U===11||U===15)){var I=F.alternate;I?(F.updateQueue=I.updateQueue,F.memoizedState=I.memoizedState,F.lanes=I.lanes):(F.updateQueue=null,F.memoizedState=null)}var Q=Hc(m);if(Q!==null){Q.flags&=-257,Vc(Q,m,y,d,t),Q.mode&1&&Bc(d,T,t),t=Q,b=T;var X=t.updateQueue;if(X===null){var J=new Set;J.add(b),t.updateQueue=J}else X.add(b);break e}else{if((t&1)===0){Bc(d,T,t),rl();break e}b=Error(i(426))}}else if(Le&&y.mode&1){var $e=Hc(m);if($e!==null){($e.flags&65536)===0&&($e.flags|=256),Vc($e,m,y,d,t),ma(Pr(b,y));break e}}d=b=Pr(b,y),Ye!==4&&(Ye=2),Rs===null?Rs=[d]:Rs.push(d),d=m;do{switch(d.tag){case 3:d.flags|=65536,t&=-t,d.lanes|=t;var C=$c(d,b,t);mc(d,C);break e;case 1:y=b;var S=d.type,_=d.stateNode;if((d.flags&128)===0&&(typeof S.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(An===null||!An.has(_)))){d.flags|=65536,t&=-t,d.lanes|=t;var W=Wc(d,y,t);mc(d,W);break e}}d=d.return}while(d!==null)}kd(n)}catch(Z){t=Z,He===n&&n!==null&&(He=n=n.return);continue}break}while(!0)}function wd(){var e=Vo.current;return Vo.current=Fo,e===null?Fo:e}function rl(){(Ye===0||Ye===3||Ye===2)&&(Ye=4),Xe===null||(Zn&268435455)===0&&(qo&268435455)===0||Dn(Xe,st)}function Jo(e,t){var n=ke;ke|=2;var s=wd();(Xe!==e||st!==t)&&(pn=null,tr(e,t));do try{ph();break}catch(l){vd(e,l)}while(!0);if(xa(),ke=n,Vo.current=s,He!==null)throw Error(i(261));return Xe=null,st=0,Ye}function ph(){for(;He!==null;)bd(He)}function mh(){for(;He!==null&&!Fp();)bd(He)}function bd(e){var t=Sd(e.alternate,e,Pt);e.memoizedProps=e.pendingProps,t===null?kd(e):He=t,Qa.current=null}function kd(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=ih(n,t,Pt),n!==null){He=n;return}}else{if(n=ah(n,t),n!==null){n.flags&=32767,He=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ye=6,He=null;return}}if(t=t.sibling,t!==null){He=t;return}He=t=e}while(t!==null);Ye===0&&(Ye=5)}function nr(e,t,n){var s=Se,l=zt.transition;try{zt.transition=null,Se=1,hh(e,t,n,s)}finally{zt.transition=l,Se=s}return null}function hh(e,t,n,s){do Ar();while(Mn!==null);if((ke&6)!==0)throw Error(i(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(i(177));e.callbackNode=null,e.callbackPriority=0;var d=n.lanes|n.childLanes;if(Kp(e,d),e===Xe&&(He=Xe=null,st=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Qo||(Qo=!0,Ed(to,function(){return Ar(),null})),d=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||d){d=zt.transition,zt.transition=null;var m=Se;Se=1;var y=ke;ke|=4,Qa.current=null,uh(e,n),fd(n,e),Mm(ra),lo=!!na,ra=na=null,e.current=n,ch(n),Up(),ke=y,Se=m,zt.transition=d}else e.current=n;if(Qo&&(Qo=!1,Mn=e,Ko=l),d=e.pendingLanes,d===0&&(An=null),Bp(n.stateNode),kt(e,Ue()),t!==null)for(s=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],s(l.value,{componentStack:l.stack,digest:l.digest});if(Yo)throw Yo=!1,e=Xa,Xa=null,e;return(Ko&1)!==0&&e.tag!==0&&Ar(),d=e.pendingLanes,(d&1)!==0?e===Ja?_s++:(_s=0,Ja=e):_s=0,Pn(),null}function Ar(){if(Mn!==null){var e=cu(Ko),t=zt.transition,n=Se;try{if(zt.transition=null,Se=16>e?16:e,Mn===null)var s=!1;else{if(e=Mn,Mn=null,Ko=0,(ke&6)!==0)throw Error(i(331));var l=ke;for(ke|=4,G=e.current;G!==null;){var d=G,m=d.child;if((G.flags&16)!==0){var y=d.deletions;if(y!==null){for(var b=0;b<y.length;b++){var T=y[b];for(G=T;G!==null;){var F=G;switch(F.tag){case 0:case 11:case 15:Es(8,F,d)}var U=F.child;if(U!==null)U.return=F,G=U;else for(;G!==null;){F=G;var I=F.sibling,Q=F.return;if(ad(F),F===T){G=null;break}if(I!==null){I.return=Q,G=I;break}G=Q}}}var X=d.alternate;if(X!==null){var J=X.child;if(J!==null){X.child=null;do{var $e=J.sibling;J.sibling=null,J=$e}while(J!==null)}}G=d}}if((d.subtreeFlags&2064)!==0&&m!==null)m.return=d,G=m;else e:for(;G!==null;){if(d=G,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:Es(9,d,d.return)}var C=d.sibling;if(C!==null){C.return=d.return,G=C;break e}G=d.return}}var S=e.current;for(G=S;G!==null;){m=G;var _=m.child;if((m.subtreeFlags&2064)!==0&&_!==null)_.return=m,G=_;else e:for(m=S;G!==null;){if(y=G,(y.flags&2048)!==0)try{switch(y.tag){case 0:case 11:case 15:Ho(9,y)}}catch(Z){Ie(y,y.return,Z)}if(y===m){G=null;break e}var W=y.sibling;if(W!==null){W.return=y.return,G=W;break e}G=y.return}}if(ke=l,Pn(),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(no,e)}catch{}s=!0}return s}finally{Se=n,zt.transition=t}}return!1}function Nd(e,t,n){t=Pr(n,t),t=$c(e,t,1),e=On(e,t,1),t=gt(),e!==null&&(Zr(e,1,t),kt(e,t))}function Ie(e,t,n){if(e.tag===3)Nd(e,e,n);else for(;t!==null;){if(t.tag===3){Nd(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(An===null||!An.has(s))){e=Pr(n,e),e=Wc(t,e,1),t=On(t,e,1),e=gt(),t!==null&&(Zr(t,1,e),kt(t,e));break}}t=t.return}}function xh(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),t=gt(),e.pingedLanes|=e.suspendedLanes&n,Xe===e&&(st&n)===n&&(Ye===4||Ye===3&&(st&130023424)===st&&500>Ue()-Ga?tr(e,0):Ka|=n),kt(e,t)}function jd(e,t){t===0&&((e.mode&1)===0?t=1:(t=so,so<<=1,(so&130023424)===0&&(so=4194304)));var n=gt();e=cn(e,t),e!==null&&(Zr(e,t,n),kt(e,n))}function gh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),jd(e,n)}function yh(e,t){var n=0;switch(e.tag){case 13:var s=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(i(314))}s!==null&&s.delete(t),jd(e,n)}var Sd;Sd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||yt.current)wt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return wt=!1,oh(e,t,n);wt=(e.flags&131072)!==0}else wt=!1,Le&&(t.flags&1048576)!==0&&sc(t,Co,t.index);switch(t.lanes=0,t.tag){case 2:var s=t.type;Wo(e,t),e=t.pendingProps;var l=kr(t,lt.current);Rr(t,n),l=Ca(null,t,s,e,l,n);var d=Ra();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,vt(s)?(d=!0,jo(t)):d=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,wa(t),l.updater=Uo,t.stateNode=l,l._reactInternals=t,Aa(t,s,e,n),t=Ia(null,t,s,!0,d,n)):(t.tag=0,Le&&d&&ca(t),xt(null,t,l,n),t=t.child),t;case 16:s=t.elementType;e:{switch(Wo(e,t),e=t.pendingProps,l=s._init,s=l(s._payload),t.type=s,l=t.tag=wh(s),e=Ht(s,e),l){case 0:t=Da(null,t,s,e,n);break e;case 1:t=Xc(null,t,s,e,n);break e;case 11:t=qc(null,t,s,e,n);break e;case 14:t=Yc(null,t,s,Ht(s.type,e),n);break e}throw Error(i(306,s,""))}return t;case 0:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:Ht(s,l),Da(e,t,s,l,n);case 1:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:Ht(s,l),Xc(e,t,s,l,n);case 3:e:{if(Jc(t),e===null)throw Error(i(387));s=t.pendingProps,d=t.memoizedState,l=d.element,pc(e,t),Lo(t,s,null,n);var m=t.memoizedState;if(s=m.element,d.isDehydrated)if(d={element:s,isDehydrated:!1,cache:m.cache,pendingSuspenseBoundaries:m.pendingSuspenseBoundaries,transitions:m.transitions},t.updateQueue.baseState=d,t.memoizedState=d,t.flags&256){l=Pr(Error(i(423)),t),t=Zc(e,t,s,n,l);break e}else if(s!==l){l=Pr(Error(i(424)),t),t=Zc(e,t,s,n,l);break e}else for(_t=Cn(t.stateNode.containerInfo.firstChild),Rt=t,Le=!0,Bt=null,n=dc(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Sr(),s===l){t=fn(e,t,n);break e}xt(e,t,s,n)}t=t.child}return t;case 5:return xc(t),e===null&&pa(t),s=t.type,l=t.pendingProps,d=e!==null?e.memoizedProps:null,m=l.children,sa(s,l)?m=null:d!==null&&sa(s,d)&&(t.flags|=32),Gc(e,t),xt(e,t,m,n),t.child;case 6:return e===null&&pa(t),null;case 13:return ed(e,t,n);case 4:return ba(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=Er(t,null,s,n):xt(e,t,s,n),t.child;case 11:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:Ht(s,l),qc(e,t,s,l,n);case 7:return xt(e,t,t.pendingProps,n),t.child;case 8:return xt(e,t,t.pendingProps.children,n),t.child;case 12:return xt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(s=t.type._context,l=t.pendingProps,d=t.memoizedProps,m=l.value,_e(Po,s._currentValue),s._currentValue=m,d!==null)if(Wt(d.value,m)){if(d.children===l.children&&!yt.current){t=fn(e,t,n);break e}}else for(d=t.child,d!==null&&(d.return=t);d!==null;){var y=d.dependencies;if(y!==null){m=d.child;for(var b=y.firstContext;b!==null;){if(b.context===s){if(d.tag===1){b=dn(-1,n&-n),b.tag=2;var T=d.updateQueue;if(T!==null){T=T.shared;var F=T.pending;F===null?b.next=b:(b.next=F.next,F.next=b),T.pending=b}}d.lanes|=n,b=d.alternate,b!==null&&(b.lanes|=n),ya(d.return,n,t),y.lanes|=n;break}b=b.next}}else if(d.tag===10)m=d.type===t.type?null:d.child;else if(d.tag===18){if(m=d.return,m===null)throw Error(i(341));m.lanes|=n,y=m.alternate,y!==null&&(y.lanes|=n),ya(m,n,t),m=d.sibling}else m=d.child;if(m!==null)m.return=d;else for(m=d;m!==null;){if(m===t){m=null;break}if(d=m.sibling,d!==null){d.return=m.return,m=d;break}m=m.return}d=m}xt(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,s=t.pendingProps.children,Rr(t,n),l=At(l),s=s(l),t.flags|=1,xt(e,t,s,n),t.child;case 14:return s=t.type,l=Ht(s,t.pendingProps),l=Ht(s.type,l),Yc(e,t,s,l,n);case 15:return Qc(e,t,t.type,t.pendingProps,n);case 17:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:Ht(s,l),Wo(e,t),t.tag=1,vt(s)?(e=!0,jo(t)):e=!1,Rr(t,n),Fc(t,s,l),Aa(t,s,l,n),Ia(null,t,s,!0,e,n);case 19:return nd(e,t,n);case 22:return Kc(e,t,n)}throw Error(i(156,t.tag))};function Ed(e,t){return ou(e,t)}function vh(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dt(e,t,n,s){return new vh(e,t,n,s)}function sl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function wh(e){if(typeof e=="function")return sl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===fe)return 11;if(e===de)return 14}return 2}function In(e,t){var n=e.alternate;return n===null?(n=Dt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Zo(e,t,n,s,l,d){var m=2;if(s=e,typeof e=="function")sl(e)&&(m=1);else if(typeof e=="string")m=5;else e:switch(e){case Y:return rr(n.children,l,d,t);case me:m=8,l|=8;break;case ge:return e=Dt(12,n,t,l|2),e.elementType=ge,e.lanes=d,e;case ve:return e=Dt(13,n,t,l),e.elementType=ve,e.lanes=d,e;case ye:return e=Dt(19,n,t,l),e.elementType=ye,e.lanes=d,e;case be:return ei(n,l,d,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ce:m=10;break e;case De:m=9;break e;case fe:m=11;break e;case de:m=14;break e;case Pe:m=16,s=null;break e}throw Error(i(130,e==null?e:typeof e,""))}return t=Dt(m,n,t,l),t.elementType=e,t.type=s,t.lanes=d,t}function rr(e,t,n,s){return e=Dt(7,e,s,t),e.lanes=n,e}function ei(e,t,n,s){return e=Dt(22,e,s,t),e.elementType=be,e.lanes=n,e.stateNode={isHidden:!1},e}function ol(e,t,n){return e=Dt(6,e,null,t),e.lanes=n,e}function il(e,t,n){return t=Dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function bh(e,t,n,s,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Li(0),this.expirationTimes=Li(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Li(0),this.identifierPrefix=s,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function al(e,t,n,s,l,d,m,y,b){return e=new bh(e,t,n,y,b),t===1?(t=1,d===!0&&(t|=8)):t=0,d=Dt(3,null,null,t),e.current=d,d.stateNode=e,d.memoizedState={element:s,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},wa(d),e}function kh(e,t,n){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:K,key:s==null?null:""+s,children:e,containerInfo:t,implementation:n}}function Cd(e){if(!e)return _n;e=e._reactInternals;e:{if(Vn(e)!==e||e.tag!==1)throw Error(i(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(vt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(i(171))}if(e.tag===1){var n=e.type;if(vt(n))return tc(e,n,t)}return t}function Rd(e,t,n,s,l,d,m,y,b){return e=al(n,s,!0,e,l,d,m,y,b),e.context=Cd(null),n=e.current,s=gt(),l=zn(n),d=dn(s,l),d.callback=t??null,On(n,d,l),e.current.lanes=l,Zr(e,l,s),kt(e,s),e}function ti(e,t,n,s){var l=t.current,d=gt(),m=zn(l);return n=Cd(n),t.context===null?t.context=n:t.pendingContext=n,t=dn(d,m),t.payload={element:e},s=s===void 0?null:s,s!==null&&(t.callback=s),e=On(l,t,m),e!==null&&(Yt(e,l,m,d),Oo(e,l,m)),m}function ni(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function _d(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ll(e,t){_d(e,t),(e=e.alternate)&&_d(e,t)}function Nh(){return null}var Pd=typeof reportError=="function"?reportError:function(e){console.error(e)};function ul(e){this._internalRoot=e}ri.prototype.render=ul.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));ti(e,t,null,null)},ri.prototype.unmount=ul.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;er(function(){ti(null,e,null,null)}),t[on]=null}};function ri(e){this._internalRoot=e}ri.prototype.unstable_scheduleHydration=function(e){if(e){var t=pu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<jn.length&&t!==0&&t<jn[n].priority;n++);jn.splice(n,0,e),n===0&&xu(e)}};function cl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function si(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Td(){}function jh(e,t,n,s,l){if(l){if(typeof s=="function"){var d=s;s=function(){var T=ni(m);d.call(T)}}var m=Rd(t,s,e,0,null,!1,!1,"",Td);return e._reactRootContainer=m,e[on]=m.current,ps(e.nodeType===8?e.parentNode:e),er(),m}for(;l=e.lastChild;)e.removeChild(l);if(typeof s=="function"){var y=s;s=function(){var T=ni(b);y.call(T)}}var b=al(e,0,!1,null,null,!1,!1,"",Td);return e._reactRootContainer=b,e[on]=b.current,ps(e.nodeType===8?e.parentNode:e),er(function(){ti(t,b,n,s)}),b}function oi(e,t,n,s,l){var d=n._reactRootContainer;if(d){var m=d;if(typeof l=="function"){var y=l;l=function(){var b=ni(m);y.call(b)}}ti(t,m,e,l)}else m=jh(n,t,e,l,s);return ni(m)}du=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Jr(t.pendingLanes);n!==0&&(Ai(t,n|1),kt(t,Ue()),(ke&6)===0&&(Lr=Ue()+500,Pn()))}break;case 13:er(function(){var s=cn(e,1);if(s!==null){var l=gt();Yt(s,e,1,l)}}),ll(e,1)}},Mi=function(e){if(e.tag===13){var t=cn(e,134217728);if(t!==null){var n=gt();Yt(t,e,134217728,n)}ll(e,134217728)}},fu=function(e){if(e.tag===13){var t=zn(e),n=cn(e,t);if(n!==null){var s=gt();Yt(n,e,t,s)}ll(e,t)}},pu=function(){return Se},mu=function(e,t){var n=Se;try{return Se=e,t()}finally{Se=n}},tt=function(e,t,n){switch(t){case"input":if(et(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var l=ko(s);if(!l)throw Error(i(90));ot(s),et(s,l)}}}break;case"textarea":Kt(e,n);break;case"select":t=n.value,t!=null&&at(e,!!n.multiple,t,!1)}},Kr=tl,Gt=er;var Sh={usingClientEntryPoint:!1,Events:[xs,wr,ko,Hn,Js,tl]},Ps={findFiberByHostInstance:qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Eh={bundleType:Ps.bundleType,version:Ps.version,rendererPackageName:Ps.rendererPackageName,rendererConfig:Ps.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:$.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ru(e),e===null?null:e.stateNode},findFiberByHostInstance:Ps.findFiberByHostInstance||Nh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ii=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ii.isDisabled&&ii.supportsFiber)try{no=ii.inject(Eh),Xt=ii}catch{}}return Nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sh,Nt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cl(t))throw Error(i(200));return kh(e,t,null,n)},Nt.createRoot=function(e,t){if(!cl(e))throw Error(i(299));var n=!1,s="",l=Pd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=al(e,1,!1,null,null,n,!1,s,l),e[on]=t.current,ps(e.nodeType===8?e.parentNode:e),new ul(t)},Nt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(i(188)):(e=Object.keys(e).join(","),Error(i(268,e)));return e=ru(t),e=e===null?null:e.stateNode,e},Nt.flushSync=function(e){return er(e)},Nt.hydrate=function(e,t,n){if(!si(t))throw Error(i(200));return oi(null,e,t,!0,n)},Nt.hydrateRoot=function(e,t,n){if(!cl(e))throw Error(i(405));var s=n!=null&&n.hydratedSources||null,l=!1,d="",m=Pd;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(d=n.identifierPrefix),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),t=Rd(t,null,e,1,n??null,l,!1,d,m),e[on]=t.current,ps(e),s)for(e=0;e<s.length;e++)n=s[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new ri(t)},Nt.render=function(e,t,n){if(!si(t))throw Error(i(200));return oi(null,e,t,!1,n)},Nt.unmountComponentAtNode=function(e){if(!si(e))throw Error(i(40));return e._reactRootContainer?(er(function(){oi(null,null,e,!1,function(){e._reactRootContainer=null,e[on]=null})}),!0):!1},Nt.unstable_batchedUpdates=tl,Nt.unstable_renderSubtreeIntoContainer=function(e,t,n,s){if(!si(n))throw Error(i(200));if(e==null||e._reactInternals===void 0)throw Error(i(38));return oi(e,t,n,!1,s)},Nt.version="18.3.1-next-f1338f8080-20240426",Nt}var Fd;function Ah(){if(Fd)return pl.exports;Fd=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),pl.exports=Lh(),pl.exports}var Ud;function Mh(){if(Ud)return ai;Ud=1;var r=Ah();return ai.createRoot=r.createRoot,ai.hydrateRoot=r.hydrateRoot,ai}var zh=Mh();/**
 * react-router v7.18.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Il=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Ef=/^[\\/]{2}/;function Dh(r,o){return o+r.replace(/\\/g,"/")}var $d="popstate";function Wd(r){return typeof r=="object"&&r!=null&&"pathname"in r&&"search"in r&&"hash"in r&&"state"in r&&"key"in r}function Ih(r={}){function o(u,c){var v;let f=(v=c.state)==null?void 0:v.masked,{pathname:p,search:h,hash:x}=f||u.location;return Tl("",{pathname:p,search:h,hash:x},c.state&&c.state.usr||null,c.state&&c.state.key||"default",f?{pathname:u.location.pathname,search:u.location.search,hash:u.location.hash}:void 0)}function i(u,c){return typeof c=="string"?c:Ur(c)}return Uh(o,i,null,r)}function ze(r,o){if(r===!1||r===null||typeof r>"u")throw new Error(o)}function rn(r,o){if(!r){typeof console<"u"&&console.warn(o);try{throw new Error(o)}catch{}}}function Fh(){return Math.random().toString(36).substring(2,10)}function Bd(r,o){return{usr:r.state,key:r.key,idx:o,masked:r.mask?{pathname:r.pathname,search:r.search,hash:r.hash}:void 0}}function Tl(r,o,i=null,u,c){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof o=="string"?Wr(o):o,state:i,key:o&&o.key||u||Fh(),mask:c}}function Ur({pathname:r="/",search:o="",hash:i=""}){return o&&o!=="?"&&(r+=o.charAt(0)==="?"?o:"?"+o),i&&i!=="#"&&(r+=i.charAt(0)==="#"?i:"#"+i),r}function Wr(r){let o={};if(r){let i=r.indexOf("#");i>=0&&(o.hash=r.substring(i),r=r.substring(0,i));let u=r.indexOf("?");u>=0&&(o.search=r.substring(u),r=r.substring(0,u)),r&&(o.pathname=r)}return o}function Uh(r,o,i,u={}){let{window:c=document.defaultView,v5Compat:f=!1}=u,p=c.history,h="POP",x=null,v=g();v==null&&(v=0,p.replaceState({...p.state,idx:v},""));function g(){return(p.state||{idx:null}).idx}function w(){h="POP";let P=g(),N=P==null?null:P-v;v=P,x&&x({action:h,location:A.location,delta:N})}function R(P,N){h="PUSH";let L=Wd(P)?P:Tl(A.location,P,N);v=g()+1;let D=Bd(L,v),$=A.createHref(L.mask||L);try{p.pushState(D,"",$)}catch(H){if(H instanceof DOMException&&H.name==="DataCloneError")throw H;c.location.assign($)}f&&x&&x({action:h,location:A.location,delta:1})}function z(P,N){h="REPLACE";let L=Wd(P)?P:Tl(A.location,P,N);v=g();let D=Bd(L,v),$=A.createHref(L.mask||L);p.replaceState(D,"",$),f&&x&&x({action:h,location:A.location,delta:0})}function O(P){return $h(c,P)}let A={get action(){return h},get location(){return r(c,p)},listen(P){if(x)throw new Error("A history only accepts one active listener");return c.addEventListener($d,w),x=P,()=>{c.removeEventListener($d,w),x=null}},createHref(P){return o(c,P)},createURL:O,encodeLocation(P){let N=O(P);return{pathname:N.pathname,search:N.search,hash:N.hash}},push:R,replace:z,go(P){return p.go(P)}};return A}function $h(r,o,i=!1){let u="http://localhost";r&&(u=r.location.origin!=="null"?r.location.origin:r.location.href),ze(u,"No window.location.(origin|href) available to create URL");let c=typeof o=="string"?o:Ur(o);return c=c.replace(/ $/,"%20"),!i&&Ef.test(c)&&(c=u+c),new URL(c,u)}function Cf(r,o,i="/"){return Wh(r,o,i,!1)}function Wh(r,o,i,u,c){let f=typeof o=="string"?Wr(o):o,p=mn(f.pathname||"/",i);if(p==null)return null;let h=Bh(r),x=null,v=ex(p);for(let g=0;x==null&&g<h.length;++g)x=Zh(h[g],v,u);return x}function Bh(r){let o=Rf(r);return Hh(o),o}function Rf(r,o=[],i=[],u="",c=!1){let f=(p,h,x=c,v)=>{let g={relativePath:v===void 0?p.path||"":v,caseSensitive:p.caseSensitive===!0,childrenIndex:h,route:p};if(g.relativePath.startsWith("/")){if(!g.relativePath.startsWith(u)&&x)return;ze(g.relativePath.startsWith(u),`Absolute route path "${g.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),g.relativePath=g.relativePath.slice(u.length)}let w=Qt([u,g.relativePath]),R=i.concat(g);p.children&&p.children.length>0&&(ze(p.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${w}".`),Rf(p.children,o,R,w,x)),!(p.path==null&&!p.index)&&o.push({path:w,score:Xh(w,p.index),routesMeta:R.map((z,O)=>{let[A,P]=Tf(z.relativePath,z.caseSensitive,O===R.length-1);return{...z,matcher:A,compiledParams:P}})})};return r.forEach((p,h)=>{var x;if(p.path===""||!((x=p.path)!=null&&x.includes("?")))f(p,h);else for(let v of _f(p.path))f(p,h,!0,v)}),o}function _f(r){let o=r.split("/");if(o.length===0)return[];let[i,...u]=o,c=i.endsWith("?"),f=i.replace(/\?$/,"");if(u.length===0)return c?[f,""]:[f];let p=_f(u.join("/")),h=[];return h.push(...p.map(x=>x===""?f:[f,x].join("/"))),c&&h.push(...p),h.map(x=>r.startsWith("/")&&x===""?"/":x)}function Hh(r){r.sort((o,i)=>o.score!==i.score?i.score-o.score:Jh(o.routesMeta.map(u=>u.childrenIndex),i.routesMeta.map(u=>u.childrenIndex)))}var Vh=/^:[\w-]+$/,qh=3,Yh=2,Qh=1,Kh=10,Gh=-2,Hd=r=>r==="*";function Xh(r,o){let i=r.split("/"),u=i.length;return i.some(Hd)&&(u+=Gh),o&&(u+=Yh),i.filter(c=>!Hd(c)).reduce((c,f)=>c+(Vh.test(f)?qh:f===""?Qh:Kh),u)}function Jh(r,o){return r.length===o.length&&r.slice(0,-1).every((u,c)=>u===o[c])?r[r.length-1]-o[o.length-1]:0}function Zh(r,o,i=!1){let{routesMeta:u}=r,c={},f="/",p=[];for(let h=0;h<u.length;++h){let x=u[h],v=h===u.length-1,g=f==="/"?o:o.slice(f.length)||"/",w={path:x.relativePath,caseSensitive:x.caseSensitive,end:v},R=x.matcher&&x.compiledParams?Pf(w,g,x.matcher,x.compiledParams):wi(w,g),z=x.route;if(!R&&v&&i&&!u[u.length-1].route.index&&(R=wi({path:x.relativePath,caseSensitive:x.caseSensitive,end:!1},g)),!R)return null;Object.assign(c,R.params),p.push({params:c,pathname:Qt([f,R.pathname]),pathnameBase:rx(Qt([f,R.pathnameBase])),route:z}),R.pathnameBase!=="/"&&(f=Qt([f,R.pathnameBase]))}return p}function wi(r,o){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[i,u]=Tf(r.path,r.caseSensitive,r.end);return Pf(r,o,i,u)}function Pf(r,o,i,u){let c=o.match(i);if(!c)return null;let f=c[0],p=$r(f,1),h=c.slice(1);return{params:u.reduce((v,{paramName:g,isOptional:w},R)=>{if(g==="*"){let O=h[R]||"";p=$r(f.slice(0,f.length-O.length),1)}const z=h[R];return w&&!z?v[g]=void 0:v[g]=(z||"").replace(/%2F/g,"/"),v},{}),pathname:f,pathnameBase:p,pattern:r}}function Tf(r,o=!1,i=!0){rn(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let u=[],c="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(p,h,x,v,g)=>{if(u.push({paramName:h,isOptional:x!=null}),x){let w=g.charAt(v+p.length);return w&&w!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(u.push({paramName:"*"}),c+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?c+="\\/*$":r!==""&&r!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,o?void 0:"i"),u]}function ex(r){try{return r.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return rn(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),r}}function mn(r,o){if(o==="/")return r;if(!r.toLowerCase().startsWith(o.toLowerCase()))return null;let i=o.endsWith("/")?o.length-1:o.length,u=r.charAt(i);return u&&u!=="/"?null:r.slice(i)||"/"}function tx(r,o="/"){let{pathname:i,search:u="",hash:c=""}=typeof r=="string"?Wr(r):r,f;return i?(i=Lf(i),i.startsWith("/")||i.startsWith("\\")?f=Vd(i.substring(1),"/"):f=Vd(i,o)):f=o,{pathname:f,search:sx(u),hash:ox(c)}}function Vd(r,o){let i=$r(o).split("/");return r.split("/").forEach(c=>{c===".."?i.length>1&&i.pop():c!=="."&&i.push(c)}),i.length>1?i.join("/"):"/"}function xl(r,o,i,u){return`Cannot include a '${r}' character in a manually specified \`to.${o}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function nx(r){return r.filter((o,i)=>i===0||o.route.path&&o.route.path.length>0)}function Of(r){let o=nx(r);return o.map((i,u)=>u===o.length-1?i.pathname:i.pathnameBase)}function Fl(r,o,i,u=!1){let c;typeof r=="string"?c=Wr(r):(c={...r},ze(!c.pathname||!c.pathname.includes("?"),xl("?","pathname","search",c)),ze(!c.pathname||!c.pathname.includes("#"),xl("#","pathname","hash",c)),ze(!c.search||!c.search.includes("#"),xl("#","search","hash",c)));let f=r===""||c.pathname==="",p=f?"/":c.pathname,h;if(p==null)h=i;else{let w=o.length-1;if(!u&&p.startsWith("..")){let R=p.split("/");for(;R[0]==="..";)R.shift(),w-=1;c.pathname=R.join("/")}h=w>=0?o[w]:"/"}let x=tx(c,h),v=p&&p!=="/"&&p.endsWith("/"),g=(f||p===".")&&i.endsWith("/");return!x.pathname.endsWith("/")&&(v||g)&&(x.pathname+="/"),x}var Lf=r=>r.replace(/[\\/]{2,}/g,"/"),Qt=r=>Lf(r.join("/"));function $r(r,o=0){let i=r.length;for(;i>o&&r.charCodeAt(i-1)===47;)i--;return i===r.length?r:r.slice(0,i)}var rx=r=>$r(r).replace(/^\/*/,"/"),sx=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,ox=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r,ix=class{constructor(r,o,i,u=!1){this.status=r,this.statusText=o||"",this.internal=u,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function ax(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}function lx(r){let o=r.map(i=>i.route.path).filter(Boolean);return Qt(o)||"/"}var Af=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Mf(r,o){let i=r;if(typeof i!="string"||!Il.test(i))return{absoluteURL:void 0,isExternal:!1,to:i};let u=i,c=!1;if(Af)try{let f=new URL(window.location.href),p=Ef.test(i)?new URL(Dh(i,f.protocol)):new URL(i),h=mn(p.pathname,o);p.origin===f.origin&&h!=null?i=h+p.search+p.hash:c=!0}catch{rn(!1,`<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:c,to:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var qd=new URL("http://localhost");function zf(r){if(r.createURL)return r.createURL("/");try{return new URL(r.createHref("/"),qd)}catch{return qd}}function gl(r,o){return r.origin===o.origin&&(r.origin!=="null"||r.protocol===o.protocol&&r.host===o.host)}function ux(r,o){if(r.startsWith("//"))return!0;let i=o.protocol.toLowerCase();return r.toLowerCase().startsWith(i)?o.host===""||r.slice(i.length).startsWith("//"):!1}function Df(r,o,i,u){let c=null;try{c=r==null?null:new URL(r,i)}catch{}let f=new URL(o,i),p=c!=null&&!gl(c,i),h=!gl(f,i);if(u==="reject"){if(p||h)throw new Error("External navigation is not allowed")}else if(h&&(c==null||!ux(r,c)||!gl(c,f)))throw new Error("External navigation is not allowed")}var If=["POST","PUT","PATCH","DELETE"];new Set(If);var cx=["GET",...If];new Set(cx);var dx=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function fx(r){try{return dx.includes(new URL(r).protocol)}catch{return!1}}var Br=j.createContext(null);Br.displayName="DataRouter";var ji=j.createContext(null);ji.displayName="DataRouterState";var Ff=j.createContext(!1);function px(){return j.useContext(Ff)}var Uf=j.createContext({isTransitioning:!1});Uf.displayName="ViewTransition";var mx=j.createContext(new Map);mx.displayName="Fetchers";var hx=j.createContext(null);hx.displayName="Await";var It=j.createContext(null);It.displayName="Navigation";var Ws=j.createContext(null);Ws.displayName="Location";var hn=j.createContext({outlet:null,matches:[],isDataRoute:!1});hn.displayName="Route";var Ul=j.createContext(null);Ul.displayName="RouteError";var $f="REACT_ROUTER_ERROR",xx="REDIRECT",gx="ROUTE_ERROR_RESPONSE";function yx(r){if(r.startsWith(`${$f}:${xx}:{`))try{let o=JSON.parse(r.slice(28));if(typeof o=="object"&&o&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.location=="string"&&typeof o.reloadDocument=="boolean"&&typeof o.replace=="boolean")return o}catch{}}function vx(r){if(r.startsWith(`${$f}:${gx}:{`))try{let o=JSON.parse(r.slice(40));if(typeof o=="object"&&o&&typeof o.status=="number"&&typeof o.statusText=="string")return new ix(o.status,o.statusText,o.data)}catch{}}function wx(r,{relative:o}={}){ze(Bs(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:u}=j.useContext(It),{hash:c,pathname:f,search:p}=Hs(r,{relative:o}),h=f;return i!=="/"&&(h=f==="/"?i:Qt([i,f])),u.createHref({pathname:h,search:p,hash:c})}function Bs(){return j.useContext(Ws)!=null}function Ft(){return ze(Bs(),"useLocation() may be used only in the context of a <Router> component."),j.useContext(Ws).location}var Wf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Bf(r){j.useContext(It).static||j.useLayoutEffect(r)}function Hf(){let{isDataRoute:r}=j.useContext(hn);return r?Lx():bx()}function bx(){ze(Bs(),"useNavigate() may be used only in the context of a <Router> component.");let r=j.useContext(Br),{basename:o,navigator:i}=j.useContext(It),{matches:u}=j.useContext(hn),{pathname:c}=Ft(),f=JSON.stringify(Of(u)),p=j.useRef(!1);return Bf(()=>{p.current=!0}),j.useCallback((x,v={})=>{if(rn(p.current,Wf),!p.current)return;if(typeof x=="number"){i.go(x);return}let g=Fl(x,JSON.parse(f),c,v.relative==="path");r==null&&o!=="/"&&(g.pathname=g.pathname==="/"?o:Qt([o,g.pathname])),Df(typeof x=="string"?x:Ur(x),i.createHref(g),zf(i),"reject"),(v.replace?i.replace:i.push)(g,v.state,v)},[o,i,f,c,r])}j.createContext(null);function Hs(r,{relative:o}={}){let{matches:i}=j.useContext(hn),{pathname:u}=Ft(),c=JSON.stringify(Of(i));return j.useMemo(()=>Fl(r,JSON.parse(c),u,o==="path"),[r,c,u,o])}function kx(r,o){return Vf(r,o)}function Vf(r,o,i){var P;ze(Bs(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=j.useContext(It),{matches:c}=j.useContext(hn),f=c[c.length-1],p=f?f.params:{},h=f?f.pathname:"/",x=f?f.pathnameBase:"/",v=f&&f.route;{let N=v&&v.path||"";Yf(h,!v||N.endsWith("*")||N.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${N}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${N}"> to <Route path="${N==="/"?"*":`${N}/*`}">.`)}let g=Ft(),w;if(o){let N=typeof o=="string"?Wr(o):o;ze(x==="/"||((P=N.pathname)==null?void 0:P.startsWith(x)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${x}" but pathname "${N.pathname}" was given in the \`location\` prop.`),w=N}else w=g;let R=w.pathname||"/",z=R;if(x!=="/"){let N=x.replace(/^\//,"").split("/");z="/"+R.replace(/^\//,"").split("/").slice(N.length).join("/")}let O=i&&i.state.matches.length?i.state.matches.map(N=>Object.assign(N,{route:i.manifest[N.route.id]||N.route})):Cf(r,{pathname:z});rn(v||O!=null,`No routes matched location "${w.pathname}${w.search}${w.hash}" `),rn(O==null||O[O.length-1].route.element!==void 0||O[O.length-1].route.Component!==void 0||O[O.length-1].route.lazy!==void 0,`Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let A=Cx(O&&O.map(N=>Object.assign({},N,{params:Object.assign({},p,N.params),pathname:Qt([x,u.encodeLocation?u.encodeLocation(N.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?x:Qt([x,u.encodeLocation?u.encodeLocation(N.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:N.pathnameBase])})),c,i);return o&&A?j.createElement(Ws.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...w},navigationType:"POP"}},A):A}function Nx(){let r=Ox(),o=ax(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),i=r instanceof Error?r.stack:null,u="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:u},f={padding:"2px 4px",backgroundColor:u},p=null;return console.error("Error handled by React Router default ErrorBoundary:",r),p=j.createElement(j.Fragment,null,j.createElement("p",null,"💿 Hey developer 👋"),j.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",j.createElement("code",{style:f},"ErrorBoundary")," or"," ",j.createElement("code",{style:f},"errorElement")," prop on your route.")),j.createElement(j.Fragment,null,j.createElement("h2",null,"Unexpected Application Error!"),j.createElement("h3",{style:{fontStyle:"italic"}},o),i?j.createElement("pre",{style:c},i):null,p)}var jx=j.createElement(Nx,null),qf=class extends j.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,o){return o.location!==r.location||o.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:o.error,location:o.location,revalidation:r.revalidation||o.revalidation}}componentDidCatch(r,o){this.props.onError?this.props.onError(r,o):console.error("React Router caught the following error during render",r)}render(){let r=this.state.error;if(this.context&&typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){const i=vx(r.digest);i&&(r=i)}let o=r!==void 0?j.createElement(hn.Provider,{value:this.props.routeContext},j.createElement(Ul.Provider,{value:r,children:this.props.component})):this.props.children;return this.context?j.createElement(Sx,{error:r},o):o}};qf.contextType=Ff;var yl=new WeakMap;function Sx({children:r,error:o}){let{basename:i,navigator:u}=j.useContext(It);if(typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){let c=yx(o.digest);if(c){let f=yl.get(o);if(f)throw f;let p=Mf(c.location,i),h=p.absoluteURL||p.to;if(Df(c.location,h,zf(u),"allow-explicit"),fx(h))throw new Error("Invalid redirect location");if(Af&&!yl.get(o))if(p.isExternal||c.reloadDocument)window.location.href=h;else{const x=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(p.to,{replace:c.replace}));throw yl.set(o,x),x}return j.createElement("meta",{httpEquiv:"refresh",content:`0;url=${h}`})}}return r}function Ex({routeContext:r,match:o,children:i}){let u=j.useContext(Br);return u&&u.static&&u.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=o.route.id),j.createElement(hn.Provider,{value:r},i)}function Cx(r,o=[],i){let u=i==null?void 0:i.state;if(r==null){if(!u)return null;if(u.errors)r=u.matches;else if(o.length===0&&!u.initialized&&u.matches.length>0)r=u.matches;else return null}let c=r,f=u==null?void 0:u.errors;if(f!=null){let g=c.findIndex(w=>w.route.id&&(f==null?void 0:f[w.route.id])!==void 0);ze(g>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(f).join(",")}`),c=c.slice(0,Math.min(c.length,g+1))}let p=!1,h=-1;if(i&&u){p=u.renderFallback;for(let g=0;g<c.length;g++){let w=c[g];if((w.route.HydrateFallback||w.route.hydrateFallbackElement)&&(h=g),w.route.id){let{loaderData:R,errors:z}=u,O=w.route.loader&&!R.hasOwnProperty(w.route.id)&&(!z||z[w.route.id]===void 0);if(w.route.lazy||O){i.isStatic&&(p=!0),h>=0?c=c.slice(0,h+1):c=[c[0]];break}}}}let x=i==null?void 0:i.onError,v=u&&x?(g,w)=>{var R,z;x(g,{location:u.location,params:((z=(R=u.matches)==null?void 0:R[0])==null?void 0:z.params)??{},pattern:lx(u.matches),errorInfo:w})}:void 0;return c.reduceRight((g,w,R)=>{let z,O=!1,A=null,P=null;u&&(z=f&&w.route.id?f[w.route.id]:void 0,A=w.route.errorElement||jx,p&&(h<0&&R===0?(Yf("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),O=!0,P=null):h===R&&(O=!0,P=w.route.hydrateFallbackElement||null)));let N=o.concat(c.slice(0,R+1)),L=()=>{let D;return z?D=A:O?D=P:w.route.Component?D=j.createElement(w.route.Component,null):w.route.element?D=w.route.element:D=g,j.createElement(Ex,{match:w,routeContext:{outlet:g,matches:N,isDataRoute:u!=null},children:D})};return u&&(w.route.ErrorBoundary||w.route.errorElement||R===0)?j.createElement(qf,{location:u.location,revalidation:u.revalidation,component:A,error:z,children:L(),routeContext:{outlet:null,matches:N,isDataRoute:!0},onError:v}):L()},null)}function $l(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Rx(r){let o=j.useContext(Br);return ze(o,$l(r)),o}function _x(r){let o=j.useContext(ji);return ze(o,$l(r)),o}function Px(r){let o=j.useContext(hn);return ze(o,$l(r)),o}function Wl(r){let o=Px(r),i=o.matches[o.matches.length-1];return ze(i.route.id,`${r} can only be used on routes that contain a unique "id"`),i.route.id}function Tx(){return Wl("useRouteId")}function Ox(){var u;let r=j.useContext(Ul),o=_x("useRouteError"),i=Wl("useRouteError");return r!==void 0?r:(u=o.errors)==null?void 0:u[i]}function Lx(){let{router:r}=Rx("useNavigate"),o=Wl("useNavigate"),i=j.useRef(!1);return Bf(()=>{i.current=!0}),j.useCallback(async(c,f={})=>{rn(i.current,Wf),i.current&&(typeof c=="number"?await r.navigate(c):await r.navigate(c,{fromRouteId:o,...f}))},[r,o])}var Yd={};function Yf(r,o,i){!o&&!Yd[r]&&(Yd[r]=!0,rn(!1,i))}j.memo(Ax);function Ax({routes:r,manifest:o,future:i,state:u,isStatic:c,onError:f}){return Vf(r,void 0,{manifest:o,state:u,isStatic:c,onError:f})}function Ir(r){ze(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Mx({basename:r="/",children:o=null,location:i,navigationType:u="POP",navigator:c,static:f=!1,useTransitions:p}){ze(!Bs(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let h=r.replace(/^\/*/,"/"),x=j.useMemo(()=>({basename:h,navigator:c,static:f,useTransitions:p,future:{}}),[h,c,f,p]);typeof i=="string"&&(i=Wr(i));let{pathname:v="/",search:g="",hash:w="",state:R=null,key:z="default",mask:O}=i,A=j.useMemo(()=>{let P=mn(v,h);return P==null?null:{location:{pathname:P,search:g,hash:w,state:R,key:z,mask:O},navigationType:u}},[h,v,g,w,R,z,u,O]);return rn(A!=null,`<Router basename="${h}"> is not able to match the URL "${v}${g}${w}" because it does not start with the basename, so the <Router> won't render anything.`),A==null?null:j.createElement(It.Provider,{value:x},j.createElement(Ws.Provider,{children:o,value:A}))}function zx({children:r,location:o}){return kx(Ol(r),o)}function Ol(r,o=[]){let i=[];return j.Children.forEach(r,(u,c)=>{if(!j.isValidElement(u))return;let f=[...o,c];if(u.type===j.Fragment){i.push.apply(i,Ol(u.props.children,f));return}ze(u.type===Ir,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ze(!u.props.index||!u.props.children,"An index route cannot have child routes.");let p={id:u.props.id||f.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(p.children=Ol(u.props.children,f)),i.push(p)}),i}var pi="get",mi="application/x-www-form-urlencoded";function Si(r){return typeof HTMLElement<"u"&&r instanceof HTMLElement}function Dx(r){return Si(r)&&r.tagName.toLowerCase()==="button"}function Ix(r){return Si(r)&&r.tagName.toLowerCase()==="form"}function Fx(r){return Si(r)&&r.tagName.toLowerCase()==="input"}function Ux(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function $x(r,o){return r.button===0&&(!o||o==="_self")&&!Ux(r)}var li=null;function Wx(){if(li===null)try{new FormData(document.createElement("form"),0),li=!1}catch{li=!0}return li}var Bx=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function vl(r){return r!=null&&!Bx.has(r)?(rn(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${mi}"`),null):r}function Hx(r,o){let i,u,c,f,p;if(Ix(r)){let h=r.getAttribute("action");u=h?mn(h,o):null,i=r.getAttribute("method")||pi,c=vl(r.getAttribute("enctype"))||mi,f=new FormData(r)}else if(Dx(r)||Fx(r)&&(r.type==="submit"||r.type==="image")){let h=r.form;if(h==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let x=r.getAttribute("formaction")||h.getAttribute("action");if(u=x?mn(x,o):null,i=r.getAttribute("formmethod")||h.getAttribute("method")||pi,c=vl(r.getAttribute("formenctype"))||vl(h.getAttribute("enctype"))||mi,f=new FormData(h,r),!Wx()){let{name:v,type:g,value:w}=r;if(g==="image"){let R=v?`${v}.`:"";f.append(`${R}x`,"0"),f.append(`${R}y`,"0")}else v&&f.append(v,w)}}else{if(Si(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=pi,u=null,c=mi,p=r}return f&&c==="text/plain"&&(p=f,f=void 0),{action:u,method:i.toLowerCase(),encType:c,formData:f,body:p}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Bl(r,o){if(r===!1||r===null||typeof r>"u")throw new Error(o)}function Qf(r,o,i,u){let c=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return i?c.pathname.endsWith("/")?c.pathname=`${c.pathname}_.${u}`:c.pathname=`${c.pathname}.${u}`:c.pathname==="/"?c.pathname=`_root.${u}`:o&&mn(c.pathname,o)==="/"?c.pathname=`${$r(o)}/_root.${u}`:c.pathname=`${$r(c.pathname)}.${u}`,c}async function Vx(r,o){if(r.id in o)return o[r.id];try{let i=await import(r.module);return o[r.id]=i,i}catch(i){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function qx(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function Yx(r,o,i){let u=await Promise.all(r.map(async c=>{let f=o.routes[c.route.id];if(f){let p=await Vx(f,i);return p.links?p.links():[]}return[]}));return Xx(u.flat(1).filter(qx).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function Qd(r,o,i,u,c,f){let p=(x,v)=>i[v]?x.route.id!==i[v].route.id:!0,h=(x,v)=>{var g;return i[v].pathname!==x.pathname||((g=i[v].route.path)==null?void 0:g.endsWith("*"))&&i[v].params["*"]!==x.params["*"]};return f==="assets"?o.filter((x,v)=>p(x,v)||h(x,v)):f==="data"?o.filter((x,v)=>{var w;let g=u.routes[x.route.id];if(!g||!g.hasLoader)return!1;if(p(x,v)||h(x,v))return!0;if(x.route.shouldRevalidate){let R=x.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:((w=i[0])==null?void 0:w.params)||{},nextUrl:new URL(r,window.origin),nextParams:x.params,defaultShouldRevalidate:!0});if(typeof R=="boolean")return R}return!0}):[]}function Qx(r,o,{includeHydrateFallback:i}={}){return Kx(r.map(u=>{let c=o.routes[u.route.id];if(!c)return[];let f=[c.module];return c.clientActionModule&&(f=f.concat(c.clientActionModule)),c.clientLoaderModule&&(f=f.concat(c.clientLoaderModule)),i&&c.hydrateFallbackModule&&(f=f.concat(c.hydrateFallbackModule)),c.imports&&(f=f.concat(c.imports)),f}).flat(1))}function Kx(r){return[...new Set(r)]}function Gx(r){let o={},i=Object.keys(r).sort();for(let u of i)o[u]=r[u];return o}function Xx(r,o){let i=new Set;return new Set(o),r.reduce((u,c)=>{let f=JSON.stringify(Gx(c));return i.has(f)||(i.add(f),u.push({key:f,link:c})),u},[])}function Hl(){let r=j.useContext(Br);return Bl(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function Jx(){let r=j.useContext(ji);return Bl(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var Vl=j.createContext(void 0);Vl.displayName="FrameworkContext";function Ei(){let r=j.useContext(Vl);return Bl(r,"You must render this element inside a <HydratedRouter> element"),r}function Zx(r,o){let i=j.useContext(Vl),[u,c]=j.useState(!1),[f,p]=j.useState(!1),{onFocus:h,onBlur:x,onMouseEnter:v,onMouseLeave:g,onTouchStart:w}=o,R=j.useRef(null);j.useEffect(()=>{if(r==="render"&&p(!0),r==="viewport"){let A=N=>{N.forEach(L=>{p(L.isIntersecting)})},P=new IntersectionObserver(A,{threshold:.5});return R.current&&P.observe(R.current),()=>{P.disconnect()}}},[r]),j.useEffect(()=>{if(u){let A=setTimeout(()=>{p(!0)},100);return()=>{clearTimeout(A)}}},[u]);let z=()=>{c(!0)},O=()=>{c(!1),p(!1)};return i?r!=="intent"?[f,R,{}]:[f,R,{onFocus:Os(h,z),onBlur:Os(x,O),onMouseEnter:Os(v,z),onMouseLeave:Os(g,O),onTouchStart:Os(w,z)}]:[!1,R,{}]}function Os(r,o){return i=>{r&&r(i),i.defaultPrevented||o(i)}}function e0({page:r,...o}){let i=px(),{nonce:u}=Ei(),{router:c}=Hl(),f=j.useMemo(()=>Cf(c.routes,r,c.basename),[c.routes,r,c.basename]);return f?(o.nonce==null&&u&&(o={...o,nonce:u}),i?j.createElement(n0,{page:r,matches:f,...o}):j.createElement(r0,{page:r,matches:f,...o})):null}function t0(r){let{manifest:o,routeModules:i}=Ei(),[u,c]=j.useState([]);return j.useEffect(()=>{let f=!1;return Yx(r,o,i).then(p=>{f||c(p)}),()=>{f=!0}},[r,o,i]),u}function n0({page:r,matches:o,...i}){let u=Ft(),{future:c}=Ei(),{basename:f}=Hl(),p=j.useMemo(()=>{if(r===u.pathname+u.search+u.hash)return[];let h=Qf(r,f,c.v8_trailingSlashAwareDataRequests,"rsc"),x=!1,v=[];for(let g of o)typeof g.route.shouldRevalidate=="function"?x=!0:v.push(g.route.id);return x&&v.length>0&&h.searchParams.set("_routes",v.join(",")),[h.pathname+h.search]},[f,c.v8_trailingSlashAwareDataRequests,r,u,o]);return j.createElement(j.Fragment,null,p.map(h=>j.createElement("link",{key:h,rel:"prefetch",as:"fetch",href:h,...i})))}function r0({page:r,matches:o,...i}){let u=Ft(),{future:c,manifest:f,routeModules:p}=Ei(),{basename:h}=Hl(),{loaderData:x,matches:v}=Jx(),g=j.useMemo(()=>Qd(r,o,v,f,u,"data"),[r,o,v,f,u]),w=j.useMemo(()=>Qd(r,o,v,f,u,"assets"),[r,o,v,f,u]),R=j.useMemo(()=>{if(r===u.pathname+u.search+u.hash)return[];let A=new Set,P=!1;if(o.forEach(L=>{var $;let D=f.routes[L.route.id];!D||!D.hasLoader||(!g.some(H=>H.route.id===L.route.id)&&L.route.id in x&&(($=p[L.route.id])!=null&&$.shouldRevalidate)||D.hasClientLoader?P=!0:A.add(L.route.id))}),A.size===0)return[];let N=Qf(r,h,c.v8_trailingSlashAwareDataRequests,"data");return P&&A.size>0&&N.searchParams.set("_routes",o.filter(L=>A.has(L.route.id)).map(L=>L.route.id).join(",")),[N.pathname+N.search]},[h,c.v8_trailingSlashAwareDataRequests,x,u,f,g,o,r,p]),z=j.useMemo(()=>Qx(w,f),[w,f]),O=t0(w);return j.createElement(j.Fragment,null,R.map(A=>j.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...i})),z.map(A=>j.createElement("link",{key:A,rel:"modulepreload",href:A,...i})),O.map(({key:A,link:P})=>j.createElement("link",{key:A,nonce:i.nonce,...P,crossOrigin:P.crossOrigin??i.crossOrigin})))}function s0(...r){return o=>{r.forEach(i=>{typeof i=="function"?i(o):i!=null&&(i.current=o)})}}var o0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{o0&&(window.__reactRouterVersion="7.18.3")}catch{}function i0({basename:r,children:o,useTransitions:i,window:u}){let c=j.useRef();c.current==null&&(c.current=Ih({window:u,v5Compat:!0}));let f=c.current,[p,h]=j.useState({action:f.action,location:f.location}),x=j.useCallback(v=>{i===!1?h(v):j.startTransition(()=>h(v))},[i]);return j.useLayoutEffect(()=>f.listen(x),[f,x]),j.createElement(Mx,{basename:r,children:o,location:p.location,navigationType:p.action,navigator:f,useTransitions:i})}var nn=j.forwardRef(function({onClick:o,discover:i="render",prefetch:u="none",relative:c,reloadDocument:f,replace:p,mask:h,state:x,target:v,to:g,preventScrollReset:w,viewTransition:R,defaultShouldRevalidate:z,...O},A){let{basename:P,navigator:N,useTransitions:L}=j.useContext(It),D=typeof g=="string"&&Il.test(g),$=Mf(g,P);g=$.to;let H=wx(g,{relative:c}),K=Ft(),Y=null;if(h){let de=Fl(h,[],K.mask?K.mask.pathname:"/",!0);P!=="/"&&(de.pathname=de.pathname==="/"?P:Qt([P,de.pathname])),Y=N.createHref(de)}let[me,ge,Ce]=Zx(u,O),De=c0(g,{replace:p,mask:h,state:x,target:v,preventScrollReset:w,relative:c,viewTransition:R,defaultShouldRevalidate:z,useTransitions:L});function fe(de){o&&o(de),de.defaultPrevented||De(de)}let ve=!($.isExternal||f),ye=j.createElement("a",{...O,...Ce,href:(ve?Y:void 0)||$.absoluteURL||H,onClick:ve?fe:o,ref:s0(A,ge),target:v,"data-discover":!D&&i==="render"?"true":void 0});return me&&!D?j.createElement(j.Fragment,null,ye,j.createElement(e0,{page:H})):ye});nn.displayName="Link";var a0=j.forwardRef(function({"aria-current":o="page",caseSensitive:i=!1,className:u="",end:c=!1,style:f,to:p,viewTransition:h,children:x,...v},g){let w=Hs(p,{relative:v.relative}),R=Ft(),z=j.useContext(ji),{navigator:O,basename:A}=j.useContext(It),P=z!=null&&h0(w)&&h===!0,N=O.encodeLocation?O.encodeLocation(w).pathname:w.pathname,L=R.pathname,D=z&&z.navigation&&z.navigation.location?z.navigation.location.pathname:null;i||(L=L.toLowerCase(),D=D?D.toLowerCase():null,N=N.toLowerCase()),D&&A&&(D=mn(D,A)||D);const $=N!=="/"&&N.endsWith("/")?N.length-1:N.length;let H=L===N||!c&&L.startsWith(N)&&L.charAt($)==="/",K=D!=null&&(D===N||!c&&D.startsWith(N)&&D.charAt(N.length)==="/"),Y={isActive:H,isPending:K,isTransitioning:P},me=H?o:void 0,ge;typeof u=="function"?ge=u(Y):ge=[u,H?"active":null,K?"pending":null,P?"transitioning":null].filter(Boolean).join(" ");let Ce=typeof f=="function"?f(Y):f;return j.createElement(nn,{...v,"aria-current":me,className:ge,ref:g,style:Ce,to:p,viewTransition:h},typeof x=="function"?x(Y):x)});a0.displayName="NavLink";var l0=j.forwardRef(({discover:r="render",fetcherKey:o,navigate:i,reloadDocument:u,replace:c,state:f,method:p=pi,action:h,onSubmit:x,relative:v,preventScrollReset:g,viewTransition:w,defaultShouldRevalidate:R,...z},O)=>{let{useTransitions:A}=j.useContext(It),P=p0(),N=m0(h,{relative:v}),L=p.toLowerCase()==="get"?"get":"post",D=typeof h=="string"&&Il.test(h),$=H=>{if(x&&x(H),H.defaultPrevented)return;H.preventDefault();let K=H.nativeEvent.submitter,Y=(K==null?void 0:K.getAttribute("formmethod"))||p,me=()=>P(K||H.currentTarget,{fetcherKey:o,method:Y,navigate:i,replace:c,state:f,relative:v,preventScrollReset:g,viewTransition:w,defaultShouldRevalidate:R});A&&i!==!1?j.startTransition(()=>me()):me()};return j.createElement("form",{ref:O,method:L,action:N,onSubmit:u?x:$,...z,"data-discover":!D&&r==="render"?"true":void 0})});l0.displayName="Form";function u0(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Kf(r){let o=j.useContext(Br);return ze(o,u0(r)),o}function c0(r,{target:o,replace:i,mask:u,state:c,preventScrollReset:f,relative:p,viewTransition:h,defaultShouldRevalidate:x,useTransitions:v}={}){let g=Hf(),w=Ft(),R=Hs(r,{relative:p});return j.useCallback(z=>{if($x(z,o)){z.preventDefault();let O=i!==void 0?i:Ur(w)===Ur(R),A=()=>g(r,{replace:O,mask:u,state:c,preventScrollReset:f,relative:p,viewTransition:h,defaultShouldRevalidate:x});v?j.startTransition(()=>A()):A()}},[w,g,R,i,u,c,o,r,f,p,h,x,v])}var d0=0,f0=()=>`__${String(++d0)}__`;function p0(){let{router:r}=Kf("useSubmit"),{basename:o}=j.useContext(It),i=Tx(),u=r.fetch,c=r.navigate;return j.useCallback(async(f,p={})=>{let{action:h,method:x,encType:v,formData:g,body:w}=Hx(f,o);if(p.navigate===!1){let R=p.fetcherKey||f0();await u(R,i,p.action||h,{defaultShouldRevalidate:p.defaultShouldRevalidate,preventScrollReset:p.preventScrollReset,formData:g,body:w,formMethod:p.method||x,formEncType:p.encType||v,flushSync:p.flushSync})}else await c(p.action||h,{defaultShouldRevalidate:p.defaultShouldRevalidate,preventScrollReset:p.preventScrollReset,formData:g,body:w,formMethod:p.method||x,formEncType:p.encType||v,replace:p.replace,state:p.state,fromRouteId:i,flushSync:p.flushSync,viewTransition:p.viewTransition})},[u,c,o,i])}function m0(r,{relative:o}={}){let{basename:i}=j.useContext(It),u=j.useContext(hn);ze(u,"useFormAction must be used inside a RouteContext");let[c]=u.matches.slice(-1),f={...Hs(r||".",{relative:o})},p=Ft();if(r==null){f.search=p.search;let h=new URLSearchParams(f.search),x=h.getAll("index");if(x.some(g=>g==="")){h.delete("index"),x.filter(w=>w).forEach(w=>h.append("index",w));let g=h.toString();f.search=g?`?${g}`:""}}return(!r||r===".")&&c.route.index&&(f.search=f.search?f.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(f.pathname=f.pathname==="/"?i:Qt([i,f.pathname])),Ur(f)}function h0(r,{relative:o}={}){let i=j.useContext(Uf);ze(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=Kf("useViewTransitionState"),c=Hs(r,{relative:o});if(!i.isTransitioning)return!1;let f=mn(i.currentLocation.pathname,u)||i.currentLocation.pathname,p=mn(i.nextLocation.pathname,u)||i.nextLocation.pathname;return wi(c.pathname,p)!=null||wi(c.pathname,f)!=null}/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=(...r)=>r.filter((o,i,u)=>!!o&&o.trim()!==""&&u.indexOf(o)===i).join(" ").trim();/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(o,i,u)=>u?u.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=r=>{const o=g0(r);return o.charAt(0).toUpperCase()+o.slice(1)};/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=r=>{for(const o in r)if(o.startsWith("aria-")||o==="role"||o==="title")return!0;return!1},v0=j.createContext({}),w0=()=>j.useContext(v0),b0=j.forwardRef(({color:r,size:o,strokeWidth:i,absoluteStrokeWidth:u,className:c="",children:f,iconNode:p,...h},x)=>{const{size:v=24,strokeWidth:g=2,absoluteStrokeWidth:w=!1,color:R="currentColor",className:z=""}=w0()??{},O=u??w?Number(i??g)*24/Number(o??v):i??g;return j.createElement("svg",{ref:x,...wl,width:o??v??wl.width,height:o??v??wl.height,stroke:r??R,strokeWidth:O,className:Gf("lucide",z,c),...!f&&!y0(h)&&{"aria-hidden":"true"},...h},[...p.map(([A,P])=>j.createElement(A,P)),...Array.isArray(f)?f:[f]])});/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=(r,o)=>{const i=j.forwardRef(({className:u,...c},f)=>j.createElement(b0,{ref:f,iconNode:o,className:Gf(`lucide-${x0(Kd(r))}`,`lucide-${r}`,u),...c}));return i.displayName=Kd(r),i};/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],N0=pe("arrow-left",k0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Ds=pe("arrow-right",j0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],E0=pe("arrow-up-right",S0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],R0=pe("bell",C0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=[["path",{d:"M16 14v2.2l1.6 1",key:"fo4ql5"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338",key:"7hb8p4"}],["path",{d:"M3 9h5.859",key:"numkqi"}],["path",{d:"M8 2v3",key:"1ioesn"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],P0=pe("calendar-clock",_0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]],O0=pe("calendar",T0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Fr=pe("check",L0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],ui=pe("chevron-down",A0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],hi=pe("circle-check-big",M0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],D0=pe("circle-check",z0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],F0=pe("circle-x",I0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],$0=pe("clipboard-list",U0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],B0=pe("clock",W0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],Xf=pe("credit-card",H0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Jf=pe("globe",V0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",key:"17lmqv"}]],Y0=pe("heart-handshake",q0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],K0=pe("info",Q0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",key:"yxxwt6"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],X0=pe("landmark",G0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Zf=pe("mail",J0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],eg=pe("map-pin",Z0);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",key:"q8bfy3"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",key:"1853fq"}],["path",{d:"M8 6v8",key:"15ugcq"}]],ng=pe("megaphone",tg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],sg=pe("menu",rg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}],["path",{d:"M7 11h10",key:"1twpyw"}],["path",{d:"M7 15h6",key:"d9of3u"}],["path",{d:"M7 7h8",key:"af5zfr"}]],ig=pe("message-square-text",og);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M5 12h14",key:"1ays0h"}]],lg=pe("minus",ag);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]],cg=pe("mouse-pointer-click",ug);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],ep=pe("phone",dg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],pg=pe("play",fg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],hg=pe("plus",mg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M12 17V7",key:"pyj7ub"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8",key:"1elt7d"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],gg=pe("receipt",xg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],ql=pe("send",yg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],wg=pe("settings",vg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],kg=pe("share-2",bg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]],jg=pe("shopping-cart",Ng);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],Eg=pe("smartphone",Sg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],Rg=pe("tag",Cg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Pg=pe("trending-up",_g);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Og=pe("triangle-alert",Tg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Ag=pe("user-check",Lg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],tp=pe("users",Mg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],bi=pe("x",zg),Gd=[{label:"Features",href:"/#features",type:"anchor"},{label:"How It Works",href:"/#how-it-works",type:"anchor"},{label:"Contact",href:"/demo",type:"route"},{label:"Pricing",href:"/pricing",type:"route"}],Xd="link-underline text-[16px] font-medium text-gray-700 transition-colors duration-200 hover:text-brand-green";function Is(){const[r,o]=j.useState(!1),[i,u]=j.useState(!1),c=Ft();return j.useEffect(()=>{const f=()=>o(window.scrollY>8);return f(),window.addEventListener("scroll",f,{passive:!0}),()=>window.removeEventListener("scroll",f)},[]),j.useEffect(()=>{u(!1)},[c.pathname,c.hash]),j.useEffect(()=>{if(!i)return;const f=h=>h.key==="Escape"&&u(!1);window.addEventListener("keydown",f);const p=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{window.removeEventListener("keydown",f),document.body.style.overflow=p}},[i]),j.useEffect(()=>{const f=window.matchMedia("(min-width: 1024px)"),p=h=>h.matches&&u(!1);return f.addEventListener("change",p),()=>f.removeEventListener("change",p)},[]),a.jsxs(a.Fragment,{children:[a.jsx("header",{className:`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${r||i?"border-gray-200 shadow-[0_6px_20px_rgba(0,0,0,0.07)]":"border-gray-100"}`,children:a.jsxs("nav",{className:"mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-6 lg:py-6",children:[a.jsx(nn,{to:"/",className:"flex shrink-0 items-center",children:a.jsx("img",{src:"/images/vatup-logo-light.png",alt:"Vatup CRM",className:"h-12 w-auto sm:h-14 lg:h-16"})}),a.jsx("ul",{className:"hidden items-center gap-11 lg:flex",children:Gd.map(f=>a.jsx("li",{children:f.type==="route"?a.jsx(nn,{to:f.href,className:Xd,children:f.label}):a.jsx("a",{href:f.href,className:Xd,children:f.label})},f.label))}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("a",{href:"/pricing",className:"hidden h-[50px] min-w-[145px] items-center justify-center rounded-[13px] bg-brand-yellow px-8 text-[16px] font-semibold text-gray-900 shadow-md shadow-brand-yellow/20 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg lg:inline-flex",children:"Start a trial"}),a.jsx("button",{type:"button",onClick:()=>u(f=>!f),"aria-label":"Open menu","aria-expanded":i,"aria-controls":"mobile-menu",className:"inline-flex h-11 w-11 items-center justify-center rounded-xl text-gray-800 transition-colors hover:bg-gray-100 active:bg-gray-200 lg:hidden",children:a.jsx(sg,{size:26})})]})]})}),a.jsx("div",{onClick:()=>u(!1),"aria-hidden":"true",className:`fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${i?"opacity-100":"pointer-events-none opacity-0"}`}),a.jsxs("aside",{id:"mobile-menu",role:"dialog","aria-modal":"true","aria-label":"Main menu","aria-hidden":!i,className:`fixed right-0 top-0 z-[70] flex h-full w-[80%] max-w-[340px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${i?"translate-x-0":"translate-x-full"}`,children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-gray-100 px-5 py-4",children:[a.jsx("img",{src:"/images/vatup-logo-light.png",alt:"Vatup CRM",className:"h-10 w-auto"}),a.jsx("button",{type:"button",onClick:()=>u(!1),"aria-label":"Close menu",className:"inline-flex h-11 w-11 items-center justify-center rounded-xl text-gray-800 transition-colors hover:bg-gray-100 active:bg-gray-200",children:a.jsx(bi,{size:26})})]}),a.jsx("ul",{className:"flex flex-1 flex-col overflow-y-auto px-5 py-2",children:Gd.map(f=>a.jsx("li",{className:"border-b border-gray-100 last:border-0",children:f.type==="route"?a.jsx(nn,{to:f.href,onClick:()=>u(!1),className:"block py-4 text-[17px] font-medium text-gray-800 hover:text-brand-green",children:f.label}):a.jsx("a",{href:f.href,onClick:()=>u(!1),className:"block py-4 text-[17px] font-medium text-gray-800 hover:text-brand-green",children:f.label})},f.label))}),a.jsx("div",{className:"border-t border-gray-100 p-5",children:a.jsx("a",{href:"/pricing",onClick:()=>u(!1),className:"flex h-[50px] w-full items-center justify-center rounded-[13px] bg-brand-yellow text-[16px] font-semibold text-gray-900 shadow-md shadow-brand-yellow/20",children:"Start a trial"})})]})]})}function Dg(){return a.jsx("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.94 9.94 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.9-.12a17 17 0 0 1-1.72-.64c-3-1.3-4.95-4.32-5.1-4.52-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.52.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5l-.45.52c-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.1 1.32 2.4 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.82 2.02.97.3.15.5.22.57.35.07.12.07.72-.18 1.4Z"})})}function Ig(){return a.jsx("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.45-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.15-2.4-.15-2.5 0-4.1 1.5-4.1 4.2v2.45H7.6v3.3h2.8V22h3.1Z"})})}function Fg(){return a.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),a.jsx("circle",{cx:"12",cy:"12",r:"4"}),a.jsx("circle",{cx:"17.3",cy:"6.7",r:"0.6",fill:"currentColor"})]})}const Jd=[{title:"CTA Button",description:"Add a WhatsApp button to your website so visitors can start a conversation instantly, and every enquiry lands in your CRM.",icon:a.jsx(cg,{size:24,strokeWidth:2}),accent:"#f5a623",tile:"linear-gradient(135deg,#ffc83d,#f5a623)"},{title:"Website",description:"Turn website forms and visitors into leads automatically. New enquiries sync straight into your CRM, ready for quick follow-up.",icon:a.jsx(Jf,{size:24,strokeWidth:2}),accent:"#4a8cf0",tile:"linear-gradient(135deg,#6aa6ff,#3b7be8)"},{title:"E-commerce",description:"Connect your online store to share order confirmations, shipping updates and abandoned-cart nudges with customers on WhatsApp.",icon:a.jsx(jg,{size:24,strokeWidth:2}),accent:"#9b5de5",tile:"linear-gradient(135deg,#b583f2,#8a4fe0)"},{title:"Billing Software",description:"Send invoices, payment links and due-date reminders over WhatsApp, so customers pay faster and your team chases less.",icon:a.jsx(gg,{size:24,strokeWidth:2}),accent:"#1fb89a",tile:"linear-gradient(135deg,#3fd3b0,#16a98c)"},{title:"WhatsApp",description:"Connect your WhatsApp number and handle every customer conversation from one shared inbox, with chat history and assignments for your team.",icon:a.jsx(Dg,{}),accent:"#25d366",tile:"linear-gradient(135deg,#3ee07d,#1fb956)"},{title:"Facebook",description:"Bring Facebook leads and Messenger enquiries into one place, so no lead is missed and every reply is tracked.",icon:a.jsx(Ig,{}),accent:"#1877f2",tile:"linear-gradient(135deg,#3b8dff,#1264e0)"},{title:"Instagram",description:"Route Instagram DMs and story replies to your team, and move social conversations into WhatsApp to close them faster.",icon:a.jsx(Fg,{}),accent:"#e1306c",tile:"linear-gradient(45deg,#f9a03f,#e1306c 55%,#8a3ab9)"},{title:"Campaigns",description:"Create and send bulk WhatsApp campaigns to targeted customer groups in a few clicks, with templates, personalization and delivery tracking built in.",icon:a.jsx(ql,{size:23,strokeWidth:2}),accent:"#f26b3a",tile:"linear-gradient(135deg,#ff9a5c,#f0562a)"},{title:"Message Scheduler",description:"Plan offers, reminders and follow-ups ahead of time. Pick the date and time and messages go out automatically, even when your team is offline.",icon:a.jsx(P0,{size:24,strokeWidth:2}),accent:"#e83e8c",tile:"linear-gradient(135deg,#f46fae,#e0287a)"}],Ug=2400,Mr="700ms cubic-bezier(0.22, 1, 0.36, 1)",Zd={desktop:{x:[0,290,445,580,680],scale:[1,.8,.7,.62,.55],opacity:[1,1,.65,.35,0],blur:[0,0,1,2,3],tilt:[0,10,14,16,18]},mobile:{x:[0,215,300,300,300],scale:[1,.78,.65,.65,.65],opacity:[1,.55,0,0,0],blur:[0,1,2,2,2],tilt:[0,12,16,16,16]}};function $g(){const[r,o]=j.useState(0),[i,u]=j.useState(!1),[c,f]=j.useState(!1),[p,h]=j.useState(!1),x=j.useRef(null),v=Jd.length;j.useEffect(()=>{const P=window.matchMedia("(max-width: 639px)"),N=window.matchMedia("(prefers-reduced-motion: reduce)"),L=()=>{f(P.matches),h(N.matches)};return L(),P.addEventListener("change",L),N.addEventListener("change",L),()=>{P.removeEventListener("change",L),N.removeEventListener("change",L)}},[]),j.useEffect(()=>{if(i||p)return;const P=setInterval(()=>o(N=>(N+1)%v),Ug);return()=>clearInterval(P)},[i,p,v]);const g=c?Zd.mobile:Zd.desktop,w=c?280:340,R=330,z=P=>o(N=>(N+P+v)%v),O=P=>{x.current=P.touches[0].clientX,u(!0)},A=P=>{if(x.current!==null){const N=P.changedTouches[0].clientX-x.current;Math.abs(N)>40&&z(N<0?1:-1)}x.current=null,u(!1)};return a.jsx("section",{id:"features",className:"w-full overflow-hidden bg-[#f8f8f8] px-4 py-14 sm:px-6 sm:py-20",children:a.jsxs("div",{className:"mx-auto max-w-7xl",children:[a.jsxs("div",{className:"mb-10 text-center sm:mb-12",children:[a.jsx("p",{className:"section-eyebrow",children:"Powerful Features"}),a.jsx("h2",{className:"section-heading",children:"Everything You Need to Grow on WhatsApp"}),a.jsx("p",{className:"mx-auto mt-4 max-w-[620px] text-[15px] sm:text-[16px] leading-7 text-gray-500",children:"One platform to manage campaigns, conversations and integrations."})]}),a.jsx("div",{className:"relative mx-auto w-full max-w-full select-none",style:{height:R+70,perspective:1400},onMouseEnter:()=>u(!0),onMouseLeave:()=>u(!1),onTouchStart:O,onTouchEnd:A,onKeyDown:P=>{P.key==="ArrowRight"&&z(1),P.key==="ArrowLeft"&&z(-1)},role:"region","aria-roledescription":"carousel","aria-label":"Platform features",tabIndex:0,children:Jd.map((P,N)=>{let L=N-r;L>v/2&&(L-=v),L<-v/2&&(L+=v);const D=Math.min(Math.abs(L),4),$=L===0?0:L>0?1:-1,H=L===0,K=`translate(-50%, -50%) translateX(${$*g.x[D]}px) rotateY(${-$*g.tilt[D]}deg) scale(${g.scale[D]})`;return a.jsxs("div",{onClick:()=>!H&&o(N),"aria-hidden":!H,className:"absolute left-1/2 top-1/2 flex flex-col items-center justify-center rounded-[22px] bg-white px-6 sm:px-7 text-center max-w-[calc(100vw-32px)]",style:{width:w,height:R,transform:K,opacity:g.opacity[D],filter:g.blur[D]?`blur(${g.blur[D]}px)`:"none",zIndex:10-D,cursor:H?"default":"pointer",pointerEvents:D>3?"none":"auto",border:`1.5px solid ${H?P.accent:"#e5e7eb"}`,boxShadow:H?`0 24px 40px -18px ${P.accent}66, 0 6px 18px rgba(0,0,0,0.06)`:"0 6px 16px rgba(0,0,0,0.05)",transition:`transform ${Mr}, opacity ${Mr}, filter ${Mr}, border-color ${Mr}, box-shadow ${Mr}`,willChange:"transform, opacity"},children:[a.jsx("div",{className:"mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md",style:{background:P.tile},children:P.icon}),a.jsx("h3",{className:"mb-2 text-[19px] sm:text-[20px] font-semibold text-gray-950",children:P.title}),a.jsx("p",{className:"text-[14px] sm:text-[15px] leading-6 text-gray-500",children:P.description}),a.jsxs(nn,{to:"/pricing",tabIndex:H?0:-1,className:"mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1fc96a] to-[#16a652] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(31,171,92,0.6)] hover:brightness-105",style:{opacity:H?1:0,pointerEvents:H?"auto":"none",transition:`opacity ${Mr}`},children:["Try now ",a.jsx(Ds,{size:15,strokeWidth:2.5})]})]},P.title)})})]})})}const Wg=[{title:"More Leads Into Sales",description:"Follow up with prospects and reduce missed opportunities.",icon:Pg,tile:"linear-gradient(135deg,#34d67f,#17b35c)"},{title:"Save Time Every Day",description:"Reduce repetitive manual work and simplify team workflows.",icon:B0,tile:"linear-gradient(135deg,#2fd1b0,#12a58a)"},{title:"One Place for Every Conversation",description:"Give your team better visibility into customer interactions.",icon:tp,tile:"linear-gradient(135deg,#b6ec3c,#6cc92a)"},{title:"Build Better Customer Relationships",description:"Deliver timely replies and more consistent customer support.",icon:Y0,tile:"linear-gradient(135deg,#1f9d5a,#0e6b3a)"}];function Bg(){return a.jsx("svg",{width:"44",height:"44",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.45-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.15-2.4-.15-2.5 0-4.1 1.5-4.1 4.2v2.45H7.6v3.3h2.8V22h3.1Z"})})}function Hg(){return a.jsxs("svg",{width:"38",height:"38",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),a.jsx("circle",{cx:"12",cy:"12",r:"4"}),a.jsx("circle",{cx:"17.3",cy:"6.7",r:"0.6",fill:"currentColor"})]})}const Ls=600,ci=570,jt={x:300,y:285},ef=[{key:"broadcast",label:"Broadcast",dx:0,dy:-246,line:"#e5483a",tile:"linear-gradient(135deg,#ff8a4c,#ef5a24)",icon:a.jsx(ng,{size:32,strokeWidth:2}),delay:"0s"},{key:"facebook",label:"Facebook",dx:234,dy:-131,line:"#2f6fe4",tile:"linear-gradient(135deg,#3b8dff,#1264e0)",icon:a.jsx(Bg,{}),delay:"0.5s"},{key:"instagram",label:"Instagram",dx:234,dy:105,line:"#c2185b",tile:"linear-gradient(45deg,#f9a03f,#e1306c 55%,#7b2fb5)",icon:a.jsx(Hg,{}),delay:"1s"},{key:"billing",label:"Billing Software",dx:0,dy:191,line:"#e0a100",tile:"linear-gradient(135deg,#ffd45a,#f2b01e)",icon:a.jsx(Xf,{size:32,strokeWidth:2}),delay:"1.5s"},{key:"automation",label:"Automation",dx:-234,dy:104,line:"#0f9b7a",tile:"linear-gradient(135deg,#43e0bd,#14ae92)",icon:a.jsx(wg,{size:32,strokeWidth:2}),delay:"2s"},{key:"website",label:"Website",dx:-234,dy:-128,line:"#7c3aed",tile:"linear-gradient(135deg,#a77bff,#7d44e6)",icon:a.jsx(Jf,{size:32,strokeWidth:2}),delay:"2.5s"}];function Vg(){const r=j.useRef(null),[o,i]=j.useState(1);return j.useEffect(()=>{const u=r.current;if(!u)return;const c=()=>i(Math.min(1,u.clientWidth/Ls));c();const f=new ResizeObserver(c);return f.observe(u),()=>f.disconnect()},[]),a.jsx("div",{ref:r,className:"mx-auto w-full min-w-0 max-w-[560px] overflow-hidden",children:a.jsx("div",{className:"mx-auto",style:{width:Ls*o,height:ci*o},children:a.jsxs("div",{className:"relative origin-top-left",style:{width:Ls,height:ci,transform:`scale(${o})`},children:[a.jsx("div",{className:"absolute rounded-full",style:{left:jt.x-270,top:jt.y-270,width:540,height:540,background:"radial-gradient(circle, rgba(34,212,111,0.20) 0%, rgba(34,212,111,0.08) 45%, rgba(34,212,111,0) 70%)"}}),a.jsx("svg",{className:"absolute inset-0",width:Ls,height:ci,viewBox:`0 0 ${Ls} ${ci}`,children:ef.map(u=>a.jsx("line",{x1:jt.x+u.dx,y1:jt.y+u.dy,x2:jt.x,y2:jt.y,stroke:u.line,strokeWidth:"2",strokeDasharray:"6 5",strokeLinecap:"round",className:"crm-line-flow"},u.key))}),a.jsx("div",{className:"crm-hub-halo absolute rounded-full",style:{left:jt.x-140,top:jt.y-140,width:280,height:280,background:"rgba(34,212,111,0.14)"}}),a.jsx("div",{className:"absolute rounded-full",style:{left:jt.x-125,top:jt.y-125,width:250,height:250,background:"rgba(34,212,111,0.22)"}}),a.jsxs("div",{className:"absolute flex flex-col items-center justify-center gap-2 rounded-full text-white",style:{left:jt.x-107,top:jt.y-107,width:214,height:214,background:"linear-gradient(145deg,#2ae27c,#16b657)",boxShadow:"0 20px 45px -12px rgba(22,182,87,0.55), inset 0 2px 0 rgba(255,255,255,0.25)"},children:[a.jsx(ig,{size:46,strokeWidth:1.9}),a.jsx("span",{className:"text-[19px] font-semibold leading-tight",children:"WhatsApp CRM"})]}),ef.map(u=>a.jsxs("div",{className:"crm-node-float absolute flex flex-col items-center",style:{left:jt.x+u.dx-60,top:jt.y+u.dy-36,width:120,animationDelay:u.delay},children:[a.jsx("div",{className:"flex h-[72px] w-[72px] items-center justify-center rounded-[20px] text-white",style:{background:u.tile,boxShadow:"0 12px 24px -8px rgba(15,60,40,0.35)"},children:u.icon}),a.jsx("span",{className:"mt-2 whitespace-nowrap text-[15px] font-medium text-gray-900",children:u.label})]},u.key))]})})})}function qg(){return a.jsx("section",{className:"w-full bg-white px-4 py-14 sm:px-6 sm:py-20",children:a.jsxs("div",{className:"mx-auto max-w-7xl",children:[a.jsxs("div",{className:"mb-10 text-center sm:mb-12",children:[a.jsx("p",{className:"section-eyebrow",children:"Why Choose Us"}),a.jsx("h2",{className:"section-heading",children:"Turn Conversations Into Business Growth"}),a.jsx("p",{className:"mx-auto mt-4 max-w-[640px] text-[15px] sm:text-[16px] leading-7 text-gray-500",children:"Everything works together to help your team sell smarter and serve faster."})]}),a.jsxs("div",{className:"grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-10",children:[a.jsxs("div",{className:"mx-auto w-full min-w-0 max-w-[620px] lg:max-w-none",children:[a.jsx("div",{className:"rounded-3xl bg-[#eef8f2] px-5 py-2 sm:px-8 sm:py-3",children:Wg.map((r,o)=>{const i=r.icon;return a.jsxs("div",{className:`flex items-center gap-4 py-5 sm:gap-5 sm:py-6 ${o>0?"border-t border-[#d9ece1]":""}`,children:[a.jsx("div",{className:"flex h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 items-center justify-center rounded-2xl text-white shadow-md",style:{background:r.tile},children:a.jsx(i,{size:24,strokeWidth:2})}),a.jsxs("div",{children:[a.jsx("h3",{className:"mb-1 text-[17px] sm:text-[19px] font-semibold text-[#0d4a2a]",children:r.title}),a.jsx("p",{className:"text-[14px] sm:text-[15px] leading-6 text-gray-500",children:r.description})]})]},r.title)})}),a.jsxs("div",{className:"mt-4 rounded-3xl bg-[#e3f4ea] px-5 py-6 sm:px-6 sm:py-7 text-center",children:[a.jsx("h3",{className:"mb-1.5 text-[18px] sm:text-[20px] font-semibold text-[#0d4a2a]",children:"Less Manual Work. More Meaningful Growth."}),a.jsx("p",{className:"text-[14px] sm:text-[15px] leading-6 text-gray-500",children:"Bring your customer communication into one connected workflow."})]})]}),a.jsx(Vg,{})]})]})})}const Yg=[{number:1,title:"Connect",description:"Link your WhatsApp number in seconds and import existing chats.",icon:kg},{number:2,title:"Organize",description:"Tag leads, segment contacts and sort conversations into pipelines.",icon:$0},{number:3,title:"Assign",description:"Route chats to the right team member so nothing gets missed.",icon:Ag},{number:4,title:"Follow Up",description:"Schedule reminders and close more deals with timely responses.",icon:R0}];function Qg(){return a.jsx("section",{id:"how-it-works",className:"w-full bg-[#f5f5f5] px-4 py-14 sm:px-6 sm:py-18 md:py-22",children:a.jsxs("div",{className:"mx-auto max-w-7xl",children:[a.jsxs("div",{className:"mb-10 sm:mb-16 text-center",children:[a.jsx("p",{className:"section-eyebrow",children:"How It Works"}),a.jsx("h2",{className:"section-heading",children:"From first message to closed deal in four steps"})]}),a.jsxs("div",{className:"relative",children:[a.jsx("div",{className:`\r
              absolute\r
              left-[12.5%]\r
              right-[12.5%]\r
              top-[30px]\r
              hidden\r
              h-[2px]\r
              rounded-full\r
              bg-brand-green/30\r
              lg:block\r
            `}),a.jsx("div",{className:`\r
              grid\r
              grid-cols-1\r
              gap-8\r
              sm:grid-cols-2\r
              sm:gap-10\r
              lg:grid-cols-4\r
              lg:gap-8\r
            `,children:Yg.map(r=>{const o=r.icon;return a.jsxs("div",{className:`\r
                    group\r
                    relative\r
                    z-10\r
                    flex\r
                    flex-col\r
                    items-center\r
                    text-center\r
                  `,children:[a.jsxs("div",{className:"relative mb-4 sm:mb-5",children:[a.jsx("div",{className:`\r
                        flex\r
                        h-14\r
                        w-14\r
                        items-center\r
                        justify-center\r
                        rounded-xl\r
                        border-2\r
                        border-brand-green\r
                        bg-white\r
                        shadow-sm\r
                        transition-all\r
                        duration-300\r
                        group-hover:-translate-y-1\r
                        group-hover:bg-brand-green\r
                        group-hover:shadow-md\r
                      `,children:a.jsx(o,{size:26,strokeWidth:2.2,className:"text-brand-green transition-colors duration-300 group-hover:text-white"})}),a.jsx("div",{className:`\r
                        absolute\r
                        -right-2\r
                        -top-2\r
                        flex\r
                        h-[24px]\r
                        w-[24px]\r
                        items-center\r
                        justify-center\r
                        rounded-full\r
                        bg-brand-green\r
                        text-[12px]\r
                        font-bold\r
                        text-white\r
                        shadow-sm\r
                      `,children:r.number})]}),a.jsx("h3",{className:`\r
                      mb-2\r
                      text-[18px]\r
                      font-semibold\r
                      tracking-[-0.2px]\r
                      text-gray-950\r
                    `,children:r.title}),a.jsx("p",{className:`\r
                      max-w-[240px]\r
                      text-[14px]\r
                      font-medium\r
                      leading-[1.6]\r
                      text-gray-600\r
                    `,children:r.description})]},r.number)})})]})]})})}const bl=650,tf=425,Kg=[{initial:"P",name:"Priya Sharma",msg:"Message sent",time:"9:41",bg:"#f4a3a8"},{initial:"R",name:"Rahul Kumar",msg:"Message sent",time:"9:42",bg:"#9cc4f2"},{initial:"A",name:"Anjali Verma",msg:"Looks amazing! 🔥",time:"9:44",bg:"#f2b98a"},{initial:"V",name:"Vikram Singh",msg:"Can I get more details?",time:"9:43",bg:"#b8a4ea"}];function Gg(){return a.jsx("div",{className:"cta-float",style:{position:"absolute",left:205,top:38,width:180,height:372,zIndex:2,"--r":"9deg","--d":"0.6s"},children:a.jsx("div",{className:"absolute inset-0 overflow-hidden rounded-[30px] bg-[#0e6b45]",style:{boxShadow:"0 24px 40px -14px rgba(10,80,50,0.45)",padding:6},children:a.jsxs("div",{className:"relative h-full w-full overflow-hidden rounded-[24px] bg-white",children:[a.jsx("div",{className:"absolute left-1/2 top-1.5 z-10 h-[11px] w-[54px] -translate-x-1/2 rounded-full bg-[#0b3d28]"}),a.jsxs("div",{className:"flex items-center gap-2 bg-[#0e6b45] px-3 pb-2.5 pt-7 text-white",children:[a.jsx("span",{className:"absolute left-3.5 top-1.5 text-[8px] font-bold",children:"9:41"}),a.jsx("div",{className:"h-5 w-5 rounded-full bg-white"}),a.jsx("span",{className:"text-[9px] font-semibold",children:"Sunrise Retail Co."}),a.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#5cf29a]"})]}),a.jsxs("div",{className:"mx-2.5 mt-2.5 rounded-lg bg-[#dff5e8] px-2.5 py-1.5",children:[a.jsxs("p",{className:"text-[8px] font-bold leading-tight text-[#0d4a2a]",children:["Special ",a.jsx("br",{}),"Summer Sale!"]}),a.jsxs("p",{className:"mt-1 text-[7px] leading-tight text-gray-500",children:["Hi there! 👋 ",a.jsx("br",{})," Get up to 50% OFF on your"]})]}),a.jsx("div",{className:"mt-2 space-y-1.5 px-2.5",children:Kg.map(r=>a.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg bg-white px-1.5 py-1.5 shadow-[0_1px_4px_rgba(0,0,0,0.08)]",children:[a.jsx("div",{className:"flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white",style:{background:r.bg},children:r.initial}),a.jsxs("div",{className:"min-w-0 flex-1",children:[a.jsx("p",{className:"truncate text-[8px] font-bold leading-tight text-gray-800",children:r.name}),a.jsx("p",{className:"truncate text-[6.5px] leading-tight text-gray-400",children:r.msg})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("p",{className:"text-[6px] text-gray-400",children:r.time}),a.jsx(Fr,{size:8,strokeWidth:3,className:"ml-auto text-[#1fab5c]"})]})]},r.name))}),a.jsxs("div",{className:"absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between",children:[a.jsx("span",{className:"text-[6.5px] text-gray-400",children:"Type a message..."}),a.jsx("span",{className:"flex h-4 w-4 items-center justify-center rounded-full bg-[#1fab5c] text-white",children:a.jsx(ql,{size:7,strokeWidth:2.5})})]})]})})})}function Xg(){const r=j.useRef(null),[o,i]=j.useState(1);return j.useEffect(()=>{const u=r.current;if(!u)return;const c=()=>i(Math.min(1,u.clientWidth/bl));c();const f=new ResizeObserver(c);return f.observe(u),()=>f.disconnect()},[]),a.jsx("div",{ref:r,className:"w-full min-w-0 overflow-hidden",children:a.jsx("div",{className:"mx-auto",style:{width:bl*o,height:tf*o},children:a.jsxs("div",{className:"relative origin-top-left",style:{width:bl,height:tf,transform:`scale(${o})`},children:[a.jsx("div",{className:"absolute rounded-full",style:{left:100,top:50,width:520,height:320,background:"rgba(255,255,255,0.35)"}}),[{left:130,top:48,rot:20},{left:118,top:205,rot:-20}].map((u,c)=>a.jsx("svg",{className:"absolute",style:{left:u.left,top:u.top,transform:`rotate(${u.rot}deg)`},width:"26",height:"22",viewBox:"0 0 26 22",fill:"none",stroke:"#1fab5c",strokeWidth:"2",strokeLinecap:"round",children:a.jsx("path",{d:"M13 3v6M4 10l5 3M22 6l-5 4"})},c)),a.jsx("svg",{className:"absolute",style:{left:440,top:0},width:"200",height:"110",viewBox:"0 0 200 110",fill:"none",children:a.jsx("path",{d:"M0 82 Q 55 66 100 32",stroke:"#1fab5c",strokeWidth:"1.5",strokeDasharray:"4 4",strokeLinecap:"round"})}),a.jsxs("svg",{className:"cta-plane absolute",style:{left:520,top:8},width:"46",height:"40",viewBox:"0 0 46 40",children:[a.jsx("path",{d:"M44 2 2 17l15 6 4 15 8-10 11 8z",fill:"#10893f"}),a.jsx("path",{d:"M44 2 17 23l4 15 8-10z",fill:"#0b6b34"})]}),a.jsx("div",{className:"cta-float absolute flex items-center justify-center rounded-[28px]",style:{left:108,top:245,width:120,height:120,"--r":"-12deg","--d":"1.2s",zIndex:4,background:"linear-gradient(145deg,#43dd85,#17a557)",boxShadow:"0 22px 32px -12px rgba(16,137,63,0.5)"},children:a.jsxs("svg",{width:"78",height:"78",viewBox:"0 0 24 24",fill:"#fff",children:[a.jsx("path",{d:"M12 2.4a9.5 9.5 0 0 0-8.2 14.3L2.4 21.6l5-1.3A9.5 9.5 0 1 0 12 2.4Z"}),a.jsx("path",{d:"M16.7 15.1c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.2-3.7-4.4-3.9-.1-.2-1-1.4-1-2.6 0-1.3.7-1.9.9-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.1.3-.3.4l-.4.5c-.1.1-.3.3-.1.5.1.3.7 1.1 1.4 1.8 1 .9 1.8 1.1 2.1 1.3.3.1.4.1.6-.1l.8-1c.2-.2.3-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z",fill:"#1fab5c"})]})}),a.jsx(Gg,{}),a.jsxs("div",{className:"cta-float absolute rounded-2xl bg-white px-4 py-3.5",style:{left:79,top:76,width:222,"--r":"-7deg","--d":"0.2s",boxShadow:"0 14px 28px -10px rgba(15,70,45,0.25)",zIndex:5},children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("div",{className:"flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#139d52] text-white",children:a.jsx(ql,{size:16,strokeWidth:2.2})}),a.jsxs("div",{children:[a.jsx("p",{className:"text-[13px] font-bold leading-tight text-gray-900",children:"Campaign Sending..."}),a.jsx("p",{className:"mt-0.5 text-[10px] text-gray-500",children:"Sending to 2,436 customers"})]})]}),a.jsxs("div",{className:"mt-2.5 flex items-center gap-2",children:[a.jsx("div",{className:"h-[7px] flex-1 overflow-hidden rounded-full bg-gray-200",children:a.jsx("div",{className:"h-full w-[68%] rounded-full bg-[#139d52]"})}),a.jsx("span",{className:"text-[11px] font-bold text-gray-800",children:"68%"})]})]}),a.jsxs("div",{className:"cta-float absolute flex items-center gap-3 rounded-2xl bg-white px-4",style:{left:432,top:72,width:220,height:54,"--r":"0deg","--d":"0.9s",boxShadow:"0 14px 28px -10px rgba(15,70,45,0.25)",zIndex:5},children:[a.jsx("div",{className:"flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#139d52] text-white",children:a.jsx(Fr,{size:17,strokeWidth:3})}),a.jsxs("div",{children:[a.jsx("p",{className:"text-[12px] font-bold leading-tight text-gray-900",children:"Campaign Complete"}),a.jsx("p",{className:"text-[8.5px] text-gray-500",children:"2,436 messages sent successfully"})]})]}),a.jsxs("div",{className:"cta-float absolute rounded-2xl bg-white px-4 py-3.5",style:{left:432,top:182,width:208,"--r":"0deg","--d":"1.5s",boxShadow:"0 14px 28px -10px rgba(15,70,45,0.25)",zIndex:5},children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("div",{className:"flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#139d52] text-white",children:a.jsx(tp,{size:17,strokeWidth:2.2})}),a.jsxs("div",{children:[a.jsx("p",{className:"text-[9.5px] leading-tight text-gray-500",children:"Total Recipients"}),a.jsx("p",{className:"text-[21px] font-bold leading-tight text-gray-900",children:"2,436"})]})]}),a.jsx("div",{className:"mt-2.5 space-y-[5px]",children:[["Sent","2,280","#139d52"],["Delivered","2,198","#4cc486"],["Read","1,542","#a3d94a"],["Failed","48","#ef4444"]].map(([u,c,f])=>a.jsxs("div",{className:"flex items-center justify-between text-[10px]",children:[a.jsxs("span",{className:"flex items-center gap-1.5 text-gray-500",children:[a.jsx("span",{className:"h-1.5 w-1.5 rounded-full",style:{background:f}}),u]}),a.jsx("span",{className:"font-bold text-gray-800",children:c})]},u))})]})]})})})}function Jg(){return a.jsx("section",{className:"w-full bg-white px-4 py-10 sm:px-6 md:py-16",children:a.jsxs("div",{className:"mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] sm:rounded-[32px] border border-[#bfe6cf] px-4 py-8 sm:px-10 lg:grid-cols-[46%_54%] lg:gap-6 lg:px-12 lg:py-12",style:{background:"linear-gradient(120deg,#cdeedb 0%,#e0f5e8 45%,#eaf8ef 100%)"},children:[a.jsx(Xg,{}),a.jsxs("div",{className:"min-w-0 text-center lg:pl-6 lg:text-left",children:[a.jsxs("h2",{className:"text-[28px] xs:text-[32px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.15] sm:leading-[1.12] tracking-[-1px] text-[#0f1f17]",children:["Stop losing leads in ",a.jsx("span",{className:"text-[#12894f]",children:"WhatsApp."})]}),a.jsx("p",{className:"mt-4 sm:mt-5 max-w-[520px] text-[15px] sm:text-[17px] leading-7 text-gray-600 lg:mx-0 mx-auto",children:"Bring conversations, customers, leads, and follow-ups into one simple CRM."}),a.jsxs("div",{className:"mt-6 sm:mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start sm:gap-4",children:[a.jsxs(nn,{to:"/pricing",className:"hover-lift inline-flex h-[50px] sm:h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#12894f] px-6 sm:px-7 text-[15px] sm:text-[16px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(18,137,79,0.7)] hover:bg-[#0f7a46]",children:[a.jsx(pg,{size:15,fill:"currentColor",strokeWidth:0}),"Get Started Free",a.jsx(Ds,{size:18,strokeWidth:2.3})]}),a.jsxs(nn,{to:"/demo",className:"hover-lift inline-flex h-[50px] sm:h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#12894f] bg-white px-6 sm:px-7 text-[15px] sm:text-[16px] font-semibold text-[#12894f] hover:bg-[#f1fbf5]",children:[a.jsx(O0,{size:18,strokeWidth:2}),"Book a Demo"]})]})]})]})})}const Zg=[{name:"Instagram",href:"https://www.instagram.com/vatup_crm/",icon:a.jsxs(a.Fragment,{children:[a.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5",ry:"5"}),a.jsx("path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}),a.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})},{name:"Facebook",href:"https://www.facebook.com/VatupCRM",icon:a.jsx("path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"})},{name:"LinkedIn",href:"https://www.linkedin.com/company/thevsoft",icon:a.jsxs(a.Fragment,{children:[a.jsx("path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"}),a.jsx("rect",{x:"2",y:"9",width:"4",height:"12"}),a.jsx("circle",{cx:"4",cy:"4",r:"2"})]})}],kl="mb-5 text-[17px] font-semibold text-brand-yellow",Un="text-[14px] text-white transition-colors duration-200 hover:text-brand-yellow";function Fs(){return a.jsx("footer",{className:"w-full bg-black text-white",children:a.jsxs("div",{className:"mx-auto max-w-7xl px-4 pt-12 pb-6 sm:px-6 md:pt-16",children:[a.jsxs("div",{className:"grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.5fr] lg:gap-8",children:[a.jsxs("div",{children:[a.jsx("a",{href:"#",className:"inline-flex items-center",children:a.jsx("img",{src:"/images/vatup-logo.png",alt:"Vatup CRM",className:"block h-12 w-auto sm:h-16 lg:h-[72px]"})}),a.jsx("p",{className:"mt-4 max-w-[300px] text-[13px] leading-5 text-white",children:"One simple CRM to manage your WhatsApp conversations, leads, customers, and follow-ups in one place."}),a.jsxs("div",{className:"mt-6 space-y-4",children:[a.jsxs("div",{className:"flex items-center gap-3 text-[13px] text-white",children:[a.jsx(Zf,{size:18,className:"shrink-0 text-brand-yellow"}),a.jsx("span",{children:"vatupvsoft@gmail.com"})]}),a.jsxs("div",{className:"flex items-center gap-3 text-[13px] text-white",children:[a.jsx(ep,{size:18,className:"shrink-0 text-brand-yellow"}),a.jsx("span",{children:"+91 9095422237"})]})]})]}),a.jsxs("div",{className:"lg:pt-2",children:[a.jsx("h3",{className:kl,children:"Product"}),a.jsxs("ul",{className:"space-y-3.5",children:[a.jsx("li",{children:a.jsx(nn,{to:"/#features",className:Un,children:"Features"})}),a.jsx("li",{children:a.jsx(nn,{to:"/#how-it-works",className:Un,children:"How It Works"})}),a.jsx("li",{children:a.jsx("a",{href:"/pricing",className:Un,children:"Pricing"})}),a.jsx("li",{children:a.jsx("a",{href:"/pricing",className:Un,children:"Start a Trial"})})]})]}),a.jsxs("div",{className:"lg:pt-2",children:[a.jsx("h3",{className:kl,children:"Company"}),a.jsxs("ul",{className:"space-y-3.5",children:[a.jsx("li",{children:a.jsx("a",{href:"/",className:Un,children:"Home"})}),a.jsx("li",{children:a.jsx("a",{href:"/demo",className:Un,children:"Contact"})}),a.jsx("li",{children:a.jsx("a",{href:"/privacy-policy",className:Un,children:"Privacy Policy"})}),a.jsx("li",{children:a.jsx("a",{href:"/terms-and-conditions",className:Un,children:"Terms & Conditions"})})]})]}),a.jsxs("div",{className:"flex flex-col lg:pt-2",children:[a.jsx("h3",{className:kl,children:"Get Started"}),a.jsx("p",{className:"max-w-[260px] text-[14px] leading-5 text-white",children:"Ready to bring your WhatsApp conversations into one organized workspace?"}),a.jsxs("a",{href:"/pricing",className:"mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-yellow px-5 text-[14px] font-medium text-gray-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-yellow-dark hover:shadow-lg sm:w-auto sm:self-start",children:["Start a Free Trial",a.jsx(E0,{size:16,strokeWidth:2.2})]}),a.jsx("div",{className:"mt-8 flex items-center gap-3 lg:justify-end",children:Zg.map(r=>a.jsx("a",{href:r.href,target:"_blank",rel:"noopener noreferrer","aria-label":r.name,title:r.name,className:"text-white transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-yellow",children:a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.icon})},r.name))})]})]}),a.jsx("div",{className:"mt-10 h-px w-full bg-gray-700 sm:mt-12"}),a.jsxs("p",{className:"pt-6 text-center text-[13px] text-white",children:["© ",new Date().getFullYear()," Vatup CRM. All rights reserved."]})]})})}function ey(){const{pathname:r,hash:o}=Ft();return j.useLayoutEffect(()=>{o||window.scrollTo({top:0,left:0,behavior:"instant"})},[r,o]),null}let Yl=null,ty=1;const Ll=new Set,np=()=>Ll.forEach(r=>r()),ny=r=>(Ll.add(r),()=>Ll.delete(r)),ry=()=>Yl,nf={success:"Success",error:"Something went wrong",warning:"Please check",info:"Heads up"};function Ve(r,o="info",i={}){Yl={id:ty++,type:o,message:String(r??""),title:i.title||nf[o]||nf.info},np()}function di(){Yl=null,np()}const rf={success:{Icon:D0,ring:"bg-brand-green-light",icon:"text-brand-green",button:"bg-brand-green hover:bg-brand-green-dark text-white"},error:{Icon:F0,ring:"bg-red-50",icon:"text-red-500",button:"bg-red-500 hover:bg-red-600 text-white"},warning:{Icon:Og,ring:"bg-brand-yellow-light",icon:"text-brand-yellow-dark",button:"bg-brand-yellow hover:bg-brand-yellow-dark text-brand-ink"},info:{Icon:K0,ring:"bg-brand-green-light",icon:"text-brand-green",button:"bg-brand-green hover:bg-brand-green-dark text-white"}};function sy(){const r=j.useSyncExternalStore(ny,ry),o=j.useRef(null);if(j.useEffect(()=>{var p;if(!r)return;const c=h=>{(h.key==="Escape"||h.key==="Enter")&&di()};window.addEventListener("keydown",c);const f=document.body.style.overflow;return document.body.style.overflow="hidden",(p=o.current)==null||p.focus(),()=>{window.removeEventListener("keydown",c),document.body.style.overflow=f}},[r]),!r)return null;const i=rf[r.type]||rf.info,{Icon:u}=i;return a.jsxs("div",{className:"fixed inset-0 z-[2000] flex items-center justify-center p-4",role:"alertdialog","aria-modal":"true","aria-labelledby":"popup-title","aria-describedby":"popup-message",children:[a.jsx("div",{className:"popup-backdrop absolute inset-0 bg-black/40 backdrop-blur-sm",onClick:di}),a.jsxs("div",{className:"popup-card relative w-full max-w-[400px] rounded-3xl bg-white p-7 text-center shadow-2xl",children:[a.jsx("button",{type:"button",onClick:di,"aria-label":"Close",className:"absolute right-4 top-4 rounded-full p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700",children:a.jsx(bi,{size:18})}),a.jsx("div",{className:`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${i.ring}`,children:a.jsx(u,{size:32,className:i.icon,strokeWidth:2.2})}),a.jsx("h3",{id:"popup-title",className:"mb-2 text-xl font-semibold text-brand-ink",children:r.title}),a.jsx("p",{id:"popup-message",className:"mb-6 text-[15px] leading-relaxed text-gray-600",children:r.message}),a.jsx("button",{ref:o,type:"button",onClick:di,className:`w-full rounded-xl px-5 py-3 text-sm font-semibold transition active:scale-[0.98] ${i.button}`,children:"Got it"})]},r.id)]})}function rp(r,o){return function(){return r.apply(o,arguments)}}const{toString:oy}=Object.prototype,{getPrototypeOf:$n}=Object,{iterator:Vs,toStringTag:sp}=Symbol,Us=(({hasOwnProperty:r})=>(o,i)=>r.call(o,i))(Object.prototype),op=r=>typeof r=="string"&&(r==="__proto__"||r==="constructor"||r==="prototype"),ip=(r,o,i)=>r===Object.prototype||!i&&o===null,iy=r=>{if(!Object.isExtensible(r))return!1;const o=Object.getOwnPropertyNames(r);return Object.getOwnPropertySymbols&&o.push(...Object.getOwnPropertySymbols(r)),o.every(i=>{if(op(i))return!1;const u=Object.getOwnPropertyDescriptor(r,i);return!!u&&u.configurable&&u.writable===!0})},$s=(r,o)=>{let i=r;const u=[];for(;i!=null;){if(u.indexOf(i)!==-1)return!1;u.push(i);const c=$n(i);if(ip(i,c,i===r))return!1;if(Us(i,o))return!0;i=c}return!1},ay=(r,o)=>r!=null&&$s(r,o)?r[o]:void 0,ly=r=>{if(r==null||typeof r!="object"&&typeof r!="function")return r;const o=$n(r);if(o===null&&iy(r))return r;const i=Object.create(null),u=Object.create(null),c=[];let f=r;for(;f!=null&&c.indexOf(f)===-1;){c.push(f);const p=f===r?o:$n(f);if(ip(f,p,f===r))break;const h=Object.getOwnPropertyNames(f);Object.getOwnPropertySymbols&&h.push(...Object.getOwnPropertySymbols(f));for(const x of h)op(x)||Us(u,x)||(i[x]=r[x],u[x]=!0);f=p}return i},Ql=(r=>o=>{const i=oy.call(o);return r[i]||(r[i]=i.slice(8,-1).toLowerCase())})(Object.create(null)),Ut=r=>(r=r.toLowerCase(),o=>Ql(o)===r),Ci=r=>o=>typeof o===r,{isArray:ir}=Array,ar=Ci("undefined");function Hr(r){return r!==null&&!ar(r)&&r.constructor!==null&&!ar(r.constructor)&&St(r.constructor.isBuffer)&&r.constructor.isBuffer(r)}const ap=Ut("ArrayBuffer");function uy(r){let o;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?o=ArrayBuffer.isView(r):o=r&&r.buffer&&ap(r.buffer),o}const cy=Ci("string"),St=Ci("function"),lp=Ci("number"),Vr=r=>r!==null&&typeof r=="object",dy=r=>r===!0||r===!1,xi=r=>{if(!Vr(r))return!1;const o=$n(r);return(o===null||o===Object.prototype||$n(o)===null)&&!$s(r,sp)&&!$s(r,Vs)},fy=r=>{if(!Vr(r)||Hr(r))return!1;try{return Object.keys(r).length===0&&Object.getPrototypeOf(r)===Object.prototype}catch{return!1}},py=Ut("Date"),my=Ut("File"),hy=r=>!!(r&&typeof r.uri<"u"),xy=r=>r&&typeof r.getParts<"u",gy=Ut("Blob"),yy=Ut("FileList"),vy=Ut("Set"),wy=r=>Vr(r)&&St(r.pipe);function by(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const sf=by(),of=typeof sf.FormData<"u"?sf.FormData:void 0,ky=r=>{if(!r)return!1;if(of&&r instanceof of)return!0;const o=$n(r);if(!o||o===Object.prototype||!St(r.append))return!1;const i=Ql(r);return i==="formdata"||i==="object"&&St(r.toString)&&r.toString()==="[object FormData]"},Ny=Ut("URLSearchParams"),[jy,Sy,Ey,Cy]=["ReadableStream","Request","Response","Headers"].map(Ut),Ry=r=>r.trim?r.trim():r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function qs(r,o,{allOwnKeys:i=!1}={}){if(r===null||typeof r>"u")return;let u,c;if(typeof r!="object"&&(r=[r]),ir(r))for(u=0,c=r.length;u<c;u++)o.call(null,r[u],u,r);else{if(Hr(r))return;const f=i?Object.getOwnPropertyNames(r):Object.keys(r),p=f.length;let h;for(u=0;u<p;u++)h=f[u],o.call(null,r[h],h,r)}}function up(r,o){if(Hr(r))return null;o=o.toLowerCase();const i=Object.keys(r);let u=i.length,c;for(;u-- >0;)if(c=i[u],o===c.toLowerCase())return c;return null}const sr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,cp=r=>!ar(r)&&r!==sr;function Al(...r){const{caseless:o,skipUndefined:i}=cp(this)&&this||{},u={},c=(f,p)=>{if(p==="__proto__"||p==="constructor"||p==="prototype")return;const h=o&&typeof p=="string"&&up(u,p)||p,x=Us(u,h)?u[h]:void 0;xi(x)&&xi(f)?u[h]=Al(x,f):xi(f)?u[h]=Al({},f):ir(f)?u[h]=f.slice():(!i||!ar(f))&&(u[h]=f)};for(let f=0,p=r.length;f<p;f++){const h=r[f];if(!h||Hr(h)||(qs(h,c),typeof h!="object"||ir(h)))continue;const x=Object.getOwnPropertySymbols(h);for(let v=0;v<x.length;v++){const g=x[v];Uy.call(h,g)&&c(h[g],g)}}return u}const _y=(r,o,i,{allOwnKeys:u}={})=>(qs(o,(c,f)=>{i&&St(c)?Object.defineProperty(r,f,{__proto__:null,value:rp(c,i),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(r,f,{__proto__:null,value:c,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:u}),r),Py=r=>(r.charCodeAt(0)===65279&&(r=r.slice(1)),r),Ty=(r,o,i,u)=>{r.prototype=Object.create(o.prototype,u),Object.defineProperty(r.prototype,"constructor",{__proto__:null,value:r,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(r,"super",{__proto__:null,value:o.prototype}),i&&Object.assign(r.prototype,i)},Oy=(r,o,i,u)=>{let c,f,p;const h={};if(o=o||{},r==null)return o;do{for(c=Object.getOwnPropertyNames(r),f=c.length;f-- >0;)p=c[f],(!u||u(p,r,o))&&!h[p]&&(o[p]=r[p],h[p]=!0);r=i!==!1&&$n(r)}while(r&&(!i||i(r,o))&&r!==Object.prototype);return o},Ly=(r,o,i)=>{r=String(r),(i===void 0||i>r.length)&&(i=r.length),i-=o.length;const u=r.indexOf(o,i);return u!==-1&&u===i},Ay=r=>{if(!r)return null;if(ir(r))return r;let o=r.length;if(!lp(o))return null;const i=new Array(o);for(;o-- >0;)i[o]=r[o];return i},My=(r=>o=>r&&o instanceof r)(typeof Uint8Array<"u"&&$n(Uint8Array)),zy=(r,o)=>{const u=(r&&r[Vs]).call(r);let c;for(;(c=u.next())&&!c.done;){const f=c.value;o.call(r,f[0],f[1])}},Dy=(r,o)=>{let i;const u=[];for(;(i=r.exec(o))!==null;)u.push(i);return u},Iy=Ut("HTMLFormElement"),Fy=r=>r.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(i,u,c){return u.toUpperCase()+c}),{propertyIsEnumerable:Uy}=Object.prototype,$y=Ut("RegExp"),dp=(r,o)=>{const i=Object.getOwnPropertyDescriptors(r),u={};qs(i,(c,f)=>{let p;(p=o(c,f,r))!==!1&&(u[f]=p||c)}),Object.defineProperties(r,u)},Wy=r=>{dp(r,(o,i)=>{if(St(r)&&["arguments","caller","callee"].includes(i))return!1;const u=r[i];if(St(u)){if(o.enumerable=!1,"writable"in o){o.writable=!1;return}o.set||(o.set=()=>{throw Error("Can not rewrite read-only method '"+i+"'")})}})},By=(r,o)=>{const i={},u=c=>{c.forEach(f=>{i[f]=!0})};return ir(r)?u(r):u(String(r).split(o)),i},Hy=()=>{},Vy=(r,o)=>r!=null&&Number.isFinite(r=+r)?r:o;function qy(r){return!!(r&&St(r.append)&&r[sp]==="FormData"&&r[Vs])}const Yy=r=>{const o=new WeakSet,i=u=>{if(Vr(u)){if(o.has(u))return;if(Hr(u))return u;if(!("toJSON"in u)){o.add(u);let c;if(vy(u)){c=[];for(const f of u){const p=i(f);!ar(p)&&c.push(p)}}else c=ir(u)?[]:{},qs(u,(f,p)=>{const h=i(f);!ar(h)&&(c[p]=h)});return o.delete(u),c}}return u};return i(r)},Qy=Ut("AsyncFunction"),Ky=r=>r&&(Vr(r)||St(r))&&St(r.then)&&St(r.catch),fp=((r,o)=>r?setImmediate:o?((i,u)=>(sr.addEventListener("message",({source:c,data:f})=>{c===sr&&f===i&&u.length&&u.shift()()},!1),c=>{u.push(c),sr.postMessage(i,"*")}))(`axios@${Math.random()}`,[]):i=>setTimeout(i))(typeof setImmediate=="function",St(sr.postMessage)),Gy=typeof queueMicrotask<"u"?queueMicrotask.bind(sr):typeof process<"u"&&process.nextTick||fp,pp=r=>r!=null&&St(r[Vs]),Xy=r=>r!=null&&$s(r,Vs)&&pp(r),k={isArray:ir,isArrayBuffer:ap,isBuffer:Hr,isFormData:ky,isArrayBufferView:uy,isString:cy,isNumber:lp,isBoolean:dy,isObject:Vr,isPlainObject:xi,isEmptyObject:fy,isReadableStream:jy,isRequest:Sy,isResponse:Ey,isHeaders:Cy,isUndefined:ar,isDate:py,isFile:my,isReactNativeBlob:hy,isReactNative:xy,isBlob:gy,isRegExp:$y,isFunction:St,isStream:wy,isURLSearchParams:Ny,isTypedArray:My,isFileList:yy,forEach:qs,merge:Al,extend:_y,trim:Ry,stripBOM:Py,inherits:Ty,toFlatObject:Oy,kindOf:Ql,kindOfTest:Ut,endsWith:Ly,toArray:Ay,forEachEntry:zy,matchAll:Dy,isHTMLForm:Iy,hasOwnProperty:Us,hasOwnProp:Us,hasOwnInPrototypeChain:$s,getSafeProp:ay,toSafeFlatObject:ly,reduceDescriptors:dp,freezeMethods:Wy,toObjectSet:By,toCamelCase:Fy,noop:Hy,toFiniteNumber:Vy,findKey:up,global:sr,isContextDefined:cp,isSpecCompliantForm:qy,toJSONObject:Yy,isAsyncFn:Qy,isThenable:Ky,setImmediate:fp,asap:Gy,isIterable:pp,isSafeIterable:Xy},Jy=k.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Zy=r=>{const o={};let i,u,c;return r&&r.split(`
`).forEach(function(p){c=p.indexOf(":"),i=p.substring(0,c).trim().toLowerCase(),u=p.substring(c+1).trim();const h=k.hasOwnProp(o,i);!i||h&&k.hasOwnProp(Jy,i)||(i==="set-cookie"?h?o[i].push(u):o[i]=[u]:o[i]=h?o[i]+", "+u:u)}),o};function e1(r){let o=0,i=r.length;for(;o<i;){const u=r.charCodeAt(o);if(u!==9&&u!==32)break;o+=1}for(;i>o;){const u=r.charCodeAt(i-1);if(u!==9&&u!==32)break;i-=1}return o===0&&i===r.length?r:r.slice(o,i)}const t1=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),n1=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function Kl(r,o){return k.isArray(r)?r.map(i=>Kl(i,o)):e1(String(r).replace(o,""))}const r1=r=>Kl(r,t1),s1=r=>Kl(r,n1);function mp(r){const o=Object.create(null);return k.forEach(r.toJSON(),(i,u)=>{o[u]=s1(i)}),o}const af=Symbol("internals");function As(r){return r&&String(r).trim().toLowerCase()}function gi(r){return r===!1||r==null?r:k.isArray(r)?r.map(gi):r1(String(r))}function o1(r){const o=Object.create(null),i=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let u;for(;u=i.exec(r);)o[u[1]]=u[2];return o}const i1=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Nl(r){let o=0,i=r.length;for(;o<i;){const u=r.charCodeAt(o);if(u!==9&&u!==32)break;o+=1}for(;i>o;){const u=r.charCodeAt(i-1);if(u!==9&&u!==32)break;i-=1}return o===0&&i===r.length?r:r.slice(o,i)}function a1(r){const o=r.length-1;if(o<1||r.charCodeAt(0)!==34||r.charCodeAt(o)!==34)return r;let i="";for(let u=1;u<o;u++){const c=r.charCodeAt(u);if(c===34||c===92&&(u+=1,u>=o))return r;i+=r[u]}return i}function l1(r){const o=Object.create(null),i=String(r);let u=0,c=!1,f=!1;function p(h){const x=Nl(i.slice(u,h)),v=x.indexOf("=");if(v<1)return;const g=Nl(x.slice(0,v));if(!i1.test(g))return;const w=g.toLowerCase();if(w==="__proto__"||w==="constructor"||w==="prototype")return;const R=Nl(x.slice(v+1));o[w]=a1(R)}for(let h=0;h<i.length;h++){const x=i.charCodeAt(h);c?f?f=!1:x===92?f=!0:x===34&&(c=!1):x===34?c=!0:(x===44||x===59)&&(p(h),u=h+1)}return p(i.length),o}const u1=r=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(r.trim());function jl(r,o,i,u,c){if(k.isFunction(u))return u.call(this,o,i);if(c&&(o=i),!!k.isString(o)){if(k.isString(u))return o.indexOf(u)!==-1;if(k.isRegExp(u))return u.test(o)}}function c1(r){return r.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(o,i,u)=>i.toUpperCase()+u)}function d1(r,o){const i=k.toCamelCase(" "+o);["get","set","has"].forEach(u=>{Object.defineProperty(r,u+i,{__proto__:null,value:function(c,f,p){return this[u].call(this,o,c,f,p)},configurable:!0})})}let pt=class{constructor(o){o&&this.set(o)}set(o,i,u){const c=this;function f(h,x,v){const g=As(x);if(!g)return;const w=k.findKey(c,g);(!w||c[w]===void 0||v===!0||v===void 0&&c[w]!==!1)&&(c[w||x]=gi(h))}const p=(h,x)=>k.forEach(h,(v,g)=>f(v,g,x));if(k.isPlainObject(o)||o instanceof this.constructor)p(o,i);else if(k.isString(o)&&(o=o.trim())&&!u1(o))p(Zy(o),i);else if(k.isObject(o)&&k.isSafeIterable(o)){let h=Object.create(null),x,v;for(const g of o){if(!k.isArray(g))throw new TypeError("Object iterator must return a key-value pair");v=g[0],k.hasOwnProp(h,v)?(x=h[v],h[v]=k.isArray(x)?[...x,g[1]]:[x,g[1]]):h[v]=g[1]}p(h,i)}else o!=null&&f(i,o,u);return this}get(o,i){if(o=As(o),o){const u=k.findKey(this,o);if(u){const c=this[u];if(!i)return c;if(i===!0)return o1(c);if(k.isFunction(i))return i.call(this,c,u);if(k.isRegExp(i))return i.exec(c);throw new TypeError("parser must be boolean|regexp|function")}}}has(o,i){if(o=As(o),o){const u=k.findKey(this,o);return!!(u&&this[u]!==void 0&&(!i||jl(this,this[u],u,i)))}return!1}delete(o,i){const u=this;let c=!1;function f(p){if(p=As(p),p){const h=k.findKey(u,p);h&&(!i||jl(u,u[h],h,i))&&(delete u[h],c=!0)}}return k.isArray(o)?o.forEach(f):f(o),c}clear(o){const i=Object.keys(this);let u=i.length,c=!1;for(;u--;){const f=i[u];(!o||jl(this,this[f],f,o,!0))&&(delete this[f],c=!0)}return c}normalize(o){const i=this,u={};return k.forEach(this,(c,f)=>{const p=k.findKey(u,f);if(p){i[p]=gi(c),delete i[f];return}const h=o?c1(f):String(f).trim();h!==f&&delete i[f],i[h]=gi(c),u[h]=!0}),this}concat(...o){return this.constructor.concat(this,...o)}toJSON(o){const i=Object.create(null);return k.forEach(this,(u,c)=>{u!=null&&u!==!1&&(i[c]=o&&k.isArray(u)?u.join(", "):u)}),i}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([o,i])=>o+": "+i).join(`
`)}getSetCookie(){const o=this.get("set-cookie");return k.isArray(o)?o:o==null||o===!1?[]:[o]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(o){return o instanceof this?o:new this(o)}static parseParameters(o){return l1(o)}static concat(o,...i){const u=new this(o);return i.forEach(c=>u.set(c)),u}static accessor(o){const u=(this[af]=this[af]={accessors:{}}).accessors,c=this.prototype;function f(p){const h=As(p);u[h]||(d1(c,p),u[h]=!0)}return k.isArray(o)?o.forEach(f):f(o),this}};pt.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);k.reduceDescriptors(pt.prototype,({value:r},o)=>{let i=o[0].toUpperCase()+o.slice(1);return{get:()=>r,set(u){this[i]=u}}});k.freezeMethods(pt);const ki="[REDACTED ****]";function f1(r){if(k.hasOwnProp(r,"toJSON"))return!0;let o=Object.getPrototypeOf(r);for(;o&&o!==Object.prototype;){if(k.hasOwnProp(o,"toJSON"))return!0;o=Object.getPrototypeOf(o)}return!1}function p1(r,o){const i=new Set(o.map(f=>String(f).toLowerCase())),u=[],c=f=>{if(f===null||typeof f!="object"||k.isBuffer(f))return f;if(u.indexOf(f)!==-1)return;f instanceof pt&&(f=f.toJSON()),u.push(f);let p;if(k.isArray(f))p=[],f.forEach((h,x)=>{const v=c(h);k.isUndefined(v)||(p[x]=v)});else{if(!k.isPlainObject(f)&&f1(f))return u.pop(),f;p=Object.create(null);for(const[h,x]of Object.entries(f)){const v=i.has(h.toLowerCase())?ki:c(x);k.isUndefined(v)||(p[h]=v)}}return u.pop(),p};return c(r)}function lf(r){try{return String(r)}catch{return""}}function m1(r){return r.errors.map(i=>{try{return i&&i.message?lf(i.message):lf(i)}catch{return""}}).filter(Boolean).join("; ")||r.name||"AggregateError"}let V=class hp extends Error{static from(o,i,u,c,f,p){let h=o.message;!h&&k.isArray(o.errors)&&o.errors.length&&(h=m1(o));const x=new hp(h,i||o.code,u,c,f);return Object.defineProperty(x,"cause",{__proto__:null,value:o,writable:!0,enumerable:!1,configurable:!0}),x.name=o.name,o.status!=null&&x.status==null&&(x.status=o.status),p&&Object.assign(x,p),x}constructor(o,i,u,c,f){super(o),Object.defineProperty(this,"message",{__proto__:null,value:o,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,i&&(this.code=i),u&&(this.config=u),c&&(this.request=c),f&&(this.response=f,this.status=f.status)}toJSON(){const o=this.config,i=o&&k.hasOwnProp(o,"redact")?o.redact:void 0,u=k.isArray(i)&&i.length>0?p1(o,i):k.toJSONObject(o);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:u,code:this.code,status:this.status}}};V.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";V.ERR_BAD_OPTION="ERR_BAD_OPTION";V.ECONNABORTED="ECONNABORTED";V.ETIMEDOUT="ETIMEDOUT";V.ECONNREFUSED="ECONNREFUSED";V.ERR_NETWORK="ERR_NETWORK";V.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";V.ERR_DEPRECATED="ERR_DEPRECATED";V.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";V.ERR_BAD_REQUEST="ERR_BAD_REQUEST";V.ERR_CANCELED="ERR_CANCELED";V.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";V.ERR_INVALID_URL="ERR_INVALID_URL";V.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const h1=null,xp=100;function Ml(r){return k.isPlainObject(r)||k.isArray(r)}function gp(r){return k.endsWith(r,"[]")?r.slice(0,-2):r}function Sl(r,o,i){return r?r.concat(o).map(function(c,f){return c=gp(c),!i&&f?"["+c+"]":c}).join(i?".":""):o}function x1(r){return k.isArray(r)&&!r.some(Ml)}const g1=k.toFlatObject(k,{},null,function(o){return/^is[A-Z]/.test(o)});function Ri(r,o,i){if(!k.isObject(r))throw new TypeError("target must be an object");o=o||new FormData;const u=(L,D)=>{const $=k.getSafeProp(i,L);return k.isUndefined($)?D:$},c=u("metaTokens",!0),f=u("visitor")||A,p=u("dots",!1),h=u("indexes",!1),x=u("Blob")||typeof Blob<"u"&&Blob,v=u("maxDepth",xp),g=x&&k.isSpecCompliantForm(o),w=[];if(!k.isFunction(f))throw new TypeError("visitor must be a function");function R(L){if(L===null)return"";if(k.isDate(L))return L.toISOString();if(k.isBoolean(L))return L.toString();if(!g&&k.isBlob(L))throw new V("Blob is not supported. Use a Buffer instead.");if(k.isArrayBuffer(L)||k.isTypedArray(L)){if(g&&typeof x=="function")return new x([L]);throw new V("Blob is not supported. Use a Buffer instead.",V.ERR_NOT_SUPPORT)}return L}function z(L){if(L>v)throw new V("Object is too deeply nested ("+L+" levels). Max depth: "+v,V.ERR_FORM_DATA_DEPTH_EXCEEDED)}function O(L,D){if(v===1/0)return JSON.stringify(L);const $=[];return JSON.stringify(L,function(K,Y){if(!k.isObject(Y))return Y;for(;$.length&&$[$.length-1]!==this;)$.pop();return $.push(Y),z(D+$.length-1),Y})}function A(L,D,$){let H=L;if(k.isReactNative(o)&&k.isReactNativeBlob(L))return o.append(Sl($,D,p),R(L)),!1;if(L&&!$&&typeof L=="object"){if(k.endsWith(D,"{}"))D=c?D:D.slice(0,-2),L=O(L,1);else if(k.isArray(L)&&x1(L)||(k.isFileList(L)||k.endsWith(D,"[]"))&&(H=k.toArray(L)))return D=gp(D),H.forEach(function(Y,me){!(k.isUndefined(Y)||Y===null)&&o.append(h===!0?Sl([D],me,p):h===null?D:D+"[]",R(Y))}),!1}return Ml(L)?!0:(o.append(Sl($,D,p),R(L)),!1)}const P=Object.assign(g1,{defaultVisitor:A,convertValue:R,isVisitable:Ml});function N(L,D,$=0){if(!k.isUndefined(L)){if(z($),w.indexOf(L)!==-1)throw new Error("Circular reference detected in "+D.join("."));w.push(L),k.forEach(L,function(K,Y){(!(k.isUndefined(K)||K===null)&&f.call(o,K,k.isString(Y)?Y.trim():Y,D,P))===!0&&N(K,D?D.concat(Y):[Y],$+1)}),w.pop()}}if(!k.isObject(r))throw new TypeError("data must be an object");return N(r),o}function uf(r){const o={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(r).replace(/[!'()~]|%20/g,function(u){return o[u]})}function Gl(r,o){this._pairs=[],r&&Ri(r,this,o)}const yp=Gl.prototype;yp.append=function(o,i){this._pairs.push([o,i])};yp.toString=function(o){const i=o?u=>o.call(this,u,uf):uf;return this._pairs.map(function(c){return i(c[0])+"="+i(c[1])},"").join("&")};function y1(r){return encodeURIComponent(r).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function vp(r,o,i){if(!o)return r;r=r||"";const u=k.isFunction(i)?{serialize:i}:i,c=k.getSafeProp(u,"encode")||y1,f=k.getSafeProp(u,"serialize");let p;if(f?p=f(o,u):p=k.isURLSearchParams(o)?o.toString():new Gl(o,u).toString(c),p){const h=r.indexOf("#");h!==-1&&(r=r.slice(0,h)),r+=(r.indexOf("?")===-1?"?":"&")+p}return r}const Ms=Symbol("internals");function wp(r){return r?r.length:0}function cf(r){if(r)for(;r.length&&r[r.length-1]===null;)r.pop()}function zs(r,o){const i=r.handlers,u=wp(i);i!==o.handlersRef?(o.handlersRef=i,o.handlerEntries.clear()):u!==o.handlersLength&&(u?o.handlerEntries.forEach(function(f,p){i[f.index]!==f.handler&&o.handlerEntries.delete(p)}):o.handlerEntries.clear()),o.handlersLength=u}class df{constructor(){this.handlers=[],this[Ms]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(o,i,u){const c={fulfilled:o,rejected:i,synchronous:u?u.synchronous:!1,runWhen:u?u.runWhen:null},f=this[Ms];this.handlers==null&&(this.handlers=[]),zs(this,f);const p=f.nextId++;return this.handlers.push(c),f.handlerEntries.set(p,{handler:c,index:this.handlers.length-1}),f.handlersLength=this.handlers.length,p}eject(o){const i=this[Ms];zs(this,i);const u=i.handlerEntries.get(o);if(u){if(i.handlerEntries.delete(o),this.handlers[u.index]!==u.handler)return;this.handlers[u.index]=null,i.iterationDepth||(cf(this.handlers),i.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],zs(this,this[Ms]))}forEach(o){const i=this[Ms];zs(this,i),i.iterationDepth++;try{k.forEach(this.handlers,function(c){c!==null&&o(c)})}finally{--i.iterationDepth||(zs(this,i),cf(this.handlers),i.handlersLength=wp(this.handlers))}}}const Xl={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},v1=typeof URLSearchParams<"u"?URLSearchParams:Gl,w1=typeof FormData<"u"?FormData:null,b1=typeof Blob<"u"?Blob:null,k1={isBrowser:!0,classes:{URLSearchParams:v1,FormData:w1,Blob:b1},protocols:["http","https","file","blob","url","data"]},Jl=typeof window<"u"&&typeof document<"u",zl=typeof navigator=="object"&&navigator||void 0,N1=Jl&&(!zl||["ReactNative","NativeScript","NS"].indexOf(zl.product)<0),j1=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",S1=Jl&&window.location.href||"http://localhost",E1=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Jl,hasStandardBrowserEnv:N1,hasStandardBrowserWebWorkerEnv:j1,navigator:zl,origin:S1},Symbol.toStringTag,{value:"Module"})),Ze={...E1,...k1};function C1(r,o){return Ri(r,new Ze.classes.URLSearchParams,{visitor:function(i,u,c,f){return Ze.isNode&&k.isBuffer(i)?(this.append(u,i.toString("base64")),!1):f.defaultVisitor.apply(this,arguments)},...o})}const ff=xp;function bp(r){if(r>ff)throw new V("FormData field is too deeply nested ("+r+" levels). Max depth: "+ff,V.ERR_FORM_DATA_DEPTH_EXCEEDED)}function R1(r){const o=[],i=/[^.[\]]+|\[([^.[\]]*)]/g;let u;for(;(u=i.exec(r))!==null;)bp(o.length),o.push(u[0]==="[]"?"":u[1]||u[0]);return o}function _1(r){const o={},i=Object.keys(r);let u;const c=i.length;let f;for(u=0;u<c;u++)f=i[u],o[f]=r[f];return o}function kp(r){function o(i,u,c,f){bp(f);let p=i[f++];if(p==="__proto__")return!0;const h=Number.isFinite(+p),x=f>=i.length;return p=!p&&k.isArray(c)?c.length:p,x?(k.hasOwnProp(c,p)?c[p]=k.isArray(c[p])?c[p].concat(u):[c[p],u]:c[p]=u,!h):((!k.hasOwnProp(c,p)||!k.isObject(c[p]))&&(c[p]=[]),o(i,u,c[p],f)&&k.isArray(c[p])&&(c[p]=_1(c[p])),!h)}if(k.isFormData(r)&&k.isFunction(r.entries)){const i={};return k.forEachEntry(r,(u,c)=>{o(R1(u),c,i,0)}),i}return null}const Np=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]),zr=(r,o)=>r!=null&&k.hasOwnProp(r,o)?r[o]:void 0;function P1(r,o,i){if(k.isString(r))try{return(o||JSON.parse)(r),k.trim(r)}catch(u){if(u.name!=="SyntaxError")throw u}return(i||JSON.stringify)(r)}const Ys={transitional:Xl,adapter:["xhr","http","fetch"],transformRequest:[function(o,i){const u=i.getContentType()||"",c=u.indexOf("application/json")>-1,f=k.isObject(o);if(f&&k.isHTMLForm(o)&&(o=new FormData(o)),k.isFormData(o))return c?JSON.stringify(kp(o)):o;if(k.isArrayBuffer(o)||k.isBuffer(o)||k.isStream(o)||k.isFile(o)||k.isBlob(o)||k.isReadableStream(o))return o;if(k.isArrayBufferView(o))return o.buffer;if(k.isURLSearchParams(o))return i.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),o.toString();let h;if(f){const x=zr(this,"formSerializer");if(u.indexOf("application/x-www-form-urlencoded")>-1)return C1(o,x).toString();if((h=k.isFileList(o))||u.indexOf("multipart/form-data")>-1){const v=zr(this,"env"),g=v&&v.FormData;return Ri(h?{"files[]":o}:o,g&&new g,x)}}return f||c?(i.setContentType("application/json",!1),P1(o)):o}],transformResponse:[function(o){const i=zr(this,"transitional")||Ys.transitional,u=i&&i.forcedJSONParsing,c=zr(this,"responseType"),f=c==="json";if(k.isResponse(o)||k.isReadableStream(o))return o;if(o&&k.isString(o)&&(u&&!c||f)){const h=!(i&&i.silentJSONParsing)&&f;try{return JSON.parse(o,zr(this,"parseReviver"))}catch(x){if(h)throw x.name==="SyntaxError"?V.from(x,V.ERR_BAD_RESPONSE,this,null,zr(this,"response")):x}}return o}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Ze.classes.FormData,Blob:Ze.classes.Blob},validateStatus:function(o){return o>=200&&o<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};k.forEach(Np,r=>{Ys.headers[r]={}});function El(r,o){const i=this||Ys,u=o||i,c=pt.from(u.headers);let f=u.data;return k.forEach(r,function(h){f=h.call(i,f,c.normalize(),o?o.status:void 0)}),c.normalize(),f}function jp(r){return!!(r&&r.__CANCEL__)}let Qs=class extends V{constructor(o,i,u){super(o??"canceled",V.ERR_CANCELED,i,u),this.name="CanceledError",this.__CANCEL__=!0}};function Sp(r,o,i){const u=i.config.validateStatus;!i.status||!u||u(i.status)?r(i):o(new V("Request failed with status code "+i.status,i.status>=400&&i.status<500?V.ERR_BAD_REQUEST:V.ERR_BAD_RESPONSE,i.config,i.request,i))}const T1=/[\t\n\r]/g;function Ep(r){if(typeof r!="string")return r;let o=0;for(;o<r.length&&r.charCodeAt(o)<=32;)o++;return r.slice(o).replace(T1,"")}function Cl(r){const o=/^([-+\w]{1,25}):(?:\/\/)?/.exec(r);return o&&o[1]||""}function O1(r,o){r=r||10;const i=new Array(r),u=new Array(r);let c=0,f=0,p;return o=o!==void 0?o:1e3,function(x){const v=Date.now(),g=u[f];p||(p=v),i[c]=x,u[c]=v;let w=f,R=0;for(;w!==c;)R+=i[w++],w=w%r;if(c=(c+1)%r,c===f&&(f=(f+1)%r),v-p<o)return;const z=g&&v-g;return z?Math.round(R*1e3/z):void 0}}function L1(r,o){let i=0,u=1e3/o,c,f;const p=(g,w=Date.now())=>{i=w,c=null,f&&(clearTimeout(f),f=null),r(...g)};return[(...g)=>{const w=Date.now(),R=w-i;R>=u?p(g,w):(c=g,f||(f=setTimeout(()=>{f=null,p(c)},u-R)))},()=>c&&p(c),(...g)=>p(g)]}const Ni=(r,o,i=3)=>{let u=0;const c=O1(50,250);return L1(f=>{if(!f||!k.isNumber(f.loaded))return;const p=f.loaded,h=f.lengthComputable?f.total:void 0,x=Math.max(0,h!=null?Math.min(p,h):p),v=Math.max(0,x-u),g=c(v);u=Math.max(u,x);const w={loaded:x,total:h,progress:h?x/h:void 0,bytes:v,rate:g||void 0,estimated:g&&h?(h-x)/g:void 0,event:f,lengthComputable:h!=null,[o?"download":"upload"]:!0};r(w)},i)},pf=(r,o)=>{const i=r!=null;return[u=>o[0]({lengthComputable:i,total:r,loaded:u}),o[1]]},mf=(r,o=k.asap)=>(...i)=>o(()=>r(...i)),A1=Ze.hasStandardBrowserEnv?((r,o)=>i=>(i=new URL(i,Ze.origin),r.protocol===i.protocol&&r.host===i.host&&(o||r.port===i.port)))(new URL(Ze.origin),Ze.navigator&&/(msie|trident)/i.test(Ze.navigator.userAgent)):()=>!0,M1=Ze.hasStandardBrowserEnv?{write(r,o,i,u,c,f,p){if(typeof document>"u")return;const h=[`${r}=${encodeURIComponent(o)}`];k.isNumber(i)&&h.push(`expires=${new Date(i).toUTCString()}`),k.isString(u)&&h.push(`path=${u}`),k.isString(c)&&h.push(`domain=${c}`),f===!0&&h.push("secure"),k.isString(p)&&h.push(`SameSite=${p}`),document.cookie=h.join("; ")},read(r){if(typeof document>"u")return null;const o=document.cookie.split(";");for(let i=0;i<o.length;i++){const u=o[i].replace(/^\s+/,""),c=u.indexOf("=");if(c!==-1&&u.slice(0,c)===r)try{return decodeURIComponent(u.slice(c+1))}catch{return u.slice(c+1)}}return null},remove(r){this.write(r,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function z1(r){return typeof r!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(r)}function D1(r,o){if(!o)return r;let i=r.length;for(;i>0&&r.charCodeAt(i-1)===47;)i--;return r.slice(0,i)+"/"+o.replace(/^\/+/,"")}const I1=/^https?:(?!\/\/)/i;function F1(r){return r&&r.replace(/(^|&)([^=&]*=)?[^&]+/g,(o,i,u="")=>`${i}${u}${ki}`)}function U1(r){const o=r.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${ki}@`),i=o.indexOf("#"),c=(i===-1?o:o.slice(0,i)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${ki}`);return i===-1?c:`${c}#${F1(o.slice(i+1))}`}function hf(r,o){if(typeof r=="string"){const i=Ep(r);if(I1.test(i))throw new V(`Invalid URL ${JSON.stringify(U1(i))}: missing "//" after protocol`,V.ERR_INVALID_URL,o)}}function Cp(r,o,i,u){hf(o,u);let c=!z1(o);return r&&(c||i===!1)?(hf(r,u),D1(r,o)):o}const xf=r=>r instanceof pt?{...r}:r,$1=r=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(r).concat(Object.getOwnPropertySymbols(r).filter(o=>Object.getOwnPropertyDescriptor(r,o).enumerable)):Object.keys(r);function lr(r,o){r=r||{},o=o||{};const i=Object.create(null);Object.defineProperty(i,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function u(g,w,R,z){return k.isPlainObject(g)&&k.isPlainObject(w)?k.merge.call({caseless:z},g,w):k.isPlainObject(w)?k.merge({},w):k.isArray(w)?w.slice():w}function c(g,w,R,z){if(k.isUndefined(w)){if(!k.isUndefined(g))return u(void 0,g,R,z)}else return u(g,w,R,z)}function f(g,w){if(!k.isUndefined(w))return u(void 0,w)}function p(g,w){if(k.isUndefined(w)){if(!k.isUndefined(g))return u(void 0,g)}else return u(void 0,w)}function h(g){const w=k.hasOwnProp(o,"transitional")?o.transitional:void 0;if(!k.isUndefined(w))if(k.isPlainObject(w)){if(k.hasOwnProp(w,g))return w[g]}else return;const R=k.hasOwnProp(r,"transitional")?r.transitional:void 0;if(k.isPlainObject(R)&&k.hasOwnProp(R,g))return R[g]}function x(g,w,R){if(k.hasOwnProp(o,R))return u(g,w);if(k.hasOwnProp(r,R))return u(void 0,g)}const v={url:f,method:f,data:f,baseURL:p,transformRequest:p,transformResponse:p,paramsSerializer:p,timeout:p,timeoutErrorMessage:p,withCredentials:p,withXSRFToken:p,adapter:p,responseType:p,xsrfCookieName:p,xsrfHeaderName:p,onUploadProgress:p,onDownloadProgress:p,decompress:p,maxContentLength:p,maxBodyLength:p,beforeRedirect:p,transport:p,httpAgent:p,httpsAgent:p,cancelToken:p,socketPath:p,allowedSocketPaths:p,responseEncoding:p,validateStatus:x,headers:(g,w,R)=>c(xf(g),xf(w),R,!0)};return k.forEach($1({...r,...o}),function(w){if(w==="__proto__"||w==="constructor"||w==="prototype")return;const R=k.hasOwnProp(v,w)?v[w]:c,z=k.hasOwnProp(r,w)?r[w]:void 0,O=k.hasOwnProp(o,w)?o[w]:void 0,A=R(z,O,w);k.isUndefined(A)&&R!==x||(i[w]=A)}),k.hasOwnProp(o,"validateStatus")&&k.isUndefined(o.validateStatus)&&h("validateStatusUndefinedResolves")===!1&&(k.hasOwnProp(r,"validateStatus")?i.validateStatus=u(void 0,r.validateStatus):delete i.validateStatus),i}const W1=["content-type","content-length"];function B1(r,o,i){if(i!=="content-only"){r.set(o);return}Object.entries(o||{}).forEach(([u,c])=>{W1.includes(u.toLowerCase())&&r.set(u,c)})}const H1=r=>encodeURIComponent(r).replace(/%([0-9A-F]{2})/gi,(o,i)=>String.fromCharCode(parseInt(i,16)));function Rp(r){const o=lr({},r),i=R=>k.hasOwnProp(o,R)?o[R]:void 0,u=i("data");let c=i("withXSRFToken");const f=i("xsrfHeaderName"),p=i("xsrfCookieName");let h=i("headers");const x=i("auth"),v=i("baseURL"),g=i("allowAbsoluteUrls"),w=i("url");if(o.headers=h=pt.from(h),o.url=vp(Cp(v,w,g,o),i("params"),i("paramsSerializer")),x){const R=k.getSafeProp(x,"username")||"",z=k.getSafeProp(x,"password")||"";try{h.set("Authorization","Basic "+btoa(R+":"+(z?H1(z):"")))}catch(O){throw V.from(O,V.ERR_BAD_OPTION_VALUE,r)}}if(k.isFormData(u)){const R=k.getSafeProp(u,"getHeaders");Ze.hasStandardBrowserEnv||Ze.hasStandardBrowserWebWorkerEnv||k.isReactNative(u)?h.setContentType(void 0):k.isFunction(R)&&B1(h,R.call(u),i("formDataHeaderPolicy"))}if(Ze.hasStandardBrowserEnv&&(k.isFunction(c)&&(c=c(o)),c===!0||c==null&&A1(o.url))){const z=f&&p&&M1.read(p);z&&h.set(f,z)}return o}const V1=typeof XMLHttpRequest<"u",q1=V1&&function(r){return new Promise(function(i,u){const c=Rp(r);let f=c.data;const p=pt.from(c.headers).normalize();let{responseType:h,onUploadProgress:x,onDownloadProgress:v}=c,g,w,R,z,O,A;function P(){z&&z(),O&&O(),c.cancelToken&&c.cancelToken.unsubscribe(g),c.signal&&c.signal.removeEventListener("abort",g)}let N=new XMLHttpRequest;N.open(c.method.toUpperCase(),c.url,!0),N.timeout=c.timeout;function L($){if(!N)return;if(N.status===0&&(Cl(Ep(c.url))||Cl(Ze.origin))!=="file"&&!(N.responseURL&&N.responseURL.startsWith("file:"))){u(new V("Request aborted",V.ECONNABORTED,r,N)),P(),N=null;return}try{$?A&&A($):O&&O()}catch(me){setTimeout(()=>{throw me})}if(!N)return;const H=pt.from("getAllResponseHeaders"in N&&N.getAllResponseHeaders()),Y={data:!h||h==="text"||h==="json"?N.responseText:N.response,status:N.status,statusText:N.statusText,headers:H,config:r,request:N};Sp(function(ge){i(ge),P()},function(ge){u(ge),P()},Y),N=null}"onloadend"in N?N.onloadend=L:N.onreadystatechange=function(){!N||N.readyState!==4||N.status===0&&!(N.responseURL&&N.responseURL.startsWith("file:"))||setTimeout(L)},N.onabort=function(){N&&(u(new V("Request aborted",V.ECONNABORTED,r,N)),P(),N=null)},N.onerror=function(H){const K=H&&H.message?H.message:"Network Error",Y=new V(K,V.ERR_NETWORK,r,N);Y.event=H||null,u(Y),P(),N=null},N.ontimeout=function(){let H=c.timeout?"timeout of "+c.timeout+"ms exceeded":"timeout exceeded";const K=c.transitional||Xl;c.timeoutErrorMessage&&(H=c.timeoutErrorMessage),u(new V(H,K.clarifyTimeoutError?V.ETIMEDOUT:V.ECONNABORTED,r,N)),P(),N=null},f===void 0&&p.setContentType(null),"setRequestHeader"in N&&k.forEach(mp(p),function(H,K){N.setRequestHeader(K,H)}),k.isUndefined(c.withCredentials)||(N.withCredentials=!!c.withCredentials),h&&h!=="json"&&(N.responseType=c.responseType),v&&([R,O,A]=Ni(v,!0),N.addEventListener("progress",R)),x&&N.upload&&([w,z]=Ni(x),N.upload.addEventListener("progress",w),N.upload.addEventListener("loadend",z)),(c.cancelToken||c.signal)&&(g=$=>{N&&(u(!$||$.type?new Qs(null,r,N):$),N.abort(),P(),N=null)},c.cancelToken&&c.cancelToken.subscribe(g),c.signal&&(c.signal.aborted?g():c.signal.addEventListener("abort",g)));const D=Cl(c.url);if(D&&!Ze.protocols.includes(D)){u(new V("Unsupported protocol "+D+":",V.ERR_BAD_REQUEST,r)),P();return}N.send(f||null)})},Y1=(r,o)=>{if(r=r?r.filter(Boolean):[],!o&&!r.length)return;const i=new AbortController;let u=!1;const c=function(x){if(!u){u=!0,p();const v=x instanceof Error?x:this.reason;i.abort(v instanceof V?v:new Qs(v instanceof Error?v.message:v))}};let f=o&&setTimeout(()=>{f=null,c(new V(`timeout of ${o}ms exceeded`,V.ETIMEDOUT))},o);const p=()=>{r&&(f&&clearTimeout(f),f=null,r.forEach(x=>{x.unsubscribe?x.unsubscribe(c):x.removeEventListener("abort",c)}),r=null)};r.forEach(x=>{if(!u){if(x.aborted){c.call(x);return}x.addEventListener("abort",c,{once:!0})}});const{signal:h}=i;return h.unsubscribe=()=>k.asap(p),h},Q1=function*(r,o){let i=r.byteLength;if(i<o){yield r;return}let u=0,c;for(;u<i;)c=u+o,yield r.slice(u,c),u=c},K1=async function*(r,o){for await(const i of G1(r))yield*Q1(i,o)},G1=async function*(r){if(r[Symbol.asyncIterator]){yield*r;return}const o=r.getReader();try{for(;;){const{done:i,value:u}=await o.read();if(i)break;yield u}}finally{await o.cancel()}},gf=(r,o,i,u)=>{const c=K1(r,o);let f=0,p,h=x=>{p||(p=!0,u&&u(x))};return new ReadableStream({async pull(x){try{const{done:v,value:g}=await c.next();if(v){h(),x.close();return}let w=g.byteLength;if(i){let R=f+=w;i(R)}x.enqueue(new Uint8Array(g))}catch(v){throw h(v),v}},cancel(x){return h(x),c.return()}},{highWaterMark:2})},yf=r=>r>=48&&r<=57||r>=65&&r<=70||r>=97&&r<=102,_p=(r,o,i)=>o+2<i&&yf(r.charCodeAt(o+1))&&yf(r.charCodeAt(o+2)),vf=r=>r<=57?r-48:(r&223)-55,X1=r=>r>=65&&r<=90||r>=97&&r<=122||r>=48&&r<=57||r===43||r===47||r===45||r===95,J1=r=>r===9||r===10||r===12||r===13||r===32,Z1=r=>{const o=Math.floor(r/4),i=r%4;return o*3+(i===2?1:i===3?2:0)},ev=r=>{const o=r.length;let i=0;return o>0&&r.charCodeAt(o-1)===61&&(i++,o>1&&r.charCodeAt(o-2)===61&&i++),Math.floor((o-i)*3/4)},tv=r=>{const o=r.length;let i=0,u=0,c=!1;for(let f=0;f<o;f++){let p=r.charCodeAt(f);if(p===37&&_p(r,f,o)&&(p=vf(r.charCodeAt(f+1))*16+vf(r.charCodeAt(f+2)),f+=2),!J1(p)){if(p===61){u++;continue}if(!X1(p)||u>0){c=!0;continue}i++}}return c||u>2||u>0&&(i+u)%4!==0||i%4===1?ev(r):Z1(i)},nv=(r,o)=>{if(!r||typeof r!="string"||!r.startsWith("data:"))return 0;const i=r.indexOf(",");if(i<0)return 0;const u=r.slice(5,i),c=r.slice(i+1);if(/;base64/i.test(u))return o(c);let p=0;for(let h=0,x=c.length;h<x;h++){const v=c.charCodeAt(h);if(v===37&&_p(c,h,x))p+=1,h+=2;else if(v<128)p+=1;else if(v<2048)p+=2;else if(v>=55296&&v<=56319&&h+1<x){const g=c.charCodeAt(h+1);g>=56320&&g<=57343?(p+=4,h++):p+=3}else p+=3}return p};function rv(r){const o=typeof r=="string"?r.indexOf("#"):-1;return nv(o===-1?r:r.slice(0,o),tv)}const Zl="1.20.0",wf=64*1024,sv={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:fi}=k,ov=r=>encodeURIComponent(r).replace(/%([0-9A-F]{2})/gi,(o,i)=>String.fromCharCode(parseInt(i,16))),bf=r=>{if(!k.isString(r))return r;try{return decodeURIComponent(r)}catch{return r}},kf=(r,...o)=>{try{return!!r(...o)}catch{return!1}},iv=r=>{const o=r.indexOf("://");let i=r;return o!==-1&&(i=i.slice(o+3)),i.includes("@")||i.includes(":")},av=r=>{const o=k.global!==void 0&&k.global!==null?k.global:globalThis,{ReadableStream:i,TextEncoder:u}=o;r=k.merge.call({skipUndefined:!0},{Request:o.Request,Response:o.Response},r);const{fetch:c,Request:f,Response:p}=r,h=c?fi(c):typeof fetch=="function",x=fi(f),v=fi(p);if(!h)return!1;const g=h&&fi(i),w=h&&(typeof u=="function"?(N=>L=>N.encode(L))(new u):async N=>new Uint8Array(await new f(N).arrayBuffer())),R=x&&g&&kf(()=>{let N=!1;const L=new f(Ze.origin,{body:new i,method:"POST",get duplex(){return N=!0,"half"}}),D=L.headers.has("Content-Type");return L.body!=null&&L.body.cancel(),N&&!D}),z=v&&g&&kf(()=>k.isReadableStream(new p("").body)),O={stream:z&&(N=>N.body)};h&&["text","arrayBuffer","blob","formData","stream"].forEach(N=>{!O[N]&&(O[N]=(L,D)=>{let $=L&&L[N];if($)return $.call(L);throw new V(`Response type '${N}' is not supported`,V.ERR_NOT_SUPPORT,D)})});const A=async N=>{if(N==null)return 0;if(k.isBlob(N))return N.size;if(k.isSpecCompliantForm(N))return(await new f(Ze.origin,{method:"POST",body:N}).arrayBuffer()).byteLength;if(k.isArrayBufferView(N)||k.isArrayBuffer(N))return N.byteLength;if(k.isURLSearchParams(N)&&(N=N+""),k.isString(N))return(await w(N)).byteLength},P=async(N,L)=>{const D=k.toFiniteNumber(N.getContentLength());return D??A(L)};return async N=>{let{url:L,method:D,data:$,signal:H,cancelToken:K,timeout:Y,onDownloadProgress:me,onUploadProgress:ge,responseType:Ce,headers:De,withCredentials:fe="same-origin",fetchOptions:ve,maxContentLength:ye,maxBodyLength:de,maxRedirects:Pe}=Rp(N);const be=k.isNumber(ye)&&ye>-1,B=k.isNumber(de)&&de>-1,te=ee=>k.hasOwnProp(N,ee)?N[ee]:void 0;let q=c||fetch;Ce=Ce?(Ce+"").toLowerCase():"text";let E=Y1([H,K&&K.toAbortSignal()],Y),M=null;const oe=E&&E.unsubscribe&&(()=>{E.unsubscribe()});let ie,ue=null;const he=()=>new V("Request body larger than maxBodyLength limit",V.ERR_BAD_REQUEST,N,M);try{let ee;const ce=te("auth");if(ce){const ne=k.getSafeProp(ce,"username")||"",Re=k.getSafeProp(ce,"password")||"";ee={username:ne,password:Re}}if(iv(L)){const ne=new URL(L,Ze.origin);if(!ee&&(ne.username||ne.password)){const Re=bf(ne.username),Ke=bf(ne.password);ee={username:Re,password:Ke}}(ne.username||ne.password)&&(ne.username="",ne.password="",L=ne.href)}if(ee&&(De.delete("authorization"),De.set("Authorization","Basic "+btoa(ov((ee.username||"")+":"+(ee.password||""))))),be&&typeof L=="string"&&L.startsWith("data:")&&rv(L)>ye)throw new V("maxContentLength size of "+ye+" exceeded",V.ERR_BAD_RESPONSE,N,M);if(B&&D!=="get"&&D!=="head"){const ne=await A($);if(typeof ne=="number"&&isFinite(ne)&&(ie=ne,ne>de))throw he()}const Ne=B&&(k.isReadableStream($)||k.isStream($)),Qe=(ne,Re,Ke)=>gf(ne,wf,at=>{if(B&&at>de)throw ue=he();Re&&Re(at)},Ke);if(R&&D!=="get"&&D!=="head"&&(ge||Ne)){if(ie=ie??await P(De,$),ie!==0||Ne){let ne=new f(L,{method:"POST",body:$,duplex:"half"}),Re;if(k.isFormData($)&&(Re=ne.headers.get("content-type"))&&De.setContentType(Re),ne.body){const[Ke,at]=ge&&pf(ie,Ni(mf(ge)))||[];$=Qe(ne.body,Ke,at)}}}else if(Ne&&!x&&g&&D!=="get"&&D!=="head")$=Qe($);else if(Ne&&x&&!R&&D!=="get"&&D!=="head")throw new V("Stream request bodies are not supported by the current fetch implementation",V.ERR_NOT_SUPPORT,N,M);k.isString(fe)||(fe=fe?"include":"omit");const xn=x&&"credentials"in f.prototype;if(k.isFormData($)){const ne=De.getContentType();ne&&/^multipart\/form-data/i.test(ne)&&!/boundary=/i.test(ne)&&De.delete("content-type")}De.set("User-Agent","axios/"+Zl,!1);const ot=ve==null?ve:Object.assign(Object.create(null),ve);ot&&(delete ot.body,delete ot.headers,delete ot.method,delete ot.signal,delete ot.duplex,delete ot.credentials);const it=Object.assign(Object.create(null),ot,{signal:E,method:D.toUpperCase(),headers:mp(De.normalize()),body:$,duplex:"half",credentials:xn?fe:void 0});x&&(k.forEach(sv,(ne,Re)=>{it[Re]===void 0&&(it[Re]=ne)}),it.signal===void 0&&(it.signal=null),it.body===void 0&&(it.body=null)),Pe===0&&(it.redirect="manual",ot&&(ot.redirect="manual")),M=x&&new f(L,it);let mt=await(x?q(M,ot):q(L,it));const ur=pt.from(mt.headers);if(be){const ne=k.toFiniteNumber(ur.getContentLength());if(ne!=null&&ne>ye)throw new V("maxContentLength size of "+ye+" exceeded",V.ERR_BAD_RESPONSE,N,M)}const Tt=z&&(Ce==="stream"||Ce==="response");if(z&&mt.body&&(me||be||Tt&&oe)){const ne={};["status","statusText","headers"].forEach(Kt=>{ne[Kt]=mt[Kt]});const Re=k.toFiniteNumber(ur.getContentLength()),[Ke,at]=me&&pf(Re,Ni(mf(me),!0))||[];let gn=0;const cr=Kt=>{if(be&&(gn=Kt,gn>ye))throw new V("maxContentLength size of "+ye+" exceeded",V.ERR_BAD_RESPONSE,N,M);Ke&&Ke(Kt)};mt=new p(gf(mt.body,wf,cr,()=>{at&&at(),oe&&oe()}),ne)}Ce=Ce||"text";let et=await O[k.findKey(O,Ce)||"text"](mt,N);if(be&&!z&&!Tt){let ne;if(et!=null&&(typeof et.byteLength=="number"?ne=et.byteLength:typeof et.size=="number"?ne=et.size:typeof et=="string"&&(ne=typeof u=="function"?new u().encode(et).byteLength:et.length)),typeof ne=="number"&&ne>ye)throw new V("maxContentLength size of "+ye+" exceeded",V.ERR_BAD_RESPONSE,N,M)}return!Tt&&oe&&oe(),await new Promise((ne,Re)=>{Sp(ne,Re,{data:et,headers:pt.from(mt.headers),status:mt.status,statusText:mt.statusText,config:N,request:M})})}catch(ee){if(oe&&oe(),E&&E.aborted&&E.reason instanceof V){const ce=E.reason;throw ce.config=N,M&&(ce.request=M),ee!==ce&&Object.defineProperty(ce,"cause",{__proto__:null,value:ee,writable:!0,enumerable:!1,configurable:!0}),ce}if(ue)throw M&&!ue.request&&(ue.request=M),ue;if(ee instanceof V)throw M&&!ee.request&&(ee.request=M),ee;if(ee&&ee.name==="TypeError"&&/Load failed|fetch/i.test(ee.message)){const ce=new V("Network Error",V.ERR_NETWORK,N,M,ee&&ee.response);throw Object.defineProperty(ce,"cause",{__proto__:null,value:ee.cause||ee,writable:!0,enumerable:!1,configurable:!0}),ce}throw V.from(ee,ee&&ee.code,N,M,ee&&ee.response)}}},lv=new Map,Pp=r=>{let o=r&&r.env||{};const{fetch:i,Request:u,Response:c}=o,f=[u,c,i];let p=f.length,h=p,x,v,g=lv;for(;h--;)x=f[h],v=g.get(x),v===void 0&&g.set(x,v=h?new Map:av(o)),g=v;return v};Pp();const eu={http:h1,xhr:q1,fetch:{get:Pp}};k.forEach(eu,(r,o)=>{if(r){try{Object.defineProperty(r,"name",{__proto__:null,value:o})}catch{}Object.defineProperty(r,"adapterName",{__proto__:null,value:o})}});const Nf=r=>`- ${r}`,uv=r=>k.isFunction(r)||r===null||r===!1;function cv(r,o){r=k.isArray(r)?r:[r];const{length:i}=r;let u,c;const f={};for(let p=0;p<i;p++){u=r[p];let h;if(c=u,!uv(u)&&(c=eu[(h=String(u)).toLowerCase()],c===void 0))throw new V(`Unknown adapter '${h}'`);if(c&&(k.isFunction(c)||(c=c.get(o))))break;f[h||"#"+p]=c}if(!c){const p=Object.entries(f).map(([x,v])=>`adapter ${x} `+(v===!1?"is not supported by the environment":"is not available in the build"));let h=i?p.length>1?`since :
`+p.map(Nf).join(`
`):" "+Nf(p[0]):"as no adapter specified";throw new V("There is no suitable adapter to dispatch the request "+h,V.ERR_NOT_SUPPORT)}return c}const Tp={getAdapter:cv,adapters:eu};function Rl(r){if(r.cancelToken&&r.cancelToken.throwIfRequested(),r.signal&&r.signal.aborted)throw new Qs(null,r)}function _l(r){const o=k.toSafeFlatObject(r);return Rl(o),o.headers=pt.from(k.getSafeProp(o,"headers")),o.data=El.call(o,o.transformRequest),["post","put","patch"].indexOf(o.method)!==-1&&o.headers.setContentType("application/x-www-form-urlencoded",!1),Tp.getAdapter(o.adapter||Ys.adapter,o)(o).then(function(c){Rl(o),o.response=c;try{c.data=El.call(o,o.transformResponse,c)}finally{delete o.response}return c.headers=pt.from(c.headers),c},function(c){if(!jp(c)&&(Rl(o),c&&c.response)){o.response=c.response;try{c.response.data=El.call(o,o.transformResponse,c.response)}finally{delete o.response}c.response.headers=pt.from(c.response.headers)}return Promise.reject(c)})}const _i={};["object","boolean","number","function","string","symbol"].forEach((r,o)=>{_i[r]=function(u){return typeof u===r||"a"+(o<1?"n ":" ")+r}});const jf={};_i.transitional=function(o,i,u){function c(f,p){return"[Axios v"+Zl+"] Transitional option '"+f+"'"+p+(u?". "+u:"")}return(f,p,h)=>{if(o===!1)throw new V(c(p," has been removed"+(i?" in "+i:"")),V.ERR_DEPRECATED);return i&&!jf[p]&&(jf[p]=!0,console.warn(c(p," has been deprecated since v"+i+" and will be removed in the near future"))),o?o(f,p,h):!0}};_i.spelling=function(o){return(i,u)=>(console.warn(`${u} is likely a misspelling of ${o}`),!0)};function dv(r,o,i){if(typeof r!="object"||r===null)throw new V("options must be an object",V.ERR_BAD_OPTION_VALUE);const u=Object.keys(r);let c=u.length;for(;c-- >0;){const f=u[c],p=Object.prototype.hasOwnProperty.call(o,f)?o[f]:void 0;if(p){const h=r[f],x=h===void 0||p(h,f,r);if(x!==!0)throw new V("option "+f+" must be "+x,V.ERR_BAD_OPTION_VALUE);continue}if(i!==!0)throw new V("Unknown option "+f,V.ERR_BAD_OPTION)}}const yi={assertOptions:dv,validators:_i},ft=yi.validators;let or=class{constructor(o){this.defaults=o||{},this.interceptors={request:new df,response:new df}}async request(o,i){try{return await this._request(o,i)}catch(u){if(u instanceof Error)try{let c={};Error.captureStackTrace?Error.captureStackTrace(c):c=new Error;const f=c.stack;let p="";if(typeof f=="string"){const h=f.indexOf(`
`);p=h===-1?"":f.slice(h+1)}if(!u.stack)u.stack=p;else if(p){const h=p.indexOf(`
`),x=h===-1?-1:p.indexOf(`
`,h+1),v=x===-1?"":p.slice(x+1);String(u.stack).endsWith(v)||(u.stack+=`
`+p)}}catch{}throw u}}_request(o,i){typeof o=="string"?(i=i||{},i.url=o):i=o||{},i=lr(this.defaults,i);const{transitional:u,paramsSerializer:c,headers:f}=i;u!==void 0&&yi.assertOptions(u,{silentJSONParsing:ft.transitional(ft.boolean),forcedJSONParsing:ft.transitional(ft.boolean),clarifyTimeoutError:ft.transitional(ft.boolean),legacyInterceptorReqResOrdering:ft.transitional(ft.boolean),advertiseZstdAcceptEncoding:ft.transitional(ft.boolean),validateStatusUndefinedResolves:ft.transitional(ft.boolean)},!1),c!=null&&(k.isFunction(c)?i.paramsSerializer={serialize:c}:yi.assertOptions(c,{encode:ft.function,serialize:ft.function},!0)),i.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?i.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:i.allowAbsoluteUrls=!0),yi.assertOptions(i,{baseUrl:ft.spelling("baseURL"),withXsrfToken:ft.spelling("withXSRFToken")},!0),i.method=(k.getSafeProp(i,"method")||k.getSafeProp(this.defaults,"method")||"get").toLowerCase();let p=f&&k.merge(f.common,f[i.method]);f&&k.forEach(Np.concat("common"),O=>{delete f[O]}),i.headers=pt.concat(p,f);const h=[];let x=!0;this.interceptors.request.forEach(function(A){if(typeof A.runWhen=="function"&&A.runWhen(i)===!1)return;x=x&&A.synchronous;const P=i.transitional||Xl;P&&P.legacyInterceptorReqResOrdering?h.unshift(A.fulfilled,A.rejected):h.push(A.fulfilled,A.rejected)});const v=[];this.interceptors.response.forEach(function(A){v.push(A.fulfilled,A.rejected)});let g,w=0,R;if(!x){const O=[_l.bind(this),void 0];for(O.unshift(...h),O.push(...v),R=O.length,g=Promise.resolve(i);w<R;)g=g.then(O[w++],O[w++]);return g}R=h.length;let z=i;for(;w<R;){const O=h[w++],A=h[w++];try{z=O?O(z):z}catch(P){if(!A){g=Promise.reject(P);break}try{const N=A.call(this,P);k.isThenable(N)&&(g=Promise.resolve(N).then(()=>_l.call(this,z)))}catch(N){g=Promise.reject(N)}break}}if(!g)try{g=_l.call(this,z)}catch(O){g=Promise.reject(O)}for(w=0,R=v.length;w<R;)g=g.then(v[w++],v[w++]);return g}getUri(o){o=lr(this.defaults,o);const i=Cp(o.baseURL,o.url,o.allowAbsoluteUrls,o);return vp(i,o.params,o.paramsSerializer)}};k.forEach(["delete","get","head","options"],function(o){or.prototype[o]=function(i,u){return this.request(lr(u||{},{method:o,url:i,data:u&&k.hasOwnProp(u,"data")?u.data:void 0}))}});k.forEach(["post","put","patch","query"],function(o){function i(u){return function(f,p,h){return this.request(lr(h||{},{method:o,headers:u?{"Content-Type":"multipart/form-data"}:{},url:f,data:p}))}}or.prototype[o]=i(),o!=="query"&&(or.prototype[o+"Form"]=i(!0))});let fv=class Op{constructor(o){if(typeof o!="function")throw new TypeError("executor must be a function.");let i;this.promise=new Promise(function(f){i=f});const u=this;this.promise.then(c=>{if(!u._listeners)return;let f=u._listeners.length;for(;f-- >0;)u._listeners[f](c);u._listeners=null}),this.promise.then=c=>{let f;const p=new Promise(h=>{u.subscribe(h),f=h}).then(c);return p.cancel=function(){u.unsubscribe(f)},p},o(function(f,p,h){u.reason||(u.reason=new Qs(f,p,h),i(u.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(o){if(this.reason){o(this.reason);return}this._listeners?this._listeners.push(o):this._listeners=[o]}unsubscribe(o){if(!this._listeners)return;const i=this._listeners.indexOf(o);i!==-1&&this._listeners.splice(i,1)}toAbortSignal(){const o=new AbortController,i=u=>{o.abort(u)};return this.subscribe(i),o.signal.unsubscribe=()=>this.unsubscribe(i),o.signal}static source(){let o;return{token:new Op(function(c){o=c}),cancel:o}}};function pv(r){return function(i){return r.apply(null,i)}}function mv(r){return k.isObject(r)&&r.isAxiosError===!0}const vi={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(vi).forEach(([r,o])=>{vi[o]===void 0&&(vi[o]=r)});function Lp(r){const o=new or(r),i=rp(or.prototype.request,o);return k.extend(i,or.prototype,o,{allOwnKeys:!0}),k.extend(i,o,null,{allOwnKeys:!0}),i.create=function(c){return Lp(lr(r,c))},i}const Ee=Lp(Ys);Ee.Axios=or;Ee.CanceledError=Qs;Ee.CancelToken=fv;Ee.isCancel=jp;Ee.VERSION=Zl;Ee.toFormData=Ri;Ee.AxiosError=V;Ee.Cancel=Ee.CanceledError;Ee.all=function(o){return Promise.all(o)};Ee.spread=pv;Ee.isAxiosError=mv;Ee.mergeConfig=lr;Ee.AxiosHeaders=pt;Ee.formToJSON=r=>kp(k.isHTMLForm(r)?new FormData(r):r);Ee.getAdapter=Tp.getAdapter;Ee.HttpStatusCode=vi;Ee.default=Ee;const{Axios:Wv,AxiosError:Bv,CanceledError:Hv,isCancel:Vv,CancelToken:qv,VERSION:Yv,all:Qv,Cancel:Kv,isAxiosError:Gv,spread:Xv,toFormData:Jv,AxiosHeaders:Zv,HttpStatusCode:ew,formToJSON:tw,getAdapter:nw,mergeConfig:rw,create:sw}=Ee;function hv(){const[r,o]=j.useState({companyName:"",ownerName:"",phone:"",email:"",location:"",address:"",requirements:""}),[i,u]=j.useState({}),[c,f]=j.useState(!1),p=g=>{const{name:w,value:R}=g.target;o(z=>({...z,[w]:R})),u(z=>({...z,[w]:""}))},h=()=>{const g={};return r.companyName.trim()||(g.companyName="Company name is required"),r.ownerName.trim()||(g.ownerName="Owner name is required"),r.phone.trim()?/^[0-9]{10}$/.test(r.phone)||(g.phone="Enter a valid 10 digit number"):g.phone="Phone number is required",r.email.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)||(g.email="Enter a valid email address"):g.email="Email address is required",r.location.trim()||(g.location="Location is required"),r.address.trim()||(g.address="Address is required"),r.requirements.trim()||(g.requirements="Requirements are required"),g},x=async g=>{var R,z;g.preventDefault();const w=h();if(Object.keys(w).length>0){u(w);return}try{(await Ee.post("https://admin-api.vatupcrm.in/api/demo-requests",r)).data.success&&f(!0)}catch(O){console.error("Demo request failed:",O),Ve(((z=(R=O.response)==null?void 0:R.data)==null?void 0:z.message)||"Failed to submit demo request. Please try again.","error")}},v=()=>{o({companyName:"",ownerName:"",phone:"",email:"",location:"",address:"",requirements:""}),u({}),f(!1)};return a.jsx("div",{className:`\r
        rounded-2xl\r
        border\r
        border-gray-200\r
        bg-white\r
        p-5\r
        sm:p-7\r
        shadow-[0_8px_30px_rgba(0,0,0,0.08)]\r
        md:p-8\r
        lg:p-9\r
      `,children:c?a.jsxs("div",{className:"flex min-h-[450px] sm:min-h-[550px] flex-col items-center justify-center text-center",children:[a.jsx("div",{className:"mb-5 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#d9faeb]",children:a.jsx(hi,{size:32,strokeWidth:2,className:"text-[#00c875]"})}),a.jsx("h2",{className:"text-[22px] sm:text-[26px] font-bold text-gray-900",children:"Demo Request Received!"}),a.jsx("p",{className:"mt-3 max-w-md text-[14px] sm:text-[16px] leading-6 sm:leading-7 text-gray-500",children:"Thank you for your interest in WhatsApp CRM. Our team will contact you shortly to schedule your demo."}),a.jsx("button",{type:"button",onClick:v,className:`\r
              mt-6\r
              rounded-full\r
              border-2\r
              border-[#00c875]\r
              px-6\r
              py-2.5\r
              text-[14px]\r
              sm:text-[15px]\r
              font-semibold\r
              text-[#00b968]\r
              transition\r
              hover:bg-[#eafff5]\r
            `,children:"Submit another request"})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"mb-6 sm:mb-7",children:[a.jsx("h2",{className:"text-[22px] sm:text-[26px] font-bold tracking-[-0.5px] text-gray-900",children:"Get a Demo"}),a.jsx("p",{className:"mt-1.5 sm:mt-2 text-[14px] sm:text-[15px] leading-6 text-gray-500",children:"Tell us about your team and we'll tailor a walkthrough specifically for your business."})]}),a.jsxs("form",{onSubmit:x,className:"space-y-4 sm:space-y-5",children:[a.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5",children:[a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Company Name"}),a.jsx("input",{type:"text",name:"companyName",value:r.companyName,onChange:p,placeholder:"ABC Technologies",className:`\r
                    h-11\r
                    sm:h-12\r
                    w-full\r
                    rounded-lg\r
                    border\r
                    border-gray-200\r
                    bg-white\r
                    px-3.5\r
                    sm:px-4\r
                    text-[15px]\r
                    sm:text-[16px]\r
                    text-gray-900\r
                    outline-none\r
                    transition-all\r
                    placeholder:text-gray-400\r
                    focus:border-[#00c875]\r
                    focus:ring-2\r
                    focus:ring-[#00c875]/20\r
                  `}),i.companyName&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.companyName})]}),a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Owner Name"}),a.jsx("input",{type:"text",name:"ownerName",value:r.ownerName,onChange:p,placeholder:"John Doe",className:`\r
                    h-11\r
                    sm:h-12\r
                    w-full\r
                    rounded-lg\r
                    border\r
                    border-gray-200\r
                    bg-white\r
                    px-3.5\r
                    sm:px-4\r
                    text-[15px]\r
                    sm:text-[16px]\r
                    text-gray-900\r
                    outline-none\r
                    transition-all\r
                    placeholder:text-gray-400\r
                    focus:border-[#00c875]\r
                    focus:ring-2\r
                    focus:ring-[#00c875]/20\r
                  `}),i.ownerName&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.ownerName})]})]}),a.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5",children:[a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Phone Number"}),a.jsx("input",{type:"tel",name:"phone",value:r.phone,onChange:p,maxLength:10,placeholder:"10 digit mobile number",className:`\r
                    h-11\r
                    sm:h-12\r
                    w-full\r
                    rounded-lg\r
                    border\r
                    border-gray-200\r
                    bg-white\r
                    px-3.5\r
                    sm:px-4\r
                    text-[15px]\r
                    sm:text-[16px]\r
                    text-gray-900\r
                    outline-none\r
                    transition-all\r
                    placeholder:text-gray-400\r
                    focus:border-[#00c875]\r
                    focus:ring-2\r
                    focus:ring-[#00c875]/20\r
                  `}),i.phone&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.phone})]}),a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Email Address"}),a.jsx("input",{type:"email",name:"email",value:r.email,onChange:p,placeholder:"company@gmail.com",className:`\r
                    h-11\r
                    sm:h-12\r
                    w-full\r
                    rounded-lg\r
                    border\r
                    border-gray-200\r
                    bg-white\r
                    px-3.5\r
                    sm:px-4\r
                    text-[15px]\r
                    sm:text-[16px]\r
                    text-gray-900\r
                    outline-none\r
                    transition-all\r
                    placeholder:text-gray-400\r
                    focus:border-[#00c875]\r
                    focus:ring-2\r
                    focus:ring-[#00c875]/20\r
                  `}),i.email&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.email})]})]}),a.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5",children:[a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Location"}),a.jsx("input",{type:"text",name:"location",value:r.location,onChange:p,placeholder:"Tirunelveli",className:`\r
                    h-11\r
                    sm:h-12\r
                    w-full\r
                    rounded-lg\r
                    border\r
                    border-gray-200\r
                    bg-white\r
                    px-3.5\r
                    sm:px-4\r
                    text-[15px]\r
                    sm:text-[16px]\r
                    text-gray-900\r
                    outline-none\r
                    transition-all\r
                    placeholder:text-gray-400\r
                    focus:border-[#00c875]\r
                    focus:ring-2\r
                    focus:ring-[#00c875]/20\r
                  `}),i.location&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.location})]}),a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Address"}),a.jsx("input",{type:"text",name:"address",value:r.address,onChange:p,placeholder:"Office address",className:`\r
                    h-11\r
                    sm:h-12\r
                    w-full\r
                    rounded-lg\r
                    border\r
                    border-gray-200\r
                    bg-white\r
                    px-3.5\r
                    sm:px-4\r
                    text-[15px]\r
                    sm:text-[16px]\r
                    text-gray-900\r
                    outline-none\r
                    transition-all\r
                    placeholder:text-gray-400\r
                    focus:border-[#00c875]\r
                    focus:ring-2\r
                    focus:ring-[#00c875]/20\r
                  `}),i.address&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.address})]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"mb-1.5 sm:mb-2 block text-[14px] sm:text-[15px] font-semibold text-gray-800",children:"Requirements"}),a.jsx("textarea",{name:"requirements",value:r.requirements,onChange:p,placeholder:"Tell us about your needs...",rows:4,className:`\r
                  min-h-[100px]\r
                  sm:min-h-[130px]\r
                  w-full\r
                  resize-none\r
                  rounded-lg\r
                  border\r
                  border-gray-200\r
                  bg-white\r
                  px-3.5\r
                  py-2.5\r
                  sm:px-4\r
                  sm:py-3\r
                  text-[15px]\r
                  sm:text-[16px]\r
                  leading-6\r
                  text-gray-900\r
                  outline-none\r
                  transition-all\r
                  placeholder:text-gray-400\r
                  focus:border-[#00c875]\r
                  focus:ring-2\r
                  focus:ring-[#00c875]/20\r
                `}),i.requirements&&a.jsx("p",{className:"mt-1.5 text-[13px] text-red-500",children:i.requirements})]}),a.jsx("button",{type:"submit",className:`\r
                mt-2\r
                flex\r
                h-[48px]\r
                sm:h-[52px]\r
                w-full\r
                items-center\r
                justify-center\r
                rounded-xl\r
                bg-[#00c875]\r
                text-[15px]\r
                sm:text-[16px]\r
                font-bold\r
                text-white\r
                shadow-[0_6px_18px_rgba(0,200,117,0.25)]\r
                transition-all\r
                duration-200\r
                hover:-translate-y-0.5\r
                hover:bg-[#00b968]\r
                hover:shadow-[0_9px_24px_rgba(0,200,117,0.35)]\r
                active:scale-[0.99]\r
              `,children:"Book a Demo"})]})]})})}const xv="https://drive.google.com/file/d/1Hn6pr3FxlYqYUyh9iSdz0UkRYHnYD2D_/view?usp=sharing";function gv(r){const o=r.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);return o?`https://drive.google.com/file/d/${o[1]}/preview`:r}const yv=gv(xv);function vv(){return a.jsxs("div",{className:"min-h-screen bg-[#f5f5f5]",children:[a.jsx(Is,{}),a.jsxs("main",{className:"px-4 py-8 sm:py-10 md:px-6 md:py-14 lg:py-16",children:[a.jsxs("div",{className:"mx-auto mb-10 sm:mb-12 max-w-5xl text-center",children:[a.jsx("p",{className:"mb-2 sm:mb-3 text-[18px] sm:text-[22px] font-bold text-[#00c875]",children:"Contact Us"}),a.jsx("h1",{className:`\r
              text-[24px]\r
              xs:text-[28px]\r
              sm:text-[34px]\r
              md:text-[40px]\r
              font-bold\r
              leading-tight\r
              tracking-tight\r
              text-gray-900\r
            `,children:"Tell us about your team and we'll be in touch."}),a.jsx("p",{className:`\r
              mx-auto\r
              mt-3\r
              sm:mt-4\r
              max-w-[650px]\r
              text-[14px]\r
              leading-6\r
              sm:leading-7\r
              text-gray-500\r
              md:text-[16px]\r
            `,children:"Get a personalized walkthrough and discover how WhatsApp CRM can help your team manage conversations, leads, and follow-ups."})]}),a.jsxs("div",{className:`\r
            mx-auto\r
            grid\r
            max-w-7xl\r
            grid-cols-1\r
            gap-6\r
            sm:gap-8\r
            lg:grid-cols-[1.05fr_0.95fr]\r
            lg:items-stretch\r
          `,children:[a.jsx(hv,{}),a.jsxs("div",{className:`\r
              flex\r
              flex-col\r
              rounded-2xl\r
              bg-gradient-to-br\r
              from-[#00c875]\r
              to-[#00ad69]\r
              p-5\r
              sm:p-7\r
              text-white\r
              shadow-[0_8px_30px_rgba(0,200,117,0.18)]\r
              md:p-8\r
              lg:p-9\r
            `,children:[a.jsxs("div",{children:[a.jsx("h2",{className:"text-[22px] sm:text-[26px] font-bold tracking-[-0.4px]",children:"See it in action"}),a.jsx("p",{className:"mt-2 sm:mt-3 max-w-[500px] text-[13px] sm:text-[14px] leading-6 text-white/90 md:text-[15px]",children:"Watch a quick walkthrough of how teams use WhatsApp CRM to manage leads, automate follow-ups, and keep everything in one place."})]}),a.jsx("div",{className:`\r
                relative\r
                mt-6\r
                sm:mt-7\r
                h-[200px]\r
                sm:h-[260px]\r
                md:h-[290px]\r
                lg:h-[310px]\r
                overflow-hidden\r
                rounded-2xl\r
                bg-gray-200\r
                shadow-lg\r
              `,children:a.jsx("iframe",{className:"absolute inset-0 h-full w-full",src:yv,title:"WhatsApp CRM demo video",frameBorder:"0",allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowFullScreen:!0})}),a.jsxs("div",{className:"mt-6 sm:mt-7 space-y-3.5 sm:space-y-4",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx(hi,{size:20,strokeWidth:2,className:"shrink-0 text-white"}),a.jsx("span",{className:"text-[13px] sm:text-[14px] font-medium md:text-[15px]",children:"Lead management & assignment"})]}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx(hi,{size:20,strokeWidth:2,className:"shrink-0 text-white"}),a.jsx("span",{className:"text-[13px] sm:text-[14px] font-medium md:text-[15px]",children:"Automated follow-ups & reminders"})]}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx(hi,{size:20,strokeWidth:2,className:"shrink-0 text-white"}),a.jsx("span",{className:"text-[13px] sm:text-[14px] font-medium md:text-[15px]",children:"Team collaboration & reporting"})]})]}),a.jsx("div",{className:"mt-auto pt-6 sm:pt-7",children:a.jsx("div",{className:"rounded-xl bg-white/10 px-4 sm:px-5 py-3.5 sm:py-4 backdrop-blur-sm",children:a.jsx("p",{className:"text-[12px] sm:text-[13px] font-medium leading-5 text-white/95",children:"Everything your team needs to turn WhatsApp conversations into organized customer relationships."})})})]})]}),a.jsx("div",{className:`\r
            mx-auto\r
            mt-12\r
            max-w-7xl\r
            border-t\r
            border-gray-200\r
            pt-8\r
            sm:mt-14\r
            sm:pt-10\r
            md:mt-16\r
            md:pt-12\r
          `,children:a.jsxs("div",{className:`\r
              grid\r
              grid-cols-1\r
              gap-6\r
              sm:grid-cols-2\r
              sm:gap-8\r
              lg:grid-cols-[1.05fr_1fr_1fr_1fr]\r
              lg:items-start\r
              lg:gap-10\r
            `,children:[a.jsxs("div",{children:[a.jsxs("h2",{className:`\r
                  text-[22px]\r
                  font-bold\r
                  tracking-[-0.5px]\r
                  text-gray-900\r
                  sm:text-[24px]\r
                  md:text-[28px]\r
                `,children:["Contact"," ",a.jsx("span",{className:"text-[#00c875]",children:"Information"})]}),a.jsx("p",{className:"mt-2 sm:mt-3 max-w-[300px] text-[14px] sm:text-[15px] leading-6 text-gray-500",children:"Prefer to reach out directly? Here are our details."})]}),a.jsxs("div",{className:"flex items-start gap-4 sm:gap-5",children:[a.jsx("div",{className:`\r
                  flex\r
                  h-[50px]\r
                  w-[50px]\r
                  sm:h-[60px]\r
                  sm:w-[60px]\r
                  shrink-0\r
                  items-center\r
                  justify-center\r
                  rounded-full\r
                  bg-[#e9f9f1]\r
                  text-[#00c875]\r
                `,children:a.jsx(ep,{size:24,strokeWidth:2})}),a.jsxs("div",{children:[a.jsx("p",{className:`\r
                    text-[13px]\r
                    sm:text-[14px]\r
                    font-medium\r
                    uppercase\r
                    tracking-[0.3px]\r
                    text-gray-400\r
                  `,children:"Phone"}),a.jsx("p",{className:"mt-1 sm:mt-2 text-[15px] sm:text-[16px] font-semibold text-gray-900",children:"+91 90954 22237"}),a.jsx("p",{className:"mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500",children:"Available 24/7"})]})]}),a.jsxs("div",{className:"flex items-start gap-4 sm:gap-5",children:[a.jsx("div",{className:`\r
                  flex\r
                  h-[50px]\r
                  w-[50px]\r
                  sm:h-[60px]\r
                  sm:w-[60px]\r
                  shrink-0\r
                  items-center\r
                  justify-center\r
                  rounded-full\r
                  bg-[#e9f9f1]\r
                  text-[#00c875]\r
                `,children:a.jsx(Zf,{size:24,strokeWidth:2})}),a.jsxs("div",{children:[a.jsx("p",{className:`\r
                    text-[13px]\r
                    sm:text-[14px]\r
                    font-medium\r
                    uppercase\r
                    tracking-[0.3px]\r
                    text-gray-400\r
                  `,children:"Email"}),a.jsx("p",{className:"mt-1 sm:mt-2 break-all text-[15px] sm:text-[16px] font-semibold text-gray-900",children:"vatupvsoft@gmail.com"}),a.jsx("p",{className:"mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500",children:"Reply within 24 hours"})]})]}),a.jsxs("div",{className:"flex items-start gap-4 sm:gap-5",children:[a.jsx("div",{className:`\r
                  flex\r
                  h-[50px]\r
                  w-[50px]\r
                  sm:h-[60px]\r
                  sm:w-[60px]\r
                  shrink-0\r
                  items-center\r
                  justify-center\r
                  rounded-full\r
                  bg-[#e9f9f1]\r
                  text-[#00c875]\r
                `,children:a.jsx(eg,{size:24,strokeWidth:2})}),a.jsxs("div",{children:[a.jsx("p",{className:`\r
                    text-[13px]\r
                    sm:text-[14px]\r
                    font-medium\r
                    uppercase\r
                    tracking-[0.3px]\r
                    text-gray-400\r
                  `,children:"Office"}),a.jsxs("p",{className:`\r
                    mt-1\r
                    sm:mt-2\r
                    text-[14px]\r
                    sm:text-[16px]\r
                    font-semibold\r
                    leading-6\r
                    sm:leading-7\r
                    text-gray-900\r
                  `,children:["Vannarapettai, Tirunelveli,",a.jsx("br",{}),"Tamilnadu - 627003, India."]})]})]})]})})]}),a.jsx(Fs,{})]})}function wv({isOpen:r,onClose:o}){const[i,u]=j.useState({companyName:"",ownerName:"",phoneNumber:"",email:"",address:""}),[c,f]=j.useState(!1),[p,h]=j.useState(!1),[x,v]=j.useState(""),[g,w]=j.useState(!1),[R,z]=j.useState(!1),[O,A]=j.useState(""),[P,N]=j.useState(!1),[L,D]=j.useState(!1),[$,H]=j.useState(""),K=async fe=>{const{name:ve,value:ye}=fe.target;if(u(de=>({...de,[ve]:ye})),ve==="email"){h(!1),v(""),H(""),z(!1),A("");const de=ye.trim().toLowerCase();if(!de||!de.includes("@"))return;try{w(!0),(await Ee.get("https://admin-api.vatupcrm.in/api/razorpay/check-email",{params:{email:de}})).data.exists?v("This email ID is already registered."):v("")}catch(Pe){console.error("Email check failed:",Pe)}finally{w(!1)}}},Y=async()=>{var ve,ye;const fe=i.email.trim().toLowerCase();if(!fe){v("Please enter your email address.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fe)){v("Please enter a valid email address.");return}if(x!=="This email ID is already registered.")try{N(!0),v(""),H("");const de=await Ee.post("https://admin-api.vatupcrm.in/api/email-verification/send-otp",{email:fe});de.data.success?(z(!0),A("")):H(de.data.message||"Unable to send OTP.")}catch(de){console.error("Send OTP error:",de),H(((ye=(ve=de.response)==null?void 0:ve.data)==null?void 0:ye.message)||"Unable to send OTP. Please try again.")}finally{N(!1)}},me=async()=>{var ye,de,Pe,be;const fe=O.trim();if(!fe){H("Please enter the OTP.");return}if(!/^\d{6}$/.test(fe)){H("Please enter the 6-digit OTP.");return}const ve=i.email.trim().toLowerCase();if(!ve){H("Email address is required.");return}try{D(!0),H("");const B=await Ee.post("https://admin-api.vatupcrm.in/api/email-verification/verify-otp",{email:ve,otp:fe});(ye=B.data)!=null&&ye.success?(h(!0),z(!1),A(""),H(""),console.log("Email verified successfully.")):H(((de=B.data)==null?void 0:de.message)||"Invalid OTP. Please try again.")}catch(B){console.error("OTP verification error:",B),H(((be=(Pe=B.response)==null?void 0:Pe.data)==null?void 0:be.message)||"Unable to verify OTP. Please try again.")}finally{D(!1)}},ge=async()=>{await Y()},Ce=()=>{var fe;h(!1),z(!1),A(""),H(""),v(""),(fe=document.querySelector('input[name="email"]'))==null||fe.focus()},De=async()=>{if(!i.companyName||!i.ownerName||!i.phoneNumber||!i.email||!i.address){Ve("Please fill in all fields.","warning");return}if(x==="This email ID is already registered."){Ve("This email ID is already registered.","warning");return}if(!p){Ve("Please verify your email address before starting the free trial.","warning");return}try{f(!0);const fe=await fetch("https://admin-api.vatupcrm.in/api/public/trial-signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({companyName:i.companyName,ownerName:i.ownerName,phone:i.phoneNumber,email:i.email,address:i.address})}),ve=await fe.json();if(!fe.ok){Ve(ve.message||"Failed to start free trial.","error");return}Ve(ve.message||"Free trial started successfully. Login credentials have been sent to your email.","success"),u({companyName:"",ownerName:"",phoneNumber:"",email:"",address:""}),h(!1),v(""),z(!1),A(""),H(""),o()}catch(fe){console.error("Trial signup error:",fe),Ve("Unable to connect to the server. Please try again.","error")}finally{f(!1)}};return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:`fixed inset-0 z-[999] bg-black/30 transition-opacity duration-300 ${r?"pointer-events-auto opacity-100":"pointer-events-none opacity-0"}`,onClick:o}),a.jsxs("div",{className:`fixed right-0 top-0 z-[1000] h-screen w-full max-w-[390px] bg-white shadow-2xl transition-transform duration-500 ease-in-out ${r?"translate-x-0":"translate-x-full"}`,children:[a.jsx("div",{className:"border-b border-gray-300 px-4 pb-4 pt-6",children:a.jsxs("div",{className:"flex items-start justify-between",children:[a.jsxs("div",{children:[a.jsx("h2",{className:"text-[20px] font-semibold text-gray-900",children:"Complete Purchase"}),a.jsx("p",{className:"mt-1 text-[13px] text-gray-600",children:"Review your plan and proceed"})]}),a.jsx("button",{type:"button",onClick:o,className:"flex h-8 w-8 items-center justify-center text-[32px] font-light leading-none text-[#00c875] transition-transform duration-200 hover:scale-110",children:"×"})]})}),a.jsxs("div",{className:"h-[calc(100vh-100px)] overflow-y-auto px-4 pb-8",children:[a.jsx("div",{className:"border-b border-gray-200",children:a.jsx("div",{className:"flex h-12 items-end justify-center",children:a.jsxs("div",{className:"relative h-full w-[135px]",children:[a.jsx("div",{className:"flex h-full items-center justify-center",children:a.jsx("span",{className:"text-[11px] font-semibold tracking-wide text-[#00c875]",children:"PLAN & DETAILS"})}),a.jsx("div",{className:"absolute bottom-0 left-0 h-[2px] w-full bg-[#00c875]"})]})})}),a.jsxs("div",{className:"pt-6",children:[a.jsx("h3",{className:"mb-4 text-[14px] font-bold tracking-wide text-gray-800",children:"YOUR DETAILS"}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:"mb-2 block text-[15px] text-gray-700",children:"Company Name"}),a.jsx("input",{type:"text",name:"companyName",value:i.companyName,onChange:K,placeholder:"ABC Technologies",className:"h-[40px] w-full rounded-[8px] border border-gray-400 px-3 text-[14px] outline-none transition focus:border-[#00c875] focus:ring-1 focus:ring-[#00c875]"})]}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:"mb-2 block text-[15px] text-gray-700",children:"Owner Name"}),a.jsx("input",{type:"text",name:"ownerName",value:i.ownerName,onChange:K,placeholder:"John Smith",className:"h-[40px] w-full rounded-[8px] border border-gray-400 px-3 text-[14px] outline-none transition focus:border-[#00c875] focus:ring-1 focus:ring-[#00c875]"})]}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:"mb-2 block text-[15px] text-gray-700",children:"Phone Number"}),a.jsx("input",{type:"tel",name:"phoneNumber",value:i.phoneNumber,onChange:K,placeholder:"10 digit mobile number",className:"h-[40px] w-full rounded-[8px] border border-gray-400 px-3 text-[14px] outline-none transition focus:border-[#00c875] focus:ring-1 focus:ring-[#00c875]"})]}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:"mb-2 block text-[15px] text-gray-700",children:"Email Address"}),p?a.jsxs("div",{children:[a.jsxs("div",{className:"flex h-[40px] items-center justify-between rounded-[8px] border border-[#00c875] bg-green-50 px-3",children:[a.jsxs("div",{className:"flex min-w-0 items-center gap-2",children:[a.jsx("span",{className:"text-[16px] font-bold text-[#00c875]",children:"✓"}),a.jsx("span",{className:"truncate text-[14px] font-medium text-gray-800",children:i.email})]}),a.jsx("span",{className:"ml-2 shrink-0 text-[11px] font-semibold text-[#00c875]",children:"Verified"})]}),a.jsx("button",{type:"button",onClick:Ce,className:"mt-2 text-[11px] font-medium text-gray-500 underline hover:text-[#00c875]",children:"Change email"})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"relative",children:[a.jsx("input",{type:"email",name:"email",value:i.email,onChange:K,placeholder:"company@gmail.com",disabled:R,className:"h-[40px] w-full rounded-[8px] border border-gray-400 px-3 pr-[55px] text-[14px] outline-none transition focus:border-[#00c875] focus:ring-1 focus:ring-[#00c875] disabled:bg-gray-100 disabled:text-gray-500"}),!R&&a.jsx("button",{type:"button",onClick:Y,disabled:P||g||!!x,className:"absolute right-1 top-1/2 -translate-y-1/2 rounded-[5px] bg-[#00c875] px-2 py-1 text-[9px] font-semibold text-white transition hover:bg-[#00b86b] disabled:cursor-not-allowed disabled:bg-gray-400",children:P?"Sending...":"Verify"})]}),g&&a.jsx("p",{className:"mt-1 text-[12px] text-gray-500",children:"Checking email..."}),x&&a.jsx("p",{className:"mt-1 text-[12px] text-red-500",children:x}),R&&a.jsxs("div",{className:"mt-3 rounded-[8px] border border-gray-200 bg-gray-50 p-3",children:[a.jsx("p",{className:"mb-2 text-[12px] font-medium text-gray-700",children:"We sent a 6-digit OTP to your email."}),a.jsx("input",{type:"text",value:O,onChange:fe=>{const ve=fe.target.value.replace(/\D/g,"").substring(0,6);A(ve),H("")},placeholder:"Enter 6-digit OTP",inputMode:"numeric",maxLength:6,autoComplete:"one-time-code",className:"h-[40px] w-full rounded-[7px] border border-gray-300 bg-white px-3 text-center text-[16px] font-semibold tracking-[5px] outline-none placeholder:text-gray-400 placeholder:tracking-normal focus:border-[#00c875] focus:ring-1 focus:ring-[#00c875]"}),$&&a.jsx("p",{className:"mt-2 text-[12px] text-red-500",children:$}),a.jsx("button",{type:"button",onClick:me,disabled:L||O.length!==6,className:"mt-3 flex h-[38px] w-full items-center justify-center rounded-[6px] bg-[#00c875] text-[12px] font-semibold text-white transition hover:bg-[#00b86b] disabled:cursor-not-allowed disabled:bg-gray-400",children:L?"Verifying...":"Verify OTP"}),a.jsxs("div",{className:"mt-3 flex items-center justify-center gap-3",children:[a.jsx("button",{type:"button",onClick:ge,disabled:P,className:"text-[11px] font-medium text-[#00c875] hover:underline disabled:text-gray-400",children:P?"Sending...":"Resend OTP"}),a.jsx("span",{className:"text-gray-300",children:"|"}),a.jsx("button",{type:"button",onClick:Ce,className:"text-[11px] font-medium text-gray-500 hover:text-[#00c875] hover:underline",children:"Change email"})]})]})]})]}),a.jsxs("div",{className:"mb-6",children:[a.jsx("label",{className:"mb-2 block text-[15px] text-gray-700",children:"Address"}),a.jsx("textarea",{name:"address",value:i.address,onChange:K,placeholder:"Enter company address",rows:3,className:"w-full resize-none rounded-[8px] border border-gray-400 px-3 py-2 text-[14px] outline-none transition focus:border-[#00c875] focus:ring-1 focus:ring-[#00c875]"})]}),a.jsx("button",{type:"button",onClick:De,disabled:c,className:"mx-auto flex h-[40px] w-[225px] items-center justify-center rounded-[5px] bg-[#00c875] text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#00b86b] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70",children:c?"Processing...":"Request Free Trial ₹0 →"})]})]})]})]})}function bv({isOpen:r,onClose:o,selectedPlan:i}){var dr,Wn,qr,yn,vn,Xs,Yr,Qr;const[u,c]=j.useState(1),[f,p]=j.useState({companyName:"",ownerName:"",phone:"",email:"",address:""}),[h,x]=j.useState(!1),[v,g]=j.useState(""),[w,R]=j.useState(!1),[z,O]=j.useState(!1),[A,P]=j.useState(""),[N,L]=j.useState(!1),[D,$]=j.useState(!1),[H,K]=j.useState(""),[Y,me]=j.useState(null),[ge,Ce]=j.useState("upi"),[De,fe]=j.useState(""),[ve,ye]=j.useState(""),[de,Pe]=j.useState(""),[be,B]=j.useState(""),[te,q]=j.useState(""),[E,M]=j.useState(""),[oe,ie]=j.useState(!1);j.useEffect(()=>{r&&(c(1),me(null),x(!1),g(""),R(!1),O(!1),P(""),L(!1),$(!1),K(""),Ce("upi"),fe(""),ye(""),Pe(""),B(""),q(""),M(""),ie(!1),p({companyName:"",ownerName:"",phone:"",email:"",address:""}))},[r,i==null?void 0:i.name]),j.useEffect(()=>{const ae=we=>{we.key==="Escape"&&o()};return r&&document.addEventListener("keydown",ae),()=>{document.removeEventListener("keydown",ae)}},[r,o]);const ue=async ae=>{const{name:we,value:We}=ae.target;if(p(Fe=>({...Fe,[we]:We})),we==="email"){x(!1),g(""),K(""),O(!1),P("");const Fe=We.trim().toLowerCase();if(!Fe||!Fe.includes("@"))return;try{R(!0),(await Ee.get("https://admin-api.vatupcrm.in/api/razorpay/check-email",{params:{email:Fe}})).data.exists?g("This email ID is already registered."):g("")}catch(ht){console.error("Email check failed:",ht)}finally{R(!1)}}},he=async()=>{var we,We;const ae=f.email.trim().toLowerCase();if(!ae){g("Please enter your email address.");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ae)){g("Please enter a valid email address.");return}if(v!=="This email ID is already registered.")try{L(!0),g(""),K("");const Fe=await Ee.post("https://admin-api.vatupcrm.in/api/email-verification/send-otp",{email:ae});Fe.data.success?(O(!0),P("")):K(Fe.data.message||"Unable to send OTP.")}catch(Fe){console.error("Send OTP error:",Fe),K(((We=(we=Fe.response)==null?void 0:we.data)==null?void 0:We.message)||"Unable to send OTP. Please try again.")}finally{L(!1)}},ee=async()=>{var We,Fe,ht,tt;const ae=A.trim();if(!ae){K("Please enter the OTP.");return}if(!/^\d{6}$/.test(ae)){K("Please enter the 6-digit OTP.");return}const we=f.email.trim().toLowerCase();if(!we){K("Email address is required.");return}try{$(!0),K("");const nt=await Ee.post("https://admin-api.vatupcrm.in/api/email-verification/verify-otp",{email:we,otp:ae});(We=nt.data)!=null&&We.success?(x(!0),O(!1),P(""),K(""),console.log("Email verified successfully.")):K(((Fe=nt.data)==null?void 0:Fe.message)||"Invalid OTP. Please try again.")}catch(nt){console.error("OTP verification error:",nt),K(((tt=(ht=nt.response)==null?void 0:ht.data)==null?void 0:tt.message)||"Unable to verify OTP. Please try again.")}finally{$(!1)}},ce=async()=>{await he()},Ne=()=>{var ae;x(!1),O(!1),P(""),K(""),g(""),(ae=document.querySelector('input[name="email"]'))==null||ae.focus()},Qe=()=>{if(!f.companyName.trim()||!f.ownerName.trim()||!f.phone.trim()||!f.email.trim()||!f.address.trim()){Ve("Please complete all required details.","warning");return}if(v==="This email ID is already registered."){Ve("This email ID is already registered.","warning");return}if(!h){Ve("Please verify your email address before continuing.","warning");return}c(2)},xn=()=>new Promise(ae=>{if(window.Razorpay)return ae(!0);const we=document.querySelector('script[src*="checkout.razorpay.com"]');we&&we.remove();const We=document.createElement("script");We.src="https://checkout.razorpay.com/v1/checkout.js",We.onload=()=>ae(!0),We.onerror=()=>ae(!1),document.body.appendChild(We)}),ot=async()=>{var ae,we,We,Fe;try{if(!i){Ve("Please select a plan.","warning");return}if(!f.companyName.trim()||!f.ownerName.trim()||!f.phone.trim()||!f.email.trim()||!f.address.trim()){Ve("Please complete all required company details.","warning"),c(1);return}if(!h){Ve("Please verify your email address before making payment.","warning"),c(1);return}if(!await xn()||!window.Razorpay){Ve("Unable to load the payment gateway. Please disable ad blockers, check your internet connection and try again.","error");return}const tt={companyName:f.companyName.trim(),ownerName:f.ownerName.trim(),email:f.email.trim().toLowerCase(),phone:f.phone.trim(),address:f.address.trim()};console.log("Customer details:",tt);const nt={planId:i.id,planName:i.name,price:Tt};console.log("Selected plan:",nt);const Et={amount:Tt,tax:et,totalAmount:ne,paymentMethod:"RAZORPAY"};console.log("Payment amount:",Et),console.log("Creating Razorpay order...");const Bn=await Ee.post("https://admin-api.vatupcrm.in/api/razorpay/create-order",{amount:ne,receipt:`receipt_${Date.now()}`});if(console.log("Create order response:",Bn.data),!Bn.data.success){Ve(Bn.data.message||"Failed to create payment order.","error");return}const Hn=Bn.data.order;console.log("Razorpay order created:",Hn);const Js={key:"rzp_live_TZ447atlt4L83O",amount:Hn.amount,currency:Hn.currency,name:"WhatsApp CRM",description:`${i.name} Plan`,order_id:Hn.id,prefill:{name:tt.ownerName,email:tt.email,contact:tt.phone},handler:async function(Gt){var sn,Gr,wn,fr;try{console.log("Razorpay payment response:",Gt),console.log("Sending company details:",tt),console.log("Sending plan details:",nt),console.log("Sending payment details:",Et);const Be=await Ee.post("https://admin-api.vatupcrm.in/api/razorpay/verify-payment",{razorpay_order_id:Gt.razorpay_order_id,razorpay_payment_id:Gt.razorpay_payment_id,razorpay_signature:Gt.razorpay_signature,companyName:tt.companyName,ownerName:tt.ownerName,email:tt.email,phone:tt.phone,address:tt.address,planId:nt.planId,planName:nt.planName,amount:Et.amount,tax:Et.tax,totalAmount:Et.totalAmount,paymentMethod:Et.paymentMethod});console.log("Verify payment response:",Be.data),Be.data.success?(console.log("Payment verified successfully."),console.log("Company created:",Be.data.company),console.log("Subscription created:",Be.data.subscription),console.log("Payment saved:",Be.data.payment),me({company:Be.data.company,subscription:Be.data.subscription,payment:Be.data.payment})):Ve(Be.data.message||"Payment verification failed.","error")}catch(Be){console.error("Payment verification error:",((sn=Be.response)==null?void 0:sn.data)||Be.message),console.error("Payment verification status:",(Gr=Be.response)==null?void 0:Gr.status),Ve(((fr=(wn=Be.response)==null?void 0:wn.data)==null?void 0:fr.message)||"Payment was completed, but verification failed.","error")}},modal:{ondismiss:function(){console.log("Razorpay checkout was closed by the user.")}},theme:{color:"#00c875"}};console.log("Opening Razorpay Checkout...");const Kr=new window.Razorpay(Js);Kr.on("payment.failed",function(Gt){var sn;console.error("Razorpay payment failed:",Gt.error),Ve(((sn=Gt.error)==null?void 0:sn.description)||"Payment failed. Please try again.","error")}),Kr.open()}catch(ht){console.error("Razorpay payment error:",((ae=ht.response)==null?void 0:ae.data)||ht.message),console.error("Razorpay error status:",(we=ht.response)==null?void 0:we.status),Ve(((Fe=(We=ht.response)==null?void 0:We.data)==null?void 0:Fe.message)||"Unable to start Razorpay payment.","error")}},it=()=>{c(1)},mt=()=>{if(!E.trim()){Ve("Please enter a coupon code.","warning");return}ie(!0)},Tt=(()=>{if(!(i!=null&&i.price))return 0;const ae=Number(String(i.price).replace(/[^\d.]/g,""));return Number.isFinite(ae)?ae:0})(),et=Math.round(Tt*.18),ne=Tt+et,Re=ae=>`₹${Number(ae||0).toLocaleString("en-IN")}`,Ke=ae=>{Ce(ae)},at=ae=>{let we=ae.target.value.replace(/\D/g,"");we=we.substring(0,16),we=we.replace(/(.{4})/g,"$1 ").trim(),ye(we)},gn=ae=>{let we=ae.target.value.replace(/\D/g,"");we=we.substring(0,4),we.length>=3&&(we=`${we.substring(0,2)}/${we.substring(2)}`),Pe(we)},cr=((dr=Y==null?void 0:Y.company)==null?void 0:dr.companyId)||((Wn=Y==null?void 0:Y.company)==null?void 0:Wn.id)||"—",Kt=((qr=Y==null?void 0:Y.company)==null?void 0:qr.companyName)||f.companyName||"—",Ks=((vn=(yn=Y==null?void 0:Y.subscription)==null?void 0:yn.plan)==null?void 0:vn.planName)||((Xs=Y==null?void 0:Y.subscription)==null?void 0:Xs.planName)||(i==null?void 0:i.name)||"—",Gs=((Yr=Y==null?void 0:Y.payment)==null?void 0:Yr.totalAmount)??ne;return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:`
          fixed
          inset-0
          z-[999]
          bg-black/30
          transition-opacity
          duration-500
          ease-in-out
          ${r&&i?"pointer-events-auto opacity-100":"pointer-events-none opacity-0"}
        `,onClick:o}),a.jsx("aside",{className:`
          fixed
          right-0
          top-0
          z-[1000]
          flex
          h-screen
          w-full
          max-w-[390px]
          flex-col
          bg-white
          shadow-2xl
          transition-transform
          duration-500
          ease-[cubic-bezier(0.4,0,0.2,1)]
          ${r&&i?"translate-x-0":"translate-x-full"}
        `,children:Y?a.jsxs("div",{className:"flex h-full flex-col bg-white",children:[a.jsx("div",{className:"flex justify-end px-4 pt-5",children:a.jsx("button",{type:"button",onClick:o,className:`\r
                  flex\r
                  h-8\r
                  w-8\r
                  items-center\r
                  justify-center\r
                  text-[#00c875]\r
                  transition-transform\r
                  duration-200\r
                  hover:scale-110\r
                `,"aria-label":"Close",children:a.jsx(bi,{size:25,strokeWidth:2})})}),a.jsxs("div",{className:`\r
                flex\r
                flex-1\r
                flex-col\r
                items-center\r
                overflow-y-auto\r
                px-6\r
                pt-10\r
                text-center\r
              `,children:[a.jsx("div",{className:`\r
                  flex\r
                  h-[78px]\r
                  w-[78px]\r
                  items-center\r
                  justify-center\r
                  rounded-full\r
                  bg-[#00c875]/10\r
                `,children:a.jsx("div",{className:`\r
                    flex\r
                    h-[58px]\r
                    w-[58px]\r
                    items-center\r
                    justify-center\r
                    rounded-full\r
                    bg-[#00c875]\r
                  `,children:a.jsx(Fr,{size:32,strokeWidth:3,className:"text-white"})})}),a.jsx("h2",{className:`\r
                  mt-6\r
                  text-[24px]\r
                  font-bold\r
                  text-gray-900\r
                `,children:"Payment Successful!"}),a.jsx("p",{className:`\r
                  mt-2\r
                  max-w-[300px]\r
                  text-[14px]\r
                  leading-5\r
                  text-gray-500\r
                `,children:"Your company account has been created successfully."}),a.jsxs("div",{className:`\r
                  mt-8\r
                  w-full\r
                  rounded-[8px]\r
                  border\r
                  border-gray-300\r
                  bg-gray-50\r
                  p-4\r
                  text-left\r
                `,children:[a.jsx("h3",{className:`\r
                    mb-4\r
                    text-[14px]\r
                    font-bold\r
                    tracking-wide\r
                    text-gray-800\r
                  `,children:"ACCOUNT DETAILS"}),a.jsxs("div",{className:`\r
                    flex\r
                    items-center\r
                    justify-between\r
                    border-b\r
                    border-gray-200\r
                    py-3\r
                  `,children:[a.jsx("span",{className:`\r
                      text-[12px]\r
                      text-gray-500\r
                    `,children:"Company ID"}),a.jsx("span",{className:`\r
                      text-[13px]\r
                      font-semibold\r
                      text-gray-900\r
                    `,children:cr})]}),a.jsxs("div",{className:`\r
                    flex\r
                    items-center\r
                    justify-between\r
                    gap-4\r
                    border-b\r
                    border-gray-200\r
                    py-3\r
                  `,children:[a.jsx("span",{className:`\r
                      text-[12px]\r
                      text-gray-500\r
                    `,children:"Company"}),a.jsx("span",{className:`\r
                      text-right\r
                      text-[13px]\r
                      font-semibold\r
                      text-gray-900\r
                    `,children:Kt})]}),a.jsxs("div",{className:`\r
                    flex\r
                    items-center\r
                    justify-between\r
                    border-b\r
                    border-gray-200\r
                    py-3\r
                  `,children:[a.jsx("span",{className:`\r
                      text-[12px]\r
                      text-gray-500\r
                    `,children:"Plan"}),a.jsx("span",{className:`\r
                      text-[13px]\r
                      font-semibold\r
                      text-gray-900\r
                    `,children:Ks})]}),a.jsxs("div",{className:`\r
                    flex\r
                    items-center\r
                    justify-between\r
                    pt-3\r
                  `,children:[a.jsx("span",{className:`\r
                      text-[12px]\r
                      text-gray-500\r
                    `,children:"Amount Paid"}),a.jsx("span",{className:`\r
                      text-[14px]\r
                      font-bold\r
                      text-[#00c875]\r
                    `,children:Re(Gs)})]})]}),a.jsx("div",{className:`\r
                  mt-5\r
                  w-full\r
                  rounded-[8px]\r
                  border\r
                  border-green-200\r
                  bg-green-50\r
                  px-4\r
                  py-3\r
                  text-left\r
                `,children:a.jsx("p",{className:`\r
                    text-[12px]\r
                    leading-5\r
                    text-gray-600\r
                  `,children:"Your account is ready. Please check your email for your login credentials and account details."})})]}),a.jsx("div",{className:`\r
                shrink-0\r
                border-t\r
                border-gray-200\r
                bg-white\r
                px-4\r
                py-4\r
              `,children:a.jsxs("button",{type:"button",onClick:o,className:`\r
                  flex\r
                  h-[42px]\r
                  w-full\r
                  items-center\r
                  justify-center\r
                  gap-2\r
                  rounded-[5px]\r
                  bg-[#00c875]\r
                  text-[14px]\r
                  font-semibold\r
                  text-white\r
                  transition\r
                  hover:bg-[#00b968]\r
                `,children:["Continue",a.jsx(Ds,{size:17})]})})]}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:`\r
                shrink-0\r
                border-b\r
                border-gray-300\r
                px-4\r
                pb-4\r
                pt-6\r
              `,children:a.jsxs("div",{className:"flex items-start justify-between",children:[a.jsxs("div",{children:[a.jsx("h2",{className:`\r
                      text-[21px]\r
                      font-semibold\r
                      leading-tight\r
                      text-gray-900\r
                    `,children:"Complete Purchase"}),a.jsx("p",{className:`\r
                      mt-1\r
                      text-[14px]\r
                      text-gray-600\r
                    `,children:"Review your plan and proceed"})]}),a.jsx("button",{type:"button",onClick:o,className:`\r
                    flex\r
                    h-8\r
                    w-8\r
                    items-center\r
                    justify-center\r
                    text-[#00c875]\r
                    transition-transform\r
                    duration-200\r
                    hover:scale-110\r
                  `,"aria-label":"Close",children:a.jsx(bi,{size:25,strokeWidth:2})})]})}),a.jsx("div",{className:`\r
                shrink-0\r
                border-b\r
                border-gray-200\r
                px-4\r
              `,children:a.jsxs("div",{className:"flex h-12 items-end",children:[a.jsxs("div",{className:`
                    relative
                    flex
                    h-full
                    flex-1
                    items-center
                    justify-center
                    text-[13px]
                    font-bold
                    tracking-wide
                    ${u===1?"text-[#00c875]":"text-gray-900"}
                  `,children:["01 PLAN & DETAILS",u===1&&a.jsx("div",{className:`\r
                        absolute\r
                        bottom-0\r
                        left-0\r
                        h-[2px]\r
                        w-full\r
                        bg-[#00c875]\r
                      `})]}),a.jsxs("div",{className:`
                    relative
                    flex
                    h-full
                    flex-1
                    items-center
                    justify-center
                    text-[13px]
                    font-bold
                    tracking-wide
                    ${u===2?"text-[#00c875]":"text-gray-400"}
                  `,children:["02 PAYMENT",u===2&&a.jsx("div",{className:`\r
                        absolute\r
                        bottom-0\r
                        left-0\r
                        h-[2px]\r
                        w-full\r
                        bg-[#00c875]\r
                      `})]})]})}),a.jsxs("div",{className:`\r
                flex-1\r
                overflow-y-auto\r
                px-4\r
                pb-6\r
              `,children:[u===1&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:`\r
                      mt-5\r
                      rounded-[8px]\r
                      border\r
                      border-gray-400\r
                      bg-white\r
                      px-3\r
                      py-3\r
                    `,children:[a.jsx("div",{className:"mb-2",children:a.jsx("span",{className:`\r
                          inline-flex\r
                          rounded-[4px]\r
                          bg-[#00c875]\r
                          px-2\r
                          py-0.5\r
                          text-[10px]\r
                          font-semibold\r
                          text-white\r
                        `,children:"selected"})}),a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsxs("div",{children:[a.jsx("h3",{className:`\r
                            text-[16px]\r
                            font-bold\r
                            text-gray-900\r
                          `,children:i==null?void 0:i.name}),a.jsx("p",{className:`\r
                            mt-0.5\r
                            text-[11px]\r
                            font-medium\r
                            text-gray-500\r
                          `,children:"Billed yearly · GST applied at checkout"})]}),a.jsxs("div",{className:`\r
                          text-[16px]\r
                          font-semibold\r
                          text-gray-900\r
                        `,children:[i==null?void 0:i.price,"/year"]})]}),a.jsx("div",{className:`\r
                        my-3\r
                        border-t\r
                        border-dashed\r
                        border-gray-400\r
                      `}),a.jsx("div",{className:`\r
                        grid\r
                        grid-cols-2\r
                        gap-x-4\r
                        gap-y-2\r
                      `,children:(Qr=i==null?void 0:i.features)==null?void 0:Qr.map(ae=>a.jsxs("div",{className:`\r
                              flex\r
                              items-start\r
                              gap-1.5\r
                            `,children:[a.jsx(Fr,{size:15,strokeWidth:2.5,className:`\r
                                mt-[2px]\r
                                shrink-0\r
                                text-[#00c875]\r
                              `}),a.jsx("span",{className:`\r
                                text-[12px]\r
                                leading-4\r
                                text-gray-600\r
                              `,children:ae})]},ae))})]}),a.jsxs("div",{className:"pt-6",children:[a.jsx("h3",{className:`\r
                        mb-4\r
                        text-[15px]\r
                        font-bold\r
                        tracking-wide\r
                        text-gray-800\r
                      `,children:"YOUR DETAILS"}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:`\r
                          mb-2\r
                          block\r
                          text-[15px]\r
                          text-gray-700\r
                        `,children:"Company Name"}),a.jsx("input",{type:"text",name:"companyName",value:f.companyName,onChange:ue,placeholder:"ABC Technologies",className:`\r
                          h-[42px]\r
                          w-full\r
                          rounded-[8px]\r
                          border\r
                          border-gray-400\r
                          px-3\r
                          text-[15px]\r
                          outline-none\r
                          transition\r
                          placeholder:text-gray-400\r
                          focus:border-[#00c875]\r
                          focus:ring-1\r
                          focus:ring-[#00c875]\r
                        `})]}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:`\r
                          mb-2\r
                          block\r
                          text-[15px]\r
                          text-gray-700\r
                        `,children:"Owner Name"}),a.jsx("input",{type:"text",name:"ownerName",value:f.ownerName,onChange:ue,placeholder:"John Smith",className:`\r
                          h-[42px]\r
                          w-full\r
                          rounded-[8px]\r
                          border\r
                          border-gray-400\r
                          px-3\r
                          text-[15px]\r
                          outline-none\r
                          transition\r
                          placeholder:text-gray-400\r
                          focus:border-[#00c875]\r
                          focus:ring-1\r
                          focus:ring-[#00c875]\r
                        `})]}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:`\r
                          mb-2\r
                          block\r
                          text-[15px]\r
                          text-gray-700\r
                        `,children:"Phone Number"}),a.jsx("input",{type:"tel",name:"phone",value:f.phone,onChange:ue,placeholder:"10 digit mobile number",maxLength:10,className:`\r
                          h-[42px]\r
                          w-full\r
                          rounded-[8px]\r
                          border\r
                          border-gray-400\r
                          px-3\r
                          text-[15px]\r
                          outline-none\r
                          transition\r
                          placeholder:text-gray-400\r
                          focus:border-[#00c875]\r
                          focus:ring-1\r
                          focus:ring-[#00c875]\r
                        `})]}),a.jsxs("div",{className:"mb-4",children:[a.jsx("label",{className:`\r
                          mb-2\r
                          block\r
                          text-[15px]\r
                          text-gray-700\r
                        `,children:"Email Address"}),h?a.jsxs("div",{children:[a.jsxs("div",{className:`\r
                              flex\r
                              h-[42px]\r
                              items-center\r
                              justify-between\r
                              rounded-[8px]\r
                              border\r
                              border-[#00c875]\r
                              bg-green-50\r
                              px-3\r
                            `,children:[a.jsxs("div",{className:"flex min-w-0 items-center gap-2",children:[a.jsx(Fr,{size:17,strokeWidth:3,className:`\r
                                  shrink-0\r
                                  text-[#00c875]\r
                                `}),a.jsx("span",{className:`\r
                                  truncate\r
                                  text-[14px]\r
                                  font-medium\r
                                  text-gray-800\r
                                `,children:f.email})]}),a.jsx("span",{className:`\r
                                ml-2\r
                                shrink-0\r
                                text-[11px]\r
                                font-semibold\r
                                text-[#00c875]\r
                              `,children:"Verified"})]}),a.jsx("button",{type:"button",onClick:Ne,className:`\r
                              mt-2\r
                              text-[11px]\r
                              font-medium\r
                              text-gray-500\r
                              underline\r
                              hover:text-[#00c875]\r
                            `,children:"Change email"})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"relative",children:[a.jsx("input",{type:"email",name:"email",value:f.email,onChange:ue,placeholder:"company@gmail.com",disabled:z,className:`\r
                                h-[42px]\r
                                w-full\r
                                rounded-[8px]\r
                                border\r
                                border-gray-400\r
                                px-3\r
                                pr-[70px]\r
                                text-[15px]\r
                                outline-none\r
                                transition\r
                                placeholder:text-gray-400\r
                                focus:border-[#00c875]\r
                                focus:ring-1\r
                                focus:ring-[#00c875]\r
                                disabled:bg-gray-100\r
                                disabled:text-gray-500\r
                              `}),!z&&a.jsx("button",{type:"button",onClick:he,disabled:N||w||!!v,className:`\r
                                  absolute\r
                                  right-1\r
                                  top-1/2\r
                                  -translate-y-1/2\r
                                  rounded-[5px]\r
                                  bg-[#00c875]\r
                                  px-2.5\r
                                  py-1.5\r
                                  text-[10px]\r
                                  font-semibold\r
                                  text-white\r
                                  transition\r
                                  hover:bg-[#00b86b]\r
                                  disabled:cursor-not-allowed\r
                                  disabled:bg-gray-400\r
                                `,children:N?"Sending...":"Verify"})]}),w&&a.jsx("p",{className:`\r
                                mt-1\r
                                text-[12px]\r
                                text-gray-500\r
                              `,children:"Checking email..."}),v&&a.jsx("p",{className:`\r
                                mt-1\r
                                text-[12px]\r
                                text-red-500\r
                              `,children:v}),z&&a.jsxs("div",{className:`\r
                                mt-3\r
                                rounded-[8px]\r
                                border\r
                                border-gray-200\r
                                bg-gray-50\r
                                p-3\r
                              `,children:[a.jsx("p",{className:`\r
                                  mb-2\r
                                  text-[12px]\r
                                  font-medium\r
                                  text-gray-700\r
                                `,children:"We sent a 6-digit OTP to your email."}),a.jsx("input",{type:"text",value:A,onChange:ae=>{const we=ae.target.value.replace(/\D/g,"").substring(0,6);P(we),K("")},placeholder:"Enter 6-digit OTP",inputMode:"numeric",maxLength:6,autoComplete:"one-time-code",className:`\r
                                  h-[42px]\r
                                  w-full\r
                                  rounded-[7px]\r
                                  border\r
                                  border-gray-300\r
                                  bg-white\r
                                  px-3\r
                                  text-center\r
                                  text-[16px]\r
                                  font-semibold\r
                                  tracking-[5px]\r
                                  outline-none\r
                                  placeholder:text-gray-400\r
                                  placeholder:tracking-normal\r
                                  focus:border-[#00c875]\r
                                  focus:ring-1\r
                                  focus:ring-[#00c875]\r
                                `}),H&&a.jsx("p",{className:`\r
                                    mt-2\r
                                    text-[12px]\r
                                    text-red-500\r
                                  `,children:H}),a.jsx("button",{type:"button",onClick:ee,disabled:D||A.length!==6,className:`\r
                                  mt-3\r
                                  flex\r
                                  h-[38px]\r
                                  w-full\r
                                  items-center\r
                                  justify-center\r
                                  rounded-[6px]\r
                                  bg-[#00c875]\r
                                  text-[12px]\r
                                  font-semibold\r
                                  text-white\r
                                  transition\r
                                  hover:bg-[#00b86b]\r
                                  disabled:cursor-not-allowed\r
                                  disabled:bg-gray-400\r
                                `,children:D?"Verifying...":"Verify OTP"}),a.jsxs("div",{className:`\r
                                  mt-3\r
                                  flex\r
                                  items-center\r
                                  justify-center\r
                                  gap-3\r
                                `,children:[a.jsx("button",{type:"button",onClick:ce,disabled:N,className:`\r
                                    text-[11px]\r
                                    font-medium\r
                                    text-[#00c875]\r
                                    hover:underline\r
                                    disabled:text-gray-400\r
                                  `,children:N?"Sending...":"Resend OTP"}),a.jsx("span",{className:"text-gray-300",children:"|"}),a.jsx("button",{type:"button",onClick:Ne,className:`\r
                                    text-[11px]\r
                                    font-medium\r
                                    text-gray-500\r
                                    hover:text-[#00c875]\r
                                    hover:underline\r
                                  `,children:"Change email"})]})]})]})]}),a.jsxs("div",{className:"mb-6",children:[a.jsx("label",{className:`\r
                          mb-2\r
                          block\r
                          text-[15px]\r
                          text-gray-700\r
                        `,children:"Address"}),a.jsx("textarea",{name:"address",value:f.address,onChange:ue,placeholder:"Enter company address",rows:3,className:`\r
                          w-full\r
                          resize-none\r
                          rounded-[8px]\r
                          border\r
                          border-gray-400\r
                          px-3\r
                          py-2.5\r
                          text-[15px]\r
                          outline-none\r
                          transition\r
                          placeholder:text-gray-400\r
                          focus:border-[#00c875]\r
                          focus:ring-1\r
                          focus:ring-[#00c875]\r
                        `})]})]})]}),u===2&&a.jsxs("div",{className:"pt-6",children:[a.jsx("h3",{className:`\r
                      mb-5\r
                      px-2\r
                      text-[15px]\r
                      font-bold\r
                      tracking-[1.2px]\r
                      text-gray-800\r
                    `,children:"PAYMENT DETAILS"}),a.jsxs("div",{className:`
                      border-b
                      border-[#00c875]
                      ${ge==="upi"?"bg-gray-50":"bg-white"}
                    `,children:[a.jsxs("button",{type:"button",onClick:()=>Ke("upi"),className:`\r
                        flex\r
                        w-full\r
                        items-center\r
                        gap-3\r
                        px-3\r
                        py-4\r
                        text-left\r
                      `,children:[a.jsx("div",{className:`\r
                          flex\r
                          h-[17px]\r
                          w-[17px]\r
                          shrink-0\r
                          items-center\r
                          justify-center\r
                          rounded-full\r
                          border\r
                          border-[#00c875]\r
                        `,children:ge==="upi"&&a.jsx("div",{className:`\r
                              h-[9px]\r
                              w-[9px]\r
                              rounded-full\r
                              bg-[#00c875]\r
                            `})}),a.jsx("div",{className:`\r
                          flex\r
                          h-[32px]\r
                          w-[32px]\r
                          items-center\r
                          justify-center\r
                          rounded-[6px]\r
                          border\r
                          border-[#00c875]\r
                          text-[#00c875]\r
                        `,children:a.jsx(Eg,{size:18})}),a.jsxs("div",{className:"flex-1",children:[a.jsx("p",{className:`\r
                            text-[15px]\r
                            font-semibold\r
                            text-gray-800\r
                          `,children:"UPI"}),a.jsx("p",{className:`\r
                            mt-0.5\r
                            text-[12px]\r
                            text-gray-500\r
                          `,children:"Pay via UPI ID"})]}),a.jsx(ui,{size:17,className:`
                          text-gray-500
                          transition-transform
                          ${ge==="upi"?"rotate-180":""}
                        `})]}),ge==="upi"&&a.jsxs("div",{className:"px-3 pb-4",children:[a.jsx("label",{className:`\r
                            mb-2\r
                            block\r
                            text-[12px]\r
                            font-medium\r
                            text-gray-700\r
                          `,children:"Enter UPI ID"}),a.jsx("input",{type:"text",value:De,onChange:ae=>fe(ae.target.value),placeholder:"example@upi",className:`\r
                            h-[42px]\r
                            w-full\r
                            rounded-[7px]\r
                            border\r
                            border-gray-300\r
                            bg-white\r
                            px-3\r
                            text-[13px]\r
                            outline-none\r
                            placeholder:text-gray-400\r
                            focus:border-[#00c875]\r
                            focus:ring-1\r
                            focus:ring-[#00c875]\r
                          `}),a.jsx("p",{className:`\r
                            mt-2\r
                            text-[10px]\r
                            text-gray-500\r
                          `,children:"Enter your UPI ID to continue with UPI payment."})]})]}),a.jsxs("div",{className:`
                      border-b
                      border-[#00c875]
                      ${ge==="card"?"bg-gray-50":"bg-white"}
                    `,children:[a.jsxs("button",{type:"button",onClick:()=>Ke("card"),className:`\r
                        flex\r
                        w-full\r
                        items-center\r
                        gap-3\r
                        px-3\r
                        py-4\r
                        text-left\r
                      `,children:[a.jsx("div",{className:`\r
                          flex\r
                          h-[17px]\r
                          w-[17px]\r
                          shrink-0\r
                          items-center\r
                          justify-center\r
                          rounded-full\r
                          border\r
                          border-[#00c875]\r
                        `,children:ge==="card"&&a.jsx("div",{className:`\r
                              h-[9px]\r
                              w-[9px]\r
                              rounded-full\r
                              bg-[#00c875]\r
                            `})}),a.jsx("div",{className:`\r
                          flex\r
                          h-[32px]\r
                          w-[32px]\r
                          items-center\r
                          justify-center\r
                          rounded-[6px]\r
                          border\r
                          border-[#00c875]\r
                          text-[#00c875]\r
                        `,children:a.jsx(Xf,{size:18})}),a.jsxs("div",{className:"flex-1",children:[a.jsx("p",{className:`\r
                            text-[15px]\r
                            font-semibold\r
                            text-gray-800\r
                          `,children:"Credit / Debit Card"}),a.jsx("p",{className:`\r
                            mt-0.5\r
                            text-[12px]\r
                            text-gray-500\r
                          `,children:"Visa, Mastercard, Rupay"})]}),a.jsx(ui,{size:17,className:`
                          text-gray-500
                          transition-transform
                          ${ge==="card"?"rotate-180":""}
                        `})]}),ge==="card"&&a.jsxs("div",{className:"px-3 pb-4",children:[a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:`\r
                              mb-2\r
                              block\r
                              text-[12px]\r
                              font-medium\r
                              text-gray-700\r
                            `,children:"Card Number"}),a.jsx("input",{type:"text",value:ve,onChange:at,placeholder:"1234 5678 9012 3456",inputMode:"numeric",className:`\r
                              h-[42px]\r
                              w-full\r
                              rounded-[7px]\r
                              border\r
                              border-gray-300\r
                              bg-white\r
                              px-3\r
                              text-[13px]\r
                              outline-none\r
                              placeholder:text-gray-400\r
                              focus:border-[#00c875]\r
                              focus:ring-1\r
                              focus:ring-[#00c875]\r
                            `})]}),a.jsxs("div",{className:"flex gap-3",children:[a.jsxs("div",{className:"flex-1",children:[a.jsx("label",{className:`\r
                                mb-2\r
                                block\r
                                text-[12px]\r
                                font-medium\r
                                text-gray-700\r
                              `,children:"Expiry"}),a.jsx("input",{type:"text",value:de,onChange:gn,placeholder:"MM/YY",inputMode:"numeric",className:`\r
                                h-[42px]\r
                                w-full\r
                                rounded-[7px]\r
                                border\r
                                border-gray-300\r
                                bg-white\r
                                px-3\r
                                text-[13px]\r
                                outline-none\r
                                placeholder:text-gray-400\r
                                focus:border-[#00c875]\r
                                focus:ring-1\r
                                focus:ring-[#00c875]\r
                              `})]}),a.jsxs("div",{className:"flex-1",children:[a.jsx("label",{className:`\r
                                mb-2\r
                                block\r
                                text-[12px]\r
                                font-medium\r
                                text-gray-700\r
                              `,children:"CVV"}),a.jsx("input",{type:"password",value:be,onChange:ae=>B(ae.target.value.replace(/\D/g,"").substring(0,4)),placeholder:"CVV",inputMode:"numeric",className:`\r
                                h-[42px]\r
                                w-full\r
                                rounded-[7px]\r
                                border\r
                                border-gray-300\r
                                bg-white\r
                                px-3\r
                                text-[13px]\r
                                outline-none\r
                                placeholder:text-gray-400\r
                                focus:border-[#00c875]\r
                                focus:ring-1\r
                                focus:ring-[#00c875]\r
                              `})]})]}),a.jsx("p",{className:`\r
                            mt-2\r
                            text-[10px]\r
                            text-gray-500\r
                          `,children:"Your card details are securely handled by Razorpay."})]})]}),a.jsxs("div",{className:`
                      border-b
                      border-[#00c875]
                      ${ge==="netbanking"?"bg-gray-50":"bg-white"}
                    `,children:[a.jsxs("button",{type:"button",onClick:()=>Ke("netbanking"),className:`\r
                        flex\r
                        w-full\r
                        items-center\r
                        gap-3\r
                        px-3\r
                        py-4\r
                        text-left\r
                      `,children:[a.jsx("div",{className:`\r
                          flex\r
                          h-[17px]\r
                          w-[17px]\r
                          shrink-0\r
                          items-center\r
                          justify-center\r
                          rounded-full\r
                          border\r
                          border-[#00c875]\r
                        `,children:ge==="netbanking"&&a.jsx("div",{className:`\r
                              h-[9px]\r
                              w-[9px]\r
                              rounded-full\r
                              bg-[#00c875]\r
                            `})}),a.jsx("div",{className:`\r
                          flex\r
                          h-[32px]\r
                          w-[32px]\r
                          items-center\r
                          justify-center\r
                          rounded-[6px]\r
                          border\r
                          border-[#00c875]\r
                          text-[#00c875]\r
                        `,children:a.jsx(X0,{size:18})}),a.jsxs("div",{className:"flex-1",children:[a.jsx("p",{className:`\r
                            text-[15px]\r
                            font-semibold\r
                            text-gray-800\r
                          `,children:"Net Banking"}),a.jsx("p",{className:`\r
                            mt-0.5\r
                            text-[12px]\r
                            text-gray-500\r
                          `,children:"All major banks supported"})]}),a.jsx(ui,{size:17,className:`
                          text-gray-500
                          transition-transform
                          ${ge==="netbanking"?"rotate-180":""}
                        `})]}),ge==="netbanking"&&a.jsxs("div",{className:"px-3 pb-4",children:[a.jsx("label",{className:`\r
                            mb-2\r
                            block\r
                            text-[12px]\r
                            font-medium\r
                            text-gray-700\r
                          `,children:"Select your bank"}),a.jsxs("div",{className:"relative",children:[a.jsxs("select",{value:te,onChange:ae=>q(ae.target.value),className:`\r
                              h-[42px]\r
                              w-full\r
                              appearance-none\r
                              rounded-[7px]\r
                              border\r
                              border-gray-300\r
                              bg-white\r
                              px-3\r
                              pr-9\r
                              text-[13px]\r
                              text-gray-700\r
                              outline-none\r
                              focus:border-[#00c875]\r
                              focus:ring-1\r
                              focus:ring-[#00c875]\r
                            `,children:[a.jsx("option",{value:"",children:"Select your bank"}),a.jsx("option",{value:"sbi",children:"State Bank of India"}),a.jsx("option",{value:"hdfc",children:"HDFC Bank"}),a.jsx("option",{value:"icici",children:"ICICI Bank"}),a.jsx("option",{value:"axis",children:"Axis Bank"}),a.jsx("option",{value:"kotak",children:"Kotak Mahindra Bank"}),a.jsx("option",{value:"bob",children:"Bank of Baroda"}),a.jsx("option",{value:"pnb",children:"Punjab National Bank"}),a.jsx("option",{value:"canara",children:"Canara Bank"})]}),a.jsx(ui,{size:16,className:`\r
                              pointer-events-none\r
                              absolute\r
                              right-3\r
                              top-1/2\r
                              -translate-y-1/2\r
                              text-gray-500\r
                            `})]})]})]}),a.jsxs("div",{className:`\r
                      border-b\r
                      border-gray-200\r
                      px-3\r
                      py-5\r
                    `,children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx(Rg,{size:18,className:`\r
                          shrink-0\r
                          text-[#00c875]\r
                        `}),a.jsxs("div",{className:`\r
                          flex\r
                          flex-1\r
                          items-center\r
                          gap-2\r
                        `,children:[a.jsx("input",{type:"text",value:E,onChange:ae=>{M(ae.target.value),ie(!1)},placeholder:"Coupon Code",disabled:oe,className:`\r
                            h-[38px]\r
                            flex-1\r
                            border-none\r
                            bg-transparent\r
                            text-[13px]\r
                            outline-none\r
                            placeholder:text-gray-500\r
                            disabled:text-gray-600\r
                          `}),a.jsx("button",{type:"button",onClick:mt,className:`\r
                            rounded-[5px]\r
                            px-3\r
                            py-2\r
                            text-[13px]\r
                            font-bold\r
                            text-[#00c875]\r
                            transition\r
                            hover:bg-green-50\r
                          `,children:oe?"Applied":"Apply"})]})]}),oe&&a.jsx("p",{className:`\r
                          mt-2\r
                          pl-8\r
                          text-[10px]\r
                          font-medium\r
                          text-[#00c875]\r
                        `,children:"Coupon applied successfully."})]}),a.jsxs("div",{className:"px-2 pt-5",children:[a.jsxs("div",{className:`\r
                        flex\r
                        items-center\r
                        justify-between\r
                        py-2\r
                      `,children:[a.jsxs("span",{className:`\r
                          text-[12px]\r
                          text-gray-700\r
                        `,children:[i==null?void 0:i.name," Plan (yearly)"]}),a.jsx("span",{className:`\r
                          text-[12px]\r
                          font-medium\r
                          text-gray-900\r
                        `,children:Re(Tt)})]}),a.jsxs("div",{className:`\r
                        flex\r
                        items-center\r
                        justify-between\r
                        py-2\r
                      `,children:[a.jsx("span",{className:`\r
                          text-[12px]\r
                          text-gray-700\r
                        `,children:"Taxes & fees (18% GST)"}),a.jsx("span",{className:`\r
                          text-[12px]\r
                          font-medium\r
                          text-gray-900\r
                        `,children:Re(et)})]}),a.jsxs("div",{className:`\r
                        flex\r
                        items-center\r
                        justify-between\r
                        border-t\r
                        border-gray-300\r
                        py-2.5\r
                      `,children:[a.jsx("span",{className:`\r
                          text-[12px]\r
                          font-semibold\r
                          text-gray-700\r
                        `,children:"Total"}),a.jsx("span",{className:`\r
                          text-[13px]\r
                          font-semibold\r
                          text-gray-900\r
                        `,children:Re(ne)})]})]}),a.jsx("p",{className:`\r
                      mt-4\r
                      px-2\r
                      text-[10px]\r
                      leading-[1.5]\r
                      text-gray-500\r
                    `,children:"By completing payment, you agree to our Terms of Service and Privacy Policy. You can cancel your subscription at any time."})]})]}),a.jsxs("div",{className:`\r
                shrink-0\r
                border-t\r
                border-gray-200\r
                bg-white\r
                px-4\r
                py-4\r
              `,children:[u===1&&a.jsxs("div",{className:"flex gap-3",children:[a.jsx("button",{type:"button",onClick:o,className:`\r
                      h-[42px]\r
                      flex-1\r
                      rounded-[5px]\r
                      border\r
                      border-gray-300\r
                      bg-white\r
                      text-[14px]\r
                      font-semibold\r
                      text-[#00b968]\r
                      transition\r
                      hover:bg-gray-50\r
                    `,children:"Cancel"}),a.jsxs("button",{type:"button",onClick:Qe,className:`\r
                      flex\r
                      h-[42px]\r
                      flex-1\r
                      items-center\r
                      justify-center\r
                      gap-2\r
                      rounded-[5px]\r
                      bg-[#00c875]\r
                      text-[14px]\r
                      font-semibold\r
                      text-white\r
                      transition\r
                      hover:bg-[#00b968]\r
                    `,children:["Payment",a.jsx(Ds,{size:17})]})]}),u===2&&a.jsxs("div",{className:"flex gap-3",children:[a.jsxs("button",{type:"button",onClick:it,className:`\r
                      flex\r
                      h-[42px]\r
                      flex-1\r
                      items-center\r
                      justify-center\r
                      gap-2\r
                      rounded-[5px]\r
                      border\r
                      border-gray-300\r
                      bg-white\r
                      text-[14px]\r
                      font-semibold\r
                      text-[#00b968]\r
                      transition\r
                      hover:bg-gray-50\r
                    `,children:[a.jsx(N0,{size:16}),"Back"]}),a.jsxs("button",{type:"button",onClick:ot,className:`\r
                      flex\r
                      h-[42px]\r
                      flex-1\r
                      items-center\r
                      justify-center\r
                      gap-2\r
                      rounded-[5px]\r
                      bg-[#00c875]\r
                      text-[14px]\r
                      font-semibold\r
                      text-white\r
                      transition\r
                      hover:bg-[#00b968]\r
                    `,children:["Pay ",Re(ne),a.jsx(Ds,{size:17})]})]})]})]})})]})}function kv(){const r=Hf(),[o,i]=j.useState([]),[u,c]=j.useState(!0),[f,p]=j.useState(!1),[h,x]=j.useState(!1),[v,g]=j.useState(null);j.useEffect(()=>{(async()=>{try{c(!0);const A=await fetch("https://admin-api.vatupcrm.in/api/public/plans");if(!A.ok)throw new Error("Failed to fetch plans");const P=await A.json();i(P.plans||[])}catch(A){console.error("Failed to load plans:",A)}finally{c(!1)}})()},[]);const w=o.map(O=>{var me;const A=(me=O.planName)==null?void 0:me.toLowerCase();let P="normal",N="Get Started",L="/ month",D="Essential CRM tools to help you manage your WhatsApp conversations more efficiently.";(O.isTrial||A==="trial")&&(P="trial",N="Start Free Trial",L="Free trial",D="Try WhatsApp CRM and experience a simpler way to manage customer conversations."),A==="professional"&&(P="popular",D="Advanced tools for growing teams that manage more customer conversations."),A==="enterprise"&&(P="enterprise",N="Contact Us",L="",D="Powerful WhatsApp CRM solutions for larger organizations and teams.");const $=A!=="enterprise"&&!O.isTrial&&Number(O.price)>0,H=$?Number(O.price):0,K=$?`₹${Math.round(H/12).toLocaleString("en-IN")}`:null,Y=$?`₹${H.toLocaleString("en-IN")}`:null;return{...O,name:O.planName,price:A==="enterprise"?"Custom":O.isTrial||Number(O.price)===0?"₹0":`₹${Number(O.price).toLocaleString("en-IN")}`,monthlyPrice:K,yearlyPrice:Y,period:L,description:D,button:N,type:P,features:Array.isArray(O.features)?O.features:[]}}),R=w.some(O=>O.type==="enterprise"),z=w.length>0&&!R?[...w,{id:"enterprise-custom",name:"Enterprise",price:"Custom",period:"",description:"Powerful WhatsApp CRM solutions for larger organizations and teams.",button:"Contact Us",type:"enterprise",features:["Custom user and customer limits","Custom campaign and template limits","Higher Facebook, Instagram and website integration limits","Priority onboarding and support","Plan tailored to your business"]}]:w;return a.jsxs("section",{className:"w-full bg-[#f5f5f5] px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:py-24",children:[a.jsxs("div",{className:"mx-auto max-w-7xl",children:[a.jsxs("div",{className:"mb-12 sm:mb-20 text-center",children:[a.jsx("p",{className:`\r
              mb-3\r
              sm:mb-4\r
              text-[20px]\r
              sm:text-[24px]\r
              font-bold\r
              tracking-[-0.3px]\r
              text-[#00c875]\r
            `,children:"Choose Your Plan"}),a.jsx("h2",{className:`\r
              text-[28px]\r
              font-bold\r
              leading-[1.18]\r
              tracking-tight\r
              text-gray-900\r
              xs:text-[34px]\r
              sm:text-[44px]\r
              sm:leading-[1.15]\r
              sm:tracking-[-1px]\r
              md:text-[48px]\r
              lg:text-[52px]\r
            `,children:"Simple Plans for Every Team"}),a.jsx("p",{className:`\r
              mx-auto\r
              mt-4\r
              sm:mt-5\r
              max-w-[680px]\r
              text-[15px]\r
              leading-7\r
              text-gray-500\r
              sm:text-[17px]\r
              md:text-[18px]\r
            `,children:"Choose the plan that fits your team and start managing your WhatsApp conversations more efficiently."})]}),u?a.jsx("div",{className:"py-20 text-center text-gray-500",children:"Loading plans..."}):z.length===0?a.jsx("div",{className:"py-20 text-center text-gray-500",children:"No plans available at the moment."}):a.jsx("div",{className:`\r
              grid\r
              grid-cols-1\r
              gap-6\r
              sm:gap-8\r
              md:grid-cols-2\r
              lg:grid-cols-4\r
              lg:gap-6\r
              xl:gap-8\r
            `,children:z.map(O=>a.jsxs("div",{className:`
                  relative
                  flex
                  min-h-[470px]
                  flex-col
                  rounded-[20px]
                  bg-white
                  p-6
                  sm:p-8
                  shadow-[0_5px_18px_rgba(0,0,0,0.08)]
                  transition-all
                  duration-300
                  hover:-translate-y-1.5
                  hover:shadow-[0_15px_35px_rgba(0,0,0,0.12)]

                  ${O.type==="popular"?"border-2 border-[#ffbf00]":"border border-gray-200"}
                `,children:[O.type==="popular"&&a.jsx("div",{className:`\r
                      absolute\r
                      -top-[18px]\r
                      left-1/2\r
                      -translate-x-1/2\r
                      whitespace-nowrap\r
                      rounded-full\r
                      bg-[#ffbf00]\r
                      px-6\r
                      py-2\r
                      text-[12px]\r
                      font-bold\r
                      tracking-wide\r
                      text-gray-900\r
                      shadow-sm\r
                    `,children:"MOST POPULAR"}),a.jsx("h3",{className:`\r
                    mb-3\r
                    text-[22px]\r
                    sm:text-[24px]\r
                    font-bold\r
                    tracking-[-0.4px]\r
                    text-gray-900\r
                  `,children:O.name}),a.jsxs("div",{className:"mb-4 sm:mb-5 flex items-baseline gap-2",children:[a.jsx("span",{className:`
                      font-bold
                      tracking-[-0.8px]
                      text-gray-900

                      text-[30px] sm:text-[34px]
                    `,children:O.monthlyPrice||O.price}),O.period&&a.jsx("span",{className:`\r
                        text-[13px]\r
                        sm:text-[14px]\r
                        font-medium\r
                        text-gray-500\r
                      `,children:O.period})]}),O.yearlyPrice&&a.jsxs("p",{className:"-mt-3 mb-4 sm:-mt-4 sm:mb-5 text-[13px] sm:text-[14px] font-medium text-gray-500",children:["Pay ",O.yearlyPrice," yearly"]}),a.jsx("p",{className:`\r
                    mb-6\r
                    sm:mb-8\r
                    min-h-[64px]\r
                    sm:min-h-[78px]\r
                    text-[14px]\r
                    sm:text-[15px]\r
                    font-medium\r
                    leading-[1.65]\r
                    text-gray-500\r
                  `,children:O.description}),a.jsx("div",{className:"flex-1 space-y-3.5 sm:space-y-4",children:O.features.map((A,P)=>a.jsxs("div",{className:"flex items-start gap-3",children:[a.jsx(Fr,{size:19,strokeWidth:2.5,className:`\r
                          mt-[2px]\r
                          shrink-0\r
                          text-[#00c875]\r
                        `}),a.jsx("span",{className:`\r
                          text-[14px]\r
                          sm:text-[15px]\r
                          font-medium\r
                          leading-6\r
                          text-gray-600\r
                        `,children:A})]},`${O.id}-feature-${P}`))}),a.jsx("button",{type:"button",onClick:()=>{O.type==="trial"&&(g(O),p(!0)),O.type==="enterprise"&&r("/demo"),(O.type==="normal"||O.type==="popular")&&(g(O),x(!0))},className:`
                    mt-7
                    sm:mt-8
                    flex
                    h-[50px]
                    sm:h-[54px]
                    w-full
                    items-center
                    justify-center
                    rounded-[13px]
                    px-5
                    text-[15px]
                    sm:text-[16px]
                    font-semibold
                    transition-all
                    duration-200
                    hover:-translate-y-1
                    hover:shadow-lg

                    ${O.type==="popular"?"bg-[#ffbf00] text-gray-900 hover:bg-[#ffc62e]":"bg-[#00b968] text-white hover:bg-[#00a85f]"}
                  `,children:O.button})]},O.id))})]}),a.jsx(wv,{isOpen:f,onClose:()=>{p(!1),g(null)}}),a.jsx(bv,{isOpen:h,onClose:()=>{x(!1),g(null)},selectedPlan:v})]})}const Nv=[{question:"What is included in the Trial plan?",answer:"The Trial plan lets you experience the core WhatsApp CRM features, including WhatsApp conversations, a basic team inbox, lead management, and follow-up tracking."},{question:"Can I upgrade from Starter to Professional?",answer:"Yes. You can upgrade from the Starter plan to the Professional plan whenever your team needs more advanced CRM features, campaigns, reports, and customer segmentation."},{question:"Can I cancel my plan?",answer:"Yes. You can cancel your subscription at any time. Your access will continue according to the terms of your current billing period."},{question:"Can multiple team members use WhatsApp CRM?",answer:"Yes. WhatsApp CRM is designed for teams. You can add team members, assign conversations, manage leads, and collaborate through a shared inbox."},{question:"What is included in the Enterprise plan?",answer:"The Enterprise plan includes everything in Professional, plus advanced reports, more team members, custom workflows, priority support, and dedicated account support."},{question:"Do I need technical knowledge to get started?",answer:"No. WhatsApp CRM is designed to be simple to use. You can connect your WhatsApp number, organize your conversations, and start managing customers without advanced technical knowledge."}];function jv(){const[r,o]=j.useState(null),i=u=>{o(r===u?null:u)};return a.jsx("section",{className:"w-full bg-[#f5f5f5] px-4 py-10 sm:px-6 sm:py-12 md:py-14",children:a.jsxs("div",{className:"mx-auto max-w-4xl",children:[a.jsxs("div",{className:"mb-10 sm:mb-14 text-center",children:[a.jsx("p",{className:`\r
              mb-2\r
              sm:mb-3\r
              text-[20px]\r
              sm:text-[22px]\r
              font-bold\r
              tracking-[-0.2px]\r
              text-[#00c875]\r
            `,children:"FAQ"}),a.jsx("h2",{className:`\r
              text-[26px]\r
              font-bold\r
              leading-tight\r
              tracking-tight\r
              text-gray-900\r
              xs:text-[30px]\r
              sm:text-[36px]\r
              sm:tracking-[-0.8px]\r
              md:text-[40px]\r
            `,children:"Frequently Asked Questions"}),a.jsx("p",{className:`\r
              mx-auto\r
              mt-3\r
              sm:mt-4\r
              max-w-[600px]\r
              text-[14px]\r
              leading-6\r
              text-gray-500\r
              sm:text-[16px]\r
            `,children:"Find answers to the most common questions about WhatsApp CRM and our plans."})]}),a.jsx("div",{className:"space-y-3.5 sm:space-y-4",children:Nv.map((u,c)=>{const f=r===c;return a.jsxs("div",{className:`
                  overflow-hidden
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  shadow-[0_4px_12px_rgba(0,0,0,0.07)]
                  transition-all
                  duration-300
                  ${f?"border-[#b7efd5] shadow-[0_8px_20px_rgba(0,0,0,0.09)]":""}
                `,children:[a.jsxs("button",{type:"button",onClick:()=>i(c),className:`\r
                    flex\r
                    w-full\r
                    items-center\r
                    gap-3.5\r
                    px-5\r
                    py-4\r
                    text-left\r
                    transition-colors\r
                    duration-200\r
                    hover:bg-gray-50\r
                    sm:gap-5\r
                    sm:px-8\r
                    sm:py-6\r
                  `,children:[a.jsx("span",{className:`\r
                      flex\r
                      h-7\r
                      w-7\r
                      shrink-0\r
                      items-center\r
                      justify-center\r
                      rounded-full\r
                      bg-[#e6fff3]\r
                      text-[#00c875]\r
                    `,children:f?a.jsx(lg,{size:18,strokeWidth:2.4}):a.jsx(hg,{size:18,strokeWidth:2.4})}),a.jsx("span",{className:`
                      text-[15px]
                      font-semibold
                      leading-6
                      transition-colors
                      duration-200
                      sm:text-[17px]
                      ${f?"text-[#00b968]":"text-gray-900"}
                    `,children:u.question})]}),a.jsx("div",{className:`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${f?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}
                  `,children:a.jsx("div",{className:"overflow-hidden",children:a.jsx("div",{className:`\r
                        border-t\r
                        border-gray-100\r
                        px-5\r
                        pb-5\r
                        pt-4\r
                        sm:px-8\r
                        sm:pb-7\r
                        sm:pl-[78px]\r
                        sm:pt-5\r
                      `,children:a.jsx("p",{className:`\r
                          text-[14px]\r
                          font-medium\r
                          leading-7\r
                          text-gray-500\r
                          sm:text-[15px]\r
                        `,children:u.answer})})})})]},u.question)})})]})})}function Sv(){return a.jsxs("div",{className:"min-h-screen bg-white",children:[a.jsx(Is,{}),a.jsxs("main",{children:[a.jsx(kv,{}),a.jsx(jv,{})]}),a.jsx(Fs,{})]})}function Ev(){return a.jsx("section",{className:"relative w-full overflow-hidden bg-white",children:a.jsxs("div",{className:`\r
          mx-auto\r
          grid\r
          max-w-7xl\r
          grid-cols-1\r
          items-start\r
          gap-6\r
          px-4\r
          pt-6\r
          pb-8\r
          sm:px-6\r
          sm:pt-10\r
          lg:grid-cols-[54%_46%]\r
          lg:gap-0\r
          lg:px-6\r
          lg:pt-8\r
          lg:pb-4\r
        `,children:[a.jsxs("div",{className:"relative z-10 max-w-[700px] lg:pt-[35px]",children:[a.jsxs("h1",{className:`\r
              text-[34px]\r
              font-bold\r
              leading-[1.12]\r
              tracking-tight\r
              text-gray-950\r
              xs:text-[40px]\r
              sm:text-[54px]\r
              sm:leading-[1.08]\r
              sm:tracking-[-1.8px]\r
              lg:text-[66px]\r
              xl:text-[70px]\r
            `,children:[a.jsx("span",{className:"block sm:whitespace-nowrap mb-2 sm:mb-3",children:"Stop Losing Leads in"}),a.jsxs("span",{className:"block sm:whitespace-nowrap",children:[a.jsx("span",{className:"text-brand-green",children:"WhatsApp"})," ","Chaos"]})]}),a.jsx("p",{className:`\r
              mt-5\r
              max-w-[560px]\r
              text-[15px]\r
              leading-[1.65]\r
              text-gray-500\r
              sm:mt-8\r
              sm:text-[18px]\r
              sm:leading-[1.7]\r
            `,children:"One inbox for every conversation, lead, and follow-up — built for teams who live on WhatsApp."}),a.jsxs("div",{className:`\r
              mt-6\r
              flex\r
              flex-wrap\r
              items-center\r
              gap-3\r
              sm:mt-9\r
              sm:gap-4\r
            `,children:[a.jsxs("a",{href:"/demo",className:`\r
                inline-flex\r
                h-[48px]\r
                items-center\r
                gap-2\r
                rounded-[12px]\r
                bg-brand-green\r
                px-6\r
                text-[15px]\r
                font-semibold\r
                text-white\r
                shadow-lg\r
                shadow-brand-green/20\r
                transition-all\r
                duration-200\r
                hover:-translate-y-0.5\r
                hover:shadow-xl\r
                sm:h-[54px]\r
                sm:gap-2.5\r
                sm:rounded-[14px]\r
                sm:px-8\r
                sm:text-[17px]\r
                sm:hover:-translate-y-1\r
              `,children:[a.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M8 5v14l11-7z"})}),"Book a demo"]}),a.jsxs("a",{href:"/demo",className:`\r
                inline-flex\r
                h-[48px]\r
                items-center\r
                gap-2\r
                rounded-[12px]\r
                bg-brand-yellow\r
                px-6\r
                text-[15px]\r
                font-semibold\r
                text-gray-900\r
                shadow-lg\r
                shadow-brand-yellow/20\r
                transition-all\r
                duration-200\r
                hover:-translate-y-0.5\r
                hover:shadow-xl\r
                sm:h-[54px]\r
                sm:gap-2.5\r
                sm:rounded-[14px]\r
                sm:px-8\r
                sm:text-[17px]\r
                sm:hover:-translate-y-1\r
              `,children:["Get Started",a.jsx("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:a.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]})]})]}),a.jsx("div",{className:`\r
            relative\r
            flex\r
            w-full\r
            items-start\r
            justify-center\r
            lg:-mt-[35px]\r
            lg:justify-end\r
          `,children:a.jsx("img",{src:"/images/hero-woman.png",alt:"Team member replying to a WhatsApp lead",className:`\r
              h-auto\r
              w-[58%]\r
              max-w-[320px]\r
              object-contain\r
              sm:w-[60%]\r
              sm:max-w-[390px]\r
              lg:w-[82%]\r
              lg:max-w-[450px]\r
              xl:w-[80%]\r
            `})})]})})}function Cv(){return a.jsxs("section",{className:"relative min-h-[500px] w-full overflow-hidden bg-[#f5fbe9]",children:[a.jsxs("div",{className:"pointer-events-none absolute inset-0 overflow-hidden",children:[a.jsx("div",{className:`\r
            absolute\r
            inset-0\r
            bg-[radial-gradient(circle_at_12%_70%,rgba(126,205,91,0.22),transparent_42%),radial-gradient(circle_at_82%_35%,rgba(211,237,190,0.35),transparent_40%)]\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            -left-[310px]\r
            -top-[210px]\r
            h-[720px]\r
            w-[720px]\r
            rounded-full\r
            border-[90px]\r
            border-[#b7df9d]/45\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            -left-[390px]\r
            top-[50px]\r
            h-[650px]\r
            w-[650px]\r
            rounded-full\r
            border-[70px]\r
            border-[#8dcc72]/25\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            -left-[470px]\r
            top-[180px]\r
            h-[580px]\r
            w-[580px]\r
            rounded-full\r
            border-[2px]\r
            border-[#8fcf73]/30\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            bottom-0\r
            left-0\r
            h-[155px]\r
            w-[245px]\r
            opacity-30\r
            [background-image:radial-gradient(#73ad62_1.2px,transparent_1.2px)]\r
            [background-size:9px_9px]\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            -right-[260px]\r
            -top-[230px]\r
            h-[600px]\r
            w-[600px]\r
            rounded-full\r
            border\r
            border-[#b8dca4]/50\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            -right-[330px]\r
            -top-[120px]\r
            h-[620px]\r
            w-[620px]\r
            rounded-full\r
            border\r
            border-[#c9e4b8]/60\r
          `}),a.jsx("div",{className:`\r
            absolute\r
            right-0\r
            top-0\r
            h-[130px]\r
            w-[180px]\r
            opacity-20\r
            [background-image:radial-gradient(#75a966_1px,transparent_1px)]\r
            [background-size:9px_9px]\r
          `})]}),a.jsxs("div",{className:`\r
          relative\r
          z-10\r
          mx-auto\r
          grid\r
          min-h-[500px]\r
          max-w-7xl\r
          grid-cols-1\r
          items-center\r
          gap-6\r
          px-4\r
          py-8\r
          sm:px-8\r
          sm:py-10\r
          lg:grid-cols-[48%_52%]\r
          lg:gap-0\r
          lg:px-8\r
          lg:py-8\r
        `,children:[a.jsxs("div",{className:`\r
            relative\r
            z-20\r
            max-w-[650px]\r
            lg:pt-2\r
          `,children:[a.jsxs("h1",{className:`\r
              text-[32px]\r
              font-bold\r
              leading-[1.12]\r
              tracking-tight\r
              text-gray-950\r
              xs:text-[38px]\r
              sm:text-[46px]\r
              sm:leading-[1.08]\r
              sm:tracking-[-1.5px]\r
              lg:text-[52px]\r
              xl:text-[56px]\r
            `,children:[a.jsx("span",{className:"block sm:whitespace-nowrap",children:"Your WhatsApp Inbox,"}),a.jsxs("span",{className:"mt-2 sm:mt-4 block",children:["Finally"," ",a.jsx("span",{className:"text-brand-green",children:"Organized."})]})]}),a.jsx("p",{className:`\r
              mt-4\r
              max-w-[500px]\r
              text-[15px]\r
              leading-[1.6]\r
              text-gray-700\r
              sm:mt-7\r
              sm:text-[18px]\r
            `,children:"Automate follow-ups, assign leads instantly, and never lose a customer again."}),a.jsx("div",{className:"mt-6 sm:mt-8",children:a.jsxs("a",{href:"/demo",className:`\r
                inline-flex\r
                h-[48px]\r
                min-w-[150px]\r
                items-center\r
                justify-center\r
                gap-2.5\r
                rounded-[12px]\r
                bg-brand-yellow\r
                px-6\r
                text-[15px]\r
                font-semibold\r
                text-gray-950\r
                shadow-lg\r
                shadow-brand-yellow/20\r
                transition-all\r
                duration-200\r
                hover:-translate-y-0.5\r
                hover:bg-brand-yellow-dark\r
                hover:shadow-xl\r
                sm:h-[54px]\r
                sm:min-w-[168px]\r
                sm:gap-3\r
                sm:rounded-[15px]\r
                sm:px-8\r
                sm:text-[17px]\r
                sm:hover:-translate-y-1\r
              `,children:["Get Started",a.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[a.jsx("path",{d:"M5 12h14"}),a.jsx("path",{d:"m13 6 6 6-6 6"})]})]})})]}),a.jsxs("div",{className:`\r
            relative\r
            flex\r
            items-center\r
            justify-center\r
            lg:justify-end\r
          `,children:[a.jsx("div",{className:`\r
              absolute\r
              right-[5%]\r
              top-[15%]\r
              h-[260px]\r
              w-[260px]\r
              sm:h-[420px]\r
              sm:w-[420px]\r
              rounded-full\r
              bg-[#ccebb9]/50\r
              blur-3xl\r
            `}),a.jsx("div",{className:`\r
              absolute\r
              right-[15%]\r
              top-[25%]\r
              h-[180px]\r
              w-[180px]\r
              sm:h-[280px]\r
              sm:w-[280px]\r
              rounded-full\r
              bg-[#e1f3d4]/70\r
              blur-2xl\r
            `}),a.jsx("img",{src:"/images/whatsapp-inbox.png",alt:"WhatsApp CRM inbox",className:`\r
              relative\r
              z-10\r
              h-auto\r
              w-full\r
              max-w-[340px]\r
              sm:max-w-[480px]\r
              lg:max-w-[680px]\r
              object-contain\r
              drop-shadow-[0_15px_25px_rgba(0,0,0,0.08)]\r
              transition-transform\r
              duration-500\r
              hover:scale-[1.02]\r
            `})]})]})]})}function Rv(){return a.jsxs("section",{className:`\r
        relative\r
        min-h-[520px]\r
        w-full\r
        overflow-hidden\r
        bg-[#f3faee]\r
      `,children:[a.jsx("div",{className:`\r
          absolute\r
          inset-0\r
          bg-cover\r
          bg-center\r
          bg-no-repeat\r
        `,style:{backgroundImage:"url('/images/whatsapp-hero-bg.png')"}}),a.jsx("div",{className:`\r
          relative\r
          z-10\r
          flex\r
          min-h-[520px]\r
          w-full\r
          items-center\r
          px-4\r
          py-12\r
          sm:px-8\r
          lg:px-12\r
        `,children:a.jsxs("div",{className:`\r
            w-full\r
            max-w-[540px]\r
            lg:ml-6\r
            xl:ml-12\r
          `,children:[a.jsxs("h1",{className:`\r
              text-[32px]\r
              font-bold\r
              leading-[1.15]\r
              tracking-tight\r
              text-gray-950\r
              xs:text-[38px]\r
              sm:text-[48px]\r
              sm:leading-[1.12]\r
              sm:tracking-[-1.5px]\r
              md:text-[52px]\r
              lg:text-[54px]\r
              xl:text-[56px]\r
            `,children:[a.jsx("span",{className:"block sm:whitespace-nowrap",children:"One Inbox. Your Whole"}),a.jsx("span",{className:"block sm:whitespace-nowrap",children:"Team. Zero Confusion."})]}),a.jsx("p",{className:`\r
              mt-5\r
              max-w-[500px]\r
              text-[15px]\r
              leading-[1.6]\r
              text-gray-600\r
              sm:mt-6\r
              sm:text-[17px]\r
              md:text-[18px]\r
            `,children:"Trusted by 500+ businesses to manage leads, chats, and customer relationships in one place."}),a.jsxs("div",{className:`\r
              mt-6\r
              flex\r
              flex-wrap\r
              items-center\r
              gap-3\r
              sm:mt-7\r
              sm:gap-4\r
            `,children:[a.jsxs("a",{href:"/demo",className:`\r
                inline-flex\r
                h-[48px]\r
                items-center\r
                justify-center\r
                gap-2\r
                rounded-[12px]\r
                bg-brand-green\r
                px-6\r
                text-[15px]\r
                font-semibold\r
                text-white\r
                shadow-lg\r
                shadow-brand-green/20\r
                transition-all\r
                duration-200\r
                hover:-translate-y-0.5\r
                hover:bg-brand-green-dark\r
                hover:shadow-xl\r
                sm:h-[52px]\r
                sm:gap-2.5\r
                sm:rounded-[14px]\r
                sm:px-7\r
                sm:text-[16px]\r
                sm:hover:-translate-y-1\r
              `,children:[a.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M8 5v14l11-7z"})}),"Book a demo"]}),a.jsxs("a",{href:"/demo",className:`\r
                inline-flex\r
                h-[48px]\r
                items-center\r
                justify-center\r
                gap-2\r
                rounded-[12px]\r
                bg-brand-yellow\r
                px-6\r
                text-[15px]\r
                font-semibold\r
                text-gray-950\r
                shadow-lg\r
                shadow-brand-yellow/20\r
                transition-all\r
                duration-200\r
                hover:-translate-y-0.5\r
                hover:bg-brand-yellow-dark\r
                hover:shadow-xl\r
                sm:h-[52px]\r
                sm:gap-2.5\r
                sm:rounded-[14px]\r
                sm:px-7\r
                sm:text-[16px]\r
                sm:hover:-translate-y-1\r
              `,children:["Get Started",a.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M5 12h14"}),a.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]})]})})]})}const _v=5e3,Dr=[a.jsx(Ev,{},"hero"),a.jsx(Cv,{},"inbox"),a.jsx(Rv,{},"hero2")];function Pv(){const[r,o]=j.useState(0),[i,u]=j.useState(!1),c=j.useRef(null);j.useEffect(()=>{if(i)return;const h=setInterval(()=>{o(x=>x===Dr.length-1?0:x+1)},_v);return()=>clearInterval(h)},[i]);const f=h=>{c.current=h.touches[0].clientX,u(!0)},p=h=>{if(c.current!==null){const x=h.changedTouches[0].clientX-c.current;Math.abs(x)>40&&(x<0?o(v=>(v+1)%Dr.length):o(v=>(v-1+Dr.length)%Dr.length))}c.current=null,u(!1)};return a.jsxs("section",{className:"relative isolate overflow-hidden",onMouseEnter:()=>u(!0),onMouseLeave:()=>u(!1),onTouchStart:f,onTouchEnd:p,children:[a.jsx("div",{className:"relative min-h-[660px] sm:min-h-[620px] w-full lg:min-h-[600px]",children:Dr.map((h,x)=>a.jsx("div",{"aria-hidden":r!==x,className:`absolute inset-0 h-full w-full transition-opacity duration-700 ease-in-out ${r===x?"z-10 opacity-100":"z-0 opacity-0 pointer-events-none"}`,children:a.jsx("div",{className:"h-full [&>section]:flex [&>section]:h-full [&>section]:min-h-[660px] sm:[&>section]:min-h-[620px] [&>section]:items-center lg:[&>section]:min-h-[600px]",children:h})},x))}),a.jsx("div",{className:"absolute bottom-4 sm:bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2",children:Dr.map((h,x)=>a.jsx("button",{type:"button",onClick:()=>o(x),"aria-label":`Show slide ${x+1}`,className:`h-2.5 overflow-hidden rounded-full transition-all duration-300 ${r===x?"w-8 bg-brand-green-light":"w-2.5 bg-gray-300 hover:bg-gray-400"}`,children:r===x&&a.jsx("span",{className:`block h-full origin-left bg-brand-green ${i?"":"animate-[progress_5s_linear_forwards]"}`,style:{width:i?"100%":void 0}})},x))})]})}const Tv=[{title:"1. Information We Collect",blocks:[{type:"p",text:"We may collect the following types of information:"},{type:"h3",text:"a. Information You Provide Directly"},{type:"ul",items:["Name, email address, phone number, company details.","Login credentials and account details.","Business, GST and billing information.","Messages, contacts and communications managed through VatupCRM."]},{type:"h3",text:"b. Information Collected Automatically"},{type:"ul",items:["Device information (IP address, browser type, operating system).","Usage data (pages visited, features used, date and time of access).","Cookies and similar technologies for authentication and analytics."]},{type:"h3",text:"c. Information from Third Parties"},{type:"ul",items:["Data from integrations such as the WhatsApp Business Platform, Meta Business tools and email providers (only with your consent and authorisation)."]}]},{title:"2. How We Use Your Information",blocks:[{type:"p",text:"We use your information to:"},{type:"ul",items:["Provide, operate and improve VatupCRM services.","Create and manage accounts, onboarding and subscriptions.","Enable third-party integrations (for example, WhatsApp messaging).","Communicate with you regarding updates, support and service announcements.","Monitor and prevent fraudulent or unauthorised activities.","Comply with legal and regulatory obligations."]}]},{title:"3. Data Obtained via Meta / WhatsApp Business Platform",blocks:[{type:"p",text:"Through our integration with the WhatsApp Business Platform (Cloud API), we may receive and process WhatsApp user phone numbers, profile names, message content and message delivery or read status on behalf of the businesses using VatupCRM. This data is used solely to provide messaging, CRM and automation services to our business customers. Meta processes WhatsApp data under its own terms and privacy policy."},{type:"p",text:"We do not use data obtained through Meta's APIs for advertising or ad targeting, do not sell it, and do not use it to build user profiles for any purpose unrelated to providing the service. Data obtained through Meta's APIs is deleted or anonymised in accordance with the retention practices described in Section 7, or promptly upon a customer's request or account deauthorisation."}]},{title:"4. Sharing of Information",blocks:[{type:"p",text:"We do not sell your personal data. We may share your information with:"},{type:"ul",items:[{label:"Service Providers:",text:"infrastructure, hosting and database providers (including Render, Supabase and Hostinger), email delivery providers, and analytics providers. These providers are contractually restricted from using your data for any purpose other than providing services to us."},{label:"Third-Party Integrations:",text:"such as Meta and WhatsApp, only as required to provide the service you have authorised."},{label:"Legal Authorities:",text:"when required to comply with applicable law, legal process, or to enforce our terms, subject to the safeguards described in Section 5."}]}]},{title:"5. Government and Legal Requests",blocks:[{type:"p",text:"We review all requests from public authorities for user data to confirm they are legally valid before responding. We disclose only the minimum information necessary to satisfy a valid request, and we will challenge requests we believe are unlawful, overly broad or improperly issued through appropriate legal channels. We maintain internal records of such requests, our responses and the legal reasoning applied."}]},{title:"6. Data Security",blocks:[{type:"p",text:"We implement reasonable technical and organisational measures to safeguard your data, including encrypted connections, hashed passwords, encrypted storage of access tokens and role-based access controls. However, no system is completely secure, and we cannot guarantee absolute protection."}]},{title:"7. Data Retention",blocks:[{type:"ul",items:["We retain your personal data, including WhatsApp message and contact data, for as long as your account is active or as needed to provide our Services.","After your subscription ends or your account is terminated, we keep your data for 30 days so that you can export it. After that, it is securely deleted or anonymised, unless the law requires us to keep it longer.","You can request earlier deletion at any time, as described in Section 8."]}]},{title:"8. Your Rights and Data Deletion",blocks:[{type:"p",text:"Depending on your jurisdiction, including under India's Digital Personal Data Protection Act, 2023, you may have the right to:"},{type:"ul",items:["Access and obtain a copy of your personal data.","Correct inaccurate or incomplete information.","Request deletion of your personal data.","Restrict or object to the processing of your data.","Withdraw consent for optional data processing."]},{type:"p",label:"How to exercise these rights or request deletion:",text:"email vatupvsoft@gmail.com from your registered email address (or include your registered phone number), and tell us what you want done. We will confirm your request and complete it within 30 days, unless the law requires us to keep some data."},{type:"p",text:"If you are a contact of one of our business customers, please also contact that business directly, as it decides how your data is used."}]},{title:"9. Cookies and Tracking",blocks:[{type:"p",text:"We use cookies and similar technologies to:"},{type:"ul",items:["Keep you signed in and secure your session.","Monitor website performance.","Provide analytics for product improvement."]},{type:"p",text:"You can manage cookies through your browser settings."}]},{title:"10. International Data Transfers",blocks:[{type:"p",text:"Our service providers may store or process data on servers located outside India. If you access VatupCRM from outside India, your data may also be transferred to and processed in countries with different data protection laws. We take reasonable steps to ensure it remains protected."}]},{title:"11. Children's Privacy",blocks:[{type:"p",text:"Our Services are not directed to individuals under 18 years old. We do not knowingly collect data from children. If we become aware that we have, we will delete such information."}]},{title:"12. Changes to this Policy",blocks:[{type:"p",text:'We may update this Privacy Policy from time to time. For material changes, we will notify you by email at least 15 days before they take effect. Other changes take effect once posted on this page with a revised "Effective Date." If you continue to use the Services after the changes take effect, you accept the updated Policy.'}]},{title:"13. Contact Information",blocks:[{type:"p",text:"For any privacy-related questions or requests, please contact us:"},{type:"lines",lines:[{text:"VSoft Solutions IT Services"},{label:"Email:",text:"vatupvsoft@gmail.com",href:"mailto:vatupvsoft@gmail.com"},{label:"Phone:",text:"+91 9095422237",href:"tel:+919095422237"},{label:"Address:",text:"Vannarapettai, Tirunelveli, Tamil Nadu - 627003, India."}]}]}],Sf=({label:r,text:o})=>a.jsxs(a.Fragment,{children:[r&&a.jsx("span",{className:"font-semibold text-black",children:r}),r&&" ",o]}),Ov=({block:r,index:o,prev:i})=>{switch(r.type){case"h3":return a.jsx("h3",{className:"mb-2 mt-5 text-base font-semibold text-black",children:r.text});case"ul":{const u=i==="p"?"mt-3 ":"";return a.jsx("ul",{className:`${u}list-disc space-y-2 pl-6`,children:r.items.map((c,f)=>a.jsx("li",{children:typeof c=="string"?c:a.jsx(Sf,{label:c.label,text:c.text})},f))})}case"lines":return a.jsx("div",{className:"mt-4 space-y-1",children:r.lines.map((u,c)=>a.jsxs("p",{children:[u.label&&a.jsx("span",{className:"font-semibold text-black",children:u.label}),u.label&&" ",u.href?a.jsx("a",{href:u.href,className:"text-[#22b573] hover:underline",children:u.text}):u.text]},c))});default:return a.jsx("p",{className:o>0?"mt-4":void 0,children:a.jsx(Sf,{label:r.label,text:r.text})})}},Lv=()=>a.jsx("main",{className:"min-h-screen bg-[#f4f4f4] px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10",children:a.jsxs("div",{className:"mx-auto max-w-6xl",children:[a.jsxs("div",{className:"mb-12 text-center ",children:[a.jsx("p",{className:"mb-3 text-base font-semibold text-[#22b573]",children:"Privacy Policy"}),a.jsx("h1",{className:"text-3xl font-semibold tracking-tight text-black sm:text-4xl",children:"How we collect, use and protect your information."})]}),a.jsxs("div",{className:"space-y-9 text-[15px] leading-7 text-gray-700 sm:text-base",children:[a.jsxs("section",{children:[a.jsx("h2",{className:"mb-4 text-xl font-semibold text-black",children:"VatupCRM Privacy Policy"}),a.jsxs("p",{children:[a.jsx("span",{className:"font-semibold text-black",children:"Effective Date:"})," ","14 October 2026"]}),a.jsx("p",{className:"mt-1",children:"VSoft Solutions IT Services · https://www.thevsoft.com"}),a.jsx("p",{className:"mt-4",children:"This Privacy Policy explains how we collect, use, disclose and safeguard your information when you use VatupCRM. We are committed to protecting your personal data and respecting your privacy. It should be read together with our Terms and Conditions."})]}),Tv.map(r=>a.jsxs("section",{children:[a.jsx("h2",{className:"mb-4 text-xl font-semibold text-black",children:r.title}),r.blocks.map((o,i)=>a.jsx(Ov,{block:o,index:i,prev:i>0?r.blocks[i-1].type:null},i))]},r.title))]})]})}),Av=[{title:"1. Definitions",items:['"Company", "we", "us" means VSoft Solutions IT Services, the operator of VatupCRM.','"Website" means https://www.thevsoft.com and any other website or web application through which we offer VatupCRM.','"Services" means the CRM software, WhatsApp messaging features, integrations and related support provided by the Company.','"User", "You" or "Customer" means any individual or entity using our Services.','"Customer Data" means all data you or your users upload to or process through the Services, including the personal data of your contacts.','"Meta" means Meta Platforms, Inc. and its affiliates, which operate the WhatsApp Business Platform.']},{title:"2. Eligibility",paragraphs:["By using our Services, you represent and warrant that you are at least 18 years old and have the legal authority to enter into these Terms. If you accept on behalf of a business, you confirm that you are authorised to bind that business."]},{title:"3. Use of Services",items:["You agree to use our Services only for lawful purposes.","You must not use the Services in any way that may damage the Website, interfere with its availability, or involve unauthorised access.","Misuse of the platform for spam, fraud or illegal activities is strictly prohibited.","You must obtain valid opt-in consent from every contact before messaging them on WhatsApp, honour opt-out requests, and comply with the WhatsApp Business Terms of Service, the WhatsApp Business Messaging Policy and other applicable Meta policies.","You must not use the Services to send prohibited, misleading or restricted content under Meta's policies."],notes:[{label:"Important Notice:",text:"Violation of these usage terms may result in immediate suspension or termination of your account and legal action where applicable."}]},{title:"4. Accounts and Security",items:["To access certain features, you may be required to create an account. You must provide accurate and current information.","You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account, including that of users you add.","You must notify us promptly at [support email] if you suspect unauthorised use of your account.","The Company is not liable for unauthorised access due to your failure to secure your account."]},{title:"5. Subscription, Payments and Refunds",items:["Some Services require payment of subscription fees, as set out in your plan or proposal.","All fees are billed in advance and are non-refundable, unless otherwise specified in these Terms or in your plan or proposal.","WhatsApp conversation and message charges are set and billed by Meta, either directly to you or passed through to you as specified in your plan, and may change without notice.","Fees are exclusive of GST and other applicable taxes."],notes:[{label:"Pricing changes:",text:"The Company may change its pricing by giving you at least 15 days' written notice by email before the change takes effect. Customers who have already paid in advance keep their current price until the end of their current billing period. If you do not agree with the new pricing, you may cancel your subscription before the change takes effect."},{label:"Payment Policy:",text:"Subscription fees are processed based on your chosen billing cycle. Please ensure your payment information is up to date to avoid service interruptions. Overdue accounts may be suspended until dues are cleared."}]},{title:"6. Intellectual Property",items:["All content, trademarks, logos, designs and software provided on the Website and Services are owned by or licensed to VSoft Solutions IT Services.","You are granted a limited, non-exclusive, non-transferable licence to use the Services solely for your internal business purposes.","You may not copy, modify, distribute, resell or reverse-engineer any part of the Website or Services."]},{title:"7. Third-Party Integrations",items:["VatupCRM integrates with third-party services such as the WhatsApp Business Platform (Cloud API) provided by Meta, email providers and other applications.","Meta alone decides on business verification, template approvals, quality ratings, messaging limits, pricing and account restrictions. The Company is not responsible for the actions, terms, changes or failures of third-party services.","VatupCRM is not affiliated with, endorsed by or sponsored by WhatsApp or Meta."]},{title:"8. Data Privacy",items:["Your use of the Services is also governed by our Privacy Policy, available at [Privacy Policy URL].","You retain ownership of your Customer Data, but you grant the Company a licence to process it as necessary to provide the Services.","As between the parties, you are responsible for the personal data of your own contacts (including having a lawful basis and valid consent to process it), and the Company processes it on your instructions.","To provide the Services, Customer Data is processed by Meta (through the WhatsApp Business Platform) and by our other service providers, such as hosting and infrastructure providers. We take reasonable steps to ensure these providers protect the data.","You may export or request deletion of your Customer Data at any time by contacting [support email].","Each party will comply with the data protection laws that apply to it, including India's Digital Personal Data Protection Act, 2023, to the extent applicable."]},{title:"9. Limitation of Liability",items:['The Services are provided on an "as is" and "as available" basis.',"The Company makes no warranties or guarantees regarding uptime, message delivery, accuracy or performance.","To the maximum extent permitted by law, the Company is not liable for any indirect, incidental or consequential damages arising from your use of the Services, including loss of profit, revenue, business or data.","To the maximum extent permitted by law, the Company's total liability for all claims arising from your use of the Services will not exceed the fees you paid to the Company in the 3 months before the claim arose.","Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law.","You agree to indemnify the Company against third-party claims, losses and expenses arising from your content, your messaging practices (including messaging contacts without valid consent) or your breach of these Terms."]},{title:"10. Termination",items:["The Company may suspend or terminate your access to the Services if you violate these Terms, fail to pay, or if Meta restricts your WhatsApp account or our access to the API.","You may stop using the Services at any time by discontinuing use of the Website and cancelling your subscription. Cancellation takes effect at the end of your current billing period.","If the Company terminates your access without cause, we will refund the prepaid fees for the unused part of your billing period. No refund is due where we terminate or suspend because of your breach, non-payment, or a restriction imposed by Meta.","After termination, we will keep your Customer Data for [30] days so that you can export it, and then delete it, unless the law requires us to keep it longer. Further details are in the Privacy Policy."]},{title:"11. Force Majeure",paragraphs:["The Company is not liable for any delay or failure to perform caused by events beyond its reasonable control, including natural disasters, power or internet outages, government action, labour disputes, and outages or changes of third-party services such as Meta, cloud hosting or telecom providers."]},{title:"12. General Provisions",items:[{label:"Severability:",text:"If any part of these Terms is found to be unenforceable, the rest remains in effect."},{label:"Entire agreement:",text:"These Terms, together with the Privacy Policy and your plan or proposal, are the entire agreement between you and the Company about the Services. If your plan or proposal conflicts with these Terms, the plan or proposal prevails."},{label:"Assignment:",text:"You may not transfer your rights or obligations under these Terms without our written consent. The Company may assign these Terms in connection with a merger, acquisition or sale of its business."},{label:"No waiver:",text:"If the Company does not enforce a right, that does not mean it gives up that right."},{label:"Notices:",text:"The Company may give you notice by email to the address on your account or by posting on the Website. You may give notice to the Company by email to [support/legal email] or by post to the address in Section 14."}]},{title:"13. Governing Law and Jurisdiction",paragraphs:["These Terms are governed by and construed in accordance with the laws of India. Any disputes are subject to the exclusive jurisdiction of the courts located in Tirunelveli, Tamil Nadu, India."]},{title:"14. Changes to Terms",paragraphs:["The Company may update these Terms from time to time. For material changes, we will notify you by email at least 15 days before they take effect. Other changes take effect once posted on the Website. If you continue to use the Services after the changes take effect, you accept the revised Terms. If you do not agree, you may cancel your subscription before the changes take effect."]},{title:"15. Contact Information",paragraphs:["For any questions or concerns about these Terms, please contact us:"],lines:[{text:"VSoft Solutions IT Services"},{label:"Website:",text:"https://www.thevsoft.com"},{label:"Email:",text:"[support/legal email]"},{label:"Phone:",text:"[phone number]"},{label:"Address:",text:"Vannarapettai, Tirunelveli, Tamil Nadu - 627003, India."}]}],Pl=({label:r,text:o})=>a.jsxs(a.Fragment,{children:[r&&a.jsx("span",{className:"font-semibold text-black",children:r}),r&&" ",o]}),Mv=()=>a.jsx("main",{className:"min-h-screen bg-[#f4f4f4] px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10",children:a.jsxs("div",{className:"mx-auto max-w-6xl",children:[a.jsxs("div",{className:"mb-12 text-center",children:[a.jsx("p",{className:"mb-3 text-base font-semibold text-[#20b66b]",children:"Terms and Conditions"}),a.jsx("h1",{className:"text-3xl font-semibold tracking-tight text-black sm:text-4xl",children:"The rules and conditions for using VatupCRM."})]}),a.jsxs("div",{className:"space-y-9 text-[15px] leading-7 text-gray-700 sm:text-base",children:[a.jsxs("section",{children:[a.jsx("h2",{className:"mb-4 text-xl font-semibold text-black",children:"VatupCRM Terms and Conditions"}),a.jsx("p",{children:"VSoft Solutions IT Services · https://www.thevsoft.com"}),a.jsx("p",{className:"mt-4",children:'Welcome to VatupCRM. By accessing or using our Website, products or Services, you agree to comply with and be bound by these Terms and Conditions ("Terms"). Please read them carefully. If you do not agree, you must not use our Services.'})]}),Av.map(r=>{var o,i;return a.jsxs("section",{children:[a.jsx("h2",{className:"mb-4 text-xl font-semibold text-black",children:r.title}),(o=r.paragraphs)==null?void 0:o.map((u,c)=>a.jsx("p",{className:c>0?"mt-4":void 0,children:u},c)),r.items&&a.jsx("ul",{className:"list-disc space-y-2 pl-6",children:r.items.map((u,c)=>a.jsx("li",{children:typeof u=="string"?u:a.jsx(Pl,{label:u.label,text:u.text})},c))}),(i=r.notes)==null?void 0:i.map((u,c)=>a.jsx("p",{className:"mt-4",children:a.jsx(Pl,{label:u.label,text:u.text})},c)),r.lines&&a.jsx("div",{className:"mt-4 space-y-1",children:r.lines.map((u,c)=>a.jsx("p",{children:a.jsx(Pl,{label:u.label,text:u.text})},c))})]},r.title)})]})]})});function zv(){return a.jsxs(a.Fragment,{children:[a.jsx(Is,{}),a.jsxs("main",{children:[a.jsx(Pv,{}),a.jsx($g,{}),a.jsx(qg,{}),a.jsx(Qg,{}),a.jsx(Jg,{})]}),a.jsx(Fs,{})]})}function Dv(){const r=Ft();return a.jsx("div",{className:"page-transition",children:a.jsxs(zx,{location:r,children:[a.jsx(Ir,{path:"/",element:a.jsx(zv,{})}),a.jsx(Ir,{path:"/pricing",element:a.jsx(Sv,{})}),a.jsx(Ir,{path:"/demo",element:a.jsx(vv,{})}),a.jsx(Ir,{path:"/privacy-policy",element:a.jsxs(a.Fragment,{children:[a.jsx(Is,{}),a.jsx(Lv,{}),a.jsx(Fs,{})]})}),a.jsx(Ir,{path:"/terms-and-conditions",element:a.jsxs(a.Fragment,{children:[a.jsx(Is,{}),a.jsx(Mv,{}),a.jsx(Fs,{})]})})]})},r.pathname)}function Iv(){return a.jsxs(i0,{children:[a.jsx(ey,{}),a.jsx(Dv,{}),a.jsx(sy,{})]})}zh.createRoot(document.getElementById("root")).render(a.jsx(j.StrictMode,{children:a.jsx(Iv,{})}));
