const input = document.getElementById('passInput');
const msg = document.getElementById('msg');
input.addEventListener('input', () => {
    if (input.value.length >= 8) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        msg.textContent = '¡Contraseña válida!';
        msg.style.color = 'green';
    } else {
        input.classList.remove('valid');
        input.classList.add('invalid');
        msg.textContent = 'Debe tener al menos 8 caracteres.';
        msg.style.color = 'red';
    }
});
