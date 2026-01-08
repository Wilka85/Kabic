// requests.js

class RequestsSystem {
    constructor() {
        this.requests = [];
        this.currentFilter = 'all';
        this.currentSort = 'newest';
        this.currentType = 'all';
        this.editingRequestId = null;
        this.currentUser = this.getCurrentUser(); // Получаем текущего пользователя
        this.init();
    }

    // Получаем информацию о текущем пользователе
    getCurrentUser() {
        // В реальном приложении это может быть из localStorage, сессии или API
        // Для демо используем фиксированного пользователя
        return {
            id: 1,
            name: 'Иван Петров',
            email: 'ivan.petrov@company.com',
            department: 'Отдел разработки',
            position: 'Разработчик'
        };
        
        // Или из localStorage:
        // const userData = localStorage.getItem('currentUser');
        // return userData ? JSON.parse(userData) : { id: 1, name: 'Тестовый пользователь' };
    }

    // Получаем ID текущего пользователя
    getCurrentUserId() {
        return this.currentUser.id;
    }

    // Получаем имя текущего пользователя
    getCurrentUserName() {
        return this.currentUser.name;
    }

    loadRequests() {
        const saved = localStorage.getItem('employee-requests');
        if (saved) {
            const allRequests = JSON.parse(saved);
            // Фильтруем только заявки текущего пользователя
            const currentUserId = this.getCurrentUserId();
            this.requests = allRequests.filter(req => req.userId === currentUserId);
        } else {
            // Создаем тестовые данные для текущего пользователя
            this.requests = this.getSampleRequests();
            this.saveRequests();
        }
    }

    getSampleRequests() {
        const currentUserId = this.getCurrentUserId();
        const currentUserName = this.getCurrentUserName();
        
        const sampleData = [
            {
                id: 1001,
                number: 'REQ-1001',
                title: 'Заявление на ежегодный отпуск',
                type: 'vacation',
                description: 'Прошу предоставить ежегодный оплачиваемый отпуск с 15.06.2024 по 30.06.2024 (16 календарных дней).',
                priority: 'medium',
                status: 'pending',
                department: 'hr',
                userId: currentUserId,
                submittedBy: currentUserName,
                createdAt: new Date('2024-05-20').toISOString(),
                updatedAt: new Date('2024-05-20').toISOString(),
                assignedTo: 'Отдел кадров',
                dates: {
                    start: '2024-06-15',
                    end: '2024-06-30'
                },
                comments: [
                    {
                        user: 'HR менеджер',
                        date: '2024-05-21T10:30:00',
                        text: 'Заявка принята в обработку'
                    }
                ],
                attachments: ['отпуск.pdf'],
                history: [
                    {
                        status: 'created',
                        date: '2024-05-20T14:25:00',
                        user: currentUserName,
                        comment: 'Заявка создана'
                    },
                    {
                        status: 'pending',
                        date: '2024-05-20T14:25:00',
                        user: 'Система',
                        comment: 'Отправлена на рассмотрение'
                    }
                ]
            },
            {
                id: 1002,
                number: 'REQ-1002',
                title: 'Заявка на новый монитор',
                type: 'equipment',
                description: 'Требуется замена монитора Dell U2419H на более современную модель с разрешением 4K для работы с графикой.',
                priority: 'medium',
                status: 'approved',
                department: 'it',
                userId: currentUserId,
                submittedBy: currentUserName,
                createdAt: new Date('2024-05-15').toISOString(),
                updatedAt: new Date('2024-05-18').toISOString(),
                assignedTo: 'IT отдел',
                comments: [
                    {
                        user: 'IT специалист',
                        date: '2024-05-16T11:20:00',
                        text: 'Одобрено, монитор будет доставлен 20.05.2024'
                    }
                ],
                attachments: [],
                history: [
                    {
                        status: 'created',
                        date: '2024-05-15T09:15:00',
                        user: currentUserName,
                        comment: 'Заявка создана'
                    },
                    {
                        status: 'pending',
                        date: '2024-05-15T09:15:00',
                        user: 'Система',
                        comment: 'Отправлена на рассмотрение'
                    },
                    {
                        status: 'approved',
                        date: '2024-05-18T14:00:00',
                        user: 'IT отдел',
                        comment: 'Заявка одобрена'
                    }
                ]
            },
            {
                id: 1003,
                number: 'REQ-1003',
                title: 'Командировка в Москву',
                type: 'business',
                description: 'Участие в конференции "Digital Transformation 2024" с 10.06.2024 по 14.06.2024. Необходимо покрытие расходов на перелет, проживание и регистрационный взнос.',
                priority: 'high',
                status: 'in-progress',
                department: 'admin',
                userId: currentUserId,
                submittedBy: currentUserName,
                createdAt: new Date('2024-05-10').toISOString(),
                updatedAt: new Date('2024-05-12').toISOString(),
                assignedTo: 'Административный отдел',
                dates: {
                    start: '2024-06-10',
                    end: '2024-06-14'
                },
                comments: [
                    {
                        user: 'Бухгалтерия',
                        date: '2024-05-11T16:45:00',
                        text: 'Согласовано финансирование перелета и проживания'
                    }
                ],
                attachments: ['программа_конференции.pdf'],
                history: [
                    {
                        status: 'created',
                        date: '2024-05-10T11:30:00',
                        user: currentUserName,
                        comment: 'Заявка создана'
                    },
                    {
                        status: 'pending',
                        date: '2024-05-10T11:30:00',
                        user: 'Система',
                        comment: 'Отправлена на рассмотрение'
                    },
                    {
                        status: 'in-progress',
                        date: '2024-05-12T09:45:00',
                        user: 'Администрация',
                        comment: 'В процессе согласования'
                    }
                ]
            }
        ];
        
        return sampleData;
    }

    saveRequests() {
        // Загружаем все заявки из localStorage
        const saved = localStorage.getItem('employee-requests');
        let allRequests = saved ? JSON.parse(saved) : [];
        
        // Удаляем старые заявки текущего пользователя
        const currentUserId = this.getCurrentUserId();
        allRequests = allRequests.filter(req => req.userId !== currentUserId);
        
        // Добавляем текущие заявки пользователя
        allRequests = [...allRequests, ...this.requests];
        
        // Сохраняем обратно
        localStorage.setItem('employee-requests', JSON.stringify(allRequests));
        
        this.updateStats();
        this.updateSidebarCount();
    }

    addRequest(requestData) {
        const currentUserId = this.getCurrentUserId();
        const currentUserName = this.getCurrentUserName();
        
        const request = {
            id: Date.now(),
            number: 'REQ-' + Date.now().toString().slice(-6),
            title: requestData.title,
            type: requestData.type,
            description: requestData.description,
            priority: requestData.priority,
            status: 'pending',
            department: requestData.department,
            userId: currentUserId,
            submittedBy: currentUserName,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            assignedTo: '',
            comments: [],
            attachments: [],
            history: [
                {
                    status: 'created',
                    date: new Date().toISOString(),
                    user: currentUserName,
                    comment: 'Заявка создана'
                },
                {
                    status: 'pending',
                    date: new Date().toISOString(),
                    user: 'Система',
                    comment: 'Отправлена на рассмотрение'
                }
            ]
        };
        
        if (requestData.startDate && requestData.endDate) {
            request.dates = {
                start: requestData.startDate,
                end: requestData.endDate
            };
        }
        
        this.requests.unshift(request);
        this.saveRequests();
        this.renderRequests();
        this.showAlert('Заявка успешно создана!', 'success');
        this.loadRecentActivity();
    }

    updateRequest(id, requestData) {
        const index = this.requests.findIndex(req => req.id === id);
        if (index !== -1) {
            const request = this.requests[index];
            const currentUserName = this.getCurrentUserName();
            
            Object.assign(request, requestData);
            request.updatedAt = new Date().toISOString();
            
            request.history.push({
                status: 'updated',
                date: new Date().toISOString(),
                user: currentUserName,
                comment: 'Заявка обновлена'
            });
            
            this.saveRequests();
            this.renderRequests();
            this.showAlert('Заявка обновлена!', 'success');
            this.loadRecentActivity();
        }
    }

    // Остальные методы остаются такими же, но используют this.currentUser

    // В методе viewRequest обновляем отображение информации о пользователе
    viewRequest(id) {
        const request = this.getRequestById(id);
        if (!request) return;
        
        this.editingRequestId = id;
        
        const typeName = this.getTypeName(request.type);
        const departmentName = this.getDepartmentName(request.department);
        const formattedDate = new Date(request.createdAt).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const statusClass = `status-${request.status}`;
        const statusText = this.getStatusText(request.status);
        const priorityClass = `priority-${request.priority}`;
        
        let additionalInfo = '';
        if (request.dates) {
            additionalInfo += `
                <div class="mb-3">
                    <strong>Период:</strong> 
                    ${new Date(request.dates.start).toLocaleDateString('ru-RU')} - 
                    ${new Date(request.dates.end).toLocaleDateString('ru-RU')}
                </div>
            `;
        }
        
        if (request.attachments && request.attachments.length > 0) {
            additionalInfo += `
                <div class="mb-3">
                    <strong>Прикрепленные файлы:</strong>
                    <div class="mt-2">
                        ${request.attachments.map(file => `
                            <span class="badge bg-light text-dark me-1 mb-1">
                                <i class="bi bi-paperclip me-1"></i>${this.escapeHtml(file)}
                            </span>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        if (request.comments && request.comments.length > 0) 
        {
            additionalInfo += `
                <div class="mb-3">
                    <strong>Комментарии:</strong>
                    <div class="mt-2">
                        ${request.comments.map(comment => `
                            <div class="border-start border-3 border-info ps-2 mb-2">
                                <small class="text-muted">${comment.user} • ${new Date(comment.date).toLocaleDateString('ru-RU')}</small>
                                <p class="mb-0">${comment.text}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        const content = `
            <div class="mb-4">
                <div class="d-flex flex-wrap gap-2 mb-3">
                    <span class="priority-badge ${priorityClass}">${request.priority}</span>
                    <span class="status-badge ${statusClass}">${statusText}</span>
                    <span class="badge bg-light text-dark">
                        <i class="bi bi-${this.getTypeIcon(request.type)} me-1"></i>${typeName}
                    </span>
                    <span class="badge bg-light text-dark">
                        <i class="bi bi-building me-1"></i>${departmentName}
                    </span>
                </div>
                
                <div class="text-muted small mb-4">
                    <i class="bi bi-person me-1"></i><strong>Сотрудник:</strong> ${request.submittedBy}
                    <br>
                    <i class="bi bi-calendar me-1"></i><strong>Создано:</strong> ${formattedDate}
                    <br>
                    <i class="bi bi-hash me-1"></i><strong>Номер:</strong> ${request.number}
                </div>
                
                <h6 class="mb-2">Описание:</h6>
                <div class="bg-light p-3 rounded mb-3">
                    ${request.description ? request.description.replace(/\n/g, '<br>') : '<p class="text-muted fst-italic">Нет описания</p>'}
                </div>
                
                ${additionalInfo}
                
                ${request.assignedTo ? `
                <div class="alert alert-info small mb-0">
                    <i class="bi bi-person-check me-1"></i>
                    <strong>Ответственный:</strong> ${request.assignedTo}
                </div>
                ` : ''}
            </div>
        `;
        
        const titleElement = document.getElementById('viewRequestModalTitle');
        const contentElement = document.getElementById('viewRequestContent');
        
        if (titleElement && contentElement) {
            titleElement.textContent = request.title;
            contentElement.innerHTML = content;
            
            const modal = new bootstrap.Modal(document.getElementById('viewRequestModal'));
            modal.show();
            
            const editBtn = document.getElementById('editRequestBtn');
            const cancelBtn = document.getElementById('cancelRequestBtn');
            
            if (editBtn) editBtn.style.display = request.status === 'pending' ? 'inline-block' : 'none';
            if (cancelBtn) cancelBtn.style.display = request.status === 'pending' ? 'inline-block' : 'none';
        }
    }

    // Остальные методы остаются без изменений
    // ...
}
