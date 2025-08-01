
const headerNavBg = document.getElementById('header-nav-bg');
const headerNav = document.getElementById('header-nav');
const headerNavClose = document.getElementById('header-nav-close');
const burgerBtn = document.getElementById('burger-btn');


const burgerFunc = (element, basicClass) =>{
    if(element.className.includes('show')){
        element.className = basicClass
    } else {
        element.className = `${basicClass} ${basicClass}-show`
    }
}

burgerBtn.onclick = () =>{
    burgerFunc(headerNavBg, 'header-nav-bg')
    burgerFunc(headerNav, 'header-nav')
    burgerFunc(headerNavClose, 'header-nav-close')
}
headerNavClose.onclick = () =>{
    burgerFunc(headerNavBg, 'header-nav-bg')
    burgerFunc(headerNav, 'header-nav')
    burgerFunc(headerNavClose, 'header-nav-close')
}

headerNavBg.onclick = () =>{
    burgerFunc(headerNavBg, 'header-nav-bg')
    burgerFunc(headerNav, 'header-nav')
    burgerFunc(headerNavClose, 'header-nav-close')
}

headerNav.onclick = (e) =>{
    e.stopPropagation()
}
