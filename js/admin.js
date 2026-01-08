// Admin System - Система управления пользователями
class AdminSystem {
    constructor() {
        this.users = [];
        this.currentUserId = 1; // ID текущего администратора
        this.departments = [
            { id: 'it', name: 'IT отдел' },
            { id: 'hr', name: 'Отдел кадров' },
            { id: 'finance', name: 'Финансовый отдел' },
            { id: 'sales', name: 'Отдел продаж' },
            { id: 'marketing', name: 'Маркетинг' },
            { id: 'support', name: 'Техническая поддержка' },
            { id: 'admin', name: 'Администрация' },
            { id: 'dev', name: 'Отдел разработки' },
            { id: 'qa', name: 'Контроль качества' },
            { id: 'ops', name: 'Операционный отдел' }
        ];
        
        this.positions = [
            'Младший разработчик',
            'Разработчик',
            'Старший разработчик',
            'Ведущий разработчик',
            'Тимлид',
            'Менеджер проекта',
            'HR-менеджер',
            'Бухгалтер',
            'Финансовый аналитик',
            'Менеджер по продажам',
            'Маркетолог',
            'Дизайнер',
            'Тестировщик',
            'Системный администратор',
            'Технический писатель',
            'Аналитик',
            'Архитектор',
            'DevOps инженер'
        ];
        
        this.init();
    }

    async init() {
        const adminAuth = localStorage.getItem('admin_auth');
        if (!adminAuth) {
            // Показать форму входа админа
            this.showAdminLogin();
            return;
        }
    

        // Инициализация элементов
        this.initElements();
        
        // Загрузка данных
        await this.loadUsers();
        
        // Настройка событий
        this.bindEvents();
        
        // Инициализация интерфейса
        this.renderUsersTable();
        this.renderStatistics();
        
        // Инициализация компонентов
        this.initSelect2();
        this.initDataTable();
        
        console.log('Admin system initialized');
    }

    // Проверка прав администратора
    checkAdminAccess() {
        try {
            const userData = localStorage.getItem('employee_auth_data');
            if (!userData) {
                this.redirectToLogin('Требуется авторизация');
                return false;
            }

            const user = JSON.parse(userData);
            
            // Проверка роли администратора
            if (user.role !== 'admin' && user.employeeNumber !== 'ADMIN001') {
                this.redirectToLogin('Недостаточно прав');
                return false;
            }

            this.currentUserId = user.id;
            return true;

        } catch (error) {
            console.error('Ошибка проверки прав:', error);
            this.redirectToLogin('Ошибка авторизации');
            return false;
        }
    }

    redirectToLogin(message) {
        alert(`${message}. Перенаправление на страницу входа...`);
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }

    initElements() {
        // Основные элементы
        this.userTable = document.getElementById('userTable');
        this.userTableBody = document.getElementById('userTableBody');
        this.statsCards = document.querySelectorAll('.stat-card');
        this.searchInput = document.getElementById('userSearch');
        this.filterDepartment = document.getElementById('filterDepartment');
        this.filterStatus = document.getElementById('filterStatus');
        
        // Кнопки
        this.addUserBtn = document.getElementById('addUserBtn');
        this.exportBtn = document.getElementById('exportBtn');
        this.importBtn = document.getElementById('importBtn');
        this.bulkActionsBtn = document.getElementById('bulkActionsBtn');
        this.applyFiltersBtn = document.getElementById('applyFilters');
        this.resetFiltersBtn = document.getElementById('resetFilters');
        
        // Модальные окна
        this.userModal = new bootstrap.Modal(document.getElementById('userModal'));
        this.userModalTitle = document.getElementById('userModalTitle');
        this.userForm = document.getElementById('userForm');
        this.userIdField = document.getElementById('userId');
        
        // Форма пользователя
        this.userFormElements = {
            fullname: document.getElementById('userFullname'),
            email: document.getElementById('userEmail'),
            phone: document.getElementById('userPhone'),
            employeeNumber: document.getElementById('userEmployeeNumber'),
            department: document.getElementById('userDepartment'),
            position: document.getElementById('userPosition'),
            role: document.getElementById('userRole'),
            status: document.getElementById('userStatus'),
            password: document.getElementById('userPassword'),
            confirmPassword: document.getElementById('userConfirmPassword'),
            startDate: document.getElementById('userStartDate'),
            address: document.getElementById('userAddress'),
            notes: document.getElementById('userNotes')
        };

        // Генерация пароля
        this.generatePasswordBtn = document.getElementById('generatePassword');
        this.passwordStrength = document.getElementById('passwordStrength');
        
        // Превью аватарки
        this.avatarPreview = document.getElementById('avatarPreview');
        this.avatarUpload = document.getElementById('avatarUpload');
        
        // Статистика
        this.totalUsers = document.getElementById('totalUsers');
        this.activeUsers = document.getElementById('activeUsers');
        this.inactiveUsers = document.getElementById('inactiveUsers');
        this.newUsers = document.getElementById('newUsers');
    }

    async loadUsers() {
        try {
            // В реальном приложении здесь был бы запрос к API
            // Для демо используем localStorage
            
            const savedUsers = localStorage.getItem('admin_users');
            
            if (savedUsers) {
                this.users = JSON.parse(savedUsers);
            } else {
                // Создаем демо-данные
                this.users = this.generateDemoUsers();
                this.saveUsers();
            }
            
            console.log(`Загружено ${this.users.length} пользователей`);
            
        } catch (error) {
            console.error('Ошибка загрузки пользователей:', error);
            this.users = [];
            this.showNotification('Ошибка загрузки данных', 'error');
        }
    }

    generateDemoUsers() {
        const demoUsers = [
            {
                id: 1,
                fullname: "Иванов Иван Иванович",
                email: "ivanov@company.by",
                phone: "+375 (29) 123-45-67",
                employeeNumber: "EMP001",
                department: "dev",
                position: "Старший разработчик",
                role: "user",
                status: "active",
                password: "password123",
                startDate: "2020-03-15",
                address: "г. Минск, ул. Примерная, 1",
                notes: "Ответственный сотрудник",
                avatar: "https://ui-avatars.com/api/?name=Иван+Иванов&background=1e3c72&color=fff",
                createdAt: "2020-03-15T10:00:00",
                updatedAt: "2024-01-15T14:30:00",
                lastLogin: "2024-05-20T09:15:00"
            },
            {
                id: 2,
                fullname: "Петрова Анна Сергеевна",
                email: "petrova@company.by",
                phone: "+375 (33) 234-56-78",
                employeeNumber: "EMP002",
                department: "hr",
                position: "HR-менеджер",
                role: "hr",
                status: "active",
                password: "password456",
                startDate: "2019-11-10",
                address: "г. Минск, пр-т Независимости, 10",
                notes: "",
                avatar: "https://ui-avatars.com/api/?name=Анна+Петрова&background=28a745&color=fff",
                createdAt: "2019-11-10T09:00:00",
                updatedAt: "2024-02-20T11:45:00",
                lastLogin: "2024-05-19T08:30:00"
            },
            {
                id: 3,
                fullname: "Сидоров Алексей Владимирович",
                email: "sidorov@company.by",
                phone: "+375 (44) 345-67-89",
                employeeNumber: "EMP003",
                department: "finance",
                position: "Бухгалтер",
                role: "finance",
                status: "active",
                password: "password789",
                startDate: "2021-06-20",
                address: "г. Минск, ул. Ленина, 25",
                notes: "Работает с первичной документацией",
                avatar: "https://ui-avatars.com/api/?name=Алексей+Сидоров&background=17a2b8&color=fff",
                createdAt: "2021-06-20T08:00:00",
                updatedAt: "2024-03-10T16:20:00",
                lastLogin: "2024-05-18T10:15:00"
            },
            {
                id: 4,
                fullname: "Ковалева Мария Петровна",
                email: "kovaleva@company.by",
                phone: "+375 (29) 456-78-90",
                employeeNumber: "EMP004",
                department: "sales",
                position: "Менеджер по продажам",
                role: "user",
                status: "active",
                password: "password101",
                startDate: "2022-09-05",
                address: "г. Минск, ул. Горького, 15",
                notes: "",
                avatar: "https://ui-avatars.com/api/?name=Мария+Ковалева&background=ffc107&color=000",
                createdAt: "2022-09-05T09:30:00",
                updatedAt: "2024-04-05T13:15:00",
                lastLogin: "2024-05-17T14:45:00"
            },
            {
                id: 5,
                fullname: "Николаев Дмитрий Сергеевич",
                email: "nikolaev@company.by",
                phone: "+375 (33) 567-89-01",
                employeeNumber: "EMP005",
                department: "it",
                position: "Системный администратор",
                role: "admin",
                status: "active",
                password: "password202",
                startDate: "2023-01-10",
                address: "г. Минск, ул. Козлова, 30",
                notes: "Администратор системы",
                avatar: "https://ui-avatars.com/api/?name=Дмитрий+Николаев&background=dc3545&color=fff",
                createdAt: "2023-01-10T10:00:00",
                updatedAt: "2024-05-01T09:00:00",
                lastLogin: "2024-05-20T07:45:00"
            },
            {
                id: 6,
                fullname: "Семенова Ольга Викторовна",
                email: "semenova@company.by",
                phone: "+375 (44) 678-90-12",
                employeeNumber: "EMP006",
                department: "marketing",
                position: "Маркетолог",
                role: "user",
                status: "inactive",
                password: "password303",
                startDate: "2023-03-15",
                address: "г. Минск, ул. Кульман, 8",
                notes: "В декретном отпуске",
                avatar: "https://ui-avatars.com/api/?name=Ольга+Семенова&background=6f42c1&color=fff",
                createdAt: "2023-03-15T11:00:00",
                updatedAt: "2023-12-20T15:30:00",
                lastLogin: "2023-12-15T10:20:00"
            }
        ];

        return demoUsers;
    }

    saveUsers() {
        try {
            localStorage.setItem('admin_users', JSON.stringify(this.users));
            console.log('Пользователи сохранены');
        } catch (error) {
            console.error('Ошибка сохранения пользователей:', error);
            this.showNotification('Ошибка сохранения данных', 'error');
        }
    }

    bindEvents() {
        // Добавление пользователя
        if (this.addUserBtn) {
            this.addUserBtn.addEventListener('click', () => this.openAddUserModal());
        }

        // Поиск пользователей
        if (this.searchInput) {
            this.searchInput.addEventListener('input', 
                AppUtils.debounce(() => this.searchUsers(), 300)
            );
        }

        // Фильтрация
        if (this.applyFiltersBtn) {
            this.applyFiltersBtn.addEventListener('click', () => this.applyFilters());
        }

        if (this.resetFiltersBtn) {
            this.resetFiltersBtn.addEventListener('click', () => this.resetFilters());
        }

        // Экспорт
        if (this.exportBtn) {
            this.exportBtn.addEventListener('click', () => this.exportUsers());
        }

        // Импорт
        if (this.importBtn) {
            this.importBtn.addEventListener('click', () => this.importUsers());
        }

        // Генерация пароля
        if (this.generatePasswordBtn) {
            this.generatePasswordBtn.addEventListener('click', () => this.generatePassword());
        }

        // Проверка пароля
        if (this.userFormElements.password) {
            this.userFormElements.password.addEventListener('input', () => this.checkPasswordStrength());
        }

        // Загрузка аватарки
        if (this.avatarUpload) {
            this.avatarUpload.addEventListener('change', (e) => this.handleAvatarUpload(e));
        }

        // Форма пользователя
        if (this.userForm) {
            this.userForm.addEventListener('submit', (e) => this.handleUserFormSubmit(e));
        }

        // Смена статуса в таблице
        this.userTableBody?.addEventListener('change', (e) => {
            if (e.target.classList.contains('user-status-toggle')) {
                const userId = parseInt(e.target.dataset.userId);
                const newStatus = e.target.checked ? 'active' : 'inactive';
                this.toggleUserStatus(userId, newStatus);
            }
        });

        // Заполнение отделов в фильтре
        this.populateDepartmentFilter();
    }

    populateDepartmentFilter() {
        if (!this.filterDepartment) return;
        
        this.filterDepartment.innerHTML = `
            <option value="">Все отделы</option>
            ${this.departments.map(dept => 
                `<option value="${dept.id}">${dept.name}</option>`
            ).join('')}
        `;
    }

    renderUsersTable() {
        if (!this.userTableBody) return;
        
        this.userTableBody.innerHTML = '';
        
        this.users.forEach(user => {
            const department = this.departments.find(d => d.id === user.department);
            const row = this.createUserRow(user, department);
            this.userTableBody.appendChild(row);
        });

        // Инициализация DataTables если есть
        if ($.fn.DataTable) {
            $(this.userTable).DataTable({
                pageLength: 25,
                language: {
                    url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/ru.json'
                },
                columnDefs: [
                    { orderable: false, targets: [0, 7] } // Колонки с чекбоксами и действиями
                ]
            });
        }
    }

    createUserRow(user, department) {
        const tr = document.createElement('tr');
        
        // Проверяем последний вход
        const lastLogin = user.lastLogin ? 
            AppUtils.formatDate(user.lastLogin, 'ru-RU') : 
            'Никогда';
        
        // Статус пользователя
        const statusBadge = user.status === 'active' ? 
            '<span class="badge bg-success">Активен</span>' :
            '<span class="badge bg-secondary">Неактивен</span>';
        
        // Роль пользователя
        const roleBadge = this.getRoleBadge(user.role);
        
        tr.innerHTML = `
            <td>
                <div class="form-check">
                    <input class="form-check-input user-checkbox" type="checkbox" value="${user.id}">
                </div>
            </td>
            <td>
                <div class="d-flex align-items-center">
                    <div class="avatar-sm me-3">
                        <img src="${user.avatar}" alt="${user.fullname}" 
                             class="rounded-circle" width="40" height="40">
                    </div>
                    <div>
                        <h6 class="mb-0">${user.fullname}</h6>
                        <small class="text-muted">${user.employeeNumber}</small>
                    </div>
                </div>
            </td>
            <td>${user.position}</td>
            <td>${department ? department.name : user.department}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>
                ${roleBadge}
                <div class="mt-1">${statusBadge}</div>
            </td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary edit-user" data-id="${user.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-outline-info view-user" data-id="${user.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-outline-warning reset-password" data-id="${user.id}">
                        <i class="fas fa-key"></i>
                    </button>
                    <button class="btn btn-outline-danger delete-user" data-id="${user.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;

        // Добавляем обработчики событий
        setTimeout(() => {
            const editBtn = tr.querySelector('.edit-user');
            const viewBtn = tr.querySelector('.view-user');
            const resetBtn = tr.querySelector('.reset-password');
            const deleteBtn = tr.querySelector('.delete-user');
            
            if (editBtn) editBtn.addEventListener('click', () => this.editUser(user.id));
            if (viewBtn) viewBtn.addEventListener('click', () => this.viewUser(user.id));
            if (resetBtn) resetBtn.addEventListener('click', () => this.resetUserPassword(user.id));
            if (deleteBtn) deleteBtn.addEventListener('click', () => this.deleteUser(user.id));
        }, 0);

        return tr;
    }

    getRoleBadge(role) {
        const roles = {
            'admin': { text: 'Администратор', class: 'bg-danger' },
            'hr': { text: 'HR', class: 'bg-info' },
            'finance': { text: 'Финансы', class: 'bg-success' },
            'manager': { text: 'Менеджер', class: 'bg-primary' },
            'user': { text: 'Сотрудник', class: 'bg-secondary' }
        };
        
        const roleConfig = roles[role] || { text: role, class: 'bg-light text-dark' };
        return `<span class="badge ${roleConfig.class}">${roleConfig.text}</span>`;
    }

    renderStatistics() {
        if (!this.users.length) return;
        
        const total = this.users.length;
        const active = this.users.filter(u => u.status === 'active').length;
        const inactive = this.users.filter(u => u.status === 'inactive').length;
        
        // Новые пользователи за последние 30 дней
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const newUsers = this.users.filter(u => {
            const created = new Date(u.createdAt);
            return created > thirtyDaysAgo;
        }).length;
        
        // Обновляем статистику
        if (this.totalUsers) this.totalUsers.textContent = total;
        if (this.activeUsers) this.activeUsers.textContent = active;
        if (this.inactiveUsers) this.inactiveUsers.textContent = inactive;
        if (this.newUsers) this.newUsers.textContent = newUsers;
        
        // Обновляем проценты в карточках
        this.updateStatsCards(active, inactive, newUsers, total);
    }

    updateStatsCards(active, inactive, newUsers, total) {
        this.statsCards.forEach(card => {
            const valueElement = card.querySelector('.stat-value');
            const percentElement = card.querySelector('.stat-percent');
            
            if (!valueElement || !percentElement) return;
            
            const cardType = card.dataset.stat;
            let percent = 0;
            
            switch(cardType) {
                case 'active':
                    percent = total > 0 ? Math.round((active / total) * 100) : 0;
                    break;
                case 'inactive':
                    percent = total > 0 ? Math.round((inactive / total) * 100) : 0;
                    break;
                case 'new':
                    percent = total > 0 ? Math.round((newUsers / total) * 100) : 0;
                    break;
            }
            
            percentElement.textContent = `${percent}%`;
            
            // Добавляем анимацию
            percentElement.style.width = `${percent}%`;
        });
    }

    openAddUserModal() {
        this.resetUserForm();
        this.userModalTitle.textContent = 'Добавить нового сотрудника';
        this.userIdField.value = '';
        
        // Генерируем табельный номер
        const nextNumber = this.generateEmployeeNumber();
        this.userFormElements.employeeNumber.value = nextNumber;
        
        // Устанавливаем дату по умолчанию
        this.userFormElements.startDate.value = new Date().toISOString().split('T')[0];
        
        // Генерируем начальный пароль
        this.generatePassword();
        
        this.userModal.show();
    }

    generateEmployeeNumber() {
        const existingNumbers = this.users.map(u => u.employeeNumber);
        let number = 1;
        
        while (existingNumbers.includes(`EMP${number.toString().padStart(3, '0')}`)) {
            number++;
        }
        
        return `EMP${number.toString().padStart(3, '0')}`;
    }

    editUser(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            this.showNotification('Пользователь не найден', 'error');
            return;
        }
        
        this.userModalTitle.textContent = 'Редактировать сотрудника';
        this.userIdField.value = userId;
        
        // Заполняем форму
        Object.keys(this.userFormElements).forEach(key => {
            if (this.userFormElements[key] && user[key] !== undefined) {
                if (key === 'password' || key === 'confirmPassword') {
                    this.userFormElements[key].value = ''; // Не показываем пароль
                } else {
                    this.userFormElements[key].value = user[key];
                }
            }
        });
        
        // Устанавливаем аватар
        if (this.avatarPreview && user.avatar) {
            this.avatarPreview.src = user.avatar;
        }
        
        this.userModal.show();
    }

    viewUser(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            this.showNotification('Пользователь не найден', 'error');
            return;
        }
        
        const department = this.departments.find(d => d.id === user.department);
        
        // Создаем модальное окно для просмотра
        const modalContent = `
            <div class="modal fade" id="viewUserModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Информация о сотруднике</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-4 text-center">
                                    <img src="${user.avatar}" alt="${user.fullname}" 
                                         class="img-fluid rounded-circle mb-3" style="max-width: 200px;">
                                    <h4>${user.fullname}</h4>
                                    <p class="text-muted">${user.position}</p>
                                    ${this.getRoleBadge(user.role)}
                                    <div class="mt-2">
                                        ${user.status === 'active' ? 
                                            '<span class="badge bg-success">Активен</span>' : 
                                            '<span class="badge bg-secondary">Неактивен</span>'}
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <label class="form-label text-muted">Табельный номер</label>
                                            <p class="form-control-static">${user.employeeNumber}</p>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label text-muted">Дата приема</label>
                                            <p class="form-control-static">${AppUtils.formatDate(user.startDate)}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <label class="form-label text-muted">Email</label>
                                            <p class="form-control-static">${user.email}</p>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label text-muted">Телефон</label>
                                            <p class="form-control-static">${user.phone}</p>
                                        </div>
                                    </div>
                                    
                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <label class="form-label text-muted">Отдел</label>
                                            <p class="form-control-static">${department ? department.name : user.department}</p>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label text-muted">Последний вход</label>
                                            <p class="form-control-static">
                                                ${user.lastLogin ? AppUtils.formatDate(user.lastLogin) : 'Никогда'}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label class="form-label text-muted">Адрес</label>
                                        <p class="form-control-static">${user.address || 'Не указан'}</p>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label class="form-label text-muted">Примечания</label>
                                        <p class="form-control-static">${user.notes || 'Нет примечаний'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрыть</button>
                            <button type="button" class="btn btn-primary" onclick="adminSystem.editUser(${userId})">
                                <i class="fas fa-edit me-1"></i> Редактировать
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Добавляем модальное окно в DOM
        let modalContainer = document.getElementById('modalContainer');
        if (!modalContainer) {
            modalContainer = document.createElement('div');
            modalContainer.id = 'modalContainer';
            document.body.appendChild(modalContainer);
        }
        
        modalContainer.innerHTML = modalContent;
        
        // Показываем модальное окно
        const modal = new bootstrap.Modal(document.getElementById('viewUserModal'));
        modal.show();
    }

    async handleUserFormSubmit(e) {
        e.preventDefault();
        
        if (!this.validateUserForm()) {
            return;
        }
        
        const formData = this.getFormData();
        const userId = this.userIdField.value;
        
        if (userId) {
            // Редактирование существующего пользователя
            this.updateUser(parseInt(userId), formData);
        } else {
            // Добавление нового пользователя
            this.addUser(formData);
        }
    }

    validateUserForm() {
        const elements = this.userFormElements;
        
        // Проверка обязательных полей
        const requiredFields = ['fullname', 'email', 'employeeNumber', 'department', 'position'];
        for (const field of requiredFields) {
            if (!elements[field].value.trim()) {
                this.showNotification(`Поле "${this.getFieldLabel(field)}" обязательно для заполнения`, 'error');
                elements[field].focus();
                return false;
            }
        }
        
        // Проверка email
        if (!AppUtils.isValidEmail(elements.email.value)) {
            this.showNotification('Введите корректный email адрес', 'error');
            elements.email.focus();
            return false;
        }
        
        // Проверка телефона
        if (elements.phone.value && !AppUtils.isValidPhone(elements.phone.value)) {
            this.showNotification('Введите корректный номер телефона в формате +375 (XX) XXX-XX-XX', 'error');
            elements.phone.focus();
            return false;
        }
        
        // Проверка пароля (только для новых пользователей)
        if (!this.userIdField.value) {
            if (elements.password.value.length < 6) {
                this.showNotification('Пароль должен содержать минимум 6 символов', 'error');
                elements.password.focus();
                return false;
            }
            
            if (elements.password.value !== elements.confirmPassword.value) {
                this.showNotification('Пароли не совпадают', 'error');
                elements.confirmPassword.focus();
                return false;
            }
        }
        
        return true;
    }

    getFieldLabel(fieldName) {
        const labels = {
            fullname: 'ФИО',
            email: 'Email',
            phone: 'Телефон',
            employeeNumber: 'Табельный номер',
            department: 'Отдел',
            position: 'Должность',
            role: 'Роль',
            status: 'Статус',
            password: 'Пароль',
            confirmPassword: 'Подтверждение пароля',
            startDate: 'Дата приема',
            address: 'Адрес',
            notes: 'Примечания'
        };
        
        return labels[fieldName] || fieldName;
    }

    getFormData() {
        const formData = {};
        Object.keys(this.userFormElements).forEach(key => {
            formData[key] = this.userFormElements[key].value.trim();
        });
        
        // Генерируем аватар если не загружен
        if (!this.avatarPreview.src.includes('data:image')) {
            const name = formData.fullname.replace(/\s+/g, '+');
            formData.avatar = `https://ui-avatars.com/api/?name=${name}&background=1e3c72&color=fff`;
        } else {
            formData.avatar = this.avatarPreview.src;
        }
        
        return formData;
    }

    addUser(userData) {
        // Генерируем ID
        const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
        
        const newUser = {
            id: newId,
            ...userData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            lastLogin: null
        };
        
        this.users.unshift(newUser);
        this.saveUsers();
        
        this.userModal.hide();
        this.renderUsersTable();
        this.renderStatistics();
        
        this.showNotification(`Сотрудник ${userData.fullname} успешно добавлен`, 'success');
        
        // Сбрасываем форму
        this.resetUserForm();
    }

    updateUser(userId, userData) {
        const userIndex = this.users.findIndex(u => u.id === userId);
        
        if (userIndex === -1) {
            this.showNotification('Пользователь не найден', 'error');
            return;
        }
        
        // Сохраняем старые данные
        const oldUser = this.users[userIndex];
        
        // Обновляем только измененные поля
        const updatedUser = {
            ...oldUser,
            ...userData,
            id: userId,
            updatedAt: new Date().toISOString()
        };
        
        // Если пароль не изменился, сохраняем старый
        if (!userData.password) {
            updatedUser.password = oldUser.password;
        }
        
        this.users[userIndex] = updatedUser;
        this.saveUsers();
        
        this.userModal.hide();
        this.renderUsersTable();
        
        this.showNotification(`Данные сотрудника ${userData.fullname} успешно обновлены`, 'success');
    }

    resetUserPassword(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            this.showNotification('Пользователь не найден', 'error');
            return;
        }
        
        if (!confirm(`Сгенерировать новый пароль для ${user.fullname}?`)) {
            return;
        }
        
        const newPassword = this.generateStrongPassword();
        
        // В реальном приложении здесь была бы отправка email
        user.password = newPassword;
        user.updatedAt = new Date().toISOString();
        
        this.saveUsers();
        
        // Показываем пароль для копирования
        const passwordDisplay = `
            <div class="alert alert-info mt-3">
                <h6>Новый пароль для ${user.fullname}:</h6>
                <div class="d-flex align-items-center">
                    <code class="me-3" style="font-size: 1.2rem;">${newPassword}</code>
                    <button class="btn btn-sm btn-outline-secondary copy-password" 
                            data-password="${newPassword}">
                        <i class="fas fa-copy"></i> Копировать
                    </button>
                </div>
                <small class="text-muted mt-2 d-block">
                    <i class="fas fa-exclamation-triangle me-1"></i>
                    Сохраните этот пароль. Он больше не будет показан.
                </small>
            </div>
        `;
        
        this.showNotificationWithContent(`Пароль для ${user.fullname} сброшен`, passwordDisplay);
        
        // Добавляем обработчик копирования
        setTimeout(() => {
            document.querySelectorAll('.copy-password').forEach(btn => {
                btn.addEventListener('click', function() {
                    const password = this.dataset.password;
                    navigator.clipboard.writeText(password).then(() => {
                        this.innerHTML = '<i class="fas fa-check"></i> Скопировано';
                        this.classList.add('btn-success');
                        setTimeout(() => {
                            this.innerHTML = '<i class="fas fa-copy"></i> Копировать';
                            this.classList.remove('btn-success');
                        }, 2000);
                    });
                });
            });
        }, 100);
    }

    deleteUser(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            this.showNotification('Пользователь не найден', 'error');
            return;
        }
        
        if (!confirm(`Вы уверены, что хотите удалить сотрудника ${user.fullname}?`)) {
            return;
        }
        
        this.users = this.users.filter(u => u.id !== userId);
        this.saveUsers();
        
        this.renderUsersTable();
        this.renderStatistics();
        
        this.showNotification(`Сотрудник ${user.fullname} удален`, 'success');
    }

    toggleUserStatus(userId, newStatus) {
        const user = this.users.find(u => u.id === userId);
        if (!user) return;
        
        user.status = newStatus;
        user.updatedAt = new Date().toISOString();
        
        this.saveUsers();
        this.renderStatistics();
        
        this.showNotification(
            `Статус сотрудника ${user.fullname} изменен на "${newStatus === 'active' ? 'Активен' : 'Неактивен'}"`,
            'info'
        );
    }

    generatePassword() {
        const password = this.generateStrongPassword();
        this.userFormElements.password.value = password;
        this.userFormElements.confirmPassword.value = password;
        this.checkPasswordStrength();
    }

    generateStrongPassword() {
        const length = 12;
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
        let password = "";
        
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        
        return password;
    }

    checkPasswordStrength() {
        const password = this.userFormElements.password.value;
        if (!password) {
            this.passwordStrength.innerHTML = '';
            return;
        }
        
        let strength = 0;
        let feedback = '';
        let color = '#dc3545';
        
        // Проверки
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        switch(strength) {
            case 0:
            case 1:
                feedback = 'Очень слабый';
                color = '#dc3545';
                break;
            case 2:
                feedback = 'Слабый';
                color = '#ffc107';
                break;
            case 3:
                feedback = 'Средний';
                color = '#17a2b8';
                break;
            case 4:
                feedback = 'Хороший';
                color = '#28a745';
                break;
            case 5:
                feedback = 'Отличный';
                color = '#20c997';
                break;
        }
        
        this.passwordStrength.innerHTML = `
            <div class="password-strength-bar">
                <div class="strength-fill" style="width: ${strength * 20}%; background-color: ${color};"></div>
            </div>
            <small class="strength-text" style="color: ${color};">${feedback}</small>
        `;
    }

    handleAvatarUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        if (!file.type.match('image.*')) {
            this.showNotification('Пожалуйста, выберите изображение', 'error');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) { // 5MB
            this.showNotification('Размер файла не должен превышать 5MB', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            this.avatarPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    searchUsers() {
        const searchTerm = this.searchInput.value.toLowerCase().trim();
        
        if (!searchTerm) {
            this.renderUsersTable();
            return;
        }
        
        const filteredUsers = this.users.filter(user => {
            return (
                user.fullname.toLowerCase().includes(searchTerm) ||
                user.email.toLowerCase().includes(searchTerm) ||
                user.employeeNumber.toLowerCase().includes(searchTerm) ||
                user.position.toLowerCase().includes(searchTerm) ||
                user.phone.toLowerCase().includes(searchTerm)
            );
        });
        
        this.renderFilteredUsers(filteredUsers);
    }

    renderFilteredUsers(users) {
        if (!this.userTableBody) return;
        
        this.userTableBody.innerHTML = '';
        
        users.forEach(user => {
            const department = this.departments.find(d => d.id === user.department);
            const row = this.createUserRow(user, department);
            this.userTableBody.appendChild(row);
        });
        
        // Обновляем статистику
        this.updateFilteredStats(users);
    }

    updateFilteredStats(filteredUsers) {
        const active = filteredUsers.filter(u => u.status === 'active').length;
        const inactive = filteredUsers.filter(u => u.status === 'inactive').length;
        const total = filteredUsers.length;
        
        // Обновляем только если есть изменения
        if (this.totalUsers && this.totalUsers.textContent !== total.toString()) {
            this.totalUsers.textContent = total;
            this.activeUsers.textContent = active;
            this.inactiveUsers.textContent = inactive;
        }
    }

    applyFilters() {
        const department = this.filterDepartment.value;
        const status = this.filterStatus.value;
        
        let filteredUsers = this.users;
        
        if (department) {
            filteredUsers = filteredUsers.filter(user => user.department === department);
        }
        
        if (status) {
            filteredUsers = filteredUsers.filter(user => user.status === status);
        }
        
        this.renderFilteredUsers(filteredUsers);
    }

    resetFilters() {
        if (this.filterDepartment) this.filterDepartment.value = '';
        if (this.filterStatus) this.filterStatus.value = '';
        if (this.searchInput) this.searchInput.value = '';
        
        this.renderUsersTable();
        this.renderStatistics();
    }

    exportUsers() {
        const data = JSON.stringify(this.users, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `users_export_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Данные экспортированы в JSON файл', 'success');
    }

    importUsers() {
        // Создаем input для выбора файла
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedUsers = JSON.parse(e.target.result);
                    
                    if (!Array.isArray(importedUsers)) {
                        throw new Error('Некорректный формат данных');
                    }
                    
                    // Проверяем структуру данных
                    const requiredFields = ['fullname', 'email', 'employeeNumber'];
                    importedUsers.forEach((user, index) => {
                        requiredFields.forEach(field => {
                            if (!user[field]) {
                                throw new Error(`Пользователь ${index + 1}: отсутствует поле ${field}`);
                            }
                        });
                    });
                    
                    // Объединяем с существующими пользователями
                    importedUsers.forEach(newUser => {
                        // Проверяем, существует ли пользователь с таким email или табельным номером
                        const existingIndex = this.users.findIndex(u => 
                            u.email === newUser.email || u.employeeNumber === newUser.employeeNumber
                        );
                        
                        if (existingIndex !== -1) {
                            // Обновляем существующего пользователя
                            this.users[existingIndex] = {
                                ...this.users[existingIndex],
                                ...newUser,
                                id: this.users[existingIndex].id,
                                updatedAt: new Date().toISOString()
                            };
                        } else {
                            // Добавляем нового пользователя
                            const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
                            this.users.push({
                                id: newId,
                                ...newUser,
                                createdAt: newUser.createdAt || new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                                status: newUser.status || 'active',
                                role: newUser.role || 'user'
                            });
                        }
                    });
                    
                    this.saveUsers();
                    this.renderUsersTable();
                    this.renderStatistics();
                    
                    this.showNotification(`Импортировано ${importedUsers.length} пользователей`, 'success');
                    
                } catch (error) {
                    console.error('Ошибка импорта:', error);
                    this.showNotification(`Ошибка импорта: ${error.message}`, 'error');
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    }

    resetUserForm() {
        if (this.userForm) {
            this.userForm.reset();
        }
        
        Object.keys(this.userFormElements).forEach(key => {
            if (this.userFormElements[key]) {
                this.userFormElements[key].value = '';
            }
        });
        
        // Сброс аватарки
        if (this.avatarPreview) {
            this.avatarPreview.src = 'https://ui-avatars.com/api/?name=Новый+Сотрудник&background=6c757d&color=fff';
        }
        
        // Сброс индикатора пароля
        if (this.passwordStrength) {
            this.passwordStrength.innerHTML = '';
        }
        
        // Сброс селектов
        if (this.userFormElements.department) {
            this.userFormElements.department.value = '';
        }
        
        if (this.userFormElements.position) {
            this.userFormElements.position.value = '';
        }
    }

    initSelect2() {
        // Инициализация Select2 для лучшего UX
        if ($.fn.select2) {
            $('#userDepartment').select2({
                placeholder: 'Выберите отдел',
                allowClear: true,
                width: '100%'
            });
            
            $('#userPosition').select2({
                placeholder: 'Выберите или введите должность',
                tags: true,
                data: this.positions.map(pos => ({ id: pos, text: pos })),
                width: '100%'
            });
            
            $('#userRole').select2({
                placeholder: 'Выберите роль',
                width: '100%'
            });
        }
    }

    initDataTable() {
        // Инициализация DataTables с кастомными настройками
        if ($.fn.DataTable && this.userTable) {
            $(this.userTable).DataTable({
                pageLength: 25,
                lengthMenu: [[10, 25, 50, 100, -1], [10, 25, 50, 100, "Все"]],
                language: {
                    url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/ru.json'
                },
                responsive: true,
                dom: '<"row"<"col-sm-12 col-md-6"l><"col-sm-12 col-md-6"f>>' +
                     '<"row"<"col-sm-12"tr>>' +
                     '<"row"<"col-sm-12 col-md-5"i><"col-sm-12 col-md-7"p>>',
                columnDefs: [
                    {
                        targets: 0,
                        orderable: false,
                        searchable: false,
                        className: 'dt-body-center'
                    },
                    {
                        targets: 7,
                        orderable: false,
                        searchable: false
                    }
                ],
                initComplete: function() {
                    // Кастомизация после инициализации
                    const api = this.api();
                    
                    // Добавляем кнопки экспорта
                    const buttons = [
                        {
                            text: '<i class="fas fa-file-excel"></i> Excel',
                            className: 'btn btn-success btn-sm me-1',
                            action: function() {
                                window.location.href = '/api/export/excel';
                            }
                        },
                        {
                            text: '<i class="fas fa-file-pdf"></i> PDF',
                            className: 'btn btn-danger btn-sm',
                            action: function() {
                                window.location.href = '/api/export/pdf';
                            }
                        }
                    ];
                    
                    // Добавляем кнопки в DOM
                    const buttonContainer = $('<div class="dt-buttons mb-3"></div>');
                    buttons.forEach(btn => {
                        buttonContainer.append(btn.text);
                    });
                    
                    $(api.table().container()).find('.dt-length').before(buttonContainer);
                }
            });
        }
    }

    showNotification(message, type = 'info') {
        AppUtils.showNotification(message, type, 3000);
    }

    showNotificationWithContent(title, content) {
        const notification = document.createElement('div');
        notification.className = 'notification-custom';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            max-width: 400px;
            animation: slideIn 0.3s ease;
        `;
        
        notification.innerHTML = `
            <div class="notification-header bg-primary text-white p-3 rounded-top">
                <h6 class="mb-0">${title}</h6>
                <button class="btn-close btn-close-white position-absolute top-0 end-0 m-2 close-notification"></button>
            </div>
            <div class="notification-body p-3">
                ${content}
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Закрытие по кнопке
        notification.querySelector('.close-notification').addEventListener('click', () => {
            notification.remove();
        });
        
        // Автоматическое закрытие через 10 секунд
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 10000);
    }
}

// Глобальные функции для использования в HTML
function logout() {
    if (confirm('Вы уверены, что хотите выйти?')) {
        localStorage.removeItem('employee_auth_data');
        window.location.href = 'index.html';
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (sidebar && mainContent) {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    window.adminSystem = new AdminSystem();
    
    // Настройка CSRF токена для AJAX запросов
    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        }
    });
});