(function () {
  var data = {
    po: {
      name: "Post Office",
      util: "The prosecutions harmed far more people than they protected.",
      deon: "It had a duty to share its doubts about Horizon and to treat sub-postmasters fairly.",
      law: "The Court of Appeal found the prosecutions were an abuse of process (Hamilton & Ors v Post Office Ltd 2021)."
    },
    fj: {
      name: "Fujitsu",
      util: "If it knew about faults and did not raise them, the harm grew.",
      deon: "It owed a duty of honesty about the system's limits.",
      law: "Fujitsu built and supported Horizon, and the High Court heard evidence from its staff about bugs in the system (Bates & Ors v Post Office Ltd (No 6) 2019)."
    },
    ct: {
      name: "Courts and lawmakers",
      util: "A rule that saved time caused serious injustice.",
      deon: "Courts owe defendants a fair trial.",
      law: "The presumption that computers work correctly has applied in criminal cases since 2000 and was put under review in 2025 (Ministry of Justice 2025)."
    },
    dv: {
      name: "Developers",
      util: "Audit trails cost little compared with the harm they can prevent.",
      deon: "The duty to the public interest applies whoever the client is.",
      law: "The BCS Code of Conduct sets professional duties (BCS n.d.). The new EU Directive treats software as a product from 9 December 2026 (Directive 2024/2853)."
    }
  };

  var panel = document.getElementById("explorer-panel");
  var buttons = document.querySelectorAll(".explorer .buttons button");

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function column(heading, text) {
    var c = el("div", "col");
    c.appendChild(el("h3", "", heading));
    c.appendChild(el("p", "", text));
    return c;
  }

  function show(key) {
    var d = data[key];
    panel.textContent = "";
    panel.appendChild(el("p", "who", d.name));
    var cols = el("div", "cols");
    cols.appendChild(column("Utilitarian view", d.util));
    cols.appendChild(column("Deontological view", d.deon));
    cols.appendChild(column("Legal position", d.law));
    panel.appendChild(cols);
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.key === key ? "true" : "false");
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { show(b.dataset.key); });
  });
})();
