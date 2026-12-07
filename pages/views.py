from django.views.generic import TemplateView

from core.mixins import UserOwnedMixin
from dashboard.views import MonthlyDashboardView


class BudgetView(UserOwnedMixin, TemplateView):
    template_name = "pages/budget.html"


class GoalsView(UserOwnedMixin, TemplateView):
    template_name = "pages/goals.html"


class AssistantView(UserOwnedMixin, TemplateView):
    template_name = "pages/assistant.html"


class SettingsView(UserOwnedMixin, TemplateView):
    template_name = "pages/settings.html"


class ReportsView(MonthlyDashboardView):
    template_name = "pages/reports.html"

    def get_context_data(self, **kwargs):
        ctx = super().get_context_data(**kwargs)
        self._add_percent(ctx["expense_breakdown"], ctx["total_expense"])
        self._add_percent(ctx["income_breakdown"], ctx["total_income"])
        return ctx

    @staticmethod
    def _add_percent(breakdown, total):
        total = total or 0
        for row in breakdown:
            row["percent"] = int(row["total"] * 100 / total) if total else 0
