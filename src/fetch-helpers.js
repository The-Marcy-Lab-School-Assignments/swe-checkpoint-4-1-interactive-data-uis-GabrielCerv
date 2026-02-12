export const fetchData = (url) => {

};

export const getProducts = () => {
    // const response =
    return fetch('https://dummyjson.com/products')
        .then((response) => {
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status}`)
            }
            return response.json();
        })
        .then((data) => {
            // console.log(data)
            return {
                data: data.products,
                error: null,

            };

        })
        .catch((error) => {
            return {
                data: null,
                error: error,
            };
        })
    // return response

};
// getProducts().then((response) => console.log(response))

export const getProductById = (id) => {
    return fetch(`https://dummyjson.com/products/${id}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Fetch failed. ${response.status}`)
            };
            return response.json();
        })
        .then((data) => {
            return {
                data,
                error: null,
            }
        })
        .catch((error) => {
            return {
                data: null,
                error
            }
        })
};

export const searchProducts = (query) => {

};
