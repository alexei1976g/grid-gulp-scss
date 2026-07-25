const menu = document.querySelector('.head__menu')
const menuBtn = document.querySelector('.head__burger-btn')
const menuColor = document.querySelector('.head__anime-block')
const anchors = document.querySelectorAll('a[href*="#"]')
const body = document.body;

if (menu && menuBtn) {
    menuBtn.addEventListener('click', () => {
        menu.classList.toggle('clicking')
        menuBtn.classList.toggle('clicking')
        menuColor.classList.toggle('clicking')
        body.classList.toggle('lock')
    })

    menuColor.addEventListener('click', e => {
        if (e.target.classList.contains('head__anime-block')) {
            menu.classList.remove('clicking')
            menuBtn.classList.remove('clicking')
            menuColor.classList.remove('clicking')
            body.classList.remove('lock')
        }
    })

    menu.querySelectorAll('.head__link').forEach(link => {
        link.addEventListener('click', () => {
        menu.classList.remove('clicking')
        menuBtn.classList.remove('clicking')
        menuColor.classList.remove('clicking')
        body.classList.remove('lock')
        })
    })
}

anchors.forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    
    const blockID = anchor.getAttribute('href').substr(1)
    
    document.getElementById(blockID).scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  })
})
