let products = [];

function showAddProductForm() {
    document.getElementById('form-container').style.display = 'block';
}

document.getElementById('productForm').addEventListener('submit', function(event) {
    event.preventDefault();
    addProduct();
});

function addProduct() {
    const name = document.getElementById('productName').value;
    const quantity = document.getElementById('productQuantity').value;
    const unit = document.getElementById('productUnit').value;
    const source = document.getElementById('productSource').value;
    const description = document.getElementById('productDescription').value;
    const imageFile = document.getElementById('productImage').files[0];

    const product = {
        name: name,
        quantity: parseInt(quantity, 10),
        unit: unit,
        source: source,
        description: description,
        image: imageFile ? URL.createObjectURL(imageFile) : null
    };

    products.push(product);
    document.getElementById('productForm').reset();
    alert('Produto adicionado com sucesso!');
    listProducts();
}

function listProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML = '<h2>Lista de Produtos</h2>';
    products.forEach((product, index) => {
        productList.innerHTML += `
            <div>
                <h3>${product.name}</h3>
                <p>Quantidade: ${product.quantity} ${product.unit}</p>
                <p>Fonte: ${product.source}</p>
                <p>Descrição: ${product.description}</p>
                ${product.image ? `<img src="${product.image}" alt="${product.name}" width="100">` : ''}
            </div>`;
    });
}

function showInventory() {
    // Implementar a funcionalidade para inventário e contagem física aqui
}

function generateReport() {
    // Implementar os relatórios e análises gerenciais aqui
}

// Service Worker registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('service-worker.js').then(function(registration) {
            console.log('Service Worker registrado com sucesso:', registration);
        }, function(error) {
            console.log('Falha ao registrar o Service Worker:', error);
        });
    });
}