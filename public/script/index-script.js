// const products = [
//   {
//     id: 1,
//     title: "هدفون بی‌سیم مدل استودیو",
//     image: "/public/img/The-best-cheap-Bluetooth-headphones.webp",
//     alt: "هدفون بی‌سیم مدل استودیو",
//     rating: "۴٫۶",
//     discount: "۱۸٪",
//     price: "۴٬۸۹۰٬۰۰۰",
//     link: "product.html",
//   },
//   {
//     id: 2,
//     title: "ساعت هوشمند مینیمال",
//     image: "/public/img/whatch.jpg",
//     alt: "ساعت هوشمند مینیمال",
//     rating: "۴٫۸",
//     discount: "۱۰٪",
//     price: "۳٬۵۰۰٬۰۰۰",
//     link: "product.html",
//   },
//   {
//     id: 3,
//     title: "کفش دویدن سبک",
//     image: "/public/img/nike.avif",
//     alt: "کفش دویدن سبک",
//     rating: "۴٫۳",
//     discount: "۱۵٪",
//     price: "۲٬۹۰۰٬۰۰۰",
//     link: "product.html",
//   },
// ];

// let blogs = [
//   {
//     id: 1,
//     title: "راهنمای خرید لپ‌تاپ برای دانشجوها",
//     minutes: 6,
//     description: "فناوری",
//     image: "/public/img/loptop.webp",
//     alt: "خرید لپ تاپ",
//   },
//   {
//     id: 2,
//     title: "هدفون روی‌گوشی یا توگوشی؟",
//     minutes: 4,
//     description: "صدا",
//     image: "/public/img/The-best-cheap-Bluetooth-headphones.webp",
//     alt: "هدفون بی‌سیم مدل استودیو",
//   },
//   {
//     id: 3,
//     title: "چطور کفش دویدن مناسب انتخاب کنیم",
//     minutes: 5,
//     description: "ورزش",
//     image: "/public/img/nike.avif",
//     alt: "کفش دویدن",
//   },
// ];

//$ ------------------ START SECTION PRODUCTS -----------------------

// const container = document.querySelector("#products");

// products.forEach(function (product) {
//   const article = document.createElement("article");
//   article.className = "card";

//   article.innerHTML = `
//     <a href="${product.link}">
//       <figure>
//         <img 
//           src="${product.image}" 
//           alt="${product.alt}" 
//           loading="lazy"
//         >
//       </figure>

//       <h3>${product.title}</h3>
//     </a>

//     <p class="rate">★ ${product.rating}</p>

//     <p class="price">
//       <b class="off">${product.discount}</b>
//       <strong>
//         ${product.price}
//         <small>تومان</small>
//       </strong>
//     </p>
//   `;

//   container.appendChild(article);
// });

//$ ------------------ END SECTION PRODUCT -----------------------

// const addProduct = (product, container) => {
//   const article = document.createElement("article");
//   article.className = "card";

//   article.innerHTML = `
//     <a href="${product.link}">
//       <figure>
//         <img
//           src="${product.image}"
//           alt="${product.alt}"
//           loading="lazy"
//         >
//       </figure>

//       <h3>${product.title}</h3>
//     </a>

//     <p class="rate">★ ${product.rating}</p>

//     <p class="price">
//       <b class="off">${product.discount}</b>
//       <strong>
//         ${product.price}
//         <small>تومان</small>
//       </strong>
//     </p>
//   `;

//   container.appendChild(article);
// };

//$ ------------------ START SECTION AMAZING -----------------------

// const amazingContainer = document.querySelector(".amazing");

// products.forEach((item) => {
//   addProduct(item, amazingContainer);
// });

//$ ------------------ END SECTION AMAZING -----------------------

//$ ------------------ START SECTION BLOG -----------------------

// const blogsContainer = document.querySelector("#blogsContainer");

// blogs.forEach((item) => {
//   const blog = document.createElement("article");
//   blog.className = "card post";
//   blog.innerHTML = `<a href="article.html">
//             <figure>
//               <img src=${item.image} alt=${item.alt} loading="lazy">
//             </figure>
//             <h3>${item.title}</h3>
//           </a>
//           <p class="muted">${item.description}، ${item.minutes} دقیقه مطالعه</p>`;

//   blogsContainer.appendChild(blog);
// });

//$ ------------------ START SECTION END -----------------------
