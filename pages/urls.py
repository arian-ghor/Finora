from django.urls import path

from pages import views

app_name = "pages"

urlpatterns = [
    path("budget/", views.BudgetView.as_view(), name="budget"),
    path("reports/", views.ReportsView.as_view(), name="reports"),
    path("goals/", views.GoalsView.as_view(), name="goals"),
    path("assistant/", views.AssistantView.as_view(), name="assistant"),
    path("settings/", views.SettingsView.as_view(), name="settings"),
]
