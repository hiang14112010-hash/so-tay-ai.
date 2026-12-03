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

  function agree(result){
    remember(result.token);
    return {user:result.user};
  }

  return {
    supportsOnline:true,
    get temporary(){return !token&&local.temporary;},
    async request(path,data,method){
      if(path==='register'){
        const result=await online(path,data,method);
        await local.request('logout',{}).catch(()=>{});
        return agree(result);
      }
      if(path==='login'){
        try{
          const result=await online(path,data,method);
          await local.request('logout',{}).catch(()=>{});
          return agree(result);
        }catch(error){
          if(error.status&&error.status!==401&&error.status<500)throw error;
          try{return await local.request(path,data,method);}
          catch(legacyError){
            if(error.status!==401)throw error;
            if(legacyError.status!==401)throw legacyError;
            throw new Error('Tên đăng nhập hoặc mật khẩu chưa đúng. Nếu là hồ sơ cũ, mở trình duyệt đã tạo hồ sơ để bật đăng nhập trên máy khác.');
          }
        }
      }
      if(path==='migrate-profile'){
        const {user}=await local.request('session');
        if(!user?.username||user.testAccount)throw new Error('Hãy đăng nhập hồ sơ cũ để chuyển tài khoản.');
        try{await local.request('login',{username:user.username,password:data.password});}
        catch(error){throw new Error(error.message);}
        const backup=await local.request('backup-for-migration');
        const result=await online('migrate',{username:data.username,password:data.password,name:user.name,backup});
        await local.request('logout',{}).catch(()=>{});
        return agree(result);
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
