<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { getTasks, type Task } from "../services/todos";

const route = useRoute();
const router = useRouter();

const id = Number(route.params.id);
const task = getTasks().find((t: Task) => t.id === id);
</script>

<template>
  <div style="max-width: 600px; margin: auto; padding: 20px;">
    <h1>Todo Details</h1>

    <div v-if="task">
      <p><strong>Title:</strong> {{ task.title }}</p>
      <p><strong>Status:</strong> {{ task.completed ? "Completed" : "Pending" }}</p>
    </div>

    <div v-else>
      <p>Task not found</p>
    </div>

    <button @click="router.push('/')">Back</button>
  </div>
</template>