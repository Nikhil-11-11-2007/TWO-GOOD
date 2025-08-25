function locomotiveAnimation(){

    gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}
locomotiveAnimation()


function videocontAnimation(){
    var videocont = document.querySelector("#video-container")
var playbtn = document.querySelector("#play")
videocont.addEventListener("mouseenter",function(){
    gsap.to(playbtn,{
        scale:1,
        opacity:1
    })
})

videocont.addEventListener("mouseleave",function(){
    gsap.to(playbtn,{
        scale:0,
        opacity:0
    })
})

videocont.addEventListener("mousemove",function(dets){
    gsap.to(playbtn,{
        left:dets.x-50,
        top:dets.y-60
    })
})
}

function loadingAnimation(){
    gsap.from(".page1 h1",{
        y:50,
        opacity:0,
        delay:.5,
        duration:.8,
        stagger:.3
    })
    gsap.from(".page1 #video-container",{
        scale:.9,
        opacity:0,
        delay:1.1,
        duration:.4,
    })

}

function page2btnAnimation(){
    var buttnn = document.querySelector(".page2 button")
var line = document.querySelector("#line")

buttnn.addEventListener("mouseenter",function(){
    gsap.to(line,{
        x:"250%",
        duration:.7,
    })
    
})

buttnn.addEventListener("mouseleave",function(){
    gsap.to(line,{
        x:"0",
    })
    
})
}

function page5CursorAnimation(){
    document.addEventListener("mousemove",function(details){
    gsap.to("#cursor",{
        left:details.x,
        top:details.y
    })
}) 
    let cursor = document.querySelectorAll(".child")
cursor.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        let bgcolor = elem.getAttribute("data-color")
        gsap.to("#cursor",{
            transform:"translate(-50%,-50%) scale(1)",
            backgroundColor:bgcolor
        })
    })
    elem.addEventListener("mouseleave",function(){
        gsap.to("#cursor",{
            transform:"translate(-50%,-50%) scale(0)",
            backgroundColor:"none"
        })
    })
})
}

function navbarAnimation(){
    gsap.to("#nav-part1 svg",{
     transform:`translateY(-150%)`,
      scrollTrigger:{
         trigger:".page1",
         scroller:"#main",
         start: "top 0%",
         end: "top -5%",
        //  markers:true,
         scrub:.2,
    }
})

gsap.to("#nav-part2 #links",{
     transform:`translateY(-100%)`,
     opacity:0,
      scrollTrigger:{
         trigger:".page1",
         scroller:"#main",
         start: "top 0%",
         end: "top -5%",
        //  markers:true,
         scrub:.2,
    }
})
}

function swiperAnimation(){
const para = document.querySelector("#paratext");
const defaultText = para.innerHTML;

// Swiper init
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 5.8,
  spaceBetween: 30,
  loop: true,
  slideToClickedSlide: 6,
  
  pagination: {
    // el: ".swiper-pagination",
    clickable: true,
  },
  on: {
    slideChange: function () {
      // Active slide lo
      const activeSlide = this.slides[this.activeIndex];
      const newText = activeSlide.getAttribute("data-headings") 

      if (newText === para.innerHTML) return;

      // Animation with GSAP
      gsap.timeline()
        .to(para, { opacity: 0, y: -12, duration: .3 })
        .add(() => { para.innerHTML = newText; }) // text update
        .fromTo(para, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5 });
    },
  },
});

}

function mainLoadingAnimation(){

    gsap.to(".page2, .page7 h2, .page2 p, .page2 button",{
        y:50,
        duration:.5,
        scale:"1",
        opacity:"1",
        scrollTrigger:{
            trigger:".page2",
            scroller:"#main",
            // markers:true,
            start:"top 100%"
        }
    })

    gsap.to(".page3 .elem",{
        stagger:.4,
        scale:1,
        opacity:1,
        duration:.5,
        ease: "power2.inOut",
        scrollTrigger:{
            trigger:".page3",
            scroller:"#main",
            // markers:true,
            start:"top 90%"
        }
    })

    gsap.to(".page4 #page4-right, #page4-left",{
        scale:1,
        duration:.5,
        scrollTrigger:{
            trigger:".page4",
            scroller:"#main",
            // markers:true,
            start:"top 90%"
        }
    })

    gsap.to(".page5 .child",{
        scale:1,
        stagger:.2,
        opacity:1,
        ease: "power2.inOut",
        duration:.5,
        scrollTrigger:{
            trigger:".page5",
            scroller:"#main",
            // markers:true,
            start:"top 90%"
        }
    })

    gsap.to(".page6 .swiper-slide",{
        opacity:1,
        duration:.5,
        stagger:.1,
        scrollTrigger:{
            trigger:".page6",
            scroller:"#main",
            start:"top 90%"
        }
    })

    gsap.to(".page7 #div2, #div3",{
        opacity:1,
        stagger:.3,
        scale:1,
        duration:.5,
        scrollTrigger:{
            trigger:".page7",
            scroller:"#main",
            start:"top 90%"
        }
    })

    gsap.to(".page8 h5,#cont1 h4, #cont2 h4, svg",{
        stagger:.1,
        duration:.4,
        opacity:1,
        scale:1,
        scrollTrigger:{
            trigger:".page8",
            scroller:"#main",
            top:"top 90%"
        }
    })
}

function menubuttonAnimation(){
    let Nav = document.querySelector("#nav")
let closeicon = document.querySelector("#close")
let iconss = document.querySelector("#nav #icons")
let navicon = document.querySelector("#Mnu");
let page1menu = document.querySelector(".page1")
navicon.addEventListener("click", function () {
    navicon.style.display = "none"
    Nav.style.color = "white"
    page1menu.style.backgroundColor = "black"
    Nav.style.backgroundColor = "black"
    iconss.style.display = "flex"
    iconss.style.color = "black"
    closeicon.style.display = "block"
    closeicon.style.pointerEvent = "auto"
    navicon.style.repeat = 
    gsap.to("#menu",{
        ease: "power4",
        top:"18vh",
        duration:.7
    })

    gsap.from(".menu-bottom h5>span",{
        opacity:0,
        y:-50,
        duration:.5,
        delay:.5,
        stagger:{
            amount:-.2
        }
    })

    gsap.from("#menu-right h1>span",{
        opacity:1,
        y:100,
        delay:.2,
        duration:.3,
        stagger:{
            amount:.2
        }
    })
});

closeicon.addEventListener("click",function(){
    navicon.style.display = "block"
    Nav.style.color = "black"
    page1menu.style.backgroundColor = "#f7f7f7"
    Nav.style.backgroundColor = "#f7f7f7"
    closeicon.style.display = "none"
    iconss.style.color = "black"
    closeicon.style.pointerEvent = "auto"
    gsap.to("#menu",{
        ease: "power4",
        top:"-100vh",
        duration:.9
    })
})
}

function responsiveMenuAnimation(){
    let Nav2 = document.querySelector("#nav")
let closeicon2 = document.querySelector("#close2")
let iconss2 = document.querySelector("#nav #iconn")
let navicon2 = document.querySelector("#Mnu2");
navicon2.addEventListener("click", function () {
    navicon2.style.display = "none"
    Nav2.style.color = "white"
    Nav2.style.backgroundColor = "black"
    iconss2.style.display = "flex"
    iconss2.style.color = "white"
    iconss2.style.backgroundColor = "black"
    closeicon2.style.display = "block"
    closeicon2.style.pointerEvent = "auto"
    // navicon2.style.repeat = 
    gsap.to("#menu2",{
        ease: "power4",
        top:"13vh",
        duration:.7
    })

    gsap.from(".menu2-bottom h5>span",{
        opacity:0,
        y:-50,
        duration:.4,
        delay:.5,
        stagger:{
            amount:-.2
        }
    })

    gsap.from("#menu2-right h1>span",{
        opacity:1,
        y:100,
        delay:.2,
        duration:.3,
        stagger:{
            amount:.3
        }
    })
});

closeicon2.addEventListener("click",function(){
    navicon2.style.display = "block"
    Nav2.style.color = "black"
    Nav2.style.backgroundColor = "#f7f7f7"
    closeicon2.style.display = "none"
    iconss2.style.color = "black"
    iconss2.style.backgroundColor = "#f7f7f7"
    closeicon2.style.pointerEvent = "auto"
    gsap.to("#menu2",{
        ease: "power4",
        top:"-100vh",
        duration:.9
    })
})
}

function movingtextAnimation(){
    gsap.to(".moving-text",{
    x:"-100%",
    duration:8,
    repeat:-1,
    ease:"none"
})

gsap.to(".moving2-text",{
    x:"0%",
    duration:10,
    repeat:-1,
    ease:"none"
})
}

function movingResponsivetextAnimation(){
    gsap.to(".moving-text2",{
    x:"-100%",
    duration:8,
    repeat:-1,
    ease:"none"
})

gsap.to(".moving2-text2",{
    x:"0%",
    duration:10,
    repeat:-1,
    ease:"none"
})
}

function cartAnimation(){
    let cart = document.querySelector("#cart")
let crticon = document.querySelector("#crt")
let officon = document.querySelector("#off")
let cartNav = document.querySelector("#nav")
let cartIcondiv = document.querySelector("#icons")
let page1cart = document.querySelector(".page1")

crticon.addEventListener("click",function(){
    officon.style.display = "block"
    crticon.style.display = "none"
    // page1cart.style.backgroundColor = "black"
    cartNav.style.backgroundColor = "black",
    cartNav.style.color = "white"
    cartIcondiv.style.display = "flex"
    cartIcondiv.style.color = "black"
    gsap.to(cart,{
        top:"18vh",
        ease:"power4",
        duration:.7
    })
    gsap.from("#cart-top",{
        delay:.2,
        opacity:0,
        duration:1,
    })
    gsap.from("#cart-top > button",{
        delay:.4,
        y:-20,
        duration:.5
    })
    gsap.from("#cart-bottom",{
        opacity:0,
        duration:1
    })
})

officon.addEventListener("click",function(){
    officon.style.display = "none"
    crticon.style.display = "block"
    // page1cart.style.backgroundColor = "#f7f7f7"
    cartNav.style.backgroundColor = "#f7f7f7",
    cartNav.style.color = "black"
    gsap.to(cart,{
        top:"-100vh",
        ease:"power4",
        duration:.9
    })
})
}

function responsivecartAnimation(){
    let cart2 = document.querySelector("#cart2")
let crticon2 = document.querySelector("#crt2")
let officon2 = document.querySelector("#off2")
let cartNav2 = document.querySelector("#nav")
let cartIcondiv2 = document.querySelector("#iconn")

crticon2.addEventListener("click",function(){
    officon2.style.display = "block"
    crticon2.style.display = "none"
    cartNav2.style.backgroundColor = "black",
    cartNav2.style.color = "white"
    cartIcondiv2.style.display = "flex"
    cartIcondiv2.style.color = "black"
    gsap.to(cart2,{
        top:"13vh",
        ease:"power4",
        duration:.5
    })
    gsap.from("#cart2-top",{
        delay:.2,
        opacity:0,
        duration:1,
    })
    gsap.from("#cart2-top > button",{
        delay:.4,
        y:-20,
        duration:.5
    })
    gsap.from("#cart2-bottom",{
        opacity:0,
        duration:1
    })
})

officon2.addEventListener("click",function(){
    officon2.style.display = "none"
    crticon2.style.display = "block"
    cartNav2.style.backgroundColor = "#f7f7f7",
    cartNav2.style.color = "black"
    gsap.to(cart2,{
        top:"-100vh",
        ease:"power4",
        duration:.9
    })
})
}

videocontAnimation()

loadingAnimation()

page2btnAnimation()

page5CursorAnimation()

navbarAnimation()

swiperAnimation()

mainLoadingAnimation()

menubuttonAnimation()

responsiveMenuAnimation()

movingtextAnimation()

cartAnimation()

movingResponsivetextAnimation()

responsivecartAnimation()