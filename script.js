const btn = document.getElementById("changeColorBtn");
const iframe = document.getElementById("modelFrame");

const colors = ["red", "blue", "green", "orange"];
let index = 0;

btn.addEventListener("click", () => {
  const color = colors[index % colors.length];
  index++;

  iframe.contentWindow.postMessage(
    {
      type: "CONFIG_UPDATE",
      color: color
    },
    window.location.origin
  );
});

// listen response from iframe
window.addEventListener("message", (event) => {
  console.log("Response from iframe:", event.data);
});
