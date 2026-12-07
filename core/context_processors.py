from django.http import HttpRequest


def navigation(request: HttpRequest) -> dict:
    """Expose the active navigation section to every template.

    Keeps the sidebar active-state logic in one place instead of scattering
    conditionals across the navigation include.
    """
    match = getattr(request, "resolver_match", None)
    if match is None:
        return {"active_section": ""}

    namespace = match.app_name or ""
    name = match.url_name or ""

    if namespace == "dashboard":
        section = "dashboard"
    elif namespace == "banking":
        section = "transfers" if name.startswith("transfer") else "cards"
    elif namespace == "transactions":
        section = "categories" if name.startswith("category") else "transactions"
    elif namespace == "pages":
        section = name
    else:
        section = ""

    return {"active_section": section}
