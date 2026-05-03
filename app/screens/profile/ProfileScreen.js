import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { authService } from '../../services/authService';
import { AuthContext } from '../../context/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [healthProfile, setHealthProfile] = useState(null);
  const { user, signOut } = React.useContext(AuthContext);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const user_profile = await authService.getUserProfile(user);
      const health_profile = await authService.getHealthProfile(user);

      setUserProfile(user_profile);
      setHealthProfile(health_profile);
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

  const calculateBMICategory = (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal Weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={60} color="#fff" />
        </View>
        <Text style={styles.userName}>{userProfile?.name || 'User'}</Text>
        <Text style={styles.userEmail}>{userProfile?.email}</Text>
      </View>

      {/* Health Info Section */}
      {healthProfile && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Health Information</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('EditHealthProfile')}
            >
              <Ionicons name="pencil" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Age</Text>
              <Text style={styles.infoValue}>{healthProfile.age}</Text>
              <Text style={styles.infoUnit}>years</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Height</Text>
              <Text style={styles.infoValue}>{healthProfile.height}</Text>
              <Text style={styles.infoUnit}>cm</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Weight</Text>
              <Text style={styles.infoValue}>{healthProfile.weight}</Text>
              <Text style={styles.infoUnit}>kg</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>BMI</Text>
              <Text style={styles.infoValue}>{healthProfile.bmi}</Text>
              <Text style={styles.infoUnit}>
                {calculateBMICategory(healthProfile.bmi)}
              </Text>
            </View>
          </View>

          <View style={styles.detailsCard}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Gender:</Text>
              <Text style={styles.detailValue}>
                {healthProfile.gender?.charAt(0).toUpperCase() + healthProfile.gender?.slice(1)}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Activity Level:</Text>
              <Text style={styles.detailValue}>
                {healthProfile.activityLevel?.charAt(0).toUpperCase() +
                  healthProfile.activityLevel?.slice(1).replace(/([A-Z])/g, ' $1')}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Dietary Goal:</Text>
              <Text style={styles.detailValue}>
                {healthProfile.dietaryGoal?.charAt(0).toUpperCase() +
                  healthProfile.dietaryGoal?.slice(1).replace(/([A-Z])/g, ' $1')}
              </Text>
            </View>

            {healthProfile.restrictions && (
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Dietary Restrictions:</Text>
                <Text style={styles.detailValue}>{healthProfile.restrictions}</Text>
              </View>
            )}

            {healthProfile.healthIssues && (
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Health Issues:</Text>
                <Text style={styles.detailValue}>{healthProfile.healthIssues}</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Settings</Text>

        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="notifications-outline" size={20} color="#FF6B6B" />
          <Text style={styles.settingLabel}>Notifications</Text>
          <Ionicons name="chevron-forward" size={20} color="#ddd" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="shield-outline" size={20} color="#FF6B6B" />
          <Text style={styles.settingLabel}>Privacy & Security</Text>
          <Ionicons name="chevron-forward" size={20} color="#ddd" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="document-outline" size={20} color="#FF6B6B" />
          <Text style={styles.settingLabel}>Terms & Conditions</Text>
          <Ionicons name="chevron-forward" size={20} color="#ddd" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="help-circle-outline" size={20} color="#FF6B6B" />
          <Text style={styles.settingLabel}>Help & Support</Text>
          <Ionicons name="chevron-forward" size={20} color="#ddd" />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out" size={20} color="#fff" />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Nutricion v1.0.0</Text>
      </View>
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    paddingVertical: 30,
    borderRadius: 12,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 14,
    color: '#999',
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  infoCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  infoUnit: {
    fontSize: 11,
    color: '#999',
    marginTop: 3,
  },
  detailsCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
  },
  detailItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 10,
    borderRadius: 12,
  },
  settingLabel: {
    flex: 1,
    marginLeft: 15,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});

export default ProfileScreen;
