import { useTheme } from '@/app/hooks/useTheme';
import { createHomeStyles } from '@/assets/images/styles/homes.styles';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

const EmptyState = () => {

    const {colors} = useTheme();

    const homeStyles = createHomeStyles(colors);
  return (
    <View style={homeStyles.emptyContainer}>
        <LinearGradient colors = {colors.gradients.empty}
        style={homeStyles.emptyIconContainer} >
        <Ionicons name = "clipboard-outline" size={64} color={colors.textMuted}/>

        </LinearGradient>

        <Text style={homeStyles.emptyText}>No tasks yet</Text>
        <Text style={homeStyles.emptySubtext}>Add your First Todo Above to get started</Text>
      
    </View>
  )
};

export default EmptyState