// ССЫЛКА НА СЕРТИФИКАТ ЗОЛОТОГО ЯБЛОКА (откроется при нажатии на QR-код)
const giftUrl = "https://goldapple.ru";

// ФОТО ДЛЯ ФОНА (все 9 фотографий из папки bg-photos)
const backgroundPhotos = [
    "bg-photos/photo1.jpg",
    "bg-photos/photo2.jpg",
    "bg-photos/photo3.jpg",
    "bg-photos/photo4.jpg",
    "bg-photos/photo5.jpg",
    "bg-photos/photo6.jpg",
    "bg-photos/photo7.jpg",
    "bg-photos/photo8.jpg",
    "bg-photos/photo9.jpg"
];

// 9 ЭТАПОВ АДВЕНТ-КАЛЕНДАРЯ
const adventData = [
    {
        id: 1,
        type: "quiz",
        title: "Этап 1: Начало пути ❤️",
        photo: "quest-photos/q1.jpg",
        text: "С днём рождения, любимая! Сотри защитный слой с вариантов и ответь на первый вопрос:",
        question: "Где были сделаны эти фото?",
        options: ["Кюн-Таг", "Тропа предков", "Ергаки"],
        correctIndex: 1
    },
    {
        id: 2,
        type: "quiz",
        title: "Этап 2: Проверка на внимательность ✨",
        text: "Двигаемся дальше! Включи логику (и наше чувство юмора):",
        question: "Убери лишнее слово",
        options: ["Сосаться", "Шлёндра", "Я - позиция", "Синхрофазотрон"],
        correctIndex: 3
    },
    {
        id: 3,
        type: "quiz",
        title: "Этап 3: Историческая минутка 👑",
        text: "Проверим твои знания древней истории (или смекалку):",
        question: "Первая жена Александра Македонского?",
        options: ["Клеопатра", "Василиса", "Варвара", "5 поцелуев и можешь не отвечать 😘"],
        correctIndex: 3
    },
    {
        id: 4,
        type: "runaway",
        title: "Этап 4: Честный опрос 😇",
        text: "Ответь максимально искренне на один очень важный вопрос:",
        question: "Я когда-нибудь нервировал тебя?"
    },
    {
        id: 5,
        type: "quiz",
        title: "Этап 5: Воспоминания с высоты 🏔️",
        photo: "quest-photos/q4.jpg",
        text: "Посмотри на это фото и вспомни наши эмоции:",
        question: "Как называется эта лестница?",
        options: ["Огромная", "Крутая", "Ибаная"],
        correctIndex: 2
    },
    {
        id: 6,
        type: "quiz",
        title: "Этап 6: Гонки на выживание 🏎️",
        text: "Вопрос для истинных ценителей Формулы-1:",
        question: "Убери лишнего",
        options: ["Макс Ферстаппен", "Кими Антонелли", "Джордж Расселл", "Льюис Хэмилтон"],
        correctIndex: 2
    },
    {
        id: 7,
        type: "puzzle",
        title: "Этап 7: Собери это фото 🧩",
        puzzlePhoto: "quest-photos/q6.jpg",
        text: "Нажимай на кусочки рядом с пустой клеткой, чтобы собрать картинку целиком!"
    },
    {
        id: 8,
        type: "safe",
        title: "Этап 8: Взлом «Сейфа любви» 🔐",
        safeCode: "0419",
        safeHint: "Подсказка: Месяц и число знакомства (4 цифры)",
        text: "Последний замок перед финалом! Зелёный — цифра на своём месте, жёлтый — есть в коде, но стоит не там."
    },
    {
        id: 9,
        type: "final",
        title: "С Днём Рождения, Принцесска! 🎉❤️",
        text: "Принцесска! Ты умничка, прошла весь календарь. Я очень дорожу тобой и скучаю каждую секунду, даже когда нервирую тебя. Вот небольшой презент от меня — СКАНИРУЙ!"
    }
];

let unlockedCount = 1;
let newlyUnlockedId = null;
let finalOpenedOnce = false;
const grid = document.getElementById('calendarGrid');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModal');

function createBackgroundParticles(countPhotos = 12) {
    const container = document.getElementById('bgParticles');
    if (!container) return;

    const icons = ['❤️', '✨', '💖', '🌸', '💫'];
    for (let i = 0; i < 14; i++) {
        const span = document.createElement('span');
        span.className = 'particle';
        span.textContent = icons[i % icons.length];
        span.style.left = `${Math.random() * 100}%`;
        span.style.animationDuration = `${8 + Math.random() * 10}s`;
        span.style.animationDelay = `${Math.random() * 8}s`;
        span.style.fontSize = `${14 + Math.random() * 14}px`;
        container.appendChild(span);
    }

    if (backgroundPhotos.length > 0) {
        for (let i = 0; i < countPhotos; i++) {
            const frame = document.createElement('div');
            frame.className = 'polaroid-frame';
            const img = document.createElement('img');
            img.src = backgroundPhotos[i % backgroundPhotos.length];
            img.alt = '';
            img.onerror = () => { frame.style.display = 'none'; };

            frame.appendChild(img);
            frame.style.left = `${3 + Math.random() * 76}%`;
            frame.style.animationDuration = `${10 + Math.random() * 8}s`;
            frame.style.animationDelay = `${Math.random() * 10}s`;
            container.appendChild(frame);
        }
    }
}

// Запуск финального парада фотографий на переднем плане
function activateFinalCelebration() {
    const particlesContainer = document.getElementById('bgParticles');
    if (particlesContainer && !particlesContainer.classList.contains('foreground-mode')) {
        particlesContainer.classList.add('foreground-mode');
        grid.classList.add('dimmed');

        // Добавляем дополнительную волну мгновенно вылетающих фото спереди
        for (let i = 0; i < backgroundPhotos.length; i++) {
            const frame = document.createElement('div');
            frame.className = 'polaroid-frame';
            const img = document.createElement('img');
            img.src = backgroundPhotos[i];
            img.alt = '';
            img.onerror = () => { frame.style.display = 'none'; };

            frame.appendChild(img);
            frame.style.left = `${5 + (i * 10) % 75}%`;
            frame.style.animationDuration = `${9 + Math.random() * 5}s`;
            frame.style.animationDelay = `${i * 0.6}s`;
            particlesContainer.appendChild(frame);
        }
    }

    if (typeof confetti === 'function') {
        confetti({ particleCount: 140, spread: 85, origin: { y: 0.6 } });
    }

    // Добавляем кнопку внизу экрана для повторного открытия QR-кода
    if (!document.getElementById('reopenGiftBtn')) {
        const btn = document.createElement('button');
        btn.id = 'reopenGiftBtn';
        btn.type = 'button';
        btn.className = 'reopen-gift-btn';
        btn.textContent = '🎁 Открыть сюрприз снова';
        btn.addEventListener('click', () => {
            const finalItem = adventData.find((x) => x.type === 'final');
            if (finalItem) openModal(finalItem);
        });
        document.body.appendChild(btn);
    }
}

function renderCalendar() {
    grid.innerHTML = '';
    adventData.forEach((item) => {
        const cell = document.createElement('div');
        const isUnlocked = item.id <= unlockedCount;
        const isCompleted = item.id < unlockedCount || (item.type === 'final' && item.id <= unlockedCount);

        let extraClass = (item.id === newlyUnlockedId) ? ' just-unlocked' : '';
        cell.className = `cell ${isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked'}${extraClass}`;
        
        let icon = '🔒';
        let statusText = 'Закрыто';
        if (isCompleted && item.type !== 'final') {
            icon = '💖';
            statusText = 'Пройдено';
        } else if (isUnlocked) {
            icon = item.type === 'final' ? '👑' : '🎁';
            statusText = item.type === 'final' ? 'Подарок внутри!' : 'Нажми, чтобы открыть';
        }

        cell.innerHTML = `
            <div class="cell-icon">${icon}</div>
            <div class="cell-number">${item.id}</div>
            <div class="cell-status">${statusText}</div>
        `;

        if (isUnlocked) {
            cell.addEventListener('click', () => {
                cell.classList.add('opening');
                setTimeout(() => {
                    cell.classList.remove('opening');
                    openModal(item);
                }, 180);
            });
        }
        grid.appendChild(cell);
    });
    newlyUnlockedId = null;
}

function closeModalWithAnim(onClosedCallback) {
    if (!modalOverlay.classList.contains('active')) return;
    modalOverlay.classList.add('closing');
    setTimeout(() => {
        modalOverlay.classList.remove('active', 'closing');
        if (typeof onClosedCallback === 'function') {
            onClosedCallback();
        }
        // Если финальная 9-я ячейка уже была открыта — запускаем парад фото на переднем плане
        if (finalOpenedOnce) {
            activateFinalCelebration();
        }
    }, 340);
}

function openModal(item) {
    modalOverlay.classList.remove('closing');
    document.getElementById('modalBadge').textContent = `Этап ${item.id} из ${adventData.length}`;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalText').textContent = item.text;
    
    const photoWrap = document.getElementById('modalPhotoWrap');
    const photoImg = document.getElementById('modalPhoto');
    if (item.photo) {
        photoWrap.style.display = 'block';
        photoImg.src = item.photo;
        photoImg.onerror = () => { photoWrap.style.display = 'none'; };
    } else {
        photoWrap.style.display = 'none';
    }

    const quizSection = document.getElementById('quizSection');
    const gameSection = document.getElementById('gameSection');
    const giftSection = document.getElementById('giftSection');
    const optionsGrid = document.getElementById('optionsGrid');
    const feedbackMsg = document.getElementById('feedbackMsg');
    const gameFeedbackMsg = document.getElementById('gameFeedbackMsg');

    quizSection.style.display = 'none';
    gameSection.style.display = 'none';
    giftSection.style.display = 'none';
    optionsGrid.innerHTML = '';
    feedbackMsg.textContent = '';
    gameFeedbackMsg.textContent = '';

    if (item.type === 'final') {
        finalOpenedOnce = true;
        giftSection.style.display = 'block';
        const giftLinkEl = document.getElementById('giftLink');
        giftLinkEl.href = giftUrl;
        giftLinkEl.onclick = () => {
            activateFinalCelebration();
        };
        if (typeof confetti === 'function') {
            confetti({ particleCount: 180, spread: 90, origin: { y: 0.6 } });
        }
    } else if (item.type === 'runaway') {
        gameSection.style.display = 'block';
        initRunawayGame(item, gameFeedbackMsg);
    } else if (item.type === 'puzzle') {
        gameSection.style.display = 'block';
        initPuzzleGame(item, gameFeedbackMsg);
    } else if (item.type === 'safe') {
        gameSection.style.display = 'block';
        initSafeGame(item, gameFeedbackMsg);
    } else {
        quizSection.style.display = 'block';
        document.getElementById('questionText').textContent = item.question;

        item.options.forEach((optText, idx) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'scratch-wrapper';

            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.type = 'button';
            btn.textContent = optText;
            btn.addEventListener('click', () => handleAnswer(item, idx, feedbackMsg));

            const canvas = document.createElement('canvas');
            canvas.className = 'scratch-canvas';

            wrapper.appendChild(btn);
            wrapper.appendChild(canvas);
            optionsGrid.appendChild(wrapper);

            if (item.id < unlockedCount) {
                canvas.style.display = 'none';
            } else {
                setTimeout(() => initScratch(canvas), 30);
            }
        });
    }

    modalOverlay.classList.add('active');
}

function initScratch(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    canvas.width = rect.width;
    canvas.height = rect.height;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#f4acb7');
    grad.addColorStop(0.5, '#ffcad4');
    grad.addColorStop(1, '#f4acb7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 13px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Сотри меня ✨', canvas.width / 2, canvas.height / 2);

    let isDrawing = false;

    const getPos = (e) => {
        const r = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - r.left, y: clientY - r.top };
    };

    const scratch = (e) => {
        if (!isDrawing) return;
        if (e.cancelable) e.preventDefault();
        const pos = getPos(e);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
        ctx.fill();
        checkScratchedPercent(canvas, ctx);
    };

    canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('mousemove', scratch);
    window.addEventListener('mouseup', () => { isDrawing = false; });

    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, { passive: false });
    canvas.addEventListener('touchmove', scratch, { passive: false });
    window.addEventListener('touchend', () => { isDrawing = false; });
}

function checkScratchedPercent(canvas, ctx) {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) transparent++;
    }
    if (transparent / (pixels.length / 16) > 0.40) {
        canvas.style.display = 'none';
    }
}

function initRunawayGame(item, feedbackEl) {
    const container = document.getElementById('gameContainer');
    container.innerHTML = `
        <p class="question-text" style="text-align:center; margin-bottom:10px;">${item.question}</p>
        <div class="runaway-arena" id="runawayArena">
            <button type="button" class="btn-stay" id="btnNo">Нет, ни разу 😇</button>
            <button type="button" class="btn-runaway" id="btnYes" style="top: 95px; left: 50%; transform: translateX(-50%);">Да, было дело 😤</button>
        </div>
    `;

    const arena = document.getElementById('runawayArena');
    const btnNo = document.getElementById('btnNo');
    const btnYes = document.getElementById('btnYes');

    const funnyPhrases = [
        "Не поймаешь! 😜",
        "Ой, мимо! 🙈",
        "Даже не пытайся!",
        "Точно нет! 😂",
        "Не туда жмёшь!",
        "Я само спокойствие! 😇"
    ];
    let dodgeCount = 0;

    function moveButton(e) {
        if (e && e.cancelable) e.preventDefault();
        const arenaRect = arena.getBoundingClientRect();
        const btnRect = btnYes.getBoundingClientRect();

        const maxX = Math.max(10, arenaRect.width - btnRect.width - 14);
        const maxY = Math.max(65, arenaRect.height - btnRect.height - 12);

        const randX = 10 + Math.random() * (maxX - 10);
        const randY = 62 + Math.random() * (maxY - 62);

        btnYes.style.transform = 'none';
        btnYes.style.left = `${randX}px`;
        btnYes.style.top = `${randY}px`;
        btnYes.textContent = funnyPhrases[dodgeCount % funnyPhrases.length];
        dodgeCount++;
    }

    btnYes.addEventListener('touchstart', moveButton, { passive: false });
    btnYes.addEventListener('mouseenter', moveButton);
    btnYes.addEventListener('click', moveButton);

    btnNo.addEventListener('click', () => {
        completeStage(item, feedbackEl, '❤️ Вот и правильно! Я знал, что ты так скажешь!');
    });
}

function initPuzzleGame(item, feedbackEl) {
    const container = document.getElementById('gameContainer');
    container.innerHTML = '';

    const board = document.createElement('div');
    board.className = 'puzzle-board';
    container.appendChild(board);

    let tiles = Array.from({ length: 9 }, (_, i) => i);

    let emptyIdx = 8;
    let prevIdx = -1;
    for (let step = 0; step < 8; step++) {
        const neighbors = getNeighbors(emptyIdx).filter((n) => n !== prevIdx);
        const randNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        [tiles[emptyIdx], tiles[randNeighbor]] = [tiles[randNeighbor], tiles[emptyIdx]];
        prevIdx = emptyIdx;
        emptyIdx = randNeighbor;
    }

    const helpBtn = document.createElement('button');
    helpBtn.type = 'button';
    helpBtn.textContent = '✨ Собрать автоматически';
    helpBtn.style.cssText = 'display:block; margin: 12px auto 0; padding: 8px 16px; border-radius: 12px; border: 1.5px solid #ffb3c1; background: #fff0f3; color: #b51746; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer;';
    helpBtn.addEventListener('click', () => {
        tiles = Array.from({ length: 9 }, (_, i) => i);
        renderPuzzle();
        completeStage(item, feedbackEl, '🎉 Готово! Фото собрано, открываем следующий этап!');
    });
    container.appendChild(helpBtn);

    function getNeighbors(idx) {
        const res = [];
        const r = Math.floor(idx / 3);
        const c = idx % 3;
        if (r > 0) res.push(idx - 3);
        if (r < 2) res.push(idx + 3);
        if (c > 0) res.push(idx - 1);
        if (c < 2) res.push(idx + 1);
        return res;
    }

    function renderPuzzle() {
        board.innerHTML = '';
        tiles.forEach((tileVal, idx) => {
            const div = document.createElement('div');
            div.className = tileVal === 8 ? 'puzzle-tile empty' : 'puzzle-tile';
            if (tileVal !== 8) {
                const origRow = Math.floor(tileVal / 3);
                const origCol = tileVal % 3;
                div.style.backgroundImage = `url('${item.puzzlePhoto}')`;
                div.style.backgroundPosition = `-${origCol * 84}px -${origRow * 84}px`;
                div.addEventListener('click', () => {
                    const currEmpty = tiles.indexOf(8);
                    if (getNeighbors(currEmpty).includes(idx)) {
                        [tiles[currEmpty], tiles[idx]] = [tiles[idx], tiles[currEmpty]];
                        renderPuzzle();
                        if (tiles.every((v, i) => v === i)) {
                            completeStage(item, feedbackEl, '🎉 Умничка! Фото собрано, открываем следующий этап!');
                        }
                    }
                });
            }
            board.appendChild(div);
        });
    }

    renderPuzzle();
}

function initSafeGame(item, feedbackEl) {
    const container = document.getElementById('gameContainer');
    container.innerHTML = `
        <div class="safe-hint">${item.safeHint}</div>
        <div class="safe-history" id="safeHistory"></div>
        <div class="safe-display" id="safeDisplay">
            <div class="safe-digit"></div>
            <div class="safe-digit"></div>
            <div class="safe-digit"></div>
            <div class="safe-digit"></div>
        </div>
        <div class="safe-keypad" id="safeKeypad"></div>
    `;

    let currentInput = '';
    const displayCells = container.querySelectorAll('.safe-digit');
    const historyEl = document.getElementById('safeHistory');
    const keypad = document.getElementById('safeKeypad');

    function updateDisplay() {
        displayCells.forEach((cell, i) => {
            cell.textContent = currentInput[i] || '';
        });
    }

    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'OK'];
    keys.forEach((key) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = (key === '⌫' || key === 'OK') ? 'key-btn action' : 'key-btn';
        btn.textContent = key;

        btn.addEventListener('click', () => {
            if (key === '⌫') {
                currentInput = currentInput.slice(0, -1);
                updateDisplay();
            } else if (key === 'OK') {
                if (currentInput.length < 4) {
                    feedbackEl.style.color = '#e11d48';
                    feedbackEl.textContent = 'Введи все 4 цифры!';
                    return;
                }
                checkSafeAttempt(currentInput);
            } else if (currentInput.length < 4) {
                currentInput += key;
                updateDisplay();
            }
        });
        keypad.appendChild(btn);
    });

    function checkSafeAttempt(guess) {
        const secret = item.safeCode;
        const row = document.createElement('div');
        row.className = 'safe-attempt';

        for (let i = 0; i < 4; i++) {
            const cell = document.createElement('div');
            cell.className = 'attempt-cell';
            cell.textContent = guess[i];

            if (guess[i] === secret[i]) {
                cell.classList.add('exact');
            } else if (secret.includes(guess[i])) {
                cell.classList.add('present');
            } else {
                cell.classList.add('absent');
            }
            row.appendChild(cell);
        }

        historyEl.appendChild(row);
        historyEl.scrollTop = historyEl.scrollHeight;

        if (guess === secret) {
            completeStage(item, feedbackEl, '🔓 Сейф открыт! Финальный подарок ждёт в 9-й ячейке!');
        } else {
            feedbackEl.style.color = '#e11d48';
            feedbackEl.textContent = 'Не тот код, смотри подсказки по цветам и пробуй ещё!';
            currentInput = '';
            updateDisplay();
        }
    }
}

function completeStage(item, feedbackEl, successText) {
    feedbackEl.style.color = '#16a34a';
    feedbackEl.textContent = successText;
    
    if (typeof confetti === 'function') {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 } });
    }

    const shouldUnlockNext = item.id >= unlockedCount;

    setTimeout(() => {
        closeModalWithAnim(() => {
            if (shouldUnlockNext) {
                unlockedCount = item.id + 1;
                newlyUnlockedId = unlockedCount;
                renderCalendar();
            }
        });
    }, 1050);
}

function handleAnswer(item, selectedIdx, feedbackEl) {
    if (selectedIdx === item.correctIndex) {
        completeStage(item, feedbackEl, '🎉 Правильно! Следующая ячейка открыта!');
    } else {
        feedbackEl.style.color = '#e11d48';
        feedbackEl.textContent = '🙈 Не-а, попробуй стереть другой вариант!';
    }
}

closeModalBtn.onclick = () => closeModalWithAnim();
modalOverlay.onclick = (e) => {
    if (e.target === modalOverlay) closeModalWithAnim();
};

const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let musicStarted = false;

if (bgMusic && musicBtn) {
    bgMusic.volume = 0.35;

    function toggleMusic() {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicBtn.textContent = '🎵';
                musicBtn.classList.add('playing');
                musicStarted = true;
            }).catch(() => {});
        } else {
            bgMusic.pause();
            musicBtn.textContent = '🔇';
            musicBtn.classList.remove('playing');
        }
    }

    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMusic();
    });

    document.addEventListener('click', () => {
        if (!musicStarted && bgMusic.paused) {
            bgMusic.play().then(() => {
                musicBtn.textContent = '🎵';
                musicBtn.classList.add('playing');
                musicStarted = true;
            }).catch(() => {});
        }
    }, { once: true });
}

createBackgroundParticles(12);
renderCalendar();
