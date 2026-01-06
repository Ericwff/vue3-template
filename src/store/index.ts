import useAppStore from './modules/app';
import dateTimeStore from './modules/dateTime';
import useSettingStore from './modules/settings';
import useTagsViewStore from './modules/tagsView';

const useStore = () => ({
  app: useAppStore(),
  setting: useSettingStore(),
  tagsView: useTagsViewStore(),
  dateTimeStore: dateTimeStore(),
});

export default useStore;
