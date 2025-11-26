<template>
  <div class="page">
    <h1 class="title">Альбомы</h1>

    <div class="albums">
      <router-link
  v-for="album in albums"
  :key="album.id"
  :to="`/album/${album.id}`"
  class="album-card"
>

        <h3>{{ album.title }}</h3>
        <p>Перейти →</p>
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "AlbumListView",

  data() {
    return {
      albums: []
    }
  },

  async created() {
    const res = await fetch("https://jsonplaceholder.typicode.com/albums")
    this.albums = await res.json()
  }
}
</script>
<style scoped>
.page {
  width: 100%;
  padding: 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.title {
  font-size: 40px;
  margin-bottom: 30px;
  text-align: center;
  font-weight: 600;
  color: #2c2c2c;
}

.albums {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  width: 100%;
  max-width: 1200px;
}


.album-card {
  width: 100%;
  background: white;
  padding: 10px;
  border-radius: 16px;
  text-decoration: none;
  color: black;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: 0.2s ease;
}

.album-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.18);
}
</style>
