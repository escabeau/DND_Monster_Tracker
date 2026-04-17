<template>
  <div class="monsters-view">
    <h2>Monster Bestiary</h2>
    <p class="subtitle">Double-click a card to add it to your adventure</p>

    <div class="filters-container">
      <input 
        type="text" 
        v-model="searchQuery" 
        @input="handleSearch" 
        placeholder="Search for a monster by name..." 
        class="search-input" 
      />
      <select v-model="sortBy" @change="updateList(true)">
        <option value="name">Sort by Name</option>
        <option value="hp">Sort by HP</option>
      </select>
    </div>

    <div class="alphabet-navigation">
      <button 
        v-for="letter in alphabet" 
        :key="letter" 
        @click="goToLetter(letter)" 
        :class="{ active: activeLetter === letter }"
      >
        {{ letter }}
      </button>
      <button @click="goToLetter('')">All</button>
    </div>

    <div v-if="isLoading" class="status-message">
      Loading monsters...
    </div>

    <div id="monster-gallery" v-else>
      <MonsterCard 
        v-for="monster in monstersList" 
        :key="monster.slug" 
        :monster="monster" 
        @select-monster="addToAdventure" 
      />
    </div>

    <div v-if="nextPageUrl && !isLoading" class="pagination">
      <button @click="loadMore" class="load-more-btn">Load more</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue' 
import { fetchMonsters } from '../services/api'
import MonsterCard from '../components/MonsterCard.vue'

const monstersList = ref([])
const isLoading = ref(false)
const nextPageUrl = ref(null)
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

// mémoriser la page de chaque lettre
const letterPageCache = ref(JSON.parse(localStorage.getItem('letterCache') || '{}'))

const searchQuery = ref(localStorage.getItem('searchQuery') || '')
const activeLetter = ref(localStorage.getItem('activeLetter') || '')
const sortBy = ref(localStorage.getItem('sortBy') || 'name')

 

const goToLetter = async (letter) => {
  activeLetter.value = letter
  searchQuery.value = ''
  localStorage.setItem('activeLetter', letter)
  
  if (!letter) {
    updateList(true)
    return
  }

  isLoading.value = true
  
  try {
    let targetUrl = ""

    //Page pour cette lettre ?
    if (letterPageCache.value[letter]) {
      targetUrl = `https://api.open5e.com/v1/monsters/?limit=50&ordering=name&page=${letterPageCache.value[letter]}`
    } else {
      // or recherche dichotomique
      const initialData = await fetchMonsters(`https://api.open5e.com/v1/monsters/?limit=50`)
      let minPage = 1
      let maxPage = Math.ceil(initialData.count / 50)
      let foundPage = 1

      while (minPage <= maxPage) {
        let mid = Math.floor((minPage + maxPage) / 2)
        const data = await fetchMonsters(`https://api.open5e.com/v1/monsters/?limit=50&ordering=name&page=${mid}`)
        if (!data.results.length) break
        
        const firstChar = data.results[0].name.charAt(0).toUpperCase()
        
        if (firstChar < letter) {
          minPage = mid + 1
        } else {
          foundPage = mid
          maxPage = mid - 1
        }
      }
      
      //cache
      letterPageCache.value[letter] = foundPage
      localStorage.setItem('letterCache', JSON.stringify(letterPageCache.value))
      targetUrl = `https://api.open5e.com/v1/monsters/?limit=50&ordering=name&page=${foundPage}`
    }
    
    const finalData = await fetchMonsters(targetUrl)
    monstersList.value = finalData.results
    nextPageUrl.value = finalData.next
  } catch (err) {
    console.error("Error:", err)
  } finally {
    isLoading.value = false
  }
}

const handleSearch = () => {
  activeLetter.value = ''
  localStorage.setItem('searchQuery', searchQuery.value)
  updateList(true)
}

const updateList = async (replace) => {
  isLoading.value = true
  const order = sortBy.value === 'hp' ? '-hit_points' : 'name'
  const filter = searchQuery.value
  
  // name__icontains au lieu de search
  const url = `https://api.open5e.com/v1/monsters/?limit=50&ordering=${order}&name__icontains=${filter}`
  
  try {
    const data = await fetchMonsters(url)
    monstersList.value = replace ? data.results : [...monstersList.value, ...data.results]
    nextPageUrl.value = data.next
  } finally {
    isLoading.value = false
  }
}

const loadMore = () => {
  if (nextPageUrl.value) updateList(false)
}

const addToAdventure = (monster) => {
  const list = JSON.parse(localStorage.getItem('adventureList') || '[]')
  const existing = list.find(m => m.slug === monster.slug)
  if (existing) existing.quantity++
  else list.push({ ...monster, quantity: 1 })
  localStorage.setItem('adventureList', JSON.stringify(list))
  alert(`${monster.name} added!`)
}

onMounted(() => {
  if (activeLetter.value) goToLetter(activeLetter.value)
  else updateList(true)
})
</script>

<style scoped>
.monsters-view { max-width: 1000px; margin: auto; padding: 20px; }
.filters-container { display: flex; gap: 15px; margin-bottom: 20px; justify-content: center; }
.search-input { padding: 5px; width: 250px; }
.alphabet-navigation { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 20px; justify-content: center; }
.alphabet-navigation button { padding: 6px 10px; border: 1px solid #ddd; background: white; cursor: pointer; border-radius: 4px; }
.alphabet-navigation button.active { background: #42b983; color: white; border-color: #42b983; }
#monster-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
.load-more-btn { display: block; margin: 30px auto; padding: 10px 20px; cursor: pointer; background: #2c3e50; color: white; border: none; border-radius: 4px; }
.subtitle { text-align: center; color: #7f8c8d; font-style: italic; margin-bottom: 20px;}
.status-message { text-align: center; margin-top: 50px; font-weight: bold; color: #2c3e50;}
</style>