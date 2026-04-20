import { createSettingsStyles } from '@/assets/images/styles/settings.styles ';
import DangerZone from '@/components/DangerZone';
import Prefrences from '@/components/Prefrences';
import ProgressStats from '@/components/ProgressStats';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';

const settings = () => {
  const { colors } = useTheme();
  const SettingStyles = createSettingsStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={SettingStyles.container}>
      <SafeAreaView style={SettingStyles.safeArea}>
        <View style={SettingStyles.header}>
          <View style={SettingStyles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={SettingStyles.iconContainer}>
              <Ionicons name="settings" size={28} color="#fff" />
            </LinearGradient>
            <Text style={SettingStyles.title}>Settings</Text>
          </View>
        </View>

        <ScrollView 
          style={SettingStyles.scrollView}
          contentContainerStyle={SettingStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgressStats />
          <Prefrences />
          <DangerZone />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default settings;