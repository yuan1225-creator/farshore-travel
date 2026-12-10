(function () {
  const URL = window.SUPABASE_URL;
  const KEY = window.SUPABASE_KEY;

  async function request(path, options = {}) {
    const res = await fetch(URL + '/rest/v1/' + path, {
      method: options.method || 'GET',
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + KEY,
        'Content-Type': 'application/json',
        Prefer: options.prefer || 'return=representation',
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const text = await res.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = text;
      }
    }
    return { ok: res.ok, status: res.status, data };
  }

  const NETWORK = { success: false, code: 'NETWORK_ERROR', message: '网络连接失败，请检查网络后重试。' };
  const SERVER = { success: false, code: 'SERVER_ERROR', message: '数据库连接异常，请稍后重试。' };

  const DB = {
    ready: Boolean(URL && KEY),

    async register(body) {
      const { username, password, favorite } = body;
      try {
        const exists = await request('users?username=eq.' + encodeURIComponent(username) + '&select=id');
        if (!exists.ok) return SERVER;
        if (exists.data && exists.data.length > 0) {
          return { success: false, code: 'USER_EXISTS', message: '该用户名已存在，请更换。' };
        }
        const ins = await request('users', {
          method: 'POST',
          prefer: 'return=minimal',
          body: { username, password, favorite },
        });
        if (!ins.ok) return SERVER;
        return { success: true, message: '账户创建成功。' };
      } catch (e) {
        return NETWORK;
      }
    },

    async login(body) {
      const { username, password } = body;
      try {
        const r = await request('users?username=eq.' + encodeURIComponent(username) + '&select=username,password');
        if (!r.ok) return SERVER;
        if (!r.data || r.data.length === 0) {
          return { success: false, code: 'USER_NOT_FOUND', message: '账号不存在，请先注册。' };
        }
        if (r.data[0].password !== password) {
          return { success: false, code: 'PASSWORD_ERROR', message: '密码错误，请重试。' };
        }
        return { success: true, message: '登录成功。' };
      } catch (e) {
        return NETWORK;
      }
    },

    async verifyIdentity(body) {
      const { username, favorite } = body;
      try {
        const r = await request('users?username=eq.' + encodeURIComponent(username) + '&select=username,favorite');
        if (!r.ok) return SERVER;
        if (!r.data || r.data.length === 0) {
          return { success: false, code: 'USER_NOT_FOUND', message: '账号不存在。' };
        }
        if (r.data[0].favorite !== favorite) {
          return { success: false, code: 'FAVORIT_ERROR', message: '最爱的人验证失败。' };
        }
        return { success: true, message: '身份验证通过。' };
      } catch (e) {
        return NETWORK;
      }
    },

    async resetPassword(body) {
      const { username, password } = body;
      try {
        const r = await request('users?username=eq.' + encodeURIComponent(username), {
          method: 'PATCH',
          prefer: 'return=minimal',
          body: { password },
        });
        if (!r.ok) return SERVER;
        return { success: true, message: '密码已更新。' };
      } catch (e) {
        return NETWORK;
      }
    },
  };

  window.FARSHORE_DB = DB;
})();