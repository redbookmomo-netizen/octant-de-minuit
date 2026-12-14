(() => {
  'use strict';

  /* =========================================================================
     1. PRE-ENCRYPTED AES-256-GCM VAULT (0% Sensitive Plaintext in Source)
     ========================================================================= */
  const BUILTIN_VAULT = {
    alg: 'AES-256-GCM',
    kdf: 'PBKDF2-SHA256',
    iter: 150000,
    salt: 'Pn7W1j8ucGsDMhrT6Jzs7Q==',
    iv: 'O9AohqGkF/jVXKcK',
    ct: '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'
  };

  const STORAGE_KEYS = {
    CUSTOM_VAULT: 'octant_encrypted_vault_v1',
    SESSION_KEY: 'octant_remember_key_v1',
    SOUND_PREF: 'octant_sound_enabled_v1',
    KBD_HINT: 'octant_numeric_hint_v1'
  };

  /* =========================================================================
     2. WEB CRYPTO ENGINE (PBKDF2-SHA256 + AES-256-GCM)
     ========================================================================= */
  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  function bytesToB64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }

  async function deriveAesKey(passcode, saltBytes, iterations) {
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey(
      'raw',
      enc.encode(passcode),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: saltBytes,
        iterations: iterations || 150000,
        hash: 'SHA-256'
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  }

  async function decryptBundleWithKey(bundle, aesKey) {
    const ivBytes = b64ToBytes(bundle.iv);
    const ctBytes = b64ToBytes(bundle.ct);
    const plainBuf = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: ivBytes },
      aesKey,
      ctBytes
    );
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  async function encryptPayloadWithKey(dataObj, aesKey, saltB64, iterCount) {
    const ivBytes = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(JSON.stringify(dataObj));
    const cipherBuf = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: ivBytes },
      aesKey,
      encoded
    );
    return {
      alg: 'AES-256-GCM',
      kdf: 'PBKDF2-SHA256',
      iter: iterCount || 150000,
      salt: saltB64,
      iv: bytesToB64(ivBytes),
      ct: bytesToB64(new Uint8Array(cipherBuf))
    };
  }

  async function exportRawKeyB64(aesKey) {
    const raw = await crypto.subtle.exportKey('raw', aesKey);
    return bytesToB64(new Uint8Array(raw));
  }

  async function importRawKeyB64(b64) {
    const raw = b64ToBytes(b64);
    return crypto.subtle.importKey(
      'raw',
      raw,
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  }

  function getActiveStoredBundle() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_VAULT);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.salt && parsed.iv && parsed.ct) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to builtin
    }
    return BUILTIN_VAULT;
  }

  /* =========================================================================
     3. MECHANICAL WATCHMAKER ESCAPEMENT AUDIO SYNTHESIZER
     ========================================================================= */
  let audioCtx = null;
  let soundEnabled = localStorage.getItem(STORAGE_KEYS.SOUND_PREF) !== '0';

  function ensureAudioContext() {
    if (!soundEnabled) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playEscapementTick(speedFactor) {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const clamped = Math.min(1, Math.max(0.22, speedFactor));

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1280 + clamped * 420, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.013);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055 + clamped * 0.075, now + 0.0015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.015);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.017);
  }

  function playSettleChime() {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [1174.66, 1760.0]; // D6 -> A6 warm golden fifth
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.075, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.36);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  function triggerMicroHaptic(ms) {
    if (navigator.vibrate) {
      try {
        navigator.vibrate(ms || 8);
      } catch (_) {}
    }
  }

  /* =========================================================================
     4. APPLICATION IN-MEMORY STATE (Cleared on Lock)
     ========================================================================= */
  let activeCryptoKey = null;
  let activeSaltB64 = null;
  let activeIterations = 150000;
  let vaultData = null; // Decrypted { version, meta, dimensions, state }

  let activeDimIndex = 0;
  let selections = []; // Selected item index per dimension
  let locks = [];      // Boolean lock per dimension

  // Wheel physics state
  const wheel = {
    angle: 0,
    omega: 0,
    spinning: false,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragTotalMove: 0,
    lastTouchAngle: 0,
    lastTouchTime: 0,
    velocitySamples: [],
    pointerDeflection: 0, // radians
    pointerVelocity: 0,
    lastSectorIndex: 0,
    rafId: null,
    lastFrameTs: 0,
    easeAnim: null,       // { from, to, startTs, duration }
    onSpinComplete: null
  };

  let grandSlamTimers = [];
  let toastTimer = null;

  /* =========================================================================
     5. DOM REFERENCES
     ========================================================================= */
  const el = {
    lockScreen: document.getElementById('lockScreen'),
    lockCard: document.getElementById('lockCard'),
    unlockForm: document.getElementById('unlockForm'),
    passcodeInput: document.getElementById('passcodeInput'),
    toggleKbdModeBtn: document.getElementById('toggleKbdModeBtn'),
    rememberCheckbox: document.getElementById('rememberUnlockCheckbox'),
    unlockSubmitBtn: document.getElementById('unlockSubmitBtn'),
    unlockErrorMsg: document.getElementById('unlockErrorMsg'),

    appShell: document.getElementById('appShell'),
    brandEyebrow: document.getElementById('brandEyebrow'),
    appMainTitle: document.getElementById('appMainTitle'),
    brandSubtitle: document.getElementById('brandSubtitle'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    passcodeSettingsBtn: document.getElementById('passcodeSettingsBtn'),
    lockNowBtn: document.getElementById('lockNowBtn'),

    dimTabsGrid: document.getElementById('dimTabsGrid'),
    wheelStageCard: document.getElementById('wheelStageCard'),
    wheelActiveDimLabel: document.getElementById('wheelActiveDimLabel'),
    wheelCenterHintLabel: document.getElementById('wheelCenterHintLabel'),
    wheelCanvasWrap: document.getElementById('wheelCanvasWrap'),
    canvas: document.getElementById('rouletteCanvas'),
    pointerReadoutPrefix: document.getElementById('pointerReadoutPrefix'),
    pointerLockStateTag: document.getElementById('pointerLockStateTag'),
    pointerReadoutText: document.getElementById('pointerReadoutText'),

    grandSlamBtn: document.getElementById('grandSlamBtn'),
    grandSlamMainText: document.getElementById('grandSlamMainText'),
    grandSlamSubText: document.getElementById('grandSlamSubText'),

    matrixSectionTitle: document.getElementById('matrixSectionTitle'),
    matrixSectionHint: document.getElementById('matrixSectionHint'),
    cardsMatrixContainer: document.getElementById('cardsMatrixContainer'),

    ticketEyebrow: document.getElementById('ticketEyebrow'),
    ticketTitle: document.getElementById('ticketTitle'),
    ticketPair: document.getElementById('ticketPair'),
    ticketRowsList: document.getElementById('ticketRowsList'),
    ticketNoteInput: document.getElementById('ticketNoteInput'),
    ticketRedlineBanner: document.getElementById('ticketRedlineBanner'),
    copyTicketBtn: document.getElementById('copyTicketBtn'),
    toggleRawPreviewBtn: document.getElementById('toggleRawPreviewBtn'),
    rawPreviewWrap: document.getElementById('rawPreviewWrap'),
    rawPreviewTextarea: document.getElementById('rawPreviewTextarea'),

    sheetBackdrop: document.getElementById('sheetBackdrop'),
    bottomSheet: document.getElementById('bottomSheet'),
    sheetTitle: document.getElementById('sheetTitle'),
    sheetCloseBtn: document.getElementById('sheetCloseBtn'),
    sheetBody: document.getElementById('sheetBody'),

    toastPill: document.getElementById('toastPill')
  };

  /* =========================================================================
     6. UTILITIES & ENCRYPTED PERSISTENCE
     ========================================================================= */
  function showToast(msg) {
    if (!msg) return;
    el.toastPill.textContent = msg;
    el.toastPill.classList.add('visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toastPill.classList.remove('visible');
    }, 2500);
  }

  function makeWheelSpokeLabel(fullText) {
    const trimmed = (fullText || '').trim();
    const bracketMatch = trimmed.match(/^【([^】]+)】/);
    if (bracketMatch && bracketMatch[1]) {
      return bracketMatch[1].slice(0, 7);
    }
    const clean = trimmed.replace(/[（()）\s／/·—\-:：，,。.!！?？“”"']/g, '');
    return (clean || trimmed).slice(0, 7);
  }

  async function persistEncryptedVault() {
    if (!activeCryptoKey || !vaultData || !activeSaltB64) return;
    vaultData.state = {
      selections: selections.slice(),
      locks: locks.slice()
    };
    try {
      const encrypted = await encryptPayloadWithKey(
        vaultData,
        activeCryptoKey,
        activeSaltB64,
        activeIterations
      );
      localStorage.setItem(STORAGE_KEYS.CUSTOM_VAULT, JSON.stringify(encrypted));
    } catch (_) {
      // Ignore storage quota errors safely
    }
  }

  function normalizeAngle(rad) {
    const twoPi = Math.PI * 2;
    return ((rad % twoPi) + twoPi) % twoPi;
  }

  function getSectorIndexAtPointer(angleRad, itemCount) {
    if (!itemCount || itemCount <= 0) return 0;
    const twoPi = Math.PI * 2;
    const slice = twoPi / itemCount;
    const phi = normalizeAngle(-angleRad + slice / 2);
    return Math.floor(phi / slice) % itemCount;
  }

  function getTargetAngleForSector(sectorIndex, itemCount, currentAngle) {
    if (!itemCount || itemCount <= 0) return 0;
    const twoPi = Math.PI * 2;
    const slice = twoPi / itemCount;
    const desiredMod = normalizeAngle(-sectorIndex * slice);
    const currentMod = normalizeAngle(currentAngle);
    let diff = desiredMod - currentMod;
    if (diff > Math.PI) diff -= twoPi;
    if (diff < -Math.PI) diff += twoPi;
    return currentAngle + diff;
  }

  /* =========================================================================
     7. UNLOCK & LOCK LIFECYCLE
     ========================================================================= */
  function syncKbdModeFromHint() {
    const hint = localStorage.getItem(STORAGE_KEYS.KBD_HINT);
    const isAlpha = hint === 'alpha';
    el.passcodeInput.setAttribute('inputmode', isAlpha ? 'text' : 'numeric');
    el.toggleKbdModeBtn.textContent = isAlpha ? '123' : 'ABC';
  }

  async function tryAutoSessionUnlock() {
    if (!window.crypto || !window.crypto.subtle) {
      el.unlockErrorMsg.textContent = '请使用 HTTPS 安全连接以启用硬件级加密模块';
      return;
    }
    const savedKeyB64 = localStorage.getItem(STORAGE_KEYS.SESSION_KEY);
    if (!savedKeyB64) return;

    try {
      const bundle = getActiveStoredBundle();
      const importedKey = await importRawKeyB64(savedKeyB64);
      const data = await decryptBundleWithKey(bundle, importedKey);
      activeCryptoKey = importedKey;
      activeSaltB64 = bundle.salt;
      activeIterations = bundle.iter || 150000;
      el.rememberCheckbox.checked = true;
      enterUnlockedApp(data, true);
    } catch (_) {
      localStorage.removeItem(STORAGE_KEYS.SESSION_KEY);
    }
  }

  async function handlePasscodeUnlock(evt) {
    evt.preventDefault();
    ensureAudioContext();

    if (!window.crypto || !window.crypto.subtle) {
      el.unlockErrorMsg.textContent = '当前环境不支持 Web Crypto，请通过 HTTPS 打开';
      return;
    }

    const passcode = el.passcodeInput.value.trim();
    if (!passcode) {
      el.unlockErrorMsg.textContent = '请输入专属纪念日口令';
      triggerShake(el.lockCard);
      return;
    }

    el.unlockSubmitBtn.disabled = true;
    el.unlockErrorMsg.textContent = '';

    try {
      const bundle = getActiveStoredBundle();
      const saltBytes = b64ToBytes(bundle.salt);
      const derivedKey = await deriveAesKey(passcode, saltBytes, bundle.iter || 150000);
      const data = await decryptBundleWithKey(bundle, derivedKey);

      activeCryptoKey = derivedKey;
      activeSaltB64 = bundle.salt;
      activeIterations = bundle.iter || 150000;

      if (el.rememberCheckbox.checked) {
        const rawKeyB64 = await exportRawKeyB64(derivedKey);
        localStorage.setItem(STORAGE_KEYS.SESSION_KEY, rawKeyB64);
      } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION_KEY);
      }

      el.passcodeInput.value = '';
      playSettleChime();
      enterUnlockedApp(data, false);
    } catch (_) {
      el.unlockErrorMsg.textContent = '口令未匹配，请重新输入专属纪念日';
      triggerMicroHaptic(30);
      triggerShake(el.lockCard);
      el.passcodeInput.select();
    } finally {
      el.unlockSubmitBtn.disabled = false;
    }
  }

  function triggerShake(node) {
    node.classList.remove('shake');
    void node.offsetWidth;
    node.classList.add('shake');
  }

  function enterUnlockedApp(decryptedData, instant) {
    vaultData = decryptedData;
    const dims = vaultData.dimensions;

    if (
      vaultData.state &&
      Array.isArray(vaultData.state.selections) &&
      vaultData.state.selections.length === dims.length
    ) {
      selections = vaultData.state.selections.map((idx, dIdx) => {
        const len = dims[dIdx].items.length;
        return idx >= 0 && idx < len ? idx : 0;
      });
    } else {
      selections = dims.map((d) => Math.floor(Math.random() * d.items.length));
    }

    if (
      vaultData.state &&
      Array.isArray(vaultData.state.locks) &&
      vaultData.state.locks.length === dims.length
    ) {
      locks = vaultData.state.locks.map(Boolean);
    } else {
      locks = dims.map(() => false);
    }

    activeDimIndex = 0;

    hydrateUnlockedCopy();
    renderDimTabs();
    renderCardsMatrix();
    renderTicketSummary();

    el.appShell.classList.remove('hidden');

    const activeItems = dims[activeDimIndex].items;
    wheel.angle = getTargetAngleForSector(selections[activeDimIndex], activeItems.length, 0);
    wheel.lastSectorIndex = selections[activeDimIndex];
    resizeWheelCanvas();
    updateWheelHeaderAndReadout(selections[activeDimIndex]);
    drawWheelFrame();

    if (instant) {
      el.lockScreen.classList.add('hidden');
    } else {
      el.lockScreen.classList.add('unlocking');
      setTimeout(() => {
        el.lockScreen.classList.add('hidden');
        el.lockScreen.classList.remove('unlocking');
      }, 430);
    }
  }

  function lockImmediately() {
    clearGrandSlamTimers();
    if (wheel.rafId) {
      cancelAnimationFrame(wheel.rafId);
      wheel.rafId = null;
    }
    wheel.spinning = false;
    wheel.omega = 0;

    localStorage.removeItem(STORAGE_KEYS.SESSION_KEY);
    activeCryptoKey = null;
    activeSaltB64 = null;
    vaultData = null;

    // Wipe decrypted sensitive DOM content
    document.title = 'L’Octant de Minuit';
    el.appMainTitle.textContent = 'L’Octant de Minuit';
    el.brandSubtitle.textContent = '';
    el.dimTabsGrid.innerHTML = '';
    el.cardsMatrixContainer.innerHTML = '';
    el.ticketRowsList.innerHTML = '';
    el.pointerReadoutText.textContent = '';
    el.rawPreviewTextarea.value = '';
    el.ticketNoteInput.value = '';
    closeBottomSheet();

    el.appShell.classList.add('hidden');
    el.lockScreen.classList.remove('hidden', 'unlocking');
    el.passcodeInput.value = '';
    el.unlockErrorMsg.textContent = '';
    syncKbdModeFromHint();
  }

  /* =========================================================================
     8. RENDERING UNLOCKED UI & MATRIX
     ========================================================================= */
  function hydrateUnlockedCopy() {
    const m = vaultData.meta;
    document.title = m.pageTitle;
    el.brandEyebrow.textContent = m.brandEyebrow;
    el.appMainTitle.textContent = m.headerTitle;
    el.brandSubtitle.textContent = m.headerSubtitle;
    el.wheelCenterHintLabel.textContent = m.wheelCenterHint;
    el.grandSlamMainText.textContent = m.grandSlamBtn;
    el.grandSlamSubText.textContent = m.grandSlamSub;
    el.matrixSectionTitle.textContent = m.matrixTitle;
    el.matrixSectionHint.textContent = m.matrixHint;
    el.ticketEyebrow.textContent = m.ticketEyebrow;
    el.ticketTitle.textContent = m.ticketTitle;
    el.ticketPair.textContent = m.ticketPair;
    el.ticketNoteInput.placeholder = m.ticketNotePlaceholder;
    el.ticketRedlineBanner.textContent = m.ticketRedline;
    el.copyTicketBtn.textContent = m.copyBtnText;
    el.toggleRawPreviewBtn.textContent = m.previewBtnText;
    updateSoundButtonIcon();
  }

  function updateSoundButtonIcon() {
    el.soundToggleBtn.textContent = soundEnabled ? '🔔' : '🔕';
  }

  function renderDimTabs() {
    if (!vaultData) return;
    el.dimTabsGrid.innerHTML = '';
    vaultData.dimensions.forEach((dim, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `dimTab-${dim.id}`;
      btn.className = 'dim-tab' + (idx === activeDimIndex ? ' active' : '');
      const lockMark = locks[idx] ? '<span class="tab-lock-dot">🔒</span>' : '';
      btn.innerHTML = `<span>${dim.num}${dim.shortTitle}</span>${lockMark}`;
      btn.addEventListener('click', () => {
        focusDimension(idx, true);
      });
      el.dimTabsGrid.appendChild(btn);
    });
  }

  function focusDimension(dimIdx, animateAlign) {
    if (!vaultData) return;
    if (wheel.spinning) {
      // Stop current spin cleanly at current sector before switching tab
      finishSpinAtCurrentAngle(false);
    }
    activeDimIndex = dimIdx;
    renderDimTabs();
    updateFocusedCardHighlight();

    const dim = vaultData.dimensions[dimIdx];
    const selIdx = selections[dimIdx];
    updateWheelHeaderAndReadout(selIdx);

    if (animateAlign) {
      const target = getTargetAngleForSector(selIdx, dim.items.length, wheel.angle);
      animateWheelToAngle(target, 340);
    } else {
      wheel.angle = getTargetAngleForSector(selIdx, dim.items.length, 0);
      wheel.lastSectorIndex = selIdx;
      drawWheelFrame();
    }
  }

  function updateFocusedCardHighlight() {
    const cards = el.cardsMatrixContainer.querySelectorAll('.dim-card');
    cards.forEach((card, idx) => {
      card.classList.toggle('focused', idx === activeDimIndex);
      card.classList.toggle('locked', Boolean(locks[idx]));
    });
  }

  function updateWheelHeaderAndReadout(sectorIdx) {
    if (!vaultData) return;
    const dim = vaultData.dimensions[activeDimIndex];
    const safeIdx = Math.max(0, Math.min(dim.items.length - 1, sectorIdx));
    const item = dim.items[safeIdx];

    el.wheelActiveDimLabel.textContent = `${dim.num} ${dim.icon} ${dim.title}`;
    el.pointerReadoutPrefix.textContent = `${vaultData.meta.pointerLabelPrefix} · 第 ${safeIdx + 1}/${dim.items.length} 签`;
    el.pointerLockStateTag.textContent = locks[activeDimIndex] ? '🔒 已锁定' : '';
    el.pointerReadoutText.textContent = item ? item.full : '';
  }

  function renderCardsMatrix() {
    if (!vaultData) return;
    el.cardsMatrixContainer.innerHTML = '';

    vaultData.dimensions.forEach((dim, idx) => {
      const isLocked = locks[idx];
      const selItem = dim.items[selections[idx]] || dim.items[0];

      const card = document.createElement('article');
      card.id = `dimCard-${dim.id}`;
      card.className =
        'dim-card' +
        (idx === activeDimIndex ? ' focused' : '') +
        (isLocked ? ' locked' : '');

      const topRow = document.createElement('div');
      topRow.className = 'card-top-row';

      const titleGroup = document.createElement('div');
      titleGroup.className = 'card-title-group';
      titleGroup.innerHTML = `
        <span class="card-dim-title">${dim.num} ${dim.icon} ${dim.title}</span>
        <span class="card-count-badge">${dim.items.length}</span>
      `;
      titleGroup.addEventListener('click', () => {
        focusDimension(idx, true);
        el.wheelStageCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });

      const actions = document.createElement('div');
      actions.className = 'card-actions';

      // 1. Lock / Unlock
      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.id = `lockBtn-${dim.id}`;
      lockBtn.className = 'card-act-btn' + (isLocked ? ' is-locked' : '');
      lockBtn.title = isLocked ? '解锁该维度' : '锁定该维度';
      lockBtn.textContent = isLocked ? '🔒' : '🔓';
      lockBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDimensionLock(idx);
      });

      // 2. Single Re-roll
      const rerollBtn = document.createElement('button');
      rerollBtn.type = 'button';
      rerollBtn.id = `rerollBtn-${dim.id}`;
      rerollBtn.className = 'card-act-btn';
      rerollBtn.title = '单张重摇';
      rerollBtn.textContent = '🔄';
      rerollBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        singleRerollDimension(idx);
      });

      // 3. Open List Hand-Pick
      const listBtn = document.createElement('button');
      listBtn.type = 'button';
      listBtn.id = `listBtn-${dim.id}`;
      listBtn.className = 'card-act-btn';
      listBtn.title = '点开列表手选';
      listBtn.textContent = '📋';
      listBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openDimensionSheet(idx, false);
      });

      // 4. Add Custom Item
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.id = `addBtn-${dim.id}`;
      addBtn.className = 'card-act-btn';
      addBtn.title = '自定义新增词条';
      addBtn.textContent = '➕';
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openDimensionSheet(idx, true);
      });

      actions.append(lockBtn, rerollBtn, listBtn, addBtn);
      topRow.append(titleGroup, actions);

      const body = document.createElement('div');
      body.className = 'card-value-body';
      body.addEventListener('click', () => {
        focusDimension(idx, true);
      });

      const valText = document.createElement('div');
      valText.id = `cardValText-${dim.id}`;
      valText.className = 'card-value-text';
      valText.textContent = selItem ? selItem.full : '';
      body.appendChild(valText);

      if (dim.note) {
        const noteEl = document.createElement('div');
        noteEl.className = 'card-redline-note';
        noteEl.textContent = `✦ ${dim.note}`;
        body.appendChild(noteEl);
      }

      card.append(topRow, body);
      el.cardsMatrixContainer.appendChild(card);
    });
  }

  function updateSingleCardDOM(dimIdx, flashHighlight) {
    if (!vaultData) return;
    const dim = vaultData.dimensions[dimIdx];
    const valNode = document.getElementById(`cardValText-${dim.id}`);
    const cardNode = document.getElementById(`dimCard-${dim.id}`);
    const item = dim.items[selections[dimIdx]];
    if (valNode && item) {
      valNode.textContent = item.full;
    }
    if (cardNode && flashHighlight) {
      cardNode.classList.remove('just-landed');
      void cardNode.offsetWidth;
      cardNode.classList.add('just-landed');
    }
  }

  function toggleDimensionLock(dimIdx) {
    locks[dimIdx] = !locks[dimIdx];
    triggerMicroHaptic(10);
    renderDimTabs();
    renderCardsMatrix();
    if (dimIdx === activeDimIndex) {
      updateWheelHeaderAndReadout(selections[dimIdx]);
    }
    persistEncryptedVault();
    const dim = vaultData.dimensions[dimIdx];
    showToast(locks[dimIdx] ? `已锁定 ${dim.num}${dim.title}` : `已解锁 ${dim.num}${dim.title}`);
  }

  /* =========================================================================
     9. RETINA HOROLOGICAL WHEEL RENDERER & REAL INERTIAL PHYSICS
     ========================================================================= */
  let canvasCssSize = 330;
  let canvasDpr = 2;

  function resizeWheelCanvas() {
    if (!el.wheelCanvasWrap || !el.canvas) return;
    const rect = el.wheelCanvasWrap.getBoundingClientRect();
    const size = Math.max(260, Math.min(360, Math.floor(rect.width || 330)));
    canvasCssSize = size;
    canvasDpr = Math.min(window.devicePixelRatio || 2, 3);
    el.canvas.width = Math.round(size * canvasDpr);
    el.canvas.height = Math.round(size * canvasDpr);
    drawWheelFrame();
  }

  function drawWheelFrame() {
    if (!vaultData || !el.canvas) return;
    const ctx = el.canvas.getContext('2d');
    if (!ctx) return;

    const w = canvasCssSize;
    const h = canvasCssSize;
    const cx = w / 2;
    const cy = h / 2;
    const outerR = w * 0.468;
    const wheelR = outerR * 0.928;
    const hubR = wheelR * 0.235;

    ctx.save();
    ctx.scale(canvasDpr, canvasDpr);
    ctx.clearRect(0, 0, w, h);

    const dim = vaultData.dimensions[activeDimIndex];
    const items = dim.items;
    const count = items.length;
    const twoPi = Math.PI * 2;
    const slice = twoPi / count;
    const activePointerIdx = getSectorIndexAtPointer(wheel.angle, count);

    // 1. Outer Horological Brass Bezel Ring
    const bezelGrad = ctx.createLinearGradient(0, 0, w, h);
    bezelGrad.addColorStop(0, '#f3dcb2');
    bezelGrad.addColorStop(0.32, '#b99149');
    bezelGrad.addColorStop(0.68, '#6e5223');
    bezelGrad.addColorStop(1, '#e0be7c');

    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, twoPi);
    ctx.fillStyle = '#0b090e';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = bezelGrad;
    ctx.stroke();

    // Subtle 72 degree tick marks on stationary outer bezel
    ctx.save();
    ctx.translate(cx, cy);
    for (let t = 0; t < 72; t++) {
      const a = (t / 72) * twoPi;
      const major = t % 6 === 0;
      const r1 = outerR - (major ? 6.5 : 4);
      const r2 = outerR - 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.strokeStyle = major ? 'rgba(243, 220, 178, 0.55)' : 'rgba(214, 178, 110, 0.22)';
      ctx.lineWidth = major ? 1.1 : 0.7;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Rotating Velvet Sectors
    for (let i = 0; i < count; i++) {
      const startA = wheel.angle + i * slice - Math.PI / 2 - slice / 2;
      const endA = startA + slice;
      const midA = (startA + endA) / 2;
      const isCurrent = i === activePointerIdx;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, wheelR, startA, endA);
      ctx.closePath();

      const secGrad = ctx.createRadialGradient(cx, cy, hubR * 0.6, cx, cy, wheelR);
      if (isCurrent) {
        secGrad.addColorStop(0, '#2a2018');
        secGrad.addColorStop(0.7, '#3a291c');
        secGrad.addColorStop(1, '#261b14');
      } else if (i % 2 === 0) {
        secGrad.addColorStop(0, '#121016');
        secGrad.addColorStop(1, '#19151e');
      } else {
        secGrad.addColorStop(0, '#181116');
        secGrad.addColorStop(1, '#22161c');
      }
      ctx.fillStyle = secGrad;
      ctx.fill();

      // Gold spoke divider line
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(startA) * hubR, cy + Math.sin(startA) * hubR);
      ctx.lineTo(cx + Math.cos(startA) * wheelR, cy + Math.sin(startA) * wheelR);
      ctx.strokeStyle = isCurrent ? 'rgba(243, 220, 178, 0.55)' : 'rgba(214, 178, 110, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Upright Vertical CJK Astrolabe Spoke Typography (0 deg upright at 12 o'clock)
      const rawLabel = items[i].wheel || makeWheelSpokeLabel(items[i].full);
      const chars = Array.from(rawLabel).slice(0, 8);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(midA + Math.PI / 2);

      // Small sector number near outer rim
      ctx.font = '600 9px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = isCurrent ? 'rgba(243, 220, 178, 0.92)' : 'rgba(214, 178, 110, 0.48)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const numStr = String(i + 1).padStart(2, '0');
      ctx.fillText(numStr, 0, -wheelR * 0.875);

      // Vertical Chinese characters from r = 0.78*wheelR inward to 0.33*wheelR
      const rTop = wheelR * 0.775;
      const rBot = wheelR * 0.325;
      const span = rTop - rBot;
      const step = chars.length > 1 ? span / (chars.length - 1) : 0;
      const fontSize = Math.max(10, Math.min(12.8, (span / Math.max(chars.length, 5)) * 0.95));

      ctx.font = `${isCurrent ? '700' : '500'} ${fontSize.toFixed(1)}px "Songti SC", "PingFang SC", sans-serif`;
      ctx.fillStyle = isCurrent ? '#f8e6c2' : '#dfd2bc';

      for (let c = 0; c < chars.length; c++) {
        const yPos = -(rTop - c * step);
        ctx.fillText(chars[c], 0, yPos);
      }
      ctx.restore();
    }

    // Inner rim gold ring & Brass Pegs at sector dividers
    ctx.beginPath();
    ctx.arc(cx, cy, wheelR, 0, twoPi);
    ctx.strokeStyle = 'rgba(243, 220, 178, 0.42)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    for (let i = 0; i < count; i++) {
      const pegAngle = wheel.angle + i * slice - Math.PI / 2 - slice / 2;
      const px = cx + Math.cos(pegAngle) * (wheelR - 3.5);
      const py = cy + Math.sin(pegAngle) * (wheelR - 3.5);
      ctx.beginPath();
      ctx.arc(px, py, 2.7, 0, twoPi);
      ctx.fillStyle = '#f3dcb2';
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = '#5c431a';
      ctx.stroke();
    }

    // 3. Center Engraved Gold Hub Button (Tap to Spin)
    const hubOuterGrad = ctx.createRadialGradient(
      cx - hubR * 0.25,
      cy - hubR * 0.25,
      2,
      cx,
      cy,
      hubR
    );
    hubOuterGrad.addColorStop(0, '#f7e5be');
    hubOuterGrad.addColorStop(0.55, '#c9a055');
    hubOuterGrad.addColorStop(1, '#7c5d28');

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, hubR, 0, twoPi);
    ctx.fillStyle = hubOuterGrad;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, hubR * 0.82, 0, twoPi);
    ctx.fillStyle = '#131017';
    ctx.fill();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = 'rgba(243, 220, 178, 0.5)';
    ctx.stroke();

    // Hub Roman numeral & label
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f3dcb2';
    ctx.font = '700 13px Georgia, "Times New Roman", serif';
    ctx.fillText(dim.roman || dim.num, cx, cy - 6);
    ctx.fillStyle = 'rgba(229, 212, 179, 0.85)';
    ctx.font = '600 10px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText(locks[activeDimIndex] ? '已锁定' : '抽签', cx, cy + 9);

    // 4. 12-O'Clock Spring-Mounted Escapement Pointer Needle
    const pivotX = cx;
    const pivotY = cy - outerR + 1.5;
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(wheel.pointerDeflection);

    ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;

    const needleLen = 25;
    const needleGrad = ctx.createLinearGradient(-7, 0, 7, needleLen);
    needleGrad.addColorStop(0, '#fff0ce');
    needleGrad.addColorStop(0.5, '#d6b26e');
    needleGrad.addColorStop(1, '#9c7634');

    ctx.beginPath();
    ctx.moveTo(0, needleLen);
    ctx.lineTo(-7.5, 3);
    ctx.lineTo(0, -4);
    ctx.lineTo(7.5, 3);
    ctx.closePath();
    ctx.fillStyle = needleGrad;
    ctx.fill();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = '#4a3513';
    ctx.stroke();

    // Jewel bearing cap at pointer pivot
    ctx.beginPath();
    ctx.arc(0, 2, 3.6, 0, twoPi);
    ctx.fillStyle = '#18131b';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#f3dcb2';
    ctx.stroke();

    ctx.restore();
    ctx.restore();
  }

  function animateWheelToAngle(targetAngle, durationMs) {
    if (wheel.rafId) {
      cancelAnimationFrame(wheel.rafId);
      wheel.rafId = null;
    }
    wheel.spinning = false;
    wheel.omega = 0;
    wheel.easeAnim = {
      from: wheel.angle,
      to: targetAngle,
      startTs: performance.now(),
      duration: durationMs || 320
    };

    function stepEase(now) {
      if (!wheel.easeAnim || !vaultData) return;
      const t = Math.min(1, (now - wheel.easeAnim.startTs) / wheel.easeAnim.duration);
      const eased = 1 - Math.pow(1 - t, 3);
      wheel.angle = wheel.easeAnim.from + (wheel.easeAnim.to - wheel.easeAnim.from) * eased;
      wheel.pointerDeflection *= 0.82;
      drawWheelFrame();
      if (t < 1) {
        wheel.rafId = requestAnimationFrame(stepEase);
      } else {
        wheel.easeAnim = null;
        wheel.rafId = null;
        wheel.pointerDeflection = 0;
        drawWheelFrame();
      }
    }

    wheel.rafId = requestAnimationFrame(stepEase);
  }

  function launchWheelPhysicsSpin(initialOmega, onDoneCallback) {
    if (!vaultData) return;
    ensureAudioContext();

    if (locks[activeDimIndex]) {
      showToast('当前维度已锁定 · 点 🔓 解锁后可单摇');
      triggerMicroHaptic(18);
      return;
    }

    if (wheel.rafId) {
      cancelAnimationFrame(wheel.rafId);
      wheel.rafId = null;
    }
    wheel.easeAnim = null;
    wheel.spinning = true;
    wheel.omega = initialOmega;
    wheel.onSpinComplete = onDoneCallback || null;
    wheel.lastFrameTs = performance.now();

    const dim = vaultData.dimensions[activeDimIndex];
    wheel.lastSectorIndex = getSectorIndexAtPointer(wheel.angle, dim.items.length);

    wheel.rafId = requestAnimationFrame(stepWheelPhysics);
  }

  function stepWheelPhysics(now) {
    if (!vaultData) return;
    const dt = Math.min(0.04, Math.max(0.001, (now - wheel.lastFrameTs) / 1000));
    wheel.lastFrameTs = now;

    const dim = vaultData.dimensions[activeDimIndex];
    const count = dim.items.length;

    if (!wheel.dragging && wheel.spinning) {
      // Realistic viscous + dry bearing friction damping
      const viscous = Math.exp(-1.28 * dt);
      wheel.omega *= viscous;
      const dryFriction = 0.62 * dt;
      if (Math.abs(wheel.omega) > dryFriction) {
        wheel.omega -= Math.sign(wheel.omega) * dryFriction;
      } else {
        wheel.omega = 0;
      }

      // Gentle peg-repulsion near low speed so pointer never balances ambiguously on a pin
      if (Math.abs(wheel.omega) < 1.35 && count > 0) {
        const slice = (Math.PI * 2) / count;
        const nearestCenterAngle = getTargetAngleForSector(
          getSectorIndexAtPointer(wheel.angle, count),
          count,
          wheel.angle
        );
        const offsetFromCenter = nearestCenterAngle - wheel.angle;
        wheel.omega += offsetFromCenter * 3.4 * dt;
      }

      wheel.angle += wheel.omega * dt;
    }

    // Detect peg strikes against 12 o'clock escapement pointer
    const curIdx = getSectorIndexAtPointer(wheel.angle, count);
    if (curIdx !== wheel.lastSectorIndex) {
      const dir = wheel.omega >= 0 ? -1 : 1;
      const speedNorm = Math.min(1, Math.abs(wheel.omega) / 18);
      wheel.pointerVelocity += dir * (8.5 + speedNorm * 13.5);
      wheel.pointerDeflection = Math.max(-0.46, Math.min(0.46, wheel.pointerDeflection + dir * 0.14));
      wheel.lastSectorIndex = curIdx;

      playEscapementTick(speedNorm);
      triggerMicroHaptic(6);
      updateWheelHeaderAndReadout(curIdx);
    }

    // Spring-damper ODE for pointer needle oscillation
    const springK = 210;
    const damperC = 19;
    const accel = -springK * wheel.pointerDeflection - damperC * wheel.pointerVelocity;
    wheel.pointerVelocity += accel * dt;
    wheel.pointerDeflection += wheel.pointerVelocity * dt;
    wheel.pointerDeflection = Math.max(-0.52, Math.min(0.52, wheel.pointerDeflection));

    drawWheelFrame();

    const settled =
      !wheel.dragging &&
      wheel.spinning &&
      Math.abs(wheel.omega) < 0.045 &&
      Math.abs(wheel.pointerDeflection) < 0.015;

    if (settled) {
      finishSpinAtCurrentAngle(true);
      return;
    }

    if (wheel.spinning || wheel.dragging || Math.abs(wheel.pointerDeflection) > 0.004) {
      wheel.rafId = requestAnimationFrame(stepWheelPhysics);
    } else {
      wheel.pointerDeflection = 0;
      wheel.rafId = null;
      drawWheelFrame();
    }
  }

  function finishSpinAtCurrentAngle(celebrate) {
    if (!vaultData) return;
    if (wheel.rafId) {
      cancelAnimationFrame(wheel.rafId);
      wheel.rafId = null;
    }
    wheel.spinning = false;
    wheel.omega = 0;
    wheel.pointerDeflection = 0;
    wheel.pointerVelocity = 0;

    const dim = vaultData.dimensions[activeDimIndex];
    const winnerIdx = getSectorIndexAtPointer(wheel.angle, dim.items.length);
    selections[activeDimIndex] = winnerIdx;
    wheel.lastSectorIndex = winnerIdx;

    updateWheelHeaderAndReadout(winnerIdx);
    updateSingleCardDOM(activeDimIndex, celebrate);
    renderTicketSummary();
    drawWheelFrame();
    persistEncryptedVault();

    if (celebrate) {
      playSettleChime();
      triggerMicroHaptic(16);
      el.wheelCanvasWrap.classList.remove('wheel-settle-pulse');
      void el.wheelCanvasWrap.offsetWidth;
      el.wheelCanvasWrap.classList.add('wheel-settle-pulse');
    }

    if (typeof wheel.onSpinComplete === 'function') {
      const cb = wheel.onSpinComplete;
      wheel.onSpinComplete = null;
      cb(winnerIdx);
    }
  }

  /* =========================================================================
     10. TOUCH / POINTER GESTURES ON WHEEL CANVAS (iPhone Safari Silky Flick)
     ========================================================================= */
  function getPointerPolar(evt) {
    const rect = el.canvas.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = evt.clientX - cx;
    const dy = evt.clientY - cy;
    return {
      dist: Math.hypot(dx, dy),
      radius: rect.width / 2,
      angle: Math.atan2(dy, dx)
    };
  }

  function bindWheelGestures() {
    el.canvas.addEventListener('pointerdown', (evt) => {
      if (!vaultData) return;
      ensureAudioContext();
      el.canvas.setPointerCapture(evt.pointerId);

      const polar = getPointerPolar(evt);
      wheel.dragStartX = evt.clientX;
      wheel.dragStartY = evt.clientY;
      wheel.dragTotalMove = 0;

      // Center medallion tap check (dist <= 26% of radius)
      if (polar.dist <= polar.radius * 0.27) {
        wheel.dragging = false;
        return;
      }

      if (locks[activeDimIndex]) {
        showToast('当前维度已锁定 · 点 🔓 解锁后可拨动转盘');
        return;
      }

      wheel.easeAnim = null;
      wheel.dragging = true;
      wheel.spinning = false;
      wheel.omega = 0;
      wheel.lastTouchAngle = polar.angle;
      wheel.lastTouchTime = performance.now();
      wheel.velocitySamples = [];
      wheel.lastFrameTs = performance.now();

      if (!wheel.rafId) {
        wheel.rafId = requestAnimationFrame(stepWheelPhysics);
      }
    });

    el.canvas.addEventListener('pointermove', (evt) => {
      if (!vaultData) return;
      const moveDist = Math.hypot(evt.clientX - wheel.dragStartX, evt.clientY - wheel.dragStartY);
      if (moveDist > wheel.dragTotalMove) {
        wheel.dragTotalMove = moveDist;
      }
      if (!wheel.dragging) return;

      const polar = getPointerPolar(evt);
      const now = performance.now();
      let deltaA = polar.angle - wheel.lastTouchAngle;
      if (deltaA > Math.PI) deltaA -= Math.PI * 2;
      if (deltaA < -Math.PI) deltaA += Math.PI * 2;

      const dt = Math.max(0.004, (now - wheel.lastTouchTime) / 1000);
      wheel.angle += deltaA;
      const instVel = deltaA / dt;
      wheel.omega = instVel;

      wheel.velocitySamples.push({ v: instVel, t: now });
      while (wheel.velocitySamples.length > 0 && now - wheel.velocitySamples[0].t > 95) {
        wheel.velocitySamples.shift();
      }

      wheel.lastTouchAngle = polar.angle;
      wheel.lastTouchTime = now;
    });

    function endPointerGesture(evt) {
      if (!vaultData) return;
      try {
        el.canvas.releasePointerCapture(evt.pointerId);
      } catch (_) {}

      // Tap without drag -> spin wheel randomly!
      if (wheel.dragTotalMove < 8) {
        wheel.dragging = false;
        const randOmega = 16.5 + Math.random() * 8.5;
        launchWheelPhysicsSpin(randOmega);
        return;
      }

      if (!wheel.dragging) return;
      wheel.dragging = false;

      const now = performance.now();
      const recent = wheel.velocitySamples.filter((s) => now - s.t <= 105);
      let releaseOmega = 0;
      if (recent.length > 0) {
        releaseOmega = recent.reduce((sum, s) => sum + s.v, 0) / recent.length;
      }

      if (Math.abs(releaseOmega) < 2.2) {
        // Gentle nudge if user let go slowly so it still settles smoothly
        releaseOmega = (releaseOmega >= 0 ? 1 : -1) * (9.5 + Math.random() * 4.5);
      } else {
        releaseOmega = Math.max(-27, Math.min(27, releaseOmega * 1.18));
      }

      wheel.spinning = true;
      wheel.omega = releaseOmega;
      wheel.lastFrameTs = performance.now();
      if (!wheel.rafId) {
        wheel.rafId = requestAnimationFrame(stepWheelPhysics);
      }
    }

    el.canvas.addEventListener('pointerup', endPointerGesture);
    el.canvas.addEventListener('pointercancel', endPointerGesture);
  }

  /* =========================================================================
     11. SINGLE RE-ROLL & ONE-TAP 8-DIM GRAND SLAM CASCADE
     ========================================================================= */
  function clearGrandSlamTimers() {
    grandSlamTimers.forEach((id) => clearTimeout(id));
    grandSlamTimers = [];
  }

  function singleRerollDimension(dimIdx) {
    if (!vaultData) return;
    ensureAudioContext();

    if (locks[dimIdx]) {
      showToast('该卡片已锁定 · 请先点 🔒 解锁');
      triggerMicroHaptic(16);
      return;
    }

    clearGrandSlamTimers();
    activeDimIndex = dimIdx;
    renderDimTabs();
    updateFocusedCardHighlight();

    // Calculate an initial velocity that guarantees a fresh item when count >= 2
    const dim = vaultData.dimensions[dimIdx];
    const randOmega = 17 + Math.random() * 8.5;

    // Also run subtle slot-text preview on the card itself for thumb-scroll visibility
    const cardTextEl = document.getElementById(`cardValText-${dim.id}`);
    let previewStep = 0;
    const previewTick = setInterval(() => {
      if (!wheel.spinning || !vaultData) {
        clearInterval(previewTick);
        return;
      }
      previewStep++;
      const curIdx = getSectorIndexAtPointer(wheel.angle, dim.items.length);
      if (cardTextEl && dim.items[curIdx]) {
        cardTextEl.textContent = dim.items[curIdx].full;
      }
    }, 85);

    launchWheelPhysicsSpin(randOmega, () => {
      clearInterval(previewTick);
    });
  }

  function triggerGrandSlamAll() {
    if (!vaultData) return;
    ensureAudioContext();
    clearGrandSlamTimers();

    const unlockedIndices = [];
    vaultData.dimensions.forEach((_, idx) => {
      if (!locks[idx]) unlockedIndices.push(idx);
    });

    if (unlockedIndices.length === 0) {
      showToast('八个维度均已锁定，请至少解锁一项再摇号');
      triggerMicroHaptic(20);
      return;
    }

    // Focus wheel on the last unlocked dimension (or keep current if unlocked)
    const wheelTargetDim = !locks[activeDimIndex]
      ? activeDimIndex
      : unlockedIndices[unlockedIndices.length - 1];

    activeDimIndex = wheelTargetDim;
    renderDimTabs();
    updateFocusedCardHighlight();

    // Launch top physical wheel
    const omega = 19.5 + Math.random() * 6.5;
    launchWheelPhysicsSpin(omega);

    // Cascade roll all OTHER unlocked dimensions in staggered sequence
    const otherUnlocked = unlockedIndices.filter((idx) => idx !== wheelTargetDim);
    otherUnlocked.forEach((dIdx, order) => {
      const dim = vaultData.dimensions[dIdx];
      const len = dim.items.length;
      const cardTextEl = document.getElementById(`cardValText-${dim.id}`);
      const settleDelay = 550 + order * 240;
      const steps = 6 + order * 2;

      for (let s = 1; s <= steps; s++) {
        const tId = setTimeout(() => {
          if (!vaultData) return;
          const nextIdx =
            s === steps
              ? pickFreshIndex(len, selections[dIdx])
              : (selections[dIdx] + s) % len;
          selections[dIdx] = nextIdx;
          if (cardTextEl && dim.items[nextIdx]) {
            cardTextEl.textContent = dim.items[nextIdx].full;
          }
          if (s === steps) {
            updateSingleCardDOM(dIdx, true);
            renderTicketSummary();
            persistEncryptedVault();
          }
        }, Math.round((settleDelay * s) / steps));
        grandSlamTimers.push(tId);
      }
    });
  }

  function pickFreshIndex(length, currentIdx) {
    if (length <= 1) return 0;
    let candidate = Math.floor(Math.random() * length);
    if (candidate === currentIdx) {
      candidate = (candidate + 1 + Math.floor(Math.random() * (length - 1))) % length;
    }
    return candidate;
  }

  /* =========================================================================
     12. BOTTOM SHEET: LIST HAND-PICK & CUSTOM ENTRY COMPOSER
     ========================================================================= */
  function openBottomSheet(titleText, renderContentFn) {
    el.sheetTitle.textContent = titleText;
    el.sheetBody.innerHTML = '';
    renderContentFn(el.sheetBody);
    el.sheetBackdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      el.sheetBackdrop.classList.add('open');
    });
  }

  function closeBottomSheet() {
    el.sheetBackdrop.classList.remove('open');
    setTimeout(() => {
      if (!el.sheetBackdrop.classList.contains('open')) {
        el.sheetBackdrop.classList.add('hidden');
        el.sheetBody.innerHTML = '';
      }
    }, 260);
  }

  function openDimensionSheet(dimIdx, focusComposer) {
    if (!vaultData) return;
    const dim = vaultData.dimensions[dimIdx];

    openBottomSheet(`${dim.num} ${dim.icon} ${dim.title}`, (container) => {
      // Custom Entry Composer at top of sheet
      const composer = document.createElement('form');
      composer.className = 'composer-box';
      composer.autocomplete = 'off';

      const input = document.createElement('input');
      input.type = 'text';
      input.id = 'customEntryInput';
      input.className = 'composer-input';
      input.placeholder = `新增专属「${dim.shortTitle}」词条（加密存入本机）…`;

      const addBtn = document.createElement('button');
      addBtn.type = 'submit';
      addBtn.id = 'customEntrySubmitBtn';
      addBtn.className = 'composer-add-btn';
      addBtn.textContent = '➕ 存入';

      composer.append(input, addBtn);

      const listWrap = document.createElement('div');
      listWrap.style.display = 'flex';
      listWrap.style.flexDirection = 'column';
      listWrap.style.gap = '8px';

      function rebuildOptionsList() {
        listWrap.innerHTML = '';
        dim.items.forEach((item, itemIdx) => {
          const row = document.createElement('div');
          row.className = 'sheet-option-item' + (selections[dimIdx] === itemIdx ? ' selected' : '');

          const textSpan = document.createElement('div');
          textSpan.className = 'sheet-option-text';
          if (item.custom) {
            const badge = document.createElement('span');
            badge.className = 'custom-tag';
            badge.textContent = '自添';
            textSpan.appendChild(badge);
          }
          textSpan.appendChild(document.createTextNode(`${itemIdx + 1}. ${item.full}`));

          row.appendChild(textSpan);

          if (item.custom && dim.items.length > 1) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'delete-custom-btn';
            delBtn.title = '删除自定义词条';
            delBtn.textContent = '✕';
            delBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              dim.items.splice(itemIdx, 1);
              if (selections[dimIdx] >= dim.items.length) {
                selections[dimIdx] = dim.items.length - 1;
              }
              renderCardsMatrix();
              renderTicketSummary();
              if (activeDimIndex === dimIdx) {
                wheel.angle = getTargetAngleForSector(selections[dimIdx], dim.items.length, wheel.angle);
                updateWheelHeaderAndReadout(selections[dimIdx]);
                drawWheelFrame();
              }
              persistEncryptedVault();
              rebuildOptionsList();
              showToast('已移除该自定义词条');
            });
            row.appendChild(delBtn);
          }

          row.addEventListener('click', () => {
            selections[dimIdx] = itemIdx;
            activeDimIndex = dimIdx;
            renderDimTabs();
            renderCardsMatrix();
            renderTicketSummary();
            updateWheelHeaderAndReadout(itemIdx);
            const target = getTargetAngleForSector(itemIdx, dim.items.length, wheel.angle);
            animateWheelToAngle(target, 340);
            persistEncryptedVault();
            triggerMicroHaptic(10);
            closeBottomSheet();
          });

          listWrap.appendChild(row);
        });
      }

      composer.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) {
          showToast('请先输入要添加的词条内容');
          return;
        }
        const newEntry = {
          full: val,
          wheel: makeWheelSpokeLabel(val),
          custom: true
        };
        dim.items.push(newEntry);
        const newIdx = dim.items.length - 1;
        selections[dimIdx] = newIdx;
        activeDimIndex = dimIdx;
        input.value = '';

        renderDimTabs();
        renderCardsMatrix();
        renderTicketSummary();
        updateWheelHeaderAndReadout(newIdx);
        const target = getTargetAngleForSector(newIdx, dim.items.length, wheel.angle);
        animateWheelToAngle(target, 340);
        persistEncryptedVault();
        rebuildOptionsList();
        playSettleChime();
        showToast(`已加密存入并选中新「${dim.shortTitle}」词条`);
      });

      rebuildOptionsList();
      container.append(composer, listWrap);

      if (focusComposer) {
        setTimeout(() => input.focus(), 220);
      }
    });
  }

  /* =========================================================================
     13. PASSCODE & LOCAL MEMORY SETTINGS SHEET
     ========================================================================= */
  function openPasscodeSettingsSheet() {
    if (!vaultData) return;

    openBottomSheet('🔑 秘匣口令与本地记忆设置', (container) => {
      // Group 1: Remember unlock state toggle
      const remGroup = document.createElement('div');
      remGroup.className = 'settings-group';
      const isRemembered = Boolean(localStorage.getItem(STORAGE_KEYS.SESSION_KEY));
      remGroup.innerHTML = `
        <span class="settings-label">本机免输口令记忆</span>
        <p class="settings-desc">开启后本机 Safari 刷新可直接自动解密进入；关闭或点右上角 🔒 立即恢复口令门禁。</p>
      `;
      const remToggleBtn = document.createElement('button');
      remToggleBtn.type = 'button';
      remToggleBtn.id = 'toggleRememberSessionBtn';
      remToggleBtn.className = 'secondary-gold-btn';
      remToggleBtn.textContent = isRemembered
        ? '✅ 当前已记住本机解锁（点击改为每次输入口令）'
        : '🔒 当前每次需输口令（点击开启本机记住状态）';

      remToggleBtn.addEventListener('click', async () => {
        if (localStorage.getItem(STORAGE_KEYS.SESSION_KEY)) {
          localStorage.removeItem(STORAGE_KEYS.SESSION_KEY);
          showToast('已关闭本机自动解锁，下次打开需输入口令');
        } else if (activeCryptoKey) {
          const rawKeyB64 = await exportRawKeyB64(activeCryptoKey);
          localStorage.setItem(STORAGE_KEYS.SESSION_KEY, rawKeyB64);
          showToast('已开启本机记住解锁状态');
        }
        closeBottomSheet();
      });
      remGroup.appendChild(remToggleBtn);

      // Group 2: Change local unlock passcode
      const pwdGroup = document.createElement('form');
      pwdGroup.className = 'settings-group';
      pwdGroup.autocomplete = 'off';
      pwdGroup.innerHTML = `
        <span class="settings-label">修改本机专属解锁口令</span>
        <p class="settings-desc">使用 PBKDF2 + AES-256-GCM 重新派生密钥并重加密全部牌库与自添词条存入本机。</p>
      `;

      const newPwdInput = document.createElement('input');
      newPwdInput.type = 'password';
      newPwdInput.id = 'newLocalPasscodeInput';
      newPwdInput.className = 'composer-input';
      newPwdInput.style.width = '100%';
      newPwdInput.style.marginBottom = '10px';
      newPwdInput.placeholder = '输入新的专属解锁口令（数字或字母）';

      const savePwdBtn = document.createElement('button');
      savePwdBtn.type = 'submit';
      savePwdBtn.id = 'saveNewPasscodeBtn';
      savePwdBtn.className = 'gold-primary-btn';
      savePwdBtn.style.minHeight = '44px';
      savePwdBtn.style.fontSize = '14px';
      savePwdBtn.textContent = '更新本机加密口令';

      pwdGroup.append(newPwdInput, savePwdBtn);

      pwdGroup.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nextPass = newPwdInput.value.trim();
        if (nextPass.length < 2) {
          showToast('新口令至少需要 2 位字符');
          return;
        }
        const newSalt = crypto.getRandomValues(new Uint8Array(16));
        const newKey = await deriveAesKey(nextPass, newSalt, 150000);

        activeCryptoKey = newKey;
        activeSaltB64 = bytesToB64(newSalt);
        activeIterations = 150000;

        const isNumericOnly = /^\d+$/.test(nextPass);
        localStorage.setItem(STORAGE_KEYS.KBD_HINT, isNumericOnly ? 'num' : 'alpha');

        await persistEncryptedVault();

        if (localStorage.getItem(STORAGE_KEYS.SESSION_KEY)) {
          const rawKeyB64 = await exportRawKeyB64(newKey);
          localStorage.setItem(STORAGE_KEYS.SESSION_KEY, rawKeyB64);
        }

        playSettleChime();
        showToast('已更新本机 AES-256 解锁口令');
        closeBottomSheet();
      });

      // Group 3: Reset local overrides back to factory built-in vault
      const resetGroup = document.createElement('div');
      resetGroup.className = 'settings-group';
      resetGroup.innerHTML = `
        <span class="settings-label">恢复初始默认口令与原厂牌库</span>
        <p class="settings-desc">清除本机自定义口令与本地新增词条，恢复为出厂预置加密牌库。</p>
      `;
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.id = 'factoryResetVaultBtn';
      resetBtn.className = 'secondary-gold-btn';
      resetBtn.style.color = '#e49797';
      resetBtn.textContent = '恢复出厂初始口令与牌库';

      let confirmArmed = false;
      resetBtn.addEventListener('click', () => {
        if (!confirmArmed) {
          confirmArmed = true;
          resetBtn.textContent = '再点一次确认清除本地修改并重新上锁';
          return;
        }
        localStorage.removeItem(STORAGE_KEYS.CUSTOM_VAULT);
        localStorage.removeItem(STORAGE_KEYS.SESSION_KEY);
        localStorage.removeItem(STORAGE_KEYS.KBD_HINT);
        lockImmediately();
        showToast('已恢复出厂初始口令');
      });
      resetGroup.appendChild(resetBtn);

      container.append(remGroup, pwdGroup, resetGroup);
    });
  }

  /* =========================================================================
     14. TICKET CALL-SHEET GENERATOR & iOS SAFARI CLIPBOARD COPY
     ========================================================================= */
  function buildFormattedCallSheetText() {
    if (!vaultData) return '';
    const m = vaultData.meta;
    const lines = [
      m.copyHeader,
      m.copyPairLine,
      '────────────────────'
    ];

    vaultData.dimensions.forEach((dim, idx) => {
      const item = dim.items[selections[idx]] || dim.items[0];
      lines.push(`${dim.num} ${dim.icon} ${dim.title}：${item ? item.full : ''}`);
    });

    const extraNote = el.ticketNoteInput.value.trim();
    if (extraNote) {
      lines.push('────────────────────');
      lines.push(`${m.copyNotePrefix}${extraNote}`);
    }

    lines.push('────────────────────');
    lines.push(m.copyFooter);
    return lines.join('\n');
  }

  function renderTicketSummary() {
    if (!vaultData) return;
    el.ticketRowsList.innerHTML = '';

    vaultData.dimensions.forEach((dim, idx) => {
      const item = dim.items[selections[idx]] || dim.items[0];
      const row = document.createElement('div');
      row.className = 'ticket-row';

      const keySpan = document.createElement('span');
      keySpan.className = 'ticket-row-key';
      keySpan.textContent = `${dim.num} ${dim.shortTitle}：`;

      const valSpan = document.createElement('span');
      valSpan.className = 'ticket-row-val';
      valSpan.textContent = item ? item.full : '';

      row.append(keySpan, valSpan);
      el.ticketRowsList.appendChild(row);
    });

    el.rawPreviewTextarea.value = buildFormattedCallSheetText();
  }

  async function copyCallSheetToClipboard() {
    if (!vaultData) return;
    const text = buildFormattedCallSheetText();
    el.rawPreviewTextarea.value = text;

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }

    if (!copied) {
      // iOS Safari / WebView synchronous textarea selection fallback
      el.rawPreviewWrap.classList.remove('hidden');
      el.rawPreviewTextarea.focus();
      el.rawPreviewTextarea.select();
      el.rawPreviewTextarea.setSelectionRange(0, text.length);
      try {
        copied = document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
    }

    if (copied) {
      playSettleChime();
      triggerMicroHaptic(18);
      showToast(vaultData.meta.copiedToast);
    } else {
      el.rawPreviewWrap.classList.remove('hidden');
      showToast('已展开结果原文，长按全选即可复制');
    }
  }

  /* =========================================================================
     15. EVENT BINDINGS & INITIALIZATION
     ========================================================================= */
  function initApp() {
    syncKbdModeFromHint();

    el.toggleKbdModeBtn.addEventListener('click', () => {
      const cur = el.passcodeInput.getAttribute('inputmode');
      const nextIsAlpha = cur === 'numeric';
      el.passcodeInput.setAttribute('inputmode', nextIsAlpha ? 'text' : 'numeric');
      el.toggleKbdModeBtn.textContent = nextIsAlpha ? '123' : 'ABC';
      el.passcodeInput.focus();
    });

    el.unlockForm.addEventListener('submit', handlePasscodeUnlock);

    el.soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem(STORAGE_KEYS.SOUND_PREF, soundEnabled ? '1' : '0');
      updateSoundButtonIcon();
      if (soundEnabled) {
        ensureAudioContext();
        playEscapementTick(0.7);
      }
      showToast(soundEnabled ? '已开启机械棘轮音效' : '已切换为静音模式');
    });

    el.passcodeSettingsBtn.addEventListener('click', openPasscodeSettingsSheet);
    el.lockNowBtn.addEventListener('click', lockImmediately);
    el.grandSlamBtn.addEventListener('click', triggerGrandSlamAll);

    el.ticketNoteInput.addEventListener('input', () => {
      el.rawPreviewTextarea.value = buildFormattedCallSheetText();
    });

    el.copyTicketBtn.addEventListener('click', copyCallSheetToClipboard);

    el.toggleRawPreviewBtn.addEventListener('click', () => {
      el.rawPreviewTextarea.value = buildFormattedCallSheetText();
      const isHidden = el.rawPreviewWrap.classList.toggle('hidden');
      el.toggleRawPreviewBtn.textContent = isHidden
        ? vaultData.meta.previewBtnText
        : '收起结果原文';
    });

    el.sheetCloseBtn.addEventListener('click', closeBottomSheet);
    el.sheetBackdrop.addEventListener('click', (e) => {
      if (e.target === el.sheetBackdrop) {
        closeBottomSheet();
      }
    });

    bindWheelGestures();
    window.addEventListener('resize', () => {
      if (vaultData) resizeWheelCanvas();
    });

    tryAutoSessionUnlock();
  }

  initApp();
})();
