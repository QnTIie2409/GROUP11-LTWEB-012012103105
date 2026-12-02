/**
 * LingoI18n - Multi-language UI localization & automatic locale detection
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'lingo_ui_lang';
  const LOCALE_API_URL = 'api/locale.php';

  const SUPPORTED_UI_LANGS = [
    { code: 'vi', label: 'Tiếng Việt', short: 'VI', targetLang: 'vi' },
    { code: 'en', label: 'English', short: 'EN', targetLang: 'en' },
    { code: 'ja', label: '日本語', short: 'JA', targetLang: 'ja' },
    { code: 'ko', label: '한국어', short: 'KO', targetLang: 'ko' },
    { code: 'zh', label: '中文', short: 'ZH', targetLang: 'zh-CN' },
    { code: 'fr', label: 'Français', short: 'FR', targetLang: 'fr' },
    { code: 'de', label: 'Deutsch', short: 'DE', targetLang: 'de' },
    { code: 'es', label: 'Español', short: 'ES', targetLang: 'es' }
  ];

  const TRANSLATIONS = {
    vi: {
      'nav.flashcards': 'Flashcards',
      'nav.history': 'Lịch sử',
      'nav.theme': 'Chuyển đổi giao diện sáng/tối',
      'nav.signin': 'Đăng nhập',
      'nav.signout': 'Đăng xuất',
      'nav.langLabel': 'Ngôn ngữ giao diện',
      'hero.eyebrow': 'Một chút ngôn ngữ, vạn dặm kết nối',
      'hero.titleLine1': 'Tìm đúng từng câu chữ,',
      'hero.titleLine2': 'dù bạn ở bất cứ đâu.',
      'hero.description': 'Không gian gọn nhẹ cho các mẫu câu hằng ngày và tra cứu từ điển. Nhập cụm từ quen thuộc hoặc chọn một gợi ý bên dưới.',
      'panel.sourceLabel': 'Nội dung của bạn',
      'panel.sourcePlaceholder': 'Nhập câu chữ, hoặc chọn một mẫu câu bên dưới…',
      'panel.translateBtn': 'Dịch cụm từ',
      'panel.clearBtn': 'Xóa',
      'panel.clearTitle': 'Xóa văn bản',
      'panel.targetLabel': 'Bản dịch',
      'panel.liveStatus': '● Dịch trực tiếp',
      'panel.targetPlaceholder': 'Bản dịch sẽ hiển thị tại đây.',
      'panel.detected': 'Đã phát hiện: {lang}',
      'panel.swapBtn': 'Chuyển đổi ngôn ngữ',
      'panel.ocrBtn': 'Tải ảnh lên nhận diện chữ (OCR)',
      'panel.listenSourceBtn': 'Nghe phát âm',
      'panel.listenTargetBtn': 'Nghe bản dịch',
      'panel.micBtn': 'Ghi âm giọng nói',
      'panel.copyBtn': 'Sao chép bản dịch',
      'panel.starBtn': 'Lưu bản dịch',
      'panel.unstarBtn': 'Bỏ lưu bản dịch',
      'panel.closeBtn': 'Đóng',
      'lang.auto': 'Phát hiện ngôn ngữ',
      'lang.allSource': 'Tất cả ngôn ngữ nguồn',
      'lang.allTarget': 'Tất cả ngôn ngữ đích',
      'lang.searchSource': 'Tìm kiếm ngôn ngữ nguồn...',
      'lang.searchTarget': 'Tìm kiếm ngôn ngữ đích...',
      'lang.searchPlaceholder': 'Tìm kiếm ngôn ngữ...',
      'lang.noResults': 'Không tìm thấy ngôn ngữ phù hợp',
      'spotlight.badge': 'Đang chọn',
      'spotlight.translating': 'Đang dịch...',
      'spotlight.error': 'Không thể dịch nhanh từ này.',
      'spotlight.save': '☆ Lưu từ',
      'spotlight.saved': '★ Đã lưu',
      'spotlight.translateSolo': 'Dịch riêng',
      'spotlight.speakSource': 'Nghe từ đang chọn',
      'spotlight.speakTarget': 'Nghe nghĩa',
      'spotlight.close': 'Đóng dịch nhanh',
      'spotlight.savedToast': 'Đã lưu từ vào lịch sử & Flashcards',
      'phrase.title': 'Bắt đầu với một mẫu câu',
      'phrase.subtitle': 'Chạm vào một mẫu câu để xem bản dịch ngay.',
      'phrase.relatedTo': 'Cụm từ & đoạn văn liên quan đến “{word}”',
      'phrase.resetBtn': 'Mẫu mặc định',
      'phrase.note': 'Thêm một chút thấu hiểu, mở ra cả thế giới. Dịch từng câu chữ, khám phá nhiều hơn.',
      'context.badge': 'Đoạn văn ngữ cảnh · {word}',
      'context.listen': 'Nghe đoạn văn',
      'context.translateMain': 'Dịch đoạn văn này →',
      'context.translateInline': 'Dịch nhanh bên dưới',
      'context.translationLabel': 'Bản dịch {lang}',
      'context.translating': 'Đang dịch đoạn văn...',
      'context.noResult': 'Không có kết quả dịch.',
      'context.error': 'Không thể dịch đoạn văn lúc này.',
      'dict.idle': 'Nhập hoặc chọn một từ ở trên để xem nghĩa, phiên âm, ví dụ và từ đồng nghĩa...',
      'dict.lookingUp': 'Đang tra cứu {word}…',
      'dict.empty': 'Không tìm thấy mục từ điển cho "{word}".',
      'dict.error': 'Tra từ điển tạm thời không khả dụng. Tính năng dịch vẫn hoạt động bình thường.',
      'dict.synonyms': 'Từ đồng nghĩa & liên quan',
      'dict.examples': 'Ví dụ',
      'dict.pronounce': 'Phát âm {word}',
      'history.title': 'Lịch sử dịch',
      'history.all': 'Tất cả',
      'history.starred': 'Đã gắn sao',
      'history.clearAll': 'Xóa toàn bộ lịch sử',
      'history.empty': 'Chưa có lịch sử dịch',
      'history.emptyStarred': 'Chưa có bản dịch nào được gắn sao',
      'history.deleteBtn': 'Xóa',
      'history.deleteAria': 'Xóa khỏi lịch sử',
      'history.confirmClear': 'Bạn có chắc chắn muốn xóa toàn bộ lịch sử dịch không?',
      'history.clearedToast': 'Đã xóa toàn bộ lịch sử',
      'history.savedToast': 'Đã lưu bản dịch',
      'history.unsavedToast': 'Đã xóa khỏi danh sách đã lưu',
      'toast.copied': 'Đã sao chép vào bộ nhớ tạm',
      'toast.copyError': 'Không thể sao chép văn bản',
      'toast.translateError': 'Không thể kết nối máy chủ dịch. Vui lòng thử lại.',
      'toast.ttsUnsupported': 'Trình duyệt không hỗ trợ phát âm ngôn ngữ này.',
      'toast.ttsError': 'Không thể phát âm thanh.',
      'auth.loginTitle': 'Đăng nhập',
      'auth.registerTitle': 'Đăng ký tài khoản',
      'auth.continueGoogle': 'Tiếp tục với Google',
      'auth.loadingGoogle': 'Đang tải Google Sign-In...',
      'auth.orEmail': 'hoặc tiếp tục bằng email',
      'auth.tabLogin': 'Đăng nhập',
      'auth.tabRegister': 'Đăng ký',
      'auth.email': 'Email',
      'auth.password': 'Mật khẩu',
      'auth.passwordPlaceholder': 'Nhập mật khẩu',
      'auth.displayName': 'Tên hiển thị',
      'auth.displayNamePlaceholder': 'Ví dụ: Minh Anh (không bắt buộc)',
      'auth.passwordMinPlaceholder': 'Ít nhất 6 ký tự',
      'auth.confirmPassword': 'Xác nhận mật khẩu',
      'auth.confirmPasswordPlaceholder': 'Nhập lại mật khẩu',
      'auth.submitLogin': 'Đăng nhập',
      'auth.submitRegister': 'Đăng ký',
      'auth.loggingIn': 'Đang đăng nhập...',
      'auth.registering': 'Đang tạo tài khoản...',
      'auth.copy': 'Sao chép',
      'auth.copied': 'Đã chép',
      'flashcards.title': 'Flashcards',
      'flashcards.emptyTitle': 'Chưa có thẻ ghi nhớ nào được gắn sao',
      'flashcards.emptyDesc': 'Hãy bấm ngôi sao ở bản dịch hoặc lịch sử dịch để học dưới dạng Flashcard.',
      'flashcards.shuffle': 'Xáo trộn',
      'flashcards.unstar': 'Bỏ sao',
      'flashcards.sourceLabel': 'Gốc ({lang})',
      'flashcards.translationLabel': 'Bản dịch ({lang})',
      'flashcards.tapToFlip': 'Chạm vào thẻ để lật',
      'flashcards.tapToFlipBack': 'Chạm để lật lại',
      'flashcards.prev': '← Trước',
      'flashcards.flip': 'Lật thẻ',
      'flashcards.next': 'Tiếp →',
      'flashcards.shuffledToast': 'Đã xáo trộn thẻ học',
      'flashcards.unstarredToast': 'Đã bỏ gắn sao khỏi flashcard',
      'footer.tagline': 'Kết nối mỗi ngày. Tiếng Việt, tiếng Anh — và nhiều ngôn ngữ khác.',
      'footer.groupLink': 'Trang Nhóm 11'
    },
    en: {
      'nav.flashcards': 'Flashcards',
      'nav.history': 'History',
      'nav.theme': 'Toggle light/dark theme',
      'nav.signin': 'Sign in',
      'nav.signout': 'Sign out',
      'nav.langLabel': 'Interface language',
      'hero.eyebrow': 'A little language goes a long way',
      'hero.titleLine1': 'Find the right words,',
      'hero.titleLine2': 'wherever you are.',
      'hero.description': 'A simple space for everyday phrases and instant dictionary lookup. Type a familiar expression or start with one below.',
      'panel.sourceLabel': 'Your words',
      'panel.sourcePlaceholder': 'Type a phrase, or choose an example below…',
      'panel.translateBtn': 'Translate phrase',
      'panel.clearBtn': 'Clear',
      'panel.clearTitle': 'Clear text',
      'panel.targetLabel': 'Translation',
      'panel.liveStatus': '● Live translation',
      'panel.targetPlaceholder': 'Your translation will appear here.',
      'panel.detected': 'Detected: {lang}',
      'panel.swapBtn': 'Swap languages',
      'panel.ocrBtn': 'Upload image for text recognition (OCR)',
      'panel.listenSourceBtn': 'Listen to source text',
      'panel.listenTargetBtn': 'Listen to translation',
      'panel.micBtn': 'Voice input',
      'panel.copyBtn': 'Copy translation',
      'panel.starBtn': 'Save translation',
      'panel.unstarBtn': 'Remove from saved',
      'panel.closeBtn': 'Close',
      'lang.auto': 'Detect language',
      'lang.allSource': 'All source languages',
      'lang.allTarget': 'All target languages',
      'lang.searchSource': 'Search source language...',
      'lang.searchTarget': 'Search target language...',
      'lang.searchPlaceholder': 'Search language...',
      'lang.noResults': 'No matching language found',
      'spotlight.badge': 'Selected',
      'spotlight.translating': 'Translating...',
      'spotlight.error': 'Unable to quick-translate this word.',
      'spotlight.save': '☆ Save word',
      'spotlight.saved': '★ Saved',
      'spotlight.translateSolo': 'Translate solo',
      'spotlight.speakSource': 'Listen to selected text',
      'spotlight.speakTarget': 'Listen to meaning',
      'spotlight.close': 'Close quick translation',
      'spotlight.savedToast': 'Saved word to history & Flashcards',
      'phrase.title': 'Start with a phrase',
      'phrase.subtitle': 'Tap one to see it translated.',
      'phrase.relatedTo': 'Phrases & passage related to “{word}”',
      'phrase.resetBtn': 'Default phrases',
      'phrase.note': 'A little understanding, a world of possibilities. Translate words, discover more.',
      'context.badge': 'Context passage · {word}',
      'context.listen': 'Listen',
      'context.translateMain': 'Translate this passage →',
      'context.translateInline': 'Quick translate below',
      'context.translationLabel': '{lang} translation',
      'context.translating': 'Translating passage...',
      'context.noResult': 'No translation result available.',
      'context.error': 'Unable to translate passage right now.',
      'dict.idle': 'Enter or select a word above to view definitions, phonetics, examples, and synonyms...',
      'dict.lookingUp': 'Looking up {word}…',
      'dict.empty': 'No dictionary entry found for "{word}".',
      'dict.error': 'Dictionary lookup is temporarily unavailable. Translation still works normally.',
      'dict.synonyms': 'Synonyms & related',
      'dict.examples': 'Examples',
      'dict.pronounce': 'Pronounce {word}',
      'history.title': 'Translation History',
      'history.all': 'All',
      'history.starred': 'Starred',
      'history.clearAll': 'Clear all history',
      'history.empty': 'No translation history yet',
      'history.emptyStarred': 'No starred translations yet',
      'history.deleteBtn': 'Delete',
      'history.deleteAria': 'Remove from history',
      'history.confirmClear': 'Are you sure you want to clear all translation history?',
      'history.clearedToast': 'Cleared all history',
      'history.savedToast': 'Translation saved',
      'history.unsavedToast': 'Removed from saved',
      'toast.copied': 'Copied to clipboard',
      'toast.copyError': 'Unable to copy text',
      'toast.translateError': 'Could not reach translation server. Please try again.',
      'toast.ttsUnsupported': 'Browser does not support speech synthesis for this language.',
      'toast.ttsError': 'Unable to play audio.',
      'auth.loginTitle': 'Sign in',
      'auth.registerTitle': 'Create account',
      'auth.continueGoogle': 'Continue with Google',
      'auth.loadingGoogle': 'Loading Google Sign-In...',
      'auth.orEmail': 'or continue with email',
      'auth.tabLogin': 'Sign in',
      'auth.tabRegister': 'Register',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.passwordPlaceholder': 'Enter password',
      'auth.displayName': 'Display name',
      'auth.displayNamePlaceholder': 'e.g. Alex (optional)',
      'auth.passwordMinPlaceholder': 'At least 6 characters',
      'auth.confirmPassword': 'Confirm password',
      'auth.confirmPasswordPlaceholder': 'Re-enter password',
      'auth.submitLogin': 'Sign in',
      'auth.submitRegister': 'Register',
      'auth.loggingIn': 'Signing in...',
      'auth.registering': 'Creating account...',
      'auth.copy': 'Copy',
      'auth.copied': 'Copied',
      'flashcards.title': 'Flashcards',
      'flashcards.emptyTitle': 'No starred flashcards yet',
      'flashcards.emptyDesc': 'Star any translation in the workspace or history drawer to study it as a flashcard.',
      'flashcards.shuffle': 'Shuffle',
      'flashcards.unstar': 'Unstar',
      'flashcards.sourceLabel': 'Source ({lang})',
      'flashcards.translationLabel': 'Translation ({lang})',
      'flashcards.tapToFlip': 'Click card to flip',
      'flashcards.tapToFlipBack': 'Click card to flip back',
      'flashcards.prev': '← Previous',
      'flashcards.flip': 'Flip card',
      'flashcards.next': 'Next →',
      'flashcards.shuffledToast': 'Flashcards shuffled',
      'flashcards.unstarredToast': 'Removed star from flashcard',
      'footer.tagline': 'Made for everyday connections. English & Vietnamese — and beyond.',
      'footer.groupLink': 'Group 11 Page'
    },
    ja: {
      'nav.flashcards': '単語帳',
      'nav.history': '履歴',
      'nav.theme': 'ライト/ダークテーマを切り替え',
      'nav.signin': 'ログイン',
      'nav.signout': 'ログアウト',
      'nav.langLabel': '表示言語',
      'hero.eyebrow': '少しの言葉で、世界が広がる',
      'hero.titleLine1': 'どこにいても、',
      'hero.titleLine2': 'ぴったりの言葉を。',
      'hero.description': '日常のフレーズと辞書検索のためのシンプルな空間。よく使う表現を入力するか、下の例から始めてみてください。',
      'panel.sourceLabel': 'あなたの言葉',
      'panel.sourcePlaceholder': 'フレーズを入力するか、下の例を選んでください…',
      'panel.translateBtn': 'フレーズを翻訳',
      'panel.clearBtn': 'クリア',
      'panel.clearTitle': 'テキストを消去',
      'panel.targetLabel': '翻訳結果',
      'panel.liveStatus': '● リアルタイム翻訳',
      'panel.targetPlaceholder': '翻訳結果がここに表示されます。',
      'panel.detected': '検出された言語: {lang}',
      'panel.swapBtn': '言語を入れ替える',
      'panel.ocrBtn': '画像から文字を認識 (OCR)',
      'panel.listenSourceBtn': '音声を聞く',
      'panel.listenTargetBtn': '翻訳を聞く',
      'panel.micBtn': '音声入力',
      'panel.copyBtn': '翻訳をコピー',
      'panel.starBtn': '翻訳を保存',
      'panel.unstarBtn': '保存を解除',
      'panel.closeBtn': '閉じる',
      'lang.auto': '言語を検出',
      'lang.allSource': 'すべての元の言語',
      'lang.allTarget': 'すべての翻訳先言語',
      'lang.searchSource': '元の言語を検索...',
      'lang.searchTarget': '翻訳先言語を検索...',
      'lang.searchPlaceholder': '言語を検索...',
      'lang.noResults': '一致する言語が見つかりません',
      'spotlight.badge': '選択中',
      'spotlight.translating': '翻訳中...',
      'spotlight.error': 'この単語をすぐ翻訳できませんでした。',
      'spotlight.save': '☆ 単語を保存',
      'spotlight.saved': '★ 保存済み',
      'spotlight.translateSolo': '単独で翻訳',
      'spotlight.speakSource': '選択した単語を聞く',
      'spotlight.speakTarget': '意味を聞く',
      'spotlight.close': 'クイック翻訳を閉じる',
      'spotlight.savedToast': '履歴と単語帳に保存しました',
      'phrase.title': 'フレーズから始める',
      'phrase.subtitle': 'タップするとすぐに翻訳されます。',
      'phrase.relatedTo': '「{word}」に関連するフレーズと例文',
      'phrase.resetBtn': '基本フレーズに戻す',
      'phrase.note': '少しの理解が、無限の可能性につながる。言葉を訳して、さらに発見しよう。',
      'context.badge': '文脈パッセージ · {word}',
      'context.listen': '音声を聞く',
      'context.translateMain': 'この文を翻訳 →',
      'context.translateInline': '下にクイック翻訳',
      'context.translationLabel': '{lang}の翻訳',
      'context.translating': '翻訳中...',
      'context.noResult': '翻訳結果がありません。',
      'context.error': '現在この文章を翻訳できません。',
      'dict.idle': '上の欄に単語を入力または選択すると、意味・発音記号・例文・類義語が表示されます...',
      'dict.lookingUp': '{word} を検索中…',
      'dict.empty': '"{word}" の辞書項目が見つかりません。',
      'dict.error': '辞書検索は一時的に利用できません。翻訳機能は通常通り動作します。',
      'dict.synonyms': '類義語・関連語',
      'dict.examples': '例文',
      'dict.pronounce': '{word} を発音',
      'history.title': '翻訳履歴',
      'history.all': 'すべて',
      'history.starred': 'お気に入り',
      'history.clearAll': '履歴をすべて削除',
      'history.empty': '翻訳履歴はまだありません',
      'history.emptyStarred': 'お気に入りの翻訳はまだありません',
      'history.deleteBtn': '削除',
      'history.deleteAria': '履歴から削除',
      'history.confirmClear': '翻訳履歴をすべて削除しますか？',
      'history.clearedToast': '履歴をすべて削除しました',
      'history.savedToast': '翻訳を保存しました',
      'history.unsavedToast': '保存済みから削除しました',
      'toast.copied': 'クリップボードにコピーしました',
      'toast.copyError': 'テキストをコピーできませんでした',
      'toast.translateError': '翻訳サーバーに接続できません。もう一度お試しください。',
      'toast.ttsUnsupported': 'このブラウザはこの言語の音声合成に対応していません。',
      'toast.ttsError': '音声を再生できませんでした。',
      'auth.loginTitle': 'ログイン',
      'auth.registerTitle': 'アカウント作成',
      'auth.continueGoogle': 'Googleで続行',
      'auth.loadingGoogle': 'Googleログインを読み込み中...',
      'auth.orEmail': 'またはメールで続行',
      'auth.tabLogin': 'ログイン',
      'auth.tabRegister': '新規登録',
      'auth.email': 'メール',
      'auth.password': 'パスワード',
      'auth.passwordPlaceholder': 'パスワードを入力',
      'auth.displayName': '表示名',
      'auth.displayNamePlaceholder': '例: Kenji (任意)',
      'auth.passwordMinPlaceholder': '6文字以上',
      'auth.confirmPassword': 'パスワード確認',
      'auth.confirmPasswordPlaceholder': 'パスワードを再入力',
      'auth.submitLogin': 'ログイン',
      'auth.submitRegister': '登録する',
      'auth.loggingIn': 'ログイン中...',
      'auth.registering': 'アカウント作成中...',
      'auth.copy': 'コピー',
      'auth.copied': 'コピー済み',
      'flashcards.title': '単語カード',
      'flashcards.emptyTitle': 'お気に入りの単語カードがありません',
      'flashcards.emptyDesc': '翻訳結果や履歴の星マークを押すと、単語カードで学習できます。',
      'flashcards.shuffle': 'シャッフル',
      'flashcards.unstar': '星を外す',
      'flashcards.sourceLabel': '原文 ({lang})',
      'flashcards.translationLabel': '訳文 ({lang})',
      'flashcards.tapToFlip': 'カードをクリックして裏返す',
      'flashcards.tapToFlipBack': 'クリックして表に戻す',
      'flashcards.prev': '← 前へ',
      'flashcards.flip': '裏返す',
      'flashcards.next': '次へ →',
      'flashcards.shuffledToast': '単語カードをシャッフルしました',
      'flashcards.unstarredToast': '単語カードのお気に入りを解除しました',
      'footer.tagline': '毎日のつながりのために。英語・ベトナム語、そしてその先へ。',
      'footer.groupLink': 'グループ11 ページ'
    },
    ko: {
      'nav.flashcards': '플래시카드',
      'nav.history': '기록',
      'nav.theme': '라이트/다크 테마 전환',
      'nav.signin': '로그인',
      'nav.signout': '로그아웃',
      'nav.langLabel': '화면 언어',
      'hero.eyebrow': '작은 언어가 큰 연결을 만듭니다',
      'hero.titleLine1': '어디에 있든,',
      'hero.titleLine2': '알맞은 말을 찾아보세요.',
      'hero.description': '일상 표현과 사전 검색을 위한 깔끔한 공간입니다. 자주 쓰는 표현을 입력하거나 아래 예시로 시작해 보세요.',
      'panel.sourceLabel': '입력할 문장',
      'panel.sourcePlaceholder': '문구를 입력하거나 아래 예시를 선택하세요…',
      'panel.translateBtn': '문구 번역',
      'panel.clearBtn': '지우기',
      'panel.clearTitle': '텍스트 지우기',
      'panel.targetLabel': '번역',
      'panel.liveStatus': '● 실시간 번역',
      'panel.targetPlaceholder': '번역 결과가 여기에 표시됩니다.',
      'panel.detected': '감지된 언어: {lang}',
      'panel.swapBtn': '언어 전환',
      'panel.ocrBtn': '이미지 문자 인식 (OCR)',
      'panel.listenSourceBtn': '음성 듣기',
      'panel.listenTargetBtn': '번역 듣기',
      'panel.micBtn': '음성 입력',
      'panel.copyBtn': '번역 복사',
      'panel.starBtn': '번역 저장',
      'panel.unstarBtn': '저장 해제',
      'panel.closeBtn': '닫기',
      'lang.auto': '언어 감지',
      'lang.allSource': '모든 원본 언어',
      'lang.allTarget': '모든 대상 언어',
      'lang.searchSource': '원본 언어 검색...',
      'lang.searchTarget': '대상 언어 검색...',
      'lang.searchPlaceholder': '언어 검색...',
      'lang.noResults': '일치하는 언어가 없습니다',
      'spotlight.badge': '선택됨',
      'spotlight.translating': '번역 중...',
      'spotlight.error': '이 단어를 바로 번역할 수 없습니다.',
      'spotlight.save': '☆ 단어 저장',
      'spotlight.saved': '★ 저장됨',
      'spotlight.translateSolo': '단독 번역',
      'spotlight.speakSource': '선택한 단어 듣기',
      'spotlight.speakTarget': '뜻 듣기',
      'spotlight.close': '빠른 번역 닫기',
      'spotlight.savedToast': '기록 및 플래시카드에 저장되었습니다',
      'phrase.title': '예시 문구로 시작하기',
      'phrase.subtitle': '문구를 누르면 바로 번역됩니다.',
      'phrase.relatedTo': '“{word}” 관련 문구 및 문맥 예문',
      'phrase.resetBtn': '기본 문구',
      'phrase.note': '작은 이해가 무한한 가능성을 엽니다. 단어를 번역하고 더 넓게 알아보세요.',
      'context.badge': '문맥 예문 · {word}',
      'context.listen': '듣기',
      'context.translateMain': '이 문단 번역 →',
      'context.translateInline': '아래에 빠른 번역',
      'context.translationLabel': '{lang} 번역',
      'context.translating': '문단 번역 중...',
      'context.noResult': '번역 결과가 없습니다.',
      'context.error': '지금은 문단을 번역할 수 없습니다.',
      'dict.idle': '위에서 단어를 입력하거나 선택하면 뜻, 발음 기호, 예문 및 유의어를 볼 수 있습니다...',
      'dict.lookingUp': '{word} 검색 중…',
      'dict.empty': '"{word}"에 대한 사전 항목이 없습니다.',
      'dict.error': '사전 검색을 일시적으로 사용할 수 없습니다. 번역 기능은 정상 작동합니다.',
      'dict.synonyms': '유의어 및 관련어',
      'dict.examples': '예문',
      'dict.pronounce': '{word} 발음',
      'history.title': '번역 기록',
      'history.all': '전체',
      'history.starred': '즐겨찾기',
      'history.clearAll': '모든 기록 지우기',
      'history.empty': '아직 번역 기록이 없습니다',
      'history.emptyStarred': '즐겨찾기한 번역이 없습니다',
      'history.deleteBtn': '삭제',
      'history.deleteAria': '기록에서 삭제',
      'history.confirmClear': '모든 번역 기록을 삭제하시겠습니까?',
      'history.clearedToast': '모든 기록을 지웠습니다',
      'history.savedToast': '번역이 저장되었습니다',
      'history.unsavedToast': '저장 목록에서 제거되었습니다',
      'toast.copied': '클립보드에 복사되었습니다',
      'toast.copyError': '텍스트를 복사할 수 없습니다',
      'toast.translateError': '번역 서버에 연결할 수 없습니다. 다시 시도해 주세요.',
      'toast.ttsUnsupported': '이 브라우저는 해당 언어의 음성 합성을 지원하지 않습니다.',
      'toast.ttsError': '오디오를 재생할 수 없습니다.',
      'auth.loginTitle': '로그인',
      'auth.registerTitle': '회원가입',
      'auth.continueGoogle': 'Google로 계속하기',
      'auth.loadingGoogle': 'Google 로그인 불러오는 중...',
      'auth.orEmail': '또는 이메일로 계속',
      'auth.tabLogin': '로그인',
      'auth.tabRegister': '회원가입',
      'auth.email': '이메일',
      'auth.password': '비밀번호',
      'auth.passwordPlaceholder': '비밀번호 입력',
      'auth.displayName': '표시 이름',
      'auth.displayNamePlaceholder': '예: Minho (선택)',
      'auth.passwordMinPlaceholder': '최소 6자',
      'auth.confirmPassword': '비밀번호 확인',
      'auth.confirmPasswordPlaceholder': '비밀번호 다시 입력',
      'auth.submitLogin': '로그인',
      'auth.submitRegister': '가입하기',
      'auth.loggingIn': '로그인 중...',
      'auth.registering': '계정 생성 중...',
      'auth.copy': '복사',
      'auth.copied': '복사됨',
      'flashcards.title': '플래시카드',
      'flashcards.emptyTitle': '즐겨찾기한 플래시카드가 없습니다',
      'flashcards.emptyDesc': '번역 화면이나 기록에서 별표를 눌러 플래시카드로 학습해 보세요.',
      'flashcards.shuffle': '섞기',
      'flashcards.unstar': '별표 해제',
      'flashcards.sourceLabel': '원문 ({lang})',
      'flashcards.translationLabel': '번역 ({lang})',
      'flashcards.tapToFlip': '카드를 눌러 뒤집기',
      'flashcards.tapToFlipBack': '눌러서 다시 뒤집기',
      'flashcards.prev': '← 이전',
      'flashcards.flip': '카드 뒤집기',
      'flashcards.next': '다음 →',
      'flashcards.shuffledToast': '플래시카드를 섞었습니다',
      'flashcards.unstarredToast': '플래시카드 별표가 해제되었습니다',
      'footer.tagline': '일상의 소통을 위해. 영어와 베트남어, 그리고 더 많은 언어로.',
      'footer.groupLink': '11조 페이지'
    },
    zh: {
      'nav.flashcards': '记忆卡',
      'nav.history': '历史记录',
      'nav.theme': '切换浅色/深色主题',
      'nav.signin': '登录',
      'nav.signout': '退出登录',
      'nav.langLabel': '界面语言',
      'hero.eyebrow': '只言片语，连接世界',
      'hero.titleLine1': '无论身在何处，',
      'hero.titleLine2': '都能找到恰当的表达。',
      'hero.description': '一个简洁实用的日常短语与词典查询空间。输入常用表达，或从下方的示例开始体验。',
      'panel.sourceLabel': '输入文本',
      'panel.sourcePlaceholder': '输入短语，或从下方选择一个示例…',
      'panel.translateBtn': '翻译短语',
      'panel.clearBtn': '清空',
      'panel.clearTitle': '清空文本',
      'panel.targetLabel': '翻译结果',
      'panel.liveStatus': '● 实时翻译',
      'panel.targetPlaceholder': '翻译结果将显示在这里。',
      'panel.detected': '检测到：{lang}',
      'panel.swapBtn': '互换语言',
      'panel.ocrBtn': '上传图片识别文字 (OCR)',
      'panel.listenSourceBtn': '朗读原文',
      'panel.listenTargetBtn': '朗读译文',
      'panel.micBtn': '语音输入',
      'panel.copyBtn': '复制译文',
      'panel.starBtn': '收藏翻译',
      'panel.unstarBtn': '取消收藏',
      'panel.closeBtn': '关闭',
      'lang.auto': '检测语言',
      'lang.allSource': '所有源语言',
      'lang.allTarget': '所有目标语言',
      'lang.searchSource': '搜索源语言...',
      'lang.searchTarget': '搜索目标语言...',
      'lang.searchPlaceholder': '搜索语言...',
      'lang.noResults': '未找到匹配的语言',
      'spotlight.badge': '已选择',
      'spotlight.translating': '正在翻译...',
      'spotlight.error': '无法快速翻译该词。',
      'spotlight.save': '☆ 保存单词',
      'spotlight.saved': '★ 已保存',
      'spotlight.translateSolo': '单独翻译',
      'spotlight.speakSource': '朗读所选词',
      'spotlight.speakTarget': '朗读释义',
      'spotlight.close': '关闭快速翻译',
      'spotlight.savedToast': '已保存到历史记录与记忆卡',
      'phrase.title': '从常用短语开始',
      'phrase.subtitle': '点击任意短语即可查看翻译。',
      'phrase.relatedTo': '与“{word}”相关的短语和语境段落',
      'phrase.resetBtn': '默认短语',
      'phrase.note': '多一分理解，多一片天地。翻译词句，探索更多精彩。',
      'context.badge': '语境短文 · {word}',
      'context.listen': '朗读短文',
      'context.translateMain': '翻译此段 →',
      'context.translateInline': '在下方快速翻译',
      'context.translationLabel': '{lang}翻译',
      'context.translating': '正在翻译段落...',
      'context.noResult': '暂无翻译结果。',
      'context.error': '暂时无法翻译该段落。',
      'dict.idle': '在上方输入或选择一个单词，即可查看释义、音标、例句和同义词...',
      'dict.lookingUp': '正在查询 {word}…',
      'dict.empty': '未找到 "{word}" 的词典条目。',
      'dict.error': '词典查询暂时不可用，翻译功能仍可正常使用。',
      'dict.synonyms': '同义词与相关词',
      'dict.examples': '例句',
      'dict.pronounce': '朗读 {word}',
      'history.title': '翻译历史',
      'history.all': '全部',
      'history.starred': '已收藏',
      'history.clearAll': '清空全部历史',
      'history.empty': '暂无翻译历史',
      'history.emptyStarred': '暂无收藏的翻译',
      'history.deleteBtn': '删除',
      'history.deleteAria': '从历史中删除',
      'history.confirmClear': '确定要清空全部翻译历史吗？',
      'history.clearedToast': '已清空全部历史',
      'history.savedToast': '已收藏翻译',
      'history.unsavedToast': '已从收藏中移除',
      'toast.copied': '已复制到剪贴板',
      'toast.copyError': '无法复制文本',
      'toast.translateError': '无法连接翻译服务器，请重试。',
      'toast.ttsUnsupported': '浏览器不支持该语言的语音朗读。',
      'toast.ttsError': '无法播放音频。',
      'auth.loginTitle': '登录',
      'auth.registerTitle': '创建账号',
      'auth.continueGoogle': '使用 Google 继续',
      'auth.loadingGoogle': '正在加载 Google 登录...',
      'auth.orEmail': '或使用邮箱继续',
      'auth.tabLogin': '登录',
      'auth.tabRegister': '注册',
      'auth.email': '邮箱',
      'auth.password': '密码',
      'auth.passwordPlaceholder': '输入密码',
      'auth.displayName': '显示名称',
      'auth.displayNamePlaceholder': '例如：小明（选填）',
      'auth.passwordMinPlaceholder': '至少 6 个字符',
      'auth.confirmPassword': '确认密码',
      'auth.confirmPasswordPlaceholder': '再次输入密码',
      'auth.submitLogin': '登录',
      'auth.submitRegister': '注册',
      'auth.loggingIn': '登录中...',
      'auth.registering': '正在创建账号...',
      'auth.copy': '复制',
      'auth.copied': '已复制',
      'flashcards.title': '单词记忆卡',
      'flashcards.emptyTitle': '暂无收藏的记忆卡',
      'flashcards.emptyDesc': '在翻译区或历史记录中点击星标，即可作为记忆卡学习。',
      'flashcards.shuffle': '随机打乱',
      'flashcards.unstar': '取消星标',
      'flashcards.sourceLabel': '原文 ({lang})',
      'flashcards.translationLabel': '译文 ({lang})',
      'flashcards.tapToFlip': '点击卡片翻面',
      'flashcards.tapToFlipBack': '点击翻回正面',
      'flashcards.prev': '← 上一张',
      'flashcards.flip': '翻转卡片',
      'flashcards.next': '下一张 →',
      'flashcards.shuffledToast': '已打乱记忆卡顺序',
      'flashcards.unstarredToast': '已从记忆卡取消星标',
      'footer.tagline': '为日常交流而生。支持英语、越南语及更多语言。',
      'footer.groupLink': '第11组主页'
    },
    fr: {
      'nav.flashcards': 'Cartes mémo',
      'nav.history': 'Historique',
      'nav.theme': 'Changer le thème clair/sombre',
      'nav.signin': 'Connexion',
      'nav.signout': 'Déconnexion',
      'nav.langLabel': 'Langue de l’interface',
      'hero.eyebrow': 'Quelques mots ouvrent bien des portes',
      'hero.titleLine1': 'Trouvez les mots justes,',
      'hero.titleLine2': 'où que vous soyez.',
      'hero.description': 'Un espace épuré pour vos phrases du quotidien et la recherche lexicale. Saisissez une expression ou choisissez un exemple ci-dessous.',
      'panel.sourceLabel': 'Votre texte',
      'panel.sourcePlaceholder': 'Saisissez une phrase ou choisissez un exemple ci-dessous…',
      'panel.translateBtn': 'Traduire la phrase',
      'panel.clearBtn': 'Effacer',
      'panel.clearTitle': 'Effacer le texte',
      'panel.targetLabel': 'Traduction',
      'panel.liveStatus': '● Traduction en direct',
      'panel.targetPlaceholder': 'Votre traduction apparaîtra ici.',
      'panel.detected': 'Détecté : {lang}',
      'panel.swapBtn': 'Inverser les langues',
      'panel.ocrBtn': 'Importer une image (OCR)',
      'panel.listenSourceBtn': 'Écouter le texte source',
      'panel.listenTargetBtn': 'Écouter la traduction',
      'panel.micBtn': 'Saisie vocale',
      'panel.copyBtn': 'Copier la traduction',
      'panel.starBtn': 'Enregistrer la traduction',
      'panel.unstarBtn': 'Retirer des favoris',
      'panel.closeBtn': 'Fermer',
      'lang.auto': 'Détecter la langue',
      'lang.allSource': 'Toutes les langues sources',
      'lang.allTarget': 'Toutes les langues cibles',
      'lang.searchSource': 'Rechercher une langue source...',
      'lang.searchTarget': 'Rechercher une langue cible...',
      'lang.searchPlaceholder': 'Rechercher une langue...',
      'lang.noResults': 'Aucune langue correspondante',
      'spotlight.badge': 'Sélectionné',
      'spotlight.translating': 'Traduction...',
      'spotlight.error': 'Impossible de traduire ce mot.',
      'spotlight.save': '☆ Enregistrer',
      'spotlight.saved': '★ Enregistré',
      'spotlight.translateSolo': 'Traduire seul',
      'spotlight.speakSource': 'Écouter le mot sélectionné',
      'spotlight.speakTarget': 'Écouter la traduction',
      'spotlight.close': 'Fermer la traduction rapide',
      'spotlight.savedToast': 'Enregistré dans l’historique et les cartes mémo',
      'phrase.title': 'Commencer avec une phrase',
      'phrase.subtitle': 'Touchez une expression pour voir sa traduction.',
      'phrase.relatedTo': 'Expressions et passage liés à « {word} »',
      'phrase.resetBtn': 'Phrases par défaut',
      'phrase.note': 'Un peu de compréhension, tout un monde de possibilités. Traduisez et découvrez davantage.',
      'context.badge': 'Passage en contexte · {word}',
      'context.listen': 'Écouter',
      'context.translateMain': 'Traduire ce passage →',
      'context.translateInline': 'Traduire ci-dessous',
      'context.translationLabel': 'Traduction ({lang})',
      'context.translating': 'Traduction du passage...',
      'context.noResult': 'Aucun résultat de traduction.',
      'context.error': 'Impossible de traduire ce passage pour le moment.',
      'dict.idle': 'Saisissez ou sélectionnez un mot ci-dessus pour voir sa définition, sa phonétique, des exemples et des synonymes...',
      'dict.lookingUp': 'Recherche de {word}…',
      'dict.empty': 'Aucune entrée trouvée pour "{word}".',
      'dict.error': 'Le dictionnaire est temporairement indisponible. La traduction fonctionne normalement.',
      'dict.synonyms': 'Synonymes et termes liés',
      'dict.examples': 'Exemples',
      'dict.pronounce': 'Prononcer {word}',
      'history.title': 'Historique des traductions',
      'history.all': 'Tout',
      'history.starred': 'Favoris',
      'history.clearAll': 'Tout effacer',
      'history.empty': 'Aucun historique pour le moment',
      'history.emptyStarred': 'Aucune traduction favorite',
      'history.deleteBtn': 'Supprimer',
      'history.deleteAria': 'Supprimer de l’historique',
      'history.confirmClear': 'Voulez-vous vraiment effacer tout l’historique ?',
      'history.clearedToast': 'Historique effacé',
      'history.savedToast': 'Traduction enregistrée',
      'history.unsavedToast': 'Retiré des favoris',
      'toast.copied': 'Copié dans le presse-papiers',
      'toast.copyError': 'Impossible de copier le texte',
      'toast.translateError': 'Impossible de joindre le serveur de traduction.',
      'toast.ttsUnsupported': 'Ce navigateur ne prend pas en charge la synthèse vocale pour cette langue.',
      'toast.ttsError': 'Impossible de lire l’audio.',
      'auth.loginTitle': 'Connexion',
      'auth.registerTitle': 'Créer un compte',
      'auth.continueGoogle': 'Continuer avec Google',
      'auth.loadingGoogle': 'Chargement de Google Sign-In...',
      'auth.orEmail': 'ou continuer par e-mail',
      'auth.tabLogin': 'Connexion',
      'auth.tabRegister': 'Inscription',
      'auth.email': 'E-mail',
      'auth.password': 'Mot de passe',
      'auth.passwordPlaceholder': 'Entrez le mot de passe',
      'auth.displayName': 'Nom affiché',
      'auth.displayNamePlaceholder': 'ex. Camille (facultatif)',
      'auth.passwordMinPlaceholder': 'Au moins 6 caractères',
      'auth.confirmPassword': 'Confirmer le mot de passe',
      'auth.confirmPasswordPlaceholder': 'Ressaisissez le mot de passe',
      'auth.submitLogin': 'Connexion',
      'auth.submitRegister': 'S’inscrire',
      'auth.loggingIn': 'Connexion en cours...',
      'auth.registering': 'Création du compte...',
      'auth.copy': 'Copier',
      'auth.copied': 'Copié',
      'flashcards.title': 'Cartes mémo',
      'flashcards.emptyTitle': 'Aucune carte mémo favorite',
      'flashcards.emptyDesc': 'Ajoutez une étoile à une traduction pour l’étudier sous forme de carte mémo.',
      'flashcards.shuffle': 'Mélanger',
      'flashcards.unstar': 'Retirer',
      'flashcards.sourceLabel': 'Source ({lang})',
      'flashcards.translationLabel': 'Traduction ({lang})',
      'flashcards.tapToFlip': 'Cliquer pour retourner',
      'flashcards.tapToFlipBack': 'Cliquer pour revenir',
      'flashcards.prev': '← Précédent',
      'flashcards.flip': 'Retourner',
      'flashcards.next': 'Suivant →',
      'flashcards.shuffledToast': 'Cartes mémo mélangées',
      'flashcards.unstarredToast': 'Étoile retirée de la carte',
      'footer.tagline': 'Conçu pour les échanges du quotidien. Anglais, vietnamien et bien plus encore.',
      'footer.groupLink': 'Page du Groupe 11'
    },
    de: {
      'nav.flashcards': 'Lernkarten',
      'nav.history': 'Verlauf',
      'nav.theme': 'Helles/Dunkles Design wechseln',
      'nav.signin': 'Anmelden',
      'nav.signout': 'Abmelden',
      'nav.langLabel': 'Sprache der Oberfläche',
      'hero.eyebrow': 'Jedes Wort bringt uns ein Stück näher',
      'hero.titleLine1': 'Finde die richtigen Worte,',
      'hero.titleLine2': 'wo immer du bist.',
      'hero.description': 'Ein klarer Ort für alltägliche Redewendungen und das schnelle Nachschlagen im Wörterbuch. Gib einen Ausdruck ein oder starte unten mit einem Beispiel.',
      'panel.sourceLabel': 'Dein Text',
      'panel.sourcePlaceholder': 'Gib einen Satz ein oder wähle unten ein Beispiel…',
      'panel.translateBtn': 'Satz übersetzen',
      'panel.clearBtn': 'Leeren',
      'panel.clearTitle': 'Text leeren',
      'panel.targetLabel': 'Übersetzung',
      'panel.liveStatus': '● Live-Übersetzung',
      'panel.targetPlaceholder': 'Deine Übersetzung erscheint hier.',
      'panel.detected': 'Erkannt: {lang}',
      'panel.swapBtn': 'Sprachen tauschen',
      'panel.ocrBtn': 'Bild für Texterkennung (OCR) hochladen',
      'panel.listenSourceBtn': 'Ausgangstext anhören',
      'panel.listenTargetBtn': 'Übersetzung anhören',
      'panel.micBtn': 'Spracheingabe',
      'panel.copyBtn': 'Übersetzung kopieren',
      'panel.starBtn': 'Übersetzung speichern',
      'panel.unstarBtn': 'Aus Gespeicherten entfernen',
      'panel.closeBtn': 'Schließen',
      'lang.auto': 'Sprache erkennen',
      'lang.allSource': 'Alle Ausgangssprachen',
      'lang.allTarget': 'Alle Zielsprachen',
      'lang.searchSource': 'Ausgangssprache suchen...',
      'lang.searchTarget': 'Zielsprache suchen...',
      'lang.searchPlaceholder': 'Sprache suchen...',
      'lang.noResults': 'Keine passende Sprache gefunden',
      'spotlight.badge': 'Ausgewählt',
      'spotlight.translating': 'Übersetze...',
      'spotlight.error': 'Schnellübersetzung fehlgeschlagen.',
      'spotlight.save': '☆ Speichern',
      'spotlight.saved': '★ Gespeichert',
      'spotlight.translateSolo': 'Einzeln übersetzen',
      'spotlight.speakSource': 'Auswahl anhören',
      'spotlight.speakTarget': 'Bedeutung anhören',
      'spotlight.close': 'Schnellübersetzung schließen',
      'spotlight.savedToast': 'In Verlauf & Lernkarten gespeichert',
      'phrase.title': 'Mit einem Satz starten',
      'phrase.subtitle': 'Tippe auf ein Beispiel, um die Übersetzung zu sehen.',
      'phrase.relatedTo': 'Ausdrücke & Textstelle zu „{word}“',
      'phrase.resetBtn': 'Standardsätze',
      'phrase.note': 'Ein wenig Verständnis eröffnet eine Welt voller Möglichkeiten. Übersetze Wörter und entdecke mehr.',
      'context.badge': 'Kontextpassage · {word}',
      'context.listen': 'Anhören',
      'context.translateMain': 'Diesen Text übersetzen →',
      'context.translateInline': 'Unten schnell übersetzen',
      'context.translationLabel': 'Übersetzung ({lang})',
      'context.translating': 'Textstelle wird übersetzt...',
      'context.noResult': 'Kein Übersetzungsergebnis.',
      'context.error': 'Textstelle konnte nicht übersetzt werden.',
      'dict.idle': 'Gib oben ein Wort ein oder wähle es aus, um Bedeutungen, Lautschrift, Beispiele und Synonyme zu sehen...',
      'dict.lookingUp': 'Suche nach {word}…',
      'dict.empty': 'Kein Wörterbucheintrag für "{word}" gefunden.',
      'dict.error': 'Wörterbuch vorübergehend nicht verfügbar. Übersetzung funktioniert normal.',
      'dict.synonyms': 'Synonyme & Verwandtes',
      'dict.examples': 'Beispiele',
      'dict.pronounce': '{word} aussprechen',
      'history.title': 'Übersetzungsverlauf',
      'history.all': 'Alle',
      'history.starred': 'Markiert',
      'history.clearAll': 'Gesamten Verlauf löschen',
      'history.empty': 'Noch kein Verlauf vorhanden',
      'history.emptyStarred': 'Keine markierten Übersetzungen',
      'history.deleteBtn': 'Löschen',
      'history.deleteAria': 'Aus Verlauf entfernen',
      'history.confirmClear': 'Möchtest du wirklich den gesamten Verlauf löschen?',
      'history.clearedToast': 'Gesamter Verlauf gelöscht',
      'history.savedToast': 'Übersetzung gespeichert',
      'history.unsavedToast': 'Aus Gespeicherten entfernt',
      'toast.copied': 'In die Zwischenablage kopiert',
      'toast.copyError': 'Text konnte nicht kopiert werden',
      'toast.translateError': 'Verbindung zum Übersetzungsserver fehlgeschlagen.',
      'toast.ttsUnsupported': 'Sprachausgabe für diese Sprache nicht unterstützt.',
      'toast.ttsError': 'Audio konnte nicht abgespielt werden.',
      'auth.loginTitle': 'Anmelden',
      'auth.registerTitle': 'Konto erstellen',
      'auth.continueGoogle': 'Mit Google fortfahren',
      'auth.loadingGoogle': 'Google-Anmeldung wird geladen...',
      'auth.orEmail': 'oder per E-Mail fortfahren',
      'auth.tabLogin': 'Anmelden',
      'auth.tabRegister': 'Registrieren',
      'auth.email': 'E-Mail',
      'auth.password': 'Passwort',
      'auth.passwordPlaceholder': 'Passwort eingeben',
      'auth.displayName': 'Anzeigename',
      'auth.displayNamePlaceholder': 'z. B. Lukas (optional)',
      'auth.passwordMinPlaceholder': 'Mindestens 6 Zeichen',
      'auth.confirmPassword': 'Passwort bestätigen',
      'auth.confirmPasswordPlaceholder': 'Passwort wiederholen',
      'auth.submitLogin': 'Anmelden',
      'auth.submitRegister': 'Registrieren',
      'auth.loggingIn': 'Anmeldung läuft...',
      'auth.registering': 'Konto wird erstellt...',
      'auth.copy': 'Kopieren',
      'auth.copied': 'Kopiert',
      'flashcards.title': 'Lernkarten',
      'flashcards.emptyTitle': 'Noch keine markierten Lernkarten',
      'flashcards.emptyDesc': 'Markiere eine Übersetzung mit einem Stern, um sie hier als Lernkarte zu üben.',
      'flashcards.shuffle': 'Mischen',
      'flashcards.unstar': 'Stern entfernen',
      'flashcards.sourceLabel': 'Quelle ({lang})',
      'flashcards.translationLabel': 'Übersetzung ({lang})',
      'flashcards.tapToFlip': 'Zum Umdrehen klicken',
      'flashcards.tapToFlipBack': 'Zurückdrehen',
      'flashcards.prev': '← Zurück',
      'flashcards.flip': 'Umdrehen',
      'flashcards.next': 'Weiter →',
      'flashcards.shuffledToast': 'Lernkarten gemischt',
      'flashcards.unstarredToast': 'Markierung von Lernkarte entfernt',
      'footer.tagline': 'Gemacht für alltägliche Begegnungen. Englisch, Vietnamesisch und darüber hinaus.',
      'footer.groupLink': 'Gruppe-11-Seite'
    },
    es: {
      'nav.flashcards': 'Tarjetas',
      'nav.history': 'Historial',
      'nav.theme': 'Cambiar tema claro/oscuro',
      'nav.signin': 'Iniciar sesión',
      'nav.signout': 'Cerrar sesión',
      'nav.langLabel': 'Idioma de la interfaz',
      'hero.eyebrow': 'Unas pocas palabras llegan muy lejos',
      'hero.titleLine1': 'Encuentra las palabras exactas,',
      'hero.titleLine2': 'estés donde estés.',
      'hero.description': 'Un espacio sencillo para frases cotidianas y consultas rápidas de diccionario. Escribe una expresión o comienza con un ejemplo de abajo.',
      'panel.sourceLabel': 'Tu texto',
      'panel.sourcePlaceholder': 'Escribe una frase o elige un ejemplo de abajo…',
      'panel.translateBtn': 'Traducir frase',
      'panel.clearBtn': 'Limpiar',
      'panel.clearTitle': 'Limpiar texto',
      'panel.targetLabel': 'Traducción',
      'panel.liveStatus': '● Traducción en vivo',
      'panel.targetPlaceholder': 'Tu traducción aparecerá aquí.',
      'panel.detected': 'Detectado: {lang}',
      'panel.swapBtn': 'Intercambiar idiomas',
      'panel.ocrBtn': 'Subir imagen para reconocer texto (OCR)',
      'panel.listenSourceBtn': 'Escuchar texto original',
      'panel.listenTargetBtn': 'Escuchar traducción',
      'panel.micBtn': 'Entrada de voz',
      'panel.copyBtn': 'Copiar traducción',
      'panel.starBtn': 'Guardar traducción',
      'panel.unstarBtn': 'Quitar de guardados',
      'panel.closeBtn': 'Cerrar',
      'lang.auto': 'Detectar idioma',
      'lang.allSource': 'Todos los idiomas de origen',
      'lang.allTarget': 'Todos los idiomas de destino',
      'lang.searchSource': 'Buscar idioma de origen...',
      'lang.searchTarget': 'Buscar idioma de destino...',
      'lang.searchPlaceholder': 'Buscar idioma...',
      'lang.noResults': 'No se encontró ningún idioma',
      'spotlight.badge': 'Seleccionado',
      'spotlight.translating': 'Traduciendo...',
      'spotlight.error': 'No se pudo traducir esta palabra.',
      'spotlight.save': '☆ Guardar',
      'spotlight.saved': '★ Guardado',
      'spotlight.translateSolo': 'Traducir solo',
      'spotlight.speakSource': 'Escuchar palabra seleccionada',
      'spotlight.speakTarget': 'Escuchar significado',
      'spotlight.close': 'Cerrar traducción rápida',
      'spotlight.savedToast': 'Guardado en historial y tarjetas',
      'phrase.title': 'Empieza con una frase',
      'phrase.subtitle': 'Toca una para ver su traducción al instante.',
      'phrase.relatedTo': 'Frases y pasaje relacionados con “{word}”',
      'phrase.resetBtn': 'Frases predeterminadas',
      'phrase.note': 'Un poco de comprensión abre un mundo de posibilidades. Traduce palabras y descubre más.',
      'context.badge': 'Pasaje en contexto · {word}',
      'context.listen': 'Escuchar',
      'context.translateMain': 'Traducir este pasaje →',
      'context.translateInline': 'Traducir abajo',
      'context.translationLabel': 'Traducción ({lang})',
      'context.translating': 'Traduciendo pasaje...',
      'context.noResult': 'No hay resultado de traducción.',
      'context.error': 'No se pudo traducir el pasaje ahora.',
      'dict.idle': 'Escribe o selecciona una palabra arriba para ver definiciones, fonética, ejemplos y sinónimos...',
      'dict.lookingUp': 'Buscando {word}…',
      'dict.empty': 'No se encontró entrada de diccionario para "{word}".',
      'dict.error': 'El diccionario no está disponible temporalmente. La traducción sigue funcionando.',
      'dict.synonyms': 'Sinónimos y relacionados',
      'dict.examples': 'Ejemplos',
      'dict.pronounce': 'Pronunciar {word}',
      'history.title': 'Historial de traducciones',
      'history.all': 'Todo',
      'history.starred': 'Destacados',
      'history.clearAll': 'Borrar todo el historial',
      'history.empty': 'Aún no hay historial de traducción',
      'history.emptyStarred': 'Aún no hay traducciones destacadas',
      'history.deleteBtn': 'Eliminar',
      'history.deleteAria': 'Eliminar del historial',
      'history.confirmClear': '¿Seguro que deseas borrar todo el historial?',
      'history.clearedToast': 'Historial borrado',
      'history.savedToast': 'Traducción guardada',
      'history.unsavedToast': 'Quitado de guardados',
      'toast.copied': 'Copiado al portapapeles',
      'toast.copyError': 'No se pudo copiar el texto',
      'toast.translateError': 'No se pudo conectar con el servidor de traducción.',
      'toast.ttsUnsupported': 'El navegador no admite síntesis de voz para este idioma.',
      'toast.ttsError': 'No se pudo reproducir el audio.',
      'auth.loginTitle': 'Iniciar sesión',
      'auth.registerTitle': 'Crear cuenta',
      'auth.continueGoogle': 'Continuar con Google',
      'auth.loadingGoogle': 'Cargando Google Sign-In...',
      'auth.orEmail': 'o continuar con correo',
      'auth.tabLogin': 'Iniciar sesión',
      'auth.tabRegister': 'Registrarse',
      'auth.email': 'Correo electrónico',
      'auth.password': 'Contraseña',
      'auth.passwordPlaceholder': 'Ingresa tu contraseña',
      'auth.displayName': 'Nombre para mostrar',
      'auth.displayNamePlaceholder': 'ej. Sofía (opcional)',
      'auth.passwordMinPlaceholder': 'Mínimo 6 caracteres',
      'auth.confirmPassword': 'Confirmar contraseña',
      'auth.confirmPasswordPlaceholder': 'Vuelve a escribir la contraseña',
      'auth.submitLogin': 'Iniciar sesión',
      'auth.submitRegister': 'Registrarse',
      'auth.loggingIn': 'Iniciando sesión...',
      'auth.registering': 'Creando cuenta...',
      'auth.copy': 'Copiar',
      'auth.copied': 'Copiado',
      'flashcards.title': 'Tarjetas de vocabulario',
      'flashcards.emptyTitle': 'Aún no hay tarjetas destacadas',
      'flashcards.emptyDesc': 'Marca una traducción con estrella para estudiarla como tarjeta aquí.',
      'flashcards.shuffle': 'Mezclar',
      'flashcards.unstar': 'Quitar estrella',
      'flashcards.sourceLabel': 'Origen ({lang})',
      'flashcards.translationLabel': 'Traducción ({lang})',
      'flashcards.tapToFlip': 'Toca para voltear',
      'flashcards.tapToFlipBack': 'Toca para volver',
      'flashcards.prev': '← Anterior',
      'flashcards.flip': 'Voltear',
      'flashcards.next': 'Siguiente →',
      'flashcards.shuffledToast': 'Tarjetas mezcladas',
      'flashcards.unstarredToast': 'Estrella quitada de la tarjeta',
      'footer.tagline': 'Hecho para conectar cada día. Inglés, vietnamita y muchos más.',
      'footer.groupLink': 'Página del Grupo 11'
    }
  };

  let currentLang = 'vi';
  let selectElement = null;
  let boundSelectEl = null;
  const listeners = new Set();
  const loadedFontKeys = new Set();
  const displayNamesCache = new Map();

  const FONT_STYLESHEETS = {
    ja: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&family=Noto+Serif+JP:wght@500;600;700&display=swap',
    ko: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&family=Noto+Serif+KR:wght@500;600;700&display=swap',
    'zh-CN': 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;600;700&display=swap',
    'zh-TW': 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@500;600;700&display=swap',
    th: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700&display=swap',
    ar: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap'
  };

  function normalizeFontKey(langCode) {
    if (!langCode || typeof langCode !== 'string') return null;
    const normalized = langCode.trim().replace(/_/g, '-').toLowerCase();
    if (!normalized || normalized === 'auto') return null;

    if (normalized === 'ja' || normalized.startsWith('ja-')) return 'ja';
    if (normalized === 'ko' || normalized.startsWith('ko-')) return 'ko';
    if (
      normalized === 'zh-tw' ||
      normalized === 'zh-hk' ||
      normalized === 'zh-mo' ||
      normalized === 'zh-hant' ||
      normalized.startsWith('zh-hant-')
    ) {
      return 'zh-TW';
    }
    if (
      normalized === 'zh' ||
      normalized === 'zh-cn' ||
      normalized === 'zh-sg' ||
      normalized === 'zh-hans' ||
      normalized.startsWith('zh-hans-') ||
      normalized.startsWith('zh-')
    ) {
      return 'zh-CN';
    }
    if (normalized === 'th' || normalized.startsWith('th-')) return 'th';
    if (normalized === 'ar' || normalized.startsWith('ar-')) return 'ar';
    return null;
  }

  function ensureFont(langCode) {
    const fontKey = normalizeFontKey(langCode);
    if (!fontKey || !FONT_STYLESHEETS[fontKey]) return false;
    if (loadedFontKeys.has(fontKey)) return true;
    if (typeof document === 'undefined' || !document.head) return false;

    if (typeof document.querySelector === 'function') {
      const existing = document.querySelector(`link[data-lingo-font="${fontKey}"]`);
      if (existing) {
        loadedFontKeys.add(fontKey);
        return true;
      }
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_STYLESHEETS[fontKey];
    link.setAttribute('data-lingo-font', fontKey);
    document.head.appendChild(link);
    loadedFontKeys.add(fontKey);
    return true;
  }

  function getLangMeta(code) {
    if (!code || typeof code !== 'string') return null;
    const lower = code.trim().toLowerCase();
    const direct = SUPPORTED_UI_LANGS.find((item) => item.code === lower);
    if (direct) return direct;
    const primary = lower.split(/[-_]/)[0];
    return SUPPORTED_UI_LANGS.find((item) => item.code === primary) || null;
  }

  function readSavedLanguage() {
    try {
      const saved = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
      const meta = getLangMeta(saved);
      return meta ? meta.code : null;
    } catch (_) {
      return null;
    }
  }

  function writeSavedLanguage(code) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, code);
      }
    } catch (_) {}
  }

  function detectNavigatorLanguage() {
    if (typeof navigator === 'undefined') return 'vi';
    const list = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : (navigator.language ? [navigator.language] : []);

    for (const tag of list) {
      const meta = getLangMeta(tag);
      if (meta) return meta.code;
    }
    return 'vi';
  }

  function formatParams(str, params) {
    if (!params || typeof params !== 'object' || typeof str !== 'string') return str;
    return str.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => (
      Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match
    ));
  }

  function t(key, fallback, params) {
    const langDict = TRANSLATIONS[currentLang] || TRANSLATIONS.vi;
    let value;
    if (Object.prototype.hasOwnProperty.call(langDict, key)) {
      value = langDict[key];
    } else if (fallback !== undefined) {
      value = fallback;
    } else if (Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key)) {
      value = TRANSLATIONS.en[key];
    } else {
      value = key;
    }
    return formatParams(value, params);
  }

  function getLanguageName(code) {
    if (!code || code === 'auto') {
      return t('lang.auto', 'Phát hiện ngôn ngữ');
    }
    const raw = String(code).trim();
    const langObj = typeof global.getLanguageByCode === 'function' ? global.getLanguageByCode(raw) : null;

    if (currentLang === 'vi') {
      return langObj ? langObj.name : raw;
    }

    const displayLocale = currentLang === 'zh' ? 'zh-Hans' : currentLang;
    let lookupTag = raw;
    const lower = raw.toLowerCase();
    if (lower === 'zh' || lower === 'zh-cn') lookupTag = 'zh-Hans';
    else if (lower === 'zh-tw') lookupTag = 'zh-Hant';
    else if (lower === 'tl') lookupTag = 'fil';
    else if (lower === 'iw') lookupTag = 'he';

    if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      try {
        let dn = displayNamesCache.get(displayLocale);
        if (!dn) {
          dn = new Intl.DisplayNames([displayLocale], { type: 'language' });
          displayNamesCache.set(displayLocale, dn);
        }
        const resolved = dn.of(lookupTag);
        if (resolved && resolved.toLowerCase() !== lookupTag.toLowerCase() && resolved.toLowerCase() !== raw.toLowerCase()) {
          if (currentLang === 'en' || currentLang === 'fr' || currentLang === 'de' || currentLang === 'es') {
            return resolved.charAt(0).toUpperCase() + resolved.slice(1);
          }
          return resolved;
        }
      } catch (_) {}
    }

    if (langObj) {
      return langObj.nativeName || langObj.name || raw;
    }
    return raw;
  }

  function applyTranslationsToDom() {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = currentLang;
    ensureFont(currentLang);

    const textNodes = document.querySelectorAll('[data-i18n]');
    textNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key, el.textContent);
      }
    });

    const placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', t(key, el.getAttribute('placeholder') || ''));
      }
    });

    const titleNodes = document.querySelectorAll('[data-i18n-title]');
    titleNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) {
        el.setAttribute('title', t(key, el.getAttribute('title') || ''));
      }
    });

    const ariaNodes = document.querySelectorAll('[data-i18n-aria-label]');
    ariaNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key) {
        el.setAttribute('aria-label', t(key, el.getAttribute('aria-label') || ''));
      }
    });
  }

  function notifyListeners() {
    for (const cb of listeners) {
      try {
        cb(currentLang);
      } catch (err) {
        console.error('LingoI18n listener error:', err);
      }
    }
  }

  function setLanguage(code, isManual) {
    const meta = getLangMeta(code);
    if (!meta) return false;

    const changed = currentLang !== meta.code;
    currentLang = meta.code;

    if (isManual === true) {
      writeSavedLanguage(currentLang);
    }

    if (selectElement && selectElement.value !== currentLang) {
      selectElement.value = currentLang;
    }

    ensureFont(currentLang);
    applyTranslationsToDom();

    if (changed || isManual === true) {
      notifyListeners();
    }
    return true;
  }

  function populateSelect(selectEl) {
    if (!selectEl) return;
    selectElement = selectEl;
    selectEl.innerHTML = '';

    for (const lang of SUPPORTED_UI_LANGS) {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = `${lang.short} · ${lang.label}`;
      selectEl.appendChild(opt);
    }

    selectEl.value = currentLang;

    if (boundSelectEl !== selectEl) {
      boundSelectEl = selectEl;
      selectEl.addEventListener('change', (e) => {
        setLanguage(e.target.value, true);
      });
    }
  }

  function getLanguage() {
    return currentLang;
  }

  function onChange(cb) {
    if (typeof cb !== 'function') {
      return () => {};
    }
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  function invokeLocaleReady(cb, payload) {
    if (typeof cb !== 'function') return;
    try {
      cb(payload);
    } catch (err) {
      console.error('LingoI18n onLocaleReady error:', err);
    }
  }

  function init({ selectEl, onLocaleReady } = {}) {
    const saved = readSavedLanguage();
    const initialLang = saved || detectNavigatorLanguage();
    currentLang = initialLang;

    if (selectEl) {
      populateSelect(selectEl);
    }

    ensureFont(currentLang);
    applyTranslationsToDom();
    notifyListeners();

    if (saved) {
      const meta = getLangMeta(saved);
      invokeLocaleReady(onLocaleReady, {
        uiLang: saved,
        targetLang: meta ? meta.targetLang : 'vi',
        countryCode: null,
        manual: true
      });
      return;
    }

    if (typeof fetch !== 'function') {
      const fallbackMeta = getLangMeta(initialLang);
      invokeLocaleReady(onLocaleReady, {
        uiLang: initialLang,
        targetLang: fallbackMeta ? fallbackMeta.targetLang : 'vi',
        countryCode: null,
        manual: false
      });
      return;
    }

    fetch(LOCALE_API_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'same-origin'
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (readSavedLanguage()) {
          return;
        }
        const detectedMeta = data && getLangMeta(data.uiLang);
        const uiLang = detectedMeta ? detectedMeta.code : currentLang;
        const targetLang = (data && typeof data.targetLang === 'string' && data.targetLang)
          || (detectedMeta ? detectedMeta.targetLang : 'vi');
        const countryCode = data && typeof data.countryCode === 'string' ? data.countryCode : null;

        setLanguage(uiLang, false);
        invokeLocaleReady(onLocaleReady, {
          uiLang,
          targetLang,
          countryCode,
          manual: false
        });
      })
      .catch(() => {
        if (readSavedLanguage()) {
          return;
        }
        const meta = getLangMeta(currentLang);
        invokeLocaleReady(onLocaleReady, {
          uiLang: currentLang,
          targetLang: meta ? meta.targetLang : 'vi',
          countryCode: null,
          manual: false
        });
      });
  }

  global.LingoI18n = {
    SUPPORTED_UI_LANGS,
    init,
    setLanguage,
    getLanguage,
    getLanguageName,
    ensureFont,
    t,
    onChange
  };
})(window);
