
// تعريف المتغيرات الرئيسية
let title = document.getElementById('title');
let price = document.getElementById('price');
let texes = document.getElementById('texes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let dataPro = [];
let mood = 'create';
let tmp;

// حساب المجموع
function getTotal() {
  if(price.value != ''){
    let result = (+price.value + +texes.value + +ads.value) - +discount.value;
    total.innerHTML = result;
    total.style.background = '#040';
  } else {
    total.innerHTML = 0;
    total.style.background = '#a00d02';
  }
}

// عرض البيانات في الجدول
function showData() {
  let table = '';
  for(let i = 0; i < dataPro.length; i++) {
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].texes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateData(${i})">Update</button></td>
        <td><button onclick="deleteData(${i})">Delete</button></td>
      </tr>
    `;
  }
  document.getElementById('tbody').innerHTML = table;

  // زر حذف الكل يظهر لو فيه بيانات
  let deleteAllBtn = document.getElementById('deleteAll');
  if(dataPro.length > 0){
    deleteAllBtn.innerHTML = `<button onclick="deleteAll()">Delete All (${dataPro.length})</button>`;
  } else {
    deleteAllBtn.innerHTML = '';
  }
}

// حذف عنصر معين
function deleteData(i) {
  dataPro.splice(i,1);
  localStorage.setItem('product', JSON.stringify(dataPro));
  showData();
}

// حذف الكل
function deleteAll() {
  dataPro.splice(0);
  localStorage.clear();
  showData();
}

// تحديث بيانات منتج
function updateData(i) {
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  texes.value = dataPro[i].texes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = 'none';
  category.value = dataPro[i].category;
  submit.innerHTML = 'Update';
  mood = 'update';
  tmp = i;
  scroll({
    top: 0,
    behavior: 'smooth',
  });
}

// إضافة منتج جديد أو تعديل منتج موجود
submit.onclick = function() {
  let newPro = {
    title: title.value,
    price: price.value,
    texes: texes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value,
  };

  // التحقق من إدخال العنوان والسعر
  if(newPro.title != '' && newPro.price != '' && newPro.count <= 100){
    if(mood === 'create'){
      if(newPro.count > 1){
        for(let i = 0; i < newPro.count; i++){
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = 'create';
      submit.innerHTML = 'Create';
      count.style.display = 'block';
    }
    clearData();
  } else {
    alert('Please enter title and price, and count less than or equal to 100');
  }
  localStorage.setItem('product', JSON.stringify(dataPro));
  showData();
};

// مسح الحقول بعد الإضافة
function clearData() {
  title.value = '';
  price.value = '';
  texes.value = '';
  ads.value = '';
  discount.value = '';
  total.innerHTML = 0;
  count.value = '';
  category.value = '';
  count.style.display = 'block';
}

// تخزين البيانات من localStorage عند تحميل الصفحة
if(localStorage.product != null){
  dataPro = JSON.parse(localStorage.product);
  showData();
}

// متغير التحكم بطريقة البحث
let searchMood = 'title';

// تغيير وضع البحث
function getsearchMoood(id) {
  let search = document.getElementById('search');
  if(id === 'title'){
    searchMood = 'title';
    search.placeholder = 'Search by Title';
  } else {
    searchMood = 'category';
    search.placeholder = 'Search by Category';
  }
  search.focus();
  search.value = '';
  showData();
}

// البحث وعرض النتائج
function searchData(value) {
  let table = '';
  for(let i = 0; i < dataPro.length; i++){
    if(
      (searchMood === 'title' && dataPro[i].title.toLowerCase().includes(value.toLowerCase())) ||
      (searchMood === 'category' && dataPro[i].category.toLowerCase().includes(value.toLowerCase()))
    ){
      table += `
        <tr>
          <td>${i + 1}</td>
          <td>${dataPro[i].title}</td>
          <td>${dataPro[i].price}</td>
          <td>${dataPro[i].texes}</td>
          <td>${dataPro[i].ads}</td>
          <td>${dataPro[i].discount}</td>
          <td>${dataPro[i].total}</td>
          <td>${dataPro[i].category}</td>
          <td><button onclick="updateData(${i})">Update</button></td>
          <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>
      `;
    }
  }
  document.getElementById('tbody').innerHTML = table;
}
