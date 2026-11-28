const categoriesEl = document.querySelector('#categories');
const itemsEl = document.querySelectorAll('.item');
console.log(`Number of categories: ${categoriesEl.children.length}`);
itemsEl.forEach(category => {
  console.log(`Category: ${category.firstElementChild.textContent}`);
  console.log(`Elements: ${category.lastElementChild.children.length}`);
});
