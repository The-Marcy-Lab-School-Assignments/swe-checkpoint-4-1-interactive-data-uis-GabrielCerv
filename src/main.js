import { getProducts } from "./fetch-helpers";
import { renderProducts } from "./dom-helpers";

getProducts()
    .then((response) => {
        if (response.error) {
            const errorMsg = document.querySelector('#error-message');
            errorMsg.textContent = response.error.message
        } else {
            renderProducts(response.data)
        }
    });
