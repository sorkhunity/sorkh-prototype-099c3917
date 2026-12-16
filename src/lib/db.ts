export const auth = {
  async me() {
    const raw = localStorage.getItem('kodevra_current_user');
    if (!raw) return { actorId: 'guest', role: 'member', user: null };
    try {
      const u = JSON.parse(raw);
      return { actorId: u.id || 'user_1', role: u.role || 'member', user: u };
    } catch {
      return { actorId: 'guest', role: 'member', user: null };
    }
  }
};

export const ai = {
  async generate(prompt: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 800));
    return `پاسخ هوش مصنوعی kodevra.ai برای پرسش شما:\n\nبر اساس تحلیل کد و پرسشتان، پیشنهاد می‌کنم برای بهینه‌سازی از متدهای مدرن جاوااسکریپت و ساختار کامپوننت‌محور استفاده کنید.`;
  }
};

export const db = {
  async list(collection: string, opts?: { where?: Record<string, any>; limit?: number }) {
    try {
      const raw = localStorage.getItem(`kodevra_${collection}`);
      let items = raw ? JSON.parse(raw) : [];
      if (opts?.where) {
        items = items.filter((item: any) => {
          return Object.entries(opts.where!).every(([k, v]) => item[k] === v);
        });
      }
      return items;
    } catch {
      return [];
    }
  },
  async insert(collection: string, data: any) {
    const items = await db.list(collection);
    const newItem = { id: 'item_' + Math.random().toString(36).substring(2, 9), created_at: new Date().toISOString(), ...data };
    items.push(newItem);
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
    const updated = items.filter((item: any) => item.id !== id);
    localStorage.setItem(`kodevra_${collection}`, JSON.stringify(updated));
    return true;
  }
};
