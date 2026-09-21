/* Reusable array-with-pointers diagram for Array Patterns lessons.
 *
 * Markup contract:
 *   <div class="arrayviz"
 *        data-cells="7, 2, 5, 1, 9, 4"
 *        data-pointers="left:0, right:5"
 *        data-highlight="0,5"></div>
 *
 *   data-cells      comma-separated cell values, left to right.
 *   data-pointers   comma-separated "name:index" pairs. Multiple pointers on
 *                   the same index stack vertically.
 *   data-highlight  (optional) comma-separated indices to shade (a window,
 *                   the pair under inspection, the write region, etc).
 *
 * Renders a row of boxes (value + index) with labelled up-arrows underneath.
 * Pure DOM, no dependencies. Safe to place many per page.
 */
(function () {
  function parsePointers(spec) {
    var byIndex = {};
    (spec || "").split(",").forEach(function (pair) {
      pair = pair.trim();
      if (!pair) return;
      var bits = pair.split(":");
      var name = bits[0].trim();
      var idx = parseInt(bits[1], 10);
      if (isNaN(idx)) return;
      (byIndex[idx] = byIndex[idx] || []).push(name);
    });
    return byIndex;
  }

  function render(el) {
    var cells = (el.getAttribute("data-cells") || "")
      .split(",").map(function (s) { return s.trim(); });
    var pointers = parsePointers(el.getAttribute("data-pointers"));
    var highlight = (el.getAttribute("data-highlight") || "")
      .split(",").map(function (s) { return parseInt(s, 10); })
      .filter(function (n) { return !isNaN(n); });

    var row = document.createElement("div");
    row.className = "av-row";
    var ptrs = document.createElement("div");
    ptrs.className = "av-ptrs";

    cells.forEach(function (val, i) {
      var cell = document.createElement("div");
      cell.className = "av-cell" + (highlight.indexOf(i) !== -1 ? " av-hl" : "");
      cell.innerHTML =
        "<span class='av-val'>" + val + "</span>" +
        "<span class='av-idx'>" + i + "</span>";
      row.appendChild(cell);

      var slot = document.createElement("div");
      slot.className = "av-slot";
      if (pointers[i]) {
        slot.innerHTML =
          "<span class='av-arrow'>&uarr;</span>" +
          "<span class='av-name'>" + pointers[i].join("<br>") + "</span>";
      }
      ptrs.appendChild(slot);
    });

    el.innerHTML = "";
    el.appendChild(row);
    el.appendChild(ptrs);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".arrayviz").forEach(render);
  });
})();
