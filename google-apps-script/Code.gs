const SHEET_DASHBOARD = "숙제체크현황";
const SHEET_DATA = "앱데이터";

const LESSONS_META = [
  { id: "lesson-1", number: 1, title: "Where Are You From? (출신과 인사)", prefix: "l1-", total: 12 },
  { id: "lesson-2", number: 2, title: "What Do You Do on Weekends? (주말과 일과)", prefix: "l2-", total: 12 },
  { id: "lesson-3", number: 3, title: "May I Sit Here? (허락과 부탁)", prefix: "l3-", total: 12 },
  { id: "lesson-4", number: 4, title: "Whose Umbrella Is This? (물건의 주인)", prefix: "l4-", total: 12 },
  { id: "lesson-5", number: 5, title: "I'd Like Fried Rice (음식 주문과 권하기)", prefix: "l5-", total: 12 },
  { id: "lesson-6", number: 6, title: "What Did You Do Yesterday? (어제 한 일·과거)", prefix: "l6-", total: 12 }
];

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function emptyState() {
  return {
    homeworkChecks: {},
    masteredIds: [],
    reviewIds: [],
    quizPassedUnits: [],
    updatedAt: null
  };
}

function normalizeState(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== "object") return base;

  const homeworkChecks = {};
  if (raw.homeworkChecks && typeof raw.homeworkChecks === "object") {
    Object.keys(raw.homeworkChecks).forEach(function (lessonId) {
      const entry = raw.homeworkChecks[lessonId];
      if (entry && typeof entry === "object") {
        homeworkChecks[lessonId] = {
          checked: Boolean(entry.checked),
          checkedAt: typeof entry.checkedAt === "string" ? entry.checkedAt : null,
          by: typeof entry.by === "string" ? entry.by : "직접 체크"
        };
      }
    });
  }

  const masteredSet = {};
  const masteredIds = [];
  if (Array.isArray(raw.masteredIds)) {
    raw.masteredIds.forEach(function (id) {
      if (typeof id === "string" && id && !masteredSet[id]) {
        masteredSet[id] = true;
        masteredIds.push(id);
      }
    });
  }

  const reviewSet = {};
  const reviewIds = [];
  if (Array.isArray(raw.reviewIds)) {
    raw.reviewIds.forEach(function (id) {
      if (typeof id === "string" && id && !masteredSet[id] && !reviewSet[id]) {
        reviewSet[id] = true;
        reviewIds.push(id);
      }
    });
  }

  const quizSet = {};
  const quizPassedUnits = [];
  if (Array.isArray(raw.quizPassedUnits)) {
    raw.quizPassedUnits.forEach(function (id) {
      if (typeof id === "string" && id && !quizSet[id]) {
        quizSet[id] = true;
        quizPassedUnits.push(id);
      }
    });
  }

  return {
    homeworkChecks: homeworkChecks,
    masteredIds: masteredIds,
    reviewIds: reviewIds,
    quizPassedUnits: quizPassedUnits,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null
  };
}

function getOrCreateSheet(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function readState(ss) {
  const dataSheet = getOrCreateSheet(ss, SHEET_DATA);
  const raw = dataSheet.getRange("A1").getValue();
  if (!raw) {
    return emptyState();
  }
  try {
    return normalizeState(JSON.parse(String(raw)));
  } catch (err) {
    return emptyState();
  }
}

function formatKst(isoString) {
  if (!isoString) return "-";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "-";
  return Utilities.formatDate(date, "Asia/Seoul", "yyyy-MM-dd HH:mm");
}

function writeState(ss, nextState) {
  const dataSheet = getOrCreateSheet(ss, SHEET_DATA);
  dataSheet.getRange("A1").setValue(JSON.stringify(nextState));

  const dashSheet = getOrCreateSheet(ss, SHEET_DASHBOARD);
  const headers = [
    "단원",
    "단원명",
    "숙제 확인 체크",
    "체크 방법",
    "외운 카드",
    "퀴즈 도장",
    "마지막 업데이트"
  ];

  const rows = [headers];
  LESSONS_META.forEach(function (lesson) {
    const check = nextState.homeworkChecks[lesson.id];
    const isChecked = Boolean(check && check.checked);
    const masteredCount = nextState.masteredIds.filter(function (id) {
      return id.indexOf(lesson.prefix) === 0;
    }).length;
    const isQuizPassed = nextState.quizPassedUnits.indexOf(lesson.id) !== -1;

    rows.push([
      "Lesson " + lesson.number,
      lesson.title,
      isChecked ? "✅ 완료" : "⬜ 미완료",
      isChecked ? (check.by || "직접 체크") : "-",
      masteredCount + " / " + lesson.total,
      isQuizPassed ? "🏅 통과" : "-",
      isChecked && check.checkedAt ? formatKst(check.checkedAt) : "-"
    ]);
  });

  dashSheet.clearContents();
  dashSheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  dashSheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  dashSheet.setFrozenRows(1);
}

function isStateEmpty(st) {
  const hasChecks = Object.keys(st.homeworkChecks).some(function (k) {
    return st.homeworkChecks[k] && st.homeworkChecks[k].checked;
  });
  return (
    !hasChecks &&
    st.masteredIds.length === 0 &&
    st.reviewIds.length === 0 &&
    st.quizPassedUnits.length === 0
  );
}

function mergeStates(remote, incoming) {
  const next = normalizeState(remote);
  const inc = normalizeState(incoming);

  Object.keys(inc.homeworkChecks).forEach(function (lessonId) {
    const incEntry = inc.homeworkChecks[lessonId];
    const remEntry = next.homeworkChecks[lessonId];
    if (incEntry && incEntry.checked && (!remEntry || !remEntry.checked)) {
      next.homeworkChecks[lessonId] = incEntry;
    }
  });

  inc.masteredIds.forEach(function (id) {
    if (next.masteredIds.indexOf(id) === -1) {
      next.masteredIds.push(id);
    }
    const revIdx = next.reviewIds.indexOf(id);
    if (revIdx !== -1) {
      next.reviewIds.splice(revIdx, 1);
    }
  });

  inc.reviewIds.forEach(function (id) {
    if (next.masteredIds.indexOf(id) === -1 && next.reviewIds.indexOf(id) === -1) {
      next.reviewIds.push(id);
    }
  });

  inc.quizPassedUnits.forEach(function (lessonId) {
    if (next.quizPassedUnits.indexOf(lessonId) === -1) {
      next.quizPassedUnits.push(lessonId);
    }
  });

  return next;
}

function applyMutation(current, body) {
  const next = normalizeState(current);
  const nowIso = new Date().toISOString();
  const action = body && body.action;
  const payload = (body && body.payload) || {};

  if (action === "toggleHomeworkCheck") {
    const lessonId = payload.lessonId;
    if (lessonId) {
      if (payload.checked) {
        next.homeworkChecks[lessonId] = {
          checked: true,
          checkedAt: nowIso,
          by: payload.by || "직접 체크"
        };
      } else {
        delete next.homeworkChecks[lessonId];
      }
    }
  } else if (action === "setCardStatus") {
    const itemId = payload.itemId;
    const status = payload.status;
    if (itemId) {
      next.masteredIds = next.masteredIds.filter(function (id) { return id !== itemId; });
      next.reviewIds = next.reviewIds.filter(function (id) { return id !== itemId; });
      if (status === "mastered") {
        next.masteredIds.push(itemId);
      } else if (status === "review") {
        next.reviewIds.push(itemId);
      }
    }
  } else if (action === "markQuizPassed") {
    const lessonId = payload.lessonId;
    if (lessonId) {
      if (next.quizPassedUnits.indexOf(lessonId) === -1) {
        next.quizPassedUnits.push(lessonId);
      }
      if (payload.autoCheckHomework !== false) {
        const existing = next.homeworkChecks[lessonId];
        if (!existing || !existing.checked) {
          next.homeworkChecks[lessonId] = {
            checked: true,
            checkedAt: nowIso,
            by: "퀴즈 통과"
          };
        }
      }
    }
  } else if (action === "resetUnit") {
    const lessonId = payload.lessonId;
    const itemIds = Array.isArray(payload.itemIds) ? payload.itemIds : [];
    if (lessonId) {
      delete next.homeworkChecks[lessonId];
      next.quizPassedUnits = next.quizPassedUnits.filter(function (id) { return id !== lessonId; });
    }
    if (itemIds.length > 0) {
      next.masteredIds = next.masteredIds.filter(function (id) { return itemIds.indexOf(id) === -1; });
      next.reviewIds = next.reviewIds.filter(function (id) { return itemIds.indexOf(id) === -1; });
    }
  } else if (action === "syncMerge") {
    if (isStateEmpty(next)) {
      const merged = mergeStates(next, payload);
      merged.updatedAt = nowIso;
      return merged;
    }
  }

  next.updatedAt = nowIso;
  return next;
}

function doGet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const state = readState(ss);
    return jsonOutput({ ok: true, state: state });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const rawText = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const body = JSON.parse(rawText);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const current = readState(ss);
    const updated = applyMutation(current, body);
    writeState(ss, updated);
    return jsonOutput({ ok: true, state: updated });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
