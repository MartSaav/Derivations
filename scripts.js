        const hamburger = document.getElementById('hamburger');
        const menu = document.getElementById('menu');
        const overlay = document.getElementById('overlay');
        const searchButton = document.getElementById('search-button');
        const derivationInput = document.getElementById('derivation-input');
        const result = document.getElementById('result');

                // Base de datos falsa
        const derivations = [
            { "department": "Soporte tecnico", "derivation": "1012" },
            { "department": "Ventas", "derivation": "1045" },
            { "department": "Loyalti", "derivation": "1067" },
            { "department": "Mudanzas", "derivation": "1090" },
            { "department": "Corporativo", "derivation": "1123" },
            { "department": "Multiskill", "derivation": "1184" },
            { "department": "Administracion", "derivation": "1201" },
            { "department": "Fiber Optic Support", "derivation": "1228" },
            { "department": "Mobile Division", "derivation": "1256" },
            { "department": "Corporate Clients", "derivation": "1302" }
        ];

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            hamburger.classList.remove('active');
            menu.classList.remove('active');
            overlay.classList.remove('active');
        });

searchButton.addEventListener('click', () => {
    const input = derivationInput.value.trim().toLowerCase();
    
    if (input === '') {
        result.textContent = 'Por favor ingrese un departamento.';
        result.style.color = '#e74c3c';
        return;
    }

    // Buscar en la base de datos por nombre de departamento
    const found = derivations.find(item => 
        item.department.toLowerCase().includes(input)
    );
    
    if (found) {
        result.innerHTML = `<strong>Departamento encontrado:</strong><br>
                           Departamento: ${found.department}<br>
                           Número de derivación: ${found.derivation}`;
        result.style.color = '#c4130dff';
    } else {
        result.textContent = 'Departamento no encontrado.';
        result.style.color = '#e74c3c';
    }
});

// También puedes agregar búsqueda al presionar Enter
derivationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchButton.click();
    }
});