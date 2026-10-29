import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import Notepad from './Notepad.vue'
import router from './router'
import './assets/css/main.css'

const app = createApp(Notepad)

app.use(createPinia())
app.use(router)

app.mount('#app')
