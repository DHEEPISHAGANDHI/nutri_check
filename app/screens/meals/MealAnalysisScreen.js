import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { nutritionService } from '../../services/nutritionService';
import { AuthContext } from '../../context/AuthContext';

const MealAnalysisScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recognizedFoods, setRecognizedFoods] = useState([]);
  const [nutritionData, setNutritionData] = useState(null);
  const { user } = React.useContext(AuthContext);

  const pickImageFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        setRecognizedFoods([]);
        setNutritionData(null);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const takePhotoWithCamera = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        setRecognizedFoods([]);
        setNutritionData(null);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setLoading(true);
    try {
      // Recognize foods from image
      const foods = await nutritionService.recognizeFoodFromImage(selectedImage);
      setRecognizedFoods(foods);

      // Get nutrition info
      if (foods.length > 0) {
        const nutrition = await nutritionService.analyzeMeal(foods);
        setNutritionData(nutrition);
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to analyze image');
      console.log('Analysis error:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveMeal = async () => {
    if (!nutritionData) {
      Alert.alert('Error', 'Analyze meal first');
      return;
    }

    setLoading(true);
    try {
      await nutritionService.saveMealAnalysis(user, {
        foodItems: recognizedFoods,
        ...nutritionData,
        imageUrl: selectedImage,
      });

      Alert.alert('Success', 'Meal saved to your history!');
      setSelectedImage(null);
      setRecognizedFoods([]);
      setNutritionData(null);
    } catch (error) {
      Alert.alert('Error', 'Failed to save meal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Image Selection Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select or Take a Photo</Text>

        {selectedImage ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: selectedImage }} style={styles.image} />
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => {
                setSelectedImage(null);
                setRecognizedFoods([]);
                setNutritionData(null);
              }}
            >
              <Ionicons name="close" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="image" size={48} color="#ddd" />
            <Text style={styles.placeholderText}>No image selected</Text>
          </View>
        )}

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={pickImageFromGallery}
            disabled={loading}
          >
            <Ionicons name="image-outline" size={20} color="#fff" />
            <Text style={styles.buttonText}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={takePhotoWithCamera}
            disabled={loading}
          >
            <Ionicons name="camera-outline" size={20} color="#fff" />
            <Text style={styles.buttonText}>Camera</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Analyze Button */}
      {selectedImage && (
        <TouchableOpacity
          style={[styles.analyzeButton, loading && styles.buttonDisabled]}
          onPress={analyzeImage}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="sparkles" size={20} color="#fff" />
              <Text style={styles.analyzeButtonText}>Analyze Meal</Text>
            </>
          )}
        </TouchableOpacity>
      )}

      {/* Recognized Foods */}
      {recognizedFoods.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recognized Foods</Text>
          {recognizedFoods.map((food, index) => (
            <View key={index} style={styles.foodTag}>
              <Text style={styles.foodTagText}>{food}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Nutrition Analysis */}
      {nutritionData && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nutrition Analysis</Text>

          {/* Total Nutrition */}
          <View style={styles.nutritionBox}>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionLabel}>Calories</Text>
              <Text style={styles.nutritionValue}>
                {Math.round(nutritionData.totalNutrients.calories)}
              </Text>
              <Text style={styles.nutritionUnit}>kcal</Text>
            </View>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionLabel}>Protein</Text>
              <Text style={styles.nutritionValue}>
                {Math.round(nutritionData.totalNutrients.protein)}
              </Text>
              <Text style={styles.nutritionUnit}>g</Text>
            </View>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionLabel}>Carbs</Text>
              <Text style={styles.nutritionValue}>
                {Math.round(nutritionData.totalNutrients.carbs)}
              </Text>
              <Text style={styles.nutritionUnit}>g</Text>
            </View>
            <View style={styles.nutritionItem}>
              <Text style={styles.nutritionLabel}>Fat</Text>
              <Text style={styles.nutritionValue}>
                {Math.round(nutritionData.totalNutrients.fat)}
              </Text>
              <Text style={styles.nutritionUnit}>g</Text>
            </View>
          </View>

          {/* Macro Ratio */}
          <View style={styles.macroSection}>
            <Text style={styles.macroTitle}>Macro Breakdown</Text>
            <View style={styles.macroBar}>
              <View
                style={[
                  styles.macroPart,
                  {
                    width: `${nutritionData.macroRatio.proteinPercent}%`,
                    backgroundColor: '#FF6B6B',
                  },
                ]}
              />
              <View
                style={[
                  styles.macroPart,
                  {
                    width: `${nutritionData.macroRatio.carbsPercent}%`,
                    backgroundColor: '#4ECDC4',
                  },
                ]}
              />
              <View
                style={[
                  styles.macroPart,
                  {
                    width: `${nutritionData.macroRatio.fatPercent}%`,
                    backgroundColor: '#FFD89B',
                  },
                ]}
              />
            </View>

            <View style={styles.macroLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.colorBox, { backgroundColor: '#FF6B6B' }]} />
                <Text style={styles.legendText}>
                  Protein {Math.round(nutritionData.macroRatio.proteinPercent)}%
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.colorBox, { backgroundColor: '#4ECDC4' }]} />
                <Text style={styles.legendText}>
                  Carbs {Math.round(nutritionData.macroRatio.carbsPercent)}%
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.colorBox, { backgroundColor: '#FFD89B' }]} />
                <Text style={styles.legendText}>
                  Fat {Math.round(nutritionData.macroRatio.fatPercent)}%
                </Text>
              </View>
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.saveButton, loading && styles.buttonDisabled]}
            onPress={saveMeal}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.saveButtonText}>Save This Meal</Text>
              </>
            )}
          </TouchableOpacity>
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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 12,
  },
  imagePlaceholder: {
    width: '100%',
    height: 250,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: 15,
  },
  placeholderText: {
    color: '#999',
    marginTop: 10,
  },
  clearButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4ECDC4',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  analyzeButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  analyzeButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  foodTag: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    display: 'inline-block',
  },
  foodTagText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  nutritionBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  nutritionItem: {
    alignItems: 'center',
    flex: 1,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  nutritionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  nutritionUnit: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  macroSection: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  macroTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  macroBar: {
    flexDirection: 'row',
    height: 20,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
  },
  macroPart: {
    flex: 1,
  },
  macroLegend: {
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorBox: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
  saveButton: {
    backgroundColor: '#4ECDC4',
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default MealAnalysisScreen;
