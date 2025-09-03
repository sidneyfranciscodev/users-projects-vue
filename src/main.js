import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import BaseContainer from './components/UI/BaseContainer.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.component('base-container', BaseContainer);

app.mount('#app')
