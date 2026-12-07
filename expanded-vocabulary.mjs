export function createVocabularyLoader(url){
  let catalog;
  return async function loadVocabulary(){
    if(catalog)return catalog;
    const response=await fetch(url);
    if(!response.ok)throw new Error('Chưa tải được kho từ mở rộng.');
    const {levels,words:entries}=await response.json();
    const words=entries.map(([word,meaning,pos,cefr,example])=>({id:'dict-'+word,word,meaning,pos,cefr,example,custom:false}));
    catalog={words,levels,byId:new Map(words.map(word=>[word.id,word]))};
    return catalog;
  };
}

let browserLoader;
export function loadBrowserVocabulary(){
  browserLoader??=createVocabularyLoader(new URL('vocabulary-expanded.json?v=1',import.meta.url));
  return browserLoader();
}
