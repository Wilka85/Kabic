// Конфигурация приложения
const AppConfig = {
    // Тестовые учетные данные
    testUsers: [
        {
            id: 1,
            fullname: "Иванов Иван Иванович",
            employeeNumber: "EMP001",
            password: "password123",
            department: "Отдел разработки",
            position: "Старший разработчик"
        },
        {
            id: 2,
            fullname: "Петрова Анна Сергеевна",
            employeeNumber: "EMP002",
            password: "password456",
            department: "Отдел кадров",
            position: "HR-менеджер"
        },
        {
            id: 3,
            fullname: "Сидоров Алексей Владимирович",
            employeeNumber: "EMP003",
            password: "password789",
            department: "Финансовый отдел",
            position: "Бухгалтер"
        }
    ],
    
    // Настройки localStorage
    storageKey: 'employee_auth_data',
    
    // Время имитации загрузки (мс)
    simulatedDelay: 800
};

// Основной класс приложения
class EmployeeAuthApp {
    constructor() {
        this.initElements();
        this.bindEvents();
        this.init();
    }
    
    // Инициализация DOM элементов
    initElements() {
        this.loginForm = document.getElementById('login-form');
        this.passwordEye = document.getElementById('password-eye');
        this.passwordInput = document.getElementById('password');
        this.fullnameInput = document.getElementById('fullname');
        this.employeeNumberInput = document.getElementById('employee-number');
        this.errorAlert = document.getElementById('error-alert');
        this.successAlert = document.getElementById('success-alert');
        this.errorText = document.getElementById('error-text');
        this.successText = document.getElementById('success-text');
        this.loginBtn = document.getElementById('login-btn');
        this.originalBtnText = this.loginBtn.innerHTML;
    }
    
    // Инициализация приложения
    init() {
        this.hideAlerts();
        this.checkSavedCredentials();
    }
    
    // Привязка событий
    bindEvents() {
        // Обработчик формы входа
        this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        
        // Обработчик иконки глаза
        this.passwordEye.addEventListener('click', () => this.togglePasswordVisibility());
        
        // Обработчики очистки ошибок при вводе
        this.fullnameInput.addEventListener('input', () => this.hideAlerts());
        this.employeeNumberInput.addEventListener('input', () => this.hideAlerts());
        this.passwordInput.addEventListener('input', () => this.hideAlerts());
    }
    
    // Обработка входа
    async handleLogin(e) {
        e.preventDefault();
        
        // Получаем данные из формы
        const credentials = this.getFormData();
        
        // Валидация
        if (!this.validateForm(credentials)) {
            return;
        }
        
        // Показываем спиннер загрузки
        this.showLoading(true);
        
        // Имитация задержки сети
        await this.simulateNetworkDelay();
        
        // Проверка учетных данных
        const user = this.authenticate(credentials);
        
        if (user) {
            // Успешная авторизация
            this.handleSuccessfulLogin(user);
        } else {
            // Неудачная авторизация
            this.handleFailedLogin();
        }
        
        // Скрываем спиннер загрузки
        this.showLoading(false);
    }
    
    // Получение данных из формы
    getFormData() {
        return {
            fullname: this.fullnameInput.value.trim(),
            employeeNumber: this.employeeNumberInput.value.trim().toUpperCase(),
            password: this.passwordInput.value
        };
    }
    
    // Валидация формы
    validateForm(data) {
        // Проверка на пустые поля
        if (!data.fullname || !data.employeeNumber || !data.password) {
            this.showError('Все поля обязательны для заполнения');
            return false;
        }
        
        // Проверка формата табельного номера
        if (!/^EMP\d{3}$/.test(data.employeeNumber)) {
            this.showError('Табельный номер должен быть в формате EMP001');
            return false;
        }
        
        // Проверка минимальной длины пароля
        if (data.password.length < 6) {
            this.showError('Пароль должен содержать не менее 6 символов');
            return false;
        }
        
        return true;
    }
    
    // Аутентификация пользователя
    authenticate(credentials) {
        return AppConfig.testUsers.find(user => 
            user.fullname.toLowerCase() === credentials.fullname.toLowerCase() &&
            user.employeeNumber === credentials.employeeNumber &&
            user.password === credentials.password
        );
    }
    
    // Обработка успешного входа
    handleSuccessfulLogin(user) {
        // Сохраняем данные пользователя
        this.saveUserData(user);
        
        // Показываем сообщение об успехе
        this.showSuccess(`Добро пожаловать, ${user.fullname.split(' ')[1]}!`);
        
        // Очищаем форму
        this.loginForm.reset();
        
        // Возвращаем иконку глаза в исходное состояние
        this.resetPasswordEye();
        
        // Имитация перехода в личный кабинет
        setTimeout(() => {
            console.log('Переход в личный кабинет...', user);
            // Здесь будет переход на страницу личного кабинета
            // window.location.href = 'dashboard.html';
            
            // Для демонстрации - сброс формы через 3 секунды
            setTimeout(() => {
                this.hideAlerts();
            }, 3000);
        }, 1500);
    }
    
    // Обработка неудачного входа
    handleFailedLogin() {
        this.showError('Неверные учетные данные. Проверьте ФИО, табельный номер и пароль.');
        this.shakeForm();
    }
    
    // Показать/скрыть пароль
    togglePasswordVisibility() {
        const type = this.passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        this.passwordInput.setAttribute('type', type);
        
        // Меняем иконку
        const icon = this.passwordEye.querySelector('i');
        icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
        
        // Добавляем анимацию клика
        this.passwordEye.classList.add('eye-click');
        setTimeout(() => {
            this.passwordEye.classList.remove('eye-click');
        }, 300);
        
        // Подсвечиваем активное состояние
        if (type === 'text') {
            this.passwordEye.classList.add('active');
        } else {
            this.passwordEye.classList.remove('active');
        }
    }
    
    // Сбросить иконку глаза в исходное состояние
    resetPasswordEye() {
        this.passwordInput.setAttribute('type', 'password');
        const icon = this.passwordEye.querySelector('i');
        icon.className = 'fas fa-eye';
        this.passwordEye.classList.remove('active');
    }
    
    // Показать ошибку
    showError(message) {
        this.errorText.textContent = message;
        this.errorAlert.classList.remove('d-none');
        this.errorAlert.classList.add('fade-in');
        this.successAlert.classList.add('d-none');
    }
    
    // Показать успех
    showSuccess(message) {
        this.successText.textContent = message;
        this.successAlert.classList.remove('d-none');
        this.successAlert.classList.add('fade-in');
        this.errorAlert.classList.add('d-none');
    }
    
    // Скрыть все уведомления
    hideAlerts() {
        this.errorAlert.classList.add('d-none');
        this.successAlert.classList.add('d-none');
    }
    
    // Анимация тряски формы
    shakeForm() {
        this.loginForm.classList.add('shake');
        setTimeout(() => {
            this.loginForm.classList.remove('shake');
        }, 500);
    }
    
    // Показать/скрыть спиннер загрузки
    showLoading(show) {
        if (show) {
            this.loginBtn.disabled = true;
            this.loginBtn.innerHTML = `
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Авторизация...
            `;
        } else {
            this.loginBtn.disabled = false;
            this.loginBtn.innerHTML = this.originalBtnText;
        }
    }
    
    // Имитация задержки сети
    simulateNetworkDelay() {
        return new Promise(resolve => {
            setTimeout(resolve, AppConfig.simulatedDelay);
        });
    }
    
    // Сохранение данных пользователя
    saveUserData(user) {
        const userData = {
            ...user,
            lastLogin: new Date().toISOString(),
            sessionId: this.generateSessionId()
        };
        
        localStorage.setItem(AppConfig.storageKey, JSON.stringify(userData));
    }
    
    // Проверка сохраненных учетных данных
    checkSavedCredentials() {
        const savedData = localStorage.getItem(AppConfig.storageKey);
        
        if (savedData) {
            try {
                const userData = JSON.parse(savedData);
                console.log('Найдены сохраненные данные:', userData.fullname);
                
                // Автозаполнение формы (опционально, можно закомментировать)
                // this.fullnameInput.value = userData.fullname;
                // this.employeeNumberInput.value = userData.employeeNumber;
            } catch (error) {
                console.error('Ошибка чтения сохраненных данных:', error);
                localStorage.removeItem(AppConfig.storageKey);
            }
        }
    }
    
    // Генерация ID сессии
    generateSessionId() {
        return 'session_' + Math.random().toString(36).substr(2, 9);
    }
}


// Инициализация приложения при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    const app = new EmployeeAuthApp();
    
    // Экспорт в глобальную область видимости для отладки
    window.EmployeeAuthApp = app;
    
    console.log('Приложение авторизации сотрудника загружено');
});

// В существующем файле js/main.js

// Функция для загрузки разделов
function loadSection(section) {
    const contentArea = document.getElementById('content-area');
    
    switch(section) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'profile':
            loadProfile();
            break;
        case 'requests':
            loadRequestsSection(); // ← Добавляем эту строку
            break;
        case 'tasks':
            loadTasks();
            break;
        // ... другие разделы
        default:
            contentArea.innerHTML = `
                <div class="alert alert-info">
                    <i class="bi bi-info-circle me-2"></i>
                    Выберите раздел в меню для начала работы
                </div>
            `;
    }
    
    // Обновляем активный пункт меню
    updateActiveNav(section);
}

// Добавьте эту функцию после loadSection()
function loadRequestsSection() {
    fetch('requests.html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('content-area').innerHTML = html;
            
            // Initialize requests system
            if (typeof requestsSystem !== 'undefined') {
                requestsSystem.init();
            } else {
                // Load requests system if not already loaded
                const script = document.createElement('script');
                script.src = 'js/requests.js';
                document.head.appendChild(script);
            }
        })
        .catch(error => {
            console.error('Error loading requests section:', error);
            document.getElementById('content-area').innerHTML = `
                <div class="alert alert-danger">
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    Ошибка загрузки раздела заявок
                </div>
            `;
        });
}

// И добавьте обработчик клика для навигации в конце файла:
document.addEventListener('DOMContentLoaded', function() {
    // ... существующий код ...
    
    // Добавьте обработчики для навигации
    document.getElementById('nav-requests').addEventListener('click', function(e) {
        e.preventDefault();
        loadSection('requests');
    }); 
    
    // ... другие обработчики ...
});