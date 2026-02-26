import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface TaskFormProps {
  onAddTask: (text: string) => void;
  onFocusChange: (focused: boolean) => void;
}

const styles = StyleSheet.create({
  form: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
    backgroundColor: "white",
    zIndex: 3,
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    zIndex: 3,
  },
  inputWrapper: {
    flex: 1,
    marginRight: 10,
  },
  buttonText: {
    color: "white",
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 3,
  },
  inputFocused: {
    borderColor: "#4c6ef5",
    borderWidth: 2,
    shadowColor: "#4c6ef5",
    zIndex: 3,
  },
});

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask, onFocusChange }) => {
  const [text, setText] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const inputScale = useSharedValue(1);
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    if (isFocused) {
      inputScale.value = withSpring(1.05);
    } else {
      inputScale.value = withSpring(1);
    }
  }, [isFocused]);

  const inputAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: inputScale.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handleAdd = () => {
    if (text.trim() === "") return;

    buttonScale.value = withSpring(0.9, {}, () => {
      buttonScale.value = withSpring(1);
    });

    onAddTask(text);
    setText("");
    Keyboard.dismiss();
  };

  return (
    <View style={styles.form}>
      <Animated.View
        style={[styles.inputWrapper, inputAnimatedStyle, { zIndex: 3 }]}
      >
        <TextInput
          style={[styles.input, isFocused && styles.inputFocused]}
          placeholder="Add a new task"
          value={text}
          onChangeText={setText}
          onFocus={() => {
            setIsFocused(true);
            onFocusChange(true);
          }}
          onBlur={() => {
            setIsFocused(false);
            onFocusChange(false);
          }}
        />
      </Animated.View>
      <TouchableOpacity onPress={handleAdd} style={styles.shadow}>
        <Animated.View style={[buttonAnimatedStyle]}>
          <LinearGradient
            colors={["#4c6ef5", "#15aabf"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Add Task</Text>
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

export default TaskForm;
