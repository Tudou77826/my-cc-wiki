<template>
  <div class="doc-card-grid">
    <slot />
  </div>
</template>

<style scoped>
.doc-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

@media (max-width: 640px) {
  .doc-card-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
