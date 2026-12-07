import {exercises} from './learning-data.mjs?v=2';
import {vocabularyOn} from './daily-vocabulary.mjs?v=2';
import {practiceChoices,practiceShort,practiceTrueFalse,grammarChoices,vocabularyChoices,readingPassages} from './practice-data.mjs?v=3';
import {addTestProgress,testNames,testPassword} from './test-accounts.mjs?v=4';
import {loadBrowserVocabulary} from './expanded-vocabulary.mjs?v=1';

const fresh=()=>({users:[],cards:[],reviews:[],awards:[],attempts:[],conversations:[]});
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
const field=(v,min,max,label)=>{if(typeof v!=='string'||v.trim().length<min||v.trim().length>max)throw fail(`${label} cần từ ${min} đến ${max} ký tự.`);return v.trim();};
const publicUser=({id,username,name,intro,guide,goal,publicRank,socialProvider,testSlot,online,sharedRank})=>({id,username,name,intro,guide,goal,publicRank,...(socialProvider?{socialProvider}:{}),...(testSlot?{testAccount:true}:{}),...(online?{online:true,sharedRank:!!sharedRank}:{})});
function shuffle(list){
  const shuffled=[...list];
  for(let i=shuffled.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
  }
  return shuffled;
}
const banks={exercise:[...exercises,...practiceChoices,...grammarChoices,...vocabularyChoices],grammar:grammarChoices,vocabulary:vocabularyChoices,short:practiceShort,'true-false':practiceTrueFalse};
const wordPracticeKinds=['recent','learned','review'];
const roundSize=20;
function nextRound(pool,count,previousIds,usedIds){
  const previous=new Set(previousIds);
  const used=new Set(usedIds??previousIds);
  const fresh=pool.filter(item=>!used.has(item.id));
  const repeated=pool.filter(item=>used.has(item.id));
  const selected=[...fresh.filter(item=>!previous.has(item.id)),...fresh.filter(item=>previous.has(item.id)),
    ...repeated.filter(item=>!previous.has(item.id)),...repeated.filter(item=>previous.has(item.id))].slice(0,count);
  const rotation=fresh.length<=count?selected.filter(item=>used.has(item.id)).map(item=>item.id):[...used,...selected.map(item=>item.id)];
  return {selected,rotation};
}
function wordQuestion(word,index,distractors,kind){
  const explanation=`${word.word}: ${word.meaning}. ${word.example||word.gloss||''}`.trim();
  const id=word.id,item='review:'+word.id;
  if(kind!=='review'&&index%3===2&&/^[a-z]{2,30}$/i.test(word.word)){
    return {id,item,type:'short',question:`Viết từ có nghĩa “${word.meaning}”. Gợi ý: bắt đầu bằng ${word.word[0].toUpperCase()}, có ${word.word.length} chữ cái.`,acceptedAnswers:[word.word],explanation};
  }
  const reverse=kind!=='review'&&index%3===1;
  const field=reverse?'word':'meaning';
  const alternatives=[...new Set(distractors.filter(other=>other.meaning!==word.meaning&&other.word!==word.word).map(other=>other[field]))].slice(0,3);
  const answer=word[field],options=shuffle([answer,...alternatives]);
  const question=reverse?`Chọn từ tiếng Anh có nghĩa “${word.meaning}”.`:`“${word.word}” có nghĩa là gì?`;
  return {id,item,question,options,correct:options.indexOf(answer),explanation};
}
const normalizeAnswer=text=>text.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").trim().replace(/[.!?]+$/,'').trim().replace(/\s+/g,' ');
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
const dayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'});
export const studyDay=(time,offset=0)=>dayFormat.format(time+offset*86400000);

// Same UI contract as the Node API, with browser-local storage only.
export function createLocalAPI({read,write,session,crypto=globalThis.crypto,now=()=>Date.now(),lock=fn=>fn(),socialIdentity=()=>null,loadExpansion}){
  const day=(offset=0,time=now())=>studyDay(time,offset);
  const passwordHash=async(password,salt)=>{const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:210000,hash:'SHA-256'},key,256)));};
  function uuid(){
    if(crypto.randomUUID)return crypto.randomUUID();
    const bytes=crypto.getRandomValues(new Uint8Array(16));
    bytes[6]=(bytes[6]&0x0f)|0x40;
    bytes[8]=(bytes[8]&0x3f)|0x80;
    const id=hex(bytes);
    return [id.slice(0,8),id.slice(8,12),id.slice(12,16),id.slice(16,20),id.slice(20)].join('-');
  }
  async function createProfile(username,name,password,created=now()){
    const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
    return {id:uuid(),username,name,salt,password:await passwordHash(password,salt),intro:false,guide:0,goal:10,publicRank:false,created};
  }
  async function installTestAccounts(state){
    const profiles=[],created=now();
    let added=0;
    for(const [index,name] of testNames.entries()){
      const testSlot=index+1;
      let profile=state.users.find(u=>u.testSlot===testSlot);
      if(!profile){
        const base='kiemthu.'+String(testSlot).padStart(2,'0');
        let username=base;
        for(let suffix=2;state.users.some(u=>u.username===username);suffix++){
          username=base+'-'+suffix;
        }
        profile=await createProfile(username,name,testPassword,created);
        Object.assign(profile,{testSlot,intro:true,guide:4,publicRank:true,goal:index<5?10:5});
        state.users.push(profile);
        addTestProgress(state,profile.id,index,offset=>day(offset,created));
        added++;
      }
      profiles.push({name:profile.name,username:profile.username});
    }
    if(added)await write(state);
    return {profiles,password:testPassword,added};
  }
  function progress(review,today){
    return {seen:!!review,level:review?.level||0,due:review?.due||today,isDue:!!review&&review.due<=today};
  }
  function deck(state,uid){
    const today=day(),reviews=new Map(state.reviews.filter(r=>r.userId===uid).map(r=>[r.wordId,r]));
    const catalog=vocabularyOn(today,reviews);
    const newIds=new Set(catalog.today.map(word=>word.id));
    const words=[...catalog.words,...state.cards.filter(card=>card.userId===uid)].map(word=>({
      ...word,...progress(reviews.get(word.id),today),...(newIds.has(word.id)?{newToday:true}:{})
    }));
    return {words,dailyWord:catalog.spotlight,dailyWords:catalog.spotlights};
  }
  function expansionReviews(state,uid,words){
    if(!loadExpansion)return [];
    const known=new Set(words.map(word=>word.id));
    return state.reviews.filter(review=>review.userId===uid&&review.wordId.startsWith('dict-')&&!known.has(review.wordId));
  }
  async function learnedExpansion(state,uid,words){
    const reviews=expansionReviews(state,uid,words);
    if(!reviews.length)return [];
    const {byId}=await loadExpansion();
    return reviews.flatMap(review=>{
      const word=byId.get(review.wordId);
      return word?[{...word,...progress(review,day())}]:[];
    });
  }
  function mark(state,uid,id,remembered){let r=state.reviews.find(x=>x.userId===uid&&x.wordId===id);if(!r){r={userId:uid,wordId:id,level:0};state.reviews.push(r);}r.level=remembered?Math.min(4,r.level+1):0;r.due=day(remembered?[0,1,3,7,14][r.level]:0);return r;}
  function award(state,uid,item){if(state.awards.some(a=>a.userId===uid&&a.item===item&&a.day===day()))return 0;state.awards.push({userId:uid,item,day:day(),xp:10});return 10;}
  function next(a){
    const question=a.questions[a.position];
    if(!question)return null;
    const {correct,acceptedAnswers,explanation,item,passageId,...safe}=question;
    const passage=a.passages?.find(text=>text.id===passageId)??a.passage;
    return {...safe,index:a.position+1,total:a.questions.length,...(passage?{passage}:{})};
  }
  let queue=Promise.resolve();
  async function execute(path,data,method){
    const state=await read()||fresh(),b=data||{};
    const url=new URL(path,'https://local.invalid/'),route=url.pathname.slice(1);
    const verb=method||(data?'POST':'GET');let user=state.users.find(u=>u.id===session.get());
    let result,dirty=false;
    if(route==='session')return {user:user?publicUser(user):null,aiConfigured:false,local:true};
    if(route==='install-test-accounts'&&verb==='POST')return installTestAccounts(state);
    if(route==='social-login'&&verb==='POST'){
      const identity=socialIdentity();
      if(!identity)throw fail('Cần xác thực bằng Google hoặc Facebook trước.',401);
      let found=state.users.find(profile=>profile.socialKey===identity.key);
      if(!found){
        const displayName=(identity.name||'').trim().slice(0,32);
        found={id:uuid(),username:'',name:displayName.length>=2?displayName:'Học viên',socialKey:identity.key,
          socialProvider:identity.provider,intro:false,guide:0,goal:10,publicRank:false,created:now()};
        state.users.push(found);
        await write(state);
      }
      session.set(found.id);
      return {user:publicUser(found)};
    }
    if((route==='register'||route==='login')&&verb==='POST'){
      const username=field(b.username,3,30,'Tên đăng nhập').toLowerCase();
      if(!/^[a-z0-9_.-]+$/.test(username))throw fail('Tên đăng nhập chỉ gồm chữ không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.');
      if(typeof b.password!=='string'||b.password.length<8||b.password.length>128)throw fail('Mật khẩu cần từ 8 đến 128 ký tự.');
      let found=state.users.find(u=>!u.socialKey&&u.username===username);
      if(route==='register'){
        if(found)throw fail('Tên đăng nhập này đã tồn tại trên trình duyệt này.');
        const name=field(b.name,2,32,'Tên hiển thị');
        found=await createProfile(username,name,b.password);
        state.users.push(found);await write(state);
      }else{
        if(!found)throw fail('Trình duyệt này chưa có hồ sơ với tên đăng nhập đó.',401);
        if(await passwordHash(b.password,found.salt)!==found.password)throw fail('Mật khẩu chưa đúng.',401);
      }
      session.set(found.id);return {user:publicUser(found)};
    }
    if(!user)throw fail('Vui lòng đăng nhập hồ sơ trên trình duyệt này.',401);
    const uid=user.id;
    if(route==='logout'){session.clear();return {ok:true};}
    if(route==='backup-for-migration'&&verb==='GET'){
      if(user.testSlot||!user.username)throw fail('Hồ sơ này không hỗ trợ chuyển tài khoản.');
      const own=key=>(state[key]??[]).filter(item=>item.userId===uid);
      return {
        profile:{intro:user.intro,guide:user.guide,goal:user.goal,publicRank:user.publicRank},
        cards:own('cards'),reviews:own('reviews'),awards:own('awards'),conversations:own('conversations')
      };
    }
    if(route==='profile'&&verb==='POST'){
      const goal=b.goal??user.goal,guide=b.guide??user.guide;
      if(![5,10,15].includes(goal)||!Number.isInteger(guide)||guide<0||guide>4||
        [b.publicRank,b.sharedRank,b.intro].some(value=>value!==undefined&&typeof value!=='boolean'))throw fail('Cài đặt không hợp lệ.');
      if(b.name!==undefined)user.name=field(b.name,2,32,'Tên hiển thị');
      user.goal=goal;user.guide=Math.max(guide,user.guide);user.intro=!!(b.intro||user.intro);
      if(b.publicRank!==undefined&&!user.testSlot)user.publicRank=b.publicRank;
      const sharedRank=b.publicRank===false?false:b.sharedRank;
      if(user.online&&sharedRank!==undefined)user.sharedRank=sharedRank;
      result={user:publicUser(user)};dirty=true;
    }else if(route==='conversations'&&verb==='GET'){
      return {conversations:(state.conversations??[]).filter(thread=>thread.userId===uid).sort((a,b)=>b.updated-a.updated)};
    }else if(route==='conversations'&&verb==='POST'){
      if(b.userId!==uid)throw fail('Hồ sơ trò chuyện đã thay đổi.',409);
      const id=field(b.id,36,36,'Mã cuộc trò chuyện');
      const turnId=field(b.turnId,36,36,'Mã tin nhắn');
      const question=field(b.question,1,6000,'Câu hỏi');
      const answer=field(b.answer,1,16000,'Câu trả lời');
      const conversations=state.conversations??=[];
      let thread=conversations.find(item=>item.id===id&&item.userId===uid);
      if(b.existing&&!thread)throw fail('Cuộc trò chuyện này đã bị xóa.',409);
      if(!thread){
        thread={id,userId:uid,title:question.replace(/\s+/g,' ').slice(0,64),updated:now(),messages:[]};
        conversations.push(thread);
      }
      if(thread.messages.some(message=>message.turnId===turnId))return {thread};
      const sources=Array.isArray(b.sources)?b.sources.slice(0,2).flatMap(source=>{
        try{
          const url=new URL(source.url);
          if(url.protocol!=='https:'||!['vi.wikipedia.org','en.wikipedia.org','en.wiktionary.org'].includes(url.host)||!url.pathname.startsWith('/wiki/'))return [];
          return [{url:url.href,title:field(source.title,1,240,'Tên nguồn')}];
        }catch{return [];}
      }):[];
      thread.messages.push({role:'user',content:question,turnId},{role:'assistant',content:answer,sources,note:String(b.note||'').slice(0,300)});
      thread.updated=now();
      result={thread};dirty=true;
    }else if(route==='conversations'&&verb==='DELETE'){
      if(b.userId!==uid)throw fail('Hồ sơ trò chuyện đã thay đổi.',409);
      state.conversations=(state.conversations??[]).filter(thread=>!(thread.id===b.id&&thread.userId===uid));
      result={ok:true};dirty=true;
    }else if(route==='words'&&verb==='GET'){
      const {words}=deck(state,uid);
      const updated=expansionReviews(state,uid,words).map(review=>({id:review.wordId,...progress(review,day())}));
      return {words,...(loadExpansion?{expansionReviews:updated}:{})};
    }
    else if(route==='words'&&verb==='POST'){
      const word=field(b.word,1,80,'Từ mới').toLowerCase(),meaning=field(b.meaning,1,200,'Nghĩa'),example=b.example?field(b.example,1,300,'Ví dụ'):'';
      if(deck(state,uid).words.some(w=>w.word.toLowerCase()===word))throw fail('Từ này đã có trong bộ thẻ của bạn.');
      if(loadExpansion&&(await loadExpansion()).byId.has('dict-'+word))throw fail('Từ này đã có trong bộ thẻ của bạn.');
      if(state.cards.filter(c=>c.userId===uid).length>=500)throw fail('Đã đạt giới hạn 500 thẻ cá nhân.');
      const id=uuid();state.cards.push({id,userId:uid,word,meaning,example,custom:true,pos:'Từ của bạn'});result={id};dirty=true;
    }else if(route.startsWith('words/')&&verb==='DELETE'){
      const id=route.split('/')[1];if(!state.cards.some(c=>c.id===id&&c.userId===uid))throw fail('Không tìm thấy thẻ cá nhân.',404);
      state.cards=state.cards.filter(c=>!(c.id===id&&c.userId===uid));state.reviews=state.reviews.filter(r=>!(r.wordId===id&&r.userId===uid));result={ok:true};dirty=true;
    }else if(route==='study'){
      if(typeof b.remembered!=='boolean'||typeof b.id!=='string')throw fail('Thẻ hoặc kết quả không hợp lệ.');
      const known=deck(state,uid).words.some(w=>w.id===b.id);
      if(!known&&(!loadExpansion||!b.id.startsWith('dict-')||!(await loadExpansion()).byId.has(b.id)))throw fail('Thẻ hoặc kết quả không hợp lệ.');
      const review=mark(state,uid,b.id,b.remembered);
      review.studiedAt=now();
      result={ok:true,progress:progress(review,day())};dirty=true;
    }else if(route==='dashboard'){
      const awards=state.awards.filter(a=>a.userId===uid),dates=new Set(awards.map(a=>a.day));let streak=0,offset=dates.has(day())?0:-1;while(dates.has(day(offset))){streak++;offset--;}
      const {words,dailyWord,dailyWords}=deck(state,uid);
      const learned=[...words.filter(word=>word.seen),...await learnedExpansion(state,uid,words)];
      const resumeId=url.searchParams.get('resume');
      const resume=words.some(word=>word.id===resumeId)||!!(loadExpansion&&resumeId?.startsWith('dict-')&&(await loadExpansion()).byId.has(resumeId));
      return {dailyWord,dailyWords,dailyDate:day(),resume,xp:awards.reduce((n,a)=>n+a.xp,0),today:awards.filter(a=>a.day===day()).length,streak,learned:learned.length,due:learned.filter(w=>w.isDue).length,week:Array.from({length:7},(_,i)=>({day:day(i-6),xp:awards.filter(a=>a.day===day(i-6)).reduce((n,a)=>n+a.xp,0)}))};
    }else if(route==='quiz'&&verb==='GET'){
      const latest=new Map(state.attempts.filter(attempt=>attempt.userId===uid).map(attempt=>[attempt.kind,attempt]));
      return {attempts:[...latest.values()].filter(attempt=>attempt.position<attempt.questions.length).map(attempt=>({kind:attempt.kind,completed:attempt.position,total:attempt.questions.length}))};
    }else if(route==='quiz'){
      if(!Object.hasOwn(banks,b.kind)&&b.kind!=='reading'&&!wordPracticeKinds.includes(b.kind))throw fail('Loại bài tập không hợp lệ.');
      const latest=new Map(state.attempts.filter(attempt=>attempt.userId===uid).map(attempt=>[attempt.kind,attempt]));
      const last=latest.get(b.kind);
      if(b.resume===true&&last&&last.position<last.questions.length)return {id:last.id,question:next(last)};
      let questions,passages,rotation;
      if(b.kind==='reading'){
        const previousIds=(last?.passages??(last?.passage?[last.passage]:[])).map(passage=>passage.id);
        const round=nextRound(shuffle(readingPassages.map(reading=>({...reading,id:reading.passage.id}))),3,previousIds,last?.rotation);
        const selected=round.selected;
        rotation=round.rotation;
        passages=selected.map(reading=>reading.passage);
        questions=selected.flatMap(({passage,questions:items})=>items.map(question=>({...question,item:question.id,passageId:passage.id})));
      }else if(Object.hasOwn(banks,b.kind)){
        const round=nextRound(shuffle(banks[b.kind]),roundSize,last?.questions.map(question=>question.id)??[],last?.rotation);
        rotation=round.rotation;
        questions=round.selected.map(question=>{
          if(!question.id.startsWith('grammar-')&&!question.id.startsWith('vocabulary-'))return {...question,item:question.id};
          const options=shuffle(question.options);
          return {...question,item:question.id,options,correct:options.indexOf(question.options[question.correct])};
        });
      }else{
        const {words}=deck(state,uid),expanded=await learnedExpansion(state,uid,words);
        const seen=[...words.filter(w=>w.seen),...expanded];
        if(!seen.length)throw fail('Mở Flashcard, lật và tự đánh giá ít nhất một từ để bắt đầu.');
        let selected=shuffle(seen);
        if(b.kind==='recent'){
          const recency=new Map(state.reviews.filter(review=>review.userId===uid).map((review,index)=>[review.wordId,review.studiedAt??index]));
          selected.sort((a,b)=>(recency.get(b.id)??0)-(recency.get(a.id)??0));
        }
        if(b.kind==='review')selected.sort((a,b)=>Number(b.isDue)-Number(a.isDue));
        if(b.kind==='learned')selected=nextRound(selected,roundSize,last?.questions.map(question=>question.id)??[]).selected;
        const pool=shuffle([...words,...expanded]);
        questions=selected.slice(0,roundSize).map((word,index)=>wordQuestion(word,index,[...pool.slice(index*10,index*10+10),...pool.slice(0,10)],b.kind));
      }
      const a={id:uuid(),userId:uid,kind:b.kind,questions,position:0,score:0,earned:0,...(passages?{passages}:{}),...(rotation?{rotation}:{})};
      latest.set(b.kind,a);
      state.attempts=[...state.attempts.filter(attempt=>attempt.userId!==uid),...latest.values()];result={id:a.id,question:next(a)};dirty=true;
    }else if(route==='answer'){
      const a=state.attempts.find(a=>a.id===b.id&&a.userId===uid);if(!a)throw fail('Lượt làm bài không còn khả dụng. Hãy mở lại danh sách bài tập.',404);
      const q=a.questions[a.position];if(!q||b.index!==a.position+1)throw fail('Câu này đã được chấm. Hãy chuyển sang câu tiếp theo.',409);
      let correct,answerDetails;
      if(q.type==='short'){
        if(typeof b.answer!=='string'||b.answer.length>100)throw fail('Nhập câu trả lời từ 1 đến 100 ký tự.');
        const normalized=normalizeAnswer(b.answer);
        if(!normalized)throw fail('Nhập câu trả lời từ 1 đến 100 ký tự.');
        correct=q.acceptedAnswers.some(answer=>normalizeAnswer(answer)===normalized);
        answerDetails={expectedAnswer:q.acceptedAnswers[0]};
      }else{
        if(!Number.isInteger(b.answer)||b.answer<0||b.answer>=q.options.length)throw fail('Hãy chọn một đáp án.');
        correct=b.answer===q.correct;
        answerDetails={correctIndex:q.correct};
      }
      const xp=correct?award(state,uid,q.item):0;
      if(wordPracticeKinds.includes(a.kind))mark(state,uid,q.id,correct);a.position++;a.score+=Number(correct);a.earned+=xp;
      result={correct,...answerDetails,explanation:q.explanation,xp,score:a.score,earned:a.earned,total:a.questions.length,next:next(a)};dirty=true;
    }else if(route==='leaderboard'){
      const period=url.searchParams.get('period')==='all'?'all':'week',since=period==='all'?'0000-00-00':day(-6);
      const today=day();
      const rows=state.users.filter(u=>u.publicRank&&!u.testSlot).map(u=>({
        name:u.name,created:u.created,me:u.id===uid,
        xp:state.awards.filter(a=>a.userId===u.id&&a.day>=since&&a.day<=today).reduce((sum,a)=>sum+a.xp,0)
      })).filter(u=>u.xp>0).sort((a,b)=>b.xp-a.xp||a.created-b.created);
      const visibleRows=rows.slice(0,50).map(({name,xp,me},i)=>({name,xp,me,rank:i+1}));
      return {rows:visibleRows,myRank:rows.findIndex(r=>r.me)+1||null,participating:!!(user.publicRank&&!user.testSlot),period,local:true};
    }else if(route==='ai')throw fail('Bản GitHub Pages chưa kết nối AI. Dùng công cụ ghép prompt với AI của bạn.',503);
    else throw fail('Không tìm thấy chức năng này.',404);
    if(dirty)await write(state);return result;
  }
  return {request(path,data,method){const task=queue.then(()=>lock(()=>execute(path,data,method)));queue=task.catch(()=>{});return task;}};
}

export function browserLocalAPI(socialIdentity){
  const prefix='so-tay-ai-pages:'+new URL('.',import.meta.url).pathname;
  let connection,sessionId,temporaryState;
  let temporary=false;
  let loaded=false;
  let temporarySession=false;
  function database(){
    return connection??=new Promise((resolve,reject)=>{
      if(!globalThis.indexedDB)throw new DOMException('IndexedDB unavailable','NotSupportedError');
      const request=indexedDB.open(prefix,1);
      request.onupgradeneeded=()=>request.result.createObjectStore('storage');
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(fail('Hãy đóng các tab Sổ tay AI khác rồi tải lại trang.'));
    });
  }
  async function transaction(mode,value){
    const db=await database();
    return new Promise((resolve,reject)=>{
      const transaction=db.transaction('storage',mode);
      const store=transaction.objectStore('storage');
      const request=mode==='readonly'?store.get('state'):store.put(value,'state');
      transaction.oncomplete=()=>resolve(request.result);
      transaction.onabort=()=>reject(transaction.error||request.error);
    });
  }
  const api=createLocalAPI({
    socialIdentity,
    async read(){
      if(temporary)return temporaryState?JSON.parse(temporaryState):undefined;
      try{
        const state=await transaction('readonly');
        loaded=true;
        return state;
      }catch(error){
        if(!loaded&&['SecurityError','NotSupportedError','InvalidStateError','UnknownError'].includes(error?.name)){
          temporary=true;
          return undefined;
        }
        if(error?.status)throw error;
        throw fail('Không mở được dữ liệu. Hãy cho phép trình duyệt lưu dữ liệu trang web rồi thử lại.');
      }
    },
    async write(state){
      if(temporary){
        temporaryState=JSON.stringify(state);
        return;
      }
      try{await transaction('readwrite',state);}
      catch{throw fail('Không lưu được dữ liệu. Hãy kiểm tra dung lượng trình duyệt.');}
    },
    session:{
      get(){
        if(!temporarySession){
          try{return sessionStorage.getItem(prefix);}
          catch{temporarySession=true;}
        }
        return sessionId;
      },
      set(id){
        sessionId=id;
        if(!temporarySession){
          try{sessionStorage.setItem(prefix,id);}
          catch{temporarySession=true;}
        }
      },
      clear(){
        sessionId=null;
        if(!temporarySession){
          try{sessionStorage.removeItem(prefix);}
          catch{temporarySession=true;}
        }
      }
    },
    lock:fn=>navigator.locks&&!temporary?navigator.locks.request(prefix,fn):fn(),
    loadExpansion:loadBrowserVocabulary
  });
  return {...api,get temporary(){return temporary;}};
}
