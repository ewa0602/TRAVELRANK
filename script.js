let places = [
  ["Santorini","Grecja","Oia","Plaże","https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80","Grecka wyspa znana z białych domów i pięknych zachodów słońca.",5],
  ["Zakopane","Polska","Zakopane","Góry","https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80","Popularne miasto turystyczne położone u podnóża Tatr.",4],
  ["Wieża Eiffla","Francja","Paryż","Zabytki","https://plus.unsplash.com/premium_photo-1661919210043-fd847a58522d?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D","Jeden z najbardziej znanych zabytków świata i symbol Paryża.",5],
  ["Rzym","Włochy","Rzym","Miasta","https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80","Historyczna stolica Włoch z licznymi zabytkami i wyjątkową atmosferą.",4]
].map(x => ({name:x[0],country:x[1],city:x[2],category:x[3],image:x[4],description:x[5],rating:x[6]}));

const $ = id => document.getElementById(id);
const fields = ["name","country","city","category","image","description"];
const stars = n => "⭐".repeat(n);

function showPage(name){
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $("page-" + name).classList.add("active");
  window.scrollTo(0,0);
  renderPlaces();
  renderRanking();
}

function renderPlaces(){
  let text = ($("searchInput")?.value || "").toLowerCase();
  let cat = $("categoryFilter")?.value || "";
  let list = places.filter(p =>
    (p.name.toLowerCase().includes(text) || p.country.toLowerCase().includes(text)) &&
    (cat == "" || p.category == cat)
  );

  $("placesList").innerHTML = list.map((p, i) => `
    <article class="place">
      <img src="${p.image}" alt="${p.name}">
      <div class="place-body">
        <span class="badge">${p.category}</span>
        <h3>${p.name}</h3>
        <p><b>${p.city}, ${p.country}</b></p>
        <p>${p.description}</p>
        <p>Ocena: ${stars(p.rating)}</p>
        <div>${[1,2,3,4,5].map(r => `<button class="star" onclick="ratePlace(${i},${r})">⭐</button>`).join("")}</div>
        <div class="actions">
          <button class="small" onclick="showDetails(${i})">Szczegóły</button>
          <button class="small edit" onclick="editPlace(${i})">Edytuj</button>
          <button class="small delete" onclick="deletePlace(${i})">Usuń</button>
        </div>
      </div>
    </article>`).join("");
}

function renderRanking(){
  $("rankingList").innerHTML = [...places]
    .sort((a,b) => b.rating - a.rating)
    .map((p,i) => `<div class="rank"><b>${i+1}. ${p.name}</b> — ${p.country}, ocena: ${stars(p.rating)}</div>`)
    .join("");
}

function showDetails(i){
  let p = places[i];
  $("detailsBox").innerHTML = `
    <h3>${p.name}</h3><img src="${p.image}" alt="${p.name}">
    <p><b>Kraj:</b> ${p.country}</p><p><b>Miasto:</b> ${p.city}</p>
    <p><b>Kategoria:</b> ${p.category}</p><p><b>Ocena:</b> ${stars(p.rating)}</p>
    <p>${p.description}</p>`;
  showPage("szczegoly");
}

function ratePlace(i, ocena){places[i].rating = ocena; renderPlaces(); renderRanking();}
function deletePlace(i){if(confirm("Czy usunąć to miejsce?")){places.splice(i,1); renderPlaces(); renderRanking();}}

function editPlace(i){
  fields.forEach(f => $(f).value = places[i][f]);
  $("editIndex").value = i;
  showPage("dodaj");
}

$("placeForm").addEventListener("submit", e => {
  e.preventDefault();
  let item = {rating:3};
  fields.forEach(f => item[f] = $(f).value);
  let i = $("editIndex").value;
  if(i === "") places.push(item);
  else { item.rating = places[i].rating; places[i] = item; $("editIndex").value = ""; }
  e.target.reset();
  showPage("miejsca");
});

$("searchInput").addEventListener("input", renderPlaces);
$("categoryFilter").addEventListener("change", renderPlaces);
renderPlaces();
renderRanking();
