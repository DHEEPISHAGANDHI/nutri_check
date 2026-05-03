import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  FlatList,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { nutritionService } from '../../services/nutritionService';
import { AuthContext } from '../../context/AuthContext';
import moment from 'moment';

const MealHistoryScreen = () => {
  const [loading, setLoading] = useState(true);
  const [meals, setMeals] = useState([]);
  const [summary, setSummary] = useState(null);
  const { user } = React.useContext(AuthContext);

  useEffect(() => {
    loadMealHistory();
  }, []);

  const loadMealHistory = async () => {
    try {
      const mealData = await nutritionService.getMealHistory(user, 7);
      setMeals(mealData);
      calculateSummary(mealData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load meal history');
    } finally {
      setLoading(false);
    }
  };

  const calculateSummary = (mealData) => {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    mealData.forEach((meal) => {
      if (meal.totalNutrients) {
        totalCalories += meal.totalNutrients.calories || 0;
        totalProtein += meal.totalNutrients.protein || 0;
        totalCarbs += meal.totalNutrients.carbs || 0;
        totalFat += meal.totalNutrients.fat || 0;
      }
    });

    setSummary({
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein),
      totalCarbs: Math.round(totalCarbs),
      totalFat: Math.round(totalFat),
      averageCaloriesPerMeal: mealData.length > 0 ? Math.round(totalCalories / mealData.length) : 0,
    });
  };

  const renderMealItem = ({ item }) => (
    <View style={styles.mealCard}>
      {item.imageUrl && (
        <Image source={{ uri: item.imageUrl }} style={styles.mealImage} />
      )}

      <View style={styles.mealContent}>
        <Text style={styles.mealDate}>{moment(item.createdAt).format('MMM D, YYYY')}</Text>
        <Text style={styles.mealTime}>{moment(item.createdAt).format('h:mm A')}</Text>

        <View style={styles.foodList}>
          {item.foodItems && item.foodItems.length > 0 ? (
            <>
              <Text style={styles.foodsLabel}>Foods:</Text>
              {item.foodItems.map((food, index) => (
                <Text key={index} style={styles.foodName}>
                  • {food}
                </Text>
              ))}
            </>
          ) : null}
        </View>

        <View style={styles.mealNutrition}>
          <View style={styles.mealNutritionItem}>
            <Text style={styles.mealNutritionLabel}>Calories</Text>
            <Text style={styles.mealNutritionValue}>
              {Math.round(item.totalNutrients?.calories || 0)}
            </Text>
          </View>
          <View style={styles.mealNutritionItem}>
            <Text style={styles.mealNutritionLabel}>Protein</Text>
            <Text style={styles.mealNutritionValue}>
              {Math.round(item.totalNutrients?.protein || 0)}g
            </Text>
          </View>
          <View style={styles.mealNutritionItem}>
            <Text style={styles.mealNutritionLabel}>Carbs</Text>
            <Text style={styles.mealNutritionValue}>
              {Math.round(item.totalNutrients?.carbs || 0)}g
            </Text>
          </View>
          <View style={styles.mealNutritionItem}>
            <Text style={styles.mealNutritionLabel}>Fat</Text>
            <Text style={styles.mealNutritionValue}>
              {Math.round(item.totalNutrients?.fat || 0)}g
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Summary */}
      {summary && (
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Last 7 Days Summary</Text>

          <View style={styles.summaryBox}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Calories</Text>
              <Text style={styles.summaryValue}>{summary.totalCalories}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Avg Per Meal</Text>
              <Text style={styles.summaryValue}>{summary.averageCaloriesPerMeal}</Text>
            </View>
          </View>

          <View style={styles.summaryBox}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Protein</Text>
              <Text style={styles.summaryValue}>{summary.totalProtein}g</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Carbs</Text>
              <Text style={styles.summaryValue}>{summary.totalCarbs}g</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Fat</Text>
              <Text style={styles.summaryValue}>{summary.totalFat}g</Text>
            </View>
          </View>
        </View>
      )}

      {/* Meals List */}
      {meals.length > 0 ? (
        <View style={styles.mealsSection}>
          <Text style={styles.mealsTitle}>Your Meals</Text>
          <FlatList
            scrollEnabled={false}
            data={meals}
            renderItem={renderMealItem}
            keyExtractor={(item) => item.id}
          />
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="fast-food-outline" size={64} color="#ddd" />
          <Text style={styles.emptyTitle}>No Meals Yet</Text>
          <Text style={styles.emptyDescription}>
            Start analyzing your meals to track your nutrition!
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  summarySection: {
    marginBottom: 25,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  summaryBox: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 10,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  mealsSection: {
    marginBottom: 20,
  },
  mealsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  mealCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 15,
    elevation: 2,
  },
  mealImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#f0f0f0',
  },
  mealContent: {
    padding: 15,
  },
  mealDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  mealTime: {
    fontSize: 12,
    color: '#999',
    marginBottom: 10,
  },
  foodList: {
    marginBottom: 12,
  },
  foodsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  foodName: {
    fontSize: 12,
    color: '#666',
  },
  mealNutrition: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  mealNutritionItem: {
    alignItems: 'center',
    flex: 1,
  },
  mealNutritionLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  mealNutritionValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
  },
  emptyDescription: {
    fontSize: 13,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 250,
  },
});

export default MealHistoryScreen;
