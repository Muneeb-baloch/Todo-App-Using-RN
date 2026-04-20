
import { createHomeStyles } from '@/assets/images/styles/homes.styles';
import { api, } from '@/convex/_generated/api';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useQuery } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from "../app/hooks/useTheme";

const Header = () => {

  const todos = useQuery(api.todos.getTods);
  const { colors } = useTheme();
const homeStyles = createHomeStyles(colors);

const completeCount = todos ? todos.filter((todo) => todo.iscomplete).length : 0;
const totalCount = todos ? todos.length : 0;
const progressPercentage = totalCount > 0 ? (completeCount / totalCount) * 100 : 0;
  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient colors = {colors.gradients.primary} style = {homeStyles.iconContainer}>
        <Ionicons name = "flash-outline" size = {24} color = "white"/>


        </LinearGradient>


        <View style={homeStyles.titleTextContainer}> 
        <Text style={homeStyles.title}>Today's Tasks </Text>
        <Text style={homeStyles.subtitle}>
        {completeCount} of {totalCount} completed</Text>
 



        </View>
        


      </View>

     

        <View style={homeStyles.progressContainer}>

          <View style={homeStyles.progressBarContainer}>
            <View style={[homeStyles.progressBar ]} >

              <LinearGradient colors={colors.gradients.success} style={[homeStyles.progressFill, { width: `${progressPercentage}%` }]} />

          <Text style={homeStyles.progressText}>{Math.round(progressPercentage)}%</Text>

        </View>

        </View>

        </View>

      
    </View>
  )
}

export default Header