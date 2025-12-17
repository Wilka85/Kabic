// settings.js - Система настроек для Беларуси

class SettingsSystem {
    constructor() {
        this.settings = {};
        this.init();
    }

    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.loadUserData();
        this.setupTabs();
        this.applySettings();
    }

    loadSettings() {
        const saved = localStorage.getItem('user-settings');
        if (saved) {
            this.settings = JSON.parse(saved);
        } else {
            this.settings = this.getDefaultSettings();
            this.saveSettings();
        }
    }

    getDefaultSettings() {
        return {
            general: {
                language: 'ru',
                timezone: '+3',
                dateFormat: 'dd.mm.yyyy',
                currency: 'BYN',
                autoSave: true,
                animations: true
            },
            profile: {
                displayName: 'Иван Петров',
                jobTitle: 'Разработчик',
                department: 'it',
                phone: '+375 (29) 123-45-67',
                email: 'ivan.petrov@company.by',
                city: 'minsk'
            },
            notifications: {
                emailTasks: true,
                emailRequests: true,
                emailNews: false,
                emailEvents: true,
                pushMessages: true,
                pushComments: true,
                pushMentions: true,
                pushDeadlines: true,
                frequency: 'immediate',
                notifyFrom: '09:00',
                notifyTo: '18:00'
            },
            appearance: {
                theme: 'light',
                accentColor: 'primary',
                fontSize: 'normal',
                density: 'normal'
            },
            privacy: {
                visibility: 'team',
                allowMessages: true,
                allowTags: true,
                seeOnlineStatus: true,
                seeLastSeen: true,
                activityLogging: true,
                personalizedAds: false,
                analytics: true
            },
            security: {
                twoFactorAuth: false
            }
        };
    }

    saveSettings() {
        localStorage.setItem('user-settings', JSON.stringify(this.settings));
    }

    applySettings() {
        // Применяем тему
        this.applyTheme(this.settings.appearance.theme);
        
        // Применяем акцентный цвет
        this.applyAccentColor(this.settings.appearance.accentColor);
        
        // Применяем размер шрифта
        this.applyFontSize(this.settings.appearance.fontSize);
        
        // Применяем плотность интерфейса
        this.applyDensity(this.settings.appearance.density);
        
        // Заполняем формы
        this.populateForms();
        
        // Обновляем UI пользователя
        this.updateUserUI();
    }

    applyTheme(theme) {
        if (theme === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.body.setAttribute('data-bs-theme', prefersDark ? 'dark' : 'light');
        } else {
            document.body.setAttribute('data-bs-theme', theme);
        }
    }

    applyAccentColor(color) {
        const colors = {
            primary: '#1e3c72',
            success: '#28a745',
            info: '#17a2b8',
            warning: '#ffc107',
            danger: '#dc3545',
            purple: '#6f42c1'
        };
        
        document.documentElement.style.setProperty('--primary-color', colors[color] || colors.primary);
    }

    applyFontSize(size) {
        const sizes = {
            'small': '0.875rem',
            'normal': '1rem',
            'large': '1.125rem',
            'x-large': '1.25rem'
        };
        
        document.documentElement.style.fontSize = sizes[size] || '1rem';
    }

    applyDensity(density) {
        document.body.classList.remove('density-compact', 'density-comfortable');
        if (density !== 'normal') {
            document.body.classList.add(`density-${density}`);
        }
    }

    loadUserData() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            const user = JSON.parse(userData);
            this.settings.profile = { ...this.settings.profile, ...user };
        }
    }

    updateUserUI() {
        const userName = document.getElementById('userName');
        const userPosition = document.getElementById('userPosition');
        
        if (userName) userName.textContent = this.settings.profile.displayName;
        if (userPosition) userPosition.textContent = this.settings.profile.jobTitle;
    }

    populateForms() {
        this.populateGeneralForm();
        this.populateProfileForm();
        this.populateNotificationsForm();
        this.populateAppearanceForm();
        this.populatePrivacyForm();
        this.populateSecurityForm();
    }

    populateGeneralForm() {
        const form = document.getElementById('generalForm');
        if (!form) return;
        
        const data = this.settings.general;
        
        form.querySelector('#language').value = data.language;
        form.querySelector('#timezone').value = data.timezone;
        form.querySelector('#dateFormat').value = data.dateFormat;
        form.querySelector('#currency').value = data.currency;
        form.querySelector('#autoSave').checked = data.autoSave;
        form.querySelector('#animations').checked = data.animations;
    }

    populateProfileForm() {
        const form = document.getElementById('profileForm');
        if (!form) return;
        
        const data = this.settings.profile;
        
        form.querySelector('#displayName').value = data.displayName;
        form.querySelector('#jobTitle').value = data.jobTitle;
        form.querySelector('#department').value = data.department;
        form.querySelector('#phone').value = data.phone;
        form.querySelector('#email').value = data.email;
        form.querySelector('#city').value = data.city;
    }

    populateNotificationsForm() {
        const form = document.getElementById('notificationsForm');
        if (!form) return;
        
        const data = this.settings.notifications;
        
        form.querySelector('#emailTasks').checked = data.emailTasks;
        form.querySelector('#emailRequests').checked = data.emailRequests;
        form.querySelector('#emailNews').checked = data.emailNews;
        form.querySelector('#emailEvents').checked = data.emailEvents;
        form.querySelector('#pushMessages').checked = data.pushMessages;
        form.querySelector('#pushComments').checked = data.pushComments;
        form.querySelector('#pushMentions').checked = data.pushMentions;
        form.querySelector('#pushDeadlines').checked = data.pushDeadlines;
        form.querySelector('#notificationFrequency').value = data.frequency;
        form.querySelector('#notifyFrom').value = data.notifyFrom;
        form.querySelector('#notifyTo').value = data.notifyTo;
    }

    populateAppearanceForm() {
        const form = document.getElementById('appearanceForm');
        if (!form) return;
        
        const data = this.settings.appearance;
        
        // Тема
        const themeRadio = form.querySelector(`input[name="theme"][value="${data.theme}"]`);
        if (themeRadio) themeRadio.checked = true;
        
        // Акцентный цвет
        const colorInput = form.querySelector('#accentColor');
        const colorOptions = form.querySelectorAll('.color-option');
        
        if (colorInput) colorInput.value = data.accentColor;
        
        colorOptions.forEach(option => {
            option.classList.remove('active');
            if (option.dataset.color === data.accentColor) {
                option.classList.add('active');
            }
        });
        
        // Размер шрифта
        form.querySelector('#fontSize').value = data.fontSize;
        
        // Плотность
        form.querySelector('#density').value = data.density;
    }

    populatePrivacyForm() {
        const form = document.getElementById('privacyForm');
        if (!form) return;
        
        const data = this.settings.privacy;
        
        // Видимость профиля
        const visibilityRadio = form.querySelector(`input[name="visibility"][value="${data.visibility}"]`);
        if (visibilityRadio) visibilityRadio.checked = true;
        
        // Чекбоксы
        form.querySelector('#allowMessages').checked = data.allowMessages;
        form.querySelector('#allowTags').checked = data.allowTags;
        form.querySelector('#seeOnlineStatus').checked = data.seeOnlineStatus;
        form.querySelector('#seeLastSeen').checked = data.seeLastSeen;
        form.querySelector('#activityLogging').checked = data.activityLogging;
        form.querySelector('#personalizedAds').checked = data.personalizedAds;
        form.querySelector('#analytics').checked = data.analytics;
    }

    populateSecurityForm() {
        const form = document.getElementById('securityForm');
        if (!form) return;
        
        const data = this.settings.security;
        
        form.querySelector('#twoFactorAuth').checked = data.twoFactorAuth;
    }

    setupEventListeners() {
        // Форма основных настроек
        this.addFormListener('generalForm', this.saveGeneralSettings.bind(this));
        
        // Форма профиля
        this.addFormListener('profileForm', this.saveProfileSettings.bind(this));
        
        // Форма уведомлений
        this.addFormListener('notificationsForm', this.saveNotificationSettings.bind(this));
        
        // Форма внешнего вида
        this.addFormListener('appearanceForm', this.saveAppearanceSettings.bind(this));
        
        // Форма приватности
        this.addFormListener('privacyForm', this.savePrivacySettings.bind(this));
        
        // Форма безопасности
        this.addFormListener('securityForm', this.saveSecuritySettings.bind(this));
        
        // Выбор цвета
        const appearanceForm = document.getElementById('appearanceForm');
        if (appearanceForm) {
            appearanceForm.querySelectorAll('.color-option').forEach(option => {
                option.addEventListener('click', () => {
                    appearanceForm.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
                    option.classList.add('active');
                    appearanceForm.querySelector('#accentColor').value = option.dataset.color;
                });
            });
            
            // Выбор темы
            appearanceForm.querySelectorAll('.theme-card').forEach(card => {
                card.addEventListener('click', () => {
                    const radio = card.querySelector('input[type="radio"]');
                    if (radio) radio.checked = true;
                });
            });
        }
    }

    addFormListener(formId, handler) {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                handler();
            });
        }
    }

    setupTabs() {
        // Активация табов при клике на ссылки в сайдбаре
        const tabLinks = document.querySelectorAll('.nav.flex-column .nav-link');
        tabLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Убираем активный класс у всех ссылок
                tabLinks.forEach(l => l.classList.remove('active'));
                
                // Добавляем активный класс текущей ссылке
                this.classList.add('active');
            });
        });
    }

    saveGeneralSettings() {
        const form = document.getElementById('generalForm');
        
        this.settings.general = {
            language: form.querySelector('#language').value,
            timezone: form.querySelector('#timezone').value,
            dateFormat: form.querySelector('#dateFormat').value,
            currency: form.querySelector('#currency').value,
            autoSave: form.querySelector('#autoSave').checked,
            animations: form.querySelector('#animations').checked
        };
        
        this.saveSettings();
        this.showAlert('Основные настройки сохранены', 'success');
    }

    saveProfileSettings() {
        const form = document.getElementById('profileForm');
        
        this.settings.profile = {
            displayName: form.querySelector('#displayName').value,
            jobTitle: form.querySelector('#jobTitle').value,
            department: form.querySelector('#department').value,
            phone: form.querySelector('#phone').value,
            email: form.querySelector('#email').value,
            city: form.querySelector('#city').value
        };
        
        // Сохраняем в текущем пользователе
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            const user = JSON.parse(userData);
            const updatedUser = { ...user, ...this.settings.profile };
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        }
        
        this.saveSettings();
        this.updateUserUI();
        this.showAlert('Профиль обновлен', 'success');
    }

    saveNotificationSettings() {
        const form = document.getElementById('notificationsForm');
        
        this.settings.notifications = {
            emailTasks: form.querySelector('#emailTasks').checked,
            emailRequests: form.querySelector('#emailRequests').checked,
            emailNews: form.querySelector('#emailNews').checked,
            emailEvents: form.querySelector('#emailEvents').checked,
            pushMessages: form.querySelector('#pushMessages').checked,
            pushComments: form.querySelector('#pushComments').checked,
            pushMentions: form.querySelector('#pushMentions').checked,
            pushDeadlines: form.querySelector('#pushDeadlines').checked,
            frequency: form.querySelector('#notificationFrequency').value,
            notifyFrom: form.querySelector('#notifyFrom').value,
            notifyTo: form.querySelector('#notifyTo').value
        };
        
        this.saveSettings();
        this.showAlert('Настройки уведомлений сохранены', 'success');
    }

    saveAppearanceSettings() {
        const form = document.getElementById('appearanceForm');
        
        this.settings.appearance = {
            theme: form.querySelector('input[name="theme"]:checked').value,
            accentColor: form.querySelector('#accentColor').value,
            fontSize: form.querySelector('#fontSize').value,
            density: form.querySelector('#density').value
        };
        
        this.saveSettings();
        this.applySettings();
        this.showAlert('Настройки внешнего вида применены', 'success');
    }

    savePrivacySettings() {
        const form = document.getElementById('privacyForm');
        
        this.settings.privacy = {
            visibility: form.querySelector('input[name="visibility"]:checked').value,
            allowMessages: form.querySelector('#allowMessages').checked,
            allowTags: form.querySelector('#allowTags').checked,
            seeOnlineStatus: form.querySelector('#seeOnlineStatus').checked,
            seeLastSeen: form.querySelector('#seeLastSeen').checked,
            activityLogging: form.querySelector('#activityLogging').checked,
            personalizedAds: form.querySelector('#personalizedAds').checked,
            analytics: form.querySelector('#analytics').checked
        };
        
        this.saveSettings();
        this.showAlert('Настройки приватности сохранены', 'success');
    }

    saveSecuritySettings() {
        const form = document.getElementById('securityForm');
        const currentPassword = form.querySelector('#currentPassword').value;
        const newPassword = form.querySelector('#newPassword').value;
        const confirmPassword = form.querySelector('#confirmPassword').value;
        
        if (currentPassword && newPassword) {
            if (newPassword !== confirmPassword) {
                this.showAlert('Пароли не совпадают', 'danger');
                return;
            }
            
            if (newPassword.length < 8) {
                this.showAlert('Пароль должен содержать минимум 8 символов', 'danger');
                return;
            }
            
            // В реальном приложении здесь был бы API запрос
            this.showAlert('Пароль успешно изменен', 'success');
        }
        
        this.settings.security.twoFactorAuth = form.querySelector('#twoFactorAuth').checked;
        this.saveSettings();
        
        form.reset();
    }

    showAlert(message, type = 'info') {
        // Создаем уведомление
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        alert.style.cssText = 'top: 20px; right: 20px; z-index: 1060; max-width: 300px;';
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(alert);
        
        // Автоматически удаляем через 3 секунды
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 3000);
    }
}

// Глобальные функции
function logout() {
    if (confirm('Вы уверены, что хотите выйти?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

function logoutAllSessions() {
    if (confirm('Вы уверены, что хотите выйти со всех устройств?')) {
        this.showAlert('Вы вышли со всех устройств', 'success');
        // В реальном приложении здесь был бы API запрос
    }
}

function endSession(button) {
    if (confirm('Завершить эту сессию?')) {
        button.closest('.session-list > div').remove();
        this.showAlert('Сессия завершена', 'success');
    }
}

function exportData() {
    const settings = localStorage.getItem('user-settings');
    if (settings) {
        const blob = new Blob([settings], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'settings_export.json';
        a.click();
        URL.revokeObjectURL(url);
        
        const system = window.settingsSystem;
        if (system && system.showAlert) {
            system.showAlert('Данные экспортированы', 'success');
        }
    }
}

function resetAppearance() {
    if (confirm('Сбросить настройки внешнего вида к значениям по умолчанию?')) {
        const system = window.settingsSystem;
        if (system) {
            system.settings.appearance = system.getDefaultSettings().appearance;
            system.saveSettings();
            system.applySettings();
            system.populateAppearanceForm();
            system.showAlert('Настройки внешнего вида сброшены', 'success');
        }
    }
}

// Инициализация системы настроек
document.addEventListener('DOMContentLoaded', function() {
    window.settingsSystem = new SettingsSystem();
});