/* ============================================================
 * CampusEase — administrator panel
 * Moderation of events, announcements, FAQ entries (bilingual)
 * and user list. Role-restricted: admin only.
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;
var ElMessageBox = ElementPlus.ElMessageBox;

window.VueComponents.AdminView = {
  name: 'AdminView',
  setup() {
    const store = useAppStore();
    const tab = Vue.ref('events');
    const data = Vue.reactive({ events: [], announcements: [], faq: [], users: [] });
    const dialog = Vue.reactive({ visible: false, editingId: null });
    const form = Vue.reactive({ title_en: '', title_zh: '', content_en: '', content_zh: '',
                                question_en: '', question_zh: '', answer_en: '', answer_zh: '',
                                keywords: '', category: '', date: '', tags: '' });

    const collOf = t => ({ events: 'events', announcements: 'announcements', faq: 'faq' }[t]);

    async function load() {
      data.events = await DB.list('events');
      data.announcements = await DB.list('announcements');
      data.faq = await DB.list('faq');
      data.users = await DB.listUsers();
    }
    Vue.onMounted(load);

    const stats = Vue.computed(() => [
      { label: store.t('adminEvents'), value: data.events.length, icon: 'calendar', cls: 'ic-blue' },
      { label: store.t('adminAnnouncements'), value: data.announcements.length, icon: 'doc', cls: 'ic-bronze' },
      { label: store.t('adminFaq'), value: data.faq.length, icon: 'chat', cls: 'ic-green' },
      { label: store.t('adminUsers'), value: data.users.length, icon: 'users', cls: 'ic-gold' },
    ]);

    function blankForm() {
      Object.assign(form, { title_en: '', title_zh: '', content_en: '', content_zh: '',
        question_en: '', question_zh: '', answer_en: '', answer_zh: '',
        keywords: '', category: '', date: '', tags: '' });
    }

    function openAdd() { blankForm(); dialog.editingId = null; dialog.visible = true; }

    function openEdit(row) {
      Object.assign(form, {
        title_en: row.title_en || '', title_zh: row.title_zh || '',
        content_en: row.content_en || '', content_zh: row.content_zh || '',
        question_en: row.question_en || '', question_zh: row.question_zh || '',
        answer_en: row.answer_en || '', answer_zh: row.answer_zh || '',
        keywords: (row.keywords || []).join(', '), category: row.category || '',
        date: row.date || '', tags: (row.tags || []).join(', '),
      });
      dialog.editingId = row.id;
      dialog.visible = true;
    }

    async function save() {
      const coll = collOf(tab.value);
      if (tab.value === 'faq') {
        const doc = {
          question_en: form.question_en, question_zh: form.question_zh,
          answer_en: form.answer_en, answer_zh: form.answer_zh,
          category: form.category, keywords: form.keywords.split(',').map(s => s.trim()).filter(Boolean),
        };
        if (dialog.editingId) await DB.update(coll, dialog.editingId, doc);
        else await DB.add(coll, doc);
      } else {
        const doc = {
          title_en: form.title_en, title_zh: form.title_zh,
          content_en: form.content_en, content_zh: form.content_zh,
          category: form.category, date: form.date,
        };
        if (tab.value === 'events') doc.tags = form.tags.split(',').map(s => s.trim()).filter(Boolean);
        if (dialog.editingId) await DB.update(coll, dialog.editingId, doc);
        else await DB.add(coll, doc);
      }
      dialog.visible = false;
      ElMessage.success('OK');
      await load();
    }

    async function remove(row) {
      try {
        await ElMessageBox.confirm(store.t('adminConfirmDelete'), store.t('adminDelete'), { type: 'warning' });
        await DB.remove(collOf(tab.value), row.id);
        ElMessage.success('OK');
        await load();
      } catch { /* cancelled */ }
    }

    return { store, icon, tab, data, dialog, form, stats, openAdd, openEdit, save, remove };
  },
  template: `
    <div class="container" v-reveal>
      <h2 class="section-title"><span class="title-icon" v-html="icon('gear')"></span>{{ store.t('adminTitle') }}</h2>
      <el-alert :title="store.t('adminModerationNote')" type="info" :closable="false" show-icon style="margin-bottom:14px" />

      <div class="admin-stats">
        <div v-for="s in stats" :key="s.label" class="card admin-stat">
          <span class="dash-ic" :class="s.cls" v-html="icon(s.icon)"></span>
          <div>
            <strong>{{ s.value }}</strong>
            <small>{{ s.label }}</small>
          </div>
        </div>
      </div>

      <el-tabs v-model="tab">
        <el-tab-pane :label="store.t('adminEvents')" name="events">
          <el-button type="primary" size="small" style="margin-bottom:10px" @click="openAdd">+ {{ store.t('adminAdd') }}</el-button>
          <el-table :data="data.events" stripe>
            <el-table-column label="Title" min-width="200">
              <template #default="s">{{ store.L(s.row, 'title') }}</template>
            </el-table-column>
            <el-table-column prop="date" label="Date" width="120" />
            <el-table-column prop="category" label="Cat." width="110" />
            <el-table-column label="Actions" width="150">
              <template #default="s">
                <el-button size="small" text type="primary" @click="openEdit(s.row)">{{ store.t('adminEdit') }}</el-button>
                <el-button size="small" text type="danger" @click="remove(s.row)">{{ store.t('adminDelete') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane :label="store.t('adminAnnouncements')" name="announcements">
          <el-button type="primary" size="small" style="margin-bottom:10px" @click="openAdd">+ {{ store.t('adminAdd') }}</el-button>
          <el-table :data="data.announcements" stripe>
            <el-table-column label="Title" min-width="250">
              <template #default="s">{{ store.L(s.row, 'title') }}</template>
            </el-table-column>
            <el-table-column prop="date" label="Date" width="120" />
            <el-table-column label="Actions" width="150">
              <template #default="s">
                <el-button size="small" text type="primary" @click="openEdit(s.row)">{{ store.t('adminEdit') }}</el-button>
                <el-button size="small" text type="danger" @click="remove(s.row)">{{ store.t('adminDelete') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane :label="store.t('adminFaq')" name="faq">
          <el-button type="primary" size="small" style="margin-bottom:10px" @click="openAdd">+ {{ store.t('adminAdd') }}</el-button>
          <el-table :data="data.faq" stripe>
            <el-table-column label="Question" min-width="220">
              <template #default="s">{{ store.L(s.row, 'question') }}</template>
            </el-table-column>
            <el-table-column prop="category" label="Cat." width="110" />
            <el-table-column label="Keywords" min-width="160">
              <template #default="s">{{ (s.row.keywords || []).slice(0, 5).join(', ') }}</template>
            </el-table-column>
            <el-table-column label="Actions" width="150">
              <template #default="s">
                <el-button size="small" text type="primary" @click="openEdit(s.row)">{{ store.t('adminEdit') }}</el-button>
                <el-button size="small" text type="danger" @click="remove(s.row)">{{ store.t('adminDelete') }}</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane :label="store.t('adminUsers')" name="users">
          <el-table :data="data.users" stripe>
            <el-table-column prop="name" label="Name" min-width="140" />
            <el-table-column prop="email" label="Email" min-width="200" />
            <el-table-column label="Role" width="110">
              <template #default="s">
                <el-tag size="small" :type="s.row.role === 'admin' ? 'danger' : 'primary'">{{ s.row.role }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>

      <el-dialog v-model="dialog.visible" :title="dialog.editingId ? store.t('adminEdit') : store.t('adminAdd')" width="560px">
        <el-form label-position="top">
          <template v-if="tab === 'faq'">
            <el-form-item :label="store.t('adminTitleField') + ' (question)'">
              <el-input v-model="form.question_en" />
            </el-form-item>
            <el-form-item label="问题（中文）">
              <el-input v-model="form.question_zh" />
            </el-form-item>
            <el-form-item label="Answer (EN)">
              <el-input v-model="form.answer_en" type="textarea" :rows="3" />
            </el-form-item>
            <el-form-item label="答案（中文）">
              <el-input v-model="form.answer_zh" type="textarea" :rows="3" />
            </el-form-item>
            <el-form-item label="Keywords (comma separated) / 关键词">
              <el-input v-model="form.keywords" placeholder="visa, extend, 签证, 延期" />
            </el-form-item>
            <el-form-item :label="store.t('adminCategory')">
              <el-input v-model="form.category" placeholder="visa" />
            </el-form-item>
          </template>
          <template v-else>
            <el-form-item :label="store.t('adminTitleField')">
              <el-input v-model="form.title_en" />
            </el-form-item>
            <el-form-item :label="store.t('adminTitleZhField')">
              <el-input v-model="form.title_zh" />
            </el-form-item>
            <el-form-item :label="store.t('adminContent')">
              <el-input v-model="form.content_en" type="textarea" :rows="3" />
            </el-form-item>
            <el-form-item :label="store.t('adminContentZh')">
              <el-input v-model="form.content_zh" type="textarea" :rows="3" />
            </el-form-item>
            <el-form-item :label="store.t('adminCategory')">
              <el-input v-model="form.category" placeholder="service / culture / office…" />
            </el-form-item>
            <el-form-item :label="store.t('adminDate')">
              <el-date-picker v-model="form.date" type="date" value-format="YYYY-MM-DD" style="width:100%" />
            </el-form-item>
            <el-form-item v-if="tab === 'events'" :label="store.t('adminTags')">
              <el-input v-model="form.tags" placeholder="culture, festival" />
            </el-form-item>
          </template>
        </el-form>
        <template #footer>
          <el-button @click="dialog.visible = false">{{ store.t('adminCancel') }}</el-button>
          <el-button type="primary" @click="save">{{ store.t('adminSave') }}</el-button>
        </template>
      </el-dialog>
    </div>`,
};
