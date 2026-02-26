import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import { Task } from "./type";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputFocused, setInputFocused] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem("tasks");
        if (storedTasks) {
          setTasks(JSON.parse(storedTasks));
        }
      } catch (error) {
        Alert.alert("Error loading tasks biotbene.");
      }
    };
    loadTasks();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text: string) => {
    if (text.trim() === "") return;
    const newTask: Task = { id: Date.now().toString(), text, completed: false };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 50,
      paddingHorizontal: 20,
      backgroundColor: "white",
    },
    scrollView: {
      marginTop: 20,
    },
    blurContainer: {
      padding: 20,
      borderRadius: 10,
      overflow: "hidden",
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.6)",
      zIndex: 2,
    },
  });

  return (
    <ImageBackground
      source={require("./assets/banner.png")}
      style={styles.container}
      resizeMode="cover"
      blurRadius={20}
    >
      {inputFocused && <View style={styles.overlay} pointerEvents="none" />}

      <TaskForm onAddTask={addTask} onFocusChange={setInputFocused} />
      <ScrollView style={styles.scrollView}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={() => toggleTask(task.id)}
            onRemove={() => removeTask(task.id)}
          />
        ))}
      </ScrollView>
    </ImageBackground>
  );
}
