import { getMealDishes } from "../getMealDishes";
import { type DishResponse, type MealSlotResponse } from "../../types/menu";

const makeDish = (titleFr: string, titleEn: string): DishResponse => ({
  id: 1,
  titleFr,
  titleEn,
  imageUrl: null,
  recipeId: null,
});

describe("getMealDishes", () => {
  describe("breakfast", () => {
    const breakfast = {
      meal: makeDish("Pain complet", "Whole grain bread"),
      fruit: makeDish("Banane", "Banana"),
    };

    it("should return french titles when lang is fr", () => {
      expect(getMealDishes(breakfast, "fr")).toEqual(["Pain complet", "Banane"]);
    });

    it("should return english titles when lang is en", () => {
      expect(getMealDishes(breakfast, "en")).toEqual(["Whole grain bread", "Banana"]);
    });
  });

  describe("main meal", () => {
    const meal: MealSlotResponse = {
      maindish: makeDish("Poulet rôti", "Roast chicken"),
      garniture: makeDish("Riz", "Rice"),
      starter: makeDish("Salade verte", "Green salad"),
      dessert: null,
    };

    it("should return all non-null dishes in french", () => {
      expect(getMealDishes(meal, "fr")).toEqual(["Salade verte", "Poulet rôti", "Riz"]);
    });

    it("should filter out null dishes (dessert here)", () => {
      const result = getMealDishes(meal, "fr");
      expect(result).not.toContain(null);
      expect(result).toHaveLength(3);
    });

    it("should return only maindish when all optional dishes are null", () => {
      const minimal: MealSlotResponse = {
        maindish: makeDish("Poulet rôti", "Roast chicken"),
        garniture: null,
        starter: null,
        dessert: null,
      };
      expect(getMealDishes(minimal, "fr")).toEqual(["Poulet rôti"]);
    });
  });
});
