import './assets/main.css'
import { createApp } from 'vue'
import FormComponent from './components/FormComponent.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import  library from './icons/icon'
import { AgGridVue } from "ag-grid-vue3"; 
import App from './App.vue'

const app = createApp(App);
app.component('FormComponent', FormComponent)
app.component('FontAwesomeIcon', FontAwesomeIcon)
app.component('ag-grid-vue', AgGridVue);
app.mount('#app');
