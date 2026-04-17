<template>
  <div class="chart-container">
    <Bar v-if="chartData.labels.length > 0" :data="chartData" :options="chartOptions" />
    <p v-else class="empty-text">Aucune donnée à afficher</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import { 
  Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale 
} from 'chart.js'


ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const props = defineProps({
  monsters: {
    type: Array,
    required: true
  }
})

//-graphique-
const chartData = computed(() => {
  const displayMonsters = props.monsters.slice(0, 20)

  return {
    labels: displayMonsters.map(m => m.name), 
    datasets: [
      {
        label: 'Force Totale (PV × Quantité)',
        backgroundColor: '#e74c3c',
        // hp x quantité
        data: displayMonsters.map(m => (m.hit_points || 0) * (m.quantity || 1))
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true,
      title: { display: true, text: 'Points de Vie' }
    }
  }
}
</script>

<style scoped>
.chart-container {
  height: 400px;
  margin: 40px 0;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
.empty-text {
  text-align: center;
  color: #7f8c8d;
  font-style: italic;
  padding-top: 150px;
}
</style>