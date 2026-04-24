
const myObserver = new IntersectionObserver((parametro) => {
    parametro.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show')
        } else {
            entry.target.classList.remove('show')
        }
    })
})


const elements = document.querySelectorAll('.tema')


elements.forEach((element) => myObserver.observe(element))






