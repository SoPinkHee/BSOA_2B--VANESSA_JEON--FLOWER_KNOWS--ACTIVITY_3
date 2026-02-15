document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger")
  const navLeft = document.querySelector(".nav-left")
  const navRight = document.querySelector(".nav-right")

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active")
      if (navLeft) navLeft.classList.toggle("active")
      if (navRight) navRight.classList.toggle("active")
    })
  }

  const header = document.querySelector(".header")

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }
  })

  const slides = document.querySelectorAll(".slide")
  const dots = document.querySelectorAll(".dot")
  const prevBtn = document.getElementById("prevSlide")
  const nextBtn = document.getElementById("nextSlide")
  const slideshowContainer = document.querySelector(".slideshow-container")

  let currentSlide = 0
  let slideInterval
  const slideDelay = 4000 

  function showSlide(index) {
    if (index >= slides.length) {
      currentSlide = 0
    } else if (index < 0) {
      currentSlide = slides.length - 1
    } else {
      currentSlide = index
    }

    slides.forEach((slide) => slide.classList.remove("active"))
    dots.forEach((dot) => dot.classList.remove("active"))

    slides[currentSlide].classList.add("active")
    dots[currentSlide].classList.add("active")
  }

  function nextSlide() {
    showSlide(currentSlide + 1)
  }

  function prevSlide() {
    showSlide(currentSlide - 1)
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, slideDelay)
  }

  function stopSlideshow() {
    clearInterval(slideInterval)
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevSlide()
      stopSlideshow() 
      startSlideshow() 
    })
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide()
      stopSlideshow() 
      startSlideshow() 
    })
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      showSlide(index)
      stopSlideshow() 
      startSlideshow() 
    })
  })

  if (slideshowContainer) {
    slideshowContainer.addEventListener("mouseenter", stopSlideshow)
    slideshowContainer.addEventListener("mouseleave", startSlideshow)
  }

  if (slides.length > 0) {
    startSlideshow()
  }

  const addToCartButtons = document.querySelectorAll(".btn-small")

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productCard = this.closest(".product-card")
      const productTitle =
        productCard.querySelector(".product-title").textContent
      const productPrice =
        productCard.querySelector(".product-price").textContent

      alert(`Added to cart!\n\n${productTitle}\n${productPrice}`)

      const originalText = this.textContent
      this.textContent = "✓ Added!"
      this.style.background = "#008060"

      setTimeout(() => {
        this.textContent = originalText
        this.style.background = ""
      }, 1500)
    })
  })
})
