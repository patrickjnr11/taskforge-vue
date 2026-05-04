<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  getTasks,
  addTask,
  toggleTask,
  deleteTask,
  type Task,
} from "../services/todos";

const router = useRouter();

const tasks = ref<Task[]>([]);
const newTask = ref("");

// 🔥 ALWAYS refresh from source
const refresh = () => {
  tasks.value = [...getTasks()];
};

const handleAdd = () => {
  if (!newTask.value.trim()) return;
  addTask(newTask.value);
  newTask.value = "";
  refresh();
};

const handleToggle = (id: number) => {
  toggleTask(id);
  refresh();
};

const handleDelete = (id: number) => {
  deleteTask(id);
  refresh();
};

const goToDetails = (id: number) => {
  router.push(`/todos/${id}`);
};

// initial load
refresh();
</script>

<template>
  <div style="max-width: 600px; margin: auto; padding: 20px;">
    <h1 style="text-align: center;">TaskForge Todo App</h1>

    <div style="display: flex; gap: 10px; margin-bottom: 20px;">
      <input
        v-model="newTask"
        placeholder="New task..."
        style="flex: 1; padding: 10px;"
      />
      <button @click="handleAdd">Add</button>
    </div>

    <div v-if="tasks.length === 0">No tasks found</div>

    <ul style="list-style: none; padding: 0;">
      <li
        v-for="task in tasks"
        :key="task.id"
        style="display: flex; justify-content: space-between; margin-bottom: 10px;"
      >
        <span
          @click="goToDetails(task.id)"
          :style="{
            textDecoration: task.completed ? 'line-through' : 'none',
            cursor: 'pointer'
          }"
        >
          {{ task.title }}
        </span>

        <div style="display: flex; gap: 5px;">
          <button @click="handleToggle(task.id)">
            {{ task.completed ? "Undo" : "Complete" }}
          </button>

          <button @click="handleDelete(task.id)">
            Delete
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>