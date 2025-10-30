import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { Tooltip } from 'bootstrap'

import App from './App.vue'
import router from './router'
import { createHead } from '@vueuse/head'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './assets/scss/app.scss'
import 'vue-rate/dist/vue-rate.css'
import 'vue3-perfect-scrollbar/dist/vue3-perfect-scrollbar.css'
import 'vue-multiselect/dist/vue-multiselect.css'
import 'vue3-simple-typeahead/dist/vue3-simple-typeahead.css'
import 'dropzone-vue/dist/dropzone-vue.common.css'
import '@vuepic/vue-datepicker/dist/main.css'
import 'vue-slider-component/theme/antd.css'
import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/thumbs'
import 'vue3-form-wizard/dist/style.css'
import 'vue3-treeview/dist/style.css'
import 'leaflet/dist/leaflet.css'
import 'v-onboarding/dist/style.css'

import rate from 'vue-rate'
import VueFeather from 'vue-feather'
import VueApexCharts from 'vue3-apexcharts'
import vueChartist from 'vue-chartist'
import AosVue from 'aos-vue'
import PerfectScrollbar from 'vue3-perfect-scrollbar'
import Datepicker from '@vuepic/vue-datepicker'
import Multiselect from 'vue-multiselect'
import SimpleTypeahead from 'vue3-simple-typeahead'
import DropZone from 'dropzone-vue'
import { Ckeditor } from '@ckeditor/ckeditor5-vue'
import { VueMasonryPlugin } from 'vue-masonry'
import VueNumber from 'vue-number-animation'
import Lightbox from 'vue-easy-lightbox'

import English from '@/core/locales/en.json'
import Russian from '@/core/locales/ru.json'
import Arabic from '@/core/locales/ar.json'
import German from '@/core/locales/ge.json'
import لعربية from '@/core/locales/ae.json'
import 简体中文 from '@/core/locales/cn.json'
import Português from '@/core/locales/pt.json'
import Français from '@/core/locales/fr.json'
import Deutsch from '@/core/locales/de.json'
import Español from '@/core/locales/es.json'

import { createI18n } from 'vue-i18n'

import { useAuthStore } from './store/auth';
import { useNodeStore } from './store/nodes';

const i18n = createI18n({
  legacy: false,
  locale: 'English',
  messages: {
    English: English,
    German: German,
    Russian: Russian,
    Arabic: Arabic,
    Español: Español,
    Deutsch: Deutsch,
    Français: Français,
    Português: Português,
    简体中文: 简体中文,
    لعربية: لعربية,
  },
})

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.use(router);
app.use(DropZone);
app.use(vueChartist);
app.use(AosVue);
app.use(PerfectScrollbar);
app.use(rate);
app.use(SimpleTypeahead);
app.use(VueNumber);
app.use(VueMasonryPlugin);
app.use(Lightbox);
app.component(VueFeather.name!, VueFeather);
app.component('Datepicker', Datepicker);
app.component('apexchart', VueApexCharts);
app.component('Ckeditor', Ckeditor);
app.component('multiselect', Multiselect);

const authStore = useAuthStore();
authStore.checkUser();

const nodeStore = useNodeStore();
nodeStore.checkNodes();

const head = createHead();

app.directive('tooltip', {
  mounted(el) {
    new Tooltip(el)
  },
  unmounted(el) {
    const tooltipInstance = Tooltip.getInstance(el)
    if (tooltipInstance) tooltipInstance.dispose()
  },
})
app.use(head)
app.use(head);
app.mount('#app');
