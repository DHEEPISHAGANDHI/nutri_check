// Validation utilities for the app

export const validators = {
  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Password validation - minimum 6 characters
  isValidPassword: (password) => {
    return password && password.length >= 6;
  },

  // Name validation - at least 2 characters
  isValidName: (name) => {
    return name && name.trim().length >= 2;
  },

  // BMI calculation
  calculateBMI: (weight, height) => {
    // weight in kg, height in cm
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return parseFloat(bmi.toFixed(1));
  },

  // BMI category
  getBMICategory: (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal Weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  },

  // Daily calorie estimate (Mifflin-St Jeor equation)
  calculateDailyCalories: (weight, height, age, gender, activityLevel) => {
    let bmr;

    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      veryActive: 1.725,
      extremelyActive: 1.9,
    };

    const multiplier = activityMultipliers[activityLevel] || 1.55;
    return Math.round(bmr * multiplier);
  },

  // Macro recommendations (in grams)
  getMacroRecommendations: (calories, dietaryGoal) => {
    const recommendations = {
      weightLoss: { protein: 1.6, carbs: 0.4, fat: 0.8 }, // grams per kg body weight
      maintenance: { protein: 1.2, carbs: 0.5, fat: 0.8 },
      muscleGain: { protein: 1.8, carbs: 0.6, fat: 0.9 },
      fitness: { protein: 1.4, carbs: 0.5, fat: 0.8 },
      balanced: { protein: 1.2, carbs: 0.5, fat: 0.8 },
    };

    return recommendations[dietaryGoal] || recommendations.balanced;
  },

  // Format number
  formatNumber: (num) => {
    return Math.round(num * 100) / 100;
  },

  // Format date
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  },

  // Validate health profile data
  validateHealthProfile: (data) => {
    const errors = {};

    if (!data.age || data.age < 10 || data.age > 120) {
      errors.age = 'Valid age required (10-120)';
    }

    if (!data.height || data.height < 50 || data.height > 300) {
      errors.height = 'Valid height required (50-300 cm)';
    }

    if (!data.weight || data.weight < 20 || data.weight > 500) {
      errors.weight = 'Valid weight required (20-500 kg)';
    }

    if (!data.gender) {
      errors.gender = 'Gender is required';
    }

    if (!data.activityLevel) {
      errors.activityLevel = 'Activity level is required';
    }

    if (!data.dietaryGoal) {
      errors.dietaryGoal = 'Dietary goal is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  // Get health status message
  getHealthStatusMessage: (bmi, activityLevel) => {
    const bmiCategory = this.getBMICategory(bmi);
    const messages = {
      'Underweight': 'Focus on nutrient-dense foods and strength training.',
      'Normal Weight': 'Great! Maintain your current lifestyle.',
      'Overweight': 'Consider increasing activity and monitoring portions.',
      'Obese': 'Consult a healthcare professional for a personalized plan.',
    };

    return messages[bmiCategory] || 'Keep tracking your nutrition!';
  },
};

export default validators;
