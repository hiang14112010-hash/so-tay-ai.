const origin='https://hiang14112010-hash.github.io';
const endpoint='https://so-tay-ai-accounts.hiang14112010-sotayai.workers.dev/';

export function browserAccountsAPI(local){
  if(location.origin!==origin)return local;
  const key='so-tay-ai-online:'+new URL('.',import.meta.url).pathname;
  let token;
  try{token=sessionStorage.getItem(key);}catch{}

  function remember(value){
    token=value;
    try{
      if(value)sessionStorage.setItem(key,value);
      else sessionStorage.removeItem(key);
    }catch{}
  }

  async function online(path,data,method){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(endpoint+path,{
        method:method||(data?'POST':'GET'),
        headers:{...(token?{Authorization:'Bearer '+token}:{}),...(data?{'Content-Type':'application/json'}:{})},
        body:data?JSON.stringify(data):undefined,
        signal:controller.signal,
        cache:'no-store'
      });
      const result=await response.json();
      if(!response.ok)throw Object.assign(new Error(result.error||'Không kết nối được tài khoản.'),{status:response.status});
      return result;
    }catch(error){
      if(error.status)throw error;
      throw new Error('Chưa kết nối được máy chủ tài khoản. Kiểm tra mạng rồi thử lại.');
    }finally{clearTimeout(timer);}
  }

  async function startSession(result){
    remember(result.token);
    await local.request('logout',{}).catch(()=>{});
    return {user:result.user};
  }

  async function moveProfile(user,username,password){
    const backup=await local.request('backup-for-migration');
    return startSession(await online('migrate',{username,password,name:user.name,backup}));
  }

  async function login(data){
    let onlineError;
    try{return await startSession(await online('login',data));}
    catch(error){
      if(error.status&&![401,429].includes(error.status)&&error.status<500)throw error;
      onlineError=error;
    }

    let legacy;
    try{legacy=await local.request('login',data);}
    catch(error){
      if(onlineError.status!==401)throw onlineError;
      if(error.status!==401)throw error;
      throw new Error('Tên đăng nhập hoặc mật khẩu chưa đúng. Với hồ sơ cũ, hãy đăng nhập một lần trên trình duyệt đã tạo hồ sơ.');
    }

    const {user}=legacy;
    if(user.testAccount)return legacy;
    if(onlineError.status!==401)return {...legacy,notice:'Đã mở hồ sơ trên máy này. Hãy đăng nhập lại khi kết nối được máy chủ để đồng bộ.'};
    try{return await moveProfile(user,user.username,data.password);}
    catch(error){
      if(error.status!==409)return {...legacy,notice:error.message};
      try{return await startSession(await online('login',data));}
      catch(retry){
        if(retry.status!==401)return {...legacy,notice:retry.message};
        return {...legacy,nameConflict:true,notice:'Tên đăng nhập đã trùng. Mở Tài khoản để chọn tên khác.'};
      }
    }
  }

  return {
    supportsOnline:true,
    get temporary(){return !token&&local.temporary;},
    async request(path,data,method){
      if(path==='register'||path==='activate')return startSession(await online(path,data,method));
      if(path==='login')return login(data);
      if(path==='migrate-profile'){
        const {user}=await local.request('session');
        if(!user?.username||user.testAccount)throw new Error('Hãy đăng nhập hồ sơ cũ để chuyển tài khoản.');
        try{await local.request('login',{username:user.username,password:data.password});}
        catch(error){throw new Error(error.message);}
        return moveProfile(user,data.username,data.password);
      }
      if(!token)return local.request(path,data,method);
      try{
        const result=await online(path,data,method);
        if(path==='logout'||(path==='session'&&!result.user))remember(null);
        return result;
      }catch(error){
        if(error.status===401)remember(null);
        throw error;
      }
    }
  };
}
