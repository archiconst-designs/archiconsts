const navbarBrand =document.queryselectorAll('a span')
const titreh2 =document.queryselectorAll('h2 b')

window.addEventListener('load', () =>{

    const TL =gsap.timeline({paused: true});

    TL
    .staggerfrom(navbarBrand, 1,{top:-50, opacity: 0,ease: "power2.out"},0.3)
    .staggerfrom(titreh2, 1,{ opacity: 0,ease: "power2.out"},0.3, '-=1')




    TL.play();







})