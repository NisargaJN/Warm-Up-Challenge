const RECIPES = {
  breakfast: [
    {
      id: "b1",
      name: "Avocado Toast with Egg",
      ingredients: [
        { item: "Bread", qty: 2, unit: "slices", price: 0.40 },
        { item: "Avocado", qty: 1, unit: "whole", price: 1.50 },
        { item: "Egg", qty: 2, unit: "whole", price: 0.60 },
        { item: "Salt", qty: 1, unit: "pinch", price: 0.01 },
        { item: "Pepper", qty: 1, unit: "pinch", price: 0.01 }
      ],
      tags: ["vegetarian", "quick"],
      prepTime: 10,
      calories: 350
    },
    {
      id: "b2",
      name: "Overnight Oats",
      ingredients: [
        { item: "Oats", qty: 0.5, unit: "cup", price: 0.30 },
        { item: "Milk", qty: 0.5, unit: "cup", price: 0.25 },
        { item: "Honey", qty: 1, unit: "tbsp", price: 0.20 },
        { item: "Banana", qty: 1, unit: "whole", price: 0.30 },
        { item: "Chia Seeds", qty: 1, unit: "tbsp", price: 0.35 }
      ],
      tags: ["vegetarian", "meal-prep"],
      prepTime: 5,
      calories: 300
    },
    {
      id: "b3",
      name: "Smoothie Bowl",
      ingredients: [
        { item: "Frozen Berries", qty: 1, unit: "cup", price: 1.20 },
        { item: "Banana", qty: 1, unit: "whole", price: 0.30 },
        { item: "Greek Yogurt", qty: 0.5, unit: "cup", price: 0.75 },
        { item: "Granola", qty: 0.25, unit: "cup", price: 0.50 },
        { item: "Honey", qty: 1, unit: "tbsp", price: 0.20 }
      ],
      tags: ["vegetarian", "quick"],
      prepTime: 5,
      calories: 320
    },
    {
      id: "b4",
      name: "Scrambled Eggs with Toast",
      ingredients: [
        { item: "Egg", qty: 3, unit: "whole", price: 0.90 },
        { item: "Bread", qty: 2, unit: "slices", price: 0.40 },
        { item: "Butter", qty: 1, unit: "tbsp", price: 0.15 },
        { item: "Salt", qty: 1, unit: "pinch", price: 0.01 },
        { item: "Chives", qty: 1, unit: "tsp", price: 0.10 }
      ],
      tags: ["vegetarian", "quick", "protein"],
      prepTime: 8,
      calories: 380
    },
    {
      id: "b5",
      name: "Pancakes with Maple Syrup",
      ingredients: [
        { item: "Flour", qty: 1, unit: "cup", price: 0.20 },
        { item: "Milk", qty: 0.75, unit: "cup", price: 0.38 },
        { item: "Egg", qty: 1, unit: "whole", price: 0.30 },
        { item: "Butter", qty: 2, unit: "tbsp", price: 0.30 },
        { item: "Maple Syrup", qty: 2, unit: "tbsp", price: 0.60 }
      ],
      tags: ["vegetarian"],
      prepTime: 15,
      calories: 420
    }
  ],
  lunch: [
    {
      id: "l1",
      name: "Chicken Caesar Salad",
      ingredients: [
        { item: "Chicken Breast", qty: 1, unit: "whole", price: 2.50 },
        { item: "Romaine Lettuce", qty: 1, unit: "head", price: 1.20 },
        { item: "Parmesan Cheese", qty: 0.25, unit: "cup", price: 1.00 },
        { item: "Croutons", qty: 0.5, unit: "cup", price: 0.40 },
        { item: "Caesar Dressing", qty: 2, unit: "tbsp", price: 0.50 }
      ],
      tags: ["protein", "low-carb"],
      prepTime: 15,
      calories: 450
    },
    {
      id: "l2",
      name: "Veggie Wrap",
      ingredients: [
        { item: "Tortilla", qty: 1, unit: "whole", price: 0.50 },
        { item: "Hummus", qty: 2, unit: "tbsp", price: 0.40 },
        { item: "Cucumber", qty: 0.5, unit: "whole", price: 0.30 },
        { item: "Tomato", qty: 1, unit: "whole", price: 0.50 },
        { item: "Feta Cheese", qty: 2, unit: "tbsp", price: 0.60 },
        { item: "Spinach", qty: 0.5, unit: "cup", price: 0.40 }
      ],
      tags: ["vegetarian", "quick"],
      prepTime: 10,
      calories: 380
    },
    {
      id: "l3",
      name: "Tomato Soup with Grilled Cheese",
      ingredients: [
        { item: "Canned Tomatoes", qty: 1, unit: "can", price: 1.00 },
        { item: "Onion", qty: 0.5, unit: "whole", price: 0.25 },
        { item: "Garlic", qty: 2, unit: "cloves", price: 0.10 },
        { item: "Bread", qty: 2, unit: "slices", price: 0.40 },
        { item: "Cheddar Cheese", qty: 2, unit: "slices", price: 0.80 },
        { item: "Butter", qty: 1, unit: "tbsp", price: 0.15 }
      ],
      tags: ["vegetarian", "comfort"],
      prepTime: 25,
      calories: 520
    },
    {
      id: "l4",
      name: "Tuna Poke Bowl",
      ingredients: [
        { item: "Canned Tuna", qty: 1, unit: "can", price: 1.80 },
        { item: "Rice", qty: 1, unit: "cup", price: 0.30 },
        { item: "Soy Sauce", qty: 2, unit: "tbsp", price: 0.20 },
        { item: "Avocado", qty: 0.5, unit: "whole", price: 0.75 },
        { item: "Edamame", qty: 0.25, unit: "cup", price: 0.50 },
        { item: "Sesame Seeds", qty: 1, unit: "tsp", price: 0.15 }
      ],
      tags: ["protein"],
      prepTime: 15,
      calories: 480
    },
    {
      id: "l5",
      name: "Peanut Butter & Jelly Sandwich",
      ingredients: [
        { item: "Bread", qty: 2, unit: "slices", price: 0.40 },
        { item: "Peanut Butter", qty: 2, unit: "tbsp", price: 0.30 },
        { item: "Jam", qty: 2, unit: "tbsp", price: 0.25 }
      ],
      tags: ["vegetarian", "quick", "budget"],
      prepTime: 5,
      calories: 400
    }
  ],
  dinner: [
    {
      id: "d1",
      name: "Spaghetti Bolognese",
      ingredients: [
        { item: "Spaghetti", qty: 200, unit: "g", price: 0.60 },
        { item: "Ground Beef", qty: 200, unit: "g", price: 2.80 },
        { item: "Canned Tomatoes", qty: 1, unit: "can", price: 1.00 },
        { item: "Onion", qty: 1, unit: "whole", price: 0.50 },
        { item: "Garlic", qty: 3, unit: "cloves", price: 0.15 },
        { item: "Parmesan Cheese", qty: 0.25, unit: "cup", price: 1.00 },
        { item: "Olive Oil", qty: 1, unit: "tbsp", price: 0.20 }
      ],
      tags: ["comfort", "protein"],
      prepTime: 30,
      calories: 650
    },
    {
      id: "d2",
      name: "Stir-Fry Tofu with Vegetables",
      ingredients: [
        { item: "Tofu", qty: 200, unit: "g", price: 1.50 },
        { item: "Bell Pepper", qty: 1, unit: "whole", price: 0.80 },
        { item: "Broccoli", qty: 1, unit: "cup", price: 0.70 },
        { item: "Soy Sauce", qty: 2, unit: "tbsp", price: 0.20 },
        { item: "Rice", qty: 1, unit: "cup", price: 0.30 },
        { item: "Sesame Oil", qty: 1, unit: "tsp", price: 0.15 },
        { item: "Ginger", qty: 1, unit: "tsp", price: 0.10 }
      ],
      tags: ["vegetarian", "healthy"],
      prepTime: 20,
      calories: 480
    },
    {
      id: "d3",
      name: "Baked Salmon with Roasted Vegetables",
      ingredients: [
        { item: "Salmon Fillet", qty: 1, unit: "whole", price: 4.50 },
        { item: "Broccoli", qty: 1, unit: "cup", price: 0.70 },
        { item: "Sweet Potato", qty: 1, unit: "whole", price: 0.80 },
        { item: "Olive Oil", qty: 1, unit: "tbsp", price: 0.20 },
        { item: "Lemon", qty: 0.5, unit: "whole", price: 0.25 },
        { item: "Garlic", qty: 2, unit: "cloves", price: 0.10 }
      ],
      tags: ["healthy", "protein"],
      prepTime: 25,
      calories: 550
    },
    {
      id: "d4",
      name: "Chicken Tacos",
      ingredients: [
        { item: "Chicken Thigh", qty: 2, unit: "whole", price: 2.00 },
        { item: "Tortilla", qty: 4, unit: "whole", price: 2.00 },
        { item: "Lettuce", qty: 1, unit: "cup", price: 0.50 },
        { item: "Tomato", qty: 1, unit: "whole", price: 0.50 },
        { item: "Sour Cream", qty: 2, unit: "tbsp", price: 0.30 },
        { item: "Cheddar Cheese", qty: 0.25, unit: "cup", price: 0.60 },
        { item: "Lime", qty: 1, unit: "whole", price: 0.25 }
      ],
      tags: ["protein", "comfort"],
      prepTime: 20,
      calories: 580
    },
    {
      id: "d5",
      name: "Mushroom Risotto",
      ingredients: [
        { item: "Arborio Rice", qty: 1, unit: "cup", price: 1.00 },
        { item: "Mushrooms", qty: 200, unit: "g", price: 1.80 },
        { item: "Onion", qty: 1, unit: "whole", price: 0.50 },
        { item: "Vegetable Broth", qty: 3, unit: "cups", price: 0.90 },
        { item: "Parmesan Cheese", qty: 0.25, unit: "cup", price: 1.00 },
        { item: "Butter", qty: 2, unit: "tbsp", price: 0.30 },
        { item: "White Wine", qty: 0.25, unit: "cup", price: 0.80 }
      ],
      tags: ["vegetarian", "comfort"],
      prepTime: 35,
      calories: 520
    },
    {
      id: "d6",
      name: "Mac and Cheese",
      ingredients: [
        { item: "Elbow Pasta", qty: 200, unit: "g", price: 0.50 },
        { item: "Cheddar Cheese", qty: 1, unit: "cup", price: 1.20 },
        { item: "Milk", qty: 0.5, unit: "cup", price: 0.25 },
        { item: "Butter", qty: 2, unit: "tbsp", price: 0.30 },
        { item: "Flour", qty: 2, unit: "tbsp", price: 0.05 },
        { item: "Breadcrumbs", qty: 0.25, unit: "cup", price: 0.30 }
      ],
      tags: ["vegetarian", "comfort", "budget"],
      prepTime: 25,
      calories: 600
    }
  ]
};

const SUBSTITUTIONS = {
  "Chicken Breast": ["Turkey Breast", "Tofu", "Chickpeas"],
  "Chicken Thigh": ["Pork Loin", "Turkey Thigh", "Tofu"],
  "Ground Beef": ["Ground Turkey", "Lentils", "Tofu Crumbles"],
  "Salmon Fillet": ["Trout Fillet", "Tuna Steak", "Tofu (for plant-based)"],
  "Canned Tuna": ["Canned Salmon", "Chickpeas", "Shredded Chicken"],
  "Egg": ["Flax Egg", "Chia Egg", "Applesauce"],
  "Milk": ["Oat Milk", "Almond Milk", "Soy Milk"],
  "Butter": ["Olive Oil", "Coconut Oil", "Avocado"],
  "Cheddar Cheese": ["Gouda", "Mozzarella", "Nutritional Yeast"],
  "Parmesan Cheese": ["Pecorino Romano", "Nutritional Yeast", "Asiago"],
  "Feta Cheese": ["Goat Cheese", "Ricotta", "Cottage Cheese"],
  "Bread": ["Tortilla", "Lettuce Wrap", "Rice Cakes"],
  "Sour Cream": ["Greek Yogurt", "Cashew Cream", "Avocado"],
  "Tofu": ["Tempeh", "Chickpeas", "Paneer"],
  "White Wine": ["Chicken Broth", "Apple Cider Vinegar + Water", "Grape Juice"],
  "Honey": ["Maple Syrup", "Agave Nectar", "Date Syrup"],
  "Romaine Lettuce": ["Kale", "Spinach", "Mixed Greens"],
  "Peanut Butter": ["Almond Butter", "Sunflower Seed Butter", "Tahini"],
  "Tortilla": ["Lettuce Wrap", "Pita Bread", "Rice Paper"],
  "Hummus": ["Baba Ganoush", "White Bean Dip", "Guacamole"],
  "Arborio Rice": ["Short Grain Rice", "Carnaroli Rice", "Pearl Barley"],
  "Flour": ["Almond Flour", "Oat Flour", "Coconut Flour"],
  "Maple Syrup": ["Honey", "Agave Nectar", "Date Syrup"]
};

const BUDGET_TIERS = {
  thrifty: { label: "Thrifty", maxPerDay: 10 },
  moderate: { label: "Moderate", maxPerDay: 20 },
  generous: { label: "Generous", maxPerDay: 35 }
};
