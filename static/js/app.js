/* ==========================================================================
   App shell interactions — date pickers, inline category panel,
   mobile sidebar drawer, toast dismissal.
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
    /* Jalali date pickers */
    if (window.jQuery && typeof $.fn.persianDatepicker !== "undefined") {
        $(".jalali-date-input").persianDatepicker({
            format: "YYYY/MM/DD",
            autoClose: true,
            initialValue: false,
            persianDigit: false
        });
    }

    /* Inline "new category" panel on the transaction form */
    var newCategoryToggle = document.getElementById("toggle-new-category");
    var newCategoryPanel = document.getElementById("new-category-panel");
    if (newCategoryToggle && newCategoryPanel) {
        newCategoryToggle.setAttribute(
            "aria-expanded",
            newCategoryPanel.classList.contains("hidden") ? "false" : "true"
        );
        newCategoryToggle.addEventListener("click", function (e) {
            e.preventDefault();
            var hidden = newCategoryPanel.classList.toggle("hidden");
            newCategoryToggle.setAttribute("aria-expanded", hidden ? "false" : "true");
        });
    }

    /* Mobile sidebar drawer */
    var sidebar = document.getElementById("sidebar");
    var overlay = document.getElementById("appOverlay");

    function openSidebar() {
        if (!sidebar) return;
        sidebar.classList.add("is-open");
        if (overlay) {
            overlay.hidden = false;
            /* next frame so the transition runs */
            requestAnimationFrame(function () {
                overlay.classList.add("is-open");
            });
        }
        document.body.classList.add("no-scroll");
    }

    function closeSidebar() {
        if (!sidebar) return;
        sidebar.classList.remove("is-open");
        if (overlay) {
            overlay.classList.remove("is-open");
            window.setTimeout(function () {
                overlay.hidden = true;
            }, 180);
        }
        document.body.classList.remove("no-scroll");
    }

    document.querySelectorAll("[data-sidebar-open]").forEach(function (btn) {
        btn.addEventListener("click", openSidebar);
    });

    document.querySelectorAll("[data-sidebar-close]").forEach(function (btn) {
        btn.addEventListener("click", closeSidebar);
    });

    if (overlay) {
        overlay.addEventListener("click", closeSidebar);
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeSidebar();
    });

    if (sidebar) {
        sidebar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.innerWidth <= 1100) closeSidebar();
            });
        });
    }

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1100) closeSidebar();
    });

    /* Dismiss toasts */
    document.querySelectorAll("[data-toast-close]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            var toast = btn.closest(".toast");
            if (!toast) return;
            toast.classList.add("is-hiding");
            window.setTimeout(function () {
                toast.remove();
            }, 200);
        });
    });
});
