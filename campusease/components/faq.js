/* ============================================================
 * CampusEase — Intelligent FAQ assistant
 * ------------------------------------------------------------
 * Chat UI over the offline bilingual matching engine
 * (js/faq-engine.js). Adds conversation memory, read-aloud,
 * copy, voice input and quick-question chips.
 * Thresholds:
 *   >= 30%  -> confident answer
 *   >= 12%  -> show top suggestions
 *   else    -> contact fallback
 * ============================================================ */
window.VueComponents = window.VueComponents || {};

var ElMessage = ElementPlus.ElMessage;

window.VueComponents.FaqView = {
  name: 'FaqView',
  setup() {
    const store = useAppStore();
    const messages = Vue.ref([]);
    const input = Vue.ref('');
    const entries = Vue.ref([]);
    const thinking = Vue.ref(false);
    const chatBox = Vue.ref(null);
    const listening = Vue.ref(false);
    const speakingIndex = Vue.ref(-1);

    const synth = window.speechSynthesis || null;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const voiceSupported = !!SpeechRec;
    let recog = null;

    const chatKey = () => 'ce_chat_' + ((store.user && store.user.uid) || 'guest');

    function persist() {
      try {
        localStorage.setItem(chatKey(), JSON.stringify(messages.value.slice(-40)));
      } catch { /* storage unavailable */ }
    }

    function loadChat() {
      try {
        const arr = JSON.parse(localStorage.getItem(chatKey()));
        if (Array.isArray(arr)) messages.value = arr;
      } catch { /* ignore */ }
    }

    Vue.onMounted(async () => {
      entries.value = await DB.list('faq');
      loadChat();
      scrollDown();
      consumePending();
    });

    Vue.onUnmounted(() => {
      if (recog) { try { recog.stop(); } catch { /* ignore */ } }
      if (synth) synth.cancel();
    });

    function scrollDown() {
      Vue.nextTick(() => {
        if (chatBox.value) chatBox.value.scrollTop = chatBox.value.scrollHeight;
      });
    }

    function push(msg) {
      messages.value.push(msg);
      persist();
      scrollDown();
    }

    function ask(raw) {
      const q = String(raw || '').trim();
      if (!q || thinking.value) return;
      input.value = '';
      push({ role: 'user', text: q });
      thinking.value = true;
      setTimeout(() => {
        thinking.value = false;
        const results = FaqEngine.search(entries.value, q);
        const top = results[0];
        if (top && top.score >= FaqEngine.THRESHOLD_CONFIDENT) {
          push({
            role: 'bot',
            text: store.L(top.entry, 'answer'),
            meta: { score: top.score, question: store.L(top.entry, 'question') },
          });
        } else if (top && top.score >= FaqEngine.THRESHOLD_SUGGEST) {
          push({
            role: 'bot',
            text: store.lang === 'zh'
              ? '可能是这些问题（点击查看答案）：'
              : 'Maybe one of these (click to see the answer):',
            meta: { suggestions: results },
          });
        } else {
          push({ role: 'bot', text: store.t('faqFallback'), meta: { contact: true } });
          push({ role: 'bot', text: store.t('faqContact'), meta: { contact: true } });
        }
      }, 380);
    }

    function clickSuggestion(r) {
      push({ role: 'user', text: store.L(r.entry, 'question') });
      push({
        role: 'bot',
        text: store.L(r.entry, 'answer'),
        meta: { score: r.score, question: store.L(r.entry, 'question') },
      });
    }

    function clearChat() {
      messages.value = [];
      persist();
      ElMessage.success(store.t('chatCleared'));
    }

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        ElMessage.success(store.t('copied'));
      } catch {
        ElMessage.error(store.t('copiedFailed'));
      }
    }

    function speak(text, i) {
      if (!synth) { ElMessage.info(store.t('voiceUnsupported')); return; }
      if (speakingIndex.value === i) {
        synth.cancel();
        speakingIndex.value = -1;
        return;
      }
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = store.lang === 'zh' ? 'zh-CN' : 'en-US';
      u.rate = 0.98;
      u.onend = () => { if (speakingIndex.value === i) speakingIndex.value = -1; };
      u.onerror = () => { speakingIndex.value = -1; };
      speakingIndex.value = i;
      synth.speak(u);
    }

    function startVoice() {
      if (!SpeechRec) { ElMessage.info(store.t('voiceUnsupported')); return; }
      if (listening.value) {
        try { recog && recog.stop(); } catch { /* ignore */ }
        return;
      }
      recog = new SpeechRec();
      recog.lang = store.lang === 'zh' ? 'zh-CN' : 'en-US';
      recog.interimResults = false;
      recog.maxAlternatives = 1;
      recog.onstart = () => { listening.value = true; };
      recog.onend = () => { listening.value = false; };
      recog.onerror = e => {
        listening.value = false;
        if (e.error !== 'no-speech' && e.error !== 'aborted') {
          ElMessage.warning(store.t('voiceUnsupported'));
        }
      };
      recog.onresult = e => {
        const text = e.results[0][0].transcript;
        input.value = text;
        ask(text);
      };
      try {
        recog.start();
        ElMessage.info(store.t('listening'));
      } catch { listening.value = false; }
    }

    function consumePending() {
      if (!store.pendingFaqAsk || !entries.value.length) return;
      const q = store.pendingFaqAsk;
      store.pendingFaqAsk = '';
      ask(q);
    }

    Vue.watch(() => store.pendingFaqAsk, consumePending);

    const quick = Vue.computed(() => entries.value.slice(0, 4));

    return {
      store, icon, messages, input, entries, thinking, chatBox, quick,
      listening, speakingIndex, voiceSupported, synth,
      ask, clickSuggestion, clearChat, copyText, speak, startVoice,
    };
  },
  template: `
    <div class="container narrow">
      <h2 class="section-title">
        <span class="title-icon" v-html="icon('chat')"></span>{{ store.t('faqTitle') }}
        <el-button v-if="messages.length" size="small" text type="primary" style="margin-left:auto" @click="clearChat">
          <span class="btn-ic" v-html="icon('trash')"></span>{{ store.t('clearChat') }}
        </el-button>
      </h2>
      <p class="muted" style="margin-top:-6px">{{ store.t('faqHint') }}</p>

      <div class="assistant-status">
        <span class="online-dot"></span>
        <span>{{ store.t('assistantOnline') }}</span>
        <span class="assistant-count">· {{ entries.length }} {{ store.t('statFaq').toLowerCase() }}</span>
      </div>

      <div class="card chat-wrap" v-reveal>
        <div class="chat-box" ref="chatBox">
          <div v-for="(m, i) in messages" :key="i" class="msg-row" :class="m.role">
            <div class="bubble">
              <div>{{ m.text }}</div>
              <el-tag v-if="m.meta && m.meta.score !== undefined" size="small" type="success" effect="plain" style="margin-top:6px">
                {{ store.t('matchRate') }} {{ m.meta.score }}%
              </el-tag>
              <div v-if="m.meta && m.meta.suggestions" class="suggestions">
                <div v-for="s in m.meta.suggestions" :key="s.entry.id" class="suggestion" @click="clickSuggestion(s)">
                  <span>▸ {{ store.L(s.entry, 'question') }}</span>
                  <el-tag size="small" type="info">{{ s.score }}%</el-tag>
                </div>
              </div>
              <div v-if="m.role === 'bot' && !(m.meta && m.meta.suggestions)" class="bubble-actions">
                <button v-if="synth" class="bubble-action" @click="speak(m.text, i)"
                        :aria-label="speakingIndex === i ? store.t('stopReading') : store.t('readAloud')">
                  <span v-html="icon(speakingIndex === i ? 'close' : 'volume')"></span>
                  {{ speakingIndex === i ? store.t('stopReading') : store.t('readAloud') }}
                </button>
                <button class="bubble-action" @click="copyText(m.text)" :aria-label="store.t('copyAnswer')">
                  <span v-html="icon('copy')"></span>{{ store.t('copyAnswer') }}
                </button>
              </div>
            </div>
          </div>
          <div v-if="thinking" class="msg-row bot">
            <div class="bubble typing"><i></i><i></i><i></i></div>
          </div>
          <div v-if="!messages.length && !thinking" class="chat-welcome">
            <span class="chat-welcome-ic" v-html="icon('chat')"></span>
            <h3>{{ store.t('faqTitle') }}</h3>
            <p class="muted">{{ store.t('faqHint') }}</p>
          </div>
        </div>

        <div class="quick-chips" v-if="quick.length">
          <span class="quick-label">{{ store.t('quickQuestions') }}:</span>
          <button v-for="e in quick" :key="e.id" class="chip-btn" @click="ask(store.L(e, 'question'))">
            {{ store.L(e, 'question') }}
          </button>
        </div>

        <div class="chat-input">
          <div class="chat-input-row">
            <el-input v-model="input" :placeholder="store.t('faqPlaceholder')" size="large"
                      @keyup.enter="ask(input)">
              <template #append>
                <el-button type="primary" @click="ask(input)">{{ store.t('faqSend') }}</el-button>
              </template>
            </el-input>
            <el-tooltip v-if="voiceSupported" :content="listening ? store.t('listening') : store.t('voiceInput')" placement="top">
              <button class="mic-btn" :class="{ listening }" @click="startVoice" :aria-label="store.t('voiceInput')">
                <span v-html="icon('mic')"></span>
              </button>
            </el-tooltip>
          </div>
          <div class="chat-foot-note">
            <span class="online-dot small"></span>{{ store.t('offlineReady') }} · {{ store.t('faqContact') }}
          </div>
        </div>
      </div>
    </div>`,
};
