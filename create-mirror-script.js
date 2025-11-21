// Список всех доступных ботов
const availableBots = [
    {
        id: 1,
        name: "Funstat Bot",
        category: "search",
        url: "https://t.me/Fanstatr0t0bot?start=0101C2633E7101000000",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/banner7.jpg"
    },
    {
        id: 2,
        name: "Himera Bot",
        category: "search",
        url: "https://t.me/HimeraSearch9kNBot?start=994270689",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/photo_2025-11-21_02-42-59.jpg"
    },
    {
        id: 3,
        name: "Vektor Bot",
        category: "search",
        url: "https://Vektor.ink?start=r_ExMSg2pDD3",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/banner1.jpg"
    },
    {
        id: 4,
        name: "Detectiv Bot",
        category: "search",
        url: "https://t.me/Detectivr0bot",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/banner2.jpg"
    },
    {
        id: 5,
        name: "Enigma Bot",
        category: "search",
        url: "https://t.me/Zelenka_Lzt_Bot?start=I82M3H7M",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/banner6.jpg"
    },
    {
        id: 6,
        name: "Sherlock Bot",
        category: "search",
        url: "https://t.me/WierlockBot?start=_ref_e0kJAx_HtOWkk",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/banner5.jpg"
    },
    {
        id: 7,
        name: "OYX VPN Bot",
        category: "vpn",
        url: "https://t.me/Vpn_OYXbot",
        image: "https://raw.githubusercontent.com/akniyet155/logo/main/logo1.jpg"
    },
    {
        id: 8,
        name: "VPN Bot",
        category: "vpn",
        url: "https://t.me/B0tvpnbot?start=SS0yOTM",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/banner8.jpg"
    },
    {
        id: 9,
        name: "Dedakino Bot",
        category: "movies",
        url: "https://t.me/Dedakinobot?start=997_10807356",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/dedakinobot.jpg"
    },
    {
        id: 10,
        name: "Kinoonik Bot",
        category: "movies",
        url: "https://t.me/KinoonikRobot",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/kinoonik.jpg"
    },
    {
        id: 11,
        name: "Конструктор киноботов",
        category: "builders",
        url: "https://t.me/youGenBot?start=997_8687005",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/constructor.jpg"
    },
    {
        id: 12,
        name: "Пранк бот",
        category: "other",
        url: "https://t.me/Dialogos_bot?start=6194881474",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/prank.jpg"
    },
    {
        id: 13,
        name: "SubGram",
        category: "ads",
        url: "https://t.me/subgram_officialbot?start=UUOjaTW",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/subgram.jpg"
    },
    {
        id: 14,
        name: "BuyAd",
        category: "ads",
        url: "https://t.me/buyad_robot?start=997_10810611",
        image: "https://raw.githubusercontent.com/akniyet155/image1/main/adv.jpg"
    }
];

// Выбранные боты с реферальными ссылками
let selectedBots = {}; // { botId: referralUrl }

// Конфигурация зеркала
let mirrorConfig = {};

// Загруженное изображение логотипа (base64)
let logoBase64 = null;

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    loadBotSelector();
    setupPreviewUpdates();
    setupColorPickers();
    setupLogoUpload();
});

// Загрузка селектора ботов с реферальными ссылками
function loadBotSelector() {
    const container = document.getElementById('botsWithRefs');
    
    availableBots.forEach(bot => {
        const botItem = document.createElement('div');
        botItem.className = 'form-group';
        botItem.style.cssText = 'background: rgba(0, 20, 40, 0.6); border: 2px solid rgba(0, 123, 255, 0.3); border-radius: 12px; padding: 20px; margin-bottom: 15px;';
        
        botItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 10px;">
                <img src="${bot.image}" alt="${bot.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 10px;" onerror="this.src='https://via.placeholder.com/60'">
                <div style="flex: 1;">
                    <h4 style="color: #00ffff; margin: 0 0 5px 0;">${bot.name}</h4>
                    <span style="font-size: 12px; color: #b0b8c8;">По умолчанию: ${bot.url}</span>
                </div>
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                    <input type="checkbox" id="bot_${bot.id}" data-bot-id="${bot.id}" style="width: 20px; height: 20px; cursor: pointer;">
                    <span style="color: #00d4ff;">Добавить</span>
                </label>
            </div>
            <div id="refField_${bot.id}" style="display: none;">
                <label style="color: #00d4ff; margin-bottom: 5px; display: block; font-size: 14px;">Ваша реферальная ссылка:</label>
                <input type="url" id="refUrl_${bot.id}" placeholder="${bot.url}" 
                    style="width: 100%; padding: 10px; background: rgba(0, 20, 40, 0.8); border: 2px solid rgba(0, 123, 255, 0.4); border-radius: 8px; color: #fff; font-size: 13px;">
                <small style="color: #b0b8c8; margin-top: 5px; display: block;">Оставьте пустым для использования стандартной ссылки</small>
            </div>
        `;
        
        container.appendChild(botItem);
        
        // Обработчик чекбокса
        const checkbox = botItem.querySelector(`#bot_${bot.id}`);
        const refField = botItem.querySelector(`#refField_${bot.id}`);
        
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                refField.style.display = 'block';
                botItem.style.borderColor = 'rgba(0, 212, 255, 0.8)';
                botItem.style.background = 'rgba(0, 123, 255, 0.2)';
            } else {
                refField.style.display = 'none';
                botItem.style.borderColor = 'rgba(0, 123, 255, 0.3)';
                botItem.style.background = 'rgba(0, 20, 40, 0.6)';
                delete selectedBots[bot.id];
            }
            updateSelectedCount();
        });
    });
}

// Переключение выбора бота
function updateSelectedCount() {
    const count = Object.keys(selectedBots).length;
    document.getElementById('selectedCount').textContent = count;
}

// Обновление предпросмотра в реальном времени
function setupPreviewUpdates() {
    document.getElementById('mirrorName').addEventListener('input', (e) => {
        document.getElementById('previewName').textContent = e.target.value || 'Название приложения';
    });
    
    document.getElementById('mirrorDescription').addEventListener('input', (e) => {
        document.getElementById('previewDesc').textContent = e.target.value || 'Описание приложения';
    });
}

// Настройка цветовых пикеров
function setupColorPickers() {
    const updateColorPreview = () => {
        document.getElementById('colorPreview1').style.backgroundColor = document.getElementById('primaryColor').value;
        document.getElementById('colorPreview2').style.backgroundColor = document.getElementById('accentColor').value;
        document.getElementById('colorPreview3').style.backgroundColor = document.getElementById('bgColor').value;
    };
    
    document.getElementById('primaryColor').addEventListener('input', updateColorPreview);
    document.getElementById('accentColor').addEventListener('input', updateColorPreview);
    document.getElementById('bgColor').addEventListener('input', updateColorPreview);
    
    // Инициализация
    updateColorPreview();
}

// Настройка загрузки логотипа
function setupLogoUpload() {
    const logoInput = document.getElementById('mirrorLogo');
    const logoPreview = document.getElementById('logoPreview');
    const logoPreviewImg = document.getElementById('logoPreviewImg');
    
    logoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) {
            logoBase64 = null;
            logoPreview.style.display = 'none';
            return;
        }
        
        // Проверка типа файла
        if (!file.type.startsWith('image/')) {
            alert('❗ Пожалуйста, выберите файл изображения');
            logoInput.value = '';
            return;
        }
        
        // Проверка размера (макс 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('❗ Размер файла не должен превышать 2MB');
            logoInput.value = '';
            return;
        }
        
        // Чтение файла как base64
        const reader = new FileReader();
        reader.onload = (event) => {
            logoBase64 = event.target.result;
            logoPreviewImg.src = logoBase64;
            logoPreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    });
}

// Переход к следующему шагу
function nextStep(stepNumber) {
    // Валидация текущего шага
    if (stepNumber === 2) {
        const name = document.getElementById('mirrorName').value.trim();
        const token = document.getElementById('botToken').value.trim();
        
        if (!name) {
            alert('❗ Пожалуйста, введите название приложения');
            return;
        }
        
        if (!token) {
            alert('❗ Пожалуйста, введите токен вашего бота');
            return;
        }
        
        // Базовая проверка формата токена
        if (!token.match(/^\d+:[A-Za-z0-9_-]+$/)) {
            alert('❗ Неверный формат токена. Токен должен быть вида: 1234567890:ABCdefGHIjklMNOpqrsTUVwxyz');
            return;
        }
    }
    
    // Скрываем все шаги
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    
    // Показываем нужный шаг
    document.getElementById('step' + stepNumber).classList.add('active');
    
    // Обновляем индикатор
    updateStepIndicator(stepNumber);
}

// Переход к предыдущему шагу
function prevStep(stepNumber) {
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    document.getElementById('step' + stepNumber).classList.add('active');
    updateStepIndicator(stepNumber);
}

// Обновление индикатора шагов
function updateStepIndicator(currentStep) {
    document.querySelectorAll('.step-item').forEach(item => {
        const stepNum = parseInt(item.dataset.step);
        
        item.classList.remove('active', 'completed');
        
        if (stepNum === currentStep) {
            item.classList.add('active');
        } else if (stepNum < currentStep) {
            item.classList.add('completed');
        }
    });
}

// Генерация зеркала
async function generateMirror() {
    // Собираем выбранных ботов с реф. ссылками
    availableBots.forEach(bot => {
        const checkbox = document.getElementById(`bot_${bot.id}`);
        if (checkbox && checkbox.checked) {
            const refUrl = document.getElementById(`refUrl_${bot.id}`).value.trim();
            selectedBots[bot.id] = refUrl || bot.url;
        }
    });
    
    if (Object.keys(selectedBots).length === 0) {
        alert('❗ Выберите хотя бы одного бота');
        return;
    }
    
    // Проверка токена
    const botToken = document.getElementById('botToken').value.trim();
    if (!botToken) {
        alert('❗ Введите токен вашего бота');
        return;
    }
    
    // Собираем конфигурацию
    mirrorConfig = {
        app: {
            name: document.getElementById('mirrorName').value || 'Mini App',
            description: document.getElementById('mirrorDescription').value || 'Полезные боты Telegram',
            logo: logoBase64 || 'https://raw.githubusercontent.com/akniyet155/logo/main/logoyx.jpg',
            contact: document.getElementById('mirrorContact').value || '@support'
        },
        design: {
            primaryColor: document.getElementById('primaryColor').value,
            accentColor: document.getElementById('accentColor').value,
            bgColor: document.getElementById('bgColor').value,
            bgImage: document.getElementById('bgImage').value || ''
        },
        bots: Object.keys(selectedBots).map(botId => {
            const bot = availableBots.find(b => b.id == botId);
            return {
                ...bot,
                url: selectedBots[botId]
            };
        }),
        createdAt: new Date().toISOString()
    };
    
    // Генерируем уникальный ID
    const mirrorId = generateMirrorId();
    
    // Сохраняем в localStorage
    localStorage.setItem('mirror_' + mirrorId, JSON.stringify(mirrorConfig));
    
    // Генерируем URL приложения
    const baseUrl = window.location.origin + window.location.pathname.replace('admin/create-mirror.html', '');
    const mirrorUrl = baseUrl + 'index.html?mirror=' + mirrorId;
    
    // Переходим на шаг 4 и показываем процесс настройки
    nextStep(4);
    
    // Запускаем автоматическую настройку
    await setupBotAutomatically(botToken, mirrorUrl, mirrorConfig.app.name);
}

// Автоматическая настройка бота через Bot API
async function setupBotAutomatically(botToken, appUrl, appName) {
    const stepValidate = document.getElementById('step-validate');
    const stepSetup = document.getElementById('step-setup');
    const stepComplete = document.getElementById('step-complete');
    const successResult = document.getElementById('successResult');
    const errorResult = document.getElementById('errorResult');
    
    try {
        // Шаг 1: Валидация токена
        stepValidate.classList.add('active');
        stepValidate.querySelector('.step-icon').textContent = '⏳';
        
        const validateResponse = await fetch(`https://api.telegram.org/bot${botToken}/getMe`);
        const validateResult = await validateResponse.json();
        
        if (!validateResult.ok) {
            throw new Error('Неверный токен бота. Проверьте токен и попробуйте снова.');
        }
        
        const botInfo = validateResult.result;
        const botUsername = botInfo.username;
        
        stepValidate.classList.remove('active');
        stepValidate.classList.add('completed');
        stepValidate.querySelector('.step-icon').textContent = '✅';
        
        // Небольшая задержка для визуального эффекта
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Шаг 2: Настройка приложения
        stepSetup.classList.add('active');
        stepSetup.querySelector('.step-icon').textContent = '⏳';
        
        // Устанавливаем Menu Button с Mini App
        const menuResponse = await fetch(`https://api.telegram.org/bot${botToken}/setChatMenuButton`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                menu_button: {
                    type: 'web_app',
                    text: appName,
                    web_app: {
                        url: appUrl
                    }
                }
            })
        });
        
        const menuResult = await menuResponse.json();
        
        if (!menuResult.ok) {
            throw new Error(menuResult.description || 'Ошибка при настройке меню бота');
        }
        
        stepSetup.classList.remove('active');
        stepSetup.classList.add('completed');
        stepSetup.querySelector('.step-icon').textContent = '✅';
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Шаг 3: Завершение
        stepComplete.classList.add('active');
        stepComplete.querySelector('.step-icon').textContent = '⏳';
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        stepComplete.classList.remove('active');
        stepComplete.classList.add('completed');
        stepComplete.querySelector('.step-icon').textContent = '✅';
        
        // Показываем успешный результат
        document.getElementById('botName').textContent = botInfo.first_name;
        document.getElementById('botUsername').textContent = '@' + botUsername;
        document.getElementById('openBotLink').href = 'https://t.me/' + botUsername;
        
        successResult.style.display = 'block';
        
    } catch (error) {
        // Отображаем ошибку
        const activeStep = document.querySelector('.progress-step.active');
        if (activeStep) {
            activeStep.classList.remove('active');
            activeStep.classList.add('error');
            activeStep.querySelector('.step-icon').textContent = '❌';
        }
        
        document.getElementById('errorMessage').textContent = error.message;
        errorResult.style.display = 'block';
        
        console.error('Setup error:', error);
    }
}

// Повторная попытка настройки
function retrySetup() {
    // Сброс состояния
    document.querySelectorAll('.progress-step').forEach(step => {
        step.classList.remove('active', 'completed', 'error');
        step.querySelector('.step-icon').textContent = '⏹';
    });
    
    document.getElementById('successResult').style.display = 'none';
    document.getElementById('errorResult').style.display = 'none';
    
    // Возвращаемся на первый шаг
    prevStep(1);
}

// Генерация уникального ID
function generateMirrorId() {
    return 'mirror_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Копирование в буфер обмена
function copyToClipboard() {
    const url = document.getElementById('generatedUrl').textContent;
    
    navigator.clipboard.writeText(url).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✅ Скопировано!';
        btn.style.background = 'rgba(0, 200, 100, 0.8)';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    }).catch(err => {
        alert('Ошибка копирования: ' + err);
    });
}

// Скачивание конфигурации (удалено - клиент не должен видеть код)
