/* ============================================================
 * CampusEase — Intelligent FAQ Engine
 * ------------------------------------------------------------
 * A lightweight rule-based weighted keyword-matching engine over
 * a structured bilingual knowledge base. It runs entirely in the
 * browser (no server round-trip) and keeps working offline thanks
 * to the cached seed data — exactly as described in the thesis.
 * ============================================================ */
const FaqEngine = (() => {
  const STOP_EN = new Set([
    'a', 'an', 'the', 'is', 'are', 'am', 'do', 'does', 'did', 'how', 'what',
    'where', 'when', 'which', 'who', 'can', 'could', 'should', 'would', 'i',
    'my', 'me', 'we', 'our', 'you', 'your', 'to', 'of', 'for', 'and', 'or',
    'in', 'on', 'at', 'about', 'with', 'have', 'has', 'had', 'it', 'this',
    'that', 'these', 'those', 'want', 'need', 'get', 'please', 'tell', 'know',
  ]);
  const STOP_ZH = new Set([
    '的', '了', '吗', '呢', '吧', '啊', '怎么', '如何', '什么', '哪里', '哪个',
    '为什么', '时候', '我', '我们', '你', '你们', '要', '想', '需要', '是',
    '在', '有', '可以', '能', '请', '问', '一下', '知道', '告诉我',
  ]);

  function tokenize(text) {
    let s = String(text || '').toLowerCase()
      .replace(/[^\w一-龥]+/g, ' ');
    // strip Chinese stopwords (longest first) so zh phrases segment
    for (const sw of [...STOP_ZH].sort((a, b) => b.length - a.length)) {
      s = s.split(sw).join(' ');
    }
    const tokens = s.split(/\s+/).filter(w => w && !STOP_EN.has(w) && !STOP_ZH.has(w));
    // CJK bigrams act as light word segmentation for Chinese
    const out = [];
    for (const t of tokens) {
      out.push(t);
      if (/[一-龥]/.test(t) && t.length >= 2) {
        for (let i = 0; i < t.length - 1; i++) out.push(t.slice(i, i + 2));
      }
    }
    return [...new Set(out)];
  }

  /* Score one entry against the raw query:
       - coverage: share of the query's tokens that the entry's keywords explain (0-60 points)
       - phrase bonus: +20 per full keyword phrase found in the query (max 60 points)
     Synonym keywords therefore no longer dilute the denominator, and
     light prefix matching ("renewal" ~ "renew") handles word forms. */
  function scoreEntry(entry, query) {
    const q = String(query || '').toLowerCase();
    const qTokens = tokenize(query);
    if (!qTokens.length) return 0;
    const qTokenSet = new Set(qTokens);
    const covered = new Set();
    let phraseBonus = 0;
    for (const kw of entry.keywords || []) {
      const kwLow = kw.toLowerCase();
      if (q.includes(kwLow)) {
        phraseBonus += 20;
        for (const kt of tokenize(kw)) {
          if (qTokenSet.has(kt)) covered.add(kt);
        }
      } else {
        for (const kt of tokenize(kw)) {
          for (const qt of qTokens) {
            if (qt === kt || (kt.length >= 4 && qt.startsWith(kt))) {
              covered.add(qt);
              break;
            }
          }
        }
      }
    }
    const coverage = covered.size / qTokens.length;
    return Math.min(100, Math.round(coverage * 60 + Math.min(phraseBonus, 60)));
  }

  return {
    tokenize,
    scoreEntry,
    /* Return the top 3 matches with a percentage confidence. */
    search(entries, query) {
      return entries
        .map(entry => ({ entry, score: scoreEntry(entry, query) }))
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
    },
    /* Confidence thresholds used by the FAQ component. */
    THRESHOLD_CONFIDENT: 30,
    THRESHOLD_SUGGEST: 12,
  };
})();
