// === НАСТРОЙКИ БАЛЛОВ ===
const SCORE_SETTINGS = {
    miniGame1: 30,
    miniGame2: 25,
    miniGame3: 25,
    quizEasy: 24,
    quizHard: 30,
    easyTotal: 200,
    hardTotal: 230,
    consolidationPerQuestion: 10,
    consolidationTotal: 100
};

// === СИСТЕМА ЗВАНИЙ ===
const LEVELS = [
    { score: 0, title: "Новичок", emoji: "🌱" },
    { score: 300, title: "Любитель экономики", emoji: "📖" },
    { score: 1000, title: "Знаток основ", emoji: "📚" },
    { score: 2000, title: "Продвинутый", emoji: "📈" },
    { score: 2750, title: "Специалист", emoji: "💼" },
    { score: 3300, title: "Мастер экономики", emoji: "🎓" },
];

// === 10 МОДУЛЕЙ ===
const modulesData = [
    {
        id: 1,
        title: "Что такое экономика?",
        description: "Потребности, ресурсы, выбор",
        icon: "💰",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Потребности",
                text: `<p><strong>Потребность</strong> — это то, что человек хочет иметь или делать для комфортной жизни.</p><p>🍕 <strong>Пример:</strong> Ты хочешь есть → потребность в пище.</p><p>📱 <strong>Пример:</strong> Ты хочешь общаться с друзьями → потребность в связи.</p><div class="highlight">💡 <strong>Важно:</strong> Потребности безграничны, а ресурсы ограничены!</div>`,
                extendedTheory: `<h4>📚 Углублённая теория: Пирамида Маслоу</h4><p><strong>5 уровней потребностей:</strong></p><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>🍞 <strong>Физиологические:</strong> еда, вода, сон, дыхание</li><li>🏠 <strong>Безопасность:</strong> жильё, защита, стабильность</li><li>👥 <strong>Социальные:</strong> общение, дружба, любовь</li><li>🏆 <strong>Признание:</strong> уважение, статус, достижения</li><li>🎯 <strong>Самореализация:</strong> развитие, творчество, потенциал</li></ul><p>Первые два уровня — базовые.</p>`,
                interactive: {
                    type: 'drag',
                    question: '🎯 Нажми на предметы, которые являются потребностями:',
                    items: [
                        { text: '🍔 Еда', type: 'need' },
                        { text: '🏠 Жильё', type: 'need' },
                        { text: '💵 Деньги', type: 'resource' },
                        { text: '👕 Одежда', type: 'need' },
                        { text: '⏱️ Время', type: 'resource' }
                    ],
                    correct: 3,
                    explanation: 'Потребности — это то, что мы хотим получить (еда, жильё, одежда). Деньги и время — ресурсы.'
                }
            },
            {
                title: "Тема 2/3: Ресурсы",
                text: `<p><strong>Ресурсы</strong> — это то, что мы используем для удовлетворения потребностей.</p><p>💰 <strong>Финансовые:</strong> деньги</p><p>⏰ <strong>Временные:</strong> часы в сутках</p><p>👨‍💼 <strong>Человеческие:</strong> навыки</p><div class="highlight">💡 Ресурсов всегда меньше, чем хочется!</div>`,
                extendedTheory: `<h4>📚 Факторы производства:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>🌍 Земля</li><li>👨‍💼 Труд</li><li>🏭 Капитал</li><li>💡 Предпринимательство</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Что является ограниченным ресурсом?',
                    options: [
                        { text: 'Желания', value: 'wrong' },
                        { text: 'Время (24 часа)', value: 'correct' },
                        { text: 'Товары', value: 'wrong' }
                    ],
                    explanation: 'Время нельзя увеличить. Желания безграничны.'
                }
            },
            {
                title: "Тема 3/3: Экономический выбор",
                text: `<p><strong>Выбор</strong> — решение при нехватке ресурсов.</p><p>🤔 500₽. Пицца (300₽) или кино (250₽)?</p><div class="highlight">💡 Альтернативная стоимость — то, от чего отказался.</div>`,
                extendedTheory: `<h4>📚 Opportunity Cost:</h4><p>Это ценность наилучшей альтернативы.</p>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Выбрал пиццу. Альтернативная стоимость?',
                    options: [
                        { text: '500 рублей', value: 'wrong' },
                        { text: 'Кино', value: 'correct' },
                        { text: 'Пицца', value: 'wrong' }
                    ],
                    explanation: 'Альтернативная стоимость — это кино, от которого отказался.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Что такое потребность?", a: ["То, что есть", "То, что хотим иметь", "То, что продаём"], c: 1, explanation: "Потребность — желание что-то иметь." },
                { q: "Какой ресурс ограничен?", a: ["Воздух", "Время", "Желания"], c: 1, explanation: "Время ограничено (24 часа)." },
                { q: "Что такое выбор?", a: ["Покупка", "Решение при нехватке ресурсов", "Зарплата"], c: 1, explanation: "Выбор при нехватке ресурсов." },
                { q: "Потребности:", a: ["Ограничены", "Безграничны", "Нет"], c: 1, explanation: "Потребности безграничны." },
                { q: "Деньги — это:", a: ["Потребность", "Ресурс", "Ничто"], c: 1, explanation: "Деньги — ресурс." }
            ],
            hard: [
                { q: "1000₽. Пицца 500₽, Кино 400₽. Альтернативная стоимость?", a: ["1000₽", "Кино", "Пицца"], c: 1, explanation: "Отказался от кино." },
                { q: "Почему возникает выбор?", a: ["Магазины закрыты", "Потребности безграничны, ресурсы ограничены", "Цены высокие"], c: 1, explanation: "Основная проблема экономики." },
                { q: "Что НЕ ресурс?", a: ["Время", "Деньги", "Мечты"], c: 2, explanation: "Мечты не ограничены." },
                { q: "Альтернативная стоимость — это:", a: ["Деньги", "Ценность отказа", "Цена"], c: 1, explanation: "Ценность альтернативы." },
                { q: "Базовые потребности:", a: ["Признание", "Еда и безопасность", "Творчество"], c: 1, explanation: "Еда и безопасность — базовые." }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 1",
            questions: [
                { q: "Что такое потребность?", a: ["То, что есть", "То, что хотим иметь", "То, что продаём"], c: 1, difficulty: "easy", explanation: "Желание что-то получить." },
                { q: "Пример потребности:", a: ["Деньги", "Еда", "Время"], c: 1, difficulty: "easy", explanation: "Еда — потребность." },
                { q: "Ресурсы — это:", a: ["Хотим", "Используем", "Продаём"], c: 1, difficulty: "medium", explanation: "Используем для потребностей." },
                { q: "Какой ресурс нельзя увеличить?", a: ["Деньги", "Время", "Навыки"], c: 1, difficulty: "medium", explanation: "Время фиксировано." },
                { q: "Финансовые ресурсы:", a: ["Время", "Деньги", "Навыки"], c: 1, difficulty: "medium", explanation: "Деньги — финансовые." },
                { q: "Человеческие ресурсы:", a: ["Станки", "Навыки", "Деньги"], c: 1, difficulty: "medium", explanation: "Навыки — человеческие." },
                { q: "Выбор возникает когда:", a: ["Всего хватает", "Не хватает ресурсов", "Нет потребностей"], c: 1, difficulty: "hard", explanation: "При нехватке." },
                { q: "Альтернативная стоимость:", a: ["Цена", "Ценность отказа", "Деньги"], c: 1, difficulty: "hard", explanation: "Ценность альтернативы." },
                { q: "Уровней в пирамиде Маслоу:", a: ["3", "5", "10"], c: 1, difficulty: "hard", explanation: "5 уровней." },
                { q: "Если ресурсы безграничны:", a: ["Экономика исчезнет", "Ничего", "Цены вырастут"], c: 0, difficulty: "bonus", explanation: "Не было бы выбора." }
            ]
        }
    },
    {
        id: 2,
        title: "Деньги и банки",
        description: "Функции денег, инфляция, вклады",
        icon: "💳",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Функции денег",
                text: `<p><strong>Деньги</strong> — всеобщий эквивалент.</p><div class="highlight">💡 5 функций: мера стоимости, обращение, платёж, накопление, мировые.</div>`,
                extendedTheory: `<h4>📚 5 функций:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Мера стоимости</li><li>Средство обращения</li><li>Средство платежа</li><li>Накопление</li><li>Мировые</li></ul>`,
                interactive: {
                    type: 'drag',
                    question: '🎯 Нажми на функции денег:',
                    items: [
                        { text: '💱 Мера стоимости', type: 'function' },
                        { text: '💳 Обращение', type: 'function' },
                        { text: '🏠 Покупка дома', type: 'not' },
                        { text: '💰 Накопление', type: 'function' },
                        { text: '🍔 Покупка еды', type: 'not' }
                    ],
                    correct: 3,
                    explanation: 'Функции: мера стоимости, обращение, платёж, накопление, мировые.'
                }
            },
            {
                title: "Тема 2/3: Инфляция",
                text: `<p><strong>Инфляция</strong> — рост цен.</p><div class="highlight">💡 Норма: 2-4% в год.</div>`,
                extendedTheory: `<h4>📚 Виды:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Ползучая: до 10%</li><li>Галопирующая: 10-50%</li><li>Гипер: 50%+</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Какая инфляция нормальная?',
                    options: [
                        { text: '0%', value: 'wrong' },
                        { text: '2-4%', value: 'correct' },
                        { text: '20%', value: 'wrong' }
                    ],
                    explanation: '2-4% — норма.'
                }
            },
            {
                title: "Тема 3/3: Вклады",
                text: `<p><strong>Вклад</strong> — деньги под процент.</p><div class="highlight">💡 Сложный процент выгоднее.</div>`,
                extendedTheory: `<h4>📚 Формулы:</h4><p>Простой: S = P × (1 + r × t)</p><p>Сложный: S = P × (1 + r)^t</p>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Что выгоднее?',
                    options: [
                        { text: 'Простой', value: 'wrong' },
                        { text: 'Сложный', value: 'correct' },
                        { text: 'Одинаково', value: 'wrong' }
                    ],
                    explanation: 'Сложный процент выгоднее.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Деньги — это:", a: ["Бумага", "Всеобщий эквивалент", "Монеты"], c: 1, explanation: "Всеобщий эквивалент." },
                { q: "Нормальная инфляция?", a: ["0%", "2-4%", "20%"], c: 1, explanation: "2-4% в год." },
                { q: "Вклад — это:", a: ["Кредит", "Деньги под процент", "Акции"], c: 1, explanation: "Под процент." },
                { q: "Функций у денег:", a: ["3", "5", "10"], c: 1, explanation: "5 функций." },
                { q: "Кто регулирует инфляцию?", a: ["Правительство", "Центральный банк", "Магазины"], c: 1, explanation: "Центральный банк." }
            ],
            hard: [
                { q: "10 000₽ под 10% на 3 года (сложный). Сколько?", a: ["13 000₽", "13 310₽", "14 000₽"], c: 1, explanation: "13 310₽." },
                { q: "Что НЕ функция?", a: ["Мера", "Обогащение", "Накопление"], c: 1, explanation: "Обогащение — не функция." },
                { q: "Как ЦБ снижает инфляцию?", a: ["Повышает ставку", "Печатает", "Снижает налоги"], c: 0, explanation: "Повышает ставку." },
                { q: "Гиперинфляция:", a: ["2%", "50%+ в месяц", "10%"], c: 1, explanation: "50%+ в месяц." },
                { q: "Формула сложного:", a: ["P×(1+r×t)", "P×(1+r)^t", "P+r+t"], c: 1, explanation: "P×(1+r)^t." }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 2",
            questions: [
                { q: "Деньги — это:", a: ["Бумага", "Всеобщий эквивалент", "Золото"], c: 1, difficulty: "easy", explanation: "Эквивалент." },
                { q: "Функция денег:", a: ["Покупка", "Мера стоимости", "Продажа"], c: 1, difficulty: "easy", explanation: "Мера стоимости." },
                { q: "Инфляция — это:", a: ["Падение", "Рост цен", "Стабильность"], c: 1, difficulty: "medium", explanation: "Рост цен." },
                { q: "Норма инфляции:", a: ["0%", "2-4%", "20%"], c: 1, difficulty: "medium", explanation: "2-4%." },
                { q: "Вклад — это:", a: ["Кредит", "Деньги под процент", "Налог"], c: 1, difficulty: "medium", explanation: "Под процент." },
                { q: "Сложный процент:", a: ["Проценты на проценты", "Простые", "Без"], c: 0, difficulty: "medium", explanation: "На проценты." },
                { q: "Кто регулирует?", a: ["Центральный банк", "Магазины", "Люди"], c: 0, difficulty: "hard", explanation: "ЦБ." },
                { q: "Гиперинфляция:", a: ["2%", "50%+", "10%"], c: 1, difficulty: "hard", explanation: "50%+." },
                { q: "Функций:", a: ["3", "5", "7"], c: 1, difficulty: "hard", explanation: "5." },
                { q: "0% инфляции:", a: ["Хорошо", "Дефляция", "Не влияет"], c: 1, difficulty: "bonus", explanation: "Дефляция — плохо." }
            ]
        }
    },
    {
        id: 3,
        title: "Спрос и предложение",
        description: "Рыночное равновесие",
        icon: "📊",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Спрос",
                text: `<p><strong>Спрос</strong> — желание купить.</p><div class="highlight">💡 Цена ↑ → Спрос ↓</div>`,
                extendedTheory: `<h4>📚 Факторы:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Доходы</li><li>Цены заменителей</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Цена выросла. Спрос?',
                    options: [
                        { text: 'Упадёт', value: 'correct' },
                        { text: 'Вырастет', value: 'wrong' },
                        { text: 'Не изменится', value: 'wrong' }
                    ],
                    explanation: 'Закон спроса.'
                }
            },
            {
                title: "Тема 2/3: Предложение",
                text: `<p><strong>Предложение</strong> — желание продать.</p><div class="highlight">💡 Цена ↑ → Предложение ↑</div>`,
                extendedTheory: `<h4>📚 Факторы:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Издержки</li><li>Технологии</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Цена выросла. Предложение?',
                    options: [
                        { text: 'Вырастет', value: 'correct' },
                        { text: 'Упадёт', value: 'wrong' },
                        { text: 'Не изменится', value: 'wrong' }
                    ],
                    explanation: 'Закон предложения.'
                }
            },
            {
                title: "Тема 3/3: Равновесие",
                text: `<p><strong>Равновесие</strong> — спрос = предложению.</p><div class="highlight">💡 Дефицит: спрос > предложения</div>`,
                extendedTheory: `<h4>📚 Типы:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Устойчивое</li><li>Неустойчивое</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Спрос > Предложения?',
                    options: [
                        { text: 'Дефицит', value: 'correct' },
                        { text: 'Избыток', value: 'wrong' },
                        { text: 'Равновесие', value: 'wrong' }
                    ],
                    explanation: 'Дефицит.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Цена ↑ → Спрос?", a: ["↑", "↓", "→"], c: 1, explanation: "↓" },
                { q: "Цена ↑ → Предложение?", a: ["↑", "↓", "→"], c: 0, explanation: "↑" },
                { q: "Спрос = Предложение?", a: ["Дефицит", "Равновесие", "Избыток"], c: 1, explanation: "Равновесие" },
                { q: "Спрос > Предложения?", a: ["Дефицит", "Равновесие", "Избыток"], c: 0, explanation: "Дефицит" },
                { q: "Закон спроса:", a: ["↑→↑", "↑→↓", "Нет связи"], c: 1, explanation: "↑→↓" }
            ],
            hard: [
                { q: "Эластичный спрос?", a: ["Мало", "Сильно", "Нет"], c: 1, explanation: "Сильно" },
                { q: "Сдвигает кривую?", a: ["Цена", "Доходы", "Количество"], c: 1, explanation: "Доходы" },
                { q: "Дефицит при:", a: ["Выше", "Ниже", "Равновесие"], c: 1, explanation: "Ниже" },
                { q: "Предложение от:", a: ["Только цены", "Издержек", "Спроса"], c: 1, explanation: "Издержек" },
                { q: "Неэластичный:", a: ["Соль", "Телефон", "Одежда"], c: 0, explanation: "Соль" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 3",
            questions: [
                { q: "Спрос — это?", a: ["Желание купить", "Возможность продать", "Количество"], c: 0, difficulty: "easy", explanation: "Купить" },
                { q: "Предложение?", a: ["Желание продать", "Желание купить", "Цена"], c: 0, difficulty: "easy", explanation: "Продать" },
                { q: "Цена ↑ → Спрос?", a: ["↑", "↓", "→"], c: 1, difficulty: "medium", explanation: "↓" },
                { q: "Цена ↑ → Предложение?", a: ["↑", "↓", "→"], c: 0, difficulty: "medium", explanation: "↑" },
                { q: "Равновесие?", a: ["=", ">", "<"], c: 0, difficulty: "medium", explanation: "=" },
                { q: "Дефицит?", a: [">", "<", "="], c: 0, difficulty: "medium", explanation: ">" },
                { q: "Эластичный?", a: ["Сильно", "Слабо", "Нет"], c: 0, difficulty: "hard", explanation: "Сильно" },
                { q: "Сдвигает?", a: ["Цена", "Доходы", "Количество"], c: 1, difficulty: "hard", explanation: "Доходы" },
                { q: "Неэластичный?", a: ["Соль", "Телефон", "Одежда"], c: 0, difficulty: "hard", explanation: "Соль" },
                { q: "Цена ниже?", a: ["Дефицит", "Избыток", "Равновесие"], c: 0, difficulty: "bonus", explanation: "Дефицит" }
            ]
        }
    },
    {
        id: 4,
        title: "Рынок и конкуренция",
        description: "Типы рынков",
        icon: "🏪",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Типы",
                text: `<p><strong>4 типа:</strong> совершенная, монополистическая, олигополия, монополия.</p>`,
                extendedTheory: `<h4>📚 Характеристики:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Совершенная: много, одинаковый</li><li>Монополия: один</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Много, одинаковый?',
                    options: [
                        { text: 'Совершенная', value: 'correct' },
                        { text: 'Монополия', value: 'wrong' },
                        { text: 'Олигополия', value: 'wrong' }
                    ],
                    explanation: 'Совершенная.'
                }
            },
            {
                title: "Тема 2/3: Конкуренция",
                text: `<p><strong>Конкуренция</strong> — соперничество.</p>`,
                extendedTheory: `<h4>📚 Виды:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Ценовая</li><li>Неценовая</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Снижение цен — конкуренция?',
                    options: [
                        { text: 'Да, ценовая', value: 'correct' },
                        { text: 'Нет', value: 'wrong' },
                        { text: 'Только неценовая', value: 'wrong' }
                    ],
                    explanation: 'Да, ценовая.'
                }
            },
            {
                title: "Тема 3/3: Монополия",
                text: `<p><strong>Монополия</strong> — один продавец.</p>`,
                extendedTheory: `<h4>📚 Проблемы:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Высокие цены</li><li>Низкое качество</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Монополия — сколько?',
                    options: [
                        { text: 'Один', value: 'correct' },
                        { text: 'Много', value: 'wrong' },
                        { text: 'Несколько', value: 'wrong' }
                    ],
                    explanation: 'Один.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Типов рынков?", a: ["2", "4", "10"], c: 1, explanation: "4" },
                { q: "Монополия?", a: ["Много", "Один", "Нет"], c: 1, explanation: "Один" },
                { q: "Конкуренция?", a: ["Сотрудничество", "Соперничество", "Игнор"], c: 1, explanation: "Соперничество" },
                { q: "Совершенная?", a: ["Один", "Много", "Нет"], c: 1, explanation: "Много" },
                { q: "Олигополия?", a: ["Много", "Несколько", "Один"], c: 1, explanation: "Несколько" }
            ],
            hard: [
                { q: "Антимонопольная?", a: ["Создаёт", "Борется", "Нет"], c: 1, explanation: "Борется" },
                { q: "Естественная?", a: ["Ж/д", "Кафе", "Магазины"], c: 0, explanation: "Ж/д" },
                { q: "Картель?", a: ["Сговор", "Конкуренция", "Банкротство"], c: 0, explanation: "Сговор" },
                { q: "Демпинг?", a: ["↑", "Ниже себестоимости", "Норма"], c: 1, explanation: "Ниже" },
                { q: "Барьеры?", a: ["Лицензии", "Открытость", "Бесплатно"], c: 0, explanation: "Лицензии" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 4",
            questions: [
                { q: "Типов?", a: ["2", "4", "6"], c: 1, difficulty: "easy", explanation: "4" },
                { q: "Монополия?", a: ["1", "Много", "Несколько"], c: 0, difficulty: "easy", explanation: "1" },
                { q: "Конкуренция?", a: ["Соперничество", "Дружба", "Игнор"], c: 0, difficulty: "medium", explanation: "Соперничество" },
                { q: "Совершенная?", a: ["Много+одинаковый", "Один", "Несколько"], c: 0, difficulty: "medium", explanation: "Много" },
                { q: "Олигополия?", a: ["Много", "Несколько", "Один"], c: 1, difficulty: "medium", explanation: "Несколько" },
                { q: "Ценовая?", a: ["Снижение цен", "Реклама", "Качество"], c: 0, difficulty: "medium", explanation: "Снижение цен" },
                { q: "Антимонопольная?", a: ["Борется", "Создаёт", "Игнор"], c: 0, difficulty: "hard", explanation: "Борется" },
                { q: "Естественная?", a: ["Ж/д", "Кафе", "Магазины"], c: 0, difficulty: "hard", explanation: "Ж/д" },
                { q: "Картель?", a: ["Сговор", "Конкуренция", "Банкротство"], c: 0, difficulty: "hard", explanation: "Сговор" },
                { q: "Демпинг?", a: ["Ниже", "Выше", "Норма"], c: 0, difficulty: "bonus", explanation: "Ниже" }
            ]
        }
    },
    {
        id: 5,
        title: "Предпринимательство",
        description: "Бизнес, риски",
        icon: "💼",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Бизнес",
                text: `<p><strong>Бизнес</strong> — для прибыли.</p>`,
                extendedTheory: `<h4>📚 Признаки:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Самостоятельность</li><li>Риск</li><li>Прибыль</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Цель бизнеса?',
                    options: [
                        { text: 'Прибыль', value: 'correct' },
                        { text: 'Убыток', value: 'wrong' },
                        { text: 'Благотворительность', value: 'wrong' }
                    ],
                    explanation: 'Прибыль.'
                }
            },
            {
                title: "Тема 2/3: Формы",
                text: `<p><strong>ИП, ООО, АО</strong>.</p>`,
                extendedTheory: `<h4>📚 Сравнение:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>ИП: всем имуществом</li><li>ООО: уставным</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 ИП отвечает?',
                    options: [
                        { text: 'Всем имуществом', value: 'correct' },
                        { text: 'Капиталом', value: 'wrong' },
                        { text: 'Ничем', value: 'wrong' }
                    ],
                    explanation: 'Всем.'
                }
            },
            {
                title: "Тема 3/3: Риски",
                text: `<p><strong>Риск</strong> — вероятность убытков.</p>`,
                extendedTheory: `<h4>📚 Виды:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Финансовые</li><li>Политические</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Риск?',
                    options: [
                        { text: 'Вероятность убытков', value: 'correct' },
                        { text: 'Гарантия', value: 'wrong' },
                        { text: 'Налог', value: 'wrong' }
                    ],
                    explanation: 'Вероятность.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Цель?", a: ["Прибыль", "Убыток", "Благотворительность"], c: 0, explanation: "Прибыль" },
                { q: "ИП?", a: ["Индивидуальный предприниматель", "Международная", "Государство"], c: 0, explanation: "Индивидуальный" },
                { q: "Риск?", a: ["Гарантия", "Вероятность убытков", "Налог"], c: 1, explanation: "Вероятность" },
                { q: "ООО?", a: ["Всем имуществом", "Уставным капиталом", "Ничем"], c: 1, explanation: "Уставным" },
                { q: "АО?", a: ["Акционерное общество", "Авто", "Агентство"], c: 0, explanation: "Акционерное" }
            ],
            hard: [
                { q: "Капитал ООО?", a: ["10 000₽", "1 млн", "Нет"], c: 0, explanation: "10 000" },
                { q: "Дивиденды?", a: ["Налог", "Часть прибыли", "Зарплата"], c: 1, explanation: "Часть" },
                { q: "Франшиза?", a: ["Покупка бренда", "С нуля", "Закрытие"], c: 0, explanation: "Бренд" },
                { q: "Стартап?", a: ["Крупный", "Новый проект", "Банк"], c: 1, explanation: "Новый" },
                { q: "Ликвидация?", a: ["Открытие", "Закрытие", "Расширение"], c: 1, explanation: "Закрытие" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 5",
            questions: [
                { q: "Цель?", a: ["Прибыль", "Убыток", "Хобби"], c: 0, difficulty: "easy", explanation: "Прибыль" },
                { q: "ИП?", a: ["Индивидуальный предприниматель", "Компания", "Банк"], c: 0, difficulty: "easy", explanation: "Индивидуальный" },
                { q: "Риск?", a: ["Вероятность убытков", "Гарантия", "Налог"], c: 0, difficulty: "medium", explanation: "Вероятность" },
                { q: "ИП?", a: ["Всем имуществом", "Капиталом", "Ничем"], c: 0, difficulty: "medium", explanation: "Всем" },
                { q: "ООО?", a: ["Всем имуществом", "Уставным капиталом", "Ничем"], c: 1, difficulty: "medium", explanation: "Уставным" },
                { q: "АО?", a: ["Акционерное общество", "ИП", "ООО"], c: 0, difficulty: "medium", explanation: "Акционерное" },
                { q: "Дивиденды?", a: ["Часть прибыли", "Налог", "Зарплата"], c: 0, difficulty: "hard", explanation: "Часть" },
                { q: "Франшиза?", a: ["Покупка бренда", "С нуля", "Закрытие"], c: 0, difficulty: "hard", explanation: "Бренд" },
                { q: "Стартап?", a: ["Новый проект", "Крупный", "Банк"], c: 0, difficulty: "hard", explanation: "Новый" },
                { q: "Капитал?", a: ["10 000", "100 000", "1 млн"], c: 0, difficulty: "bonus", explanation: "10 000" }
            ]
        }
    },
    {
        id: 6,
        title: "Налоги и бюджет",
        description: "Виды налогов",
        icon: "🏛️",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Налоги",
                text: `<p><strong>Налог</strong> — обязательный платёж.</p>`,
                extendedTheory: `<h4>📚 Функции:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Фискальная</li><li>Регулирующая</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Кто платит?',
                    options: [
                        { text: 'Все граждане и фирмы', value: 'correct' },
                        { text: 'Богатые', value: 'wrong' },
                        { text: 'Фирмы', value: 'wrong' }
                    ],
                    explanation: 'Все.'
                }
            },
            {
                title: "Тема 2/3: Виды",
                text: `<p><strong>Прямые:</strong> НДФЛ. <strong>Косвенные:</strong> НДС.</p>`,
                extendedTheory: `<h4>📚 Примеры:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>НДФЛ: 13%</li><li>НДС: 20%</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 НДФЛ?',
                    options: [
                        { text: '13% с зарплаты', value: 'correct' },
                        { text: '20%', value: 'wrong' },
                        { text: '10%', value: 'wrong' }
                    ],
                    explanation: '13%.'
                }
            },
            {
                title: "Тема 3/3: Бюджет",
                text: `<p><strong>Бюджет</strong> — план.</p><div class="highlight">💡 Профицит: доходы > расходов</div>`,
                extendedTheory: `<h4>📚 Сальдо:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Профицит</li><li>Дефицит</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Доходы > Расходов?',
                    options: [
                        { text: 'Профицит', value: 'correct' },
                        { text: 'Дефицит', value: 'wrong' },
                        { text: 'Равновесие', value: 'wrong' }
                    ],
                    explanation: 'Профицит.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Налог?", a: ["Добровольно", "Обязательно", "По желанию"], c: 1, explanation: "Обязательно" },
                { q: "НДФЛ?", a: ["13%", "20%", "10%"], c: 0, explanation: "13%" },
                { q: "НДС?", a: ["13%", "20%", "30%"], c: 1, explanation: "20%" },
                { q: "Бюджет?", a: ["План доходов и расходов", "Счёт", "Налог"], c: 0, explanation: "План" },
                { q: "Дефицит?", a: [">", "<", "="], c: 1, explanation: "<" }
            ],
            hard: [
                { q: "Прогрессивная?", a: ["Одинаково", "Богатые платят больше", "Бедные платят больше"], c: 1, explanation: "Богатые" },
                { q: "Акциз?", a: ["Зарплата", "Товары", "Имущество"], c: 1, explanation: "Товары" },
                { q: "Профицит?", a: ["Хорошо", "Плохо", "Нет"], c: 0, explanation: "Хорошо" },
                { q: "Вычет?", a: ["Доплата", "Возврат налога", "Штраф"], c: 1, explanation: "Возврат" },
                { q: "ФНС?", a: ["Банк", "Налоговая служба", "Министерство"], c: 1, explanation: "Налоговая" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 6",
            questions: [
                { q: "Налог?", a: ["Обязательно", "Добровольно", "По желанию"], c: 0, difficulty: "easy", explanation: "Обязательно" },
                { q: "НДФЛ?", a: ["13%", "20%", "10%"], c: 0, difficulty: "easy", explanation: "13%" },
                { q: "НДС?", a: ["13%", "20%", "30%"], c: 1, difficulty: "medium", explanation: "20%" },
                { q: "Бюджет?", a: ["План доходов и расходов", "Счёт", "Налог"], c: 0, difficulty: "medium", explanation: "План" },
                { q: "Дефицит?", a: ["<", ">", "="], c: 0, difficulty: "medium", explanation: "<" },
                { q: "Профицит?", a: [">", "<", "="], c: 0, difficulty: "medium", explanation: ">" },
                { q: "Акциз?", a: ["Налог на товары", "Зарплата", "Имущество"], c: 0, difficulty: "hard", explanation: "Товары" },
                { q: "Прогрессивная?", a: ["Богатые платят больше", "Все одинаково", "Бедные платят больше"], c: 0, difficulty: "hard", explanation: "Богатые" },
                { q: "Вычет?", a: ["Возврат налога", "Доплата", "Штраф"], c: 0, difficulty: "hard", explanation: "Возврат" },
                { q: "ФНС?", a: ["Налоговая служба", "Банк", "Министерство"], c: 0, difficulty: "bonus", explanation: "Налоговая" }
            ]
        }
    },
    {
        id: 7,
        title: "Личные финансы",
        description: "Бюджет, кредиты",
        icon: "💰",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Бюджет",
                text: `<p><strong>Бюджет</strong> — план семьи.</p><div class="highlight">💡 50/30/20</div>`,
                extendedTheory: `<h4>📚 Правило:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>50% обязательные</li><li>30% желания</li><li>20% сбережения</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Сколько на сбережения?',
                    options: [
                        { text: '20%', value: 'correct' },
                        { text: '50%', value: 'wrong' },
                        { text: '30%', value: 'wrong' }
                    ],
                    explanation: '20%.'
                }
            },
            {
                title: "Тема 2/3: Кредиты",
                text: `<p><strong>Кредит</strong> — в долг под процент.</p>`,
                extendedTheory: `<h4>📚 Виды:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Потребительский</li><li>Ипотечный</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Кредит?',
                    options: [
                        { text: 'Деньги в долг', value: 'correct' },
                        { text: 'Подарок', value: 'wrong' },
                        { text: 'Налог', value: 'wrong' }
                    ],
                    explanation: 'В долг.'
                }
            },
            {
                title: "Тема 3/3: Подушка",
                text: `<p><strong>Подушка</strong> — запас на 3-6 месяцев.</p>`,
                extendedTheory: `<h4>📚 Зачем:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Потеря работы</li><li>Болезнь</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 На сколько?',
                    options: [
                        { text: '3-6 месяцев', value: 'correct' },
                        { text: '1', value: 'wrong' },
                        { text: '12', value: 'wrong' }
                    ],
                    explanation: '3-6.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Бюджет?", a: ["Доходы и расходы", "Только доходы", "Только расходы"], c: 0, explanation: "Доходы+расходы" },
                { q: "Кредит?", a: ["Подарок", "Деньги в долг", "Налог"], c: 1, explanation: "В долг" },
                { q: "Подушка?", a: ["Запас денег", "Кредит", "Инвестиция"], c: 0, explanation: "Запас" },
                { q: "50/30/20?", a: ["50% сбережения", "20% сбережения", "30% сбережения"], c: 1, explanation: "20%" },
                { q: "Ипотека?", a: ["Кредит на жильё", "Авто", "Еда"], c: 0, explanation: "Жильё" }
            ],
            hard: [
                { q: "Полная стоимость?", a: ["Только %", "Процент + комиссии", "Сумма"], c: 1, explanation: "Процент+комиссии" },
                { q: "История?", a: ["Не важна", "Влияет на ставку", "Только банки"], c: 1, explanation: "Влияет" },
                { q: "Досрочное?", a: ["Выгодно", "Невыгодно", "Запрещено"], c: 0, explanation: "Выгодно" },
                { q: "Рефинансирование?", a: ["Новый кредит на старый", "Закрытие", "Увеличение"], c: 0, explanation: "Новый" },
                { q: "Платёж?", a: ["Аннуитетный", "Дифференцированный", "Оба варианта"], c: 2, explanation: "Оба" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 7",
            questions: [
                { q: "Бюджет?", a: ["Доходы и расходы", "Только доходы", "Только расходы"], c: 0, difficulty: "easy", explanation: "Доходы+расходы" },
                { q: "Кредит?", a: ["Деньги в долг", "Подарок", "Налог"], c: 0, difficulty: "easy", explanation: "В долг" },
                { q: "Подушка?", a: ["Запас денег", "Кредит", "Инвестиция"], c: 0, difficulty: "medium", explanation: "Запас" },
                { q: "50/30/20?", a: ["20% сбережения", "50% сбережения", "30% сбережения"], c: 0, difficulty: "medium", explanation: "20%" },
                { q: "Ипотека?", a: ["Кредит на жильё", "Авто", "Еда"], c: 0, difficulty: "medium", explanation: "Жильё" },
                { q: "История?", a: ["Влияет на ставку", "Не важна", "Только банки"], c: 0, difficulty: "medium", explanation: "Влияет" },
                { q: "Стоимость?", a: ["Процент + комиссии", "Только %", "Сумма"], c: 0, difficulty: "hard", explanation: "Процент+комиссии" },
                { q: "Досрочное?", a: ["Выгодно", "Невыгодно", "Запрещено"], c: 0, difficulty: "hard", explanation: "Выгодно" },
                { q: "Рефинансирование?", a: ["Новый кредит на старый", "Закрытие", "Увеличение"], c: 0, difficulty: "hard", explanation: "Новый" },
                { q: "Подушка?", a: ["3-6 месяцев", "1", "12"], c: 0, difficulty: "bonus", explanation: "3-6" }
            ]
        }
    },
    {
        id: 8,
        title: "Инвестиции",
        description: "Акции, облигации",
        icon: "📈",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Инвестиции",
                text: `<p><strong>Инвестиции</strong> — вложение для дохода.</p>`,
                extendedTheory: `<h4>📚 Виды:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Финансовые</li><li>Реальные</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Инвестиции?',
                    options: [
                        { text: 'Вложение для дохода', value: 'correct' },
                        { text: 'Трата денег', value: 'wrong' },
                        { text: 'Кредит', value: 'wrong' }
                    ],
                    explanation: 'Для дохода.'
                }
            },
            {
                title: "Тема 2/3: Акции",
                text: `<p><strong>Акция</strong> — доля в компании.</p>`,
                extendedTheory: `<h4>📚 Доход:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Дивиденды</li><li>Рост цены</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Акция?',
                    options: [
                        { text: 'Доля в компании', value: 'correct' },
                        { text: 'Долг компании', value: 'wrong' },
                        { text: 'Подарок', value: 'wrong' }
                    ],
                    explanation: 'Доля.'
                }
            },
            {
                title: "Тема 3/3: Облигации",
                text: `<p><strong>Облигация</strong> — долговая бумага.</p>`,
                extendedTheory: `<h4>📚 Доход:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Купоны</li><li>Погашение</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Облигация?',
                    options: [
                        { text: 'Долговая бумага', value: 'correct' },
                        { text: 'Доля', value: 'wrong' },
                        { text: 'Подарок', value: 'wrong' }
                    ],
                    explanation: 'Долг.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Инвестиции?", a: ["Вложение денег", "Трата", "Кредит"], c: 0, explanation: "Вложение" },
                { q: "Акция?", a: ["Доля в компании", "Долг", "Налог"], c: 0, explanation: "Доля" },
                { q: "Облигация?", a: ["Доля", "Долговая бумага", "Подарок"], c: 1, explanation: "Долг" },
                { q: "Дивиденды?", a: ["Часть прибыли", "Налог", "Кредит"], c: 0, explanation: "Часть" },
                { q: "Купон?", a: ["Процент по облигации", "Скидка", "Акция"], c: 0, explanation: "Процент" }
            ],
            hard: [
                { q: "Диверсификация?", a: ["Всё в одно", "Распределение рисков", "Закрытие"], c: 1, explanation: "Распределение" },
                { q: "ETF?", a: ["Одна акция", "Биржевой фонд", "Банк"], c: 1, explanation: "Фонд" },
                { q: "Волатильность?", a: ["Стабильность", "Изменчивость цены", "Прибыль"], c: 1, explanation: "Изменчивость" },
                { q: "IPO?", a: ["Первое размещение акций", "Закрытие", "Налог"], c: 0, explanation: "Размещение" },
                { q: "Брокер?", a: ["Посредник на бирже", "Банк", "Налоговая"], c: 0, explanation: "Посредник" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 8",
            questions: [
                { q: "Инвестиции?", a: ["Вложение денег", "Трата", "Кредит"], c: 0, difficulty: "easy", explanation: "Вложение" },
                { q: "Акция?", a: ["Доля в компании", "Долг", "Налог"], c: 0, difficulty: "easy", explanation: "Доля" },
                { q: "Облигация?", a: ["Долговая бумага", "Доля", "Подарок"], c: 0, difficulty: "medium", explanation: "Долг" },
                { q: "Дивиденды?", a: ["Часть прибыли", "Налог", "Кредит"], c: 0, difficulty: "medium", explanation: "Часть" },
                { q: "Купон?", a: ["Процент по облигации", "Скидка", "Акция"], c: 0, difficulty: "medium", explanation: "Процент" },
                { q: "Диверсификация?", a: ["Распределение рисков", "Всё в одно", "Закрытие"], c: 0, difficulty: "medium", explanation: "Распределение" },
                { q: "ETF?", a: ["Биржевой фонд", "Одна акция", "Банк"], c: 0, difficulty: "hard", explanation: "Фонд" },
                { q: "Волатильность?", a: ["Изменчивость цены", "Стабильность", "Прибыль"], c: 0, difficulty: "hard", explanation: "Изменчивость" },
                { q: "IPO?", a: ["Первое размещение акций", "Закрытие", "Налог"], c: 0, difficulty: "hard", explanation: "Размещение" },
                { q: "Брокер?", a: ["Посредник на бирже", "Банк", "Налоговая"], c: 0, difficulty: "bonus", explanation: "Посредник" }
            ]
        }
    },
    {
        id: 9,
        title: "Валюта и курс",
        description: "Обмен, курсы",
        icon: "💱",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Валюта",
                text: `<p><strong>Валюта</strong> — денежная единица страны.</p>`,
                extendedTheory: `<h4>📚 Виды:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Национальная</li><li>Иностранная</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Валюта РФ?',
                    options: [
                        { text: 'Рубль', value: 'correct' },
                        { text: 'Доллар', value: 'wrong' },
                        { text: 'Евро', value: 'wrong' }
                    ],
                    explanation: 'Рубль.'
                }
            },
            {
                title: "Тема 2/3: Курс",
                text: `<p><strong>Курс</strong> — цена одной валюты в другой.</p>`,
                extendedTheory: `<h4>📚 Факторы:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Спрос</li><li>Предложение</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Курс зависит?',
                    options: [
                        { text: 'Спрос и предложение', value: 'correct' },
                        { text: 'Только ЦБ', value: 'wrong' },
                        { text: 'Не зависит', value: 'wrong' }
                    ],
                    explanation: 'Спрос и предложение.'
                }
            },
            {
                title: "Тема 3/3: Резервы",
                text: `<p><strong>Резервы</strong> — запас валюты.</p>`,
                extendedTheory: `<h4>📚 Зачем:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Поддержка курса</li><li>Кризисы</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Резервы?',
                    options: [
                        { text: 'Поддержка курса', value: 'correct' },
                        { text: 'Покупки', value: 'wrong' },
                        { text: 'Налоги', value: 'wrong' }
                    ],
                    explanation: 'Поддержка.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Валюта?", a: ["Денежная единица страны", "Товар", "Услуга"], c: 0, explanation: "Единица" },
                { q: "Курс?", a: ["Цена валюты", "Налог", "Кредит"], c: 0, explanation: "Цена" },
                { q: "РФ?", a: ["Доллар", "Рубль", "Евро"], c: 1, explanation: "Рубль" },
                { q: "ЦБ?", a: ["Банк", "Центральный банк", "Магазин"], c: 1, explanation: "Центральный" },
                { q: "Резервы?", a: ["Запас валюты", "Долг", "Налог"], c: 0, explanation: "Запас" }
            ],
            hard: [
                { q: "Плавающий?", a: ["Фиксированный", "Рыночный", "Государственный"], c: 1, explanation: "Рыночный" },
                { q: "Девальвация?", a: ["Укрепление", "Ослабление", "Стабильность"], c: 1, explanation: "Ослабление" },
                { q: "Форекс?", a: ["Банк", "Международный валютный рынок", "Налог"], c: 1, explanation: "Рынок" },
                { q: "Резервы?", a: ["Только золото", "Золото + валюта", "Только валюта"], c: 1, explanation: "Золото+валюта" },
                { q: "Влияет?", a: ["Импорт и экспорт", "Ничего", "Только банки"], c: 0, explanation: "Импорт/экспорт" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 9",
            questions: [
                { q: "Валюта?", a: ["Денежная единица страны", "Товар", "Услуга"], c: 0, difficulty: "easy", explanation: "Единица" },
                { q: "Курс?", a: ["Цена валюты", "Налог", "Кредит"], c: 0, difficulty: "easy", explanation: "Цена" },
                { q: "РФ?", a: ["Рубль", "Доллар", "Евро"], c: 0, difficulty: "medium", explanation: "Рубль" },
                { q: "ЦБ?", a: ["Центральный банк", "Коммерческий", "Магазин"], c: 0, difficulty: "medium", explanation: "Центральный" },
                { q: "Резервы?", a: ["Запас валюты", "Долг", "Налог"], c: 0, difficulty: "medium", explanation: "Запас" },
                { q: "Зависит?", a: ["Спрос и предложение", "Только ЦБ", "Не зависит"], c: 0, difficulty: "medium", explanation: "Спрос и предложение" },
                { q: "Плавающий?", a: ["Рыночный", "Фиксированный", "Государственный"], c: 0, difficulty: "hard", explanation: "Рыночный" },
                { q: "Девальвация?", a: ["Ослабление", "Укрепление", "Стабильность"], c: 0, difficulty: "hard", explanation: "Ослабление" },
                { q: "Форекс?", a: ["Международный валютный рынок", "Банк", "Налог"], c: 0, difficulty: "hard", explanation: "Рынок" },
                { q: "Резервы?", a: ["Золото + валюта", "Только золото", "Только валюта"], c: 0, difficulty: "bonus", explanation: "Золото+валюта" }
            ]
        }
    },
    {
        id: 10,
        title: "Мировая экономика",
        description: "Торговля, глобализация",
        icon: "🌍",
        completed: false,
        consolidationCompleted: false,
        theory: [
            {
                title: "Тема 1/3: Торговля",
                text: `<p><strong>Торговля</strong> — обмен товарами.</p>`,
                extendedTheory: `<h4>📚 Преимущества:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>Доступ к товарам</li><li>Специализация</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Торговля?',
                    options: [
                        { text: 'Обмен товарами', value: 'correct' },
                        { text: 'Запрет', value: 'wrong' },
                        { text: 'Налог', value: 'wrong' }
                    ],
                    explanation: 'Обмен.'
                }
            },
            {
                title: "Тема 2/3: Организации",
                text: `<p><strong>ВТО, МВФ</strong>.</p>`,
                extendedTheory: `<h4>📚 Функции:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>ВТО: торговля</li><li>МВФ: стабильность</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 ВТО?',
                    options: [
                        { text: 'Регулирует торговлю', value: 'correct' },
                        { text: 'Войны', value: 'wrong' },
                        { text: 'Налоги', value: 'wrong' }
                    ],
                    explanation: 'Торговля.'
                }
            },
            {
                title: "Тема 3/3: Глобализация",
                text: `<p><strong>Глобализация</strong> — объединение экономик.</p>`,
                extendedTheory: `<h4>📚 Плюсы/минусы:</h4><ul style="margin: 10px 0 10px 20px; line-height: 1.8;"><li>+ Доступ</li><li>- Зависимость</li></ul>`,
                interactive: {
                    type: 'select',
                    question: '🎯 Глобализация?',
                    options: [
                        { text: 'Объединение экономик', value: 'correct' },
                        { text: 'Разделение', value: 'wrong' },
                        { text: 'Изоляция', value: 'wrong' }
                    ],
                    explanation: 'Объединение.'
                }
            }
        ],
        quiz: {
            easy: [
                { q: "Торговля?", a: ["Обмен товарами", "Запрет", "Налог"], c: 0, explanation: "Обмен" },
                { q: "ВТО?", a: ["Всемирная торговая организация", "Война", "Банк"], c: 0, explanation: "Торговля" },
                { q: "Глобализация?", a: ["Объединение экономик", "Разделение", "Изоляция"], c: 0, explanation: "Объединение" },
                { q: "Импорт?", a: ["Ввоз товаров", "Вывоз", "Производство"], c: 0, explanation: "Ввоз" },
                { q: "Экспорт?", a: ["Ввоз", "Вывоз товаров", "Налог"], c: 1, explanation: "Вывоз" }
            ],
            hard: [
                { q: "Протекционизм?", a: ["Свобода", "Защита рынка", "Открытость"], c: 1, explanation: "Защита" },
                { q: "Тариф?", a: ["Налог на импорт", "Бесплатно", "Субсидия"], c: 0, explanation: "Налог" },
                { q: "Санкции?", a: ["Помощь", "Экономические ограничения", "Торговля"], c: 1, explanation: "Ограничения" },
                { q: "Офшор?", a: ["Налоговая зона", "Банк", "Завод"], c: 0, explanation: "Зона" },
                { q: "Транснациональная?", a: ["Одна страна", "Работает во многих странах", "Только онлайн"], c: 1, explanation: "Много" }
            ]
        },
        consolidation: {
            title: "Тест для закрепления модуля 10",
            questions: [
                { q: "Торговля?", a: ["Обмен товарами", "Запрет", "Налог"], c: 0, difficulty: "easy", explanation: "Обмен" },
                { q: "ВТО?", a: ["Всемирная торговая организация", "Война", "Банк"], c: 0, difficulty: "easy", explanation: "Торговля" },
                { q: "Глобализация?", a: ["Объединение экономик", "Разделение", "Изоляция"], c: 0, difficulty: "medium", explanation: "Объединение" },
                { q: "Импорт?", a: ["Ввоз товаров", "Вывоз", "Производство"], c: 0, difficulty: "medium", explanation: "Ввоз" },
                { q: "Экспорт?", a: ["Вывоз товаров", "Ввоз", "Налог"], c: 0, difficulty: "medium", explanation: "Вывоз" },
                { q: "Протекционизм?", a: ["Защита рынка", "Свобода", "Открытость"], c: 0, difficulty: "medium", explanation: "Защита" },
                { q: "Тариф?", a: ["Налог на импорт", "Бесплатно", "Субсидия"], c: 0, difficulty: "hard", explanation: "Налог" },
                { q: "Санкции?", a: ["Экономические ограничения", "Помощь", "Торговля"], c: 0, difficulty: "hard", explanation: "Ограничения" },
                { q: "Офшор?", a: ["Налоговая зона", "Банк", "Завод"], c: 0, difficulty: "hard", explanation: "Зона" },
                { q: "Транснациональная?", a: ["Работает во многих странах", "Одна страна", "Только онлайн"], c: 0, difficulty: "bonus", explanation: "Много" }
            ]
        }
    }
];

// === СОСТОЯНИЕ ===
let state = {
    currentIndex: 0,
    currentScreen: 'welcome',
    currentStep: 0,
    score: 0,
    difficulty: 'easy',
    selectedAnswers: {},
    pointsEarnedThisSession: 0,
    interactiveAnswered: false,
    interactivePointsEarned: false
};

// === LOCALSTORAGE ===
const STORAGE_KEYS = {
    totalScore: 'econStart_totalScore',
    items: 'econStart_items',
    level: 'econStart_level'
};

// === GET ALL ITEMS ===
function getAllItems() {
    const items = [];
    modulesData.forEach((module, index) => {
        items.push({
            index: index * 2,
            moduleId: module.id,
            title: module.title,
            description: module.description,
            icon: module.icon,
            type: 'module',
            completed: module.completed,
            locked: index > 0 && !modulesData[index - 1].completed
        });
        items.push({
            index: index * 2 + 1,
            moduleId: module.id,
            title: module.consolidation.title,
            description: '10 вопросов • 100 баллов',
            icon: '📝',
            type: 'consolidation',
            completed: module.consolidationCompleted,
            locked: !module.completed
        });
    });
    return items;
}

// === INIT ===
document.addEventListener('DOMContentLoaded', function() {
    try {
        loadProgress();
        renderItemsGrid();
        initDifficultyToggle();
        updateStats();
        updateProgress(0);
        console.log('✅ Приложение загружено успешно');
    } catch (error) {
        console.error('❌ Ошибка загрузки:', error);
    }
});

function loadProgress() {
    try {
        const savedScore = localStorage.getItem(STORAGE_KEYS.totalScore);
        const savedItems = localStorage.getItem(STORAGE_KEYS.items);
        if (savedScore) state.score = parseInt(savedScore);
        if (savedItems) {
            const data = JSON.parse(savedItems);
            modulesData.forEach(function(m, i) {
                if (data[i]) {
                    m.completed = data[i].completed || false;
                    m.consolidationCompleted = data[i].consolidationCompleted || false;
                }
            });
        }
    } catch (error) {
        console.error('Ошибка загрузки прогресса:', error);
    }
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEYS.totalScore, state.score.toString());
        const data = modulesData.map(function(m) {
            return { completed: m.completed, consolidationCompleted: m.consolidationCompleted };
        });
        localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(data));
    } catch (error) {
        console.error('Ошибка сохранения прогресса:', error);
    }
}

function getLevelByScore(score) {
    let level = LEVELS[0];
    for (let i = 0; i < LEVELS.length; i++) {
        if (score >= LEVELS[i].score) level = LEVELS[i];
    }
    return level;
}

function updateStats() {
    const scoreEl = document.getElementById('totalScore');
    const levelEl = document.getElementById('level');
    if (scoreEl) scoreEl.textContent = state.score;
    if (levelEl) levelEl.textContent = getLevelByScore(state.score).title;
    saveProgress();
}

function renderItemsGrid() {
    const grid = document.getElementById('modulesGrid');
    if (!grid) {
        console.error('❌ Не найден modulesGrid');
        return;
    }
    grid.innerHTML = '';
    const items = getAllItems();
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const card = document.createElement('div');
        card.className = 'module-card' + (item.locked ? ' locked' : '') + (item.completed ? ' completed' : '');
        card.onclick = (function(idx) {
            return function() { selectItem(idx); };
        })(i);
        const isModule = item.type === 'module';
        card.innerHTML = '<div class="module-header"><span class="module-number">' + (isModule ? 'Модуль ' + item.moduleId : 'Тест ' + item.moduleId) + '</span><span class="module-status' + (item.completed ? ' completed' : '') + '">' + (item.completed ? '✅' : (item.locked ? '🔒' : item.icon)) + '</span></div><h3>' + item.title + '</h3><p>' + item.description + '</p><div class="module-rewards">' + (isModule ? '<span class="reward-easy">🟢 +' + SCORE_SETTINGS.easyTotal + '</span><span class="reward-hard">🔴 +' + SCORE_SETTINGS.hardTotal + '</span>' : '<span class="reward-easy">⭐ +' + SCORE_SETTINGS.consolidationTotal + '</span>') + '</div><button class="btn-module' + (item.locked ? ' btn-secondary' : ' btn-primary') + '"' + (item.locked ? ' disabled' : '') + '>' + (item.completed ? 'Повторить' : (item.locked ? 'Заблокировано' : 'Начать')) + '</button>' + (item.locked ? '<div class="lock-hint">' + (isModule ? 'Пройди предыдущий' : 'Пройди модуль') + '</div>' : '');
        grid.appendChild(card);
    }
}

function initDifficultyToggle() {
    const buttons = document.querySelectorAll('.diff-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function() {
            for (let j = 0; j < buttons.length; j++) {
                buttons[j].classList.remove('active');
            }
            this.classList.add('active');
            state.difficulty = this.dataset.diff;
            showNotification('Сложность: ' + this.querySelector('.diff-text').textContent);
        });
    }
}

function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    for (let i = 0; i < screens.length; i++) {
        screens[i].classList.remove('active');
    }
    const el = document.getElementById(screenId);
    if (el) el.classList.add('active');
    state.currentScreen = screenId;
}

function showWelcome() {
    showScreen('screen-welcome');
    renderItemsGrid();
    const actionBlock = document.getElementById('moduleActionBlock');
    if (actionBlock) actionBlock.style.display = 'none';
    updateProgress(0);
}

function selectItem(index) {
    const items = getAllItems();
    const item = items[index];
    if (item.locked) {
        showNotification('🔒 ' + (item.type === 'consolidation' ? 'Пройди модуль!' : 'Пройди предыдущий!'));
        return;
    }
    state.currentIndex = index;
    state.currentModule = item.moduleId - 1;
    const cards = document.querySelectorAll('.module-card');
    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.toggle('selected', i === index);
    }
    const actionBlock = document.getElementById('moduleActionBlock');
    if (actionBlock) {
        actionBlock.style.display = 'block';
        setTimeout(function() {
            actionBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
    const module = modulesData[state.currentModule];
    const topicsGrid = document.getElementById('topicsPreview');
    if (item.type === 'module') {
        let html = '';
        for (let i = 0; i < module.theory.length; i++) {
            const t = module.theory[i];
            html += '<div class="topic-card"><div class="topic-icon">📖</div><h3>' + t.title.split(':')[0] + '</h3><p>' + t.text.replace(/<[^>]*>/g, '').substring(0, 60) + '...</p></div>';
        }
        topicsGrid.innerHTML = html;
        const diffSelector = document.getElementById('difficultySelector');
        if (diffSelector) diffSelector.style.display = 'block';
    } else {
        topicsGrid.innerHTML = '<div class="topic-card" style="grid-column: 1 / -1;"><div class="topic-icon">📝</div><h3>10 вопросов по модулю ' + module.id + '</h3><p>2 лёгких • 4 средних • 3 сложных • 1 бонус</p></div>';
        const diffSelector = document.getElementById('difficultySelector');
        if (diffSelector) diffSelector.style.display = 'none';
    }
    const statusDiv = document.getElementById('completionStatus');
    const startBtnText = document.getElementById('startButtonText');
    if (item.completed) {
        if (statusDiv) statusDiv.style.display = 'block';
        if (startBtnText) startBtnText.textContent = 'Повторить';
    } else {
        if (statusDiv) statusDiv.style.display = 'none';
        if (startBtnText) startBtnText.textContent = 'Начать';
    }
    showNotification('Выбрано: ' + item.title);
}

function startItem() {
    const items = getAllItems();
    const item = items[state.currentIndex];
    state.currentStep = 0;
    state.selectedAnswers = {};
    state.pointsEarnedThisSession = 0;
    state.interactiveAnswered = false;
    state.interactivePointsEarned = false;
    updateStats();
    updateProgress(0);
    if (item.type === 'module') showTheory(); else showQuiz();
}

function updateProgress(percent) {
    const items = getAllItems();
    const item = items[state.currentIndex];
    const module = modulesData[state.currentModule];
    let total = item.type === 'module' ? module.theory.length + 1 : 1;
    if (percent === null || percent === undefined) percent = item.type === 'module' ? ((state.currentStep + 1) / total) * 100 : 100;
    const progressBar = document.getElementById('progressBar');
    const progressPercent = document.getElementById('progressPercent');
    if (progressBar) progressBar.style.width = percent + '%';
    if (progressPercent) progressPercent.textContent = Math.round(percent) + '%';
}

function showNotification(text) {
    const notif = document.getElementById('notification');
    if (!notif) return;
    notif.textContent = text;
    notif.classList.add('show');
    setTimeout(function() {
        notif.classList.remove('show');
    }, 2500);
}

function showTheory() {
    showScreen('screen-theory');
    const module = modulesData[state.currentModule];
    const step = module.theory[state.currentStep];
    const titleEl = document.getElementById('theoryTitle');
    const textEl = document.getElementById('theoryText');
    const extendedEl = document.getElementById('extendedTheoryContent');
    if (titleEl) titleEl.textContent = step.title;
    if (textEl) textEl.innerHTML = step.text;
    if (extendedEl) {
        extendedEl.innerHTML = step.extendedTheory;
        extendedEl.classList.remove('show');
    }
    renderInteractive(step.interactive);
    const checkBtn = document.getElementById('checkInteractiveBtn');
    const nextBtn = document.getElementById('nextTheoryBtn');
    if (checkBtn) {
        checkBtn.style.display = 'flex';
        checkBtn.disabled = false;
    }
    if (nextBtn) nextBtn.style.display = 'none';
    state.interactiveAnswered = false;
    state.interactivePointsEarned = false;
    updateProgress();
}

function renderInteractive(interactive) {
    const container = document.getElementById('interactiveExample');
    const checkBox = document.getElementById('interactiveCheckBox');
    if (!container) return;
    if (interactive.type === 'drag') {
        let html = '<div class="mini-game"><p>' + interactive.question + '</p><div class="drag-items">';
        for (let i = 0; i < interactive.items.length; i++) {
            html += '<button class="drag-item" data-index="' + i + '" data-type="' + interactive.items[i].type + '">' + interactive.items[i].text + '</button>';
        }
        html += '</div><div class="interactive-result" id="interactiveResult"></div></div>';
        container.innerHTML = html;
        setTimeout(function() {
            const items = container.querySelectorAll('.drag-item');
            for (let i = 0; i < items.length; i++) {
                items[i].onclick = (function(item) {
                    return function() {
                        if (item.classList.contains('answered') || state.interactiveAnswered) return;
                        item.classList.add('answered');
                        if (item.dataset.type === 'need' || item.dataset.type === 'function') {
                            item.style.borderColor = 'var(--success)';
                            item.style.background = 'var(--success-light)';
                        } else {
                            item.style.borderColor = 'var(--danger)';
                            item.style.background = 'var(--danger-light)';
                        }
                    };
                })(items[i]);
            }
        }, 50);
        if (checkBox) checkBox.style.display = 'block';
    } else if (interactive.type === 'select') {
        let html = '<div class="mini-game"><p>' + interactive.question + '</p><select class="quiz-select" id="interactiveSelect"><option value="">Выбери...</option>';
        for (let i = 0; i < interactive.options.length; i++) {
            html += '<option value="' + interactive.options[i].value + '">' + interactive.options[i].text + '</option>';
        }
        html += '</select><div class="interactive-result" id="interactiveResult"></div><div class="interactive-result" id="interactiveExplanation" style="display:none;"></div></div>';
        container.innerHTML = html;
        if (checkBox) checkBox.style.display = 'block';
    }
    container.style.display = 'block';
}

function checkInteractiveAnswer() {
    const module = modulesData[state.currentModule];
    const step = module.theory[state.currentStep];
    if (step.interactive.type === 'drag') {
        const items = document.querySelectorAll('.drag-item');
        let correctClicks = 0;
        let wrongClicks = 0;
        for (let i = 0; i < items.length; i++) {
            if (items[i].classList.contains('answered')) {
                if (items[i].dataset.type === 'need' || items[i].dataset.type === 'function') correctClicks++;
                else wrongClicks++;
            }
        }
        const result = document.getElementById('interactiveResult');
        const allCorrect = correctClicks === step.interactive.correct && wrongClicks === 0;
        if (result) {
            if (allCorrect) {
                result.className = 'interactive-result success';
                result.textContent = '✅ Все верно! ' + correctClicks + '/' + step.interactive.correct;
                if (!state.interactivePointsEarned) {
                    state.pointsEarnedThisSession += SCORE_SETTINGS.miniGame1;
                    state.interactivePointsEarned = true;
                    showNotification('+' + SCORE_SETTINGS.miniGame1 + ' баллов!');
                    updateStats();
                }
            } else {
                result.className = 'interactive-result error';
                result.textContent = '❌ Ошибок: ' + wrongClicks + '. Верно: ' + correctClicks + '/' + step.interactive.correct;
            }
        }
        state.interactiveAnswered = true;
        for (let i = 0; i < items.length; i++) {
            items[i].style.cursor = 'default';
        }
        const checkBtn = document.getElementById('checkInteractiveBtn');
        const nextBtn = document.getElementById('nextTheoryBtn');
        if (checkBtn) checkBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'flex';
    } else if (step.interactive.type === 'select') {
        const select = document.getElementById('interactiveSelect');
        const result = document.getElementById('interactiveResult');
        const explanation = document.getElementById('interactiveExplanation');
        if (!select || select.value === '') {
            showNotification('⚠️ Выбери ответ!');
            return;
        }
        state.interactiveAnswered = true;
        select.disabled = true;
        if (select.value === 'correct') {
            if (result) {
                result.className = 'interactive-result success';
                result.textContent = '✅ Правильно!';
            }
            if (!state.interactivePointsEarned) {
                const points = state.currentStep === 1 ? SCORE_SETTINGS.miniGame2 : SCORE_SETTINGS.miniGame3;
                state.pointsEarnedThisSession += points;
                state.interactivePointsEarned = true;
                showNotification('+' + points + ' баллов!');
                updateStats();
            }
        } else {
            if (result) {
                result.className = 'interactive-result error';
                result.textContent = '❌ Неправильно';
            }
        }
        if (explanation) {
            explanation.className = 'interactive-result success';
            explanation.style.display = 'block';
            explanation.style.background = 'var(--bg-secondary)';
            explanation.style.color = 'var(--text-secondary)';
            explanation.style.border = '2px solid var(--primary)';
            explanation.innerHTML = '<strong>📖 Объяснение:</strong><br>' + step.interactive.explanation;
        }
        const checkBtn = document.getElementById('checkInteractiveBtn');
        const nextBtn = document.getElementById('nextTheoryBtn');
        if (checkBtn) checkBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'flex';
    }
}

function toggleExtendedTheory(button) {
    const content = button.nextElementSibling;
    if (!content) return;
    const isShown = content.classList.contains('show');
    content.classList.toggle('show', !isShown);
    button.innerHTML = !isShown ? '<span>📕</span><span>Скрыть</span>' : '<span>📖</span><span>Расширенная</span>';
}

function nextStep() {
    if (state.currentScreen === 'screen-theory') {
        const module = modulesData[state.currentModule];
        if (state.currentStep < module.theory.length - 1) {
            state.currentStep++;
            showTheory();
        } else {
            showQuiz();
        }
    } else if (state.currentScreen === 'screen-quiz') {
        showResult();
    }
}

function prevStep() {
    if (state.currentScreen === 'screen-theory' && state.currentStep > 0) {
        state.currentStep--;
        showTheory();
    } else {
        showWelcome();
    }
}

function showQuiz() {
    showScreen('screen-quiz');
    const items = getAllItems();
    const item = items[state.currentIndex];
    const module = modulesData[state.currentModule];
    const quizTitle = document.getElementById('quizTitle');
    const quizSubtitle = document.getElementById('quizSubtitle');
    if (item.type === 'consolidation') {
        if (quizTitle) quizTitle.textContent = '📝 ' + module.consolidation.title;
        if (quizSubtitle) quizSubtitle.textContent = '10 вопросов (100 баллов)';
    } else {
        if (quizTitle) quizTitle.textContent = '📝 Проверь себя';
        if (quizSubtitle) quizSubtitle.textContent = '5 вопросов';
    }
    const questions = item.type === 'consolidation' ? module.consolidation.questions : module.quiz[state.difficulty];
    const container = document.getElementById('quizContainer');
    if (!container) return;
    container.innerHTML = '';
    state.selectedAnswers = {};
    for (let qIndex = 0; qIndex < questions.length; qIndex++) {
        const q = questions[qIndex];
        const qDiv = document.createElement('div');
        qDiv.className = 'quiz-item';
        let difficultyIndicator = '';
        if (q.difficulty === 'easy') difficultyIndicator = '<span class="difficulty-indicator easy">🟢</span>';
        else if (q.difficulty === 'medium') difficultyIndicator = '<span class="difficulty-indicator medium">🟠</span>';
        else if (q.difficulty === 'hard') difficultyIndicator = '<span class="difficulty-indicator hard">🔴</span>';
        else if (q.difficulty === 'bonus') difficultyIndicator = '<span class="difficulty-indicator bonus">⭐</span>';
        let optionsHtml = '';
        for (let i = 0; i < q.a.length; i++) {
            optionsHtml += '<div class="quiz-option" data-index="' + i + '" onclick="selectOption(this, ' + qIndex + ')">' + q.a[i] + '</div>';
        }
        qDiv.innerHTML = '<div class="quiz-question">' + (qIndex + 1) + '. ' + q.q + ' ' + difficultyIndicator + '</div><div class="quiz-options">' + optionsHtml + '</div><div class="explanation-box" id="explanation-' + qIndex + '"><div class="explanation-title">💡 Объяснение:</div><div>' + q.explanation + '</div></div>';
        container.appendChild(qDiv);
    }
    const checkBtn = document.getElementById('checkBtn');
    const nextQuizBtn = document.getElementById('nextQuizBtn');
    const feedback = document.getElementById('feedback');
    if (checkBtn) checkBtn.style.display = 'flex';
    if (nextQuizBtn) nextQuizBtn.style.display = 'none';
    if (feedback) {
        feedback.className = 'feedback-box';
        feedback.style.display = 'none';
    }
    const nextQuizBtnText = document.getElementById('nextQuizBtnText');
    if (nextQuizBtnText) nextQuizBtnText.textContent = item.type === 'consolidation' ? 'Завершить' : 'Результаты';
    updateProgress(100);
}

function selectOption(element, questionIndex) {
    const parent = element.parentElement;
    if (!parent) return;
    const options = parent.querySelectorAll('.quiz-option');
    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove('selected');
    }
    element.classList.add('selected');
    state.selectedAnswers[questionIndex] = parseInt(element.dataset.index);
}

function checkAnswer() {
    const items = getAllItems();
    const item = items[state.currentIndex];
    const module = modulesData[state.currentModule];
    const questions = item.type === 'consolidation' ? module.consolidation.questions : module.quiz[state.difficulty];
    const feedback = document.getElementById('feedback');
    if (!feedback) return;
    const answeredCount = Object.keys(state.selectedAnswers).length;
    if (answeredCount < questions.length) {
        feedback.className = 'feedback-box error';
        feedback.textContent = '⚠️ Ответь на все! (' + answeredCount + '/' + questions.length + ')';
        feedback.style.display = 'block';
        return;
    }
    const pointsPerQuestion = item.type === 'consolidation' ? SCORE_SETTINGS.consolidationPerQuestion : (state.difficulty === 'easy' ? SCORE_SETTINGS.quizEasy : SCORE_SETTINGS.quizHard);
    let correctCount = 0;
    for (let qIndex = 0; qIndex < questions.length; qIndex++) {
        const q = questions[qIndex];
        const options = document.querySelectorAll('.quiz-item:nth-child(' + (qIndex + 1) + ') .quiz-option');
        const userAnswer = state.selectedAnswers[qIndex];
        const explanation = document.getElementById('explanation-' + qIndex);
        for (let i = 0; i < options.length; i++) {
            options[i].classList.remove('correct', 'wrong');
            if (i === q.c) options[i].classList.add('correct');
            else if (i === userAnswer && i !== q.c) options[i].classList.add('wrong');
            options[i].style.cursor = 'default';
        }
        if (userAnswer === q.c) correctCount++;
        if (explanation) explanation.classList.add('show');
    }
    const quizPoints = correctCount * pointsPerQuestion;
    state.pointsEarnedThisSession += quizPoints;
    feedback.className = 'feedback-box ' + (correctCount === questions.length ? 'success' : 'error');
    feedback.textContent = (correctCount === questions.length ? '🎉 Отлично!' : '✅ ' + correctCount + '/' + questions.length) + ' +' + quizPoints + ' баллов!';
    feedback.style.display = 'block';
    const checkBtn = document.getElementById('checkBtn');
    const nextQuizBtn = document.getElementById('nextQuizBtn');
    if (checkBtn) checkBtn.style.display = 'none';
    if (nextQuizBtn) nextQuizBtn.style.display = 'flex';
    showNotification('+' + quizPoints + ' очков');
}

function showResult() {
    showScreen('screen-result');
    const items = getAllItems();
    const item = items[state.currentIndex];
    const module = modulesData[state.currentModule];
    const maxPossible = item.type === 'consolidation' ? SCORE_SETTINGS.consolidationTotal : (state.difficulty === 'easy' ? SCORE_SETTINGS.easyTotal : SCORE_SETTINGS.hardTotal);
    const consolidationBtn = document.getElementById('consolidationBtn');
    if (item.type === 'consolidation') {
        if (!module.consolidationCompleted) {
            state.score += state.pointsEarnedThisSession;
            module.consolidationCompleted = true;
            saveProgress();
            showNotification('+' + state.pointsEarnedThisSession + ' за закрепление!');
        } else {
            const resultInfo = document.getElementById('resultInfo');
            if (resultInfo) resultInfo.style.display = 'block';
        }
        if (consolidationBtn) consolidationBtn.style.display = 'none';
    } else {
        if (!module.completed) {
            state.score += state.pointsEarnedThisSession;
            module.completed = true;
            saveProgress();
            showNotification('+' + state.pointsEarnedThisSession + ' баллов!');
        } else {
            const resultInfo = document.getElementById('resultInfo');
            if (resultInfo) resultInfo.style.display = 'block';
        }
        if (consolidationBtn) {
            consolidationBtn.onclick = function() {
                const allItems = getAllItems();
                const consolidationIndex = state.currentIndex + 1;
                if (allItems[consolidationIndex] && allItems[consolidationIndex].type === 'consolidation') {
                    state.currentIndex = consolidationIndex;
                    startItem();
                }
            };
            consolidationBtn.style.display = !module.consolidationCompleted ? 'flex' : 'none';
        }
    }
    updateStats();
    renderItemsGrid();
    const finalScore = document.getElementById('finalScore');
    const scoreMaxDisplay = document.getElementById('scoreMaxDisplay');
    if (finalScore) finalScore.textContent = state.pointsEarnedThisSession;
    if (scoreMaxDisplay) scoreMaxDisplay.textContent = 'из ' + maxPossible;
    const level = getLevelByScore(state.score);
    const earnedBadge = document.getElementById('earnedBadge');
    if (earnedBadge) earnedBadge.textContent = level.emoji;
    const resultTitle = document.getElementById('resultTitle');
    if (resultTitle) resultTitle.textContent = item.type === 'consolidation' ? 'Тест завершён!' : 'Модуль завершён!';
    const resultMessage = document.getElementById('resultMessage');
    if (resultMessage) resultMessage.textContent = state.pointsEarnedThisSession >= maxPossible * 0.8 ? '🔥 Отлично!' : '💪 Повтори!';
}

function restartModule() {
    startItem();
}

function confirmResetProgress() {
    const modal = document.getElementById('resetModal');
    if (modal) modal.style.display = 'flex';
}

function closeResetModal() {
    const modal = document.getElementById('resetModal');
    if (modal) modal.style.display = 'none';
}

function resetProgress() {
    localStorage.clear();
    state.score = 0;
    for (let i = 0; i < modulesData.length; i++) {
        modulesData[i].completed = false;
        modulesData[i].consolidationCompleted = false;
    }
    updateStats();
    renderItemsGrid();
    closeResetModal();
    showNotification('🗑️ Сброшено!');
    showWelcome();
}