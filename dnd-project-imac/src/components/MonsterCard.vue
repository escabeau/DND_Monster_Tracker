<template>


  <div class="card" @dblclick="$emit('select-monster', monster)">
    <div v-if="monster.quantity > 1" class="badge">x{{ monster.quantity }}</div>
    <h3>{{ monster.name }}</h3>
    <p>HP: {{ monster.hit_points }}</p>
    
    <div v-if="isAdventureMode" class="actions">
      <button @click.stop="$emit('decrease-qty', monster)">-</button>
      <span>{{ monster.quantity }}</span>
      <button @click.stop="$emit('increase-qty', monster)">+</button>
      <button @click.stop="$emit('remove-monster', monster)" class="del">X</button>
    </div>
  </div>
</template>




<script setup>
defineProps(['monster', 'isAdventureMode'])
defineEmits(['select-monster', 'increase-qty', 'decrease-qty', 'remove-monster'])
</script>

<style scoped>



.card { 
  border: 1px solid #ddd; padding: 10px; border-radius: 5px; position: relative;
  transition: transform 0.2s; 
}
.card:hover { transform: scale(1.02); }
.badge { position: absolute; top: -5px; right: -5px; background: red; color: white; border-radius: 50%; padding: 2px 5px; }
.actions { margin-top: 10px; display: flex; gap: 5px; align-items: center; }
.del { color: red; border: none; background: none; cursor: pointer; }
</style>