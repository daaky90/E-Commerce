const data = [
  { name: "Mobile", price: 12000, category: "Tech" },
  { name: "Earphones", price: 800, category: "Tech" },
  { name: "Notebook", price: 120, category: "Books" },
  { name: "Novel", price: 350, category: "Books" },
  { name: "T-Shirt", price: 600, category: "Fashion" },
  { name: "Jacket", price: 2200, category: "Fashion" }
];

const box = document.getElementById("itemsBox");
const category = document.getElementById("category");
const price = document.getElementById("price");

function showItems(list) {
  box.innerHTML = "";
  list.forEach(item => {
    box.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <span>${item.category}</span>
      </div>
    `;
  });
}

function filterItems() {
  let result = [...data];

  if (category.value !== "all") {
    result = result.filter(i => i.category === category.value);
  }

  if (price.value === "low") {
    result = result.filter(i => i.price < 1000);
  } else if (price.value === "high") {
    result = result.filter(i => i.price >= 1000);
  }

  showItems(result);
}

category.addEventListener("change", filterItems);
price.addEventListener("change", filterItems);

showItems(data);

