import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { authService } from '../../services/authService';
import { AuthContext } from '../../context/AuthContext';

const EditHealthProfileScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [initialData, setInitialData] = useState(null);
  const { user } = React.useContext(AuthContext);

  useEffect(() => {
    loadHealthProfile();
  }, []);

  const loadHealthProfile = async () => {
    try {
      const profile = await authService.getHealthProfile(user);
      if (profile) {
        setInitialData(profile);
      } else {
        // New user - set default values
        setInitialData({
          age: '',
          height: '',
          weight: '',
          gender: 'male',
          activityLevel: 'moderate',
          dietaryGoal: 'balanced',
          restrictions: '',
          healthIssues: '',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load health profile');
    }
  };

  const validationSchema = Yup.object().shape({
    age: Yup.number()
      .typeError('Age must be a number')
      .min(10, 'Age must be at least 10')
      .max(120, 'Age must be valid')
      .required('Age is required'),
    height: Yup.number()
      .typeError('Height must be a number')
      .min(50, 'Height must be at least 50 cm')
      .required('Height is required'),
    weight: Yup.number()
      .typeError('Weight must be a number')
      .min(20, 'Weight must be at least 20 kg')
      .required('Weight is required'),
  });

  const handleUpdateProfile = async (values) => {
    setLoading(true);
    try {
      // Calculate BMI
      const bmi = values.weight / ((values.height / 100) ** 2);

      const healthData = {
        ...values,
        bmi: parseFloat(bmi.toFixed(1)),
        updatedAt: new Date(),
      };

      await authService.setHealthProfile(user, healthData);
      Alert.alert('Success', 'Health profile updated successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!initialData) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{initialData?.completedAt ? 'Edit Health Profile' : 'Complete Your Profile'}</Text>
        <Text style={styles.subtitle}>{initialData?.completedAt ? 'Update your information' : 'Tell us about your nutrition & health'}</Text>
      </View>

      {/* Form */}
      <Formik
        initialValues={{
          age: initialData.age?.toString() || '',
          height: initialData.height?.toString() || '',
          weight: initialData.weight?.toString() || '',
          gender: initialData.gender || 'male',
          activityLevel: initialData.activityLevel || 'moderate',
          dietaryGoal: initialData.dietaryGoal || 'balanced',
          restrictions: initialData.restrictions || '',
          healthIssues: initialData.healthIssues || '',
        }}
        validationSchema={validationSchema}
        onSubmit={handleUpdateProfile}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
          <View style={styles.form}>
            {/* Age */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Age</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.age && touched.age && styles.inputError,
                ]}
                placeholder="Enter your age"
                keyboardType="number-pad"
                onChangeText={handleChange('age')}
                onBlur={handleBlur('age')}
                value={values.age}
                editable={!loading}
              />
              {errors.age && touched.age && (
                <Text style={styles.errorText}>{errors.age}</Text>
              )}
            </View>

            {/* Height */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Height (cm)</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.height && touched.height && styles.inputError,
                ]}
                placeholder="Enter your height in cm"
                keyboardType="decimal-pad"
                onChangeText={handleChange('height')}
                onBlur={handleBlur('height')}
                value={values.height}
                editable={!loading}
              />
              {errors.height && touched.height && (
                <Text style={styles.errorText}>{errors.height}</Text>
              )}
            </View>

            {/* Weight */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Weight (kg)</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.weight && touched.weight && styles.inputError,
                ]}
                placeholder="Enter your weight in kg"
                keyboardType="decimal-pad"
                onChangeText={handleChange('weight')}
                onBlur={handleBlur('weight')}
                value={values.weight}
                editable={!loading}
              />
              {errors.weight && touched.weight && (
                <Text style={styles.errorText}>{errors.weight}</Text>
              )}
            </View>

            {/* Gender */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={values.gender}
                  onValueChange={(itemValue) => setFieldValue('gender', itemValue)}
                  enabled={!loading}
                >
                  <Picker.Item label="Male" value="male" />
                  <Picker.Item label="Female" value="female" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              </View>
            </View>

            {/* Activity Level */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Activity Level</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={values.activityLevel}
                  onValueChange={(itemValue) => setFieldValue('activityLevel', itemValue)}
                  enabled={!loading}
                >
                  <Picker.Item label="Sedentary" value="sedentary" />
                  <Picker.Item label="Light Exercise" value="light" />
                  <Picker.Item label="Moderate Exercise" value="moderate" />
                  <Picker.Item label="Very Active" value="veryActive" />
                  <Picker.Item label="Extremely Active" value="extremelyActive" />
                </Picker>
              </View>
            </View>

            {/* Dietary Goal */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Dietary Goal</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={values.dietaryGoal}
                  onValueChange={(itemValue) => setFieldValue('dietaryGoal', itemValue)}
                  enabled={!loading}
                >
                  <Picker.Item label="Lose Weight" value="weightLoss" />
                  <Picker.Item label="Maintain Weight" value="maintenance" />
                  <Picker.Item label="Gain Muscle" value="muscleGain" />
                  <Picker.Item label="Get Fit" value="fitness" />
                  <Picker.Item label="Balanced Nutrition" value="balanced" />
                </Picker>
              </View>
            </View>

            {/* Dietary Restrictions */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Dietary Restrictions</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Vegan, Gluten-Free, Allergies"
                multiline
                numberOfLines={3}
                onChangeText={handleChange('restrictions')}
                onBlur={handleBlur('restrictions')}
                value={values.restrictions}
                editable={!loading}
              />
            </View>

            {/* Health Issues */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Health Issues</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Diabetes, Heart Disease, etc."
                multiline
                numberOfLines={3}
                onChangeText={handleChange('healthIssues')}
                onBlur={handleBlur('healthIssues')}
                value={values.healthIssues}
                editable={!loading}
              />
            </View>

            {/* Update Button */}
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>{initialData?.completedAt ? 'Update Profile' : 'Complete Profile'}</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  form: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#f9f9f9',
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#FF6B6B',
    backgroundColor: '#fff5f5',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    marginTop: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    overflow: 'hidden',
  },
  button: {
    backgroundColor: '#FF6B6B',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EditHealthProfileScreen;
