import { useTheme } from '@/app/hooks/useTheme';
import { createSettingsStyles } from '@/assets/images/styles/settings.styles ';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Switch, Text, View } from 'react-native';

const Prefrences = () => {
  const [isAutoSync, setIsAutoSync] = React.useState(true);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = React.useState(true);
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const SettingStyles = createSettingsStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.surface} style={SettingStyles.section}>
      <Text style={SettingStyles.sectionTitle}>Prefrences</Text>

      {/* darkmode */}
      <View style={SettingStyles.settingItem}>
        <View style={SettingStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.primary} style={SettingStyles.settingIcon}>
            <Ionicons name="moon" size={18} color="#fff" />
          </LinearGradient>
          <Text style={SettingStyles.settingText}>Dark Mode</Text>
        </View>
        <Switch 
          value={isDarkMode}
          onValueChange={toggleDarkMode}
          trackColor={{ false: colors.border, true: colors.primary }}
        />
      </View>

      {/* Notifications */}
      <View style={SettingStyles.settingItem}>
        <View style={SettingStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.warning} style={SettingStyles.settingIcon}>
            <Ionicons name="notifications" size={18} color="#fff" />
          </LinearGradient>
          <Text style={SettingStyles.settingText}>Notifications</Text>
        </View>
        <Switch 
          value={isNotificationsEnabled}
          onValueChange={setIsNotificationsEnabled}
          trackColor={{ false: colors.border, true: colors.warning }}
        />
      </View>

      {/* auto sync */}
      <View style={SettingStyles.settingItem}>
        <View style={SettingStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.success} style={SettingStyles.settingIcon}>
            <Ionicons name="sync" size={18} color="#fff" />
          </LinearGradient>
          <Text style={SettingStyles.settingText}>Auto Sync</Text>
        </View>
        <Switch 
          value={isAutoSync}
          onValueChange={setIsAutoSync}
          trackColor={{ false: colors.border, true: colors.success }}
        />
      </View>
    </LinearGradient>
  );
}

export default Prefrences;