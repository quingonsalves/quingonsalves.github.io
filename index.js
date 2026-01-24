const MenuItems = [{
    name: "Poppy",
    path: "poppy.html"
  },
  {
    name: "Handsome",
    path: "handsome.html"
  },
  {
    name: "cricket",
    path: "cricket.html"
  },
  {
    name: "trixie",
    path: "trixie.html"
  }
];

MenuItems.forEach(({ name, path}) => {
  const li = document.createElement("li");
  const a = document.createElement("a");

  a.textContent = name;
  a.href = path;

  li.appendChild(a);
  document.querySelector("nav ul").appendChild(li);
});