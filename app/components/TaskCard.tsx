import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Animated, {
  Layout,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Task } from "../type";

interface TaskCardProps {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
    backgroundColor: "white",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  checkbox: {
    marginRight: 10,
  },
  text: {
    flex: 1,
    fontSize: 16,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  delete: {
    marginLeft: 10,
  },
});

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onRemove }) => {
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, {
      damping: 18,
      stiffness: 180,
    });

    opacity.value = withTiming(1, { duration: 200 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      layout={Layout.springify()}
      style={[
        styles.card,
        task.completed && { backgroundColor: "#06b00b" },
        animatedStyle,
      ]}
    >
      <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
        <Text
          style={{ fontSize: 18, color: task.completed ? "white" : "black" }}
        >
          {task.completed ? "☑" : "☐"}
        </Text>
      </TouchableOpacity>
      <Text
        style={[
          styles.text,
          task.completed && styles.completed,
          task.completed && { color: "white" },
        ]}
      >
        {task.text}
      </Text>
      <TouchableOpacity onPress={onRemove} style={styles.delete}>
        <Text
          style={[
            styles.text,
            { fontSize: 18, color: task.completed ? "white" : "red" },
          ]}
        >
          ✕
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TaskCard;
