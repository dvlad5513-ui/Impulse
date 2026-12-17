/* Scroll */
$(document).ready(function () {
    $(window).on('scroll', function () {
        if (this.scrollY > 500) {
            $('.scroll-up-btn').addClass('show');
        } else {
            $('.scroll-up-btn').removeClass('show');
        }
    });

    $('.scroll-up-btn').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 400);
    });

    // Открытие / закрытие меню по кнопке
    $('.menu-btn').on('click', function (e) {
        e.preventDefault();
        $('.nav').toggleClass('active');
        $(this).toggleClass('active');
        $('body').toggleClass('nav-open', $('.nav').hasClass('active'));
    });

    // Закрытие меню при клике по ссылке внутри навигации
    $('.close-btn ,.nav a').on('click', function () {
        $('.nav').removeClass('active');
        $('.menu-btn').removeClass('active');
        $('body').removeClass('menu-open nav-open');
    });
});



