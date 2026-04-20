import { useTheme } from '@/app/hooks/useTheme';
import { createSettingsStyles } from '@/assets/images/styles/settings.styles ';
import { api } from '@/convex/_generated/api';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useQuery } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

const ProgressStats = () => {
const {colors} = useTheme();
const settingsStyles = createSettingsStyles(colors);


const todos = useQuery(api.todos.getTods)
const totalTodos = todos ? todos.length : 0;
const completedTodos = todos ? todos.filter((todo) => todo.iscomplete).length : 0;
const activeTodos = totalTodos - completedTodos;


  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
      <Text style = {settingsStyles.sectionTitle}>Progress Stats</Text>

<View style = {settingsStyles.statsContainer}>

       {/* Total Todos Stat Card */}
      <LinearGradient colors={colors.gradients.background} style={[settingsStyles.statCard, {borderLeftColor : colors.primary}]}>

        <View style={settingsStyles.statIconContainer}>
          <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}> 
            <Ionicons name = "list" size={20} color="#fff"/>
            
             </LinearGradient>


        </View>

        <View style={settingsStyles.statInfo}>
          <Text style={settingsStyles.statNumber}>{totalTodos}</Text>
          <Text style={settingsStyles.statLabel}>Total Todos</Text>
        </View>




  </LinearGradient>


        {/* Completed Todos Stat Card */}
         <LinearGradient colors={colors.gradients.background} style={[settingsStyles.statCard, {borderLeftColor : colors.success}]}>

        <View style={settingsStyles.statIconContainer}>
          <LinearGradient colors={colors.gradients.success} style={settingsStyles.settingIcon}> 
            <Ionicons name = "checkmark-circle" size={20} color="#fff"/>
            
             </LinearGradient>


        </View>

        <View style={settingsStyles.statInfo}>
          <Text style={settingsStyles.statNumber}>{completedTodos}</Text>
          <Text style={settingsStyles.statLabel}>Completd</Text>
        </View>




  </LinearGradient>


        {/* Active Todos Stat Card */}
  <LinearGradient colors={colors.gradients.background} style={[settingsStyles.statCard, {borderLeftColor : colors.warning}]}>

        <View style={settingsStyles.statIconContainer}>
          <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}> 
            <Ionicons name = "time" size={20} color="#fff"/>
            
             </LinearGradient>


        </View>

        <View style={settingsStyles.statInfo}>
          <Text style={settingsStyles.statNumber}>{activeTodos}</Text>
          <Text style={settingsStyles.statLabel}>Active</Text>
        </View>




  </LinearGradient>


</View>

    </LinearGradient>
    

  )
}

export default ProgressStats 