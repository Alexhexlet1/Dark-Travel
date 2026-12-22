export const domQuestions = [
    //Массив объектов с вопросами по DOM-дереву для викторины на высоком уровне сложности
    {
        q: "Какой объект является глобальным для JavaScript в браузере?",
        a: ["document", "window", "console"],
        right: 1
    },
    {
        q: "К какой категории объектов относится navigator или location?",
        a: ["DOM-узлы", "Собственные объекты JS", "BOM-объекты"],
        right: 2
    },
    {
        q: "Как расшифровывается аббревиатура DOM?",
        a: ["Data Object Module", "Document Object Model", "Digital Online Matrix"],
        right: 1
    },
    {
        q: "С какого корневого объекта начинается навигация по DOM-дереву?",
        a: ["window", "body", "document"],
        right: 2
    },
    {
        q: "Какое свойство используется для декларативного поиска элемента по его ID?",
        a: ["querySelector()", "getElementById()", "getElementsByTagName()"],
        right: 1
    },
    {
        q: "С помощью какого метода можно найти элемент по любому CSS-селектору?",
        a: ["getElementById()", "getElementsByClassName()", "querySelector()"],
        right: 2
    },
    {
        q: "Какое свойство хранит массив всех дочерних узлов элемента?",
        a: ["childNodes", "parentNode", "nextSibling"],
        right: 0
    },
    {
        q: "Какое свойство позволяет получить или изменить текстовое содержимое узла?",
        a: ["innerHTML", "textContent", "className"],
        right: 1
    },
    {
        q: "Какой метод используется в консоли разработчика для вывода структуры DOM-элемента?",
        a: ["console.log()", "console.clear()", "console.dir()"],
        right: 2
    },
    {
        q: "С помощью какого метода создается новый тег в памяти через DOM API?",
        a: ["createElement()", "appendChild()", "cloneNode()"],
        right: 0
    },
    {
        q: "Какой метод вклеивает созданный узел в самый конец внутрь родительского элемента?",
        a: ["remove()", "appendChild()", "insertBefore()"],
        right: 1
    },
    {
        q: "Какое свойство позволяет полностью заменить HTML-код внутри элемента?",
        a: ["innerHTML", "textContent", "outerHTML"],
        right: 0
    },
    {
        q: "Какой метод используется для полного удаления узла из DOM-дерева?",
        a: ["removeChild()", "remove()", "clear()"],
        right: 1
    },
    {
        q: "Какое свойство возвращает первый дочерний элемент внутри родителя?",
        a: ["firstChild", "firstElementChild", "nextSibling"],
        right: 1
    },
    {
        q: "Какое свойство используется для изменения CSS-класса элемента?",
        a: ["id", "style", "className"],
        right: 2
    },
    {
        q: "Каким свойством можно проверить, есть ли у узла дочерние элементы?",
        a: ["children.length", "cloneNode()", "hasChildNodes()"],
        right: 2
    },
    {
        q: "Какое свойство возвращает следующий соседний элемент на том же уровне?",
        a: ["nextElementSibling", "nextSibling", "parentNode"],
        right: 0
    },
    {
        q: "Через какое свойство DOM-узла можно менять инлайновые стили (например, цвет)?",
        a: ["css", "style", "class"],
        right: 1
    },
    {
        q: "Какое свойство возвращает ссылку на родительский узел элемента?",
        a: ["parentNode", "childNodes", "parentElement"],
        right: 0
    },
    {
        q: "Какое свойство возвращает массив только дочерних элементов (без текстовых узлов)?",
        a: ["childNodes", "children", "allChildren"],
        right: 1
    },
    {
        q: "Какое свойство тега body ссылается на самый первый узел внутри него?",
        a: ["firstChild", "firstElementChild", "childNodes[1]"],
        right: 0
    },
    {
        q: "Что находится на самом верху иерархии DOM, выше чем тег html?",
        a: ["window", "body", "document"],
        right: 2
    },
    {
        q: "Какой тег представляет собой свойство document.documentElement?",
        a: ["body", "html", "head"],
        right: 1
    },
    {
        q: "Какое значение вернет document.getElementById('not-found'), если элемента нет?",
        a: ["undefined", "null", "false"],
        right: 1
    },
    {
        q: "Что вернет метод document.querySelectorAll('.btn'), если таких кнопок нет на странице?",
        a: ["Пустой NodeList", "null", "undefined"],
        right: 0
    },
    {
        q: "Какое свойство позволяет узнать имя HTML-тега элемента (в верхнем регистре)?",
        a: ["className", "tagName", "id"],
        right: 1
    },
    {
        q: "Через какое свойство можно получить доступ к кастомным атрибутам data-*?",
        a: ["attributes", "dataset", "classList"],
        right: 1
    },
    {
        q: "Что произойдет, если присвоить пустую строку свойству element.innerHTML?",
        a: ["Ничего не изменится", "Элемент удалится из DOM", "Все дочерние элементы будут удалены"],
        right: 2
    },
    {
        q: "Какое свойство возвращает предыдущего соседа-элемента на одном уровне?",
        a: ["previousSibling", "previousElementSibling", "parentElement"],
        right: 1
    },
    {
        q: "Какой метод используется для проверки наличия определенного атрибута у тега?",
        a: ["hasAttribute()", "getAttribute()", "contains()"],
        right: 0
    },
    {
        q: "Чем узел-элемент (Element) отличается от обычного узла (Node) в DOM-дереве?",
        a: ["Это синонимы", "Node включает комментарии и текст, а Element — только HTML-теги", "Element включает в себя window"],
        right: 1
    },
    {
        q: "Какой метод позволяет получить значение любого HTML-атрибута по его имени?",
        a: ["getAttribute()", "setAttribute()", "hasAttribute()"],
        right: 0
    },
    {
        q: "Какой метод позволяет установить или обновить значение HTML-атрибута?",
        a: ["getAttribute()", "setAttribute()", "removeAttribute()"],
        right: 1
    },
    {
        q: "С помощью какого метода можно полностью удалить HTML-атрибут у элемента?",
        a: ["removeAttribute()", "deleteAttribute()", "remove()"],
        right: 0
    },
    {
        q: "Какое свойство возвращает коллекцию всех атрибутов элемента?",
        a: ["dataset", "classList", "attributes"],
        right: 2
    },
    //Средние по сложности вопросы
        {
        q: "Какой тип узла представляет собой обычный комментарий в HTML-коде?",
        a: ["Текстовый узел", "Узел комментариев (Comment)", "Элемент (Element)"],
        right: 1
    },
    {
        q: "What does nodeType return for an element node (e.g., a div tag)?",
        a: ["3", "8", "1"],
        right: 2
    },
    {
        q: "Что возвращает свойство nodeType для текстового узла?",
        a: ["1", "3", "9"],
        right: 1
    },
    {
        q: "Какой метод позволяет проверить, содержит ли один DOM-элемент внутри себя другой?",
        a: ["contains()", "matches()", "closest()"],
        right: 0
    },
    {
        q: "Какой метод проверяет, удовлетворяет ли элемент определенному CSS-селектору?",
        a: ["closest()", "matches()", "contains()"],
        right: 1
    },
    {
        q: "Какой метод ищет ближайшего предка вверх по дереву, соответствующего CSS-селектору?",
        a: ["closest()", "parentNode", "matches()"],
        right: 0
    },
    {
        q: "Какое свойство объекта класса window хранит информацию о разрешении экрана и мониторе?",
        a: ["navigator", "screen", "history"],
        right: 1
    },
    {
        q: "Какое свойство позволяет узнать точный URL текущей открытой страницы?",
        a: ["navigator.userAgent", "document.title", "location.href"],
        right: 2
    },
    {
        q: "Какое свойство хранит строку User-Agent с информацией о браузере и операционной системе?",
        a: ["location.assign", "navigator.userAgent", "screen.width"],
        right: 1
    },
    {
        q: "Какой метод позволяет перенаправить пользователя на другой сайт с возможностью вернуться назад?",
        a: ["location.replace()", "location.assign()", "location.reload()"],
        right: 1
    },
    {
        q: "Какой метод перезаписывает текущую страницу в истории браузера, делая невозможным возврат по кнопке Назад?",
        a: ["location.replace()", "location.assign()", "location.reload()"],
        right: 0
    },
    {
        q: "Какой метод объекта history возвращает пользователя на одну страницу назад?",
        a: ["history.forward()", "history.go()", "history.back()"],
        right: 2
    },
    {
        q: "Какой метод объекта classList используется для ленивого переключения класса (включить если нет, выключить если есть)?",
        a: ["add()", "remove()", "toggle()"],
        right: 2
    },
    {
        q: "Какой метод объекта classList проверяет, применен ли к элементу конкретный CSS-класс?",
        a: ["matches()", "contains()", "has()"],
        right: 1
    },
    {
        q: "Какое свойство возвращает внешнюю ширину элемента, включая границы (borders) и паддинги?",
        a: ["clientWidth", "scrollWidth", "offsetWidth"],
        right: 2
    },
    {
        q: "Какое свойство возвращает внутреннюю высоту элемента, включая паддинги, но без полосы прокрутки и границ?",
        a: ["clientHeight", "offsetHeight", "scrollHeight"],
        right: 0
    },
    {
        q: "Какое свойство возвращает полную высоту элемента, включая прокрученную (невидимую) область?",
        a: ["clientHeight", "scrollHeight", "offsetHeight"],
        right: 1
    },
    {
        q: "Какое свойство позволяет узнать, на сколько пикселей элемент прокручен сверху вниз?",
        a: ["scrollLeft", "scrollTop", "scrollY"],
        right: 1
    },
    {
        q: "Какое свойство объекта window показывает ширину области просмотра (вьюпорта) вместе с полосой прокрутки?",
        a: ["document.documentElement.clientWidth", "window.innerWidth", "screen.width"],
        right: 1
    },
    {
        q: "Какое свойство возвращает левую координату элемента относительно его родителя с позиционированием?",
        a: ["clientLeft", "scrollLeft", "offsetLeft"],
        right: 2
    },
    {
        q: "Какое свойство возвращает ширину рамки (border) элемента слева?",
        a: ["clientLeft", "offsetLeft", "borderLeftWidth"],
        right: 0
    },
    {
        q: "Какой метод используется для мгновенной прокрутки страницы к определенным координатам?",
        a: ["window.scrollBy()", "window.scrollTo()", "window.scrollIntoView()"],
        right: 1
    },
    {
        q: "Какой метод заставляет браузер плавно или мгновенно прокрутить страницу до появления выбранного элемента в поле зрения?",
        a: ["scrollTo()", "scrollBy()", "scrollIntoView()"],
        right: 2
    },
    {
        q: "Какое свойство используется для создания точной глубокой копии DOM-узла со всеми его дочерними элементами?",
        a: ["cloneNode(false)", "createElement()", "cloneNode(true)"],
        right: 2
    },
    {
        q: "Каким будет результат вызова elem.cloneNode(false)?",
        a: ["Копия самого элемента без дочерних узлов", "Полная копия элемента со всем содержимым", "Очистка текущего элемента"],
        right: 0
    },
    {
        q: "Какой метод позволяет заменить один существующий DOM-узел на другой?",
        a: ["remove()", "replaceWith()", "appendChild()"],
        right: 1
    },
    {
        q: "Какое свойство позволяет вставить строку текста без интерпретации ее как HTML, заменяя все внутри?",
        a: ["innerHTML", "outerHTML", "textContent"],
        right: 2
    },
    {
        q: "В чем главное отличие свойства outerHTML от innerHTML?",
        a: ["outerHTML включает сам элемент, innerHTML — только то, что внутри", "outerHTML меняет стили, innerHTML — текст", "Это одинаковые свойства"],
        right: 0
    },
    {
        q: "Какое значение nodeType имеет сам объект document?",
        a: ["1", "9", "3"],
        right: 1
    },
    {
        q: "Какое свойство хранит коллекцию ссылок на все картинки (теги img) на странице?",
        a: ["document.images", "document.querySelectorAll('img')", "document.links"],
        right: 0
    },
    {
        q: "Какой метод позволяет вставить массив узлов или строк текста прямо перед выбранным элементом?",
        a: ["after()", "before()", "prepend()"],
        right: 1
    },
    {
        q: "Какой метод вставляет массив элементов в самое начало внутрь родительского контейнера?",
        a: ["prepend()", "append()", "before()"],
        right: 0
    },
    {
        q: "Какой метод вставляет элементы сразу после выбранного узла в DOM-дереве?",
        a: ["before()", "append()", "after()"],
        right: 2
    },
    {
        q: "Что возвращает вызов метода document.getElementsByClassName()?",
        a: ["Статический массив Array", "Живую коллекцию HTMLCollection", "Статический NodeList"],
        right: 1
    },
    {
        q: "Что возвращает метод document.querySelectorAll()?",
        a: ["Живую коллекцию HTMLCollection", "Массив обычных объектов", "Статический NodeList"],
        right: 2
    },
    //Сложные вопросы
        {
        q: "Каким методом можно вставить строку HTML-кода в определенную позицию относительно элемента (например, beforeend)?",
        a: ["append()", "insertAdjacentHTML()", "innerHTML"],
        right: 1
    },
    {
        q: "Что делает метод elem.insertAdjacentText('afterend', text)?",
        a: ["Вставляет текст сразу после самого элемента", "Вставляет текст в самое начало элемента", "Удаляет элемент и пишет текст"],
        right: 0
    },
    {
        q: "Какой объект представляет собой легковесный контейнер для узлов, который не отображается в DOM сам по себе?",
        a: ["HTMLTemplateElement", "DocumentFragment", "ShadowRoot"],
        right: 1
    },
    {
        q: "Что происходит с узлами внутри DocumentFragment после того, как вы вклеиваете его в основной DOM через append()?",
        a: ["Они копируются, а фрагмент остается полным", "Они перемещаются в DOM, а сам фрагмент становится пустым", "Фрагмент вклеивается вместе с ними как тег"],
        right: 1
    },
    {
        q: "Какой HTML-тег используется для хранения разметки, которая не рендерится при загрузке, но может быть клонирована через JS?",
        a: ["<slot>", "<script type='text/html'>", "<template>"],
        right: 2
    },
    {
        q: "Через какое свойство можно получить доступ к содержимому тега <template> в виде DocumentFragment?",
        a: ["content", "innerHTML", "childNodes"],
        right: 0
    },
    {
        q: "Какое свойство объекта window позволяет выполнять код циклически через равные промежутки времени?",
        a: ["setTimeout()", "requestAnimationFrame()", "setInterval()"],
        right: 2
    },
    {
        q: "Какой метод используется для отмены циклического таймера, созданного через setInterval?",
        a: ["clearTimeout()", "clearInterval()", "cancelAnimationFrame()"],
        right: 1
    },
    {
        q: "Какой современный метод window оптимизирован для создания плавных анимаций и синхронизирован с частотой обновления монитора?",
        a: ["requestAnimationFrame()", "setInterval()", "setTimeout()"],
        right: 0
    },
    {
        q: "Какое свойство объекта document возвращает текущий элемент, который находится в фокусе (например, текстовое поле)?",
        a: ["activeElement", "focusedElement", "target"],
        right: 0
    },
    {
        q: "Какой метод заставляет элемент (например, инпут) принудительно получить фокус ввода?",
        a: ["select()", "click()", "focus()"],
        right: 2
    },
    {
        q: "Какое событие срабатывает, когда элемент теряет фокус ввода?",
        a: ["focusout", "blur", "change"],
        right: 1
    },
    {
        q: "Какой метод позволяет получить все примененные к элементу CSS-свойства из внешних стилей и таблиц, а не только инлайновые?",
        a: ["window.getComputedStyle()", "elem.style", "elem.getAttribute('style')"],
        right: 0
    },
    {
        q: "Что вернет метод window.getComputedStyle(elem), если попытаться прочитать геометрию (например, width)?",
        a: ["Число в пикселях", "Строку с пикселями (например, '200px')", "Проценты из CSS"],
        right: 1
    },
    {
        q: "С помощью какого метода можно динамически прочитать координаты и размеры элемента (top, left, width, height) относительно вьюпорта?",
        a: ["getBoundingClientRect()", "getComputedStyle()", "offset()"],
        right: 0
    },
    {
        q: "Какое свойство возвращает логическое значение true, если элемент скрыт с помощью атрибута hidden?",
        a: ["elem.hidden", "elem.style.display === 'none'", "elem.isClosed"],
        right: 0
    },
    {
        q: "Какой метод используется для проверки, совпадает ли элемент с указанным CSS-селектором?",
        a: ["closest()", "contains()", "matches()"],
        right: 2
    },
    {
        q: "Что такое 'живая коллекция' (live collection) в DOM API?",
        a: ["Коллекция, которая автоматически обновляется при изменении структуры документа", "Массив, который умеет проигрывать аудио", "Коллекция, созданная через querySelectorAll"],
        right: 0
    },
    {
        q: "Какой метод позволяет нормализовать элемент, склеивая соседние текстовые узлы и удаляя пустые?",
        a: ["normalize()", "clean()", "cloneNode()"],
        right: 0
    },
    {
        q: "Какое свойство позволяет получить доступ к объекту управления куки-файлами текущего документа?",
        a: ["document.cookie", "window.localStorage", "navigator.cookies"],
        right: 0
    },
    {
        q: "С помощью какого метода можно принудительно вызвать симуляцию клика мышью на элементе из кода?",
        a: ["click()", "trigger('click')", "dispatchEvent()"],
        right: 0
    },
    {
        q: "Какое свойство хранит ссылку на коллекцию всех форм (тегов form) на странице?",
        a: ["document.forms", "document.querySelectorAll('form')", "document.body.forms"],
        right: 0
    },
    {
        q: "Какой метод используется для добавления нового обработчика событий на элемент?",
        a: ["addEventListener()", "attachEvent()", "onclick = function"],
        right: 0
    },
    {
        q: "Какой метод позволяет полностью прекратить всплытие (bubbling) события вверх по DOM-дереву?",
        a: ["preventDefault()", "stopPropagation()", "stopImmediatePropagation()"],
        right: 1
    },
    {
        q: "Какой метод объекта event отменяет стандартное действие браузера по умолчанию (например, переход по ссылке)?",
        a: ["preventDefault()", "stopPropagation()", "return false"],
        right: 0
    },
    {
        q: "Какое свойство объекта event ссылается на тот конкретный элемент, на котором был настроен слушатель событий?",
        a: ["target", "currentTarget", "srcElement"],
        right: 1
    },
    {
        q: "Какое свойство объекта event ссылается на самый глубокий элемент, по которому непосредственно кликнули?",
        a: ["target", "currentTarget", "parentElement"],
        right: 0
    },
    {
        q: "Какое свойство документа возвращает строку с кодировкой текущей страницы (например, UTF-8)?",
        a: ["characterSet", "inputEncoding", "contentType"],
        right: 0
    },
    {
        q: "Какой метод позволяет проверить, имеет ли элемент вообще хоть какие-то HTML-атрибуты?",
        a: ["hasAttributes()", "hasAttribute()", "attributes.length > 0"],
        right: 0
    },
    {
        q: "Какое свойство объекта window хранит количество фреймов (тегов iframe) на странице?",
        a: ["frames.length", "iframes.count", "length"],
        right: 2
    }
]
