const email = document.getElementById('email')
const password = document.getElementById('password')

$('#login').on('submit', (evt) => {
    evt.preventDefault()

    const formData = new FormData()

    formData.append('email', email.value)
    formData.append('password', password.value)

    $.ajax({
        url: '/login',
        method: 'POST',
        data: formData,
        contentType: false,
        processData: false
    })
})