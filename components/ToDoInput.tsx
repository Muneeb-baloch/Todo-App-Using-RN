import { createHomeStyles } from '@/assets/images/styles/homes.styles';
import { api } from '@/convex/_generated/api';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from "../app/hooks/useTheme";




const ToDoInput = () => {
    
    
const { colors } = useTheme ();
const homeStyles = createHomeStyles(colors);

const [newTodo, setNewTodo] = useState("");
const addTodo = useMutation(api.todos.addTods);


const handleAddTodo = async () => {


    if(newTodo.trim()) {
        try {
            await addTodo({ text: newTodo.trim() })
            setNewTodo("");
        } catch (error) {
           Alert.alert("Error", "Failed to add todo. Please try again.");
    

        }

        
}

}
  return (
    <View style={homeStyles.inputSection}>
     <View style={homeStyles.inputWrapper} >

        <TextInput 
        style={homeStyles.input} 
        placeholder='What need to be done?'
        value={newTodo}
        onChangeText={setNewTodo}
        onSubmitEditing={handleAddTodo}
        multiline
        placeholderTextColor={colors.textMuted} ></TextInput>


<TouchableOpacity
onPress={handleAddTodo}
activeOpacity={0.8}
disabled={!newTodo.trim()}
>

    
<LinearGradient
colors={newTodo.trim()?colors.gradients.primary : colors.gradients.muted}
style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}
>

<Ionicons name="add" size={24} color="#ffffff" />

</LinearGradient>

</TouchableOpacity>



     </View>
    </View>
  )
}

export default ToDoInput;