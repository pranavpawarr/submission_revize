const colorSwatches = document.querySelectorAll(".color-swatch");
const logoUpload = document.getElementById("logoUpload");
const logoPreview = document.getElementById("logoPreview");
const umbrellaImage = document.getElementById("umbrellaImage");
const umbrellaLoader = document.getElementById("umbrellaLoader");
const resetButton = document.getElementById("resetButton");
const html = document.documentElement;

const umbrellaImages = {
  blue: "assets/Blue-umbrella.png",
  pink: "assets/Pink-umbrella.png",
  yellow: "assets/Yellow-umbrella.png",
};

let currentColor = "blue";
let logoUploaded = false;
let isChangingColor = false;

window.addEventListener("load", () => {
  preloadImages();
});

colorSwatches.forEach((swatch) => {
  swatch.addEventListener("click", function () {
    const selectedColor = this.getAttribute("data-color");

    if (selectedColor === currentColor || isChangingColor) {
      return;
    }

    isChangingColor = true;

    colorSwatches.forEach((s) => s.classList.remove("active"));
    this.classList.add("active");

    umbrellaImage.classList.add("hidden");
    if (logoPreview.style.display === "block") {
      logoPreview.classList.add("hidden");
    }
    umbrellaLoader.classList.add("visible");

    setTimeout(() => {
      changeTheme(selectedColor);
      umbrellaImage.src = umbrellaImages[selectedColor];
      currentColor = selectedColor;

      setTimeout(() => {
        umbrellaLoader.classList.remove("visible");
        umbrellaImage.classList.remove("hidden");
        if (logoPreview.style.display === "block") {
          logoPreview.classList.remove("hidden");
        }
        isChangingColor = false;
      }, 800);
    }, 300);
  });
});

function changeTheme(color) {
  html.setAttribute("data-theme", color);
}

logoUpload.addEventListener("change", function (event) {
  const file = event.target.files[0];

  if (!file) return;

  const validTypes = ["image/png", "image/jpeg", "image/jpg"];
  if (!validTypes.includes(file.type)) {
    alert("Please upload a PNG or JPG file only.");
    return;
  }

  if (file.size > 5242880) {
    alert("File size must be less than 5MB.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function (e) {
    logoPreview.src = e.target.result;
    logoPreview.style.display = "block";
    logoUploaded = true;
    resetButton.style.display = "block";
  };

  reader.readAsDataURL(file);
});

resetButton.addEventListener("click", function () {
  logoPreview.src = "";
  logoPreview.style.display = "none";
  logoUpload.value = "";
  logoUploaded = false;
  resetButton.style.display = "none";
});

function preloadImages() {
  Object.values(umbrellaImages).forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

colorSwatches.forEach((swatch) => {
  swatch.addEventListener("keypress", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.click();
    }
  });
});
