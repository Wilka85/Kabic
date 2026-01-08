// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Загрузка данных
    loadApplications();
    loadHistory();
    loadActivities();
    loadNotifications();
    initCalendar();
    
    // Инициализация модальных окон
    initModals();
    
    // Инициализация уведомлений
    initNotifications();
    
    // Настройка формы отпуска
    initVacationForm();
    
    // Инициализация фильтров
    initFilters();
});

// Данные для демонстрации
let applications = [
    {
        id: 1,
        type: 'Основной оплачиваемый',
        startDate: '2024-07-15',
        endDate: '2024-07-29',
        duration: 15,
        status: 'approved',
        comment: 'Планирую поездку на море',
        createdAt: '2024-05-20',
        approvalSteps: [
            { role: 'Руководитель', person: 'Петров А.В.', status: 'approved', date: '2024-05-21' },
            { role: 'HR', person: 'Сидорова Е.К.', status: 'approved', date: '2024-05-22' }
        ]
    },
    {
        id: 2,
        type: 'Без сохранения заработной платы',
        startDate: '2024-06-10',
        endDate: '2024-06-10',
        duration: 1,
        status: 'pending',
        comment: 'Семейные обстоятельства',
        createdAt: '2024-05-28',
        approvalSteps: [
            { role: 'Руководитель', person: 'Петров А.В.', status: 'pending', date: '' }
        ]
    },
    {
        id: 3,
        type: 'Основной оплачиваемый',
        startDate: '2024-08-12',
        endDate: '2024-08-23',
        duration: 12,
        status: 'draft',
        comment: '',
        createdAt: '2024-05-30',
        approvalSteps: []
    }
];

let vacationHistory = [
    { id: 1, type: 'Основной оплачиваемый', startDate: '2023-07-10', endDate: '2023-07-30', duration: 21, status: 'approved' },
    { id: 2, type: 'Без сохранения ЗП', startDate: '2023-04-05', endDate: '2023-04-05', duration: 1, status: 'approved' },
    { id: 3, type: 'Основной оплачиваемый', startDate: '2022-12-15', endDate: '2022-12-31', duration: 17, status: 'approved' },
    { id: 4, type: 'Учебный', startDate: '2022-09-01', endDate: '2022-09-14', duration: 14, status: 'approved' }
];

let activities = [
    { id: 1, type: 'system', title: 'Заявление на отпуск утверждено', message: 'Ваш отпуск с 15 по 29 июля утвержден', time: '2 часа назад' },
    { id: 2, type: 'info', title: 'Новое заявление отправлено', message: 'Вы отправили заявление на отпуск без сохранения ЗП', time: '1 день назад' },
    { id: 3, type: 'warning', title: 'Напоминание о планировании отпуска', message: 'До конца года осталось 4 неиспользованных дня отпуска', time: '3 дня назад' },
    { id: 4, type: 'urgent', title: 'Требуется подтверждение', message: 'Пожалуйста, ознакомьтесь с приказом об отпуске', time: '1 неделю назад' }
];

let notifications = [
    { id: 1, type: 'info', title: 'Заявление на отпуск отправлено на согласование', message: 'Ваше заявление отправлено руководителю', time: '10 минут назад', read: false },
    { id: 2, type: 'system', title: 'Приказ об отпуске сформирован', message: 'Приказ №245 готов к ознакомлению', time: '2 часа назад', read: false },
    { id: 3, type: 'warning', title: 'Напоминание о балансе отпусков', message: 'У вас осталось 4 дня отпуска до конца года', time: '1 день назад', read: true },
    { id: 4, type: 'urgent', title: 'Согласование отпуска', message: 'Руководитель согласовал ваш отпуск', time: '3 дня назад', read: true }
];

// Загрузка и отображение заявлений
function loadApplications() {
    const applicationsList = document.getElementById('applicationsList');
    if (!applicationsList) return;
    
    applicationsList.innerHTML = '';
    
    applications.forEach(app => {
        const statusConfig = {
            'draft': { text: 'Черновик', class: 'status-draft' },
            'pending': { text: 'На согласовании', class: 'status-pending' },
            'approved': { text: 'Утверждено', class: 'status-approved' },
            'rejected': { text: 'Отклонено', class: 'status-rejected' }
        };
        
        const status = statusConfig[app.status];
        
        const appItem = document.createElement('div');
        appItem.className = 'application-item';
        appItem.dataset.id = app.id;
        appItem.dataset.status = app.status;
        
        appItem.innerHTML = `
            <div class="application-header">
                <div class="application-title">${app.type}</div>
                <span class="application-status ${status.class}">${status.text}</span>
            </div>
            <div class="application-details">
                <div class="application-detail">
                    <i class="far fa-calendar-alt"></i>
                    <span>${formatDate(app.startDate)} - ${formatDate(app.endDate)}</span>
                </div>
                <div class="application-detail">
                    <i class="far fa-clock"></i>
                    <span>${app.duration} дней</span>
                </div>
                <div class="application-detail">
                    <i class="far fa-calendar-plus"></i>
                    <span>Подано: ${formatDate(app.createdAt)}</span>
                </div>
            </div>
            <div class="application-actions">
                <button class="btn btn-sm btn-secondary view-details" data-id="${app.id}">Подробнее</button>
                ${app.status === 'draft' ? 
                  `<button class="btn btn-sm btn-primary edit-application" data-id="${app.id}">Редактировать</button>` : ''}
            </div>
        `;
        
        applicationsList.appendChild(appItem);
    });
    
    // Добавление обработчиков событий
    document.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            showVacationDetails(id);
        });
    });
    
    document.querySelectorAll('.edit-application').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            editVacationApplication(id);
        });
    });
}

// Загрузка истории отпусков
function loadHistory() {
    const historyTableBody = document.getElementById('historyTableBody');
    if (!historyTableBody) return;
    
    historyTableBody.innerHTML = '';
    
    vacationHistory.forEach(vacation => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${vacation.type}</td>
            <td>${formatDate(vacation.startDate)} - ${formatDate(vacation.endDate)}</td>
            <td>${vacation.duration}</td>
            <td><span class="application-status status-approved">Использован</span></td>
        `;
        
        historyTableBody.appendChild(row);
    });
}

// Загрузка активностей
function loadActivities() {
    const activitiesList = document.getElementById('activitiesList');
    if (!activitiesList) return;
    
    activitiesList.innerHTML = '';
    
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="fas fa-${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-content">
                <p>${activity.title}</p>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        
        activitiesList.appendChild(activityItem);
    });
}

// Загрузка уведомлений
function loadNotifications() {
    const notificationList = document.querySelector('.notification-list');
    if (!notificationList) return;
    
    notificationList.innerHTML = '';
    
    // Обновление счетчика
    const unreadCount = notifications.filter(n => !n.read).length;
    const notificationCount = document.querySelector('.notification-count');
    if (notificationCount) {
        notificationCount.textContent = unreadCount;
        notificationCount.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
    
    notifications.forEach(notification => {
        const notificationItem = document.createElement('div');
        notificationItem.className = `notification-item ${!notification.read ? 'unread' : ''}`;
        
        notificationItem.innerHTML = `
            <div class="notification-icon ${notification.type}">
                <i class="fas fa-${getNotificationIcon(notification.type)}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-time">${notification.time}</div>
            </div>
        `;
        
        // Обработчик клика по уведомлению
        notificationItem.addEventListener('click', function() {
            if (!notification.read) {
                notification.read = true;
                loadNotifications();
            }
        });
        
        notificationList.appendChild(notificationItem);
    });
}

// Получение иконок
function getActivityIcon(type) {
    const icons = {
        'system': 'cog',
        'info': 'info-circle',
        'warning': 'exclamation-triangle',
        'urgent': 'exclamation-circle'
    };
    return icons[type] || 'bell';
}

function getNotificationIcon(type) {
    const icons = {
        'system': 'cog',
        'info': 'info-circle',
        'warning': 'exclamation-triangle',
        'urgent': 'exclamation-circle'
    };
    return icons[type] || 'bell';
}

// Календарь отпусков
let currentDate = new Date();
let currentYear = currentDate.getFullYear();
let currentMonth = currentDate.getMonth();

function initCalendar() {
    renderCalendar(currentYear, currentMonth);
    
    // Навигация по календарю
    document.getElementById('prevMonth').addEventListener('click', function() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentYear, currentMonth);
    });
    
    document.getElementById('nextMonth').addEventListener('click', function() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentYear, currentMonth);
    });
}

function renderCalendar(year, month) {
    const calendarDays = document.getElementById('calendarDays');
    const currentMonthElement = document.getElementById('currentMonth');
    
    if (!calendarDays || !currentMonthElement) return;
    
    // Обновление заголовка
    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 
                       'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    currentMonthElement.textContent = `${monthNames[month]} ${year}`;
    
    // Очистка календаря
    calendarDays.innerHTML = '';
    
    // Получение первого и последнего дня месяца
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // День недели первого дня (0 - воскресенье, 1 - понедельник)
    let firstDayOfWeek = firstDay.getDay();
    if (firstDayOfWeek === 0) firstDayOfWeek = 7; // Воскресенье становится 7
    
    // Дни предыдущего месяца
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    // Заполнение днями предыдущего месяца
    for (let i = firstDayOfWeek - 2; i >= 0; i--) {
        const day = createCalendarDay(prevMonthLastDay - i, 'other-month');
        calendarDays.appendChild(day);
    }
    
    // Текущий месяц
    const today = new Date();
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
        const date = new Date(year, month, i);
        const dayOfWeek = date.getDay();
        
        let dayClass = 'calendar-day';
        let dayEvents = '';
        
        // Проверка на сегодня
        if (date.getDate() === today.getDate() && 
            date.getMonth() === today.getMonth() && 
            date.getFullYear() === today.getFullYear()) {
            dayClass += ' today';
        }
        
        // Проверка на выходные
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            dayClass += ' weekend';
        }
        
        // Демонстрационные данные для отпусков
        if (i >= 15 && i <= 29 && month === 6) { // Июль
            dayClass += ' vacation';
            dayEvents = 'Отпуск';
        } else if (i === 10 && month === 5) { // Июнь
            dayClass += ' colleague';
            dayEvents = 'Коллега';
        } else if (i >= 12 && i <= 23 && month === 7) { // Август
            dayClass += ' planned';
            dayEvents = 'План';
        }
        
        const day = createCalendarDay(i, dayClass, dayEvents);
        calendarDays.appendChild(day);
    }
    
    // Дни следующего месяца
    const totalCells = 42; // 6 недель
    const daysInCalendar = (firstDayOfWeek - 1) + lastDay.getDate();
    const nextMonthDays = totalCells - daysInCalendar;
    
    for (let i = 1; i <= nextMonthDays; i++) {
        const day = createCalendarDay(i, 'other-month');
        calendarDays.appendChild(day);
    }
}

function createCalendarDay(dayNumber, className, events = '') {
    const day = document.createElement('div');
    day.className = className;
    day.innerHTML = `
        <div class="day-number">${dayNumber}</div>
        ${events ? `<div class="day-events">${events}</div>` : ''}
    `;
    
    // Добавляем обработчик клика для дня
    day.addEventListener('click', function() {
        if (!this.classList.contains('other-month')) {
            alert(`Выбран день: ${dayNumber}.${currentMonth + 1}.${currentYear}`);
        }
    });
    
    return day;
}

// Инициализация модальных окон
function initModals() {
    const newVacationBtn = document.getElementById('newVacationBtn');
    const vacationModal = document.getElementById('vacationModal');
    const detailsModal = document.getElementById('detailsModal');
    const closeModalBtns = document.querySelectorAll('.close-modal, .close-details-modal');
    const cancelBtn = document.getElementById('cancelBtn');
    
    // Открытие модального окна нового отпуска
    if (newVacationBtn && vacationModal) {
        newVacationBtn.addEventListener('click', function() {
            resetVacationForm();
            showStep('step1');
            vacationModal.classList.add('active');
        });
    }
    
    // Закрытие модальных окон
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Кнопка отмены
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            document.getElementById('vacationModal').classList.remove('active');
        });
    }
    
    // Закрытие при клике на оверлей
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
}

// Инициализация формы отпуска
function initVacationForm() {
    // Навигация по шагам
    const nextStepBtn = document.getElementById('nextStepBtn');
    const prevStepBtn = document.getElementById('prevStepBtn');
    
    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', function() {
            if (validateStep1()) {
                showStep('step2');
            }
        });
    }
    
    if (prevStepBtn) {
        prevStepBtn.addEventListener('click', function() {
            showStep('step1');
        });
    }
    
    // Расчет продолжительности при изменении дат
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const durationInput = document.getElementById('duration');
    
    if (startDateInput && endDateInput && durationInput) {
        // Установка минимальной даты
        const today = new Date().toISOString().split('T')[0];
        startDateInput.min = today;
        endDateInput.min = today;
        
        // Обработчики изменения дат
        startDateInput.addEventListener('change', function() {
            endDateInput.min = this.value;
            if (endDateInput.value && new Date(endDateInput.value) < new Date(this.value)) {
                endDateInput.value = this.value;
            }
            calculateDuration();
        });
        
        endDateInput.addEventListener('change', calculateDuration);
    }
    
    // Загрузка файлов
    const fileUploadArea = document.querySelector('.file-upload-area');
    const fileInput = document.getElementById('attachment');
    const fileList = document.getElementById('fileList');
    
    if (fileUploadArea && fileInput) {
        // Клик по области загрузки
        fileUploadArea.addEventListener('click', function() {
            fileInput.click();
        });
        
        // Перетаскивание файлов
        fileUploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--primary-color)';
            this.style.backgroundColor = 'var(--surface-50)';
        });
        
        fileUploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.backgroundColor = '';
        });
        
        fileUploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.backgroundColor = '';
            
            if (e.dataTransfer.files.length > 0) {
                handleFiles(e.dataTransfer.files);
            }
        });
        
        // Выбор файлов через input
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                handleFiles(this.files);
            }
        });
    }
    
    function handleFiles(files) {
        fileList.innerHTML = '';
        
        Array.from(files).forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            const fileSize = formatFileSize(file.size);
            
            fileItem.innerHTML = `
                <div class="file-info">
                    <i class="fas fa-file"></i>
                    <span class="file-name">${file.name}</span>
                    <span class="file-size">${fileSize}</span>
                </div>
                <div class="file-remove">
                    <i class="fas fa-times"></i>
                </div>
            `;
            
            fileList.appendChild(fileItem);
        });
        
        // Обработчики для удаления файлов
        fileList.querySelectorAll('.file-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                this.closest('.file-item').remove();
                showNotification('Файл удален', 'info');
            });
        });
    }
    
    // Отправка формы
    const vacationForm = document.getElementById('vacationForm');
    if (vacationForm) {
        vacationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitVacationForm();
        });
    }
}

// Валидация первого шага
function validateStep1() {
    const type = document.getElementById('vacationType').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!type) {
        alert('Пожалуйста, выберите тип отпуска');
        return false;
    }
    
    if (!startDate || !endDate) {
        alert('Пожалуйста, укажите даты начала и окончания отпуска');
        return false;
    }
    
    if (new Date(endDate) < new Date(startDate)) {
        alert('Дата окончания не может быть раньше даты начала');
        return false;
    }
    
    return true;
}

// Показать шаг формы
function showStep(stepId) {
    // Скрыть все шаги
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Показать выбранный шаг
    const step = document.getElementById(stepId);
    if (step) {
        step.classList.add('active');
        
        // Прокрутка к верху формы
        step.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Расчет продолжительности отпуска
function calculateDuration() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const durationInput = document.getElementById('duration');
    
    if (startDate && endDate && durationInput) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        // Разница в миллисекундах
        const diffTime = Math.abs(end - start);
        // Конвертация в дни
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        durationInput.value = `${diffDays} дней`;
    }
}

// Сброс формы
function resetVacationForm() {
    const form = document.getElementById('vacationForm');
    if (form) {
        form.reset();
        document.getElementById('duration').value = '0 дней';
        document.getElementById('fileList').innerHTML = '';
        
        // Установка дат по умолчанию
        const today = new Date();
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        
        const startDateInput = document.getElementById('startDate');
        const endDateInput = document.getElementById('endDate');
        
        if (startDateInput && endDateInput) {
            startDateInput.valueAsDate = nextWeek;
            endDateInput.valueAsDate = new Date(nextWeek.getTime() + 14 * 24 * 60 * 60 * 1000); // +14 дней
            calculateDuration();
        }
    }
}

// Отправка формы отпуска
function submitVacationForm() {
    // Валидация
    if (!validateStep1()) return;
    
    // Сбор данных формы
    const formData = {
        type: document.getElementById('vacationType').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        duration: parseInt(document.getElementById('duration').value),
        comment: document.getElementById('comment').value,
        files: document.getElementById('fileList').children.length
    };
    
    // Создание нового заявления
    const newId = applications.length > 0 ? Math.max(...applications.map(a => a.id)) + 1 : 1;
    
    const typeText = {
        'paid': 'Основной оплачиваемый',
        'unpaid': 'Без сохранения заработной платы',
        'study': 'Учебный',
        'maternity': 'По беременности и родам',
        'parental': 'По уходу за ребенком'
    };
    
    const newApplication = {
        id: newId,
        type: typeText[formData.type] || formData.type,
        startDate: formData.startDate,
        endDate: formData.endDate,
        duration: formData.duration,
        status: 'pending',
        comment: formData.comment,
        createdAt: new Date().toISOString().split('T')[0],
        approvalSteps: [
            { role: 'Руководитель', person: 'Петров А.В.', status: 'pending', date: '' }
        ]
    };
    
    // Добавление в начало списка
    applications.unshift(newApplication);
    
    // Обновление интерфейса
    loadApplications();
    
    // Закрытие модального окна
    document.getElementById('vacationModal').classList.remove('active');
    
    // Добавление уведомления
    const newNotification = {
        id: notifications.length + 1,
        type: 'info',
        title: 'Заявление на отпуск отправлено',
        message: 'Ваше заявление отправлено на согласование руководителю',
        time: 'Только что',
        read: false
    };
    notifications.unshift(newNotification);
    loadNotifications();
    
    // Показать уведомление
    showNotification('Заявление на отпуск успешно отправлено на согласование!', 'success');
}

// Показать детали отпуска
function showVacationDetails(id) {
    const vacation = applications.find(app => app.id === id);
    if (!vacation) return;
    
    const detailsModal = document.getElementById('detailsModal');
    const vacationDetails = document.getElementById('vacationDetails');
    
    if (!detailsModal || !vacationDetails) return;
    
    const statusConfig = {
        'draft': { text: 'Черновик', class: 'status-draft' },
        'pending': { text: 'На согласовании', class: 'status-pending' },
        'approved': { text: 'Утверждено', class: 'status-approved' },
        'rejected': { text: 'Отклонено', class: 'status-rejected' }
    };
    
    const status = statusConfig[vacation.status];
    
    // Формирование шагов согласования
    let approvalStepsHTML = '';
    if (vacation.approvalSteps && vacation.approvalSteps.length > 0) {
        approvalStepsHTML = `
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--surface-200);">
                <h3 style="margin-bottom: 15px; color: var(--text-primary);">Процесс согласования</h3>
                ${vacation.approvalSteps.map(step => {
                    const stepStatus = step.status === 'approved' ? 'success' : 
                                     step.status === 'rejected' ? 'error' : 'pending';
                    
                    const stepIcon = step.status === 'approved' ? 'fa-check-circle text-success' : 
                                   step.status === 'rejected' ? 'fa-times-circle text-danger' : 'fa-clock text-warning';
                    
                    const stepDate = step.date ? formatDate(step.date) : 'Ожидает';
                    
                    return `
                        <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px; padding: 10px; background: var(--surface-50); border-radius: var(--border-radius-sm);">
                            <i class="fas ${stepIcon}" style="font-size: 1.25rem;"></i>
                            <div style="flex: 1;">
                                <div style="font-weight: 500; color: var(--text-primary);">${step.role}: ${step.person}</div>
                                <div style="font-size: 0.9rem; color: var(--text-secondary);">
                                    ${step.status === 'approved' ? 'Согласовано' : step.status === 'rejected' ? 'Отклонено' : 'Ожидает'} • ${stepDate}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    vacationDetails.innerHTML = `
        <div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                <div>
                    <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 5px;">Тип отпуска</div>
                    <div style="font-weight: 500; font-size: 1.1rem;">${vacation.type}</div>
                </div>
                <div>
                    <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 5px;">Период</div>
                    <div style="font-weight: 500; font-size: 1.1rem;">${formatDate(vacation.startDate)} - ${formatDate(vacation.endDate)}</div>
                </div>
                <div>
                    <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 5px;">Продолжительность</div>
                    <div style="font-weight: 500; font-size: 1.1rem;">${vacation.duration} дней</div>
                </div>
                <div>
                    <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 5px;">Статус</div>
                    <span class="application-status ${status.class}">${status.text}</span>
                </div>
            </div>
            
            ${vacation.comment ? `
            <div style="margin-bottom: 20px;">
                <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 5px;">Комментарий</div>
                <div style="background: var(--surface-50); padding: 15px; border-radius: var(--border-radius-sm);">
                    ${vacation.comment}
                </div>
            </div>
            ` : ''}
            
            ${approvalStepsHTML}
        </div>
    `;
    
    detailsModal.classList.add('active');
}

// Редактирование заявления
function editVacationApplication(id) {
    const vacation = applications.find(app => app.id === id);
    if (!vacation || vacation.status !== 'draft') return;
    
    const vacationModal = document.getElementById('vacationModal');
    if (!vacationModal) return;
    
    // Заполнение формы
    resetVacationForm();
    
    // Установка типа
    const typeMap = {
        'Основной оплачиваемый': 'paid',
        'Без сохранения заработной платы': 'unpaid',
        'Учебный': 'study',
        'По беременности и родам': 'maternity',
        'По уходу за ребенком': 'parental'
    };
    
    document.getElementById('vacationType').value = typeMap[vacation.type] || '';
    
    // Установка дат
    document.getElementById('startDate').value = vacation.startDate;
    document.getElementById('endDate').value = vacation.endDate;
    calculateDuration();
    
    // Комментарий
    document.getElementById('comment').value = vacation.comment || '';
    
    // Открытие модального окна
    vacationModal.classList.add('active');
    showStep('step1');
    
    // Изменение текста кнопки отправки
    const submitBtn = document.querySelector('.btn-submit');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-save"></i> Сохранить изменения';
        submitBtn.dataset.editingId = id;
        
        // Временная замена обработчика
        const originalFormSubmit = document.getElementById('vacationForm').onsubmit;
        
        document.getElementById('vacationForm').onsubmit = function(e) {
            e.preventDefault();
            
            if (validateStep1()) {
                // Обновление заявления
                const typeText = {
                    'paid': 'Основной оплачиваемый',
                    'unpaid': 'Без сохранения заработной платы',
                    'study': 'Учебный',
                    'maternity': 'По беременности и родам',
                    'parental': 'По уходу за ребенком'
                };
                
                vacation.type = typeText[document.getElementById('vacationType').value] || vacation.type;
                vacation.startDate = document.getElementById('startDate').value;
                vacation.endDate = document.getElementById('endDate').value;
                vacation.duration = parseInt(document.getElementById('duration').value);
                vacation.comment = document.getElementById('comment').value;
                
                // Обновление интерфейса
                loadApplications();
                
                // Закрытие модального окна
                vacationModal.classList.remove('active');
                
                // Уведомление
                showNotification('Заявление успешно обновлено!', 'success');
                
                // Восстановление оригинального обработчика
                document.getElementById('vacationForm').onsubmit = originalFormSubmit;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Отправить на согласование';
                delete submitBtn.dataset.editingId;
            }
        };
    }
}

// Инициализация уведомлений
function initNotifications() {
    const notificationBell = document.querySelector('.notification-bell');
    const notificationDropdown = document.querySelector('.notification-dropdown');
    const markAllReadBtn = document.querySelector('.mark-all-read');
    
    if (notificationBell && notificationDropdown) {
        notificationBell.addEventListener('click', function() {
            notificationDropdown.classList.toggle('show');
            
            // Анимация колокольчика
            this.classList.add('active');
            setTimeout(() => {
                this.classList.remove('active');
            }, 500);
        });
        
        // Закрытие при клике вне области
        document.addEventListener('click', function(e) {
            if (!notificationBell.contains(e.target) && !notificationDropdown.contains(e.target)) {
                notificationDropdown.classList.remove('show');
            }
        });
    }
    
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', function() {
            notifications.forEach(notification => {
                notification.read = true;
            });
            loadNotifications();
            showNotification('Все уведомления отмечены как прочитанные', 'info');
        });
    }
}

// Инициализация фильтров
function initFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Удаление активного класса
            filterTabs.forEach(t => t.classList.remove('active'));
            // Добавление активного класса текущему элементу
            this.classList.add('active');
            
            // Фильтрация заявок
            const filter = this.textContent;
            filterApplications(filter);
        });
    });
}

// Фильтрация заявок
function filterApplications(filter) {
    const applications = document.querySelectorAll('.application-item');
    
    applications.forEach(app => {
        const status = app.dataset.status;
        
        if (filter === 'Все') {
            app.style.display = 'block';
        } else if (filter === 'На согласовании' && status === 'pending') {
            app.style.display = 'block';
        } else if (filter === 'Утвержденные' && status === 'approved') {
            app.style.display = 'block';
        } else {
            app.style.display = 'none';
        }
    });
}

// Вспомогательные функции
function formatDate(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}.${month}.${year}`;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function showNotification(message, type = 'info') {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = 'notification-item';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius-sm);
        box-shadow: var(--shadow-lg);
        z-index: 1200;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 350px;
        animation: slideIn 0.3s ease;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 5 секунд
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Добавляем стили для анимации
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}