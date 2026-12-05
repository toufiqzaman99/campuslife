/* ============================================================
 * CampusEase — login / registration (split card with animated
 * education scene)
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;

window.VueComponents.AuthView = {
  name: 'AuthView',
  setup() {
    const store = useAppStore();
    const mode = Vue.ref('login');
    const form = Vue.reactive({ name: '', email: '', password: '' });
    const loading = Vue.ref(false);

    async function submit() {
      loading.value = true;
      try {
        if (mode.value === 'login') {
          await store.signIn(form.email, form.password);
          ElMessage.success(store.t('welcome') + '!');
        } else {
          if (!form.name.trim()) { ElMessage.warning(store.t('authName') + '?'); loading.value = false; return; }
          await store.signUp(form.name, form.email, form.password);
          ElMessage.success(store.t('welcome') + '!');
        }
        go('home');
      } catch (e) {
        ElMessage.error(e.message || 'Error');
      }
      loading.value = false;
    }

    return { store, mode, form, loading, submit, EDU_SCENE_SMALL };
  },
  template: `
    <div class="auth-wrap">
      <div class="card auth-card">
        <div class="auth-side">
          <span class="bubble-deco" style="width:90px;height:90px;top:8%;left:-24px"></span>
          <span class="bubble-deco" style="width:56px;height:56px;bottom:14%;right:6%;animation-delay:-3s"></span>
          <span class="bubble-deco" style="width:34px;height:34px;top:22%;right:16%;animation-delay:-5s"></span>
          <span v-html="EDU_SCENE_SMALL"></span>
          <div class="side-note">{{ store.t('authSideNote') }}</div>
        </div>
        <div class="auth-form">
          <div class="auth-logo"><span class="brand-badge big">CE</span></div>
          <h2 class="center serif" style="font-size:26px;font-weight:700">{{ mode === 'login' ? store.t('authLoginTitle') : store.t('authRegisterTitle') }}</h2>
          <p class="muted center">{{ store.t('appSlogan') }}</p>
          <el-form label-position="top" @submit.prevent="submit">
            <el-form-item v-if="mode === 'register'" :label="store.t('authName')">
              <el-input v-model="form.name" size="large" placeholder="Zhang San / John Smith" />
            </el-form-item>
            <el-form-item :label="store.t('authEmail')">
              <el-input v-model="form.email" size="large" type="email" placeholder="you@campus.edu" />
            </el-form-item>
            <el-form-item :label="store.t('authPassword')">
              <el-input v-model="form.password" size="large" type="password" show-password @keyup.enter="submit" />
            </el-form-item>
            <el-button type="primary" class="full" size="large" :loading="loading" @click="submit">
              {{ mode === 'login' ? store.t('authSubmitLogin') : store.t('authSubmitRegister') }}
            </el-button>
          </el-form>
          <p class="center switch-link">
            <a @click="mode = mode === 'login' ? 'register' : 'login'">
              {{ mode === 'login' ? store.t('authSwitchRegister') : store.t('authSwitchLogin') }}
            </a>
          </p>
          <el-alert :title="store.t('demoHint')" type="info" :closable="false" />
        </div>
      </div>
    </div>`,
};
