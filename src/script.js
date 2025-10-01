document.querySelectorAll('.like').forEach(like => {
      like.addEventListener('click', () => {
        if (like.src.includes('like-disabled.svg')) {
          like.src = '../assets/icons/favourite-active.svg';
        } else {
          like.src = '../assets/icons/like-disabled.svg';
        }
      });
    });

  
    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.src.includes('add-product-disabled.svg')) {
          btn.src = '../assets/icons/add-product-active.svg';
        } else {
          btn.src = '../assets/icons/add-product-disabled.svg';
        }
      });
    });
    const search = document.querySelector("input");
const cards = document.querySelectorAll(".products .relative");

search.oninput = function () {
  let val = this.value.toLowerCase();
  cards.forEach(card => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(val) ? "block" : "none";
  });
};
