(function () {
  var ZONES = [
    { id: "clk-bsb", tz: "America/Sao_Paulo" },
    { id: "clk-nyc", tz: "America/New_York" },
    { id: "clk-lon", tz: "Europe/London" },
    { id: "clk-peq", tz: "Asia/Shanghai" }
  ];
  var DAYS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
  var MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

  function updateClocks() {
    var now = new Date();
    for (var i = 0; i < ZONES.length; i++) {
      var el = document.getElementById(ZONES[i].id);
      if (!el) continue;
      try {
        var parts = new Intl.DateTimeFormat("pt-BR", {
          timeZone: ZONES[i].tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).formatToParts(now);
        var hh = "00", mm = "00";
        for (var j = 0; j < parts.length; j++) {
          if (parts[j].type === "hour") hh = parts[j].value;
          if (parts[j].type === "minute") mm = parts[j].value;
        }
        el.textContent = hh + "h" + mm;
      } catch (e) {}
    }

    var dateEl = document.getElementById("clk-date");
    if (dateEl) {
      try {
        var bsb = new Date(now.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
        var d = String(bsb.getDate()).padStart(2, "0");
        dateEl.textContent = DAYS[bsb.getDay()] + " · " + d + " " + MONTHS[bsb.getMonth()] + " " + bsb.getFullYear();
      } catch (e) {}
    }
  }

  updateClocks();
  setInterval(updateClocks, 30000);
})();
