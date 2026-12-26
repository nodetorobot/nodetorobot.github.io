var o=globalThis.location?.origin,e=o&&o!=="null"&&!globalThis.process?.versions?.node?`${o}/`:import.meta.url.replace(/js\/core\/[^/]*$/,""),l=s=>new URL(s,e);export{l as a};
