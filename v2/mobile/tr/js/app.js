// // Yayına alırken çalışacak kod
// //document.addEventListener("DOMContentLoaded", (event) => { appInit(); });

// function appInit() {
//     // Tüm Sayfada Çalışacak kodlar
//     getCookies();

//     //Sayfa bazlı çalışacak kodlar
//     switch (page) {        
//         case "index":
//             getSlider();
//             break;
//         case "blog":
//             // Kod yok
//             break;
//         case "contact":
//             getForm();
//             break;
//     }
// }

// // Fonksiyonlar
// function getCookie() {
//     console.log("cookie kodları");
// } 

// function getSlider() {
//     console.log("slider yükle");
// }

// function getForm() {
//     console.log("formu yükle");
// }
var swiper = new Swiper(".swiper-blog", {
    slidesPerView: 2,
    spaceBetween: 20,
    autoplay:  {
        delay: 3000,
    },    
    // stopOnLastSlide: true,
    loop: true,
    // pagination: {
    //   el: ".swiper-pagination",
    //   clickable: false,
    // },
    breakpoints: {
        992: {
        slidesPerView: 5,
      },
      680: {
        slidesPerView: 4,
      },
      480: {
        slidesPerView: 3,
      },
    },
  });
  var swiper = new Swiper(".swiper-progressing", {
    slidesPerView: 3,
    spaceBetween: 10,
    autoplay:  {
        delay: 3000,
    },
    // stopOnLastSlide: true,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: false,
    },
    breakpoints: {
        992: {
        slidesPerView: 6,
      },
      630: {
        slidesPerView: 5,
      },
      480: {
        slidesPerView: 4,
      },
    },
  });
  var swiper = new Swiper(".swiper-comments", {
    slidesPerView: 1,
    spaceBetween: 10,
    autoplay:  {
        delay: 3000,
    },
    // stopOnLastSlide: false,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        750: {
        slidesPerView: 3,
        },
        480: {
        slidesPerView: 2,
        },
    },
  });
  
  
  window.addEventListener("DOMContentLoaded", (event) => {
    // Menü
    try {
        const hamburger = document.querySelector(".hamburger");
        const navMenu = document.querySelector("#navbar");
        const overlay = document.getElementById("overlay");
        let isMenuOpen = false; // Menu durumu için bir değişken ekleyelim
        
        hamburger.addEventListener("click", mobileMenu);
        overlay.addEventListener("click", closeMobileMenu);
        
        function mobileMenu() {
            if (isMenuOpen) {
                // Eğer menü zaten açıksa, kapat
                closeMobileMenu();
            } else {
                // Eğer menü kapalıysa, aç
                hamburger.classList.add("active");
                navMenu.classList.add("active");
                overlay.style.display = "block";
                isMenuOpen = true;
            }
        }
        function closeMobileMenu() {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        overlay.style.display = "none";
        isMenuOpen = false; // Menü kapandı
        }
    } catch (error) {
      console.log(error);
    }
    
    // stickyHeader
    try {
        document.querySelector('body').addEventListener("scroll", function () {
            stickyHeader();
        });
    } catch (error) {
      console.log(error);
    }
  
    //File Upload
    try {
        const actualBtn = document.getElementById('actual-btn');
        const fileChosen = document.getElementById('file-chosen');
        actualBtn.addEventListener('change', function () {
            fileChosen.textContent = this.files[0].name
        });
    } catch (error) {
      console.log(error);
    }
    
  });
  
  /* Modal */
  function openContent(index) {
    try {
        console.log(index + ' Tıklandı');
  
        var list = document.querySelectorAll('[data-page]');
        for (let i = 0; i < list.length; i++) {
            list[i].style.display = 'none';
        }
        //document.querySelector('[data-page="' + beforeIndex  + '"]').style.display = 'none';
  
        var page = document.querySelector('[data-page="' + index + '"]');
        if (page) { // İlgili nesne var mı
            page.style.display = 'flex';
            // page.style.overflow = 'hidden';
        }
        //beforeIndex = index;
    }
    catch (error) {
        console.log(error);
    }
  }
  
  // Sticky Header
  function stickyHeader() {
    const scrollTop = document.querySelector('body').scrollTop || document.documentElement.scrollTop;
    const navbar = document.getElementById("navbar");
    if (navbar) {
        const height = 1; //navbar.clientHeight;
        if (scrollTop >= height) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    }
  }
  
  document.addEventListener("scroll", function () {
    stickyHeader();
  });
  
  // Login Password hide
  function togglePasswordVisibility(password1, eye1) {
    var passwordInput = document.getElementById(password1);
    var eyeIcon = document.getElementById(eye1);
  
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      eyeIcon.classList.remove("eye");
      eyeIcon.classList.add("close-eye");
    } else {
      passwordInput.type = "password";
      eyeIcon.classList.remove("close-eye");
      eyeIcon.classList.add("eye");
    }
  }
  
  const inputElements = [...document.querySelectorAll('input.code-input')]
  
  inputElements.forEach((ele,index)=>{
  ele.addEventListener('keydown',(e)=>{
    if(e.keyCode === 8 && e.target.value==='') inputElements[Math.max(0,index-1)].focus()
  })
  ele.addEventListener('input',(e)=>{
    const [first,...rest] = e.target.value
    e.target.value = first ?? ''
    const lastInputBox = index===inputElements.length-1
    const didInsertContent = first!==undefined
    if(didInsertContent && !lastInputBox) {
      inputElements[index+1].focus()
      inputElements[index+1].value = rest.join('')
      inputElements[index+1].dispatchEvent(new Event('input'))
    }
  })
  })
  
  // Başarılarımız
        const tabPanes = document.querySelectorAll('.tab-pane');
      const itemsPerPage = 8;
  
      tabPanes.forEach(tab => {
    const gridItems = tab.querySelectorAll('.grid-item');
    const prevButton = tab.querySelector('.prev');
    const nextButton = tab.querySelector('.next');
    const pageNumbers = tab.querySelector('.page-numbers');
    let currentPage = 1;
  
    function showPage(pageNumber) {
        gridItems.forEach((item, index) => {
            if (index >= (pageNumber - 1) * itemsPerPage && index < pageNumber * itemsPerPage) {
                item.parentElement.style.display = 'block';
            } else {
                item.parentElement.style.display = 'none';
            }
        });
        window.scrollTo(0, 0);
    }
  
    function updatePagination() {
        pageNumbers.innerHTML = '';
  
        if (currentPage === 1) {
            prevButton.disabled = true;
        } else {
            prevButton.disabled = false;
        }
  
        const pageCount = Math.ceil(gridItems.length / itemsPerPage);
  
        for (let i = 1; i <= pageCount; i++) {
            const pageNumberButton = document.createElement('li');
            pageNumberButton.textContent = i;
            pageNumberButton.addEventListener('click', () => {
                currentPage = i;
                showPage(currentPage);
                updatePagination();
            });
  
            if (i === currentPage) {
                pageNumberButton.classList.add('active');
            }
  
            pageNumbers.appendChild(pageNumberButton);
        }
  
        if (currentPage * itemsPerPage >= gridItems.length) {
            nextButton.disabled = true;
        } else {
            nextButton.disabled = false;
        }
    }
  
    prevButton.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
            updatePagination();
        }
    });
  
    nextButton.addEventListener('click', () => {
        if (currentPage * itemsPerPage < gridItems.length) {
            currentPage++;
            showPage(currentPage);
            updatePagination();
        }
    });
  
    // Sayfa yüklendiğinde ilk sayfayı göster
    showPage(currentPage);
    updatePagination();
  });
  function openModal() {
      var modal = document.getElementById("myModal");
      modal.style.display = "flex";
      modal.style.alignItems = "center";
      modal.style.justifyContent = "center";
  }
  
  function closeModal() {
  document.getElementById("myModal").style.display = "none";
  }
  
  var slideIndex = 1;
  showSlides(slideIndex);
  
  function plusSlides(n) {
  showSlides(slideIndex += n);
  }
  
  function currentSlide(n) {
  showSlides(slideIndex = n);
  }
  
  function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  captionText.innerHTML = dots[slideIndex-1].alt;
  }