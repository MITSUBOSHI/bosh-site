const tablist = document.querySelector(".platform-tabs");
const tabs = [...document.querySelectorAll("[data-platform]")];
const panels = [...document.querySelectorAll("[data-panel]")];
const status = document.querySelector(".copy-status");

function selectPlatform(tab, focus = false) {
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  }
  for (const panel of panels)
    panel.hidden = panel.dataset.panel !== tab.dataset.platform;
  status.textContent = "";
  if (focus) tab.focus();
}

for (const tab of tabs) {
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", `panel-${tab.dataset.platform}`);
  tab.addEventListener("click", () => selectPlatform(tab));
  tab.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(tab);
    const destinations = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (event.key in destinations) {
      event.preventDefault();
      selectPlatform(tabs[destinations[event.key]], true);
    }
  });
}
for (const panel of panels) {
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", `tab-${panel.dataset.panel}`);
  panel.tabIndex = 0;
}
tablist.setAttribute("role", "tablist");
selectPlatform(tabs[0]);
tablist.hidden = false;

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy).textContent;
    try {
      await navigator.clipboard.writeText(code);
      status.textContent = "Commands copied. Review them before running.";
    } catch {
      status.textContent =
        "Clipboard unavailable. Select and copy the commands above.";
    }
  });
}
