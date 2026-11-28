/* Phase 1: geographical identities over legacy gameplay slots. */
(function(root){
  'use strict';
  var H=root.Heirs;
  var slots=['hollowford','stonebridge','merrowport','highcrest'];
  var profiles={
    PT:{name:'Portugal',places:[
      ['pt-sacavem','Sacavém','Lisboa',38.79,-9.11],
      ['pt-sintra','Sintra','Lisboa',38.80,-9.39],
      ['pt-porto','Porto','Porto',41.15,-8.61],
      ['pt-lisboa','Lisboa','Lisboa',38.72,-9.14]]},
    ENG:{name:'England',places:[
      ['eng-castle-combe','Castle Combe','Wiltshire',51.49,-2.23],
      ['eng-canterbury','Canterbury','Kent',51.28,1.08],
      ['eng-bristol','Bristol','Bristol',51.45,-2.59],
      ['eng-london','London','Greater London',51.51,-0.13]]}
  };
  var original={};
  slots.forEach(function(k){original[k]={name:H.PLACES[k].name,text:H.PLACES[k].text};});
  var originalOrigin={};
  Object.keys(H.ORIGINS).forEach(function(k){originalOrigin[k]=H.ORIGINS[k].text;});
  function list(country){
    if(!Object.prototype.hasOwnProperty.call(profiles,country))return [];
    return profiles[country].places.map(function(p,i){return {id:p[0],name:p[1],region:p[2],lat:p[3],lon:p[4],slot:slots[i]};});
  }
  function resolve(country,id){return list(country).find(function(p){return p.id===id;})||null;}
  function normalize(g){
    if(!g||g.version!==1)return null;
    var p=resolve(g.country,g.birthplace);
    return p?{version:1,country:g.country,birthplace:p.id}:null;
  }
  var active=null;
  function activate(g){
    active=normalize(g);
    var ps=active?list(active.country):[];
    slots.forEach(function(k,i){
      H.PLACES[k].name=active?ps[i].name:original[k].name;
      H.PLACES[k].text=active?H.PLACES[k].kind+' in '+ps[i].region+'. Economic and travel rules use the original game model.':original[k].text;
    });
    Object.keys(H.ORIGINS).forEach(function(k){
      H.ORIGINS[k].text=active?originalOrigin[k].replace(/Hollowford|Stonebridge/g,'your starting settlement'):originalOrigin[k];
    });
    return active;
  }
  function countryName(g){return normalize(g)?profiles[g.country].name:'Aldermere';}
  function current(s){var g=normalize(s&&s.geography);return g?list(g.country).find(function(p){return p.slot===s.place;})||null:null;}
  function options(){return Object.keys(profiles).map(function(k){return {id:k,name:profiles[k].name};});}
  var priorNew=H.newGame;
  H.newGame=function(o){
    o=o||{};
    var g=o.daily?null:normalize(o.geography);
    activate(g);
    if(!g)return priorNew(o);
    var origin=H.ORIGINS[o.origin]?o.origin:'serf', O=H.ORIGINS[origin], old=O.place;
    O.place=resolve(g.country,g.birthplace).slot;
    try{var s=priorNew(o);s.geography=g;return s;}finally{O.place=old;}
  };
  H.geo={list:list,resolve:resolve,normalize:normalize,activate:activate,countryName:countryName,current:current,options:options};
})(typeof window!=='undefined'?window:globalThis);
