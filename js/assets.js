// Loads the logo and menu photos from the assets folder.
// Missing files keep the original icon or letter.
(function () {
  var EXT = ["png", "jpg", "jpeg", "webp"];
  var cache = {};

  function slug(name) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  function find(base, exts) {
    if (!cache[base]) {
      cache[base] = new Promise(function (resolve) {
        var i = 0,
          img = new Image();
        img.onload = function () {
          resolve(img.src);
        };
        img.onerror = function () {
          if (i < exts.length) img.src = base + "." + exts[i++];
          else resolve("");
        };
        img.onerror();
      });
    }
    return cache[base];
  }

  function picture(src, alt, style) {
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    if (style) img.style.cssText = style;
    return img;
  }

  // Logo
  find("assets/logo", ["svg"].concat(EXT)).then(function (src) {
    var icon = document.querySelector(".sidebar-brand svg");
    if (src && icon) icon.replaceWith(picture(src, "", "width:22px;height:22px;object-fit:contain"));
  });

  // Table thumbnails
  var tbody = document.getElementById("tableBody");
  function fillTable() {
    tbody.querySelectorAll(".item-cell").forEach(function (cell) {
      var thumb = cell.firstElementChild;
      var label = cell.querySelector(".item-name");
      if (!label || thumb.tagName === "IMG") return; // uploaded photo wins
      find("assets/menu/" + slug(label.textContent), EXT).then(function (src) {
        if (src && thumb.isConnected) {
          thumb.replaceWith(picture(src, label.textContent, "width:30px;height:30px;border-radius:7px;object-fit:cover;flex-shrink:0;border:1px solid #E5DDD5"));
        }
      });
    });
  }
  new MutationObserver(fillTable).observe(tbody, { childList: true });
  fillTable();

  // Photo preview in the detail and edit pop-ups
  [
    ["paketPhotoPreview", "paketName"],
    ["customPhotoPreview", "customName"],
  ].forEach(function (pair) {
    var box = document.getElementById(pair[0]);
    var input = document.getElementById(pair[1]);
    if (!box || !input) return;
    new MutationObserver(function () {
      var name = input.value;
      if (!name || box.querySelector("img")) return;
      find("assets/menu/" + slug(name), EXT).then(function (src) {
        if (src && input.value === name && !box.querySelector("img")) box.replaceChildren(picture(src, name));
      });
    }).observe(box, { childList: true });
  });
})();
