/* Charts - theme-aware Chart.js helpers. */
(function () {
    var charts = [];
    var palette = [
        "#cda968", "#86b892", "#d8be86", "#9aa8ba", "#cf7f74",
        "#e6d3a8", "#8f6530", "#b5d7bd", "#e6ada4", "#c7d0db"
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
        var muted = cssVar("--text-muted", "#8a8278");
        var border = cssVar("--border", "rgba(205,169,104,0.14)");
        var surface = cssVar("--surface", "#111111");
        var text = cssVar("--text", "#f5f1ea");
        var font = bodyFont();

        return {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 500 },
            interaction: { mode: "index", intersect: false },
            plugins: {
                legend: {
                    labels: {
                        color: muted,
                        font: { family: font, size: 12 },
                        usePointStyle: true,
                        pointStyle: "circle",
                        boxWidth: 8,
                        padding: 16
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
                    displayColors: true,
                    titleFont: { family: font, weight: "500" },
                    bodyFont: { family: font },
                    callbacks: {
                        label: function (ctx) {
                            var value = ctx.parsed && ctx.parsed.y != null ? ctx.parsed.y : ctx.parsed;
                            var label = ctx.label ? ctx.label + ": " : "";
                            return " " + label + formatNumber(value);
                        }
                    }
                }
            }
        };
    }

    function cartesianScales() {
        var muted = cssVar("--text-muted", "#8a8278");
        var border = cssVar("--border", "rgba(205,169,104,0.14)");
        var font = bodyFont();
        return {
            x: {
                grid: { display: false },
                border: { display: false },
                ticks: { color: muted, font: { family: font, size: 11 } }
            },
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: border, drawTicks: false },
                ticks: {
                    color: muted,
                    padding: 10,
                    precision: 0,
                    font: { family: font, size: 11 },
                    callback: function (value) { return formatNumber(value); }
                }
            }
        };
    }

    function track(chart) { charts.push(chart); return chart; }

    function destroyAll() {
        charts.forEach(function (chart) { try { chart.destroy(); } catch (e) { /* noop */ } });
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
                    backgroundColor: [cssVar("--success", "#86b892"), cssVar("--danger", "#cf7f74")],
                    borderRadius: 8,
                    borderSkipped: false,
                    maxBarThickness: 88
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
        options.cutout = "68%";
        options.plugins.legend.position = "bottom";
        options.plugins.tooltip.callbacks.label = function (ctx) {
            return " " + (ctx.label || "") + ": " + formatNumber(ctx.parsed);
        };

        return track(new Chart(canvas, {
            type: "doughnut",
            data: {
                labels: data.map(function (row) { return row.label; }),
                datasets: [{
                    data: data.map(function (row) { return row.value; }),
                    backgroundColor: palette,
                    borderColor: cssVar("--surface", "#111111"),
                    borderWidth: 3,
                    hoverOffset: 6,
                    spacing: 2,
                    borderRadius: 4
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
                    backgroundColor: cssVar("--primary", "#cda968"),
                    borderRadius: 8,
                    borderSkipped: false,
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
        window.setTimeout(renderAll, 40);
    });

    window.FinCharts = { render: renderAll };
})();
