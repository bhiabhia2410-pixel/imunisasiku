<template>
<v-app>
  <v-app-bar color="green-darken-1" flat>
    <v-app-bar-title class="font-weight-bold text-white">ImunisasiKu</v-app-bar-title>
  </v-app-bar>

  <v-main class="bg-grey-lighten-4">
    <router-view></router-view>
  </v-main>

  <v-bottom-navigation grow color="green-darken-1">
    <v-btn to="/">
      <v-icon>mdi-home</v-icon>
      <span>Beranda</span>
    </v-btn>
    <v-btn to="/jadwal">
      <v-icon>mdi-calendar-check</v-icon>
      <span>Jadwal</span>
    </v-btn>
    <v-btn to="/profil">
      <v-icon>mdi-account-child</v-icon>
      <span>Anak</span>
    </v-btn>
  </v-bottom-navigation>
</v-app>
</template>
<style>
/* Memastikan konten tidak tertutup navigasi bawah di HP */
.v-main {
  padding-bottom: 70px !important;
}

/* Membuat tampilan lebih halus */
.v-card {
  transition: transform 0.2s;
}
.v-card:active {
  transform: scale(0.98);
}
</style>
