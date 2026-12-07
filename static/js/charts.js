/* ==========================================================================
   Charts — theme-aware Chart.js helpers.
   Registered by declaring: <canvas data-chart="compare|doughnut|bar" ...>
   Series JSON is read from the element referenced by data-series.
   ========================================================================== */
(function () {
    var charts = [];
    var palette = [
        "#6366f1", "#10b981", "#f59e0b", "#0ea5e9", "#8b5cf6", "#ef4444",
        "#14b8a6", "#ec4899", "#f97316", "#22c55e", "#3b82f6", "#a855f7"
    ];

    function cssVar(name, fallback) {
        var value = getComputedStyle(document.documentElement).getPropertyValue(name);
        value = (value || "").trim();
        return value || fallback;
    }

    function bodyFont() {
        return getComputedStyle(document.body).fontFamily;
    }

    function readSeries(id) {
        try {
            var el = document.getElementById(id);
            if (!el) return [];
            var parsed = JSON.parse(el.textContent || "[]");
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function formatNumber(value) {
        try {
            return Number(value).toLocaleString("fa-IR");
        } catch (e) {
            return String(value);
        }
    }

    function baseOptions() {
        var muted = cssVar("--text-muted", "#64748b");
        var border = cssVar("--border", "#e5e9f2");
        var surface = cssVar("--surface", "#ffffff");
        var text = cssVar("--text", "#0f172a");
        var font = bodyFont();

        return {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 520 },
            plugins: {
                legend: {
                    labels: {
                        color: muted,
                        font: { family: font, size: 12 },
                        usePointStyle: true,
                        boxWidth: 8,
                        padding: 14
                    }
                },
                tooltip: {
                    rtl: true,
                    textDirection: "rtl",
                    backgroundColor: surface,
                    titleColor: text,
                    bodyColor: muted,
                    borderColor: border,
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 10,
                    titleFont: { family: font },
                    bodyFont: { family: font },
                    callbacks: {
                        label: function (ctx) {
                            var value = ctx.parsed && ctx.parsed.y != null ? ctx.parsed.y : ctx.parsed;
                            return " " + formatNumber(value);
                        }
                    }
                }
            }
        };
    }

    function cartesianScales() {
        var muted = cssVar("--text-muted", "#64748b");
        var border = cssVar("--border", "#e5e9f2");
        var font = bodyFont();
        return {
            x: {
                grid: { display: false },
                ticks: { color: muted, font: { family: font } }
            },
            y: {
                beginAtZero: true,
                grid: { color: border, drawBorder: false },
                ticks: {
                    color: muted,
                    precision: 0,
                    font: { family: font },
                    callback: function (value) {
                        return formatNumber(value);
                    }
                }
            }
        };
    }

    function track(chart) {
        charts.push(chart);
        return chart;
    }

    function destroyAll() {
        charts.forEach(function (chart) {
            try { chart.destroy(); } catch (e) { /* noop */ }
        });
        charts = [];
    }

    function renderCompare(canvas, optionsFactory) {
        var income = Number(canvas.dataset.income || 0);
        var expense = Number(canvas.dataset.expense || 0);
        var options = optionsFactory();
        options.scales = cartesianScales();
        options.plugins.legend.display = false;

        return track(new Chart(canvas, {
            type: "bar",
            data: {
                labels: ["درآمد", "هزینه"],
                datasets: [{
                    data: [income, expense],
                    backgroundColor: [
                        cssVar("--success", "#10b981"),
                        cssVar("--danger", "#ef4444")
                    ],
                    borderRadius: 12,
                    maxBarThickness: 96
                }]
            },
            options: options
        }));
    }

    function renderDoughnut(canvas, optionsFactory) {
        var data = readSeries(canvas.dataset.series);
        if (!data.length) return null;

        var options = optionsFactory();
        options.scales = undefined;
        options.cutout = "62%";
        options.plugins.legend.position = "bottom";

        return track(new Chart(canvas, {
            type: "doughnut",
            data: {
                labels: data.map(function (row) { return row.label; }),
                datasets: [{
                    data: data.map(function (row) { return row.value; }),
                    backgroundColor: palette,
                    borderColor: cssVar("--surface", "#ffffff"),
                    borderWidth: 2,
                    hoverOffset: 6
                }]
            },
            options: options
        }));
    }

    function renderBar(canvas, optionsFactory) {
        var data = readSeries(canvas.dataset.series);
        if (!data.length) return null;

        var options = optionsFactory();
        options.scales = cartesianScales();
        options.plugins.legend.display = false;

        return track(new Chart(canvas, {
            type: "bar",
            data: {
                labels: data.map(function (row) { return row.label; }),
                datasets: [{
                    data: data.map(function (row) { return row.value; }),
                    backgroundColor: cssVar("--primary", "#6366f1"),
                    borderRadius: 8,
                    maxBarThickness: 44
                }]
            },
            options: options
        }));
    }

    function renderAll() {
        if (typeof Chart === "undefined") return;
        destroyAll();
        document.querySelectorAll("canvas[data-chart]").forEach(function (canvas) {
            var type = canvas.dataset.chart;
            if (type === "compare") renderCompare(canvas, baseOptions);
            else if (type === "doughnut") renderDoughnut(canvas, baseOptions);
            else if (type === "bar") renderBar(canvas, baseOptions);
        });
    }

    document.addEventListener("DOMContentLoaded", renderAll);
    document.addEventListener("themechange", function () {
        /* allow CSS variables to settle before re-rendering */
        window.setTimeout(renderAll, 30);
    });

    window.FinCharts = { render: renderAll };
})();
