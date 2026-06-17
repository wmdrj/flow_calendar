/* ==========================================================================
   FlowCal - Core Logic & Application Controller
   ========================================================================== */

// ==========================================================================
// i18n Translation Dictionaries
// ==========================================================================

const i18n = {
  en: {
    // Header & Navigation
    goToToday: 'Go to Today',
    settings: 'Settings',
    loadingRange: 'Loading range...',
    swipeHint: 'Swipe Left/Right to slide weeks',
    selectDate: 'Select a date',
    today: 'Today',
    addEvent: 'Add Event',
    currentView: 'Current View',
    opt2Weeks: '2 Weeks (14d)',
    opt3Weeks: '3 Weeks (21d)',
    opt4Weeks: '4 Weeks (28d)',
    optCustom: 'Custom...',
    viewDuration: 'Default View Duration',
    viewDurationDesc: 'Select starting view duration',
    searchPlaceholder: 'Search events...',
    search: 'Search',
    searchResultsTitle: 'Search Results',
    searchResultsDesc: (count) => `Found ${count} matching events`,

    // Weekday names
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weekdaysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

    // Category names
    catPersonal: 'Personal',
    catSchool: 'Study',
    catWork: 'Work',
    catHealth: 'Fitness',
    catMeet: 'Appointment',
    catHobby: 'Hobby',
    catTask: 'Task',

    // Event Form
    createEvent: 'Create New Event',
    editEvent: 'Edit Event',
    eventTitle: 'Event Title',
    eventTitlePlaceholder: 'e.g. MATH101 Midterm, Gym Workout',
    titleRequired: 'Title is required.',
    date: 'Date',
    time: 'Time',
    allDayEvent: 'All-Day Event',
    category: 'Category',
    notesOptional: 'Notes (Optional)',
    notesPlaceholder: 'Add room number, zoom links, details...',
    deleteEvent: 'Delete Event',
    saveEvent: 'Save Event',

    // Event Detail
    notes: 'Notes',
    noNotes: 'No extra notes.',
    noNotesAdded: 'No extra notes added.',
    edit: 'Edit',
    delete: 'Delete',
    allDay: 'All Day',
    fullDay: 'Full Day',
    timeLabel: 'Time',
    noExtraNotes: 'No extra notes',

    // Selected day events
    noEventsTitle: 'No events scheduled',
    noEventsDesc: 'Tap the floating "+" button to add an event for this day.',
    moreEvents: 'more',

    // Settings
    language: 'Language',
    languageDesc: 'Select display language',
    theme: 'Theme',
    themeDesc: 'Toggle light or dark interface',
    startOfWeek: 'Start of Week',
    startOfWeekDesc: 'Select starting weekday',
    sunday: 'Sunday',
    monday: 'Monday',
    categoryColors: 'Category Colors',
    categoryColorsDesc: 'Customize event category highlights',
    dataManagement: 'Data Management',
    backupRestore: 'Backup & Restore',
    backupRestoreDesc: 'Export or import event database',
    export: 'Export',
    import: 'Import',
    resetDemo: 'Reset Demo Data',
    resetDemoDesc: 'Reload initial test events',
    reloadDemo: 'Reload Demo',
    dangerZone: 'Danger Zone',
    dangerZoneDesc: 'Irreversibly delete all application data',
    deleteAll: 'Delete All',
    appInfo: 'FlowCal v1.0.0 • Runs locally and offline.',
    tabCalendar: 'Calendar',
    tabSchedule: 'Schedule',
    todaysSchedule: "Today's Schedule",
    upcomingEvents: 'Upcoming Events',
    dDayReminders: 'D-Day Countdown',
    quickAddTitle: 'Quick Add Event',
    addCustomCategoryTitle: 'Add Custom Category',
    addCustomCategoryDesc: 'Create a new category with a custom name and color',
    newCategoryPlaceholder: 'Category name...',
    keyboardShortcutsTitle: 'Keyboard Shortcuts',
    shortcutToday: 'Go to Today',
    shortcutPrev: 'Previous week / view duration',
    shortcutNext: 'Next week / view duration',
    shortcutNew: 'Create new event',
    shortcutSearch: 'Focus search input',
    shortcutDuration: 'Set view to 2, 3, or 4 weeks',
    shortcutEsc: 'Close modals / Clear selection',
    shortcutHelp: 'Show this help menu',
    deleteSelected: 'Delete Selected',
    categories: 'Categories',
    signInTitle: 'Sign In to FlowCal',
    loginTagline: 'Continuous rolling timeline calendar. Sync your schedule across devices.',
    demoSignIn: 'Sign In with Demo Account',
    logout: 'Log Out',
    orText: 'or',
    accountSettings: 'Account & Sync',
    googleClientIdLabel: 'Google Client ID',
    syncToggleLabel: 'Enable Cloud Sync',
    profile: 'Profile',

    // Confirm / Alert messages
    confirmDelete: 'Are you sure you want to delete this event?',
    confirmClearAll: 'CAUTION: This will delete ALL events permanently! Are you sure?',
    alertCleared: 'Database cleared.',
    confirmImport: (count) => `Do you want to import ${count} events? This will merge with existing events.`,
    alertImportSuccess: 'Events imported successfully.',
    alertNoValidEvents: 'No valid events found in file.',
    alertInvalidFormat: 'Invalid backup file format. Expected a JSON array of events.',
    alertParseError: (msg) => `Error parsing JSON backup file: ${msg}`,
    confirmLoadDemo: 'Load demo events? This will merge them with your current calendar.',
    alertDemoLoaded: 'Demo data loaded successfully!',

    // Date formatting helpers
    dateLocale: 'en-US',
    dateAtTime: (dateStr, timeStr) => `${dateStr} at ${timeStr}`,

    // Mock data
    mockEvents: (today, addDaysFn, formatDateFn) => [
      {
        id: 'mock-1',
        title: '🏋️ Fitness: Gym Workout',
        date: formatDateFn(today),
        time: '18:00',
        allDay: false,
        category: 'health',
        notes: 'Focus: Leg day routine and 20 mins HIIT cardio.'
      },
      {
        id: 'mock-2',
        title: '📅 Work: Team Weekly Sync',
        date: formatDateFn(addDaysFn(today, 1)),
        time: '10:00',
        allDay: false,
        category: 'work',
        notes: 'Bring status reports on the project roadmap milestones.'
      },
      {
        id: 'mock-3',
        title: '🏃 Fitness: Morning Run',
        date: formatDateFn(addDaysFn(today, -1)),
        time: '07:00',
        allDay: false,
        category: 'health',
        notes: 'Run route in central park. Remember to drink water.'
      },
      {
        id: 'mock-4',
        title: '📝 Study: Web Assignment Due',
        date: formatDateFn(addDaysFn(today, 3)),
        time: '23:59',
        allDay: false,
        category: 'school',
        notes: 'Submit final repository zip file and write-up details.'
      },
      {
        id: 'mock-5',
        title: "🎂 Personal: Chloe's Birthday Party",
        date: formatDateFn(addDaysFn(today, 5)),
        time: '',
        allDay: true,
        category: 'personal',
        notes: 'Buy gift card or perfume. Dinner is at 7pm in Olive Garden.'
      },
      {
        id: 'mock-6',
        title: '💼 Work: Client Pitch Presentation',
        date: formatDateFn(addDaysFn(today, 8)),
        time: '15:00',
        allDay: false,
        category: 'work',
        notes: 'Deliver pitch slides to the marketing team for feedback first.'
      },
      {
        id: 'mock-7',
        title: '🏃 Fitness: 5K Morning Run',
        date: formatDateFn(addDaysFn(today, 12)),
        time: '07:00',
        allDay: false,
        category: 'health',
        notes: 'Run route in central park. Remember to drink water.'
      }
    ]
  },

  ko: {
    // Header & Navigation
    goToToday: '오늘로 이동',
    settings: '설정',
    loadingRange: '로딩 중...',
    swipeHint: '좌우로 스와이프하여 주를 이동하세요',
    selectDate: '날짜를 선택하세요',
    today: '오늘',
    addEvent: '일정 추가',
    currentView: '현재 보기',
    opt2Weeks: '2주 (14일)',
    opt3Weeks: '3주 (21일)',
    opt4Weeks: '4주 (28일)',
    optCustom: '사용자 지정...',
    viewDuration: '기본 보기 기간',
    viewDurationDesc: '화면에 표시할 기본 기간 설정',
    searchPlaceholder: '일정 검색...',
    search: '검색',
    searchResultsTitle: '검색 결과',
    searchResultsDesc: (count) => `${count}개의 일정을 찾았습니다`,

    // Weekday names
    weekdaysShort: ['일', '월', '화', '수', '목', '금', '토'],
    weekdaysLong: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],

    // Category names
    catPersonal: '개인',
    catSchool: '학업',
    catWork: '업무',
    catHealth: '운동',
    catMeet: '약속',
    catHobby: '취미',
    catTask: '과제',

    // Event Form
    createEvent: '새 일정 만들기',
    editEvent: '일정 수정',
    eventTitle: '일정 제목',
    eventTitlePlaceholder: '예: 수학 중간고사, 헬스장 운동',
    titleRequired: '제목을 입력해주세요.',
    date: '날짜',
    time: '시간',
    allDayEvent: '종일 일정',
    category: '카테고리',
    notesOptional: '메모 (선택사항)',
    notesPlaceholder: '강의실 번호, Zoom 링크, 세부사항 등...',
    deleteEvent: '일정 삭제',
    saveEvent: '일정 저장',

    // Event Detail
    notes: '메모',
    noNotes: '추가 메모 없음.',
    noNotesAdded: '추가 메모가 없습니다.',
    edit: '수정',
    delete: '삭제',
    allDay: '종일',
    fullDay: '종일',
    timeLabel: '시간',
    noExtraNotes: '추가 메모 없음',

    // Selected day events
    noEventsTitle: '예정된 일정이 없습니다',
    noEventsDesc: '"+" 버튼을 눌러 이 날의 일정을 추가하세요.',
    moreEvents: '개 더보기',

    // Settings
    language: '언어',
    languageDesc: '표시 언어 선택',
    theme: '테마',
    themeDesc: '밝은/어두운 화면 전환',
    startOfWeek: '주 시작 요일',
    startOfWeekDesc: '시작 요일을 선택하세요',
    sunday: '일요일',
    monday: '월요일',
    categoryColors: '카테고리 색상',
    categoryColorsDesc: '일정 카테고리 색상 설정',
    dataManagement: '데이터 관리',
    backupRestore: '백업 및 복원',
    backupRestoreDesc: '일정 데이터 내보내기 또는 가져오기',
    export: '내보내기',
    import: '가져오기',
    resetDemo: '데모 데이터 초기화',
    resetDemoDesc: '초기 테스트 일정 다시 불러오기',
    reloadDemo: '데모 불러오기',
    dangerZone: '위험 구역',
    dangerZoneDesc: '모든 앱 데이터를 영구적으로 삭제합니다',
    deleteAll: '전체 삭제',
    appInfo: 'FlowCal v1.0.0 • 로컬에서 오프라인으로 실행됩니다.',
    tabCalendar: '달력',
    tabSchedule: '일정',
    todaysSchedule: '오늘의 일정',
    upcomingEvents: '다가오는 일정',
    dDayReminders: '디데이 남은 일정',
    quickAddTitle: '빠른 일정 추가',
    addCustomCategoryTitle: '커스텀 카테고리 추가',
    addCustomCategoryDesc: '새로운 이름과 색상의 카테고리를 만듭니다',
    newCategoryPlaceholder: '카테고리 이름...',
    keyboardShortcutsTitle: '단축키 안내',
    shortcutToday: '오늘로 이동',
    shortcutPrev: '이전 주 / 보기 기간 이동',
    shortcutNext: '다음 주 / 보기 기간 이동',
    shortcutNew: '새 일정 만들기',
    shortcutSearch: '검색창 포커스',
    shortcutDuration: '보기 기간을 2주, 3주, 4주로 변경',
    shortcutEsc: '모달 닫기 / 선택 해제',
    shortcutHelp: '단축키 도움말 표시',
    deleteSelected: '선택한 일정 삭제',
    categories: '카테고리',
    signInTitle: 'FlowCal 로그인',
    loginTagline: '끊김 없는 연속 타임라인 캘린더. 여러 기기에서 일정을 동기화하세요.',
    demoSignIn: '데모 계정으로 로그인',
    logout: '로그아웃',
    orText: '또는',
    accountSettings: '계정 및 동기화',
    googleClientIdLabel: '구글 클라이언트 ID',
    syncToggleLabel: '클라우드 동기화 활성화',
    profile: '프로필',

    // Confirm / Alert messages
    confirmDelete: '이 일정을 삭제하시겠습니까?',
    confirmClearAll: '주의: 모든 일정이 영구적으로 삭제됩니다! 계속하시겠습니까?',
    alertCleared: '데이터가 초기화되었습니다.',
    confirmImport: (count) => `${count}개의 일정을 가져오시겠습니까? 기존 일정과 병합됩니다.`,
    alertImportSuccess: '일정을 성공적으로 가져왔습니다.',
    alertNoValidEvents: '유효한 일정이 파일에 없습니다.',
    alertInvalidFormat: '잘못된 백업 파일 형식입니다. JSON 배열이 필요합니다.',
    alertParseError: (msg) => `JSON 백업 파일 파싱 오류: ${msg}`,
    confirmLoadDemo: '데모 일정을 불러오시겠습니까? 현재 캘린더에 병합됩니다.',
    alertDemoLoaded: '데모 데이터가 성공적으로 로드되었습니다!',

    // Date formatting helpers
    dateLocale: 'ko-KR',
    dateAtTime: (dateStr, timeStr) => `${dateStr} ${timeStr}`,

    // Mock data
    mockEvents: (today, addDaysFn, formatDateFn) => [
      {
        id: 'mock-1',
        title: '🏋️ 운동: 헬스장 운동',
        date: formatDateFn(today),
        time: '18:00',
        allDay: false,
        category: 'health',
        notes: '하체 루틴 집중, 20분 HIIT 유산소 포함.'
      },
      {
        id: 'mock-2',
        title: '📅 업무: 주간 팀 미팅',
        date: formatDateFn(addDaysFn(today, 1)),
        time: '10:00',
        allDay: false,
        category: 'work',
        notes: '프로젝트 로드맵 진행 상황 보고서 가져갈 것.'
      },
      {
        id: 'mock-3',
        title: '🏃 운동: 아침 조깅',
        date: formatDateFn(addDaysFn(today, -1)),
        time: '07:00',
        allDay: false,
        category: 'health',
        notes: '공원 달리기 코스. 수분 보충 잊지 않기.'
      },
      {
        id: 'mock-4',
        title: '📝 학업: 웹 과제 마감',
        date: formatDateFn(addDaysFn(today, 3)),
        time: '23:59',
        allDay: false,
        category: 'school',
        notes: '최종 레포지토리 zip 파일과 보고서 제출.'
      },
      {
        id: 'mock-5',
        title: '🎂 개인: 친구 생일 파티',
        date: formatDateFn(addDaysFn(today, 5)),
        time: '',
        allDay: true,
        category: 'personal',
        notes: '선물 준비하기. 저녁 7시 레스토랑에서 식사.'
      },
      {
        id: 'mock-6',
        title: '💼 업무: 고객 프레젠테이션',
        date: formatDateFn(addDaysFn(today, 8)),
        time: '15:00',
        allDay: false,
        category: 'work',
        notes: '마케팅 팀에 발표 슬라이드 피드백 먼저 받기.'
      },
      {
        id: 'mock-7',
        title: '🏃 운동: 5K 아침 달리기',
        date: formatDateFn(addDaysFn(today, 12)),
        time: '07:00',
        allDay: false,
        category: 'health',
        notes: '공원 달리기. 수분 보충 잊지 않기.'
      }
    ]
  }
};

// Helper: get translation string by key
function t(key) {
  const lang = state.settings.language || 'en';
  return i18n[lang][key] !== undefined ? i18n[lang][key] : (i18n['en'][key] || key);
}

// Helper: get the category display name for a category value
function categoryName(catValue) {
  const map = {
    personal: 'catPersonal',
    school: 'catSchool',
    work: 'catWork',
    health: 'catHealth',
    meet: 'catMeet',
    hobby: 'catHobby',
    task: 'catTask'
  };
  if (map[catValue]) {
    return t(map[catValue]);
  }
  if (state.settings && state.settings.categories) {
    const customCat = state.settings.categories.find(c => c.id === catValue);
    if (customCat) {
      return customCat.name;
    }
  }
  return catValue;
}

// --- Application State ---
const state = {
  pivotDate: null,
  selectedDate: null,
  events: [],
  settings: {
    theme: 'light',
    startOfWeek: 0,
    language: 'auto', // 'auto', 'en', or 'ko'
    viewDuration: '21',     // '14', '21', '28', 'custom'
    customDuration: 21,     // number between 7 and 56
    colors: {
      personal: '#FF6B6B',
      school: '#2EC4B6',
      work: '#4361EE',
      health: '#F77F00',
      meet: '#845EF7',
      hobby: '#E599F7',
      task: '#099268'
    },
    categories: [
      { id: 'personal', name: 'Personal', isDefault: true, color: '#FF6B6B' },
      { id: 'school', name: 'Study', isDefault: true, color: '#2EC4B6' },
      { id: 'work', name: 'Work', isDefault: true, color: '#4361EE' },
      { id: 'health', name: 'Fitness', isDefault: true, color: '#F77F00' },
      { id: 'meet', name: 'Appointment', isDefault: true, color: '#845EF7' },
      { id: 'hobby', name: 'Hobby', isDefault: true, color: '#E599F7' },
      { id: 'task', name: 'Task', isDefault: true, color: '#099268' }
    ],
    googleClientId: '',
    syncEnabled: false
  },
  searchQuery: '',
  isTransitioning: false,
  selectedEventIds: [],
  currentMobileTab: 'calendar',
  user: null
};

// --- Custom Category Manager Rendering Functions ---
function renderSidebarCategories() {
  const container = document.getElementById('sidebar-categories-list');
  if (!container) return;
  container.innerHTML = '';
  
  state.settings.categories.forEach(cat => {
    const item = document.createElement('div');
    item.className = 'sidebar-cat-item';
    
    const dot = document.createElement('span');
    dot.className = 'cat-dot';
    dot.style.backgroundColor = cat.color;
    
    const label = document.createElement('span');
    label.textContent = categoryName(cat.id);
    
    item.appendChild(dot);
    item.appendChild(label);
    container.appendChild(item);
  });
}

function renderEventFormChips() {
  const wrapper = document.getElementById('event-category-chips-wrapper');
  if (!wrapper) return;
  
  const checkedInput = wrapper.querySelector('input[name="category"]:checked');
  const checkedVal = checkedInput ? checkedInput.value : 'personal';
  
  wrapper.innerHTML = '';
  
  state.settings.categories.forEach((cat, idx) => {
    const container = document.createElement('label');
    container.className = 'chip-container';
    
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'category';
    input.value = cat.id;
    if (cat.id === checkedVal) {
      input.checked = true;
    }
    
    const span = document.createElement('span');
    span.className = `chip chip-${cat.id}`;
    span.style.setProperty('--c-color', cat.color);
    span.textContent = categoryName(cat.id);
    
    container.appendChild(input);
    container.appendChild(span);
    wrapper.appendChild(container);
  });
}

function renderQuickAddOptions() {
  const select = DOM.quickCatField;
  if (!select) return;
  
  const currentVal = select.value || 'personal';
  select.innerHTML = '';
  
  state.settings.categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = categoryName(cat.id);
    if (cat.id === currentVal) {
      opt.selected = true;
    }
    select.appendChild(opt);
  });
}

function renderSettingsCategories() {
  const grid = document.getElementById('settings-color-pickers-grid');
  if (!grid) return;
  grid.innerHTML = '';
  
  state.settings.categories.forEach(cat => {
    const item = document.createElement('div');
    item.className = 'color-picker-item';
    item.setAttribute('data-cat-id', cat.id);
    
    const dot = document.createElement('span');
    dot.className = 'color-dot';
    dot.style.backgroundColor = cat.color;
    
    const label = document.createElement('label');
    label.textContent = categoryName(cat.id);
    
    const rightGroup = document.createElement('div');
    rightGroup.style.marginLeft = 'auto';
    rightGroup.style.display = 'flex';
    rightGroup.style.alignItems = 'center';
    rightGroup.style.gap = '8px';
    
    const input = document.createElement('input');
    input.type = 'color';
    input.value = cat.color;
    
    input.addEventListener('input', (e) => {
      const newColor = e.target.value;
      cat.color = newColor;
      state.settings.colors[cat.id] = newColor;
      
      document.documentElement.style.setProperty(`--${cat.id}-color`, newColor);
      dot.style.backgroundColor = newColor;
      
      const chipEl = document.querySelector(`.chip-${cat.id}`);
      if (chipEl) chipEl.style.setProperty('--c-color', newColor);
    });
    
    input.addEventListener('change', () => {
      saveSettings();
      renderCalendar(DOM.activeGrid, state.pivotDate);
      renderSelectedDayEvents();
      renderRightPanelLists();
      renderSidebarCategories();
    });
    
    dot.addEventListener('click', () => {
      input.click();
    });
    
    rightGroup.appendChild(input);
    
    if (!cat.isDefault) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'delete-cat-btn';
      delBtn.innerHTML = '&times;';
      delBtn.style.color = 'var(--danger-color)';
      delBtn.style.fontWeight = '700';
      delBtn.style.fontSize = '20px';
      delBtn.style.padding = '0 6px';
      delBtn.style.cursor = 'pointer';
      delBtn.style.background = 'none';
      delBtn.style.border = 'none';
      
      delBtn.addEventListener('click', () => {
        deleteCustomCategory(cat.id);
      });
      
      rightGroup.appendChild(delBtn);
    }
    
    item.appendChild(dot);
    item.appendChild(label);
    item.appendChild(rightGroup);
    grid.appendChild(item);
  });
}

function addCustomCategory(name, color) {
  const trimmedName = name.trim();
  if (!trimmedName) return;
  
  const catId = 'cat_' + Date.now();
  
  const newCat = {
    id: catId,
    name: trimmedName,
    isDefault: false,
    color: color || '#4F46E5'
  };
  
  state.settings.categories.push(newCat);
  state.settings.colors[catId] = newCat.color;
  
  document.documentElement.style.setProperty(`--${catId}-color`, newCat.color);
  
  saveSettings();
  
  renderSidebarCategories();
  renderEventFormChips();
  renderQuickAddOptions();
  renderSettingsCategories();
  
  const nameInput = document.getElementById('new-cat-name');
  if (nameInput) nameInput.value = '';
}

function deleteCustomCategory(catId) {
  const lang = state._effectiveLang || getEffectiveLanguage();
  const cat = state.settings.categories.find(c => c.id === catId);
  if (!cat) return;
  
  const confirmMsg = lang === 'ko' 
    ? `카테고리 "${cat.name}"을(를) 삭제하시겠습니까? 이 카테고리의 모든 일정은 '개인' 카테고리로 변경됩니다.`
    : `Are you sure you want to delete category "${cat.name}"? All events under this category will be moved to 'Personal'.`;
    
  if (confirm(confirmMsg)) {
    delete state.settings.colors[catId];
    
    state.settings.categories = state.settings.categories.filter(c => c.id !== catId);
    
    state.events.forEach(evt => {
      if (evt.category === catId) {
        evt.category = 'personal';
      }
    });
    
    saveSettings();
    saveDatabase();
    
    renderSidebarCategories();
    renderEventFormChips();
    renderQuickAddOptions();
    renderSettingsCategories();
    
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
    renderRightPanelLists();
  }
}

// Resolve the effective language from the setting (handles 'auto')
function getEffectiveLanguage() {
  const lang = state.settings.language;
  if (lang === 'auto' || !lang) {
    // Auto-detect from browser/device language
    const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (browserLang.startsWith('ko')) {
      return 'ko';
    }
    return 'en';
  }
  return lang;
}

// Apply language to state object (resolving 'auto') for use by t()
function resolveLanguage() {
  const effective = getEffectiveLanguage();
  // We store the effective language in the state for t() to use,
  // but settings.language retains the user's choice (which might be 'auto').
  // To make t() work, we temporarily override:
  state._effectiveLang = effective;
}

// Override t() to use resolved language
function t(key) {
  const lang = state._effectiveLang || getEffectiveLanguage();
  return i18n[lang][key] !== undefined ? i18n[lang][key] : (i18n['en'][key] || key);
}

// --- DOM Elements ---
const DOM = {
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  startDaySelect: document.getElementById('start-day-select'),
  languageSelect: document.getElementById('language-select'),
  prevWeekBtn: document.getElementById('prev-week-btn'),
  nextWeekBtn: document.getElementById('next-week-btn'),
  todayBtn: document.getElementById('today-btn'),
  settingsBtn: document.getElementById('settings-btn'),
  addEventBtn: document.getElementById('add-event-btn'),
  
  dateRangeDisplay: document.getElementById('date-range-display'),
  weekdaysBar: document.getElementById('weekdays-bar'),
  calendarViewport: document.getElementById('calendar-viewport-area'),
  activeGrid: document.getElementById('active-grid'),
  incomingGrid: document.getElementById('incoming-grid'),
  swipeOverlay: document.getElementById('swipe-overlay'),
  
  selectedDayTitle: document.getElementById('selected-day-title'),
  selectedDayBadge: document.getElementById('selected-day-badge'),
  selectedEventsList: document.getElementById('selected-events-list'),
  
  modalBackdrop: document.getElementById('modal-backdrop'),
  
  eventFormSheet: document.getElementById('event-form-sheet'),
  eventForm: document.getElementById('event-form'),
  formTitle: document.getElementById('form-title'),
  eventIdField: document.getElementById('event-id-field'),
  eventTitleField: document.getElementById('event-title-field'),
  eventDateField: document.getElementById('event-date-field'),
  eventTimeField: document.getElementById('event-time-field'),
  eventAlldayField: document.getElementById('event-allday-field'),
  eventNotesField: document.getElementById('event-notes-field'),
  titleError: document.getElementById('title-error'),
  closeFormBtn: document.getElementById('close-form-btn'),
  deleteFormBtn: document.getElementById('delete-event-form-btn'),
  
  eventDetailModal: document.getElementById('event-detail-modal'),
  detailCategoryBadge: document.getElementById('detail-category-badge'),
  detailTitle: document.getElementById('detail-title'),
  detailDatetimeText: document.getElementById('detail-datetime-text'),
  detailNotesText: document.getElementById('detail-notes-text'),
  closeDetailBtn: document.getElementById('close-detail-btn'),
  editDetailBtn: document.getElementById('edit-detail-btn'),
  deleteDetailBtn: document.getElementById('delete-detail-btn'),

  // FlowCal New Elements
  currentViewInfo: document.getElementById('current-view-info'),
  searchToggleBtn: document.getElementById('search-toggle-btn'),
  searchBarRow: document.getElementById('search-bar-row'),
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  toolbarDurationSelect: document.getElementById('toolbar-duration-select'),
  toolbarCustomDays: document.getElementById('toolbar-custom-days'),
  settingsDurationSelect: document.getElementById('settings-duration-select'),
  settingsCustomDays: document.getElementById('settings-custom-days'),
  
  settingsSheet: document.getElementById('settings-sheet'),
  closeSettingsBtn: document.getElementById('close-settings-btn'),
  preloadDemoBtn: document.getElementById('preload-demo-btn'),
  clearDatabaseBtn: document.getElementById('clear-database-btn'),
  exportDataBtn: document.getElementById('export-data-btn'),
  importDataBtn: document.getElementById('import-data-btn'),
  importFileInput: document.getElementById('import-file-input'),
  
  colorInputs: {},
  colorDots: {},
  sidebar: document.getElementById('app-sidebar'),
  menuToggleBtn: document.getElementById('menu-toggle-btn'),
  sidebarTodayBtn: document.getElementById('sidebar-today-btn'),
  sidebarAddBtn: document.getElementById('sidebar-add-event-btn'),
  sidebarDurationSelect: document.getElementById('sidebar-duration-select'),
  sidebarCustomDays: document.getElementById('sidebar-custom-days'),
  sidebarSettingsBtn: document.getElementById('sidebar-settings-btn'),
  sidebarThemeToggleBtn: document.getElementById('sidebar-theme-toggle-btn'),
  sidebarShortcutsBtn: document.getElementById('sidebar-shortcuts-btn'),
  sidebarLanguageSelect: document.getElementById('sidebar-language-select'),
  bottomNav: document.getElementById('bottom-nav'),
  bottomNavBtns: document.querySelectorAll('.bottom-nav-btn'),
  rightTodayEvents: document.getElementById('right-today-events'),
  rightUpcomingEvents: document.getElementById('right-upcoming-events'),
  rightDDayReminders: document.getElementById('right-dday-reminders'),
  quickAddForm: document.getElementById('quick-add-form'),
  quickTitleField: document.getElementById('quick-title-field'),
  quickTimeField: document.getElementById('quick-time-field'),
  quickCatField: document.getElementById('quick-cat-field'),
  shortcutsModal: document.getElementById('shortcuts-modal'),
  closeShortcutsBtn: document.getElementById('close-shortcuts-btn'),
  multiSelectBar: document.getElementById('multi-select-bar'),
  multiSelectCount: document.getElementById('multi-select-count'),
  multiDeleteBtn: document.getElementById('multi-delete-btn'),
  multiClearBtn: document.getElementById('multi-clear-btn'),
  calendarTooltip: document.getElementById('calendar-tooltip'),
  mobileEventsPanel: document.getElementById('mobile-events-panel'),
  mobileScheduleTab: document.getElementById('mobile-schedule-tab'),
  mobileSettingsTab: document.getElementById('mobile-settings-tab'),
  mobileSettingsContainer: document.getElementById('mobile-settings-container'),
  mobileUpcomingList: document.getElementById('mobile-upcoming-list'),
  mobileDDayList: document.getElementById('mobile-dday-list'),

  // Authentication & Sync Elements
  userProfileBtn: document.getElementById('user-profile-btn'),
  userAvatar: document.getElementById('user-avatar'),
  userPlaceholderIcon: document.getElementById('user-placeholder-icon'),
  loginSheet: document.getElementById('login-sheet'),
  closeLoginBtn: document.getElementById('close-login-btn'),
  demoLoginBtn: document.getElementById('demo-login-btn'),
  profilePopover: document.getElementById('profile-popover'),
  popoverAvatar: document.getElementById('popover-avatar'),
  popoverName: document.getElementById('popover-name'),
  popoverEmail: document.getElementById('popover-email'),
  popoverLogoutBtn: document.getElementById('popover-logout-btn'),
  syncCheckbox: document.getElementById('settings-sync-checkbox'),
  clientIdInput: document.getElementById('settings-client-id-input')
};

// ==========================================================================
// Apply Language to the entire UI
// ==========================================================================

function applyLanguage() {
  resolveLanguage();
  const lang = state._effectiveLang;

  // Update <html> lang attribute
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);

  // Sync language select dropdown
  if (DOM.languageSelect) {
    DOM.languageSelect.value = state.settings.language === 'auto' ? getEffectiveLanguage() : state.settings.language;
  }
  if (DOM.sidebarLanguageSelect) {
    DOM.sidebarLanguageSelect.value = state.settings.language === 'auto' ? getEffectiveLanguage() : state.settings.language;
  }

  // Update all elements with data-i18n attribute (textContent)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Update all elements with data-i18n-placeholder attribute
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (typeof val === 'string') {
      el.placeholder = val;
    }
  });

  // Update all elements with data-i18n-aria attribute
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const val = t(key);
    if (typeof val === 'string') {
      el.setAttribute('aria-label', val);
    }
  });

  // Update dynamic categories UI
  renderSidebarCategories();
  renderEventFormChips();
  renderQuickAddOptions();
  renderSettingsCategories();
}

// ==========================================================================
// Initialization
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  try {
    migrateLocalStorage();
    
    // Load logged in user session first
    const savedUser = localStorage.getItem('flowcal_logged_in_user');
    if (savedUser) {
      try {
        state.user = JSON.parse(savedUser);
      } catch (e) {
        console.error('Error parsing saved user session:', e);
      }
    }
    
    initSettings();
    initDatabase();
    initCalendarState();
    applyLanguage();
    renderWeekdays();
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
    renderRightPanelLists();
    syncSettingsContainer();
    setupEventListeners();
    setupSwipeGestures();
    
    // Update User Profile button UI
    updateProfileUI();
    
    // Initialize Google Identity Services
    initGoogleSignIn();
    
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => {
          console.log('Service Worker registration failed:', err);
        });
      });
    }
    
    // Show swipe tour once
    if (!localStorage.getItem('flowcal_swipe_tour_completed')) {
      DOM.swipeOverlay.classList.add('visible');
    }
  } catch (err) {
    console.error('Initialization Error:', err);
    const errDiv = document.createElement('div');
    errDiv.style.position = 'fixed';
    errDiv.style.top = '0';
    errDiv.style.left = '0';
    errDiv.style.width = '100vw';
    errDiv.style.height = '100vh';
    errDiv.style.backgroundColor = '#1e1e1e';
    errDiv.style.color = '#ff6b6b';
    errDiv.style.padding = '20px';
    errDiv.style.zIndex = '99999';
    errDiv.style.overflow = 'auto';
    errDiv.style.fontFamily = 'monospace';
    errDiv.innerHTML = '<h1>Initialization Error</h1><pre>' + err.stack + '</pre>';
    document.body.appendChild(errDiv);
  }
});

// ==========================================================================
// Date Helper Functions
// ==========================================================================

function normalizeToMidnight(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatDateString(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatHumanDate(date) {
  const locale = t('dateLocale');
  const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
  return new Date(date).toLocaleDateString(locale, options);
}

function getStartOfWeek(date, startOfWeekIndex) {
  const d = new Date(date);
  const day = d.getDay();
  let diff = day - startOfWeekIndex;
  if (diff < 0) {
    diff += 7;
  }
  d.setDate(d.getDate() - diff);
  return normalizeToMidnight(d);
}

function generateCalendarDays(startDate, duration) {
  const days = [];
  const base = new Date(startDate);
  for (let i = 0; i < duration; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push(normalizeToMidnight(d));
  }
  return days;
}

function addDays(date, daysCount) {
  const d = new Date(date);
  d.setDate(d.getDate() + daysCount);
  return normalizeToMidnight(d);
}

function isSameDay(date1, date2) {
  if (!date1 || !date2) return false;
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
}

// ==========================================================================
// Settings & Database Persistence
// ==========================================================================

function migrateLocalStorage() {
  const legacySettingsKey = 'three_week_cal_settings';
  const legacyEventsKey = 'three_week_cal_events';
  const legacyTourKey = 'three_week_swipe_tour_completed';

  const newSettingsKey = 'flowcal_settings';
  const newEventsKey = 'flowcal_events';
  const newTourKey = 'flowcal_swipe_tour_completed';

  if (!localStorage.getItem(newSettingsKey) && localStorage.getItem(legacySettingsKey)) {
    localStorage.setItem(newSettingsKey, localStorage.getItem(legacySettingsKey));
  }
  if (!localStorage.getItem(newEventsKey) && localStorage.getItem(legacyEventsKey)) {
    localStorage.setItem(newEventsKey, localStorage.getItem(legacyEventsKey));
  }
  if (!localStorage.getItem(newTourKey) && localStorage.getItem(legacyTourKey)) {
    localStorage.setItem(newTourKey, localStorage.getItem(legacyTourKey));
  }
}

function initSettings() {
  const defaultColors = {
    personal: '#FF6B6B',
    school: '#2EC4B6',
    work: '#4361EE',
    health: '#F77F00',
    meet: '#845EF7',
    hobby: '#E599F7',
    task: '#099268'
  };

  const defaultCategories = [
    { id: 'personal', name: 'Personal', isDefault: true, color: '#FF6B6B' },
    { id: 'school', name: 'Study', isDefault: true, color: '#2EC4B6' },
    { id: 'work', name: 'Work', isDefault: true, color: '#4361EE' },
    { id: 'health', name: 'Fitness', isDefault: true, color: '#F77F00' },
    { id: 'meet', name: 'Appointment', isDefault: true, color: '#845EF7' },
    { id: 'hobby', name: 'Hobby', isDefault: true, color: '#E599F7' },
    { id: 'task', name: 'Task', isDefault: true, color: '#099268' }
  ];

  // Clear settings to default first so old session is wiped
  state.settings = {
    theme: 'light',
    startOfWeek: 0,
    language: 'auto',
    viewDuration: '21',
    customDuration: 21,
    colors: { ...defaultColors },
    categories: [...defaultCategories],
    googleClientId: '',
    syncEnabled: false
  };

  const key = state.user ? `flowcal_settings_${state.user.email}` : 'flowcal_settings';
  const savedSettings = localStorage.getItem(key);
  if (savedSettings) {
    try {
      const parsed = JSON.parse(savedSettings);
      
      if (!parsed.categories) {
        parsed.categories = [...defaultCategories];
        if (parsed.colors) {
          parsed.categories.forEach(cat => {
            if (parsed.colors[cat.id]) {
              cat.color = parsed.colors[cat.id];
            }
          });
        }
      }
      
      state.settings = { ...state.settings, ...parsed };
      
      state.settings.categories.forEach(cat => {
        state.settings.colors[cat.id] = cat.color;
      });
    } catch (e) {
      console.error('Error parsing settings, resetting...', e);
    }
  }
  
  // If language was never set, auto-detect
  if (!state.settings.language) {
    state.settings.language = 'auto';
  }
  
  // Set default viewDuration and customDuration if not exists
  if (!state.settings.viewDuration) {
    state.settings.viewDuration = '21';
  }
  if (!state.settings.customDuration) {
    state.settings.customDuration = 21;
  }
  
  resolveLanguage();
  
  // Apply theme
  document.documentElement.setAttribute('data-theme', state.settings.theme);
  
  // Apply Start of Week
  DOM.startDaySelect.value = state.settings.startOfWeek;
  
  // Apply Language select
  if (DOM.languageSelect) {
    DOM.languageSelect.value = state.settings.language === 'auto' ? getEffectiveLanguage() : state.settings.language;
  }
  
  // Apply duration controls
  if (DOM.settingsDurationSelect) {
    DOM.settingsDurationSelect.value = state.settings.viewDuration;
  }
  if (DOM.toolbarDurationSelect) {
    DOM.toolbarDurationSelect.value = state.settings.viewDuration;
  }
  if (DOM.sidebarDurationSelect) {
    DOM.sidebarDurationSelect.value = state.settings.viewDuration;
  }
  
  if (state.settings.viewDuration === 'custom') {
    if (DOM.settingsCustomDays) {
      DOM.settingsCustomDays.classList.remove('hidden');
      DOM.settingsCustomDays.value = state.settings.customDuration;
    }
    if (DOM.toolbarCustomDays) {
      DOM.toolbarCustomDays.classList.remove('hidden');
      DOM.toolbarCustomDays.value = state.settings.customDuration;
    }
    if (DOM.sidebarCustomDays) {
      DOM.sidebarCustomDays.classList.remove('hidden');
      DOM.sidebarCustomDays.value = state.settings.customDuration;
    }
  } else {
    if (DOM.settingsCustomDays) DOM.settingsCustomDays.classList.add('hidden');
    if (DOM.toolbarCustomDays) DOM.toolbarCustomDays.classList.add('hidden');
    if (DOM.sidebarCustomDays) DOM.sidebarCustomDays.classList.add('hidden');
  }
  
  // Apply colors
  Object.keys(state.settings.colors).forEach(cat => {
    document.documentElement.style.setProperty(`--${cat}-color`, state.settings.colors[cat]);
  });
}

function saveSettings() {
  const key = state.user ? `flowcal_settings_${state.user.email}` : 'flowcal_settings';
  localStorage.setItem(key, JSON.stringify(state.settings));
  
  // Sync settings automatically if enabled
  if (state.user && state.settings.syncEnabled) {
    CloudSyncManager.sync(state.user);
  }
}

function initDatabase() {
  const key = state.user ? `flowcal_events_${state.user.email}` : 'flowcal_events';
  const savedEvents = localStorage.getItem(key);
  if (savedEvents) {
    try {
      state.events = JSON.parse(savedEvents);
    } catch (e) {
      console.error('Error parsing database events, resetting...', e);
      state.events = [];
    }
  } else {
    preloadMockData();
  }
}

function saveDatabase() {
  const key = state.user ? `flowcal_events_${state.user.email}` : 'flowcal_events';
  localStorage.setItem(key, JSON.stringify(state.events));
  
  // Sync with cloud automatically if enabled
  if (state.user && state.settings.syncEnabled) {
    CloudSyncManager.sync(state.user);
  }
}

function preloadMockData() {
  const today = normalizeToMidnight(new Date());
  const lang = state._effectiveLang || getEffectiveLanguage();
  const mockFn = i18n[lang].mockEvents;
  state.events = mockFn(today, addDays, formatDateString);
  saveDatabase();
}

function initCalendarState() {
  const today = normalizeToMidnight(new Date());
  state.selectedDate = today;
  state.pivotDate = getStartOfWeek(today, state.settings.startOfWeek);
}

function updateCurrentViewInfo() {
  const lang = state._effectiveLang || getEffectiveLanguage();
  const dur = state.settings.viewDuration === 'custom' ? state.settings.customDuration : parseInt(state.settings.viewDuration, 10);
  let durText = '';
  if (lang === 'ko') {
    if (dur === 14) durText = '2주 (14일)';
    else if (dur === 21) durText = '3주 (21일)';
    else if (dur === 28) durText = '4주 (28일)';
    else durText = `${dur}일`;
    DOM.currentViewInfo.textContent = `현재 보기: ${durText}`;
  } else {
    if (dur === 14) durText = '2 Weeks (14d)';
    else if (dur === 21) durText = '3 Weeks (21d)';
    else if (dur === 28) durText = '4 Weeks (28d)';
    else durText = `${dur} Days`;
    DOM.currentViewInfo.textContent = `Current View: ${durText}`;
  }
}

function renderWeekdays() {
  if (!DOM.weekdaysBar) return;
  DOM.weekdaysBar.innerHTML = '';
  
  const lang = state._effectiveLang || getEffectiveLanguage();
  const weekdays = i18n[lang].weekdaysShort;
  const startDay = state.settings.startOfWeek; // 0 for Sunday, 1 for Monday
  
  const orderedWeekdays = [...weekdays.slice(startDay), ...weekdays.slice(0, startDay)];
  
  orderedWeekdays.forEach(day => {
    const dayEl = document.createElement('div');
    dayEl.className = 'weekday-label';
    dayEl.textContent = day;
    DOM.weekdaysBar.appendChild(dayEl);
  });
}

function renderCalendar(gridElement, pivot) {
  gridElement.innerHTML = '';
  
  const duration = state.settings.viewDuration === 'custom' 
    ? state.settings.customDuration 
    : parseInt(state.settings.viewDuration, 10);
  
  const days = generateCalendarDays(pivot, duration);
  
  // Set dynamic gridtemplate rows
  const rowsCount = Math.ceil(duration / 7);
  gridElement.style.gridTemplateRows = `repeat(${rowsCount}, 1fr)`;
  
  // Set dynamic calendar viewport height
  const baseRowHeight = 140;
  const maxViewportHeight = 460;
  const calculatedHeight = Math.min(maxViewportHeight, rowsCount * baseRowHeight);
  DOM.calendarViewport.style.height = `${calculatedHeight}px`;

  const today = normalizeToMidnight(new Date());
  const locale = t('dateLocale');
  
  // Format Date Range header text
  const startDay = days[0];
  const endDay = days[days.length - 1];
  
  let rangeText = '';
  const optMonth = { month: 'short' };
  const optYear = { year: 'numeric' };
  
  const startMonthStr = startDay.toLocaleDateString(locale, optMonth);
  const endMonthStr = endDay.toLocaleDateString(locale, optMonth);
  const startYearStr = startDay.toLocaleDateString(locale, optYear);
  const endYearStr = endDay.toLocaleDateString(locale, optYear);
  
  if (startYearStr !== endYearStr) {
    rangeText = `${startMonthStr} ${startDay.getDate()}, ${startYearStr} – ${endMonthStr} ${endDay.getDate()}, ${endYearStr}`;
  } else if (startMonthStr !== endMonthStr) {
    rangeText = `${startMonthStr} ${startDay.getDate()} – ${endMonthStr} ${endDay.getDate()}, ${startYearStr}`;
  } else {
    rangeText = `${startMonthStr} ${startDay.getDate()} – ${endDay.getDate()}, ${startYearStr}`;
  }
  
  DOM.dateRangeDisplay.textContent = rangeText;
  
  updateCurrentViewInfo();

  days.forEach((day, idx) => {
    const dateStr = formatDateString(day);
    const cell = document.createElement('div');
    cell.className = 'date-card';
    cell.setAttribute('data-date', dateStr);
    
    if (day.getMonth() !== pivot.getMonth()) {
      cell.classList.add('different-month');
    }
    
    if (isSameDay(day, today)) {
      cell.classList.add('today');
    }
    
    if (isSameDay(day, state.selectedDate)) {
      cell.classList.add('selected');
    }
    
    // Header row
    const header = document.createElement('div');
    header.className = 'date-card-header';
    
    const numEl = document.createElement('span');
    numEl.className = 'date-number';
    numEl.textContent = day.getDate();
    header.appendChild(numEl);
    
    // Month label on boundaries
    let showMonthLabel = false;
    if (idx === 0) {
      showMonthLabel = true;
    } else {
      const prevDay = days[idx - 1];
      if (day.getMonth() !== prevDay.getMonth()) {
        showMonthLabel = true;
      }
    }
    
    if (showMonthLabel) {
      const monthEl = document.createElement('span');
      monthEl.className = 'month-badge';
      monthEl.textContent = day.toLocaleDateString(locale, { month: 'short' });
      header.appendChild(monthEl);
    }
    
    cell.appendChild(header);
    
    // Events
    const eventsContainer = document.createElement('div');
    eventsContainer.className = 'date-card-events';
    
    const dayEvents = getEventsForDate(dateStr);
    const maxVisible = 5;
    
    dayEvents.slice(0, maxVisible).forEach(evt => {
      const pill = document.createElement('div');
      pill.className = 'cell-event-pill';
      
      // Make it draggable
      pill.setAttribute('draggable', 'true');
      if (state.selectedEventIds.includes(evt.id)) {
        pill.classList.add('selected-pill');
      }
      
      pill.style.backgroundColor = state.settings.colors[evt.category] || `var(--${evt.category}-color)`;
      pill.textContent = evt.title.replace(/^[^\p{L}\p{N}]+/u, '').trim();
      
      // Drag events
      pill.addEventListener('dragstart', (e) => {
        pill.classList.add('dragging');
        e.dataTransfer.setData('text/plain', evt.id);
        e.dataTransfer.effectAllowed = 'move';
      });
      pill.addEventListener('dragend', () => {
        pill.classList.remove('dragging');
      });
      
      // Hover tooltips
      pill.addEventListener('mouseenter', (e) => {
        showTooltip(e, evt);
      });
      pill.addEventListener('mousemove', (e) => {
        moveTooltip(e);
      });
      pill.addEventListener('mouseleave', () => {
        hideTooltip();
      });
      
      // Click logic (Ctrl/Cmd click toggles multi-select, standard click opens detail modal)
      pill.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card selection from firing
        if (e.ctrlKey || e.metaKey) {
          toggleEventSelection(evt.id);
        } else {
          openEventDetails(evt);
        }
      });
      
      eventsContainer.appendChild(pill);
    });
    
    if (dayEvents.length > maxVisible) {
      const moreIndicator = document.createElement('div');
      moreIndicator.className = 'cell-more-indicator';
      moreIndicator.textContent = `+${dayEvents.length - maxVisible} ${t('moreEvents')}`;
      eventsContainer.appendChild(moreIndicator);
    }
    
    cell.appendChild(eventsContainer);
    
    // Drag-and-drop target attributes for date cards
    cell.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    });
    cell.addEventListener('dragenter', (e) => {
      e.preventDefault();
      cell.classList.add('drag-over');
    });
    cell.addEventListener('dragleave', () => {
      cell.classList.remove('drag-over');
    });
    cell.addEventListener('drop', (e) => {
      e.preventDefault();
      cell.classList.remove('drag-over');
      const eventId = e.dataTransfer.getData('text/plain');
      if (eventId) {
        moveEventToDate(eventId, dateStr);
      }
    });
    
    // Search query highlighting
    if (state.searchQuery && state.searchQuery.trim().length > 0) {
      const q = state.searchQuery.toLowerCase().trim();
      const hasMatch = dayEvents.some(evt => 
        evt.title.toLowerCase().includes(q) || 
        (evt.notes && evt.notes.toLowerCase().includes(q))
      );
      if (hasMatch) {
        cell.classList.add('has-search-match');
      } else {
        cell.classList.add('no-search-match');
      }
    }
    
    cell.addEventListener('click', () => {
      selectDate(day);
    });
    
    cell.addEventListener('dblclick', () => {
      openAddEventForm(day);
    });
    
    gridElement.appendChild(cell);
  });
}

function getEventsForDate(dateStr) {
  return state.events
    .filter(evt => evt.date === dateStr)
    .sort((a, b) => {
      if (a.allDay && !b.allDay) return -1;
      if (!a.allDay && b.allDay) return 1;
      return a.time.localeCompare(b.time);
    });
}

function selectDate(date) {
  const oldSelected = state.selectedDate;
  state.selectedDate = date;
  
  const cards = DOM.activeGrid.querySelectorAll('.date-card');
  const oldStr = formatDateString(oldSelected);
  const newStr = formatDateString(date);
  
  cards.forEach(card => {
    const cardDate = card.getAttribute('data-date');
    if (cardDate === oldStr) {
      card.classList.remove('selected');
    }
    if (cardDate === newStr) {
      card.classList.add('selected');
    }
  });
  
  renderSelectedDayEvents();
}

function renderSelectedDayEvents() {
  const queryActive = state.searchQuery && state.searchQuery.trim().length > 0;
  
  if (queryActive) {
    const q = state.searchQuery.toLowerCase().trim();
    const matchedEvents = state.events
      .filter(evt => evt.title.toLowerCase().includes(q) || (evt.notes && evt.notes.toLowerCase().includes(q)))
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    
    const count = matchedEvents.length;
    const countDesc = t('searchResultsDesc');
    
    DOM.selectedDayTitle.textContent = t('searchResultsTitle');
    DOM.selectedDayBadge.textContent = typeof countDesc === 'function' ? countDesc(count) : countDesc;
    DOM.selectedDayBadge.classList.remove('hidden');
    
    DOM.selectedEventsList.innerHTML = '';
    
    if (count === 0) {
      DOM.selectedEventsList.innerHTML = `
        <div class="empty-events-placeholder">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="8" y1="12" x2="16" y2="12"></line>
          </svg>
          <h4>${t('noEventsTitle')}</h4>
          <p>${t('noEventsDesc')}</p>
        </div>
      `;
      return;
    }
    
    matchedEvents.forEach(evt => {
      const card = document.createElement('div');
      card.className = `event-item-card cat-${evt.category}`;
      card.style.borderLeftColor = state.settings.colors[evt.category] || `var(--${evt.category}-color)`;
      
      const timeContainer = document.createElement('div');
      timeContainer.className = 'event-item-time';
      
      const timeStart = document.createElement('span');
      timeStart.className = 'time-start';
      
      const timeType = document.createElement('span');
      timeType.className = 'time-type';
      
      if (evt.allDay) {
        timeStart.textContent = t('allDay');
        timeType.textContent = t('fullDay');
      } else {
        timeStart.textContent = format12HourTime(evt.time);
        timeType.textContent = t('timeLabel');
      }
      
      timeContainer.appendChild(timeStart);
      timeContainer.appendChild(timeType);
      card.appendChild(timeContainer);
      
      const infoContainer = document.createElement('div');
      infoContainer.className = 'event-item-info';
      
      const titleEl = document.createElement('span');
      titleEl.className = 'event-item-title';
      titleEl.textContent = evt.title;
      
      const notesEl = document.createElement('span');
      notesEl.className = 'event-item-notes';
      const formattedDate = formatHumanDate(evt.date);
      notesEl.textContent = `${formattedDate} • ${evt.notes || t('noExtraNotes')}`;
      
      infoContainer.appendChild(titleEl);
      infoContainer.appendChild(notesEl);
      card.appendChild(infoContainer);
      
      card.addEventListener('click', () => {
        openEventDetails(evt);
      });
      
      DOM.selectedEventsList.appendChild(card);
    });
    return;
  }

  const dateStr = formatDateString(state.selectedDate);
  const humanDate = formatHumanDate(state.selectedDate);
  
  DOM.selectedDayTitle.textContent = humanDate;
  
  const today = normalizeToMidnight(new Date());
  if (isSameDay(state.selectedDate, today)) {
    DOM.selectedDayBadge.textContent = t('today');
    DOM.selectedDayBadge.classList.remove('hidden');
  } else {
    DOM.selectedDayBadge.classList.add('hidden');
  }
  
  DOM.selectedEventsList.innerHTML = '';
  const dayEvents = getEventsForDate(dateStr);
  
  if (dayEvents.length === 0) {
    DOM.selectedEventsList.innerHTML = `
      <div class="empty-events-placeholder">
        <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h4>${t('noEventsTitle')}</h4>
        <p>${t('noEventsDesc')}</p>
      </div>
    `;
    return;
  }
  
  dayEvents.forEach(evt => {
    const card = document.createElement('div');
    card.className = `event-item-card cat-${evt.category}`;
    card.style.borderLeftColor = state.settings.colors[evt.category] || `var(--${evt.category}-color)`;
    
    const timeContainer = document.createElement('div');
    timeContainer.className = 'event-item-time';
    
    const timeStart = document.createElement('span');
    timeStart.className = 'time-start';
    
    const timeType = document.createElement('span');
    timeType.className = 'time-type';
    
    if (evt.allDay) {
      timeStart.textContent = t('allDay');
      timeType.textContent = t('fullDay');
    } else {
      timeStart.textContent = format12HourTime(evt.time);
      timeType.textContent = t('timeLabel');
    }
    
    timeContainer.appendChild(timeStart);
    timeContainer.appendChild(timeType);
    card.appendChild(timeContainer);
    
    const infoContainer = document.createElement('div');
    infoContainer.className = 'event-item-info';
    
    const titleEl = document.createElement('span');
    titleEl.className = 'event-item-title';
    titleEl.textContent = evt.title;
    
    const notesEl = document.createElement('span');
    notesEl.className = 'event-item-notes';
    notesEl.textContent = evt.notes || t('noExtraNotes');
    if (!evt.notes) {
      notesEl.style.opacity = '0.5';
    }
    
    infoContainer.appendChild(titleEl);
    infoContainer.appendChild(notesEl);
    card.appendChild(infoContainer);
    
    card.addEventListener('click', () => {
      openEventDetails(evt);
    });
    
    DOM.selectedEventsList.appendChild(card);
  });
}

function format12HourTime(timeStr) {
  if (!timeStr) return '';
  const lang = state._effectiveLang || getEffectiveLanguage();
  const [hourStr, minStr] = timeStr.split(':');
  const hours = parseInt(hourStr, 10);
  
  if (lang === 'ko') {
    const period = hours >= 12 ? '오후' : '오전';
    const displayHours = hours % 12 || 12;
    return `${period} ${displayHours}:${minStr}`;
  }
  
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minStr} ${ampm}`;
}

// ==========================================================================
// Horizontal Swipe & Grid Transition Animation
// ==========================================================================

function shiftWeeks(weeksOffset) {
  if (state.isTransitioning) return;
  state.isTransitioning = true;
  
  const direction = weeksOffset > 0 ? 'left' : 'right';
  
  const nextPivot = addDays(state.pivotDate, weeksOffset * 7);
  renderCalendar(DOM.incomingGrid, nextPivot);
  
  DOM.incomingGrid.style.transition = 'none';
  if (direction === 'left') {
    DOM.incomingGrid.style.transform = 'translateX(100%)';
  } else {
    DOM.incomingGrid.style.transform = 'translateX(-100%)';
  }
  DOM.incomingGrid.style.opacity = '0';
  
  DOM.incomingGrid.offsetHeight;
  
  DOM.activeGrid.classList.add('transitioning');
  DOM.incomingGrid.classList.add('transitioning');
  DOM.incomingGrid.style.transition = '';
  
  if (direction === 'left') {
    DOM.activeGrid.classList.add('slide-left-out');
    DOM.incomingGrid.style.transform = 'translateX(0)';
    DOM.incomingGrid.style.opacity = '1';
  } else {
    DOM.activeGrid.classList.add('slide-right-out');
    DOM.incomingGrid.style.transform = 'translateX(0)';
    DOM.incomingGrid.style.opacity = '1';
  }
  
  state.pivotDate = nextPivot;
  
  setTimeout(() => {
    DOM.activeGrid.innerHTML = DOM.incomingGrid.innerHTML;
    
    DOM.activeGrid.classList.remove('transitioning', 'slide-left-out', 'slide-right-out');
    DOM.incomingGrid.classList.remove('transitioning');
    
    DOM.activeGrid.style.transform = 'translateX(0)';
    DOM.activeGrid.style.opacity = '1';
    DOM.incomingGrid.style.transform = 'translateX(100%)';
    DOM.incomingGrid.style.opacity = '0';
    
    renderCalendar(DOM.activeGrid, state.pivotDate);
    
    state.isTransitioning = false;
  }, 300);
}

// ==========================================================================
// Gesture Detection (Swiping)
// ==========================================================================

function setupSwipeGestures() {
  let startX = 0;
  let startY = 0;
  let isDragging = false;
  let threshold = 55;
  
  const onStart = (e) => {
    if (state.isTransitioning) return;
    isDragging = true;
    startX = e.clientX || e.touches[0].clientX;
    startY = e.clientY || e.touches[0].clientY;
  };
  
  const onMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX || e.touches[0].clientX;
    const currentY = e.clientY || e.touches[0].clientY;
    
    const diffX = currentX - startX;
    const diffY = currentY - startY;
    
    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (e.cancelable) e.preventDefault();
    }
  };
  
  const onEnd = (e) => {
    if (!isDragging) return;
    isDragging = false;
    
    const endX = e.clientX || (e.changedTouches ? e.changedTouches[0].clientX : null);
    const endY = e.clientY || (e.changedTouches ? e.changedTouches[0].clientY : null);
    
    if (endX === null) return;
    
    const diffX = endX - startX;
    const diffY = endY - startY;
    
    if (Math.abs(diffX) > threshold && Math.abs(diffX) > Math.abs(diffY)) {
      dismissSwipeTour();
      if (diffX < 0) {
        shiftWeeks(1);
      } else {
        shiftWeeks(-1);
      }
    }
  };
  
  const area = DOM.calendarViewport;
  area.addEventListener('touchstart', onStart, { passive: true });
  area.addEventListener('touchmove', onMove, { passive: false });
  area.addEventListener('touchend', onEnd, { passive: true });
  
  area.addEventListener('mousedown', onStart);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);
}

function dismissSwipeTour() {
  if (DOM.swipeOverlay.classList.contains('visible')) {
    DOM.swipeOverlay.classList.remove('visible');
    localStorage.setItem('flowcal_swipe_tour_completed', 'true');
  }
}

// ==========================================================================
// Event Modals and Forms Operations
// ==========================================================================

function openBackdrop() {
  DOM.modalBackdrop.classList.add('active');
}

function closeBackdrop() {
  DOM.modalBackdrop.classList.remove('active');
}

function closeAllModals() {
  closeBackdrop();
  DOM.eventFormSheet.classList.remove('open');
  DOM.eventDetailModal.classList.remove('open');
  DOM.settingsSheet.classList.remove('open');
  
  // Reset any browser auto-scrolling caused by inputs or focus
  window.scrollTo(0, 0);
  document.body.scrollTop = 0;
  const screen = document.querySelector('.device-screen');
  if (screen) screen.scrollTop = 0;
}

function openAddEventForm(date) {
  closeAllModals();
  
  const targetDate = date || state.selectedDate;
  
  DOM.eventIdField.value = '';
  DOM.eventTitleField.value = '';
  DOM.eventDateField.value = formatDateString(targetDate);
  DOM.eventTimeField.value = '12:00';
  DOM.eventAlldayField.checked = false;
  DOM.eventTimeField.disabled = false;
  DOM.eventNotesField.value = '';
  
  DOM.formTitle.textContent = t('createEvent');
  DOM.deleteFormBtn.classList.add('hidden');
  DOM.titleError.style.display = 'none';
  DOM.eventTitleField.classList.remove('invalid');
  
  renderEventFormChips();
  
  const defaultRadio = DOM.eventForm.querySelector('input[name="category"][value="personal"]');
  if (defaultRadio) defaultRadio.checked = true;
  
  openBackdrop();
  DOM.eventFormSheet.classList.add('open');
  DOM.eventTitleField.focus({ preventScroll: true });
}

function openEditEventForm(evt) {
  closeAllModals();
  
  DOM.eventIdField.value = evt.id;
  DOM.eventTitleField.value = evt.title;
  DOM.eventDateField.value = evt.date;
  DOM.eventTimeField.value = evt.time || '';
  DOM.eventAlldayField.checked = evt.allDay || false;
  DOM.eventTimeField.disabled = evt.allDay || false;
  DOM.eventNotesField.value = evt.notes || '';
  
  DOM.formTitle.textContent = t('editEvent');
  DOM.deleteFormBtn.classList.remove('hidden');
  DOM.titleError.style.display = 'none';
  DOM.eventTitleField.classList.remove('invalid');
  
  renderEventFormChips();
  
  const catRadio = DOM.eventForm.querySelector(`input[name="category"][value="${evt.category}"]`);
  if (catRadio) catRadio.checked = true;
  
  openBackdrop();
  DOM.eventFormSheet.classList.add('open');
}

function openEventDetails(evt) {
  closeAllModals();
  
  DOM.detailCategoryBadge.className = `badge ${evt.category}`;
  DOM.detailCategoryBadge.textContent = categoryName(evt.category);
  DOM.detailCategoryBadge.style.backgroundColor = state.settings.colors[evt.category] || `var(--${evt.category}-color)`;
  DOM.detailTitle.textContent = evt.title;
  
  const dateObj = new Date(evt.date);
  const timeText = evt.allDay ? t('allDay') : format12HourTime(evt.time);
  const dateAtTime = t('dateAtTime');
  DOM.detailDatetimeText.textContent = dateAtTime(formatHumanDate(dateObj), timeText);
  
  DOM.detailNotesText.textContent = evt.notes || t('noNotesAdded');
  
  DOM.editDetailBtn.onclick = () => openEditEventForm(evt);
  DOM.deleteDetailBtn.onclick = () => deleteEvent(evt.id);
  
  openBackdrop();
  DOM.eventDetailModal.classList.add('open');
}

function openSettings() {
  closeAllModals();
  openBackdrop();
  
  DOM.startDaySelect.value = state.settings.startOfWeek;
  if (DOM.languageSelect) {
    DOM.languageSelect.value = state.settings.language === 'auto' ? getEffectiveLanguage() : state.settings.language;
  }
  
  renderSettingsCategories();
  
  DOM.settingsSheet.classList.add('open');
  
  // Sync the sync settings controls
  syncSettingsUI();
  
  // Reset any scroll offsets
  window.scrollTo(0, 0);
  document.body.scrollTop = 0;
  const screen = document.querySelector('.device-screen');
  if (screen) screen.scrollTop = 0;
}

// ==========================================================================
// CRUD operations
// ==========================================================================

function saveEventForm(e) {
  e.preventDefault();
  
  const title = DOM.eventTitleField.value.trim();
  const date = DOM.eventDateField.value;
  const allDay = DOM.eventAlldayField.checked;
  const time = allDay ? '' : DOM.eventTimeField.value;
  const category = DOM.eventForm.querySelector('input[name="category"]:checked').value;
  const notes = DOM.eventNotesField.value.trim();
  const id = DOM.eventIdField.value;
  
  if (!title) {
    DOM.eventTitleField.classList.add('invalid');
    DOM.titleError.style.display = 'block';
    return;
  }
  
  if (id) {
    const idx = state.events.findIndex(x => x.id === id);
    if (idx !== -1) {
      state.events[idx] = { id, title, date, time, allDay, category, notes };
    }
  } else {
    const newId = 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    state.events.push({ id: newId, title, date, time, allDay, category, notes });
  }
  
  saveDatabase();
  closeAllModals();
  
  const savedDate = new Date(date);
  state.selectedDate = savedDate;
  
  renderCalendar(DOM.activeGrid, state.pivotDate);
  renderSelectedDayEvents();
  renderRightPanelLists();
}

function deleteEvent(id) {
  if (confirm(t('confirmDelete'))) {
    state.events = state.events.filter(evt => evt.id !== id);
    saveDatabase();
    closeAllModals();
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
    renderRightPanelLists();
  }
}

// ==========================================================================
// Database Utilities
// ==========================================================================

function clearDatabase() {
  if (confirm(t('confirmClearAll'))) {
    state.events = [];
    saveDatabase();
    closeAllModals();
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
    renderRightPanelLists();
    alert(t('alertCleared'));
  }
}

function handleExportData() {
  const jsonStr = JSON.stringify(state.events, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `flowcal_calendar_backup_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function handleImportClick() {
  DOM.importFileInput.click();
}

function handleImportFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);
      if (Array.isArray(data)) {
        const validated = data.filter(evt => evt.title && evt.date && evt.category);
        if (validated.length > 0) {
          const confirmMsg = t('confirmImport');
          if (confirm(confirmMsg(validated.length))) {
            const existingIds = new Set(state.events.map(x => x.id));
            validated.forEach(evt => {
              if (!evt.id) {
                evt.id = 'imported_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
              }
              if (!existingIds.has(evt.id)) {
                state.events.push(evt);
              }
            });
            saveDatabase();
            renderCalendar(DOM.activeGrid, state.pivotDate);
            renderSelectedDayEvents();
            renderRightPanelLists();
            alert(t('alertImportSuccess'));
            closeAllModals();
          }
        } else {
          alert(t('alertNoValidEvents'));
        }
      } else {
        alert(t('alertInvalidFormat'));
      }
    } catch (err) {
      const parseErrorMsg = t('alertParseError');
      alert(parseErrorMsg(err.message));
    }
    DOM.importFileInput.value = '';
  };
  reader.readAsText(file);
}

// ==========================================================================
// Event Listeners Mapping
// ==========================================================================

function setupEventListeners() {
  // Arrow buttons
  DOM.prevWeekBtn.addEventListener('click', () => shiftWeeks(-1));
  DOM.nextWeekBtn.addEventListener('click', () => shiftWeeks(1));
  
  // Today button
  DOM.todayBtn.addEventListener('click', () => {
    const today = normalizeToMidnight(new Date());
    state.selectedDate = today;
    state.pivotDate = getStartOfWeek(today, state.settings.startOfWeek);
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
  });
  
  // Keyboard navigation & Shortcuts
  window.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') {
      if (e.key === 'Escape') {
        document.activeElement.blur();
        closeAllModals();
      }
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      shiftWeeks(-1);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      shiftWeeks(1);
    } else if (e.key === 't' || e.key === 'T') {
      if (DOM.todayBtn) DOM.todayBtn.click();
    } else if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      openAddEventForm(state.selectedDate);
    } else if (e.key === 'Escape') {
      closeAllModals();
      clearEventSelection();
    } else if (e.key === '/') {
      e.preventDefault();
      if (DOM.searchToggleBtn) DOM.searchToggleBtn.click();
    } else if (e.key === '?') {
      openShortcutsModal();
    } else if (e.key === '1') {
      updateViewDuration('14');
    } else if (e.key === '2') {
      updateViewDuration('21');
    } else if (e.key === '3') {
      updateViewDuration('28');
    }
  });

  // Settings
  DOM.settingsBtn.addEventListener('click', openSettings);
  DOM.closeSettingsBtn.addEventListener('click', closeAllModals);
  
  // FAB
  DOM.addEventBtn.addEventListener('click', () => openAddEventForm(state.selectedDate));
  
  // Modals & Backdrops
  DOM.modalBackdrop.addEventListener('click', closeAllModals);
  DOM.closeFormBtn.addEventListener('click', closeAllModals);
  DOM.closeDetailBtn.addEventListener('click', closeAllModals);
  DOM.swipeOverlay.addEventListener('click', dismissSwipeTour);
  
  // Form submission
  DOM.eventForm.addEventListener('submit', saveEventForm);
  DOM.deleteFormBtn.addEventListener('click', () => {
    const id = DOM.eventIdField.value;
    if (id) deleteEvent(id);
  });
  
  // All day checkbox
  DOM.eventAlldayField.addEventListener('change', (e) => {
    DOM.eventTimeField.disabled = e.target.checked;
  });
  
  // Clear error on typing
  DOM.eventTitleField.addEventListener('input', () => {
    DOM.eventTitleField.classList.remove('invalid');
    DOM.titleError.style.display = 'none';
  });
  
  // Theme toggle
  DOM.themeToggleBtn.addEventListener('click', () => {
    const newTheme = state.settings.theme === 'light' ? 'dark' : 'light';
    state.settings.theme = newTheme;
    document.documentElement.setAttribute('data-theme', newTheme);
    saveSettings();
  });
  
  // Language selector
  if (DOM.languageSelect) {
    DOM.languageSelect.addEventListener('change', (e) => {
      const newLang = e.target.value; // 'en' or 'ko'
      state.settings.language = newLang;
      saveSettings();
      
      // Re-apply language to entire UI
      applyLanguage();
      renderWeekdays();
      renderCalendar(DOM.activeGrid, state.pivotDate);
      renderSelectedDayEvents();
      renderRightPanelLists();
    });
  }
  
  // Start of week
  DOM.startDaySelect.addEventListener('change', (e) => {
    const startOfWeekVal = parseInt(e.target.value, 10);
    state.settings.startOfWeek = startOfWeekVal;
    saveSettings();
    
    state.pivotDate = getStartOfWeek(state.selectedDate, startOfWeekVal);
    renderWeekdays();
    renderCalendar(DOM.activeGrid, state.pivotDate);
  });
  
  // Add Custom Category button listener
  const addCatBtn = document.getElementById('add-cat-btn');
  if (addCatBtn) {
    addCatBtn.addEventListener('click', () => {
      const nameInput = document.getElementById('new-cat-name');
      const colorInput = document.getElementById('new-cat-color');
      if (nameInput && colorInput) {
        addCustomCategory(nameInput.value, colorInput.value);
      }
    });
  }
  
  // Data management
  DOM.preloadDemoBtn.addEventListener('click', () => {
    if (confirm(t('confirmLoadDemo'))) {
      preloadMockData();
      renderCalendar(DOM.activeGrid, state.pivotDate);
      renderSelectedDayEvents();
      renderRightPanelLists();
      closeAllModals();
      alert(t('alertDemoLoaded'));
    }
  });
  
  DOM.clearDatabaseBtn.addEventListener('click', clearDatabase);
  DOM.exportDataBtn.addEventListener('click', handleExportData);
  DOM.importDataBtn.addEventListener('click', handleImportClick);
  DOM.importFileInput.addEventListener('change', handleImportFile);

  // --- Sidebar Events ---
  if (DOM.sidebarTodayBtn) {
    DOM.sidebarTodayBtn.addEventListener('click', () => {
      if (DOM.sidebar) DOM.sidebar.classList.remove('open');
      closeAllModals();
      DOM.todayBtn.click();
    });
  }
  
  if (DOM.sidebarAddBtn) {
    DOM.sidebarAddBtn.addEventListener('click', () => {
      if (DOM.sidebar) DOM.sidebar.classList.remove('open');
      closeAllModals();
      openAddEventForm(state.selectedDate);
    });
  }
  
  if (DOM.sidebarDurationSelect) {
    DOM.sidebarDurationSelect.addEventListener('change', (e) => {
      updateViewDuration(e.target.value, DOM.sidebarCustomDays ? DOM.sidebarCustomDays.value : undefined);
    });
  }
  
  if (DOM.sidebarCustomDays) {
    DOM.sidebarCustomDays.addEventListener('input', (e) => {
      updateViewDuration('custom', e.target.value);
    });
  }
  
  if (DOM.sidebarSettingsBtn) {
    DOM.sidebarSettingsBtn.addEventListener('click', () => {
      if (DOM.sidebar) DOM.sidebar.classList.remove('open');
      openSettings();
    });
  }
  
  if (DOM.sidebarThemeToggleBtn) {
    DOM.sidebarThemeToggleBtn.addEventListener('click', () => {
      DOM.themeToggleBtn.click();
    });
  }
  
  if (DOM.sidebarLanguageSelect) {
    DOM.sidebarLanguageSelect.addEventListener('change', (e) => {
      const newLang = e.target.value;
      state.settings.language = newLang;
      saveSettings();
      applyLanguage();
      renderWeekdays();
      renderCalendar(DOM.activeGrid, state.pivotDate);
      renderSelectedDayEvents();
      renderRightPanelLists();
    });
  }

  if (DOM.sidebarShortcutsBtn) {
    DOM.sidebarShortcutsBtn.addEventListener('click', openShortcutsModal);
  }
  if (DOM.closeShortcutsBtn) {
    DOM.closeShortcutsBtn.addEventListener('click', closeAllModals);
  }

  // Hamburger toggle drawer trigger (Tablet drawer view)
  if (DOM.menuToggleBtn) {
    DOM.menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (DOM.sidebar) {
        const isOpen = DOM.sidebar.classList.contains('open');
        if (isOpen) {
          DOM.sidebar.classList.remove('open');
          closeBackdrop();
        } else {
          closeAllModals();
          DOM.sidebar.classList.add('open');
          openBackdrop();
        }
      }
    });
  }

  // Mobile Bottom Navigation Tab bindings
  if (DOM.bottomNavBtns) {
    DOM.bottomNavBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        switchMobileTab(tab);
      });
    });
  }

  // Multi-select bar click bindings
  if (DOM.multiDeleteBtn) {
    DOM.multiDeleteBtn.addEventListener('click', deleteSelectedEvents);
  }
  if (DOM.multiClearBtn) {
    DOM.multiClearBtn.addEventListener('click', clearEventSelection);
  }

  // Quick Add Form Submit handler
  if (DOM.quickAddForm) {
    DOM.quickAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = DOM.quickTitleField.value.trim();
      const time = DOM.quickTimeField.value || '12:00';
      const category = DOM.quickCatField.value || 'personal';
      const date = formatDateString(state.selectedDate || new Date());
      
      if (!title) return;
      
      const newId = 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      state.events.push({ id: newId, title, date, time, allDay: false, category, notes: '' });
      
      saveDatabase();
      DOM.quickTitleField.value = '';
      
      renderCalendar(DOM.activeGrid, state.pivotDate);
      renderSelectedDayEvents();
      renderRightPanelLists();
    });
  }

  // --- Authentication Event Listeners ---
  if (DOM.userProfileBtn) {
    DOM.userProfileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.user) {
        if (DOM.profilePopover) {
          DOM.profilePopover.classList.toggle('hidden');
        }
      } else {
        closeAllModals();
        openBackdrop();
        if (DOM.loginSheet) DOM.loginSheet.classList.add('open');
      }
    });
  }

  if (DOM.closeLoginBtn) {
    DOM.closeLoginBtn.addEventListener('click', closeAllModals);
  }

  if (DOM.demoLoginBtn) {
    DOM.demoLoginBtn.addEventListener('click', () => {
      handleDemoLogin();
    });
  }

  if (DOM.popoverLogoutBtn) {
    DOM.popoverLogoutBtn.addEventListener('click', () => {
      handleLogout();
    });
  }

  if (DOM.syncCheckbox) {
    DOM.syncCheckbox.addEventListener('change', (e) => {
      state.settings.syncEnabled = e.target.checked;
      saveSettings();
      updateProfileUI();
      if (state.user && e.target.checked) {
        CloudSyncManager.sync(state.user);
      }
    });
  }

  if (DOM.clientIdInput) {
    DOM.clientIdInput.addEventListener('input', (e) => {
      state.settings.googleClientId = e.target.value.trim();
      saveSettings();
    });
    DOM.clientIdInput.addEventListener('change', () => {
      initGoogleSignIn();
    });
  }

  document.addEventListener('click', (e) => {
    if (DOM.profilePopover && !DOM.profilePopover.classList.contains('hidden')) {
      if (!DOM.profilePopover.contains(e.target) && !DOM.userProfileBtn.contains(e.target)) {
        DOM.profilePopover.classList.add('hidden');
      }
    }
  });

  // Window Resize event for responsive settings placements
  window.addEventListener('resize', syncSettingsContainer);

  // --- FlowCal Duration Selectors & Input Handling ---
  function updateViewDuration(durationValue, customDaysValue) {
    state.settings.viewDuration = durationValue;
    if (durationValue === 'custom') {
      if (customDaysValue !== undefined) {
        let val = parseInt(customDaysValue, 10);
        if (isNaN(val)) val = 21;
        if (val < 7) val = 7;
        if (val > 56) val = 56;
        state.settings.customDuration = val;
      }
    }

    saveSettings();

    // Sync elements
    if (DOM.toolbarDurationSelect) DOM.toolbarDurationSelect.value = durationValue;
    if (DOM.settingsDurationSelect) DOM.settingsDurationSelect.value = durationValue;
    if (DOM.sidebarDurationSelect) DOM.sidebarDurationSelect.value = durationValue;

    if (durationValue === 'custom') {
      if (DOM.toolbarCustomDays) {
        DOM.toolbarCustomDays.classList.remove('hidden');
        DOM.toolbarCustomDays.value = state.settings.customDuration;
      }
      if (DOM.settingsCustomDays) {
        DOM.settingsCustomDays.classList.remove('hidden');
        DOM.settingsCustomDays.value = state.settings.customDuration;
      }
      if (DOM.sidebarCustomDays) {
        DOM.sidebarCustomDays.classList.remove('hidden');
        DOM.sidebarCustomDays.value = state.settings.customDuration;
      }
    } else {
      if (DOM.toolbarCustomDays) DOM.toolbarCustomDays.classList.add('hidden');
      if (DOM.settingsCustomDays) DOM.settingsCustomDays.classList.add('hidden');
      if (DOM.sidebarCustomDays) DOM.sidebarCustomDays.classList.add('hidden');
    }

    // Rerender
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
  }

  if (DOM.toolbarDurationSelect) {
    DOM.toolbarDurationSelect.addEventListener('change', (e) => {
      updateViewDuration(e.target.value, DOM.toolbarCustomDays ? DOM.toolbarCustomDays.value : undefined);
    });
  }
  if (DOM.toolbarCustomDays) {
    DOM.toolbarCustomDays.addEventListener('input', (e) => {
      updateViewDuration('custom', e.target.value);
    });
  }
  if (DOM.settingsDurationSelect) {
    DOM.settingsDurationSelect.addEventListener('change', (e) => {
      updateViewDuration(e.target.value, DOM.settingsCustomDays ? DOM.settingsCustomDays.value : undefined);
    });
  }
  if (DOM.settingsCustomDays) {
    DOM.settingsCustomDays.addEventListener('input', (e) => {
      updateViewDuration('custom', e.target.value);
    });
  }

  // Support scrolling (mouse wheel) directly on custom days input elements to increment/decrement days
  [DOM.toolbarCustomDays, DOM.settingsCustomDays, DOM.sidebarCustomDays].forEach(inputEl => {
    if (inputEl) {
      inputEl.addEventListener('wheel', (e) => {
        e.preventDefault();
        let val = parseInt(inputEl.value, 10);
        if (isNaN(val)) val = 21;
        if (e.deltaY < 0) {
          val = Math.min(56, val + 1);
        } else {
          val = Math.max(7, val - 1);
        }
        inputEl.value = val;
        updateViewDuration('custom', val);
      });
    }
  });

  // --- FlowCal Search Logic ---
  if (DOM.searchToggleBtn) {
    DOM.searchToggleBtn.addEventListener('click', () => {
      if (DOM.searchBarRow) {
        const isHidden = DOM.searchBarRow.classList.contains('hidden');
        if (isHidden) {
          DOM.searchBarRow.classList.remove('hidden');
          if (DOM.searchInput) {
            DOM.searchInput.value = '';
            DOM.searchInput.focus();
          }
        } else {
          DOM.searchBarRow.classList.add('hidden');
          state.searchQuery = '';
          if (DOM.searchInput) DOM.searchInput.value = '';
          renderCalendar(DOM.activeGrid, state.pivotDate);
          renderSelectedDayEvents();
        }
      }
    });
  }

  if (DOM.searchInput) {
    DOM.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCalendar(DOM.activeGrid, state.pivotDate);
      renderSelectedDayEvents();
    });
  }

  if (DOM.clearSearchBtn) {
    DOM.clearSearchBtn.addEventListener('click', () => {
      if (DOM.searchInput) {
        if (DOM.searchInput.value === '') {
          // If already empty, close search
          if (DOM.searchBarRow) DOM.searchBarRow.classList.add('hidden');
          state.searchQuery = '';
          renderCalendar(DOM.activeGrid, state.pivotDate);
          renderSelectedDayEvents();
        } else {
          DOM.searchInput.value = '';
          DOM.searchInput.focus();
          state.searchQuery = '';
          renderCalendar(DOM.activeGrid, state.pivotDate);
          renderSelectedDayEvents();
        }
      }
    });
  }
}

// ==========================================================================
// New Responsive Desktop / Tablet / Mobile Integration Functions
// ==========================================================================

// --- Toggle Sidebar and Dialogs ---
function closeAllModals() {
  closeBackdrop();
  if (DOM.eventFormSheet) DOM.eventFormSheet.classList.remove('open');
  if (DOM.eventDetailModal) DOM.eventDetailModal.classList.remove('open');
  if (DOM.settingsSheet) DOM.settingsSheet.classList.remove('open');
  if (DOM.shortcutsModal) DOM.shortcutsModal.classList.remove('open');
  if (DOM.loginSheet) DOM.loginSheet.classList.remove('open');
  if (DOM.profilePopover) DOM.profilePopover.classList.add('hidden');
  if (DOM.sidebar) DOM.sidebar.classList.remove('open');
  
  // Reset scroll
  window.scrollTo(0, 0);
  document.body.scrollTop = 0;
}

function openShortcutsModal() {
  closeAllModals();
  openBackdrop();
  if (DOM.shortcutsModal) {
    DOM.shortcutsModal.classList.add('open');
  }
}

// --- Responsive settings sheet content movement ---
function syncSettingsContainer() {
  const settingsSheet = document.getElementById('settings-sheet');
  const mobileContainer = document.getElementById('mobile-settings-container');
  if (!settingsSheet) return;
  const settingsContent = settingsSheet.querySelector('.sheet-content');
  if (!settingsContent) return;

  if (window.innerWidth < 768) {
    if (mobileContainer && !mobileContainer.contains(settingsContent)) {
      mobileContainer.appendChild(settingsContent);
    }
  } else {
    if (!settingsSheet.contains(settingsContent)) {
      settingsSheet.appendChild(settingsContent);
    }
  }
}

// --- Mobile Tab Switching Tab Navigation ---
function switchMobileTab(tab) {
  state.currentMobileTab = tab;
  
  if (DOM.bottomNavBtns) {
    DOM.bottomNavBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === tab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  
  const mainHeader = document.querySelector('.app-main-container .app-header');
  const weekdaysBar = DOM.weekdaysBar;
  const calendarViewport = DOM.calendarViewport;
  const mobileEvents = DOM.mobileEventsPanel;
  const fab = DOM.addEventBtn;
  
  if (tab === 'calendar') {
    if (mainHeader) mainHeader.classList.remove('hidden');
    if (weekdaysBar) weekdaysBar.classList.remove('hidden');
    if (calendarViewport) calendarViewport.classList.remove('hidden');
    if (mobileEvents) mobileEvents.classList.remove('hidden');
    if (DOM.mobileScheduleTab) DOM.mobileScheduleTab.classList.add('hidden');
    if (DOM.mobileSettingsTab) DOM.mobileSettingsTab.classList.add('hidden');
    if (fab) fab.classList.remove('hidden');
  } else if (tab === 'schedule') {
    if (mainHeader) mainHeader.classList.add('hidden');
    if (weekdaysBar) weekdaysBar.classList.add('hidden');
    if (calendarViewport) calendarViewport.classList.add('hidden');
    if (mobileEvents) mobileEvents.classList.add('hidden');
    if (DOM.mobileScheduleTab) DOM.mobileScheduleTab.classList.remove('hidden');
    if (DOM.mobileSettingsTab) DOM.mobileSettingsTab.classList.add('hidden');
    if (fab) fab.classList.add('hidden');
    renderRightPanelLists();
  } else if (tab === 'settings') {
    if (mainHeader) mainHeader.classList.add('hidden');
    if (weekdaysBar) weekdaysBar.classList.add('hidden');
    if (calendarViewport) calendarViewport.classList.add('hidden');
    if (mobileEvents) mobileEvents.classList.add('hidden');
    if (DOM.mobileScheduleTab) DOM.mobileScheduleTab.classList.add('hidden');
    if (DOM.mobileSettingsTab) DOM.mobileSettingsTab.classList.remove('hidden');
    if (fab) fab.classList.add('hidden');
  }
}

// --- Custom Premium Hover Tooltip Rendering ---
function showTooltip(e, eventObj) {
  if (!DOM.calendarTooltip) return;
  
  DOM.calendarTooltip.innerHTML = `
    <div class="tooltip-title">${escapeHTML(eventObj.title)}</div>
    <div class="tooltip-row">
      <span class="tooltip-cat" style="background-color: ${state.settings.colors[eventObj.category] || `var(--${eventObj.category}-color)`};">${categoryName(eventObj.category)}</span>
      <span class="tooltip-time">${eventObj.allDay ? t('allDay') : format12HourTime(eventObj.time)}</span>
    </div>
    ${eventObj.notes ? `<div class="tooltip-notes">${escapeHTML(eventObj.notes)}</div>` : ''}
  `;
  DOM.calendarTooltip.classList.add('visible');
  moveTooltip(e);
}

function moveTooltip(e) {
  if (!DOM.calendarTooltip) return;
  const tooltipWidth = DOM.calendarTooltip.offsetWidth || 220;
  const tooltipHeight = DOM.calendarTooltip.offsetHeight || 90;
  
  let x = e.clientX + 14;
  let y = e.clientY + 14;
  
  if (x + tooltipWidth > window.innerWidth) {
    x = e.clientX - tooltipWidth - 10;
  }
  if (y + tooltipHeight > window.innerHeight) {
    y = e.clientY - tooltipHeight - 10;
  }
  
  DOM.calendarTooltip.style.left = `${x}px`;
  DOM.calendarTooltip.style.top = `${y}px`;
}

function hideTooltip() {
  if (DOM.calendarTooltip) {
    DOM.calendarTooltip.classList.remove('visible');
  }
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// --- Multi-select Event Logic ---
function toggleEventSelection(eventId) {
  const index = state.selectedEventIds.indexOf(eventId);
  if (index === -1) {
    state.selectedEventIds.push(eventId);
  } else {
    state.selectedEventIds.splice(index, 1);
  }
  updateMultiSelectBar();
  renderCalendar(DOM.activeGrid, state.pivotDate);
}

function clearEventSelection() {
  state.selectedEventIds = [];
  updateMultiSelectBar();
  renderCalendar(DOM.activeGrid, state.pivotDate);
}

function updateMultiSelectBar() {
  if (!DOM.multiSelectBar) return;
  const count = state.selectedEventIds.length;
  if (count > 0) {
    DOM.multiSelectBar.classList.remove('hidden');
    if (DOM.multiSelectCount) {
      DOM.multiSelectCount.textContent = `${count} ${count === 1 ? 'event' : 'events'} selected`;
    }
  } else {
    DOM.multiSelectBar.classList.add('hidden');
  }
}

function deleteSelectedEvents() {
  if (state.selectedEventIds.length === 0) return;
  if (confirm(t('confirmDelete'))) {
    state.events = state.events.filter(evt => !state.selectedEventIds.includes(evt.id));
    saveDatabase();
    clearEventSelection();
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
    renderRightPanelLists();
  }
}

// --- Drag and Drop event move logic ---
function moveEventToDate(eventId, targetDateStr) {
  const eventIdx = state.events.findIndex(evt => evt.id === eventId);
  if (eventIdx !== -1) {
    state.events[eventIdx].date = targetDateStr;
    saveDatabase();
    renderCalendar(DOM.activeGrid, state.pivotDate);
    renderSelectedDayEvents();
    renderRightPanelLists();
  }
}

// --- Render Right Panel Events (Desktop/Tablet) & Mobile Schedule List ---
function renderRightPanelLists() {
  const todayStr = formatDateString(new Date());
  
  // 1. Today's Events
  const todayEvents = getEventsForDate(todayStr);
  if (DOM.rightTodayEvents) {
    DOM.rightTodayEvents.innerHTML = '';
    if (todayEvents.length === 0) {
      DOM.rightTodayEvents.innerHTML = `<div class="empty-events-placeholder" style="padding: 20px 0;"><h4>${t('noEventsTitle')}</h4></div>`;
    } else {
      todayEvents.forEach(evt => {
        DOM.rightTodayEvents.appendChild(createPanelEventCard(evt));
      });
    }
  }
  
  // 2. Upcoming Events (Next 7 days, excluding today)
  const tomorrow = addDays(normalizeToMidnight(new Date()), 1);
  const nextWeekEnd = addDays(normalizeToMidnight(new Date()), 8);
  
  const upcomingEvents = state.events.filter(evt => {
    const d = normalizeToMidnight(new Date(evt.date));
    return d >= tomorrow && d < nextWeekEnd;
  }).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  
  if (DOM.rightUpcomingEvents) {
    DOM.rightUpcomingEvents.innerHTML = '';
    if (upcomingEvents.length === 0) {
      DOM.rightUpcomingEvents.innerHTML = `<div class="empty-events-placeholder" style="padding: 20px 0;"><h4>${t('noEventsTitle')}</h4></div>`;
    } else {
      upcomingEvents.forEach(evt => {
        DOM.rightUpcomingEvents.appendChild(createPanelEventCard(evt));
      });
    }
  }
  
  // Sync to Mobile Schedule List as well (show next 14 days of events for mobile view scrolling)
  const mobileUpcomingEvents = state.events.filter(evt => {
    const d = normalizeToMidnight(new Date(evt.date));
    return d >= normalizeToMidnight(new Date());
  }).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  if (DOM.mobileUpcomingList) {
    DOM.mobileUpcomingList.innerHTML = '';
    if (mobileUpcomingEvents.length === 0) {
      DOM.mobileUpcomingList.innerHTML = `<div class="empty-events-placeholder"><h4>${t('noEventsTitle')}</h4></div>`;
    } else {
      mobileUpcomingEvents.forEach(evt => {
        DOM.mobileUpcomingList.appendChild(createPanelEventCard(evt));
      });
    }
  }
  
  // 3. D-Day Reminders (upcoming events next 30 days, showing D-Day countdown)
  const future30Days = addDays(normalizeToMidnight(new Date()), 31);
  const ddayEvents = state.events.filter(evt => {
    const d = normalizeToMidnight(new Date(evt.date));
    return d >= normalizeToMidnight(new Date()) && d < future30Days;
  }).sort((a, b) => a.date.localeCompare(b.date));
  
  const todayMidnight = normalizeToMidnight(new Date());
  
  const renderDDayList = (containerElement) => {
    if (!containerElement) return;
    containerElement.innerHTML = '';
    if (ddayEvents.length === 0) {
      containerElement.innerHTML = `<div class="empty-events-placeholder" style="padding: 10px 0;"><h4>No countdowns</h4></div>`;
    } else {
      ddayEvents.forEach(evt => {
        const item = document.createElement('div');
        item.className = 'right-dday-item';
        item.style.setProperty('--c-color', state.settings.colors[evt.category] || `var(--${evt.category}-color)`);
        
        const textWrapper = document.createElement('div');
        textWrapper.className = 'right-dday-title-wrapper';
        
        const titleSpan = document.createElement('span');
        titleSpan.className = 'right-dday-title';
        titleSpan.textContent = evt.title;
        textWrapper.appendChild(titleSpan);
        
        const diffTime = normalizeToMidnight(new Date(evt.date)).getTime() - todayMidnight.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        const badge = document.createElement('span');
        badge.className = 'right-dday-badge';
        
        if (diffDays === 0) {
          badge.textContent = 'D-Day';
          badge.classList.add('today');
        } else if (diffDays <= 2) {
          badge.textContent = `D-${diffDays}`;
          badge.classList.add('urgent');
        } else {
          badge.textContent = `D-${diffDays}`;
          badge.classList.add('future');
        }
        
        item.appendChild(textWrapper);
        item.appendChild(badge);
        
        item.addEventListener('click', () => {
          openEventDetails(evt);
        });
        
        containerElement.appendChild(item);
      });
    }
  };
  
  renderDDayList(DOM.rightDDayReminders);
  renderDDayList(DOM.mobileDDayList);
}

function createPanelEventCard(evt) {
  const card = document.createElement('div');
  card.className = `event-item-card cat-${evt.category}`;
  card.style.borderLeftColor = state.settings.colors[evt.category] || `var(--${evt.category}-color)`;
  
  const timeContainer = document.createElement('div');
  timeContainer.className = 'event-item-time';
  
  const timeStart = document.createElement('span');
  timeStart.className = 'time-start';
  
  const timeType = document.createElement('span');
  timeType.className = 'time-type';
  
  if (evt.allDay) {
    timeStart.textContent = t('allDay');
    timeType.textContent = t('fullDay');
  } else {
    timeStart.textContent = format12HourTime(evt.time);
    timeType.textContent = t('timeLabel');
  }
  
  timeContainer.appendChild(timeStart);
  timeContainer.appendChild(timeType);
  card.appendChild(timeContainer);
  
  const infoContainer = document.createElement('div');
  infoContainer.className = 'event-item-info';
  
  const titleEl = document.createElement('span');
  titleEl.className = 'event-item-title';
  titleEl.textContent = evt.title;
  
  const notesEl = document.createElement('span');
  notesEl.className = 'event-item-notes';
  notesEl.textContent = `${formatHumanDate(evt.date)}${evt.notes ? ` • ${evt.notes}` : ''}`;
  
  infoContainer.appendChild(titleEl);
  infoContainer.appendChild(notesEl);
  card.appendChild(infoContainer);
  
  card.addEventListener('click', () => {
    openEventDetails(evt);
  });
  
  return card;
}

// ==========================================================================
// Authentication Support Functions
// ==========================================================================

function initGoogleSignIn() {
  if (typeof google === 'undefined' || !google.accounts) {
    setTimeout(initGoogleSignIn, 500);
    return;
  }
  
  const clientId = state.settings.googleClientId || '196440398157-iqeob0hjfco3tjp77icq0vcr4nbrr7iq.apps.googleusercontent.com';
  
  try {
    google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true
    });
    
    const container = document.getElementById('google-signin-btn-container');
    if (container) {
      container.innerHTML = '';
      google.accounts.id.renderButton(
        container,
        { theme: state.settings.theme === 'dark' ? 'filled_black' : 'outline', size: 'large', width: 320 }
      );
    }
  } catch (err) {
    console.error('Error initializing Google Identity Services:', err);
  }
}

function handleCredentialResponse(response) {
  if (!response || !response.credential) {
    console.error('Google credentials response was empty');
    return;
  }
  
  const payload = decodeJwt(response.credential);
  if (payload) {
    const userProfile = {
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
      uid: payload.sub
    };
    handleLoginSuccess(userProfile);
  } else {
    alert('Failed to parse Google credentials token');
  }
}

function decodeJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window.atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Error decoding JWT token:', e);
    return null;
  }
}

async function handleLoginSuccess(userProfile) {
  state.user = userProfile;
  localStorage.setItem('flowcal_logged_in_user', JSON.stringify(userProfile));
  
  // Load preferences specific to this user
  const userSettingsKey = `flowcal_settings_${userProfile.email}`;
  const savedUserSettings = localStorage.getItem(userSettingsKey);
  if (savedUserSettings) {
    try {
      state.settings = { ...state.settings, ...JSON.parse(savedUserSettings) };
    } catch (e) {
      console.error('Error parsing user settings:', e);
    }
  } else {
    saveSettings();
  }
  
  // Load database specific to this user
  const userEventsKey = `flowcal_events_${userProfile.email}`;
  const savedUserEvents = localStorage.getItem(userEventsKey);
  if (savedUserEvents) {
    try {
      state.events = JSON.parse(savedUserEvents);
    } catch (e) {
      console.error('Error parsing user events:', e);
      state.events = [];
    }
  } else {
    saveDatabase();
  }
  
  // Apply settings UI updates
  document.documentElement.setAttribute('data-theme', state.settings.theme);
  applyLanguage();
  syncSettingsUI();
  
  // Update Profile UI
  updateProfileUI();
  
  closeAllModals();
  
  // Trigger cloud sync
  if (state.settings.syncEnabled) {
    await CloudSyncManager.sync(state.user);
  }
  
  // Refresh Calendar
  renderWeekdays();
  renderCalendar(DOM.activeGrid, state.pivotDate);
  renderSelectedDayEvents();
  renderRightPanelLists();
}

function handleLogout() {
  state.user = null;
  localStorage.removeItem('flowcal_logged_in_user');
  
  // Revert back to guest state
  initSettings();
  initDatabase();
  
  // Re-apply guest settings UI
  document.documentElement.setAttribute('data-theme', state.settings.theme);
  applyLanguage();
  syncSettingsUI();
  
  // Update Profile UI
  updateProfileUI();
  
  closeAllModals();
  
  // Refresh Calendar
  renderWeekdays();
  renderCalendar(DOM.activeGrid, state.pivotDate);
  renderSelectedDayEvents();
  renderRightPanelLists();
}

function handleDemoLogin() {
  const demoProfile = {
    name: 'Jane Doe (Demo)',
    email: 'demo_user@flowcal.app',
    picture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    uid: 'demo_123456789'
  };
  handleLoginSuccess(demoProfile);
}

function updateProfileUI() {
  if (state.user) {
    if (DOM.userAvatar) {
      DOM.userAvatar.src = state.user.picture || '';
      DOM.userAvatar.classList.remove('hidden');
    }
    if (DOM.userPlaceholderIcon) {
      DOM.userPlaceholderIcon.classList.add('hidden');
    }
    
    if (DOM.popoverAvatar) DOM.popoverAvatar.src = state.user.picture || '';
    if (DOM.popoverName) DOM.popoverName.textContent = state.user.name || 'User';
    if (DOM.popoverEmail) DOM.popoverEmail.textContent = state.user.email || '';
    
    CloudSyncManager.updateStatus(state.settings.syncEnabled ? 'success' : 'offline');
  } else {
    if (DOM.userAvatar) {
      DOM.userAvatar.src = '';
      DOM.userAvatar.classList.add('hidden');
    }
    if (DOM.userPlaceholderIcon) {
      DOM.userPlaceholderIcon.classList.remove('hidden');
    }
    
    if (DOM.popoverAvatar) DOM.popoverAvatar.src = '';
    if (DOM.popoverName) DOM.popoverName.textContent = 'Guest';
    if (DOM.popoverEmail) DOM.popoverEmail.textContent = '';
    
    CloudSyncManager.updateStatus('offline');
  }
}

function syncSettingsUI() {
  if (DOM.syncCheckbox) {
    DOM.syncCheckbox.checked = state.settings.syncEnabled || false;
  }
  if (DOM.clientIdInput) {
    DOM.clientIdInput.value = state.settings.googleClientId || '';
  }
}

// ==========================================================================
// Cloud Synchronization Manager (Architecture Setup)
// ==========================================================================

const CloudSyncManager = {
  lastSyncTime: null,
  
  async sync(user) {
    if (!user || !state.settings.syncEnabled) return;
    
    console.log('Initiating sync for user:', user.email);
    this.updateStatus('syncing');
    
    try {
      // Mock network latency for sync animation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Save data under user email in localStorage simulating cloud backups
      const localEvents = localStorage.getItem(`flowcal_events_${user.email}`);
      const localSettings = localStorage.getItem(`flowcal_settings_${user.email}`);
      
      localStorage.setItem(`flowcal_cloud_events_${user.email}`, localEvents);
      localStorage.setItem(`flowcal_cloud_settings_${user.email}`, localSettings);
      
      this.lastSyncTime = new Date().toISOString();
      localStorage.setItem(`flowcal_last_sync_${user.email}`, this.lastSyncTime);
      
      this.updateStatus('success');
      console.log('Sync completed successfully');
    } catch (error) {
      console.error('Sync failed:', error);
      this.updateStatus('error');
    }
  },
  
  async pull(user) {
    if (!user) return null;
    
    try {
      const cloudEvents = localStorage.getItem(`flowcal_cloud_events_${user.email}`);
      const cloudSettings = localStorage.getItem(`flowcal_cloud_settings_${user.email}`);
      
      if (cloudEvents) {
        return {
          events: JSON.parse(cloudEvents),
          settings: cloudSettings ? JSON.parse(cloudSettings) : null
        };
      }
    } catch (e) {
      console.error('Error pulling cloud data:', e);
    }
    return null;
  },
  
  updateStatus(status) {
    const indicator = document.querySelector('.sync-status-indicator');
    const text = document.getElementById('sync-status-text');
    if (!indicator || !text) return;
    
    indicator.className = 'sync-status-indicator ' + status;
    
    const lang = state.settings.language === 'auto' ? getEffectiveLanguage() : state.settings.language;
    if (status === 'syncing') {
      text.textContent = lang === 'ko' ? '클라우드 동기화 중...' : 'Syncing with cloud...';
    } else if (status === 'success') {
      text.textContent = lang === 'ko' ? '동기화 완료' : 'Cloud Sync Synced';
    } else if (status === 'error') {
      text.textContent = lang === 'ko' ? '동기화 오류' : 'Sync error';
    } else {
      text.textContent = lang === 'ko' ? '로컬 모드 (동기화 비활성)' : 'Local Mode (Sync off)';
    }
  }
};

