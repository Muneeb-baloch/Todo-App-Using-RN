import { useTheme } from '@/app/hooks/useTheme';
import { createSettingsStyles } from '@/assets/images/styles/settings.styles ';
import { api } from '@/convex/_generated/api';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

const DangerZone = () => {
  const { colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);
  const clearAllTodos = useMutation(api.todos.clearAllTodos);

  const handleClearAll = () => {
    Alert.alert(
      "Reset App",
      "⚠️ Are you sure you want to reset the app? This action cannot be undone.",
      [
        { 
          text: "Cancel", 
          style: 'cancel' 
        },
        { 
          text: "Delete All", 
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await clearAllTodos();
              Alert.alert(
                "App Reset",
                `Successfully deleted ${result.deletedCount} todo${result.deletedCount === 1 ? "" : "s"}. Your app has been reset.`
              );
            } catch (error) {
              console.log("Error deleting all todos:", error);
              Alert.alert("Error", "Failed to reset app");
            }
          } 
        }
      ]
    );
  };

  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
      <Text style={settingsStyles.sectionTitleDanger}> Danger Zone</Text>

      <TouchableOpacity 
        style={[settingsStyles.actionButton, { borderWidth: 0 }]}
        onPress={handleClearAll}
        activeOpacity={0.7}
      >
        <View style={settingsStyles.actionLeft}>
          <LinearGradient colors={colors.gradients.danger} style={settingsStyles.actionIcon}>
            <Ionicons name='trash' size={18} color="#fff" />
          </LinearGradient>

          <Text style={settingsStyles.actionTextDanger}> Reset App</Text>
        </View>

        <Ionicons name='chevron-forward' size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default DangerZone;