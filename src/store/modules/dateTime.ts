//vue3 pinia store
import { defineStore } from 'pinia';

const dateTimeStore = defineStore({
  id: 'dateTime',
  state: () => ({
    serverTime: 0,
  }),
  actions: {
  },
});
export default dateTimeStore;