// Вспомогательные функции для приложения

class AppUtils {
    // Форматирование даты
    static formatDate(date, format = 'ru-RU') {
        const d = new Date(date);
        return d.toLocaleDateString(format, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Форматирование валюты
    static formatCurrency(amount, currency = 'BYN') {
        return new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2
        }).format(amount);
    }

    // Форматирование чисел
    static formatNumber(number) {
        return new Intl.NumberFormat('ru-RU').format(number);
    }

    // Проверка авторизации
    static checkAuth() {
        const userData = localStorage.getItem('employee_auth_data');
        if (!userData) {
            window.location.href = 'index.html';
            return null;
        }
        
        try {
            return JSON.parse(userData);
        } catch (error) {
            console.error('Ошибка чтения данных пользователя:', error);
            localStorage.removeItem('employee_auth_data');
            window.location.href = 'index.html';
            return null;
        }
    }

    // Выход из системы
    static logout() {
        localStorage.removeItem('employee_auth_data');
        window.location.href = 'index.html';
    }

    // Показать уведомление
    static showNotification(message, type = 'info', duration = 5000) {
        // Создаем контейнер для уведомлений, если его нет
        let container = document.getElementById('notification-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-container';
            container.style.position = 'fixed';
            container.style.top = '20px';
            container.style.right = '20px';
            container.style.zIndex = '9999';
            document.body.appendChild(container);
        }

        // Создаем уведомление
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show`;
        notification.style.minWidth = '300px';
        notification.style.marginBottom = '10px';
        notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        container.appendChild(notification);

        // Автоматическое скрытие
        if (duration > 0) {
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, duration);
        }
    }

    // Загрузка данных с сервера (имитация)
    static async fetchData(endpoint, params = {}) {
        // Имитация задержки сети
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Тестовые данные для демонстрации
        const mockData = {
            'user/profile': {
                id: 1,
                fullname: "Иванов Иван Иванович",
                employeeNumber: "EMP001",
                department: "Отдел разработки",
                position: "Старший разработчик",
                email: "i.ivanov@company.by",
                phone: "+375 29 123-45-67",
                address: "г. Минск, ул. Примерная, д. 1",
                hireDate: "2020-03-15",
                status: "Активен"
            },
            'user/documents': [
                {
                    id: 1,
                    name: "Трудовой договор",
                    type: "contract",
                    status: "signed",
                    date: "2020-03-15",
                    fileUrl: "#"
                },
                {
                    id: 2,
                    name: "Должностная инструкция",
                    type: "instruction",
                    status: "signed",
                    date: "2020-03-20",
                    fileUrl: "#"
                },
                {
                    id: 3,
                    name: "Дополнительное соглашение",
                    type: "agreement",
                    status: "pending",
                    date: "2024-04-10",
                    fileUrl: "#"
                }
            ],
            'requests/vacations': [
                {
                    id: 1,
                    type: "Ежегодный отпуск",
                    startDate: "2024-05-15",
                    endDate: "2024-05-30",
                    days: 16,
                    status: "approved",
                    createdAt: "2024-03-20"
                },
                {
                    id: 2,
                    type: "Учебный отпуск",
                    startDate: "2024-06-01",
                    endDate: "2024-06-15",
                    days: 15,
                    status: "pending",
                    createdAt: "2024-04-05"
                }
            ],
            'finance/salary': [
                {
                    month: "Апрель 2024",
                    salary: 2500,
                    bonus: 500,
                    total: 3000,
                    tax: 390,
                    net: 2610
                },
                {
                    month: "Март 2024",
                    salary: 2500,
                    bonus: 300,
                    total: 2800,
                    tax: 364,
                    net: 2436
                }
            ]
        };

        return mockData[endpoint] || null;
    }

    // Валидация email
    static isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Валидация телефона (белорусский формат)
    static isValidPhone(phone) {
        const re = /^\+375\s?(29|33|44|25)\s?\d{3}\s?\d{2}\s?\d{2}$/;
        return re.test(phone);
    }

    // Генерация случайного цвета
    static getRandomColor() {
        const colors = [
            '#1e3c72', '#2a5298', '#28a745', '#17a2b8',
            '#ffc107', '#dc3545', '#6f42c1', '#fd7e14'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Получение инициалов из ФИО
    static getInitials(fullname) {
        return fullname
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase();
    }

    // Определение типа файла по расширению
    static getFileTypeIcon(filename) {
        const ext = filename.split('.').pop().toLowerCase();
        const icons = {
            pdf: 'fa-file-pdf',
            doc: 'fa-file-word',
            docx: 'fa-file-word',
            xls: 'fa-file-excel',
            xlsx: 'fa-file-excel',
            ppt: 'fa-file-powerpoint',
            pptx: 'fa-file-powerpoint',
            jpg: 'fa-file-image',
            jpeg: 'fa-file-image',
            png: 'fa-file-image',
            txt: 'fa-file-alt',
            zip: 'fa-file-archive',
            rar: 'fa-file-archive'
        };
        
        return icons[ext] || 'fa-file';
    }

    // Форматирование размера файла
    static formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Копирование текста в буфер обмена
    static copyToClipboard(text) {
        return navigator.clipboard.writeText(text)
            .then(() => this.showNotification('Текст скопирован', 'success'))
            .catch(() => this.showNotification('Ошибка копирования', 'error'));
    }

    // Дебаунс функция
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Получение параметров из URL
    static getUrlParams() {
        const params = new URLSearchParams(window.location.search);
        const result = {};
        for (const [key, value] of params.entries()) {
            result[key] = value;
        }
        return result;
    }
}

// Экспорт для использования в других файлах
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppUtils;
}