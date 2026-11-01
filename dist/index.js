"use strict";var d=function(u,i){return function(){try{return i||u((i={exports:{}}).exports,i),i.exports}catch(v){throw (i=0, v)}};};var m=d(function(I,j){
var g=require('@stdlib/blas-base-dcopy/dist').ndarray,h=require('@stdlib/blas-ext-base-dxpy/dist').ndarray,c=5;function k(u,i,v,p,a,r,o,t){var n,e,f,q;if(u<=0)return r;if(a===0)return g(u,i,v,p,r,o,t);if(a===1)return h(u,i,v,p,r,o,t);if(n=p,e=t,v===1&&o===1){if(f=u%c,f>0)for(q=0;q<f;q++)r[e]=i[n]+a*r[e],n+=v,e+=o;if(u<c)return r;for(q=f;q<u;q+=c)r[e]=i[n]+a*r[e],r[e+1]=i[n+1]+a*r[e+1],r[e+2]=i[n+2]+a*r[e+2],r[e+3]=i[n+3]+a*r[e+3],r[e+4]=i[n+4]+a*r[e+4],n+=c,e+=c;return r}for(q=0;q<u;q++)r[e]=i[n]+a*r[e],n+=v,e+=o;return r}j.exports=k
});var R=d(function(J,x){
var l=require('@stdlib/strided-base-stride2offset/dist'),w=m();function z(u,i,v,p,a,r){return w(u,i,v,l(u,v),p,a,r,l(u,r))}x.exports=z
});var M=d(function(K,E){
var A=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),_=R(),B=m();A(_,"ndarray",B);E.exports=_
});var C=require("path").join,D=require('@stdlib/utils-try-require/dist'),F=require('@stdlib/assert-is-error/dist'),G=M(),s,O=D(C(__dirname,"./native.js"));F(O)?s=G:s=O;module.exports=s;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
