import { BackButtonComponent } from "../../components/back-button/back-button.js";
import { SubjectDetailComponent } from "../../components/subject-detail/subject-detail.js";
import { CarouselComponent } from "../../components/carousel/carousel.js";
import { MainPage } from "../main/pages_main.js";

export class SubjectPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    getData() {
        const data = {
            1: {
                id: 1,
                title: "Математика",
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
            2: {
                id: 2,
                title: "Физика",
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
            3: {
                id: 3,
                title: "Химия",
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
            4: {
                id: 4,
                title: "История",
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
        };
        
        return data[this.id];
    }

    get pageRoot() {
        return document.getElementById('subject-page');
    }

    getHTML() {
        return (
            `
            <div class="container mt-4">
                <div id="subject-page"></div>
            </div>
            `
        );
    }

    clickBack() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        const backButton = new BackButtonComponent(this.pageRoot);
        backButton.render(this.clickBack.bind(this));

        const data = this.getData();
        
        const subjectDetail = new SubjectDetailComponent(this.pageRoot);
        subjectDetail.render(data);

        const carousel = new CarouselComponent(this.pageRoot);
        carousel.render(data);
    }
}