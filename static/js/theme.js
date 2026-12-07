/* ==========================================================================
   Theme controller — light / dark / system with persistence.
   The initial theme is applied by an inline script in <head> to avoid FOUC.
   ========================================================================== */
(function () {
    var KEY = "fin-theme";
    var root = document.documentElement;
    var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    function storedMode() {
        try {
            return localStorage.getItem(KEY) || "system";
        } catch (e) {
            return "system";
        }
    }

    function resolve(mode) {
        if (mode === "light" || mode === "dark") return mode;
        return media && media.matches ? "dark" : "light";
    }

    function updateControls() {
        var resolved = root.getAttribute("data-theme") || resolve(storedMode());
        var mode = storedMode();

        document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
            var next = resolved === "dark" ? "روشن" : "تاریک";
            btn.setAttribute("aria-label", "تغییر پوسته به حالت " + next);
            btn.setAttribute("aria-pressed", resolved === "dark" ? "true" : "false");
        });

        document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
            var isActive = btn.getAttribute("data-theme-set") === mode;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
    }

    function apply(mode, notify) {
        var resolved = resolve(mode);
        root.setAttribute("data-theme", resolved);
        root.setAttribute("data-theme-mode", mode);
        updateControls();
        if (notify) {
            document.dispatchEvent(
                new CustomEvent("themechange", { detail: { mode: mode, theme: resolved } })
            );
        }
    }

    function setMode(mode) {
        try {
            localStorage.setItem(KEY, mode);
        } catch (e) {
            /* storage unavailable — still apply for this session */
        }
        apply(mode, true);
    }

    function toggle() {
        var resolved = root.getAttribute("data-theme") || resolve(storedMode());
        setMode(resolved === "dark" ? "light" : "dark");
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (!root.getAttribute("data-theme")) {
            apply(storedMode(), false);
        } else {
            updateControls();
        }

        document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
            btn.addEventListener("click", toggle);
        });

        document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                setMode(btn.getAttribute("data-theme-set"));
            });
        });

        if (media) {
            var handler = function () {
                if (storedMode() === "system") {
                    apply("system", true);
                }
            };
            if (media.addEventListener) {
                media.addEventListener("change", handler);
            } else if (media.addListener) {
                media.addListener(handler);
            }
        }
    });

    window.FinTheme = {
        set: setMode,
        toggle: toggle,
        mode: storedMode,
        resolved: function () {
            return root.getAttribute("data-theme") || resolve(storedMode());
        }
    };
})();
