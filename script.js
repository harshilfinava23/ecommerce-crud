const createBtn = document.querySelector("#create");
const formDiv = document.querySelector(".form");
const closeBtn = document.querySelector("#close");

const productDiv = document.querySelector(".products");

const form = document.querySelector("form");

//default data
const defaultProducts = [
  {
    productName: "Premium Wireless Headphones",
    description: "Noise cancelling headphones",
    price: "4999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    productName: "Smart Watch",
    description: "Modern fitness smartwatch",
    price: "2999",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    productName: "White Sneakers",
    description: "Comfortable casual sneakers",
    price: "2499",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    productName: "Apple MacBook Pro",
    description: "Powerful laptop for developers and creators.",
    price: "129999",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
  },
  {
    productName: "iPhone 16 Pro",
    description: "Latest flagship smartphone with advanced camera system.",
    price: "119999",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
  },
  {
    productName: "Gaming Keyboard",
    description: "RGB mechanical keyboard for gamers.",
    price: "4999",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600",
  },
  {
    productName: "DSLR Camera",
    description: "Professional photography camera with high resolution.",
    price: "54999",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    productName: "Leather Backpack",
    description: "Premium backpack for work and travel.",
    price: "3499",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    productName: "Wireless Mouse",
    description: "Ergonomic wireless mouse with long battery life.",
    price: "1499",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
  },
  {
    productName: "4K Monitor",
    description: "Ultra HD monitor for productivity and entertainment.",
    price: "24999",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",
  }
];


if (!localStorage.getItem("products")) {
  localStorage.setItem("products", JSON.stringify(defaultProducts));
}

const productsArr = JSON.parse(localStorage.getItem("products"));

console.log(productsArr);

let updateIndex = null;

let ui = () => {
  productDiv.innerHTML = "";
  productsArr.forEach((elem, index) => {
    productDiv.innerHTML += `<div class="product-card">
          <div class="img">
            <img
              src="${elem.image}"
              alt="image not found"
            />
          </div>

          <div class="text">
            <h3>${elem.productName}</h3>
            <p>${elem.description}</p>
            <p class="price">₹${elem.price}</p>
          </div>

          <div class="btns">
            <button onclick="updateProduct('${elem.productName}')" id="update">Update</button>
            <button onclick="deleteProduct(${index})" id="delete">Delete</button>
          </div>
        </div>`;
  });
};

ui();

createBtn.addEventListener("click", () => {
  formDiv.style.display = "flex";
  form.querySelector("h1").textContent = "Create Product";
  form.reset();
  updateIndex = null;
});

closeBtn.addEventListener("click", () => {
  formDiv.style.display = "none";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let productName = event.target[0].value;
  let description = event.target[1].value;
  let price = event.target[2].value;
  let image = event.target[3].value;

  if (
    productName.trim() === "" ||
    description.trim() === "" ||
    price.trim() === "" ||
    image === ""
  ) {
    alert("please fill all the fields");
    return;
  }

  let obj = {
    productName,
    description,
    price,
    image,
  };

  if (updateIndex !== null) {
    productsArr[updateIndex] = obj;
    updateIndex = null;
    localStorage.setItem("products", JSON.stringify(productsArr));
  } else {
    productsArr.push(obj);
    localStorage.setItem("products", JSON.stringify(productsArr));
  }

  ui();
  console.log(productsArr);

  form.reset();

  formDiv.style.display = "none";
});

const updateProduct = (name) => {
  formDiv.style.display = "flex";
  form.querySelector("h1").textContent = "Update Product";
  let product = productsArr.find((elem) => elem.productName === name);
  updateIndex = productsArr.findIndex((elem) => elem.productName === name);

  form[0].value = product.productName;
  form[1].value = product.description;
  form[2].value = product.price;
  form[3].value = product.image;
};

const deleteProduct = (index) => {
  productsArr.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productsArr));
  ui();
};




// if (!localStorage.getItem("products")) {
//   localStorage.setItem("products", JSON.stringify(defaultProducts));
// }

// const productsArr = JSON.parse(localStorage.getItem("products"));








// localStorage.setItem("name", "Nitin gadkari");

// localStorage.setItem("song", "tera mera khatam");

// let lsd = localStorage.getItem("name");

// let song = localStorage.getItem("song");
// console.log(lsd);
// console.log("song->", song);

// let data = [
//   {
//     name: "piyush",
//     age: 69,
//     address: "saket nagar",
//     pincode: 462022,
//   },
//   {
//     name: "Aryan kelvin",
//     age: 69,
//     address: "saket nagar",
//     pincode: 462022,
//   },
//   {
//     name: "Bhuvan bam",
//     age: 69,
//     address: "Mumbai",
//     pincode: 462022,
//   },
// ];

// let newData = ["polo"];

// localStorage.setItem("fam-people", JSON.stringify(data));

// const lsd = localStorage.getItem("fam-people");

// let value = JSON.parse(lsd);

// console.log(value);