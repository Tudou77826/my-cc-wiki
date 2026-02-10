<template>
  <a :href="link" class="doc-card">
    <div class="doc-card-icon">
      <component :is="iconComponent" />
    </div>
    <div class="doc-card-content">
      <h3 class="doc-card-title">{{ title }}</h3>
      <p class="doc-card-description">{{ description }}</p>
    </div>
    <div class="doc-card-arrow">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
      </svg>
    </div>
  </a>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  icon: String,
  link: String
})

const icons = {
  'book-open': () => '📖',
  'lightbulb': () => '💡',
  'adjustments': () => '⚙️',
  'terminal': () => '⌨️',
  'document': () => '📄',
  'git-branch': () => '🔀',
  'code': () => '💻',
  'chat-alt': () => '💬',
  'users': () => '👥',
  'plug': () => '🔌',
  'sparkles': () => '✨',
  'shield': () => '🛡️'
}

const iconComponent = computed(() => {
  return icons[props.icon] || icons['document']
})
</script>

<style scoped>
.doc-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-brand-soft);
  border-radius: 12px;
  text-decoration: none;
  color: var(--vp-c-text-1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.doc-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(60, 135, 114, 0.15);
  border-color: var(--vp-c-brand);
}

.doc-card-icon {
  font-size: 1.75rem;
  line-height: 1;
  flex-shrink: 0;
}

.doc-card-content {
  flex: 1;
  min-width: 0;
}

.doc-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: var(--vp-c-brand);
}

.doc-card-description {
  font-size: 0.875rem;
  line-height: 1.6;
  margin: 0;
  color: var(--vp-c-text-2);
}

.doc-card-arrow {
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--vp-c-brand);
  opacity: 0;
  transform: translateX(-0.5rem);
  transition: all 0.3s ease;
}

.doc-card:hover .doc-card-arrow {
  opacity: 1;
  transform: translateX(0);
}

@media (max-width: 640px) {
  .doc-card {
    padding: 1rem;
  }
}
</style>
