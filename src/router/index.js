import { createRouter, createWebHashHistory } from "vue-router";
import AlbumListView from "../views/AlbumListView.vue";
import AlbumPhotosView from "../views/AlbumPhotosView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: AlbumListView },
    { path: "/album/:id", component: AlbumPhotosView, props: true }
  ]
});

export default router;
