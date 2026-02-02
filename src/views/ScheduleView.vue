<template>
<v-container class="pa-4 pb-15">
  <h2 class="text-h6 font-weight-bold mb-4">Jadwal Imunisasi</h2>

  <v-card v-if="!store.child" class="rounded-xl pa-6 text-center" flat border color="blue-lighten-5">
    <v-icon size="64" color="blue" class="mb-4">mdi-baby-face-outline</v-icon>
    <h3 class="text-h6 font-weight-bold mb-2">Belum Ada Data</h3>
    <p class="text-body-2 mb-4 text-grey-darken-1">
      Silakan lengkapi profil anak untuk melihat jadwal imunisasi otomatis berdasarkan tanggal lahir.
    </p>
    <v-btn color="blue" to="/profil" rounded="lg" prepend-icon="mdi-plus">
      Isi Profil Sekarang
    </v-btn>
  </v-card>

  <v-list v-else bg-color="transparent" class="pa-0">
    <v-card
      v-for="v in store.formattedVaccines"
      :key="v.id"
      :color="store.completedVaccines.includes(v.id) ? 'green-lighten-5' : 'white'"
      class="mb-3 rounded-xl border-sm shadow-0"
      flat
    >
      <v-list-item class="pa-4">
        <template v-slot:prepend>
          <v-checkbox-btn
            :model-value="store.completedVaccines.includes(v.id)"
            @click="store.toggleVaccine(v.id)"
            color="green"
          ></v-checkbox-btn>
        </template>

        <v-list-item-title 
          class="font-weight-bold" 
          :class="{'text-decoration-line-through text-grey': store.completedVaccines.includes(v.id)}"
        >
          {{ v.name }}
        </v-list-item-title>
        
        <v-list-item-subtitle class="mt-1">
          <v-chip 
            size="x-small" 
            :color="v.isOverdue ? 'red' : 'blue'" 
            variant="flat" 
            class="mr-2 font-weight-bold"
          >
            {{ v.ageMonth }} Bulan
          </v-chip>
          <span class="text-caption font-weight-medium text-grey-darken-2">
            {{ v.dateString }}
          </span>
        </v-list-item-subtitle>

        <div class="text-caption text-grey-darken-1 mt-2 italic">
          {{ v.description }}
        </div>
      </v-list-item>
    </v-card>
  </v-list>
</v-container>
</template>

<script setup>
import { useVaccineStore } from '../stores/vaccineStore';

// Menggunakan Store yang sudah kita buat di Hari ke-2 & ke-4
const store = useVaccineStore();
</script>

<style scoped>
/* Hari ke-7: Memberikan efek halus saat card diklik */
.v-card {
transition: all 0.2s ease-in-out;
}
.v-card:hover {
border-color: #2e7d32 !important; /* green-darken-3 */
}
</style>
