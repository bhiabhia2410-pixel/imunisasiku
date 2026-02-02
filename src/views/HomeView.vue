<template>
<v-container class="pa-4">
  <v-card flat color="green-darken-1" class="rounded-xl mb-6 text-white overflow-hidden">
    <v-card-text class="pa-5">
      <div v-if="store.child">
        <h2 class="text-h6 font-weight-bold">Halo, {{ store.child.name }}! 👋</h2>
        <p class="text-caption opacity-90 mt-1">Jangan lupa jadwal kontrol si kecil ya.</p>
      </div>
      <div v-else>
        <h2 class="text-h6 font-weight-bold">Selamat Datang!</h2>
        <p class="text-caption opacity-90 mb-3">Lengkapi data anak untuk mulai memantau.</p>
        <v-btn color="white" variant="flat" size="small" to="/profil" class="text-green">
          Tambah Data
        </v-btn>
      </div>
    </v-card-text>
  </v-card>

  <div v-if="store.child">
    <h3 class="text-subtitle-2 font-weight-bold text-grey-darken-2 mb-3 uppercase">
      Jadwal Terdekat
    </h3>
    
    <v-list lines="two" class="bg-transparent pa-0">
      <v-card v-for="v in upcomingVaccines" :key="v.id" class="mb-3 rounded-lg border-sm" flat>
        <v-list-item>
          <template v-slot:prepend>
            <v-avatar color="green-lighten-5">
              <v-icon color="green" icon="mdi-needle"></v-icon>
            </v-avatar>
          </template>
          <v-list-item-title class="font-weight-bold">{{ v.name }}</v-list-item-title>
          <v-list-item-subtitle>Target: {{ v.ageMonth }} Bulan</v-list-item-subtitle>
        </v-card>
      </v-card>
    </v-list>
  </div>
</v-container>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useVaccineStore } from '../stores/vaccineStore';

const store = useVaccineStore();

// Mengambil 3 vaksin terdekat yang belum dilakukan
const upcomingVaccines = computed(() => {
return store.vaccineDb.filter(v => !store.completedVaccines.includes(v.id)).slice(0, 3);
});

// LOGIKA NOTIFIKASI OTOMATIS (HARI KE-6)
onMounted(() => {
// 1. Ambil format tanggal hari ini (sesuai format di store)
const hariIni = new Date().toLocaleDateString('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

// 2. Cari apakah ada vaksin yang jadwalnya pas hari ini
const vaksinHariIni = store.formattedVaccines.find(v => 
  v.dateString === hariIni && !store.completedVaccines.includes(v.id)
);

// 3. Jika ketemu dan izin notifikasi sudah diberikan, kirim notifikasinya
if (vaksinHariIni && Notification.permission === 'granted') {
  new Notification("Jadwal Imunisasi!", {
    body: `Hari ini waktunya ${store.child.name} untuk vaksin ${vaksinHariIni.name}`,
    icon: "/pwa-192x192.png" // Pastikan icon ini ada di folder public
  });
}
});
</script>
