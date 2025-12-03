document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuOpenIcon = document.getElementById("menu-open");
  const menuCloseIcon = document.getElementById("menu-close");

  if (menuBtn) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      if (mobileMenu) mobileMenu.classList.toggle("hidden");
      if (menuOpenIcon) menuOpenIcon.classList.toggle("hidden");
      if (menuCloseIcon) menuCloseIcon.classList.toggle("hidden");
    });

    document.addEventListener("click", function (e) {
      if (!mobileMenu) return;
      if (!mobileMenu.classList.contains("hidden")) {
        const withinMenu =
          mobileMenu.contains(e.target) || menuBtn.contains(e.target);
        if (!withinMenu) {
          mobileMenu.classList.add("hidden");
          menuBtn.setAttribute("aria-expanded", "false");
          if (menuOpenIcon) menuOpenIcon.classList.remove("hidden");
          if (menuCloseIcon) menuCloseIcon.classList.add("hidden");
        }
      }
    });
  }

  const form = document.getElementById("contactForm");
  if (form) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");
    const formSuccess = document.getElementById("form-success");

    function showError(el, msgEl) {
      if (!el || !msgEl) return;
      el.classList.add("border-red-500");
      msgEl.classList.remove("hidden");
      el.setAttribute("aria-invalid", "true");
    }

    function clearError(el, msgEl) {
      if (!el || !msgEl) return;
      el.classList.remove("border-red-500");
      msgEl.classList.add("hidden");
      el.removeAttribute("aria-invalid");
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      formSuccess.classList.add("hidden");

      let valid = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (!nameVal) {
        showError(nameInput, nameError);
        valid = false;
      } else {
        clearError(nameInput, nameError);
      }

      if (!emailVal || !isValidEmail(emailVal)) {
        showError(emailInput, emailError);
        valid = false;
      } else {
        clearError(emailInput, emailError);
      }

      if (!subjectVal) {
        showError(subjectInput, subjectError);
        valid = false;
      } else {
        clearError(subjectInput, subjectError);
      }

      if (!messageVal) {
        showError(messageInput, messageError);
        valid = false;
      } else {
        clearError(messageInput, messageError);
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      formSuccess.classList.remove("hidden");

      form.reset();

      [nameInput, emailInput, subjectInput, messageInput].forEach((el) => {
        if (el) {
          el.classList.remove("border-red-500");
          el.removeAttribute("aria-invalid");
        }
      });

      setTimeout(() => {
        formSuccess.classList.add("hidden");
      }, 4000);
    });

    [nameInput, emailInput, subjectInput, messageInput].forEach(
      (input, idx) => {
        if (!input) return;
        input.addEventListener("input", function () {
          const map = [nameError, emailError, subjectError, messageError];
          clearError(input, map[idx]);
        });
      }
    );
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
