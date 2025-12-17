// Основной скрипт для управления дашбордом

class Dashboard {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'dashboard';
        this.init();
    }

    async init() {
        // Проверка авторизации
        this.currentUser = AppUtils.checkAuth();
        if (!this.currentUser) return;

        // Инициализация элементов
        this.initElements();
        
        // Загрузка данных пользователя
        this.loadUserData();
        
        // Инициализация календаря
        this.initCalendar();
        
        // Инициализация графика
        this.initChart();
        
        // Назначение обработчиков событий
        this.bindEvents();
        
        // Обновление даты
        this.updateCurrentDate();
        
        // Загрузка начальных данных
        await this.loadDashboardData();
    }

    initElements() {
        // Пользовательские элементы
        this.userNameElement = document.getElementById('user-name');
        this.userIdElement = document.getElementById('user-id');
        this.welcomeTitle = document.getElementById('welcome-title');
        this.currentDateElement = document.getElementById('current-date');
        
        // Навигация
        this.navLinks = document.querySelectorAll('[data-section]');
        this.breadcrumbCurrent = document.getElementById('current-section');
        
        // Контейнеры
        this.dashboardSection = document.getElementById('dashboard');
        this.dynamicContent = document.getElementById('dynamic-content');
        
        // Кнопки
        this.logoutBtn = document.getElementById('logout-btn');
        this.quickActionBtns = document.querySelectorAll('.quick-action-btn');
        
        // Модальные окна
        this.vacationModal = new bootstrap.Modal(document.getElementById('vacationModal'));
    }

    loadUserData() {
        if (!this.currentUser) return;

        // Обновление информации о пользователе
        const firstName = this.currentUser.fullname.split(' ')[1];
        
        if (this.userNameElement) {
            this.userNameElement.textContent = firstName;
        }
        
        if (this.userIdElement) {
            this.userIdElement.textContent = this.currentUser.employeeNumber;
        }
        
        if (this.welcomeTitle) {
            this.welcomeTitle.textContent = `Добро пожаловать, ${firstName}!`;
        }
    }

    updateCurrentDate() {
        if (this.currentDateElement) {
            this.currentDateElement.textContent = AppUtils.formatDate(new Date());
        }
    }

    initCalendar() {
        const calendarEl = document.getElementById('calendar');
        if (!calendarEl) return;

        const calendar = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth',
            locale: 'ru',
            firstDay: 1,
            height: 'auto',
            headerToolbar: {
                left: 'prev,next',
                center: 'title',
                right: ''
            },
            events: [
                {
                    title: 'Отпуск',
                    start: '2024-05-15',
                    end: '2024-05-30',
                    className: 'fc-event-vacation'
                },
                {
                    title: 'Больничный',
                    start: '2024-04-01',
                    end: '2024-04-07',
                    className: 'fc-event-sick'
                },
                {
                    title: 'Командировка',
                    start: '2024-04-20',
                    end: '2024-04-22',
                    className: 'fc-event-business'
                },
                {
                    title: 'Тренинг',
                    start: '2024-04-25',
                    end: '2024-04-26',
                    className: 'fc-event-training'
                }
            ],
            eventClick: function(info) {
                info.jsEvent.preventDefault();
                if (info.event.url) {
                    window.open(info.event.url);
                }
            }
        });

        calendar.render();
    }

    initChart() {
        const ctx = document.getElementById('timeChart');
        if (!ctx) return;

        new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['1-5 апр', '8-12 апр', '15-19 апр', '22-26 апр', '29-30 апр'],
                datasets: [{
                    label: 'Отработано часов',
                    data: [40, 42, 38, 40, 16],
                    backgroundColor: 'rgba(30, 60, 114, 0.8)',
                    borderColor: 'rgba(30, 60, 114, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 50,
                        title: {
                            display: true,
                            text: 'Часы'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Недели'
                        }
                    }
                }
            }
        });
    }

    bindEvents() {
        // Навигация по разделам
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                this.loadSection(section);
            });
        });

        // Выход из системы
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                AppUtils.logout();
            });
        }

        // Быстрые действия
        this.quickActionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                this.handleQuickAction(action);
            });
        });

        // Обновление счетчика уведомлений
        this.updateNotificationCount();
    }

    async loadDashboardData() {
        try {
            // Загрузка данных для дашборда
            const userData = await AppUtils.fetchData('user/profile');
            const documents = await AppUtils.fetchData('user/documents');
            const vacations = await AppUtils.fetchData('requests/vacations');
            const salary = await AppUtils.fetchData('finance/salary');

            // Обновление интерфейса с полученными данными
            this.updateDashboardUI({ userData, documents, vacations, salary });
            
        } catch (error) {
            console.error('Ошибка загрузки данных:', error);
            AppUtils.showNotification('Ошибка загрузки данных', 'error');
        }
    }

    updateDashboardUI(data) {
        // Здесь можно обновлять различные элементы интерфейса
        console.log('Данные для обновления UI:', data);
        
        // Пример: обновление счетчика документов
        if (data.documents) {
            const pendingDocs = data.documents.filter(doc => doc.status === 'pending').length;
            const badge = document.querySelector('.badge.bg-warning');
            if (badge && pendingDocs > 0) {
                badge.textContent = `Документов: ${pendingDocs}`;
            }
        }
    }

    async loadSection(sectionName) {
        // Скрыть текущий раздел
        this.dashboardSection.style.display = 'none';
        this.dynamicContent.style.display = 'block';
        
        // Показать индикатор загрузки
        this.dynamicContent.innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p class="mt-3">Загрузка...</p>
            </div>
        `;

        // Обновить хлебные крошки
        this.updateBreadcrumb(sectionName);

        // Загрузить контент раздела
        try {
            const content = await this.getSectionContent(sectionName);
            this.dynamicContent.innerHTML = content;
            
            // Инициализировать специфичные для раздела скрипты
            this.initSectionScripts(sectionName);
            
        } catch (error) {
            console.error(`Ошибка загрузки раздела ${sectionName}:`, error);
            this.dynamicContent.innerHTML = `
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Ошибка загрузки раздела. Пожалуйста, попробуйте позже.
                </div>
            `;
        }
    }

    async getSectionContent(sectionName) {
        // В реальном приложении здесь был бы fetch к серверу
        // Для демонстрации возвращаем статичный HTML
        
        const sections = {
            personal: this.getPersonalSection(),
            documents: this.getDocumentsSection(),
            requests: this.getRequestsSection(),
            salary: this.getSalarySection(),
            profile: this.getProfileSection()
        };

        return sections[sectionName] || '<p>Раздел в разработке</p>';
    }

    getPersonalSection() {
        return `
            <div class="section-content fade-in">
                <div class="row mb-4">
                    <div class="col-12">
                        <h2 class="section-title">
                            <i class="fas fa-user-circle me-2"></i> Личная информация
                        </h2>
                    </div>
                </div>

                <div class="row">
                    <div class="col-lg-8">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Основные данные</h5>
                            </div>
                            <div class="card-body">
                                <form id="personal-form">
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Фамилия</label>
                                            <input type="text" class="form-control" value="Иванов" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Имя</label>
                                            <input type="text" class="form-control" value="Иван" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Отчество</label>
                                            <input type="text" class="form-control" value="Иванович" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Дата рождения</label>
                                            <input type="date" class="form-control" value="1985-07-15" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Контактный телефон</label>
                                            <input type="tel" class="form-control" value="+375 29 123-45-67" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Электронная почта</label>
                                            <input type="email" class="form-control" value="i.ivanov@company.by" required>
                                        </div>
                                        <div class="col-12 mb-3">
                                            <label class="form-label">Адрес проживания</label>
                                            <textarea class="form-control" rows="2">г. Минск, ул. Примерная, д. 1</textarea>
                                        </div>
                                    </div>
                                    <button type="submit" class="btn btn-primary">Сохранить изменения</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-4">
                        <div class="card mb-4">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Служебная информация</h5>
                            </div>
                            <div class="card-body">
                                <dl class="mb-0">
                                    <dt>Табельный номер:</dt>
                                    <dd class="mb-2">EMP001</dd>
                                    
                                    <dt>Должность:</dt>
                                    <dd class="mb-2">Старший разработчик</dd>
                                    
                                    <dt>Отдел:</dt>
                                    <dd class="mb-2">Отдел разработки</dd>
                                    
                                    <dt>Дата приема:</dt>
                                    <dd class="mb-2">15 марта 2020 г.</dd>
                                    
                                    <dt>Статус:</dt>
                                    <dd><span class="badge bg-success">Активен</span></dd>
                                </dl>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Фотография для пропуска</h5>
                            </div>
                            <div class="card-body text-center">
                                <div class="mb-3">
                                    <img src="https://via.placeholder.com/150" alt="Фото" 
                                         class="img-thumbnail rounded-circle" style="width: 150px; height: 150px;">
                                </div>
                                <div class="btn-group">
                                    <button class="btn btn-outline-primary btn-sm">
                                        <i class="fas fa-upload me-1"></i> Загрузить
                                    </button>
                                    <button class="btn btn-outline-secondary btn-sm">
                                        <i class="fas fa-camera me-1"></i> Сделать фото
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getDocumentsSection() {
        return `
            <div class="section-content fade-in">
                <div class="row mb-4">
                    <div class="col-12">
                        <h2 class="section-title">
                            <i class="fas fa-file-alt me-2"></i> Мои документы
                        </h2>
                    </div>
                </div>

                <div class="row mb-4">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Все документы</h5>
                            </div>
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>Название документа</th>
                                                <th>Тип</th>
                                                <th>Дата</th>
                                                <th>Статус</th>
                                                <th>Действия</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <i class="fas fa-file-pdf text-danger me-2"></i>
                                                    Трудовой договор
                                                </td>
                                                <td>Трудовой договор</td>
                                                <td>15.03.2020</td>
                                                <td><span class="badge bg-success">Подписан</span></td>
                                                <td>
                                                    <button class="btn btn-sm btn-outline-primary me-1">
                                                        <i class="fas fa-eye"></i>
                                                    </button>
                                                    <button class="btn btn-sm btn-outline-secondary">
                                                        <i class="fas fa-download"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <i class="fas fa-file-word text-primary me-2"></i>
                                                    Должностная инструкция
                                                </td>
                                                <td>Инструкция</td>
                                                <td>20.03.2020</td>
                                                <td><span class="badge bg-success">Подписан</span></td>
                                                <td>
                                                    <button class="btn btn-sm btn-outline-primary me-1">
                                                        <i class="fas fa-eye"></i>
                                                    </button>
                                                    <button class="btn btn-sm btn-outline-secondary">
                                                        <i class="fas fa-download"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <i class="fas fa-file-signature text-warning me-2"></i>
                                                    Дополнительное соглашение №1
                                                </td>
                                                <td>Соглашение</td>
                                                <td>10.04.2024</td>
                                                <td><span class="badge bg-warning">Ожидает подписи</span></td>
                                                <td>
                                                    <button class="btn btn-sm btn-success me-1">
                                                        <i class="fas fa-signature"></i> Подписать
                                                    </button>
                                                    <button class="btn btn-sm btn-outline-primary">
                                                        <i class="fas fa-eye"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-md-6">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Категории документов</h5>
                            </div>
                            <div class="card-body">
                                <div class="list-group">
                                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                                        <span>
                                            <i class="fas fa-file-contract me-2"></i>
                                            Трудовые договоры
                                        </span>
                                        <span class="badge bg-primary rounded-pill">2</span>
                                    </a>
                                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                                        <span>
                                            <i class="fas fa-file-medical me-2"></i>
                                            Медицинские документы
                                        </span>
                                        <span class="badge bg-primary rounded-pill">3</span>
                                    </a>
                                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                                        <span>
                                            <i class="fas fa-passport me-2"></i>
                                            Паспортные данные
                                        </span>
                                        <span class="badge bg-primary rounded-pill">1</span>
                                    </a>
                                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                                        <span>
                                            <i class="fas fa-graduation-cap me-2"></i>
                                            Образование и сертификаты
                                        </span>
                                        <span class="badge bg-primary rounded-pill">4</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Электронная подпись</h5>
                            </div>
                            <div class="card-body">
                                <p class="card-text">Для подписания документов используйте электронную подпись через СМС-код.</p>
                                <div class="alert alert-info">
                                    <i class="fas fa-info-circle me-2"></i>
                                    Код подтверждения будет отправлен на ваш мобильный телефон.
                                </div>
                                <button class="btn btn-primary w-100">
                                    <i class="fas fa-mobile-alt me-2"></i>
                                    Запросить код для подписи
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getRequestsSection() {
        return `
            <div class="section-content fade-in">
                <div class="row mb-4">
                    <div class="col-12">
                        <h2 class="section-title">
                            <i class="fas fa-clipboard-list me-2"></i> Мои заявки
                        </h2>
                    </div>
                </div>

                <div class="row mb-4">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Новая заявка</h5>
                            </div>
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-3 mb-3">
                                        <button class="btn btn-outline-primary w-100 h-100" data-action="vacation-modal">
                                            <i class="fas fa-umbrella-beach fa-2x mb-2"></i><br>
                                            Отпуск
                                        </button>
                                    </div>
                                    <div class="col-md-3 mb-3">
                                        <button class="btn btn-outline-success w-100 h-100" data-action="sick-leave">
                                            <i class="fas fa-file-medical fa-2x mb-2"></i><br>
                                            Больничный
                                        </button>
                                    </div>
                                    <div class="col-md-3 mb-3">
                                        <button class="btn btn-outline-info w-100 h-100" data-action="business-trip">
                                            <i class="fas fa-plane fa-2x mb-2"></i><br>
                                            Командировка
                                        </button>
                                    </div>
                                    <div class="col-md-3 mb-3">
                                        <button class="btn btn-outline-warning w-100 h-100" data-action="certificate">
                                            <i class="fas fa-file-certificate fa-2x mb-2"></i><br>
                                            Справка
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">История заявок</h5>
                            </div>
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>Тип заявки</th>
                                                <th>Дата подачи</th>
                                                <th>Период</th>
                                                <th>Статус</th>
                                                <th>Согласующие</th>
                                                <th>Действия</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <i class="fas fa-umbrella-beach me-2 text-primary"></i>
                                                    Ежегодный отпуск
                                                </td>
                                                <td>20.03.2024</td>
                                                <td>15.05.2024 - 30.05.2024</td>
                                                <td><span class="badge bg-success">Согласовано</span></td>
                                                <td>
                                                    <div class="avatar-group">
                                                        <span class="avatar avatar-sm bg-success">ИИ</span>
                                                        <span class="avatar avatar-sm bg-info">ПС</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <button class="btn btn-sm btn-outline-primary">
                                                        <i class="fas fa-eye"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <i class="fas fa-graduation-cap me-2 text-info"></i>
                                                    Учебный отпуск
                                                </td>
                                                <td>05.04.2024</td>
                                                <td>01.06.2024 - 15.06.2024</td>
                                                <td><span class="badge bg-warning">На согласовании</span></td>
                                                <td>
                                                    <div class="avatar-group">
                                                        <span class="avatar avatar-sm bg-info">ПС</span>
                                                        <span class="avatar avatar-sm bg-secondary">HR</span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <button class="btn btn-sm btn-outline-warning">
                                                        <i class="fas fa-clock"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getSalarySection() {
        return `
            <div class="section-content fade-in">
                <div class="row mb-4">
                    <div class="col-12">
                        <h2 class="section-title">
                            <i class="fas fa-file-invoice-dollar me-2"></i> Расчетные листки
                        </h2>
                    </div>
                </div>

                <div class="row mb-4">
                    <div class="col-12">
                        <div class="alert alert-warning">
                            <i class="fas fa-shield-alt me-2"></i>
                            Этот раздел защищен двухфакторной аутентификацией. Для доступа к финансовой информации требуется подтверждение.
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-lg-8">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Расчетный листок за апрель 2024</h5>
                            </div>
                            <div class="card-body">
                                <div class="row mb-4">
                                    <div class="col-md-6">
                                        <div class="salary-summary">
                                            <h3 class="text-success">${AppUtils.formatCurrency(2610)}</h3>
                                            <p class="text-muted">К выплате</p>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="text-md-end">
                                            <p class="mb-1"><strong>Период:</strong> 01.04.2024 - 30.04.2024</p>
                                            <p class="mb-1"><strong>Оклад:</strong> ${AppUtils.formatCurrency(2500)}</p>
                                            <p class="mb-0"><strong>Премия:</strong> ${AppUtils.formatCurrency(500)}</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="card bg-light mb-3">
                                            <div class="card-header bg-transparent">
                                                <h6 class="mb-0">Начисления</h6>
                                            </div>
                                            <div class="card-body">
                                                <table class="table table-sm">
                                                    <tbody>
                                                        <tr>
                                                            <td>Оклад</td>
                                                            <td class="text-end">${AppUtils.formatCurrency(2500)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Премия</td>
                                                            <td class="text-end">${AppUtils.formatCurrency(500)}</td>
                                                        </tr>
                                                        <tr class="table-success">
                                                            <td><strong>Всего начислено</strong></td>
                                                            <td class="text-end"><strong>${AppUtils.formatCurrency(3000)}</strong></td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="card bg-light mb-3">
                                            <div class="card-header bg-transparent">
                                                <h6 class="mb-0">Удержания</h6>
                                            </div>
                                            <div class="card-body">
                                                <table class="table table-sm">
                                                    <tbody>
                                                        <tr>
                                                            <td>Подоходный налог (13%)</td>
                                                            <td class="text-end">${AppUtils.formatCurrency(390)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Профсоюзные взносы</td>
                                                            <td class="text-end">${AppUtils.formatCurrency(30)}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>ФСЗН (1%)</td>
                                                            <td class="text-end">${AppUtils.formatCurrency(30)}</td>
                                                        </tr>
                                                        <tr class="table-danger">
                                                            <td><strong>Всего удержано</strong></td>
                                                            <td class="text-end"><strong>${AppUtils.formatCurrency(450)}</strong></td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="text-center mt-3">
                                    <button class="btn btn-outline-primary me-2">
                                        <i class="fas fa-download me-1"></i> Скачать PDF
                                    </button>
                                    <button class="btn btn-outline-secondary">
                                        <i class="fas fa-print me-1"></i> Печать
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-4">
                        <div class="card mb-4">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Архив расчетных листков</h5>
                            </div>
                            <div class="card-body">
                                <div class="list-group">
                                    <a href="#" class="list-group-item list-group-item-action">
                                        <div class="d-flex w-100 justify-content-between">
                                            <h6 class="mb-1">Март 2024</h6>
                                            <small>${AppUtils.formatCurrency(2436)}</small>
                                        </div>
                                        <small class="text-muted">Выплачено 05.04.2024</small>
                                    </a>
                                    <a href="#" class="list-group-item list-group-item-action">
                                        <div class="d-flex w-100 justify-content-between">
                                            <h6 class="mb-1">Февраль 2024</h6>
                                            <small>${AppUtils.formatCurrency(2800)}</small>
                                        </div>
                                        <small class="text-muted">Выплачено 05.03.2024</small>
                                    </a>
                                    <a href="#" class="list-group-item list-group-item-action">
                                        <div class="d-flex w-100 justify-content-between">
                                            <h6 class="mb-1">Январь 2024</h6>
                                            <small>${AppUtils.formatCurrency(2750)}</small>
                                        </div>
                                        <small class="text-muted">Выплачено 05.02.2024</small>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">График выплат</h5>
                            </div>
                            <div class="card-body">
                                <div class="calendar-events">
                                    <div class="event-item mb-3">
                                        <div class="event-date bg-success">
                                            <span class="day">20</span>
                                            <span class="month">апр</span>
                                        </div>
                                        <div class="event-content">
                                            <h6 class="mb-0">Аванс</h6>
                                            <small class="text-muted">40% от оклада</small>
                                        </div>
                                    </div>
                                    <div class="event-item">
                                        <div class="event-date bg-primary">
                                            <span class="day">05</span>
                                            <span class="month">май</span>
                                        </div>
                                        <div class="event-content">
                                            <h6 class="mb-0">Зарплата</h6>
                                            <small class="text-muted">Окончательный расчет</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getProfileSection() {
        return `
            <div class="section-content fade-in">
                <div class="row">
                    <div class="col-md-4">
                        <div class="card">
                            <div class="card-body text-center">
                                <div class="mb-3">
                                    <div class="avatar-upload">
                                        <div class="avatar-preview">
                                            <div id="imagePreview" style="background-image: url(https://via.placeholder.com/150);"></div>
                                        </div>
                                        <div class="mt-3">
                                            <button class="btn btn-sm btn-outline-primary me-1">
                                                <i class="fas fa-upload me-1"></i> Загрузить
                                            </button>
                                            <button class="btn btn-sm btn-outline-secondary">
                                                <i class="fas fa-camera me-1"></i> Сделать фото
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <h5>Иван Иванов</h5>
                                <p class="text-muted">Старший разработчик</p>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-8">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="card-title mb-0">Редактирование профиля</h5>
                            </div>
                            <div class="card-body">
                                <form id="profile-form">
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Электронная почта</label>
                                            <input type="email" class="form-control" value="i.ivanov@company.by" required>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Мобильный телефон</label>
                                            <input type="tel" class="form-control" value="+375 29 123-45-67" required>
                                        </div>
                                        <div class="col-12 mb-3">
                                            <label class="form-label">Адрес проживания</label>
                                            <textarea class="form-control" rows="2">г. Минск, ул. Примерная, д. 1</textarea>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Новый пароль</label>
                                            <input type="password" class="form-control" placeholder="Введите новый пароль">
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label">Подтверждение пароля</label>
                                            <input type="password" class="form-control" placeholder="Подтвердите новый пароль">
                                        </div>
                                    </div>
                                    <div class="d-flex justify-content-between">
                                        <button type="submit" class="btn btn-primary">Сохранить изменения</button>
                                        <button type="button" class="btn btn-outline-secondary" onclick="history.back()">Отмена</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    initSectionScripts(sectionName) {
        // Инициализация специфичных для раздела скриптов
        switch(sectionName) {
            case 'personal':
                this.initPersonalSection();
                break;
            case 'documents':
                this.initDocumentsSection();
                break;
            case 'requests':
                this.initRequestsSection();
                break;
            case 'salary':
                this.initSalarySection();
                break;
        }
    }

    initPersonalSection() {
        const form = document.getElementById('personal-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                AppUtils.showNotification('Личные данные сохранены', 'success');
            });
        }
    }

    initDocumentsSection() {
        // Инициализация действий с документами
        const signButtons = document.querySelectorAll('.btn-success');
        signButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.showSignatureModal();
            });
        });
    }

    initRequestsSection() {
        // Инициализация кнопок создания заявок
        const actionButtons = document.querySelectorAll('[data-action]');
        actionButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                this.handleRequestAction(action);
            });
        });
    }

    initSalarySection() {
        // Дополнительная инициализация для финансового раздела
        console.log('Финансовый раздел инициализирован');
    }

    showSignatureModal() {
        // Показать модальное окно для электронной подписи
        AppUtils.showNotification('Запрос кода подтверждения отправлен', 'info');
    }

    handleRequestAction(action) {
        switch(action) {
            case 'vacation-modal':
                this.showVacationModal();
                break;
            case 'sick-leave':
                AppUtils.showNotification('Форма больничного листа', 'info');
                break;
            case 'business-trip':
                AppUtils.showNotification('Форма командировки', 'info');
                break;
            case 'certificate':
                AppUtils.showNotification('Запрос справки о доходах', 'info');
                break;
        }
    }

    showVacationModal() {
        // В реальном приложении здесь была бы загрузка модального окна
        AppUtils.showNotification('Форма отпуска загружается...', 'info');
        
        // Для демонстрации показываем уведомление
        setTimeout(() => {
            this.vacationModal.show();
        }, 500);
    }

    handleQuickAction(action) {
        switch(action) {
            case 'vacation':
                this.loadSection('requests');
                setTimeout(() => this.showVacationModal(), 500);
                break;
            case 'sick':
                AppUtils.showNotification('Открытие формы больничного', 'info');
                break;
            case 'documents':
                this.loadSection('documents');
                break;
            case 'ticket':
                AppUtils.showNotification('Создание тикета в техподдержку', 'info');
                break;
            case 'certificate':
                AppUtils.showNotification('Запрос справки о доходах', 'info');
                break;
        }
    }

    updateBreadcrumb(sectionName) {
        if (!this.breadcrumbCurrent) return;

        const sectionTitles = {
            'dashboard': 'Дашборд',
            'personal': 'Личная информация',
            'documents': 'Документы',
            'requests': 'Мои заявки',
            'salary': 'Расчетные листки',
            'profile': 'Редактирование профиля'
        };

        this.breadcrumbCurrent.textContent = sectionTitles[sectionName] || sectionName;
    }

    updateNotificationCount() {
        const countElement = document.getElementById('notification-count');
        if (countElement) {
            // В реальном приложении здесь был бы запрос к серверу
            const count = 3; // Примерное количество уведомлений
            countElement.textContent = count;
            countElement.style.display = count > 0 ? 'inline' : 'none';
        }
    }
}

// Инициализация дашборда при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new Dashboard();
    
    // Экспорт для отладки
    window.Dashboard = dashboard;
});