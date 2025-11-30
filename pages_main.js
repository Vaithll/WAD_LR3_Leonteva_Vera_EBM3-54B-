import { SubjectCardComponent } from "../../components/subject-card/subject-card.js";
import { SubjectPage } from "../subject/subject.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    getData() {
        return [
            {
                id: 1,
                title: "Математика",
                shortDescription: "Наука о количественных отношениях и пространственных формах",
                images: [
                    "https://apokdpo.ru/wp-content/uploads/2020/02/Учитель-математики-1024x549.jpg",
                    "https://i.pinimg.com/1200x/9f/7b/33/9f7b3339a2380c961269f4002330e16b.jpg",
                    "https://i.pinimg.com/736x/4c/95/e4/4c95e468f1a031544bc201e7ba64725d.jpg"
                ],
                description: "Математика - фундаментальная наука, предоставляющая языковые и логические средства для других наук.",
                difficulty: "Высокая",
                materials: "Учебники по алгебре и геометрии, калькулятор, тетради",
                teacher: "Иванова Мария Петровна"
            },
            {
                id: 2,
                title: "Физика",
                shortDescription: "Наука о природе и законах Вселенной",
                images: [
                    "https://i.pinimg.com/1200x/f4/f0/58/f4f0585ece2d053eaef48c353bad6c49.jpg",
                    "https://i.pinimg.com/1200x/53/44/c3/5344c301e1b531d3961e8c368d6e7797.jpg",
                    "https://i.pinimg.com/736x/29/82/e2/2982e2a6042835440ac5aee7a622fb3d.jpg"
                ],
                description: "Физика изучает фундаментальные законы природы, свойства материи и энергии.",
                difficulty: "Высокая",
                materials: "Лабораторное оборудование, учебники, сборники задач",
                teacher: "Петров Алексей Владимирович"
            },
            {
                id: 3,
                title: "Химия",
                shortDescription: "Наука о веществах и их превращениях",
                images: [
                    "https://i.pinimg.com/1200x/c2/7e/23/c27e2344424a280dd90b7085f1eb1e79.jpg",
                    "https://i.pinimg.com/736x/8e/fa/8d/8efa8dad126bddb0fe7c2915e9c27ce5.jpg",
                    "https://i.pinimg.com/1200x/08/19/1b/08191b8353c069abf29c3b9106cad5a1.jpg"
                ],
                description: "Химия изучает состав, строение, свойства и превращения веществ.",
                difficulty: "Средняя",
                materials: "Химические реактивы, лабораторная посуда, учебники",
                teacher: "Сидорова Ольга Николаевна"
            },
            {
                id: 4,
                title: "История",
                shortDescription: "Наука о прошлом человечества",
                images: [
                    "https://i.pinimg.com/1200x/16/25/19/1625194cb44c312f7d2083ecc69e30dc.jpg",
                    "https://i.pinimg.com/1200x/20/72/f1/2072f1f62babc6e06765f32e768faf54.jpg",
                    "https://i.pinimg.com/736x/6e/af/7f/6eaf7f12c03b5a8fd35eb0b6335ce7b1.jpg"
                ],
                description: "История изучает события прошлого, развитие человеческого общества.",
                difficulty: "Средняя",
                materials: "Учебники истории, исторические карты, документы",
                teacher: "Кузнецов Дмитрий Сергеевич"
            }
        ];
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    getHTML() {
        return (
            `
            <div class="container mt-4">
                <h1 class="text-center mb-4">📚 Учебные предметы</h1>
                <p class="text-center text-muted mb-4">Выберите предмет для изучения подробной информации</p>
                <div id="main-page" class="d-flex flex-wrap justify-content-center"></div>
            </div>
            `
        );
    }

    clickCard(e) {
        const cardId = e.target.dataset.id;
        const subjectPage = new SubjectPage(this.parent, cardId);
        subjectPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        const data = this.getData();
        data.forEach((item) => {
            const subjectCard = new SubjectCardComponent(this.pageRoot);
            subjectCard.render(item, this.clickCard.bind(this));
        });
    }
}