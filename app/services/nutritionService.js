import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// This service uses Edamam Food Database API for nutrition analysis
// Sign up at https://www.edamam.com/ to get API credentials

const EDAMAM_API_ID = 'YOUR_EDAMAM_API_ID';
const EDAMAM_API_KEY = 'YOUR_EDAMAM_API_KEY';

// Alternative: Use Clarifai for image recognition
const CLARIFAI_PAT = 'YOUR_CLARIFAI_PAT';
const CLARIFAI_USER_ID = 'YOUR_CLARIFAI_USER_ID';
const CLARIFAI_APP_ID = 'your-app-id';
const CLARIFAI_MODEL_ID = 'food-item-recognition';

export const nutritionService = {
  // Recognize food from image using Clarifai
  recognizeFoodFromImage: async (imageUrl) => {
    // Return mock data if API keys not configured
    console.log('Food recognition - returning mock data (no API configured)');
    return ['apple', 'chicken', 'rice'];
  },

  // Get nutrition info for food using Edamam API
  getNutritionInfo: async (foodQuery) => {
    // Return mock data if API keys not configured
    console.log(`Getting nutrition for: ${foodQuery} - returning mock data`);
    return {
      calories: 150,
      totalNutrients: {
        PROCNT: { quantity: 10 },
        CHOCDF: { quantity: 20 },
        FAT: { quantity: 5 },
        FIBTG: { quantity: 3 },
        VITA_RAE: { quantity: 100 },
        VITC: { quantity: 50 },
        VITD: { quantity: 10 },
        CA: { quantity: 200 },
        FE: { quantity: 2 },
        K: { quantity: 300 },
      },
    };
  },

  // Analyze complete meal
  analyzeMeal: async (foodItems) => {
    try {
      const nutritionData = [];
      let totalNutrients = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
      };

      for (const food of foodItems) {
        const nutrition = await this.getNutritionInfo(food);
        const totalNutr = nutrition.totalNutrients;

        const foodNutrition = {
          food: food,
          calories: nutrition.calories || 0,
          protein: totalNutr.PROCNT?.quantity || 0,
          carbs: totalNutr.CHOCDF?.quantity || 0,
          fat: totalNutr.FAT?.quantity || 0,
          fiber: totalNutr.FIBTG?.quantity || 0,
          vitamins: {
            vitaminA: totalNutr.VITA_RAE?.quantity || 0,
            vitaminC: totalNutr.VITC?.quantity || 0,
            vitaminD: totalNutr.VITD?.quantity || 0,
          },
          minerals: {
            calcium: totalNutr.CA?.quantity || 0,
            iron: totalNutr.FE?.quantity || 0,
            potassium: totalNutr.K?.quantity || 0,
          },
        };

        nutritionData.push(foodNutrition);

        // Sum up total nutrients
        totalNutrients.calories += foodNutrition.calories;
        totalNutrients.protein += foodNutrition.protein;
        totalNutrients.carbs += foodNutrition.carbs;
        totalNutrients.fat += foodNutrition.fat;
        totalNutrients.fiber += foodNutrition.fiber;
      }

      return {
        foodItems: nutritionData,
        totalNutrients: totalNutrients,
        macroRatio: {
          proteinPercent: (totalNutrients.protein * 4) / (totalNutrients.calories || 1) * 100,
          carbsPercent: (totalNutrients.carbs * 4) / (totalNutrients.calories || 1) * 100,
          fatPercent: (totalNutrients.fat * 9) / (totalNutrients.calories || 1) * 100,
        },
      };
    } catch (error) {
      console.error('Error analyzing meal:', error);
      throw new Error('Failed to analyze meal');
    }
  },

  // Save meal analysis
  saveMealAnalysis: async (uid, mealData) => {
    try {
      const key = `meals_${uid}`;
      const raw = await AsyncStorage.getItem(key);
      const meals = raw ? JSON.parse(raw) : [];
      const entry = { id: `${Date.now()}_${Math.floor(Math.random() * 10000)}`, ...mealData, createdAt: new Date().toISOString() };
      meals.push(entry);
      await AsyncStorage.setItem(key, JSON.stringify(meals));
      return entry.id;
    } catch (error) {
      console.error('Error saving meal:', error);
      throw new Error('Failed to save meal');
    }
  },

  // Get meal history
  getMealHistory: async (uid, days = 7) => {
    try {
      const key = `meals_${uid}`;
      const raw = await AsyncStorage.getItem(key);
      const meals = raw ? JSON.parse(raw) : [];
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - days);
      return meals.filter((m) => new Date(m.createdAt) >= sevenDaysAgo);
    } catch (error) {
      console.error('Error fetching meal history:', error);
      throw new Error('Failed to fetch meal history');
    }
  },
};
