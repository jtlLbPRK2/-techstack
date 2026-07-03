const BASE_URL = "http://localhost:5118";

export async function getProducts() {
    const response = await fetch(`${BASE_URL}/api/products`);

    if (!response.ok) {
        throw new Error("Fehler beim Laden der Produkte");
    }

    const products = await response.json();
    return products;
}

export async function addProduct(product) {
    const response = await fetch(`${BASE_URL}/api/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error("Fehler beim Erstellen des Produkts");
    }

    return await response.json();
}

export async function deleteProduct(id) {
    const response = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Fehler beim Löschen des Produkts");
    }
}