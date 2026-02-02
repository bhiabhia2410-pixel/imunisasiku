<template>
<v-container class="pa-4">
  <h2 class="text-h6 font-weight-bold mb-6">Data Anak</h2>
  
  <v-card class="rounded-xl pa-4" flat border>
    <v-text-label class="text-caption font-weight-bold">NAMA LENGKAP</v-text-label>
    <v-text-field 
      v-model="formData.name" 
      placeholder="Contoh: Siti Aminah" 
      variant="outlined" 
      density="compact" 
      class="mt-1"
    ></v-text-field>

    <v-text-label class="text-caption font-weight-bold">TANGGAL LAHIR</v-text-label>
    <v-text-field 
      v-model="formData.birthDate" 
      type="date" 
      variant="outlined" 
      density="compact" 
      class="mt-1"
    ></v-text-field>

    <v-btn 
      block 
      color="green-darken-1" 
      size="large" 
      class="rounded-lg mt-4" 
      @click="handleSave"
    >
      Simpan Data
    </v-btn>

    <v-divider class="my-4"></v-divider>

    <v-btn 
      block 
      color="blue-darken-1" 
      variant="tonal" 
      class="rounded-lg" 
      prepend-icon="mdi-bell-ring" 
      @click="requestNotificationPermission"
    >
      Aktifkan Notifikasi Pengingat
    </v-btn>
  </v-card>
</v-container>
</template>

<script setup>
import { reactive } from 'vue';
import { useVaccineStore } from '../stores/vaccineStore';

const store = useVaccineStore();

// Mengambil data dari store (Pinia) agar sinkron
const formData = reactive({
name: store.child?.name || '',
birthDate: store.child?.birthDate || ''
});

// Fungsi simpan data ke LocalStorage via Pinia
const handleSave = () => {
store.saveChild({ ...formData });
alert('Data berhasil disimpan!');
};

// BAGIAN BARU: FUNGSI IZIN NOTIFIKASI
const requestNotificationPermission = () => {
if (!("Notification" in window)) {
  alert("Browser ini tidak mendukung notifikasi desktop.");
  return;
}

Notification.requestPermission().then(permission => {
  if (permission === 'granted') {
    alert('Terima kasih! Notifikasi pengingat sudah aktif.');
    // Kirim notifikasi percobaan untuk tes
    new Notification("ImunisasiKu", {
      body: "Pengingat imunisasi si kecil sudah aktif!",
      icon: "/pwa-192x192.png" // Pastikan file ikon ini ada di folder public
    });
  } else {
    alert('Izin notifikasi ditolak. Anda tidak akan menerima pengingat.');
  }
});
};
</script>
