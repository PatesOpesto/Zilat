const btnLight = document.getElementById("btn-light");
const btnDark = document.getElementById("btn-dark");
const zilatLogo = document.getElementById("zilat-logo");

function appliquerTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  btnLight?.classList.toggle("active", !isDark);
  btnDark?.classList.toggle("active", isDark);

  if (zilatLogo) {
    zilatLogo.src = isDark ? "zilat_b.png" : "zilat.png";
  }

  if (typeof chrome !== "undefined" && chrome.storage?.local) {
    chrome.storage.local.set({ zilatNoticeTheme: theme });
  } else {
    try {
      localStorage.setItem("zilatNoticeTheme", theme);
    } catch {}
  }
}

if (btnLight && btnDark) {
  btnLight.addEventListener("click", () => appliquerTheme("light"));
  btnDark.addEventListener("click", () => appliquerTheme("dark"));
}

if (typeof chrome !== "undefined" && chrome.storage?.local) {
  chrome.storage.local.get({ zilatNoticeTheme: "light" }, (res) => {
    appliquerTheme(res.zilatNoticeTheme === "dark" ? "dark" : "light");
  });
} else {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("zilatNoticeTheme");
  } catch {}
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  appliquerTheme(savedTheme || (prefersDark ? "dark" : "light"));
}