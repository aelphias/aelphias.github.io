// The address is not written anywhere in the site's files as plain text, so
// simple address collectors don't find it. It is put together on click.
(function () {
  var box = document.getElementById("email");
  var button = box.querySelector("button");
  box.hidden = false;
  button.addEventListener("click", function () {
    var address = atob("l1mLtBHQsxWZoNGdp1mcvdWa".split("").reverse().join(""));
    var link = document.createElement("a");
    link.href = "mailto:" + address;
    link.textContent = address;
    button.replaceWith(link);
    link.focus();
  });
})();
