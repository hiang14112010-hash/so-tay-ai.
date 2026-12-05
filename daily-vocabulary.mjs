import {vocabulary} from './learning-data.mjs?v=2';
import {wordBank} from './vocabulary-bank.mjs?v=1';

const baseSize=1160;
const dailySize=3;
const dayLength=86400000;
const launchDay=Date.parse('2026-12-05T00:00:00Z')/dayLength;
const dictionary=wordBank.map(([word,meaning,pos,gloss])=>({
  id:'dict-'+word,word,meaning,pos,gloss,example:'',custom:false
}));
const byId=new Map(dictionary.map(word=>[word.id,word]));

export function vocabularyOn(date,reviews){
  const day=Date.parse(date+'T00:00:00Z')/dayLength;
  const previous=Math.min(dictionary.length,baseSize+Math.max(0,day-launchDay)*dailySize);
  const end=Math.min(dictionary.length,previous+(day>=launchDay?dailySize:0));
  const today=dictionary.slice(previous,end);
  const released=[...vocabulary,...dictionary.slice(0,end)];
  const releasedIds=new Set(released.map(word=>word.id));
  for(const id of reviews.keys()){
    if(!releasedIds.has(id)&&byId.has(id))released.push(byId.get(id));
  }
  return {
    words:released,
    today,
    spotlight:today.find(word=>!reviews.has(word.id))||today[0]||released[day%released.length]||released[0]
  };
}
