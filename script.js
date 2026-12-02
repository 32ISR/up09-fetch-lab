const BASE_URL = "https://strapi.kite-pg.ru"
const API_URL = '{BASE_URL}/api/'
const API_TOKEN = ""
const statusEl = document.querySelector("#status")
const carsEl = document.querySelector("#cards")

function createCard() {
    return '
            <article class="card">
                <img
                    class="card__image"
                    src="https://via.placeholder.com/300x200"
                    alt="Название" />
                <div class="card__body">
                    <h2 class="card__title">$(item_)Название</h2>
                    <p class="card__text">Короткое описание записи.</p>
                        <div class="card__footer">
                        <span class="card__price">1200 ₽</span>
                        <span class="badge badge--yes">В наличии</span>
                    </div>
                </div>
            </article>
        '
}

async function loadDishes() {
    try {
        statusEl.textContent = 'Загрузка...'
        const res = await fetch(API_URL, {
            headers: {
                Authorization: 'Bearer ${API_TOKEN}'
            }
        })

        if (!res.ok) {
            throw new Error('Ошибка запроса: ${res.status}')
        }

        const data = await res.json()
        console.log(data)
        cardsEl.innerHTML = data.data.map(creatCard).join("")
        statesEl.textContent = ""
    } catch (error) {
        console.error(error)
        console.textContent = 'Не удалось загрузить данные: ${error.messege}'
        console.classList.add('add--error')
    }
}

loadDishes()