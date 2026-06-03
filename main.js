
const btnLoad = document.getElementById('btnLoad');
const prodRow = document.getElementById('prodRow');

const API_URL = 'https://fakestoreapi.com/products';

btnLoad.addEventListener('click', () => {
    btnLoad.disabled = true;
    btnLoad.innerText = 'Cargando productos...';

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta de la red');
            }
            return response.json(); 
        })
        .then(products => {
            prodRow.innerHTML = '';

            products.forEach(product => {
                const { title, price, description, category, image } = product;

                const cardHTML = `
                    <div class="col-12 col-md-6 col-lg-3 d-flex align-items-stretch">
                        <div class="card w-100 shadow-sm">
                            <div class="p-3 text-center" style="height: 200px;">
                                <img src="${image}" class="card-img-top h-100 w-auto" alt="${title}" style="object-fit: contain;">
                            </div>
                            <div class="card-body d-flex flex-column justify-content-between">
                                <div>
                                    <span class="badge bg-secondary mb-2 text-uppercase">${category}</span>
                                    <h5 class="card-title text-truncate" title="${title}">${title}</h5>
                                </div>
                                <div class="mt-3">
                                    <p class="card-text fs-4 fw-bold text-success">$${price.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                prodRow.insertAdjacentHTML('beforeend', cardHTML);
            });
        })
        .catch(error => {
            console.error('Hubo un problema con la petición Fetch:', error);
            prodRow.innerHTML = `<div class="alert alert-danger text-center">No se pudieron cargar los productos. Inténtalo de nuevo.</div>`;
        })
        .finally(() => {
            btnLoad.disabled = false;
            btnLoad.innerText = 'Mostrar productos';
        });
});