import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import TodoDetails from "../pages/TodoDetails.vue";
import NotFound from "../pages/NotFound.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/todos/:id",
    name: "TodoDetails",
    component: TodoDetails,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});