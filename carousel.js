export class CarouselComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        let indicators = '';
        let items = '';
        
        data.images.forEach((image, index) => {
            const isActive = index === 0 ? 'active' : '';
            
            indicators += `
                <button type="button" data-bs-target="#carousel-${data.id}" 
                        data-bs-slide-to="${index}" class="${isActive}" 
                        aria-label="Slide ${index + 1}"></button>
            `;
            
            items += `
                <div class="carousel-item ${isActive}">
                    <div class="d-flex justify-content-center">
                        <img src="${image}" class="img-fluid" alt="${data.title} - изображение ${index + 1}" 
                             style="max-height: 500px; width: auto; object-fit: contain;">
                    </div>
                    <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                        <h5>${data.title}</h5>
                        <p>Изображение ${index + 1}</p>
                    </div>
                </div>
            `;
        });

        return (
            `
            <div class="mt-4">
                <h3>Галерея по предмету</h3>
                <div id="carousel-${data.id}" class="carousel slide" data-bs-ride="carousel" style="max-width: 800px; margin: 0 auto;">
                    <!-- Индикаторы -->
                    <div class="carousel-indicators">
                        ${indicators}
                    </div>
                    
                    <!-- Слайды -->
                    <div class="carousel-inner rounded shadow">
                        ${items}
                    </div>
                    
                    <!-- Кнопки управления -->
                    <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${data.id}" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Предыдущий</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carousel-${data.id}" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Следующий</span>
                    </button>
                </div>
            </div>
            `
        );
    }

    render(data) {
        const html = this.getHTML(data);
        this.parent.insertAdjacentHTML('beforeend', html);
    }
}