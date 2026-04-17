<template>
  <div class="home-view">
    <h2>My Adventure Dashboard</h2>
    <p class="subtitle" v-if="myMonsters.length === 0">Your adventure is empty! Go to the Bestiary to add monsters.</p>

    <MonstersChart v-if="myMonsters.length > 0" :monsters="myMonsters" />

    <div v-if="myMonsters.length > 0" id="monster-gallery">
      <MonsterCard 
        v-for="m in myMonsters" 
        :key="m.slug" 
        :monster="m" 
        :isAdventureMode="true"
        @increase-qty="increase"
        @decrease-qty="decrease"
        @remove-monster="remove"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MonsterCard from '../components/MonsterCard.vue'
import MonstersChart from '../components/MonstersChart.vue'

const myMonsters = ref([])

//données du LocalStorage
const loadLocalData = () => {
  myMonsters.value = JSON.parse(localStorage.getItem('adventureList') || '[]')
}


const saveLocalData = () => {
  localStorage.setItem('adventureList', JSON.stringify(myMonsters.value))
}

// boutons dans MonsterCard
const increase = (monster) => {
  monster.quantity++
  saveLocalData()
}

const decrease = (monster) => {
  if (monster.quantity > 1) {
    monster.quantity--
  } else {
    remove(monster)
  }
  saveLocalData()
}

const remove = (monster) => {
  myMonsters.value = myMonsters.value.filter(m => m.slug !== monster.slug)
  saveLocalData()
}

onMounted(() => {
  loadLocalData()
})
</script>

<style scoped>
.home-view { max-width: 1000px; margin: auto; padding: 20px; }
.subtitle { text-align: center; color: #7f8c8d; font-style: italic; }
#monster-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; margin-top: 20px; }
</style>