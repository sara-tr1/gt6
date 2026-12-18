// البحث عن المحلات والتصفية حسب النشاط.
const search = document.querySelector("#search");
const stores = document.querySelectorAll(".store");
const filters = document.querySelectorAll("[data-filter]");
const params = new URLSearchParams(location.search);
let category = "all";
function showStores() {
  let count = 0;
  stores.forEach(store => {
    const match = store.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    const allowed = category === "all" || store.dataset.category === category;
    store.hidden = !(match && allowed);
    if (!store.hidden) count++;
  });
  document.querySelector("#empty").hidden = count !== 0;
}
function chooseCategory(value) {
  category = value;
  filters.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  showStores();
}
if (search) {
  search.addEventListener("input", showStores);
  filters.forEach(button => button.addEventListener("click", () => chooseCategory(button.dataset.filter)));
  const selected = params.get("category");
  if (["shopping", "dining", "entertainment"].includes(selected)) chooseCategory(selected);
}
// اختيار موضوع الاستفسار تلقائياً وعرض نتيجة محلية.
const form = document.querySelector("#contactForm");
if (form) {
  const subject = document.querySelector("#subject");
  const message = document.querySelector("#message");
  const counter = document.querySelector("#counter");
  const place = params.get("place");
  if ([...subject.options].some(option => option.value === place)) subject.value = place;
  message.addEventListener("input", () => counter.textContent = message.value.length + " / 500");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!document.querySelector("#name").value.trim() || !message.value.trim()) {
      alert("يرجى إدخال الاسم والرسالة.");
      return;
    }
    const result = document.querySelector("#result");
    result.textContent = "تم إنشاء استفسارك التجريبي عن: " + subject.selectedOptions[0].text + ". لم تُرسل أي بيانات.";
    result.hidden = false;
    form.reset();
    counter.textContent = "0 / 500";
  });
}
