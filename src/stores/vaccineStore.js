import { defineStore } from 'pinia';

export const useVaccineStore = defineStore('vaccine', {
  state: () => ({
    child: JSON.parse(localStorage.getItem('childData')) || null,
    completedVaccines: JSON.parse(localStorage.getItem('vaccineStatus')) || [],
    // Database sesuai Buku KIA & Program Pengembangan Imunisasi (PPI) terbaru
    vaccineDb: [
      { id: 1, name: 'Hepatitis B (HB-0)', ageMonth: 0, description: 'Mencegah Hepatitis B, diberikan < 24 jam setelah lahir' },
      { id: 2, name: 'BCG', ageMonth: 1, description: 'Mencegah Tuberkulosis (TBC)' },
      { id: 3, name: 'Polio 1 (OPV)', ageMonth: 1, description: 'Polio tetes dosis pertama' },
      { id: 4, name: 'DPT-HB-Hib 1', ageMonth: 2, description: 'Mencegah Difteri, Pertusis, Tetanus, Hepatitis B, meningitis & pneumonia' },
      { id: 5, name: 'Polio 2 (OPV)', ageMonth: 2, description: 'Polio tetes dosis kedua' },
      { id: 6, name: 'PCV 1', ageMonth: 2, description: 'Mencegah radang paru (Pneumokokus)' },
      { id: 7, name: 'Rotavirus 1 (RV)', ageMonth: 2, description: 'Mencegah diare berat karena Rotavirus' },
      { id: 8, name: 'DPT-HB-Hib 2', ageMonth: 3, description: 'Imunisasi lanjutan Pentabio dosis kedua' },
      { id: 9, name: 'Polio 3 (OPV)', ageMonth: 3, description: 'Polio tetes dosis ketiga' },
      { id: 10, name: 'PCV 2', ageMonth: 3, description: 'Pneumokokus dosis kedua' },
      { id: 11, name: 'Rotavirus 2 (RV)', ageMonth: 3, description: 'Mencegah diare berat dosis kedua' },
      { id: 12, name: 'DPT-HB-Hib 3', ageMonth: 4, description: 'Imunisasi lanjutan Pentabio dosis ketiga' },
      { id: 13, name: 'Polio 4 (OPV)', ageMonth: 4, description: 'Polio tetes dosis keempat' },
      { id: 14, name: 'IPV 1 (Suntik)', ageMonth: 4, description: 'Polio suntik dosis pertama' },
      { id: 15, name: 'Rotavirus 3 (RV)', ageMonth: 4, description: 'Mencegah diare berat dosis ketiga' },
      { id: 16, name: 'Campak-Rubella (MR)', ageMonth: 9, description: 'Mencegah Campak dan Rubella' },
      { id: 17, name: 'IPV 2 (Suntik)', ageMonth: 9, description: 'Polio suntik dosis kedua' },
      { id: 18, name: 'PCV 3', ageMonth: 12, description: 'Pneumokokus dosis tambahan (Booster)' },
      { id: 19, name: 'DPT-HB-Hib Lanjutan', ageMonth: 18, description: 'Imunisasi booster untuk kekebalan jangka panjang' },
      { id: 20, name: 'MR Lanjutan', ageMonth: 18, description: 'Booster Campak Rubella' },
    ]
  }),

  getters: {
    formattedVaccines: (state) => {
      if (!state.child || !state.child.birthDate) return [];

      const birth = new Date(state.child.birthDate);
      
      return state.vaccineDb.map(v => {
        const estimateDate = new Date(birth);
        estimateDate.setMonth(estimateDate.getMonth() + v.ageMonth);
        
        return {
          ...v,
          dateString: estimateDate.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          isOverdue: estimateDate < new Date() && !state.completedVaccines.includes(v.id)
        };
      });
    }
  },

  actions: {
    saveChild(data) {
      this.child = data;
      localStorage.setItem('childData', JSON.stringify(data));
    },
    toggleVaccine(vaccineId) {
      const index = this.completedVaccines.indexOf(vaccineId);
      if (index > -1) {
        this.completedVaccines.splice(index, 1);
      } else {
        this.completedVaccines.push(vaccineId);
      }
      localStorage.setItem('vaccineStatus', JSON.stringify(this.completedVaccines));
    }
  }
});
