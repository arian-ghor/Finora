/* Theme controller: dark (default) / light with persistence. */
(function () {
    var KEY = "fin-theme";
    var root = document.documentElement;

    function normalize(mode) {
        if (mode === "light") return "light";
        // 'dark', 'night', legacy values, or unknown -> dark (default)
        return "dark";
    }

    function storedMode() {
        try {
            return normalize(localStorage.getItem(KEY) || "dark");
        } catch (e) {
            return "dark";
        }
    }

    function updateMeta(theme) {
        var meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", theme);
    }

    function updateControls() {
        var theme = normalize(root.getAttribute("data-theme") || storedMode());

        document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
            var next = theme === "dark" ? "روشن" : "تیره";
            btn.setAttribute("aria-label", "تغییر پوسته به حالت " + next);
            btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
            btn.setAttribute("title", "حالت " + next);
        });

        document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
            var isActive = normalize(btn.getAttribute("data-theme-set")) === theme;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
    }

    function apply(mode, notify) {
        var theme = normalize(mode);
        root.setAttribute("data-theme", theme);
        root.setAttribute("data-theme-mode", theme);
        updateMeta(theme);
        updateControls();
        if (notify) {
            document.dispatchEvent(
                new CustomEvent("themechange", { detail: { mode: theme, theme: theme } })
            );
        }
    }

    function setMode(mode) {
        var theme = normalize(mode);
        try {
            localStorage.setItem(KEY, theme);
        } catch (e) {
            /* storage unavailable - still apply for this session */
        }
        apply(theme, true);
    }

    function toggle() {
        var current = normalize(root.getAttribute("data-theme") || storedMode());
        setMode(current === "dark" ? "light" : "dark");
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (!root.getAttribute("data-theme")) {
            apply(storedMode(), false);
        } else {
            // normalize any legacy value already in markup
            apply(root.getAttribute("data-theme"), false);
        }

        document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
            btn.addEventListener("click", toggle);
        });

        document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                setMode(btn.getAttribute("data-theme-set"));
            });
        });
    });

    window.FinTheme = {
        set: setMode,
        toggle: toggle,
        mode: storedMode,
        resolved: function () {
            return normalize(root.getAttribute("data-theme") || storedMode());
        }
    };
})();
