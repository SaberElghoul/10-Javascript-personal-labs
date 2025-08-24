const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
  const h1 = document.getElementById("title");
  h1.textContent = "Clicked at " + new Date().toLocaleTimeString();
  console.log("Button clicked");
});
