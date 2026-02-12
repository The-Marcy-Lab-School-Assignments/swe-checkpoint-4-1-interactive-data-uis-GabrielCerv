export const renderProducts = (products) => {

    const productList = document.querySelector('#products-list');
    const productCount = document.querySelector('#product-count');

    productList.textContent = ''
    productCount.textContent = products.length;

    products.forEach((product) => {

        const li = document.createElement('li');
        li.dataset.productId = product.id;


        const img = document.createElement('img');
        img.src = product.thumbnail;
        img.alt = product.title;

        li.append(img);

        const h3 = document.createElement('h3');
        h3.textContent = product.title;
        li.append(h3);

        const p = document.createElement('p');
        p.textContent = `$${product.price}`;
        li.append(p)


        productList.append(li);

    });

    return null;

};


export const renderProductDetails = (product) => {

};
