 document.addEventListener("DOMContentLoaded", () => {
      const modal = document.getElementById("appealModal");
      const openBtn = document.querySelector(".button-sn");
      const openBtn2 = document.querySelector(".button-mn");
      const openBtn3 = document.querySelector(".button_mn");
      const closeBtn = document.querySelector(".close-modal");
      const form = document.getElementById("appealForm");
      const thankYou = document.getElementById("thankYouMessage");
      const appealBody = document.getElementById("appealBody");

      // открыть модалку (навешиваем только если элемент есть)
      if (openBtn) {
        openBtn.addEventListener("click", (e) => {
          e.preventDefault();
          if (modal) modal.style.display = "flex";
        });
      }

      if (openBtn2) {
        openBtn2.addEventListener("click", (e) => {
          e.preventDefault();
          if (modal) modal.style.display = "flex";
        });
      }

      if (openBtn3) {
        openBtn3.addEventListener("click", (e) => {
          e.preventDefault();
          if (modal) modal.style.display = "flex";
        });
      }

      // закрыть крестиком
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          if (modal) modal.style.display = "none";
          resetFormView();
        });
      }

      // закрыть по клику в фон
      if (modal) {
        modal.addEventListener("click", (e) => {
          if (e.target.classList.contains("modal")) {
            modal.style.display = "none";
            resetFormView();
          }
        });
      }

      // обработка формы
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (appealBody) appealBody.style.display = "none"; 
          if (thankYou) thankYou.style.display = "flex";   
          setTimeout(() => {
            if (modal) modal.style.display = "none";
            resetFormView();
          }, 3000); 
        });
      }

      function resetFormView() {
        appealBody.style.display = "block";
        thankYou.style.display = "none";
      }
    });