/*
 * 校园四级备考助手 - Vue 应用逻辑
 * ------------------------------------------------------------------
 * 源码讲解主线：
 * 1. data：集中管理页面状态（当前页面、搜索条件、笔记表单等）；
 * 2. computed：根据状态派生数据（筛选结果、当前题目、统计数据）；
 * 3. methods：处理用户交互（导航、复制、增删笔记、本地存储）；
 * 4. mounted / beforeUnmount：注册和清理 hashchange 监听。
 *
 * 说明：本网站没有后端，所有数据来自 js/data.js 或浏览器 localStorage。
 */
(function () {
  'use strict';

  // 依赖缺失时给出明确提示，避免页面白屏。
  if (typeof Vue === 'undefined' || typeof window.CET4_DATA === 'undefined') {
    document.getElementById('app').innerHTML =
      '<div class="noscript">加载失败：请确认 vendor/vue.global.prod.js 与 js/data.js 路径正确。</div>';
    return;
  }

  const { createApp } = Vue;
  const DATA = window.CET4_DATA;

  // localStorage 的键名加上版本号，便于以后升级数据结构。
  const STORAGE_KEY = 'cet4-assistant-notes-v1';

  createApp({
    /** 所有响应式状态集中定义在这里 */
    data() {
      return {
        // ---- 静态配置与数据源 ----
        navItems: DATA.navigation,
        featureCards: DATA.featureCards,
        wordCategories: DATA.wordCategories,
        words: DATA.words,
        writingTemplates: DATA.writingTemplates,
        translationExercises: DATA.translationExercises,
        noteTags: DATA.noteTags,

        // ---- 页面导航 ----
        currentRoute: window.location.hash.replace(/^#\/?/, '') || 'home',

        // ---- 词汇页状态 ----
        wordSearch: '',
        wordCategory: '全部',
        showAllMeanings: false, // 全局释义开关
        toggledWords: {}, // 单个单词的释义覆盖状态：{ abandon: true }

        // ---- 翻译页状态 ----
        currentTranslationIndex: 0,
        translationDrafts: {}, // 暂存每道题的手写答案
        visibleReferences: {}, // 记录哪些题已经展开参考答案

        // ---- 笔记页状态 ----
        notes: [],
        noteForm: { title: '', tag: '词汇', content: '' },
        editingNoteId: null,
        noteSearch: '',
        noteTagFilter: '全部',

        // ---- 单词对对碰游戏状态 ----
        // 每张卡片由同一个单词派生出「英文卡」和「释义卡」，pairId 相同即为一对。
        matchCards: [], // 打乱后的卡片数组
        matchSelection: [], // 当前翻开的卡片下标，最多同时两张
        matchMatchedCount: 0, // 已成功配对的组数
        matchAttempts: 0, // 翻牌尝试次数（两张为一次）
        matchSeconds: 0, // 本局用时（秒）
        matchStarted: false, // 是否已翻开第一张牌（用于启动计时）
        matchLocked: false, // 判定过程中短暂锁定，防止连点
        matchTimer: null, // 计时器句柄

        // ---- 单词默写练习状态 ----
        dictationMode: 'en2cn', // en2cn：看英文写中文；cn2en：看中文写英文
        dictationSize: 8, // 本轮题量，可切换 5 / 8 / 10
        dictationQueue: [], // 本轮抽取的单词列表
        dictationIndex: 0, // 当前题号
        dictationInput: '', // 用户当前输入的答案
        dictationResults: [], // 每道题的判定结果，按下标与题目对应

        // ---- 全局轻提示 ----
        toastMessage: '',
        toastTimer: null
      };
    },

    /** 派生数据：不重复存储，随依赖状态自动更新 */
    computed: {
      /** 顶部日期标签，让界面更有“今日学习”的氛围 */
      todayLabel() {
        const now = new Date();
        const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        return `${now.getMonth() + 1}月${now.getDate()}日 · ${weekdays[now.getDay()]}`;
      },

      /** 校验路由，非法地址统一回到首页 */
      currentView() {
        const validIds = this.navItems.map((item) => item.id);
        return validIds.includes(this.currentRoute) ? this.currentRoute : 'home';
      },

      /** 当前页面的标题和图标信息 */
      currentMeta() {
        return (
          this.navItems.find((item) => item.id === this.currentView) ||
          this.navItems[0]
        );
      },

      /** 首页统计卡片数据 */
      homeStats() {
        return [
          { label: '高频词汇', value: this.words.length, icon: 'book', tone: 'tone-indigo', hint: '每天 10 词' },
          { label: '写作模板', value: this.writingTemplates.length, icon: 'pen', tone: 'tone-amber', hint: '覆盖 6 类场景' },
          { label: '翻译练习', value: this.translationExercises.length, icon: 'translate', tone: 'tone-mint', hint: '中英对照' },
          { label: '我的笔记', value: this.notes.length, icon: 'note', tone: 'tone-rose', hint: '本地保存' }
        ];
      },

      /** 按关键词和分类筛选单词 */
      filteredWords() {
        const keyword = this.wordSearch.toLowerCase();
        return this.words.filter((word) => {
          const matchesCategory =
            this.wordCategory === '全部' || word.category === this.wordCategory;
          const searchable = `${word.word} ${word.meaning} ${word.example}`.toLowerCase();
          return matchesCategory && searchable.includes(keyword);
        });
      },

      /** 当前正在练习的翻译题 */
      currentExercise() {
        return this.translationExercises[this.currentTranslationIndex];
      },

      /** 按关键词和分类筛选笔记，并按更新时间倒序排列 */
      filteredNotes() {
        const keyword = this.noteSearch.toLowerCase();
        return this.notes
          .filter((note) => {
            const matchesTag =
              this.noteTagFilter === '全部' || note.tag === this.noteTagFilter;
            const searchable = `${note.title} ${note.content}`.toLowerCase();
            return matchesTag && searchable.includes(keyword);
          })
          .slice()
          .sort((a, b) => b.updatedAt - a.updatedAt);
      },

      /* ---------------- 单词对对碰派生数据 ---------------- */

      /** 本局总对数 */
      matchTotalPairs() {
        return this.matchCards.length / 2;
      },

      /** 配对进度百分比 */
      matchProgress() {
        return this.matchTotalPairs
          ? Math.round((this.matchMatchedCount / this.matchTotalPairs) * 100)
          : 0;
      },

      /** 配对准确率：成功对数 / 尝试次数 */
      matchAccuracy() {
        return this.matchAttempts
          ? Math.round((this.matchMatchedCount / this.matchAttempts) * 100)
          : 100;
      },

      /** 是否全部配对完成 */
      matchFinished() {
        return (
          this.matchTotalPairs > 0 &&
          this.matchMatchedCount === this.matchTotalPairs
        );
      },

      /** 计时文本 mm:ss */
      formattedMatchTime() {
        const minutes = String(Math.floor(this.matchSeconds / 60)).padStart(2, '0');
        const seconds = String(this.matchSeconds % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
      },

      /* ---------------- 单词默写派生数据 ---------------- */

      /** 当前正在默写的单词 */
      dictationCurrentWord() {
        return this.dictationQueue[this.dictationIndex] || null;
      },

      /** 当前题目的判定结果（已作答才存在） */
      dictationCurrentResult() {
        return this.dictationResults[this.dictationIndex] || null;
      },

      /** 已完成题数 */
      dictationAnsweredCount() {
        return this.dictationResults.length;
      },

      /** 答对题数 */
      dictationCorrectCount() {
        return this.dictationResults.filter((item) => item.correct).length;
      },

      /** 正确率百分比 */
      dictationAccuracy() {
        const total = this.dictationAnsweredCount;
        return total
          ? Math.round((this.dictationCorrectCount / total) * 100)
          : 0;
      },

      /** 本轮是否全部作答完毕 */
      dictationFinished() {
        return (
          this.dictationQueue.length > 0 &&
          this.dictationAnsweredCount >= this.dictationQueue.length
        );
      },

      /** 默写正确答案（随模式与当前单词变化） */
      dictationAnswer() {
        const word = this.dictationCurrentWord;
        if (!word) return '';
        return this.dictationMode === 'en2cn' ? word.meaning : word.word;
      }
    },

    /** 用户交互方法 */
    methods: {
      /** 从 URL hash 中读取页面名，例如 #/writing -> writing */
      readRouteFromHash() {
        const raw = window.location.hash.replace(/^#\/?/, '') || 'home';
        const validIds = this.navItems.map((item) => item.id);
        return validIds.includes(raw) ? raw : 'home';
      },

      /** 切换页面：修改 hash，支持浏览器前进/后退与刷新保持 */
      navigate(viewId) {
        this.currentRoute = viewId;
        const targetHash = `#/${viewId}`;
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },

      /** hashchange 事件回调 */
      handleHashChange() {
        this.currentRoute = this.readRouteFromHash();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },

      /** 一键显示/隐藏所有释义，同时清除单个单词的覆盖状态 */
      toggleAllMeanings() {
        this.showAllMeanings = !this.showAllMeanings;
        this.toggledWords = {};
      },

      /**
       * 判断某个单词当前是否显示释义
       * 注意：这里必须用 `in` 而不是 hasOwnProperty。
       * Vue 3 的响应式代理会追踪 `in` 操作，但不会追踪 hasOwnProperty，
       * 否则点击后数据虽然变了，页面却不会重新渲染。
       */
      isWordRevealed(word) {
        return word in this.toggledWords
          ? this.toggledWords[word]
          : this.showAllMeanings;
      },

      /** 单独切换某个单词的释义显示状态 */
      toggleWordMeaning(word) {
        this.toggledWords[word] = !this.isWordRevealed(word);
      },

      /**
       * 复制文本到剪贴板
       * 优先使用现代 Clipboard API；
       * file:// 或旧浏览器不支持时，降级为隐藏 textarea + execCommand。
       */
      async copyText(text) {
        let copied = false;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            copied = true;
          } else {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.top = '-9999px';
            document.body.appendChild(textarea);
            textarea.select();
            copied = document.execCommand('copy');
            document.body.removeChild(textarea);
          }
          this.showToast(copied ? '模板已复制到剪贴板' : '复制失败，请手动选择文本');
        } catch (error) {
          this.showToast('复制失败，请手动选择文本');
        }
      },

      /** 判断某道题是否展开参考答案 */
      isReferenceVisible(id) {
        return Boolean(this.visibleReferences[id]);
      },

      /** 展开/收起参考答案 */
      toggleReference(id) {
        this.visibleReferences[id] = !this.isReferenceVisible(id);
      },

      /** 保存翻译草稿（仅当前页面会话内有效） */
      updateTranslationDraft(id, event) {
        this.translationDrafts[id] = event.target.value;
      },

      /** 上一题 */
      prevExercise() {
        if (this.currentTranslationIndex > 0) {
          this.currentTranslationIndex -= 1;
        }
      },

      /** 下一题 */
      nextExercise() {
        if (this.currentTranslationIndex < this.translationExercises.length - 1) {
          this.currentTranslationIndex += 1;
        }
      },

      /** 从 localStorage 读取笔记，数据损坏时自动重置 */
      loadNotes() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          this.notes = Array.isArray(parsed) ? parsed : [];
        } catch (error) {
          console.warn('读取本地笔记失败，已重置为空列表：', error);
          this.notes = [];
        }
      },

      /** 将当前笔记列表写入 localStorage */
      persistNotes() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes));
        } catch (error) {
          this.showToast('浏览器存储不可用，笔记仅保留在当前页面');
        }
      },

      /** 新增或更新笔记 */
      saveNote() {
        if (!this.noteForm.title || !this.noteForm.content) {
          this.showToast('请先填写标题和内容');
          return;
        }

        const now = Date.now();

        if (this.editingNoteId) {
          const index = this.notes.findIndex((note) => note.id === this.editingNoteId);
          if (index !== -1) {
            this.notes[index] = {
              ...this.notes[index],
              ...this.noteForm,
              updatedAt: now
            };
            this.showToast('笔记已更新');
          }
          this.editingNoteId = null;
        } else {
          this.notes.push({
            id: `note-${now}-${Math.random().toString(36).slice(2, 7)}`,
            title: this.noteForm.title,
            tag: this.noteForm.tag,
            content: this.noteForm.content,
            createdAt: now,
            updatedAt: now
          });
          this.showToast('笔记已添加');
        }

        this.noteForm = { title: '', tag: '词汇', content: '' };
        this.persistNotes();
      },

      /** 将笔记内容填入左侧表单，进入编辑状态 */
      editNote(note) {
        this.editingNoteId = note.id;
        this.noteForm = {
          title: note.title,
          tag: note.tag,
          content: note.content
        };
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },

      /** 退出编辑状态 */
      cancelEdit() {
        this.editingNoteId = null;
        this.noteForm = { title: '', tag: '词汇', content: '' };
      },

      /** 删除笔记：二次确认，避免误删 */
      deleteNote(id) {
        const confirmed = window.confirm('确定删除这条笔记吗？此操作无法撤销。');
        if (!confirmed) return;

        this.notes = this.notes.filter((note) => note.id !== id);
        if (this.editingNoteId === id) this.cancelEdit();
        this.persistNotes();
        this.showToast('笔记已删除');
      },

      /** 时间戳格式化为 YYYY-MM-DD HH:mm */
      formatDate(timestamp) {
        const date = new Date(timestamp);
        if (Number.isNaN(date.getTime())) return '';
        const pad = (num) => String(num).padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
      },

      /** 中文分类映射为 CSS 类名 */
      tagClass(tag) {
        const map = {
          词汇: 'tag-vocabulary',
          写作: 'tag-writing',
          翻译: 'tag-translation',
          语法: 'tag-grammar',
          其他: 'tag-other'
        };
        return map[tag] || 'tag-other';
      },

      /* -------------------- 单词对对碰游戏 -------------------- */

      /** 洗牌工具：Fisher-Yates 算法，返回新数组，不修改原数组 */
      shuffleList(list) {
        const result = list.slice();
        for (let i = result.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          const temp = result[i];
          result[i] = result[j];
          result[j] = temp;
        }
        return result;
      },

      /** 开新局：随机抽 6 个单词，生成 6 对共 12 张卡并打乱 */
      startMatchGame() {
        this.stopMatchTimer();
        const picked = this.shuffleList(this.words).slice(0, 6);
        const cards = [];
        picked.forEach((word, index) => {
          cards.push({
            key: `m-${index}-en`,
            pairId: word.word,
            type: 'en',
            text: word.word,
            flipped: false,
            matched: false
          });
          cards.push({
            key: `m-${index}-cn`,
            pairId: word.word,
            type: 'cn',
            text: word.meaning,
            flipped: false,
            matched: false
          });
        });
        this.matchCards = this.shuffleList(cards);
        this.matchSelection = [];
        this.matchMatchedCount = 0;
        this.matchAttempts = 0;
        this.matchSeconds = 0;
        this.matchStarted = false;
        this.matchLocked = false;
      },

      /** 翻牌：翻开两张后判定是否同词的一英一中 */
      flipMatchCard(index) {
        // 判定动画期间锁定，避免连续点击造成状态错乱
        if (this.matchLocked) return;
        const card = this.matchCards[index];
        // 已翻开或已配对的卡片不再响应
        if (!card || card.flipped || card.matched) return;

        // 第一次翻牌时开始计时
        if (!this.matchStarted) {
          this.matchStarted = true;
          this.matchTimer = window.setInterval(() => {
            this.matchSeconds += 1;
          }, 1000);
        }

        card.flipped = true;
        this.matchSelection.push(index);
        if (this.matchSelection.length < 2) return;

        this.matchAttempts += 1;
        this.matchLocked = true;
        const firstIndex = this.matchSelection[0];
        const secondIndex = this.matchSelection[1];
        const first = this.matchCards[firstIndex];
        const second = this.matchCards[secondIndex];
        // 必须是同一个单词，且一张英文、一张释义才算配对成功
        const isMatched =
          first.pairId === second.pairId && first.type !== second.type;

        window.setTimeout(() => {
          if (isMatched) {
            first.matched = true;
            second.matched = true;
            this.matchMatchedCount += 1;
          } else {
            first.flipped = false;
            second.flipped = false;
          }
          this.matchSelection = [];
          this.matchLocked = false;

          // 全部配对完成：停止计时并提示成绩
          if (this.matchFinished) {
            this.stopMatchTimer();
            this.showToast(
              `恭喜全部配对成功！用时 ${this.formattedMatchTime()}`
            );
          }
        }, isMatched ? 320 : 750);
      },

      /** 停止计时器（重开、卸载、通关时调用） */
      stopMatchTimer() {
        if (this.matchTimer) {
          window.clearInterval(this.matchTimer);
          this.matchTimer = null;
        }
      },

      /* -------------------- 单词默写练习 -------------------- */

      /** 切换默写方向（英译中 / 中译英），切换后重新出题 */
      setDictationMode(mode) {
        if (this.dictationMode === mode) return;
        this.dictationMode = mode;
        this.startDictation();
      },

      /** 切换题量并重新出题 */
      setDictationSize(size) {
        this.dictationSize = size;
        this.startDictation();
      },

      /** 开始/重开默写：随机抽题，清空作答状态 */
      startDictation() {
        this.dictationQueue = this.shuffleList(this.words).slice(
          0,
          this.dictationSize
        );
        this.dictationIndex = 0;
        this.dictationInput = '';
        this.dictationResults = [];
      },

      /**
       * 归一化答案文本：忽略大小写、空格和常见标点，
       * 让用户输入 "well being" 或 "well-being" 都能被正确识别。
       */
      normalizeAnswerText(text) {
        return String(text || '')
          .toLowerCase()
          .replace(/[\s·.,，。;；:：!！?？'"“”‘’()（）\-_/]/g, '');
      },

      /** 判题：中译英精确匹配英文单词；英译中命中任一中文释义片段即可 */
      judgeDictation(word, input) {
        const answer = this.normalizeAnswerText(input);
        if (!answer) return false;

        if (this.dictationMode === 'cn2en') {
          return answer === this.normalizeAnswerText(word.word);
        }

        // 中文释义常有多个近义词，用分号/逗号切分后逐个比对
        const segments = String(word.meaning)
          .split(/[；;，,、/]/)
          .map((item) => this.normalizeAnswerText(item))
          .filter((item) => item.length >= 2);
        return segments.some(
          (segment) =>
            segment === answer ||
            segment.includes(answer) ||
            answer.includes(segment)
        );
      },

      /** 提交当前题答案 */
      submitDictation() {
        const word = this.dictationCurrentWord;
        // 已作答的题目不允许重复提交，避免统计被覆盖
        if (!word || this.dictationCurrentResult) return;
        const userAnswer = this.dictationInput.trim();
        if (!userAnswer) {
          this.showToast('请先写下你的答案');
          return;
        }

        const correct = this.judgeDictation(word, userAnswer);
        this.dictationResults[this.dictationIndex] = {
          word: word.word,
          userAnswer,
          answer: this.dictationAnswer,
          correct,
          skipped: false
        };
        this.dictationInput = '';
        this.showToast(correct ? '回答正确！' : '答错了，看看参考答案吧');
      },

      /** 跳过当前题：记为未答对，便于统计且不影响继续练习 */
      skipDictation() {
        const word = this.dictationCurrentWord;
        if (!word || this.dictationCurrentResult) return;
        this.dictationResults[this.dictationIndex] = {
          word: word.word,
          userAnswer: '',
          answer: this.dictationAnswer,
          correct: false,
          skipped: true
        };
        this.dictationInput = '';
      },

      /** 下一题 / 上一题 */
      nextDictation() {
        if (this.dictationIndex < this.dictationQueue.length - 1) {
          this.dictationIndex += 1;
          this.dictationInput = '';
        }
      },
      prevDictation() {
        if (this.dictationIndex > 0) {
          this.dictationIndex -= 1;
          this.dictationInput = '';
        }
      },

      /** 全局轻提示，2.2 秒后自动消失 */
      showToast(message) {
        window.clearTimeout(this.toastTimer);
        this.toastMessage = message;
        this.toastTimer = window.setTimeout(() => {
          this.toastMessage = '';
        }, 2200);
      }
    },

    /** 生命周期：页面加载后读取本地数据并监听路由变化 */
    mounted() {
      this.loadNotes();
      this.currentRoute = this.readRouteFromHash();
      // 进入页面时先初始化两个新模块的数据，保证视图首次渲染就有内容
      this.startMatchGame();
      this.startDictation();
      window.addEventListener('hashchange', this.handleHashChange);
    },

    /** 组件卸载时清理监听和定时器 */
    beforeUnmount() {
      window.removeEventListener('hashchange', this.handleHashChange);
      window.clearTimeout(this.toastTimer);
      this.stopMatchTimer();
    }
  }).mount('#app');
})();
