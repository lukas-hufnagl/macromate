"""
MacroMate – Ernährungsform & Allergien
Filter gelten für eingebaute UND eigene Rezepte.
"""
from datetime import date, timedelta

from app.services.builtin_recipes import matches_preferences, get_builtin_recipes_for_generation
from tests.conftest import create_test_recipe

GOALS = {"calories": 2000, "protein": 150, "fat": 65, "carbs": 250}


class TestMatchesPreferences:
    def test_short_keyword_needs_whole_word(self):
        # "ei" darf nicht in "Reis" oder "Weizentortilla" anschlagen
        assert matches_preferences("vegan", ["Reis", "Weizentortilla"], None, ["ei"])
        assert not matches_preferences("vegetarisch", ["Ei", "Spinat"], None, ["ei"])
        assert not matches_preferences("vegetarisch", ["Eier (Größe M)"], None, ["ei"])

    def test_fish_allergy_excludes_fish_category(self):
        assert not matches_preferences("fisch", ["Kartoffeln"], None, ["fisch"])
        assert not matches_preferences("fleisch", ["Fischsoße"], None, ["fisch"])

    def test_diet(self):
        assert matches_preferences("vegan", [], "vegetarisch", [])
        assert not matches_preferences("fleisch", [], "vegetarisch", [])
        assert matches_preferences("fisch", [], "pescetarisch", [])
        assert matches_preferences("fleisch", [], "keine", [])

    def test_builtin_vegan_only_vegan(self):
        res = get_builtin_recipes_for_generation(diet_type="vegan")
        assert res and all(r["category"] == "vegan" for r in res)


class TestPlanRespectsPreferences:
    def test_own_meat_recipe_not_planned_after_switching_to_vegetarian(self, client, auth_headers):
        create_test_recipe(client, auth_headers, "Omas Schnitzel",
                           calories=700, protein=45, fat=30, carbs=50,
                           category="fleisch", meal_type="hauptgericht",
                           ingredients=[{"name": "Schweineschnitzel", "quantity": 200, "unit": "g"}])
        client.put("/api/profile", json={"diet_type": "vegetarisch"}, headers=auth_headers)

        for offset in range(1, 4):
            d = (date.today() + timedelta(days=offset)).isoformat()
            res = client.post("/api/mealplans/generate", json={"date": d, "goals": GOALS}, headers=auth_headers)
            assert res.status_code == 200
            cats = {e["recipe"]["category"] for e in res.json()["entries"]}
            assert cats <= {"vegan", "vegetarisch"}
