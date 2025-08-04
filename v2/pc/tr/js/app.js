// // Yayına alırken çalışacak kod
// //document.addEventListener("DOMContentLoaded", (event) => { appInit(); });

function appInit() {
     // Tüm Sayfada Çalışacak kodlar
     initializeHelper();
     initializeMobileMenu();
     //initializeGridSystem();
     initializeFileUpload();
     
     initializeSwipers();
     initializeStickyHeader();
     initializePasswordToggle();
     initializeCodeInputValidation();
     initializeSliders();
   
     loadInfosetChat();
     //Sayfa bazlı çalışacak kodlar
     switch (page) {        
         case "index":
            pageHome();            
            break;
        case "how-are-we-progressing": //Nasıl İlerliyoruz
            pageHowAreWeProgressing();
            break;
        case "our-achievements": // Başarılarımız
            pageOurAchievements();
            break;
        case "questions-asked": // Sık Sorulan Sorular
            pageQuestionsAsked();
            break;
        case "score-calculation-ales": // Puan Hesaplama Ales
            pageScoreCalculationAles();
            break;
        case "score-calculation-tyt": // Puan Hesaplama Tyt
            pageScoreCalculationTyt();
            break;
        case "score-calculation-ayt": // Puan Hesaplama Ayt
            pageScoreCalculationAyt();
            break;
        case "score-calculation-lgs": // Puan Hesaplama Lgs
            pageScoreCalculationLgs();
            break;
        case "score-calculation-dgs": // Puan Hesaplama Dgs
            pageScoreCalculationDgs();
            break;
        case "score-calculation-kpss": // Puan Hesaplama Kpss
            pageScoreCalculationKpss();
            break;
        case "score-calculation-ydt": // Puan Hesaplama Ydt
            pageScoreCalculationYdt();
            break;
    }
}

//Anasayfa
function pageHome() {
    blogCarousel();
    commentsCarousel();
}

//Nasıl İlerliyoruz
function pageHowAreWeProgressing() {
    window.addEventListener('scroll', fnOnScroll);
    window.addEventListener('resize', fnOnResize);

    const agTimeline = document.querySelector('.js-timeline');
    const agTimelineLine = document.querySelector('.js-timeline_line');
    const agTimelineLineProgress = document.querySelector('.js-timeline_line-progress');
    const agTimelinePoints = document.querySelectorAll('.js-timeline-card_point-box');
    const agTimelineItems = document.querySelectorAll('.js-timeline_item');

    let agOuterHeight = window.outerHeight;
    let agHeight = window.innerHeight;
    let f = -1;
    let agFlag = false;
    let agPosY = window.scrollY;

    function fnOnScroll() {
        agPosY = window.scrollY;
        fnUpdateFrame();
    }

    function fnOnResize() {
        agPosY = window.scrollY;
        agHeight = window.innerHeight;
        fnUpdateFrame();
    }

    function fnUpdateWindow() {
        agFlag = false;

        if (agTimelineItems.length > 0 && agTimelinePoints.length > 0) {
            const firstPointTop = agTimelinePoints[0].getBoundingClientRect().top + window.scrollY;
            const lastPointTop = agTimelineItems[agTimelineItems.length - 1].querySelector('.js-timeline-card_point-box').getBoundingClientRect().top + window.scrollY;

            agTimelineLine.style.top = `${firstPointTop - agTimelineItems[0].getBoundingClientRect().top}px`;
            agTimelineLine.style.bottom = `${agTimeline.getBoundingClientRect().top + agTimeline.offsetHeight - lastPointTop}px`;
        }

        if (f !== agPosY) {
            f = agPosY;
            fnUpdateProgress();
        }
    }

    function fnUpdateProgress() {
        const agTop = agTimelineItems[agTimelineItems.length - 1].querySelector('.js-timeline-card_point-box').getBoundingClientRect().top + window.scrollY;
        const progressStartTop = agTimelineLineProgress.getBoundingClientRect().top + window.scrollY;
        let n = agPosY - progressStartTop + agOuterHeight / 2;

        if (agTop <= agPosY + agOuterHeight / 2) {
            n = agTop - progressStartTop;
        }

        agTimelineLineProgress.style.height = `${n}px`;

        agTimelineItems.forEach((item) => {
            const agTop = item.querySelector('.js-timeline-card_point-box').getBoundingClientRect().top + window.scrollY;
            if (agTop < agPosY + 0.5 * agOuterHeight) {
                item.classList.add('js-ag-active');
            } else {
                item.classList.remove('js-ag-active');
            }
        });
    }


    function fnUpdateFrame() {
        if (!agFlag) {
            requestAnimationFrame(fnUpdateWindow);
        }
        agFlag = true;
    }
}

// Başarılarımız
function pageOurAchievements() {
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


    window.openModal = function() {
        var modal = document.getElementById("myModal");
        modal.style.display = "flex";
        modal.style.alignItems = "center";
        modal.style.justifyContent = "center";
    }
    
    window.closeModal = function() {
        document.getElementById("myModal").style.display = "none";
    }
    
    var slideIndex = 1;
    
    window.plusSlides = function(n) {
        showSlides(slideIndex += n);
    }
    
    window.currentSlide = function(n) {
        showSlides(slideIndex = n);
    }
    
    window.showSlides = function(n) {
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
    

    showSlides(slideIndex);
}

//S.S.S.
function pageQuestionsAsked() {
    window.selectCategory = 1;
    window.questionsData = [
        {
            "soru": "Danışmanımı seçebiliyor muyum?",
            "hedef": "#staticQuestions1",
            "kategori": [1, 2]
        },
        {
            "soru": "Danışmanın neye göre belirleniyor?",
            "hedef": "#staticQuestions2",
            "kategori": [1, 2]
        },
        {
            "soru": "Ara sınıflar katılabilir mi?",
            "hedef": "#staticQuestions3",
            "kategori": [1, 2]
        },
        {
            "soru": "Psikolojik destek nasıl oluyor?",
            "hedef": "#staticQuestions4",
            "kategori": [1, 2]
        },
        {
            "soru": "Görüşmeler nasıl yapılıyor?",
            "hedef": "#staticQuestions5",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmelerde ne anlatılıyor?",
            "hedef": "#staticQuestions6",
            "kategori": [1, 3]
        },
        {
            "soru": "Ne sıklıkla görüşülüyor?",
            "hedef": "#staticQuestions7",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmeler öncesinde nelere dikkat etmeliyim?",
            "hedef": "#staticQuestions8",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmeler sırasında nelere dikkat etmeliyim?",
            "hedef": "#staticQuestions9",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmeler dışında danışmanıma nasıl ulaşabilirim?",
            "hedef": "#staticQuestions10",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmeler ne kadar sürüyor?",
            "hedef": "#staticQuestions11",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmemi nasıl erteleyebilirim?",
            "hedef": "#staticQuestions12",
            "kategori": [1, 3]
        },
        {
            "soru": "Görüşmelere katılmazsam ne olur?",
            "hedef": "#staticQuestions13",
            "kategori": [1, 3]
        },
        {
            "soru": "Nasıl plan yapılıyor?",
            "hedef": "#staticQuestions14",
            "kategori": [1, 4]
        },
        {
            "soru": "Planımı nasıl takip edebilirim?",
            "hedef": "#staticQuestions15",
            "kategori": [1, 4]
        },
        {
            "soru": "Planımı her gün doldurmalı mıyım?",
            "hedef": "#staticQuestions16",
            "kategori": [1, 4]
        },
        {
            "soru": "Planımı nasıl yönetebilirim?",
            "hedef": "#staticQuestions17",
            "kategori": [1, 4]
        },
        {
            "soru": "Yapay Zeka Destekli Akıllı Plan nedir?",
            "hedef": "#staticQuestions18",
            "kategori": [1, 4]
        },
        {
            "soru": "Analizlerimi nasıl değerlendiririm?",
            "hedef": "#staticQuestions19",
            "kategori": [1]
        },
        {
            "soru": "Neden Rehberim Sensin’ e başlamalıyım?",
            "hedef": "#staticQuestions20",
            "kategori": [1, 5]
        },
        {
            "soru": "Sınava az kaldı Rehberim Sensin işe yarar mı?",
            "hedef": "#staticQuestions21",
            "kategori": [1, 5]
        },
        {
            "soru": "Rehberim Sensin gerçekten yararlı mı?",
            "hedef": "#staticQuestions22",
            "kategori": [1, 5]
        },
        {
            "soru": "Kursla birlikte Rehberim Sensin’den faydalanabilir miyim?",
            "hedef": "#staticQuestions23",
            "kategori": [1, 5]
        },
        {
            "soru": "Kurs mu, Rehberim Sensin mi?",
            "hedef": "#staticQuestions24",
            "kategori": [1, 5]
        },
        {
            "soru": "Sadece Rehberim Sensin’ den ilerlemek yeterli olur mu?",
            "hedef": "#staticQuestions25",
            "kategori": [1, 5]
        },
        {
            "soru": "Aldığım danışmanlık hizmetiyle ilgili herhangi bir sorun yaşarsam ne yapmalıyım?",
            "hedef": "#staticQuestions26",
            "kategori": [1, 5]
        },
        {
            "soru": "Ücretler ne kadar?",
            "hedef": "#staticQuestions27",
            "kategori": [1, 6]
        },
        {
            "soru": "Danışmanların ücretleri farklı mı?",
            "hedef": "#staticQuestions28",
            "kategori": [1, 6]
        },
        {
            "soru": "Ödemeler nasıl oluyor?",
            "hedef": "#staticQuestions29",
            "kategori": [1, 6]
        },
        {
            "soru": "Ödemeyi geciktirirsem ne olur?",
            "hedef": "#staticQuestions30",
            "kategori": [1, 6]
        },
        {
            "soru": "Nasıl danışman olabilirim?",
            "hedef": "#staticQuestions31",
            "kategori": [1, 7]
        },
        {
            "soru": "Danışman olmak için kimler başvuru yapabilir?",
            "hedef": "#staticQuestions32",
            "kategori": [1, 7]
        },
        {
            "soru": "Rehberim Sensin Danışmanlarının farkı nedir?",
            "hedef": "#staticQuestions33",
            "kategori": [1, 7]
        },
    ];
    window.initializeSearchInput = function() {
        try {
            const searchInput = document.getElementById("searchInput");
            if (searchInput) {
                searchInput.addEventListener("input", createAndFilterCards);
                createAndFilterCards(); // Load initially
            }
        } catch (error) {
            console.log(error);
        }
    }
    window.createAndFilterCards = function() {
        const searchInput = document.getElementById("searchInput").value.toLowerCase();
        const questionsContainer = document.getElementById("questionsContainer");
        questionsContainer.innerHTML = '';
    
        questionsData.forEach(question => {
            if (question.kategori.includes(selectCategory) && question.soru.toLowerCase().includes(searchInput)) {
                questionsContainer.innerHTML += `
                        <div class="col-lg-2">
                            <div class="card">
                                <a href="javascript:void(0)" data-bs-toggle="modal" data-bs-target="${question.hedef}">
                                    <p>${question.soru}</p>
                                </a>
                            </div>
                        </div>
                    `;
            }
        });
    }    
    initializeSearchInput();
}

function loadInfosetChat() {
    var t = window;
    if ('function' !== typeof t.InfosetChat) {
        var n = document,
            e = function() {
                e.c(arguments)
            };
        e.q = [], e.c = function(t) {
            e.q.push(t)
        }, t.InfosetChat = e;
        var a = function() {
            var t = n.createElement('script');
            t.type = 'text/javascript', t.async = !0, t.src = 'https://cdn.infoset.app/chat/icw.js';
            var e = n.getElementsByTagName('script')[0];
            e.parentNode.insertBefore(t, e)
        };
        t.attachEvent ? t.attachEvent('onload', a) : t.addEventListener('load', a, !1);

        // InfosetChat başlatma işlemi
        InfosetChat('boot', {widget: {apiKey: 'OTsiVmYYaAUi0TCo4xBSgXCMkG5JjBYlYNkkfHWV'}});
    }
}

function initializeHelper() {
    try {
        if (helper) {
            helper.initialize(index => {
                if (index === 0) {
                }
            });
        }
    } catch (e) {
        console.log(e.message);
    }
}

function initializeMobileMenu() {
    /*try {
        const hamburger = document.querySelector(".hamburger");
        const hamburgerMobil = document.querySelector(".hamburger-mobil");
        const navMenu = document.querySelector(".nav-menu");

        const mobileMenu = () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
            hamburgerMobil.classList.toggle("active");
        };
		if(hamburger) {
			hamburger.addEventListener("click", mobileMenu);
		}
        if(hamburgerMobil) {
			hamburgerMobil.addEventListener("click", mobileMenu);
		}
    } catch (error) {
        console.log(error);
    }*/
  try {
        const hamburger = document.querySelector(".hamburger"),
            overlay = document.getElementById("overlay"),
            navbar = document.querySelector(".nav-menu");

        let isOpen = false; // Menü açık mı?

        // Menüyü kapatma fonksiyonu
        function closeMenu() {
            hamburger.classList.remove("active"); // Hamburger düğmesinden 'active' sınıfını kaldır
            navbar.classList.remove("active");    // Navbar'dan 'active' sınıfını kaldır
            overlay.style.display = "none";       // Overlay'i gizle
            isOpen = false;                       // Menü kapalı
        }

        // Hamburger düğmesine tıklama olayı
		hamburger.addEventListener("click", function () {
			if (isOpen) {
				closeMenu(); // Menü açıksa kapat
			} else {
				hamburger.classList.add("active"); // Hamburger düğmesine 'active' sınıfı ekle
				navbar.classList.add("active");    // Navbar'a 'active' sınıfı ekle
				overlay.style.display = "block";   // Overlay'i görünür yap
				isOpen = true;                     // Menü açık
			}
		});
        
		// Overlay'e tıklama olayı
		overlay.addEventListener("click", closeMenu);
    } catch (error) {
        console.log(error);
    }
}

//HESAPLAMALAR

//Ales Hesaplama
function pageScoreCalculationAles() {
	const accordionShowHide = function(sender) {
		const l = document.querySelectorAll(".accordion-collapse");
		let activeIndex = -1;
		for (let i = 0; i < l.length; i++) {
			const el = l[i];
			if(el == sender.closest(".accordion-collapse")) {
				activeIndex = i + 1;
			}
			if (activeIndex == i)  {
				el.classList.add("show");
			}
			else {
				el.classList.remove("show");
			}
		}
	}
	document.querySelectorAll(".btn-continue").forEach(function(el) {
		el.addEventListener("click", function(){ 
			accordionShowHide(el); 
		});
	});
    const netKatSayi = 0.25;
        function IsNumeric(v) {
            let t = typeof v;
            return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
        }
        function CNumber(v) {
            const def = 0;
            try {
                if (!v || v.toString() == "") {
                    return def;
                }
                else if (!IsNumeric(v)) {
                    return def;
                }
                else {
                    return parseInt(v, 10);
                }
            } catch (e) {}
            return def;
        }
        function PNumber(v) {
            return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
        }
        function NetNumber(v) {
            return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
        }
    // ALES ALANI +
        function calculateAles() {
            const data = {
                //Sözel Yetenek
                verbalAbilityTrue : CNumber(document.getElementById("verbalAbilityTrue").value),
                verbalAbilityFalse : CNumber(document.getElementById("verbalAbilityFalse").value),
                //Sayısal Yetenek
                numericalAbilityTrue : CNumber(document.getElementById("numericalAbilityTrue").value),
                numericalAbilityFalse : CNumber(document.getElementById("numericalAbilityFalse").value), 
            };
            const result = {
                verbalPoints: 0,
                numericalPoints: 0,  
                equalWeightPoints: 0,

                verbalAbilityNet: 0,
                numericalAbilityNet: 0,
            };

            result.verbalAbilityNet =  (data.verbalAbilityTrue - (data.verbalAbilityFalse * netKatSayi));
            result.numericalAbilityNet =  (data.numericalAbilityTrue - (data.numericalAbilityFalse * netKatSayi));

            result.verbalPoints = result.verbalAbilityNet * 1.086660308 + 33.42106154 + result.numericalAbilityNet * 0.2449184615;
            result.numericalPoints = result.verbalAbilityNet * 0.4253347692 + 35.59395385 + result.numericalAbilityNet * 0.8627861538;
            result.equalWeightPoints  = result.verbalAbilityNet * 0.7653421538 + 35.85793077 + result.numericalAbilityNet * 0.5174992308;

            document.getElementById("verbalPoints").textContent  = PNumber(result.verbalPoints);
            document.getElementById("numericalPoints").textContent  = PNumber(result.numericalPoints);
            document.getElementById("equalWeightPoints").textContent  = PNumber(result.equalWeightPoints); 
            document.getElementById("verbalAbilityNet").textContent  = NetNumber(result.verbalAbilityNet); 
            document.getElementById("numericalAbilityNet").textContent  = NetNumber(result.numericalAbilityNet); 

            
            const calcArea = document.getElementById("calc-area");
            const calcResult = document.getElementById("calc-result");
            const aside = document.getElementById("aside");
        
            if (calcArea.classList.contains('hidden')) {
                calcResult.classList.remove('hidden');
                calcResult.classList.add('hidden');
                aside.classList.remove('hidden');
                aside.classList.add('hidden');
            } else {
                calcArea.classList.add('hidden');
                calcResult.classList.remove('hidden');
                aside.classList.remove('hidden');
            }
        }
}

//TYT Hesaplama
function pageScoreCalculationTyt() {
	const accordionShowHide = function(sender) {
		const l = document.querySelectorAll(".accordion-collapse");
		let activeIndex = -1;
		for (let i = 0; i < l.length; i++) {
			const el = l[i];
			if(el == sender.closest(".accordion-collapse")) {
				activeIndex = i + 1;
			}
			if (activeIndex == i)  {
				el.classList.add("show");
			}
			else {
				el.classList.remove("show");
			}
		}
	}
	document.querySelectorAll(".btn-continue").forEach(function(el) {
		el.addEventListener("click", function(){ 
			accordionShowHide(el); 
		});
	});
    const netKatSayi = 0.25;
        function IsNumeric(v) {
            let t = typeof v;
            return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
        }
        function CNumber(v) {
            const def = 0;
            try {
                if (!v || v.toString() == "") {
                    return def;
                }
                else if (!IsNumeric(v)) {
                    return def;
                }
                else {
                    return parseInt(v, 10);
                }
            } catch (e) {}
            return def;
        }
        function PNumber(v) {
            return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
        }
        function NetNumber(v) {
            return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
        }

    // TYT ALANI +
    function calculateTyt() {
        const data = {
            diploma : CNumber(document.getElementById("diplomaPoints").value),
            diplomaDurum: document.getElementById("settled").checked, // bu durum sayesinde puan düşürür
            turkishTrue : CNumber(document.getElementById("turkishTrue").value),
            turkishFalse : CNumber(document.getElementById("turkishFalse").value),
            socialTrue : CNumber(document.getElementById("socialTrue").value),
            socialFalse : CNumber(document.getElementById("socialFalse").value),
            mathTrue : CNumber(document.getElementById("mathTrue").value),
            mathFalse : CNumber(document.getElementById("mathFalse").value),
            scienceTrue : CNumber(document.getElementById("scienceTrue").value),
            scienceFalse : CNumber(document.getElementById("scienceFalse").value),    
        };

        const diploma_puan = data.diploma * (data.diplomaDurum ? 0.3 : 0.6);

        const result = {
            rawPoints: 0.00,
            placementPoints: 0.00,  
            turkishNet: 0.00,
            socialNet: 0.00,
            basicMathNet: 0.00,
            scienceNet: 0.00,
        };
        result.rawPoints =  100 + (
            (data.turkishTrue * 3.30 - (data.turkishFalse * netKatSayi) * 3.30) +
            (data.mathTrue * 3.30 - (data.mathFalse * netKatSayi) * 3.30) +
            (data.socialTrue * 3.40 - (data.socialFalse * netKatSayi) * 3.40) +
            (data.scienceTrue * 3.40 - (data.scienceFalse * netKatSayi) * 3.40)
        );
        result.placementPoints =  diploma_puan + result.rawPoints;

        result.turkishNet =  (data.turkishTrue - (data.turkishFalse * netKatSayi));
        result.basicMathNet =  (data.mathTrue - (data.mathFalse * netKatSayi));
        result.socialNet =  (data.socialTrue - (data.socialFalse * netKatSayi));
        result.scienceNet =  (data.scienceTrue - (data.scienceFalse * netKatSayi));
    
        document.getElementById("rawPoints").textContent  = PNumber(result.rawPoints);
        document.getElementById("placementPoints").textContent  = PNumber(result.placementPoints);
        document.getElementById("turkishNet").textContent  = NetNumber(result.turkishNet); 
        document.getElementById("socialNet").textContent  = NetNumber(result.socialNet); 
        document.getElementById("basicMathNet").textContent  = NetNumber(result.basicMathNet); 
        document.getElementById("scienceNet").textContent  = NetNumber(result.scienceNet); 

        const calcArea = document.getElementById("calc-area");
        const calcResult = document.getElementById("calc-result");
        const aside = document.getElementById("aside");
    
        if (calcArea.classList.contains('hidden')) {
            calcResult.classList.remove('hidden');
            calcResult.classList.add('hidden');
            aside.classList.remove('hidden');
            aside.classList.add('hidden');
        } else {
            calcArea.classList.add('hidden');
            calcResult.classList.remove('hidden');
            aside.classList.remove('hidden');
        }
    }
}

//AYT Hesaplama
function pageScoreCalculationAyt() {
    const accordionShowHide = function(sender) {
        const l = document.querySelectorAll(".accordion-collapse");
        let activeIndex = -1;
        for (let i = 0; i < l.length; i++) {
            const el = l[i];
            if(el == sender.closest(".accordion-collapse")) {
                activeIndex = i + 1;
            }
            if (activeIndex == i)  {
                el.classList.add("show");
            }
            else {
                el.classList.remove("show");
            }
        }
    }
    document.querySelectorAll(".btn-continue").forEach(function(el) {
        el.addEventListener("click", function(){ 
            accordionShowHide(el); 
        });
    });
  
    const netKatSayi = 0.25;

    function IsNumeric(v) {
        let t = typeof v;
        return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
    }
    function CNumber(v) {
        const def = 0;
        try {
            if (!v || v.toString() == "") {
                return def;
            }
            else if (!IsNumeric(v)) {
                return def;
            }
            else {
                return parseInt(v, 10);
            }
        } catch (e) {}
        return def;
    }
    function PNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
    function NetNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
    }

    // AYT ALANI +
    function calculateAyt() {
        // AYT İçin TYT Bilgisi de lazım
        const data = {
            diploma : CNumber(document.getElementById("diplomaPoints").value),
            diplomaDurum: document.getElementById("settled").checked, // bu durum sayesinde puan düşürür
            turkishTrue : CNumber(document.getElementById("turkishTrue").value),
            turkishFalse : CNumber(document.getElementById("turkishFalse").value),
            socialTrue : CNumber(document.getElementById("socialTrue").value),
            socialFalse : CNumber(document.getElementById("socialFalse").value),
            mathTrue : CNumber(document.getElementById("mathTrue").value),
            mathFalse : CNumber(document.getElementById("mathFalse").value),
            scienceTrue : CNumber(document.getElementById("scienceTrue").value),
            scienceFalse : CNumber(document.getElementById("scienceFalse").value),
            //Edebiyat
            literatureTrue : CNumber(document.getElementById("literatureTrue").value),
            literatureFalse : CNumber(document.getElementById("literatureFalse").value),
            //Tarih 1
            history1True : CNumber(document.getElementById("history1True").value),
            history1False : CNumber(document.getElementById("history1False").value),
            //Coğrafya 1
            geography1True : CNumber(document.getElementById("geography1True").value),
            geography1False : CNumber(document.getElementById("geography1False").value),
            //Tarih 2
            history2True : CNumber(document.getElementById("history2True").value),
            history2False : CNumber(document.getElementById("history2False").value),
            //Coğrafya 2
            geography2True : CNumber(document.getElementById("geography2True").value),
            geography2False : CNumber(document.getElementById("geography2False").value),
            //Felsefe
            philosophyTrue : CNumber(document.getElementById("philosophyTrue").value),
            philosophyFalse : CNumber(document.getElementById("philosophyFalse").value),
            //Din Kültürü
            religionCultureTrue : CNumber(document.getElementById("religionCultureTrue").value),
            religionCultureFalse : CNumber(document.getElementById("religionCultureFalse").value),
            math2True : CNumber(document.getElementById("math2True").value),
            math2False : CNumber(document.getElementById("math2False").value),
            //Fizik
            physicalTrue : CNumber(document.getElementById("physicalTrue").value),
            physicalFalse : CNumber(document.getElementById("physicalFalse").value),
            //Kimya
            chemicalTrue : CNumber(document.getElementById("chemicalTrue").value),
            chemicalFalse : CNumber(document.getElementById("chemicalFalse").value),
            //Biyoloji
            biologyTrue : CNumber(document.getElementById("biologyTrue").value),
            biologyFalse : CNumber(document.getElementById("biologyFalse").value),
            //Yabancı Dil
            languageTrue : CNumber(document.getElementById("languageTrue").value),
            languageFalse : CNumber(document.getElementById("languageFalse").value),
        };

        const taban_puan = 100;
        const carpan = {   
            temel_matematik: 3.3,
            turkce: 3.3,
            sosyal_bilimler: 3.4,
            fen_bilimleri: 3.4,
                    
            literature: 3,
            history1: 2.8,
            geography1: 3.3333333333333334,
            history2: 2.909090909090909,
            geography2: 2.909090909090909,
            philosophy: 3,
            religionCulture: 3.3333333333333334,
            math: 3,
            physical: 2.857142857142857,
            chemical: 3.076923076923077,
            biology: 3.076923076923077,
            language: 3,
        };

        const diploma_puan = data.diploma * (data.diplomaDurum ? 0.3 : 0.6);
        
        // sonuçların değişkeni
        const result = {
            rawPoints: 0.00,
            placementPoints: 0.00,  
            numericalRawPoints: 0.00,
            numericalPlacementPoints: 0.00,
            equalWeightRawPoints: 0.00,
            equalWeightPlacementPoints: 0.00,
            verbalRawPoints: 0.00,
            verbalPlacementPoints: 0.00,
            languageRawPoints: 0.00,
            languagePlacementPoints: 0.00,
            turkishNet: 0.00,
            socialNet: 0.00,
            basicMathNet: 0.00,
            scienceNet: 0.00,
            literatureNet: 0.00,
            history1Net: 0.00,
            geography1Net: 0.00,
            history2Net: 0.00,
            geography2Net: 0.00,
            philosophyNet: 0.00,
            religionCultureNet: 0.00,
            mathNet: 0.00,
            physicalNet: 0.00,
            chemicalNet: 0.00,
            biologyNet: 0.00,
            languageNet: 0.00,
        };
      
        // Netleri bul
        result.turkishNet =  (data.turkishTrue - (data.turkishFalse * netKatSayi));
        result.socialNet =  (data.socialTrue - (data.socialFalse * netKatSayi));
        result.basicMathNet =  (data.mathTrue - (data.mathFalse * netKatSayi));
        result.scienceNet =  (data.scienceTrue - (data.scienceFalse * netKatSayi));
        result.literatureNet =  (data.literatureTrue - (data.literatureFalse * netKatSayi));
        result.history1Net =  (data.history1True - (data.history1False * netKatSayi));
        result.geography1Net =  (data.geography1True - (data.geography1False * netKatSayi));
        result.history2Net =  (data.history2True - (data.history2False * netKatSayi));
        result.geography2Net =  (data.geography2True - (data.geography2False * netKatSayi));
        result.philosophyNet =  (data.philosophyTrue - (data.philosophyFalse * netKatSayi));
        result.religionCultureNet =  (data.religionCultureTrue - (data.religionCultureFalse * netKatSayi));
        result.mathNet =  (data.math2True - (data.math2False * netKatSayi));
        result.physicalNet =  (data.physicalTrue - (data.physicalFalse * netKatSayi));
        result.chemicalNet =  (data.chemicalTrue - (data.chemicalFalse * netKatSayi));
        result.biologyNet =  (data.biologyTrue - (data.biologyFalse * netKatSayi));
        result.languageNet =  (data.languageTrue - (data.languageFalse * netKatSayi));
 
        
        result.totalTyt = 0;
        result.totalTyt += (result.basicMathNet * carpan.temel_matematik);
        result.totalTyt += (result.turkishNet * carpan.turkce);
        result.totalTyt += (result.socialNet * carpan.sosyal_bilimler);
        result.totalTyt += (result.scienceNet * carpan.fen_bilimleri);

        //const sayisalAyt = ["math", "physical", "chemical", "biology"];
        result.totalNumerical = 0;
        result.totalNumerical += (result.mathNet * carpan.math);
        result.totalNumerical += (result.physicalNet * carpan.physical);
        result.totalNumerical += (result.chemicalNet * carpan.chemical);
        result.totalNumerical += (result.biologyNet * carpan.biology);

        //const sozelAyt = [ "literature", "history1", "geography1", "history2", "geography2", "philosophy", "religionCulture"];
        result.totalVerbal = 0;
        result.totalVerbal += (result.literatureNet * carpan.literature);
        result.totalVerbal += (result.history1Net * carpan.history1);
        result.totalVerbal += (result.geography1Net * carpan.geography1);
        result.totalVerbal += (result.history2Net * carpan.history2);
        result.totalVerbal += (result.geography2Net * carpan.geography2);
        result.totalVerbal += (result.philosophyNet * carpan.philosophy);
        result.totalVerbal += (result.religionCultureNet * carpan.religionCulture);

        // const eaAyt = ["matematik", "turk_dili", "tarih_1", "cografya_1"];
        //const eaAyt = ["math", "literature", "history1", "geography1"];
        result.totalEA = 0;
        result.totalEA += (result.mathNet * carpan.math);
        result.totalEA += (result.literatureNet * carpan.literature);
        result.totalEA += (result.history1Net * carpan.history1);
        result.totalEA += (result.geography1Net * carpan.geography1);
        
        const yabanciDilAyt = ["language"];
        result.totalLanguage = (result.languageNet * carpan.language);

        result.rawPoints = taban_puan + result.totalTyt;
        result.placementPoints = taban_puan + result.totalTyt + diploma_puan;

        const tytForAyt = result.rawPoints * 0.4;

        result.numericalRawPoints =  tytForAyt + result.totalNumerical + taban_puan * 0.6;
        result.numericalPlacementPoints = result.numericalRawPoints + diploma_puan;

        result.verbalRawPoints = tytForAyt + result.totalVerbal + taban_puan * 0.6;
        result.verbalPlacementPoints = result.verbalRawPoints + diploma_puan;

        result.equalWeightRawPoints = tytForAyt + result.totalEA + taban_puan * 0.6;
        result.equalWeightPlacementPoints = result.equalWeightRawPoints + diploma_puan;


        result.languageRawPoints =  tytForAyt + result.totalLanguage + taban_puan * 0.6;
        result.languagePlacementPoints = result.languageRawPoints + diploma_puan;
 

        document.getElementById("rawPoints").textContent  = PNumber(result.rawPoints);
        document.getElementById("placementPoints").textContent  = PNumber(result.placementPoints);
        document.getElementById("numericalRawPoints").textContent  = PNumber(result.numericalRawPoints); 
        document.getElementById("numericalPlacementPoints").textContent  = PNumber(result.numericalPlacementPoints); 
        document.getElementById("equalWeightRawPoints").textContent  = PNumber(result.equalWeightRawPoints); 
        document.getElementById("equalWeightPlacementPoints").textContent  = PNumber(result.equalWeightPlacementPoints); 
        document.getElementById("verbalRawPoints").textContent  = PNumber(result.verbalRawPoints); 
        document.getElementById("verbalPlacementPoints").textContent  = PNumber(result.verbalPlacementPoints); 
        document.getElementById("languageRawPoints").textContent  = PNumber(result.languageRawPoints); 
        document.getElementById("languagePlacementPoints").textContent  = PNumber(result.languagePlacementPoints); 
        document.getElementById("turkishNet").textContent  = NetNumber(result.turkishNet); 
        document.getElementById("socialNet").textContent  = NetNumber(result.socialNet); 
        document.getElementById("basicMathNet").textContent  = NetNumber(result.basicMathNet); 
        document.getElementById("scienceNet").textContent  = NetNumber(result.scienceNet); 
        document.getElementById("literatureNet").textContent  = NetNumber(result.literatureNet); 
        document.getElementById("history1Net").textContent  = NetNumber(result.history1Net); 
        document.getElementById("geography1Net").textContent  = NetNumber(result.geography1Net); 
        document.getElementById("history2Net").textContent  = NetNumber(result.history2Net); 
        document.getElementById("geography2Net").textContent  = NetNumber(result.geography2Net); 
        document.getElementById("philosophyNet").textContent  = NetNumber(result.philosophyNet); 
        document.getElementById("religionCultureNet").textContent  = NetNumber(result.religionCultureNet); 
        document.getElementById("mathNet").textContent  = NetNumber(result.mathNet); 
        document.getElementById("physicalNet").textContent  = NetNumber(result.physicalNet); 
        document.getElementById("chemicalNet").textContent  = NetNumber(result.chemicalNet); 
        document.getElementById("biologyNet").textContent  = NetNumber(result.biologyNet); 
        document.getElementById("languageNet").textContent  = NetNumber(result.languageNet); 

        const calcArea = document.getElementById("calc-area");
        const calcResult = document.getElementById("calc-result");
        const aside = document.getElementById("aside");
    
        if (calcArea.classList.contains('hidden')) {
            calcResult.classList.remove('hidden');
            calcResult.classList.add('hidden');
            aside.classList.remove('hidden');
            aside.classList.add('hidden');
        } else {
            calcArea.classList.add('hidden');
            calcResult.classList.remove('hidden');
            aside.classList.remove('hidden');
        }
    }
}

//LGS Hesaplama
function pageScoreCalculationLgs() {
	const accordionShowHide = function(sender) {
		const l = document.querySelectorAll(".accordion-collapse");
		let activeIndex = -1;
		for (let i = 0; i < l.length; i++) {
			const el = l[i];
			if(el == sender.closest(".accordion-collapse")) {
				activeIndex = i + 1;
			}
			if (activeIndex == i)  {
				el.classList.add("show");
			}
			else {
				el.classList.remove("show");
			}
		}
	}
	document.querySelectorAll(".btn-continue").forEach(function(el) {
		el.addEventListener("click", function(){ 
			accordionShowHide(el); 
		});
	});
  
    const netKatSayi = 0.25;

    function IsNumeric(v) {
        let t = typeof v;
        return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
    }
    function CNumber(v) {
        const def = 0;
        try {
            if (!v || v.toString() == "") {
                return def;
            }
            else if (!IsNumeric(v)) {
                return def;
            }
            else {
                return parseInt(v, 10);
            }
        } catch (e) {}
        return def;
    }
    function PNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
    function NetNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
    }

    // LGS ALANI +
    function calculateLgs() {
        const data = {
            turkishTrue : CNumber(document.getElementById("turkishTrue").value),
            turkishFalse : CNumber(document.getElementById("turkishFalse").value),
            inkilapTrue : CNumber(document.getElementById("inkilapTrue").value),
            inkilapFalse : CNumber(document.getElementById("inkilapFalse").value),


            religionCultureTrue : CNumber(document.getElementById("religionCultureTrue").value),
            religionCultureFalse : CNumber(document.getElementById("religionCultureFalse").value),
            languageTrue : CNumber(document.getElementById("languageTrue").value),
            languageFalse : CNumber(document.getElementById("languageFalse").value),
            mathTrue : CNumber(document.getElementById("mathTrue").value),
            mathFalse : CNumber(document.getElementById("mathFalse").value),
            scienceTrue : CNumber(document.getElementById("scienceTrue").value),
            scienceFalse : CNumber(document.getElementById("scienceFalse").value),
        };
        
        const result = {
            lgsPuan: 0.00,
            turkceNet: 0.00,
            inkilapNet: 0.00,
            dinKulturuNet: 0.00,
            yabanciDilNet: 0.00,
            matNet: 0.00,
            fenTekNet: 0.00,

            turkcePuan: 0.00,
            inkilapPuan: 0.00,
            dinKulturuPuan: 0.00,
            yabanciDilPuan: 0.00,
            matPuan: 0.00,
            fenTekPuan: 0.00,
        };

        result.turkceNet =  (data.turkishTrue - (data.turkishFalse * 0.33));
        result.inkilapNet =  (data.inkilapTrue - (data.inkilapFalse * 0.33));
        result.dinKulturuNet =  (data.religionCultureTrue - (data.religionCultureFalse * 0.33));
        result.yabanciDilNet =  (data.languageTrue - (data.languageFalse * 0.33));
        result.matNet =  (data.mathTrue - (data.mathFalse * 0.33));
        result.fenTekNet =  (data.scienceTrue - (data.scienceFalse * 0.33));

        result.turkcePuan = (((result.turkceNet - 7.92) / 5.4022) * 10 + 50) * 4;
        result.inkilapPuan =  (((result.inkilapNet - 3.96) / 2.7011) * 10 + 50) * 1;
        result.dinKulturuPuan =  (((result.dinKulturuNet - 3.28) / 2.587) * 10 + 50) * 1;
        result.yabanciDilPuan = (((result.yabanciDilNet - 3.28) / 2.587) * 10 + 50) * 1;
        result.matPuan = (((result.matNet - 2.68) / 3.657) * 10 + 50) * 4;
        result.fenTekPuan = (((result.fenTekNet - 3.83) / 4.304) * 10 + 50) * 4;

        result.lgsPuan =  100 + 
        (400 * (result.turkcePuan + result.inkilapPuan + result.dinKulturuPuan + result.yabanciDilPuan + result.matPuan + result.fenTekPuan - 379.33))
        / (1253.483 - 379.33);

        document.getElementById("lgsPuan").textContent  = PNumber(result.lgsPuan); 

        document.getElementById("turkceNet").textContent  = NetNumber(result.turkceNet); 
        document.getElementById("inkilapNet").textContent  = NetNumber(result.inkilapNet); 
        document.getElementById("dinKulturuNet").textContent  = NetNumber(result.dinKulturuNet); 
        document.getElementById("yabanciDilNet").textContent  = NetNumber(result.yabanciDilNet); 
        document.getElementById("matNet").textContent  = NetNumber(result.matNet); 
        document.getElementById("fenTekNet").textContent  = NetNumber(result.fenTekNet); 
        
        const calcArea = document.getElementById("calc-area");
        const calcResult = document.getElementById("calc-result");
        const aside = document.getElementById("aside");
    
        if (calcArea.classList.contains('hidden')) {
            calcResult.classList.remove('hidden');
            calcResult.classList.add('hidden');
            aside.classList.remove('hidden');
            aside.classList.add('hidden');
        } else {
            calcArea.classList.add('hidden');
            calcResult.classList.remove('hidden');
            aside.classList.remove('hidden');
        }
    }
}

//DGS Hesaplama
function pageScoreCalculationDgs () {
	const accordionShowHide = function(sender) {
		const l = document.querySelectorAll(".accordion-collapse");
		let activeIndex = -1;
		for (let i = 0; i < l.length; i++) {
			const el = l[i];
			if(el == sender.closest(".accordion-collapse")) {
				activeIndex = i + 1;
			}
			if (activeIndex == i)  {
				el.classList.add("show");
			}
			else {
				el.classList.remove("show");
			}
		}
	}
	document.querySelectorAll(".btn-continue").forEach(function(el) {
		el.addEventListener("click", function(){ 
			accordionShowHide(el); 
		});
	});
    
    const netKatSayi = 0.25;

    function IsNumeric(v) {
        let t = typeof v;
        return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
    }
    function CNumber(v) {
        const def = 0;
        try {
            if (!v || v.toString() == "") {
                return def;
            }
            else if (!IsNumeric(v)) {
                return def;
            }
            else {
                return parseInt(v, 10);
            }
        } catch (e) {}
        return def;
    }
    function PNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
    function NetNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
    }
  
    // DGS ALANI +
    function calculateDgs() {
        const data = {
            diploma : CNumber(document.getElementById("diplomaPoints").value),
            diplomaDurum: document.getElementById("settled").checked, // bu durum sayesinde puan düşürür
            //Sözel Yetenek
            verbalAbilityTrue : CNumber(document.getElementById("verbalAbilityTrue").value),
            verbalAbilityFalse : CNumber(document.getElementById("verbalAbilityFalse").value),
            //Sayısal Yetenek
            numericalAbilityTrue : CNumber(document.getElementById("numericalAbilityTrue").value),
            numericalAbilityFalse : CNumber(document.getElementById("numericalAbilityFalse").value),
        };

        const diploma_puan = data.diploma * (data.diplomaDurum ? 0.45 : 0.6);
        
        const result = {
            
            verbalPoints: 0.00,
            numericalPoints: 0.00,  
            equalWeightPoints: 0.00,
            verbalAbilityNet: 0.00,
            numericalAbilityNet: 0.00,
        };

        result.verbalAbilityNet =  (data.verbalAbilityTrue - (data.verbalAbilityFalse * netKatSayi));
        result.numericalAbilityNet =  (data.numericalAbilityTrue - (data.numericalAbilityFalse * netKatSayi));

        // Sözel Puan
        // result.verbalPoints = (data.verbalAbilityNet * 3.91) + (data.numericalAbilityNet * .584) + 127.703 + (data.diploma * 0.60);
        result.verbalPoints =  result.verbalAbilityNet * 2.55443 + result.numericalAbilityNet * 0.5239691667 + diploma_puan + 126.59568;

        // Sayısal Puan
        // result.numericalPoints = (data.verbalAbilityNet * .618) + (data.numericalAbilityNet * 2.905) + 127.703 + (data.diploma * 0.60);
        result.numericalPoints =   result.verbalAbilityNet * 0.51088 +  result.numericalAbilityNet * 2.619845833 + diploma_puan + 144.15323;

        // Eşit Ağırlık Puan
        result.equalWeightPoints =  result.verbalAbilityNet * 1.53266 + result.numericalAbilityNet * 1.5719075 + diploma_puan + 135.37417,
        // result.equalWeightPoints = (data.verbalAbilityNet * 1.855) + (data.numericalAbilityNet * 1.747) + 136.564 + (data.diploma * 0.60);
    
        document.getElementById("verbalPoints").textContent  = PNumber(result.verbalPoints);
        document.getElementById("numericalPoints").textContent  = PNumber(result.numericalPoints);
        document.getElementById("equalWeightPoints").textContent  = PNumber(result.equalWeightPoints); 
        document.getElementById("verbalAbilityNet").textContent  = NetNumber(result.verbalAbilityNet); 
        document.getElementById("numericalAbilityNet").textContent  = NetNumber(result.numericalAbilityNet); 
        // Sonuç sayfasına aktar

        const calcArea = document.getElementById("calc-area");
        const calcResult = document.getElementById("calc-result");
        const aside = document.getElementById("aside");
    
        if (calcArea.classList.contains('hidden')) {
            calcResult.classList.remove('hidden');
            calcResult.classList.add('hidden');
            aside.classList.remove('hidden');
            aside.classList.add('hidden');
        } else {
            calcArea.classList.add('hidden');
            calcResult.classList.remove('hidden');
            aside.classList.remove('hidden');
        }
    }
}

//KPSS Hesaplama
function pageScoreCalculationKpss () {
	const accordionShowHide = function(sender) {
		const l = document.querySelectorAll(".accordion-collapse");
		let activeIndex = -1;
		for (let i = 0; i < l.length; i++) {
			const el = l[i];
			if(el == sender.closest(".accordion-collapse")) {
				activeIndex = i + 1;
			}
			if (activeIndex == i)  {
				el.classList.add("show");
			}
			else {
				el.classList.remove("show");
			}
		}
	}
	document.querySelectorAll(".btn-continue").forEach(function(el) {
		el.addEventListener("click", function(){ 
			accordionShowHide(el); 
		});
	});
  
    const netKatSayi = 0.25;

    function IsNumeric(v) {
        let t = typeof v;
        return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
    }
    function CNumber(v) {
        const def = 0;
        try {
            if (!v || v.toString() == "") {
                return def;
            }
            else if (!IsNumeric(v)) {
                return def;
            }
            else {
                return parseInt(v, 10);
            }
        } catch (e) {}
        return def;
    }
    function PNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
    function NetNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
    }

    // KPSS ALANI +
    function calculateKpss() {
        const data = {
            //Genel Yetenek
            generalAbilityTrue : CNumber(document.getElementById("generalAbilityTrue").value),
            generalAbilityFalse : CNumber(document.getElementById("generalAbilityFalse").value),
            //Genel Kültür
            generalCultureTrue : CNumber(document.getElementById("generalCultureTrue").value),
            generalCultureFalse : CNumber(document.getElementById("generalCultureFalse").value),
            //Eğitim Bilimleri
            educationalScienceTrue : CNumber(document.getElementById("educationalScienceTrue").value),
            educationalScienceFalse : CNumber(document.getElementById("educationalScienceFalse").value),
            //ÖABT
            oabtTrue : CNumber(document.getElementById("oabtTrue").value),
            oabtFalse : CNumber(document.getElementById("oabtFalse").value),

        };

        const result = {
            p10Points: 0.00,
            p3Points: 0.00,  
            p121Points: 0.00,
            p93Points: 0.00,
            p94Points: 0.00,

            generalAbilityNet: 0.00,
            generalCultureNet: 0.00,
            educationalScienceNet: 0.00,
            oabtNet: 0.00,
        };

        result.generalAbilityNet =  (data.generalAbilityTrue - (data.generalAbilityFalse * netKatSayi));
        result.generalCultureNet =  (data.generalCultureTrue - (data.generalCultureFalse * netKatSayi));
        result.educationalScienceNet =  (data.educationalScienceTrue - (data.educationalScienceFalse * netKatSayi));
        result.oabtNet =  (data.oabtTrue - (data.oabtFalse * netKatSayi));


        result.p10Points = result.generalAbilityNet * 0.4862 + result.generalCultureNet * 0.3622 + result.educationalScienceNet * 0.3314 + 32.068;
        result.p3Points = result.generalAbilityNet * 0.5639 +  result.generalCultureNet * 0.4201 + 45.178;
        result.p121Points = result.generalAbilityNet * 0.1972 + result.generalCultureNet * 0.1469 + result.educationalScienceNet * 0.1344 + result.oabtNet * 0.5962 + 28.696;
        result.p93Points = result.generalAbilityNet * 0.4494 + result.generalCultureNet * 0.3681 + 53.934;
        result.p94Points = result.generalAbilityNet * 0.3223 + result.generalCultureNet * 0.4343 + 56.349;
         

        document.getElementById("p10Points").textContent  = PNumber(result.p10Points);
        document.getElementById("p3Points").textContent  = PNumber(result.p3Points);
        document.getElementById("p121Points").textContent  = PNumber(result.p121Points); 
        document.getElementById("p93Points").textContent  = PNumber(result.p93Points); 
        document.getElementById("p94Points").textContent  = PNumber(result.p94Points);
         
        document.getElementById("generalAbilityNet").textContent  = NetNumber(result.generalAbilityNet); 
        document.getElementById("generalCultureNet").textContent  = NetNumber(result.generalCultureNet); 
        document.getElementById("educationalScienceNet").textContent  = NetNumber(result.educationalScienceNet); 
        document.getElementById("oabtNet").textContent  = NetNumber(result.oabtNet); 

        const calcArea = document.getElementById("calc-area");
        const calcResult = document.getElementById("calc-result");
        const aside = document.getElementById("aside");
    
        if (calcArea.classList.contains('hidden')) {
            calcResult.classList.remove('hidden');
            calcResult.classList.add('hidden');
            aside.classList.remove('hidden');
            aside.classList.add('hidden');
        } else {
            calcArea.classList.add('hidden');
            calcResult.classList.remove('hidden');
            aside.classList.remove('hidden');
        }
    }
}

//YDT Hesaplama
function pageScoreCalculationYdt () {
	const accordionShowHide = function(sender) {
		const l = document.querySelectorAll(".accordion-collapse");
		let activeIndex = -1;
		for (let i = 0; i < l.length; i++) {
			const el = l[i];
			if(el == sender.closest(".accordion-collapse")) {
				activeIndex = i + 1;
			}
			if (activeIndex == i)  {
				el.classList.add("show");
			}
			else {
				el.classList.remove("show");
			}
		}
	}
	document.querySelectorAll(".btn-continue").forEach(function(el) {
		el.addEventListener("click", function(){ 
			accordionShowHide(el); 
		});
	});
  
    const netKatSayi = 0.25;

    function IsNumeric(v) {
        let t = typeof v;
        return ("number" === t || "string" === t) && !isNaN(v - parseFloat(v));
    }
    function CNumber(v) {
        const def = 0;
        try {
            if (!v || v.toString() == "") {
                return def;
            }
            else if (!IsNumeric(v)) {
                return def;
            }
            else {
                return parseInt(v, 10);
            }
        } catch (e) {}
        return def;
    }
    function PNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }
    function NetNumber(v) {
        return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Net';
    }

    function calculateYdt(){
        // YDT İçin TYT Bilgisi de lazım
        const data = {
            diploma : CNumber(document.getElementById("diplomaPoints").value),
            diplomaDurum: document.getElementById("settled").checked, // bu durum sayesinde puan düşürür
            turkishTrue : CNumber(document.getElementById("turkishTrue").value),
            turkishFalse : CNumber(document.getElementById("turkishFalse").value),
            socialTrue : CNumber(document.getElementById("socialTrue").value),
            socialFalse : CNumber(document.getElementById("socialFalse").value),
            mathTrue : CNumber(document.getElementById("mathTrue").value),
            mathFalse : CNumber(document.getElementById("mathFalse").value),
            scienceTrue : CNumber(document.getElementById("scienceTrue").value),
            scienceFalse : CNumber(document.getElementById("scienceFalse").value),
           
            //Yabancı Dil
            languageTrue : CNumber(document.getElementById("languageTrue").value),
            languageFalse : CNumber(document.getElementById("languageFalse").value),
        };

        const taban_puan = 100;
        const carpan = {   
            temel_matematik: 3.3,
            turkce: 3.3,
            sosyal_bilimler: 3.4,
            fen_bilimleri: 3.4,

            language: 3,
        };

        const diploma_puan = data.diploma * (data.diplomaDurum ? 0.3 : 0.6);
        
        // sonuçların değişkeni
        const result = {
            rawPoints: 0.00,
            placementPoints: 0.00,  
            languageRawPoints: 0.00,
            languagePlacementPoints: 0.00,

            turkishNet: 0.00,
            socialNet: 0.00,
            basicMathNet: 0.00,
            scienceNet: 0.00,
            languageNet: 0.00,
        };
      
        // Netleri bul
        result.turkishNet =  (data.turkishTrue - (data.turkishFalse * netKatSayi));
        result.socialNet =  (data.socialTrue - (data.socialFalse * netKatSayi));
        result.basicMathNet =  (data.mathTrue - (data.mathFalse * netKatSayi));
        result.scienceNet =  (data.scienceTrue - (data.scienceFalse * netKatSayi));
        
        result.languageNet =  (data.languageTrue - (data.languageFalse * netKatSayi));
 
        
        result.totalTyt = 0;
        result.totalTyt += (result.basicMathNet * carpan.temel_matematik);
        result.totalTyt += (result.turkishNet * carpan.turkce);
        result.totalTyt += (result.socialNet * carpan.sosyal_bilimler);
        result.totalTyt += (result.scienceNet * carpan.fen_bilimleri);
        
        const yabanciDilAyt = ["language"];
        result.totalLanguage = (result.languageNet * carpan.language);

        result.rawPoints = taban_puan + result.totalTyt;
        result.placementPoints = taban_puan + result.totalTyt + diploma_puan;

        const tytForAyt = result.rawPoints * 0.4;

        result.languageRawPoints =  tytForAyt + result.totalLanguage + taban_puan * 0.6;
        result.languagePlacementPoints = result.languageRawPoints + diploma_puan;
 

        document.getElementById("rawPoints").textContent  = PNumber(result.rawPoints);
        document.getElementById("placementPoints").textContent  = PNumber(result.placementPoints);
        document.getElementById("languageRawPoints").textContent  = PNumber(result.languageRawPoints); 
        document.getElementById("languagePlacementPoints").textContent  = PNumber(result.languagePlacementPoints);

        document.getElementById("turkishNet").textContent  = NetNumber(result.turkishNet); 
        document.getElementById("socialNet").textContent  = NetNumber(result.socialNet); 
        document.getElementById("basicMathNet").textContent  = NetNumber(result.basicMathNet); 
        document.getElementById("scienceNet").textContent  = NetNumber(result.scienceNet); 
        document.getElementById("languageNet").textContent  = NetNumber(result.languageNet); 

        const calcArea = document.getElementById("calc-area");
        const calcResult = document.getElementById("calc-result");
        const aside = document.getElementById("aside");
    
        if (calcArea.classList.contains('hidden')) {
            calcResult.classList.remove('hidden');
            calcResult.classList.add('hidden');
            aside.classList.remove('hidden');
            aside.classList.add('hidden');
        } else {
            calcArea.classList.add('hidden');
            calcResult.classList.remove('hidden');
            aside.classList.remove('hidden');
        }
    }
}

/*function initializeGridSystem() {
    try {
        const masonry = document.querySelector('.js-grid-area');
        const column = document.getElementById('column');
        const gap = document.getElementById('gap');
    } catch (error) {
        console.log(error);
    }
}*/

function initializeFileUpload() {
    try {
        const actualBtn = document.getElementById('actual-btn');
        const fileChosen = document.getElementById('file-chosen');
		if(actualBtn) {
			actualBtn.addEventListener('change', function () {
				fileChosen.textContent = this.files[0].name;
			});	
		}
        
    } catch (error) {
        console.log(error);
    }
}

function initializeSwipers() {	
	if(document.querySelectorAll('.swiper-blog').length > 0) {
		 new Swiper(".swiper-blog", {
			slidesPerView: 4,
			spaceBetween: 40,
			autoplay: { delay: 3000 },
			loop: true,
			pagination: { el: ".swiper-pagination", clickable: false },
			breakpoints: {
				1300: { slidesPerView: 4 },
				992: { slidesPerView: 2 },
				480: { slidesPerView: 1 },
			},
		});
	}
   
	if(document.querySelectorAll('.swiper-progressing').length > 0) {
		new Swiper(".swiper-progressing", {
			slidesPerView: 3,
			spaceBetween: 10,
			autoplay: { delay: 3000 },
			loop: true,
			pagination: { el: ".swiper-pagination", clickable: false },
			breakpoints: {
				992: { slidesPerView: 6 },
				630: { slidesPerView: 5 },
				480: { slidesPerView: 4 },
			},
		});
	}
	if(document.querySelectorAll('.swiper-comments').length > 0) {
		new Swiper(".swiper-comments", {
			slidesPerView: 3,
			spaceBetween: 10,
			autoplay: { delay: 3000 },
			loop: true,
			pagination: { el: ".swiper-pagination", clickable: false },
			breakpoints: {
				1300: { slidesPerView: 3 },
				992: { slidesPerView: 2 },
				480: { slidesPerView: 1 },
			},
		});
	}
}

function initializeStickyHeader() {
    const stickyHeader = () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const navbar = document.getElementById("navbar");
        if (navbar) {
			const height = 1; //navbar.clientHeight;
			if (scrollTop >= height) {
				navbar.classList.add("sticky");
			} else {
				navbar.classList.remove("sticky");
			}
        }
    };

    document.addEventListener("scroll", stickyHeader);
}

function initializePasswordToggle() {
    window.togglePasswordVisibility = (passwordId, eyeId) => {
        const passwordInput = document.getElementById(passwordId);
        const eyeIcon = document.getElementById(eyeId);

        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        eyeIcon.classList.toggle("eye", !isPassword);
        eyeIcon.classList.toggle("close-eye", isPassword);
    };
}

function initializeCodeInputValidation() {
    const inputElements = document.querySelectorAll('input.code-input');

    inputElements.forEach((ele, index) => {
        ele.addEventListener('keydown', e => {
            if (e.key === "Backspace" && ele.value === '') {
                inputElements[Math.max(0, index - 1)].focus();
            }
        });

        ele.addEventListener('input', e => {
            const [first, ...rest] = e.target.value;
            ele.value = first ?? '';

            if (first !== undefined && index < inputElements.length - 1) {
                const nextInput = inputElements[index + 1];
                nextInput.focus();
                nextInput.value = rest.join('');
                nextInput.dispatchEvent(new Event('input'));
            }
        });
    });
}

function initializeSliders() {
    const sliderContainers = document.querySelectorAll('.slider-container');

    sliderContainers.forEach(container => {
        const sliderTrack = container.querySelector('.slider-track');
        const sliderThumb = container.querySelector('.slider-thumb');
        const sliderValue = container.querySelector('.slider-value');

        const dragSlider = e => {
            const sliderRect = sliderTrack.getBoundingClientRect();
            let position = (e.clientX - sliderRect.left) / sliderRect.width;
            position = Math.max(0, Math.min(1, position));

            sliderThumb.style.left = `${position * 100}%`;
            sliderValue.style.left = `${position * 100}%`;

            const minValue = parseFloat(container.getAttribute('data-min')) || 0;
            const maxValue = parseFloat(container.getAttribute('data-max')) || 100;
            const value = Math.round(minValue + (maxValue - minValue) * position);
            sliderValue.textContent = value;
            container.value = value;

            return value;
        };

        const stopDragging = () => {
            document.removeEventListener('mousemove', dragSlider);
            document.removeEventListener('mouseup', stopDragging);
        };

        sliderThumb.addEventListener('mousedown', () => {
            document.addEventListener('mousemove', dragSlider);
            document.addEventListener('mouseup', stopDragging);
        });
    });
}

function sendMessage() {
    const text = document.querySelector('.wp-box-chat-send-input input').value;
    window.open(`https://api.whatsapp.com/send?phone=905545379725&text=${encodeURIComponent(text)}`, '_blank');
}

function BodyZoom() {
	const width = document.body.clientWidth * parseFloat(document.body.style.zoom);
	if (width < 1560) {
		document.body.style.zoom = (width / 1560);
		//console.log(width + ' - ' + document.body.style.zoom + ' - ' + (width / 1360));
	}
	else {
		document.body.style.zoom = 1;
		//console.log(width + ' - ' + document.body.style.zoom + ' - ' + (width / 1360));
	}
}

// Modal 
function openContent(index) {
	try {

		//document.querySelector('[data-page="' + beforeIndex  + '"]').style.display = 'none';

		var list = document.querySelectorAll('[data-page]');
		for (let i = 0; i < list.length; i++) {
			list[i].style.display = 'none';
		}
		var page = document.querySelector('[data-page="' + index + '"]');
		if (page) { // İlgili nesne var mı
			page.style.display = 'flex';
			// page.style.overflow = 'hidden';
		};
		//beforeIndex = index;
	}
	catch (error) {
		console.log(error);
	}
}

//Hesaplama sayfaları devam et butonu

function jump(next){ 
  const h = next.closest(".accordion-item").nextElementSibling;
  if(h) {
    window.scrollTo(0, h.offsetTop - 150);
  } 
}