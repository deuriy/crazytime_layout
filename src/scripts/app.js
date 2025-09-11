document.addEventListener("DOMContentLoaded", function () {
  const hamburgerBtn = document.querySelector('[data-mobile-menu-toggle]');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburgerBtn && mobileMenu) {
    function toggleMobileMenu() {
      mobileMenu.classList.toggle('mobile-menu--opened');
    }

    hamburgerBtn.addEventListener('click', function (e) {
      e.preventDefault();
      toggleMobileMenu();
    });

    document.addEventListener('click', function (e) {
      if (mobileMenu.classList.contains('mobile-menu--opened') &&
        !mobileMenu.contains(e.target) &&
        !hamburgerBtn.contains(e.target)) {
        toggleMobileMenu();
      }
    });

    const menuLinks = mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__submenu-link');
    menuLinks.forEach(link => {
      link.addEventListener('click', function () {
        if (mobileMenu.classList.contains('mobile-menu--opened')) {
          toggleMobileMenu();
        }
      });
    });
  }

  document.querySelectorAll('.footer-block__title').forEach(title => {
    title.addEventListener('click', function () {
      const footerBlock = this.closest('.footer-block');
      const footerMenu = footerBlock.querySelector('.footer-menu');
      
      if (footerMenu) {
        footerMenu.classList.toggle('footer-menu--collapsed');
        this.classList.toggle('footer-block__title--collapsed');
      }
    });
  });
});
