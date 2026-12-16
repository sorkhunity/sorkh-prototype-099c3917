export const auth = {
  async me() {
    try {
      const raw = localStorage.getItem('kodevra_auth_user');
      if (raw) return JSON.parse(raw);
    } catch {}
    return { actorId: 'guest', role: 'member', user: null };
  },
  async login(credentials: { email: string; password?: string }) {
    const user = {
      id: credentials.email === 'owner@kodevra.ai' ? 'owner-1' : 'user-' + Date.now(),
      name: credentials.email === 'owner@kodevra.ai' ? 'مدیر سیستم' : credentials.email.split('@')[0],
      email: credentials.email,
      role: credentials.email === 'owner@kodevra.ai' ? 'owner' : 'member',
      status: 'active',
      profile: { goal: 'یادگیری پیشرفته' },
      plan: { id: 'pro', name: 'حرفه‌ای', status: 'approved', updated_at: new Date().toISOString() },
      created_at: new Date().toISOString(),
    };
    localStorage.setItem('kodevra_auth_user', JSON.stringify({ actorId: user.id, role: user.role, user }));
    return { user };
  },
  async loginWithGoogle() {
    const user = {
      id: 'google-user-' + Date.now(),
      name: 'کاربر گوگل',
      email: 'user@gmail.com',
      role: 'member',
      status: 'active',
      profile: { goal: 'ورود به بازار کار' },
      created_at: new Date().toISOString(),
    };
    localStorage.setItem('kodevra_auth_user', JSON.stringify({ actorId: user.id, role: user.role, user }));
    return { user };
  },
  async register(data: { name: string; email: string; password?: string; profile?: any }) {
    const user = {
      id: 'user-' + Date.now(),
      name: data.name,
      email: data.email,
      role: 'member',
      status: 'active',
      profile: data.profile || {},
      created_at: new Date().toISOString(),
    };
    localStorage.setItem('kodevra_auth_user', JSON.stringify({ actorId: user.id, role: user.role, user }));
    return { user };
  },
  async logout() {
    localStorage.removeItem('kodevra_auth_user');
    return { success: true };
  },
  async listUsers(search?: string) {
    return [
      { id: '1', name: 'علی رضایی', email: 'ali@kodevra.ai', role: 'member', status: 'active', plan: { name: 'حرفه‌ای', status: 'approved' }, created_at: new Date().toISOString() },
      { id: '2', name: 'سارا احمدی', email: 'sara@kodevra.ai', role: 'member', status: 'active', plan: { name: 'تجاری', status: 'approved' }, created_at: new Date().toISOString() }
    ];
  },
  async listPurchases() {
    return [
      { id: 'p-1', buyer: 'علی رضایی', plan: 'حرفه‌ای ($15)', amount: 15, currency: 'USD', status: 'approved', created_at: new Date().toISOString() }
    ];
  },
  async reviewPurchase(id: string, status: string, note?: string) {
    return { success: true };
  },
  async setUserStatus(id: string, status: string) {
    return { success: true };
  },
  async listContent() {
    return [];
  },
  async saveContent(data: any) {
    return { id: 'c-' + Date.now(), ...data };
  },
  async deleteContent(id: string) {
    return { success: true };
  },
  async uploadMedia(file: File) {
    return { path: '/media/' + file.name, kind: 'image', url: URL.createObjectURL(file), name: file.name, size: file.size, mimeType: file.type };
  },
  async purchasePlan(data: any) {
    return { id: 'req-' + Date.now(), ...data, status: 'pending', created_at: new Date().toISOString() };
  }
};

export const ai = {
  async generate(prompt: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 800));
    return `پاسخ هوش مصنوعی kodevra.ai:\n\nبر اساس تحلیل کد و پرسشتان، پیشنهاد می‌کنم برای بهینه‌سازی از استانداردهای مدرن #C و متدهای شی‌گرا استفاده کنید.`;
  }
};

export const db = {
  async list(collection: string, opts?: any) {
    try {
      const raw = localStorage.getItem(`kodevra_${collection}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  },
  async query(collection: string, opts?: any) {
    const rows = await db.list(collection, opts);
    return { rows, total: rows.length, limit: opts?.limit || 10, offset: opts?.offset || 0 };
  },
  async get(collection: string, id: string) {
    const items = await db.list(collection);
    return items.find((item: any) => item.id === id) || null;
  },
  async insert(collection: string, data: any) {
    const items = await db.list(collection);
    const newItem = { id: 'item-' + Date.now(), ...data, created_at: new Date().toISOString() };
    items.unshift(newItem);
    localStorage.setItem(`kodevra_${collection}`, JSON.stringify(items));
    return newItem;
  },
  async update(collection: string, id: string, patch: any) {
    const items = await db.list(collection);
    const updated = items.map((item: any) => item.id === id ? { ...item, ...patch, updated_at: new Date().toISOString() } : item);
    localStorage.setItem(`kodevra_${collection}`, JSON.stringify(updated));
    return updated.find((i: any) => i.id === id);
  },
  async remove(collection: string, id: string) {
    const items = await db.list(collection);
    const filtered = items.filter((item: any) => item.id !== id);
    localStorage.setItem(`kodevra_${collection}`, JSON.stringify(filtered));
    return { success: true };
  },
  subscribe(collection: string, callback: (rows: any[]) => void) {
    const interval = setInterval(async () => {
      const rows = await db.list(collection);
      callback(rows);
    }, 5000);
    return () => clearInterval(interval);
  }
};
