import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      // component: () => import("@/views/home/index.vue"),
      component: () => import("@/views/boxShadow/drawImage.vue"),
    },
  ],
});

export default router;
