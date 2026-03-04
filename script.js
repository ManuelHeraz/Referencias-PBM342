document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos todas las referencias
    const items = document.querySelectorAll('.ref-item');

    // Agregamos la clase 'visible' a cada una con un retraso escalonado
    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 150); // 150ms de diferencia entre cada aparición
    });
});