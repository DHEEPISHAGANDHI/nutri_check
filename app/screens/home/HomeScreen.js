import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { authService } from '../../services/authService';
import { AuthContext } from '../../context/AuthContext';

const HomeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [healthProfile, setHealthProfile] = useState(null);
  const { user, signOut } = React.useContext(AuthContext);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const profile = await authService.getUserProfile(user);
      const health = await authService.getHealthProfile(user);

      setUserProfile(profile);
      setHealthProfile(health);

      // If health profile not completed, show it
      if (!profile?.healthProfileCompleted) {
        navigation.navigate('EditHealthProfile');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          await signOut();
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Welcome, {userProfile?.name}!</Text>
        <Text style={styles.subtitle}>
          {healthProfile ? 'Ready to track your nutrition?' : 'Let\'s set up your profile!'}
        </Text>
      </View>

      {/* Quick Stats */}
      {healthProfile && (
        <View style={styles.statsSection}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Weight</Text>
            <Text style={styles.statValue}>{healthProfile.weight} kg</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>BMI</Text>
            <Text style={styles.statValue}>{healthProfile.bmi}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Goal</Text>
            <Text style={styles.statValue}>{healthProfile.dietaryGoal}</Text>
          </View>
        </View>
      )}

      {/* Action Cards */}
      <View style={styles.cardsSection}>
        <TouchableOpacity
          style={[styles.card, { borderLeftColor: '#4ECDC4' }]}
          onPress={() => navigation.navigate('Meals', { screen: 'MealAnalysis' })}
        >
          <Ionicons name="camera" size={32} color="#4ECDC4" />
          <Text style={styles.cardTitle}>Analyze Meal</Text>
          <Text style={styles.cardDescription}>
            Upload an image of your food to analyze nutrition
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { borderLeftColor: '#95E1D3' }]}
          onPress={() => navigation.navigate('Chat')}
        >
          <Ionicons name="chatbox" size={32} color="#95E1D3" />
          <Text style={styles.cardTitle}>Ask NutriBot</Text>
          <Text style={styles.cardDescription}>
            Get personalized nutrition and health advice
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { borderLeftColor: '#F38181' }]}
          onPress={() => navigation.navigate('Meals', { screen: 'MealHistory' })}
        >
          <Ionicons name="list" size={32} color="#F38181" />
          <Text style={styles.cardTitle}>Meal History</Text>
          <Text style={styles.cardDescription}>
            View your tracked meals and nutrition summary
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { borderLeftColor: '#FFD89B' }]}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="person" size={32} color="#FFD89B" />
          <Text style={styles.cardTitle}>My Profile</Text>
          <Text style={styles.cardDescription}>
            View and edit your health information
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tips Section */}
      <View style={styles.tipsSection}>
        <Text style={styles.tipsTitle}>Today's Tip</Text>
        <View style={styles.tipBox}>
          <Ionicons name="bulb" size={24} color="#FFD89B" />
          <Text style={styles.tipText}>
            Drink at least 8 glasses of water daily for better hydration and metabolism!
          </Text>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  welcomeSection: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 20,
    paddingVertical: 30,
    paddingTop: 10,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 15,
    marginTop: 15,
    marginBottom: 25,
  },
  stat: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cardsSection: {
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderLeftWidth: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 12,
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 13,
    color: '#999',
    lineHeight: 18,
  },
  tipsSection: {
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  tipBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    marginHorizontal: 15,
    marginBottom: 30,
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default HomeScreen;
