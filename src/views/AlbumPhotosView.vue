<template>
  <div class="page">

<router-link to="/" class="back">← Назад к альбомам</router-link>

    <h1 class="title">Фотографии альбома №{{ id }}</h1>

    <div class="photos">
      <div class="photo-card" v-for="photo in photos" :key="photo.id">
        <img :src="photo.url" :alt="photo.title" />
        <p class="caption">{{ photo.title }}</p>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "AlbumPhotosView",

  props: ["id"],

  data() {
    return {
      photos: []
    }
  },

  async created() {
    const res = await fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${this.id}`)
    this.photos = await res.json()
  }
}
</script>

<style scoped>
.page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  font-family: Arial, sans-serif;
}

.back {
  text-decoration: none;
  font-size: 16px;
  color: #0077ff;
}

.title {
  font-size: 28px;
  margin: 20px 0;
  text-align: center;
}

.photos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 18px;
}

.photo-card {
  background: white;
  border-radius: 12px;
  padding: 10px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.photo-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.caption {
  margin-top: 10px;
  font-size: 14px;
  color: #333;
}
</style>
