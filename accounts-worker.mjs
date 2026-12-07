import {createLocalAPI,studyDay} from './local-api.mjs?v=21';
import {createVocabularyLoader} from './expanded-vocabulary.mjs?v=1';

const encoder=new TextEncoder();
const maxStateBytes=1_800_000;
const loadExpansion=createVocabularyLoader('https://hiang14112010-hash.github.io/so-tay-ai./vocabulary-expanded.json?v=1');
const uuidPattern=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const dayPattern=/^\d{4}-\d{2}-\d{2}$/;
const wordIdPattern=/^(?:word-\d{1,3}|dict-[a-z]{2,30}|[\da-f-]{36})$/i;
const sessionPeriod=30*86400000;
const routes={
  session:['GET'],profile:['POST'],dashboard:['GET'],leaderboard:['GET'],
  words:['GET','POST'],study:['POST'],quiz:['GET','POST'],answer:['POST'],
  conversations:['GET','POST','DELETE']
};

const fail=(message,status=400)=>Object.assign(new Error(message),{status});
const hex=buffer=>Array.from(new Uint8Array(buffer),byte=>byte.toString(16).padStart(2,'0')).join('');
const randomHex=size=>hex(crypto.getRandomValues(new Uint8Array(size)));
const digest=async text=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(text)));

function shortText(value,max){
  return typeof value==='string'?value.slice(0,max):'';
}

function safeSources(value){
  return (Array.isArray(value)?value:[]).slice(0,2).flatMap(source=>{
    try{
      const url=new URL(source.url);
      if(url.protocol==='https:'&&['vi.wikipedia.org','en.wikipedia.org','en.wiktionary.org'].includes(url.host)&&url.pathname.startsWith('/wiki/')){
        return [{url:url.href,title:shortText(source.title,240)}];
      }
    }catch{}
    return [];
  });
}

function initialState(id,username,name,backup={}){
  if(!backup||typeof backup!=='object')throw fail('Hồ sơ sao lưu không hợp lệ.');
  const profile=backup.profile||{};
  const user={id,username,name,intro:profile.intro===true,guide:Number.isInteger(profile.guide)?Math.min(4,Math.max(0,profile.guide)):0,
    goal:[5,10,15].includes(profile.goal)?profile.goal:10,publicRank:profile.publicRank===true,created:Date.now(),online:true};
  function list(key,limit){
    const values=Array.isArray(backup[key])?backup[key]:[];
    if(values.length>limit)throw fail('Hồ sơ sao lưu vượt dung lượng tải lên.',413);
    return values.filter(value=>value&&typeof value==='object');
  }
  const cards=list('cards',500).filter(card=>uuidPattern.test(card.id)&&typeof card.word==='string'&&typeof card.meaning==='string')
    .map(card=>({id:card.id,userId:id,word:card.word.slice(0,80),meaning:card.meaning.slice(0,200),example:shortText(card.example,300),custom:true,pos:'Từ của bạn'}));
  const reviews=list('reviews',16000).filter(review=>wordIdPattern.test(review.wordId)&&dayPattern.test(review.due))
    .map(review=>({wordId:review.wordId,userId:id,level:Number.isInteger(review.level)?Math.min(4,Math.max(0,review.level)):0,due:review.due,
      ...(Number.isSafeInteger(review.studiedAt)&&review.studiedAt>0&&review.studiedAt<=Date.now()?{studiedAt:review.studiedAt}:{})}));
  const awards=list('awards',10000).filter(award=>typeof award.item==='string'&&dayPattern.test(award.day))
    .map(award=>({item:award.item.slice(0,80),userId:id,day:award.day,xp:10}));
  const conversations=list('conversations',300).filter(thread=>uuidPattern.test(thread.id)&&Array.isArray(thread.messages))
    .map(thread=>({
      id:thread.id,userId:id,title:shortText(thread.title,64),updated:Number.isFinite(thread.updated)?thread.updated:Date.now(),
      messages:thread.messages.filter(message=>message&&['user','assistant'].includes(message.role)).map(message=>({
        role:message.role,content:shortText(message.content,message.role==='user'?6000:16000),
        ...(message.role==='user'?{turnId:shortText(message.turnId,36)}:{sources:safeSources(message.sources),note:shortText(message.note,300)})
      }))
    }));
  return {users:[user],cards,reviews,awards,attempts:[],conversations};
}

function serializeState(state){
  const serialized=JSON.stringify(state);
  if(encoder.encode(serialized).length>maxStateBytes)throw fail('Hồ sơ quá lớn. Hãy xóa bớt cuộc trò chuyện cũ rồi thử lại.',413);
  return serialized;
}

async function readBody(request,limit){
  if(!request.body)return {};
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))throw fail('Định dạng dữ liệu không hợp lệ.',415);
  if(Number(request.headers.get('Content-Length'))>limit)throw fail('Dữ liệu gửi lên quá lớn.',413);
  const reader=request.body.getReader();
  const decoder=new TextDecoder();
  let size=0,text='';
  while(true){
    const {value,done}=await reader.read();
    if(done)break;
    size+=value.length;
    if(size>limit){
      await reader.cancel();
      throw fail('Dữ liệu gửi lên quá lớn.',413);
    }
    text+=decoder.decode(value,{stream:true});
  }
  try{
    const value=JSON.parse(text+decoder.decode());
    if(value&&typeof value==='object'&&!Array.isArray(value))return value;
  }catch{}
  throw fail('Dữ liệu gửi lên không hợp lệ.');
}

async function passwordProof(password,salt,pepper){
  const secret=await crypto.subtle.importKey('raw',encoder.encode(pepper),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const keyedPassword=await crypto.subtle.sign('HMAC',secret,encoder.encode(password));
  const key=await crypto.subtle.importKey('raw',keyedPassword,'PBKDF2',false,['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:100000,hash:'SHA-256'},key,256));
}

function equalHash(candidate,stored){
  const expected=Uint8Array.from(stored.match(/.{2}/g),byte=>parseInt(byte,16));
  if(typeof crypto.subtle.timingSafeEqual==='function')return crypto.subtle.timingSafeEqual(candidate,expected);
  let difference=0;
  for(let i=0;i<candidate.length;i++)difference|=candidate[i]^expected[i];
  return difference===0;
}

async function issueSession(db,id){
  const token=randomHex(32);
  const now=Date.now();
  await db.batch([
    db.prepare('DELETE FROM account_sessions WHERE expires_at <= ?').bind(now),
    db.prepare('INSERT INTO account_sessions (token_hash, account_id, expires_at) VALUES (?, ?, ?)').bind(await digest(token),id,now+sessionPeriod)
  ]);
  return token;
}

async function authenticate(request,env,path){
  const {AUTH_IP,AUTH_USERNAME,ACCOUNTS,PASSWORD_PEPPER}=env;
  const ip=request.headers.get('CF-Connecting-IP')||'unknown';
  if(!(await AUTH_IP.limit({key:ip})).success)throw fail('Bạn đã thử đăng nhập nhiều lần. Thử lại sau một phút.',429);
  const data=await readBody(request,path==='migrate'?maxStateBytes+1024:4096);
  const username=typeof data.username==='string'?data.username.trim().toLowerCase():'';
  if(!/^[a-z0-9_.-]{3,30}$/.test(username))throw fail('Tên đăng nhập cần từ 3 đến 30 ký tự và không có dấu.');
  if(typeof data.password!=='string'||data.password.length<8||data.password.length>128)throw fail('Mật khẩu cần từ 8 đến 128 ký tự.');
  if(!(await AUTH_USERNAME.limit({key:username})).success)throw fail('Tài khoản này đã có nhiều lượt thử. Thử lại sau một phút.',429);
  if(!PASSWORD_PEPPER)throw fail('Dịch vụ tài khoản đang bận. Bạn thử lại sau.',503);

  let state;
  if(path==='activate'){
    const invalid=()=>fail('Link kích hoạt không hợp lệ hoặc đã được sử dụng.',401);
    if(typeof data.code!=='string'||!/^[a-f0-9]{64}$/.test(data.code))throw invalid();
    const account=await ACCOUNTS.prepare('SELECT id, study_state, revision FROM accounts WHERE username = ?').bind(username).first();
    const pending=account&&JSON.parse(account.study_state);
    if(!pending?.activationCodeHash)throw invalid();
    const proof=new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(data.code)));
    if(!equalHash(proof,pending.activationCodeHash))throw invalid();

    state=initialState(account.id,username,pending.users[0].name);
    Object.assign(state.users[0],{created:pending.users[0].created,invited:true,sharedRank:data.sharedRank===true});
    const salt=randomHex(16),password=await passwordProof(data.password,salt,PASSWORD_PEPPER);
    const activated=await ACCOUNTS.prepare('UPDATE accounts SET salt = ?, password_hash = ?, study_state = ?, revision = revision + 1 WHERE id = ? AND revision = ?')
      .bind(salt,hex(password),serializeState(state),account.id,account.revision).run();
    if(!activated.meta.changes)throw invalid();
  }else if(path==='login'){
    const account=await ACCOUNTS.prepare('SELECT * FROM accounts WHERE username = ?').bind(username).first();
    const proof=await passwordProof(data.password,account?.salt||'missing-account',PASSWORD_PEPPER);
    if(!account||!equalHash(proof,account.password_hash))throw fail('Tên đăng nhập hoặc mật khẩu chưa đúng.',401);
    state=JSON.parse(account.study_state);
    if(state.activationCodeHash)throw fail('Hãy dùng link được gửi để kích hoạt tài khoản.',401);
  }else{
    const name=typeof data.name==='string'?data.name.trim():'';
    if(name.length<2||name.length>32)throw fail('Tên hiển thị cần từ 2 đến 32 ký tự.');
    const id=crypto.randomUUID();
    state=initialState(id,username,name,path==='migrate'?data.backup:undefined);
    const salt=randomHex(16),proof=await passwordProof(data.password,salt,PASSWORD_PEPPER);
    const inserted=await ACCOUNTS.prepare('INSERT INTO accounts (id, username, salt, password_hash, study_state) VALUES (?, ?, ?, ?, ?) ON CONFLICT(username) DO NOTHING')
      .bind(id,username,salt,hex(proof),serializeState(state)).run();
    if(!inserted.meta.changes)throw fail('Tên đăng nhập này đã được dùng. Hãy chọn tên khác.',409);
  }
  const user=state.users[0];
  return {user,token:await issueSession(ACCOUNTS,user.id)};
}

async function sharedLeaderboard(db,user,period){
  const now=Date.now();
  const since=period==='all'?'0000-00-00':studyDay(now,-6);
  const {results}=await db.prepare(`
    WITH credited AS (
      SELECT DISTINCT a.id,
        json_extract(a.study_state, '$.users[0].name') AS name,
        json_extract(a.study_state, '$.users[0].created') AS created,
        json_extract(award.value, '$.item') AS item,
        json_extract(award.value, '$.day') AS day
      FROM accounts AS a
      JOIN json_each(a.study_state, '$.awards') AS award
      WHERE json_extract(a.study_state, '$.users[0].sharedRank') = 1
        AND json_extract(a.study_state, '$.users[0].testSlot') IS NULL
        AND json_extract(award.value, '$.userId') = a.id
        AND json_extract(award.value, '$.xp') = 10
        AND json_extract(award.value, '$.day') BETWEEN ? AND ?
    ), totals AS (
      SELECT id, name, created, COUNT(*) * 10 AS xp
      FROM credited GROUP BY id
    ), ranked AS (
      SELECT id, name, xp, ROW_NUMBER() OVER (ORDER BY xp DESC, created, id) AS rank
      FROM totals
    )
    SELECT name, xp, rank, id = ? AS me, pending
    FROM (
      SELECT id, name, xp, rank, 0 AS pending, rank AS position
      FROM ranked WHERE rank <= 50 OR id = ?
      UNION ALL
      SELECT a.id, json_extract(a.study_state, '$.users[0].name'), 0, NULL,
        json_type(a.study_state, '$.activationCodeHash') IS 'text',
        json_extract(a.study_state, '$.users[0].created')
      FROM accounts AS a
      WHERE (json_type(a.study_state, '$.activationCodeHash') IS 'text'
         OR (json_extract(a.study_state, '$.users[0].invited') = 1
         AND json_extract(a.study_state, '$.users[0].sharedRank') = 1))
        AND NOT EXISTS (SELECT 1 FROM totals WHERE totals.id = a.id)
    ) ORDER BY rank IS NULL, position, id
  `).bind(since,studyDay(now),user.id,user.id).all();
  return {
    rows:results.filter(row=>row.rank===null||row.rank<=50).map(({pending,...row})=>({...row,me:!!row.me,...(pending?{pending:true}:{})})),
    myRank:results.find(row=>row.me)?.rank??null,
    participating:!!user.sharedRank,period,local:false
  };
}

async function studyRequest(request,db,token,url,path){
  const allowed=Object.hasOwn(routes,path)?routes[path]:null;
  if(!allowed?.includes(request.method)&&!(request.method==='DELETE'&&/^words\/[\da-f-]{36}$/i.test(path)))throw fail('Không tìm thấy chức năng này.',404);
  const data=await readBody(request,100_000);
  for(let attempt=0;attempt<4;attempt++){
    const record=await db.prepare('SELECT a.id, a.study_state, a.revision FROM accounts a JOIN account_sessions s ON s.account_id = a.id WHERE s.token_hash = ? AND s.expires_at > ?')
      .bind(token,Date.now()).first();
    if(!record){
      if(path==='session')return {user:null,aiConfigured:false,local:true};
      throw fail('Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.',401);
    }
    const state=JSON.parse(record.study_state);
    if(path==='leaderboard'){
      const period=url.searchParams.get('period')==='all'?'all':'week';
      return sharedLeaderboard(db,state.users[0],period);
    }
    const api=createLocalAPI({
      read:()=>state,
      write:async updated=>{
        const result=await db.prepare('UPDATE accounts SET study_state = ?, revision = revision + 1 WHERE id = ? AND revision = ?')
          .bind(serializeState(updated),record.id,record.revision).run();
        if(!result.meta.changes)throw fail('Hồ sơ vừa được cập nhật.',412);
      },
      session:{get:()=>record.id},loadExpansion
    });
    try{return await api.request(path+url.search,data,request.method);}
    catch(error){if(error.status!==412||attempt===3)throw error;}
  }
}

export default {
  async fetch(request,env){
    const origin=request.headers.get('Origin');
    const headers={
      'Cache-Control':'no-store','Vary':'Origin',
      'Access-Control-Allow-Methods':'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers':'Authorization, Content-Type'
    };
    if(origin&&origin!==env.SITE_ORIGIN)return Response.json({error:'Địa chỉ web không được phép.'},{status:403,headers});
    if(origin)headers['Access-Control-Allow-Origin']=origin;
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
    try{
      const url=new URL(request.url),path=url.pathname.slice(1);
      if(path==='health'&&request.method==='GET'){
        await env.ACCOUNTS.prepare('SELECT 1 FROM accounts LIMIT 1').first();
        return Response.json({ok:true},{headers});
      }
      if(request.method==='POST'&&['register','login','migrate','activate'].includes(path)){
        return Response.json(await authenticate(request,env,path),{headers});
      }
      const bearer=request.headers.get('Authorization')||'';
      if(!/^Bearer [a-f0-9]{64}$/.test(bearer))throw fail('Bạn cần đăng nhập để tiếp tục.',401);
      const token=await digest(bearer.slice(7));
      if(path==='logout'&&request.method==='POST'){
        await env.ACCOUNTS.prepare('DELETE FROM account_sessions WHERE token_hash = ?').bind(token).run();
        return Response.json({ok:true},{headers});
      }
      return Response.json(await studyRequest(request,env.ACCOUNTS,token,url,path),{headers});
    }catch(error){
      if(!error?.status)console.error('Account request failed',error?.name||'Error');
      return Response.json({error:error?.status?error.message:'Chưa kết nối được tài khoản. Bạn thử lại sau.'},{status:error?.status||500,headers});
    }
  }
};
