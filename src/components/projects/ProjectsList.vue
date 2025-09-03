<template>
  <base-container v-if="user">
    <h2>{{ user.fullName }}: Projects</h2>
    <base-search v-if="hasProjects" @search="updateSearch" :search-term="enteredSearchTerm"></base-search>
    <ul v-if="hasProjects">
      <project-item v-for="prj in availableProjects" :key="prj.id" :title="prj.title"></project-item>
    </ul>
    <h3 v-else>No projects found.</h3>
  </base-container>
  <base-container v-else>
    <h3>No user selected.</h3>
  </base-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import ProjectItem from './ProjectItem.vue';

const props = defineProps({
  user: {
    type: Object,
  }
});

const enteredSearchTerm = ref('');
const activeSearchTerm = ref('');

const availableProjects = computed(() => {
  const projects = props.user?.projects ?? [];
  if (activeSearchTerm.value) {
    return projects.filter(prj =>
      prj.title.toLowerCase().includes(activeSearchTerm.value.toLowerCase())
    );
  }
  return projects;
});

const hasProjects = computed(() => availableProjects.value.length > 0);

const updateSearch = val => enteredSearchTerm.value = val;

// Watch enteredSearchTerm for search updates
watch(enteredSearchTerm, (val) => {
  setTimeout(() => {
    if (val === enteredSearchTerm.value) {
      activeSearchTerm.value = val;
    }
  }, 300);
});

// Watch props.user for user changes and reset search
watch(() => props.user, () => {
  enteredSearchTerm.value = '';
  activeSearchTerm.value = '';
});

</script>

<style scoped>
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>
