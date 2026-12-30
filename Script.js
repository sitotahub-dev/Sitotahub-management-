// Add new items here: [name, price, picture]
const items = [
  ["Bread",10,"🍞"],["Bonbons",30,"🍬"],["Donut",40,"🍩"],["Koker",20,"🍪"],
  ["Sambusa",20,"🥟"],["Slice bread",70,"🥪"],["Cake",200,"🎂"],["Difo dabo",70,"🫓"],
  ["Temir bread",50,"🥖"],["Cookies",100,"🍪"],["Baklava",100,"🍯"],["Halewa",140,"🍮"]
];
const qty = items.map(() => 0);
const $ = id => document.getElementById(id);
let total = 0;

$("menu").innerHTML = items.map(([n,p,e],i) => `
  <div class="item" id="c${i}">
    <span class="emoji">${e}</span><b>${n}</b><p>${p} Birr</p>
    <div class="qty">
      <button onclick="setQty(${i},qty[${i}]-1)" aria-label="Less ${n}">−</button>
      <input id="q${i}" type="number" min="0" value="0" aria-label="${n} quantity" onchange="setQty(${i},this.value)">
      <button onclick="setQty(${i},qty[${i}]+1)" aria-label="More ${n}">+</button>
    </div>
  </div>`).join("");

function setQty(i, v) {
  qty[i] = Math.min(999, Math.max(0, Math.floor(+v) || 0));
  $("q"+i).value = qty[i];
  $("c"+i).classList.toggle("on", qty[i] > 0);
  $("msg").textContent = "";
  update();
}

function update() {
  total = 0;
  let html = "";
  items.forEach(([n,p],i) => {
    if (!qty[i]) return;
    total += p * qty[i];
    html += `<div class="row"><span>${n} × ${qty[i]}</span><b>${p*qty[i]} Birr</b></div>`;
  });
  $("list").innerHTML = html || "<p>Press + to add something sweet.</p>";
  const t = $("total");
  t.textContent = "Total: " + total + " Birr";
  t.classList.remove("pop"); void t.offsetWidth; t.classList.add("pop");
}

$("order").onclick = () => {
  const name = $("name").value.trim();
  if (!total) return $("msg").textContent = "Choose at least one item first.";
  if (!name) return $("msg").textContent = "Write your name first.";
  $("msg").textContent = `Thank you, ${name}!\nYour total is ${total} Birr.`;
  for (let k = 0; k < 30; k++) {
    const s = document.createElement("span");
    s.className = "fall";
    s.textContent = items[k % items.length][2];
    s.style.left = Math.random()*95 + "vw";
    s.style.animationDelay = Math.random() + "s";
    document.body.append(s);
    setTimeout(() => s.remove(), 4000);
  }
};

$("clear").onclick = () => { items.forEach((_,i) => setQty(i,0)); $("name").value = ""; };
update();
