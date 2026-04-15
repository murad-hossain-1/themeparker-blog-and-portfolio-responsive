(function ($) {
    "use strict";
    var themeparker = {
        initialize: function () {
            this.event();
            this.navbarSticky();
            this.stickySidebar();
            this.fixedFooter();
            this.toTop();
            this.toggleSideMenu();
            this.datePicker();
            this.gallery();
            this.featuredOwl();
            this.imageSlide();
            this.gridContainerOne();
            this.gridContainerTwo();
            this.youtubeVideo();
            this.popupGallery();
            this.ShuffleFilter();
            this.textRotating();
            this.fbLikeBox();
            this.fullSkinSearch();
        },
        event: function () {
            // ------------------------------------------------------------------------------ //
            // Variable
            // ------------------------------------------------------------------------------ //
            var getNav = $(".navbar");

            // ------------------------------------------------------------------------------ //
            // Navbar Sticky 
            // ------------------------------------------------------------------------------ //
            var navSticky = getNav.hasClass("navbar-sticky");
            if (navSticky) {
                // Wraped navigation
                getNav.wrap("<div class='wrap-sticky'></div>");
            }
        },
        // ------------------------------------------------------------------------------ //
        // Navbar Sticky
        // ------------------------------------------------------------------------------ //
        navbarSticky: function () {
            var getNav = $(".navbar"),
                navSticky = getNav.hasClass("navbar-sticky");

            if (navSticky) {

                // Set Height Navigation
                var getHeight = getNav.height();
                $(".wrap-sticky").height(getHeight);

                // Windown on scroll
                var getOffset = $(".wrap-sticky").offset().top;
                $(window).on("scroll", function () {
                    var scrollTop = $(window).scrollTop();
                    if (scrollTop > getOffset) {
                        getNav.addClass("sticked");
                    } else {
                        getNav.removeClass("sticked");
                    }
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Sticky Sidebar
        // -------------------------------------------------------------------------- //
        stickySidebar: function () {
            if ($('.leftSidebar, .content, .rightSidebar').length) {
                $('.leftSidebar, .content, .rightSidebar').theiaStickySidebar({
                    additionalMarginTop: 30
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Fixed Footer
        // -------------------------------------------------------------------------- //
        fixedFooter: function () {
            $('.footer-fixed').css('height', 'auto');
            var footerHeight = $('.footer-fixed').outerHeight();
            $('body').css('padding-bottom', footerHeight);
            $('.footer-fixed').css('height', footerHeight);
        },
        // -------------------------------------------------------------------------- //
        // Back to top
        // -------------------------------------------------------------------------- //  
        toTop: function () {
            $('body').append('<div id="toTop" class="btn btn-top"><span class="ti-arrow-up"></span></div>');
            $(window).on('scroll', function () {
                if ($(this).scrollTop() !== 0) {
                    $('#toTop').fadeIn();
                } else {
                    $('#toTop').fadeOut();
                }
            });
            $('#toTop').on('click', function () {
                $("html, body").animate({ scrollTop: 0 }, 600);
                return false;
            });
        },
        // -------------------------------------------------------------------------- //
        // Toggle Side Menu
        // -------------------------------------------------------------------------- //  
        toggleSideMenu: function () {
            $(".attr-nav").each(function () {
                $("li.side-menu > a", this).on("click", function (e) {
                    e.preventDefault();
                    $(".side").toggleClass("on");
                    $("body").toggleClass("on-side");
                });
            });
            $(".side .close-side, .side-overlay").on("click", function (e) {
                e.preventDefault();
                $(".side").removeClass("on");
                $("body").removeClass("on-side");
            });
        },
        // -------------------------------------------------------------------------- //
        // Datepicker
        // -------------------------------------------------------------------------- //
        datePicker: function () {
            if ($('#datepicker').length) {
                $('#datepicker').datepicker({
                    todayHighlight: true,
                    templates: {
                        leftArrow: '<i class="ti-angle-left"></i>',
                        rightArrow: '<i class="ti-angle-right"></i>'
                    }
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Datepicker
        // -------------------------------------------------------------------------- //
        gallery: function () {
            if ($('#gallery').length) {
                $("#gallery").unitegallery(); //Gallery
            }
        },
        // -------------------------------------------------------------------------- //
        // Accordion
        // -------------------------------------------------------------------------- //
        featuredOwl: function () {
            if ($('#featured-owl').length) {
                $('#featured-owl').owlCarousel({
                    loop: true,
                    margin: 4,
                    items: 4,
                    dots: false,
                    nav: true,
                    navText: [
                        "<i class='ti-arrow-left'></i>",
                        "<i class='ti-arrow-right'></i>"
                    ],
                    responsive: {
                        0: {
                            items: 1
                        },
                        576: {
                            items: 2
                        },
                        768: {
                            items: 3
                        },
                        992: {
                            items: 4
                        }
                    }
                })
            }
        },
        // -------------------------------------------------------------------------- //
        // Image Slide
        // -------------------------------------------------------------------------- //
        imageSlide: function () {
            if ($('#owl-image-slide').length) {
                $('#owl-image-slide').owlCarousel({
                    loop: true,
                    margin: 4,
                    items: 1,
                    dots: false,
                    nav: true,
                    navText: [
                        "<i class='ti-arrow-left'></i>",
                        "<i class='ti-arrow-right'></i>"
                    ]
                })
            }
        },
        // -------------------------------------------------------------------------- //
        // Grid Container One
        // -------------------------------------------------------------------------- //
        gridContainerOne: function () {
            if ($('.grid-container-one').length) {
                var masonry = new Macy({
                    container: '.grid-container-one',
                    trueOrder: false,
                    waitForImages: false,
                    useOwnImageLoader: false,
                    debug: true,
                    mobileFirst: true,
                    columns: 1,
                    margin: 30,
                    breakAt: {
                        1200: 2,
                        940: 2,
                        520: 2,
                        400: 1
                    }
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Grid Container Two
        // -------------------------------------------------------------------------- //
        gridContainerTwo: function () {
            if ($('.grid-container-two').length) {
                var masonry = new Macy({
                    container: '.grid-container-two',
                    trueOrder: false,
                    waitForImages: false,
                    useOwnImageLoader: false,
                    debug: true,
                    mobileFirst: true,
                    columns: 1,
                    margin: 30,
                    breakAt: {
                        1200: 3,
                        940: 3,
                        520: 2,
                        400: 2
                    }
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Grid Container Two
        // -------------------------------------------------------------------------- //
        youtubeVideo: function () {
            if ($('#featured-media').length) {
                //sticky youtube
                jQuery(function (e) {
                    function s(e) {
                        var s = 1 === e.data,
                            a = 2 === e.data,
                            o = 0 === e.data;
                        s && (i.removeClass("is-paused"), i.toggleClass("is-playing")), a && (i.removeClass("is-playing"), i.toggleClass("is-paused")), o && i.removeClass("is-playing", "is-paused");
                    }
                    var a, o = e(window),
                        t = e("#featured-media"),
                        i = e("#featured-video"),
                        n = t.offset().top,
                        l = Math.floor(n + t.outerHeight() / 2);
                    window.onYouTubeIframeAPIReady = function () {
                        a = new YT.Player("featured-video", {
                            events: {
                                onStateChange: s
                            }
                        });
                    }, o.on("resize", function () {
                        n = t.offset().top, l = Math.floor(n + t.outerHeight() / 2);
                    }).on("scroll", function () {
                        i.toggleClass("is-sticky", o.scrollTop() > l && i.hasClass("is-playing"));
                    });
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Popup Gallery
        // -------------------------------------------------------------------------- //
        popupGallery: function () {
            if ($('.popup-gallery').length) {
                $('.popup-gallery').magnificPopup({
                    delegate: 'a',
                    type: 'image',
                    tLoading: 'Loading image #%curr%...',
                    mainClass: 'mfp-img-mobile',
                    gallery: {
                        enabled: true,
                        navigateByImgClick: true,
                        preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
                    },
                    image: {
                        tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
                        titleSrc: function (item) {
                            return item.el.attr('title') + '<small>by Marsel Van Oosten</small>';
                        }
                    }
                });
            }
        },

        // -------------------------------------------------------------------------- //
        // Filter portfolio
        // -------------------------------------------------------------------------- //
        ShuffleFilter: function () {
            class ShufflePorfolio {
                constructor(element) {
                    this.element = element;
                    this.shuffle = new Shuffle(element, {
                        itemSelector: '.js-shuffle-item',
                        sizer: element.querySelector('.js-shuffle-sizer'),
                    });

                    // Log events.
                    this._activeFilters = [];
                    this.addFilterButtons();
                }

                addFilterButtons() {
                    const options = document.querySelector('.js-filter-options');
                    if (!options) {
                        return;
                    }

                    const filterButtons = Array.from(options.children);
                    const onClick = this._handleFilterClick.bind(this);
                    filterButtons.forEach((button) => {
                        button.addEventListener('click', onClick, false);
                    });
                }

                _handleFilterClick(evt) {
                    const btn = evt.currentTarget;
                    const isActive = btn.classList.contains('active');
                    const btnGroup = btn.getAttribute('data-group');

                    this._removeActiveClassFromChildren(btn.parentNode);

                    let filterGroup;
                    if (isActive) {
                        btn.classList.remove('active');
                        filterGroup = Shuffle.ALL_ITEMS;
                    } else {
                        btn.classList.add('active');
                        filterGroup = btnGroup;
                    }

                    this.shuffle.filter(filterGroup);
                }

                _removeActiveClassFromChildren(parent) {
                    const { children } = parent;
                    for (let i = children.length - 1; i >= 0; i--) {
                        children[i].classList.remove('active');
                    }
                }
            }

            if ($('.js-shuffle').length) {
                new ShufflePorfolio(document.querySelector('.js-shuffle'))
            }
        },

        // -------------------------------------------------------------------------- //
        // Popup Gallery
        // -------------------------------------------------------------------------- //
        textRotating: function () {
            if ($('#js-rotating').length) {
                $("#js-rotating").Morphext({
                    // The [in] animation type. Refer to Animate.css for a list of available animations.
                    animation: "bounceIn",
                    // An array of phrases to rotate are created based on this separator. Change it if you wish to separate the phrases differently (e.g. So Simple | Very Doge | Much Wow | Such Cool).
                    separator: ",",
                    // The delay between the changing of each phrase in milliseconds.
                    speed: 2000,
                    complete: function () {
                        // Called after the entrance animation is executed.
                    }
                });
            }
        },
        // -------------------------------------------------------------------------- //
        // Facebook Likebox
        // -------------------------------------------------------------------------- //
        fbLikeBox: function () {
            (function (d, s, id) {
                var js, fjs = d.getElementsByTagName(s)[0];
                if (d.getElementById(id))
                    return;
                js = d.createElement(s);
                js.id = id;
                js.src = 'https://connect.facebook.net/en_GB/sdk.js#xfbml=1&version=v18.0';
                fjs.parentNode.insertBefore(js, fjs);
            }(document, 'script', 'facebook-jssdk'));
        },
        // -------------------------------------------------------------------------- //
        // Full Skin Search
        // -------------------------------------------------------------------------- //
        fullSkinSearch: function () {
            //Program created by Ryan Tarson Updated 6.15.16, under this code is my pure JS Version
            var wHeight = window.innerHeight;
            //search bar middle alignment
            $("#fullscreen-searchform").css("top", wHeight / 2);
            //reform search bar
            jQuery(window).resize(function () {
                wHeight = window.innerHeight;
                $("#fullscreen-searchform").css("top", wHeight / 2);
            });
            // Search
            $(".search-button").on('click', function () {
                console.log("Open Search, Search Centered");
                $("div.fullscreen-search-overlay").addClass(
                    "fullscreen-search-overlay-show"
                );
            });
            $("a.fullscreen-close").on('click', function () {
                console.log("Closed Search");
                $("div.fullscreen-search-overlay").removeClass(
                    "fullscreen-search-overlay-show"
                );
            });
        }
    };

    // Initialize
    $(document).ready(function () {
        themeparker.initialize();
        $(".se-pre-con").fadeOut("slow"); //Page loader

    });

    // Reset on resize
    $(window).on("resize", function () {
        themeparker.fixedFooter();
        setTimeout(function () {
            themeparker.navbarSticky();
        }, 500);
    });

}(jQuery));