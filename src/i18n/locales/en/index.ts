import dashboardTranslations from './dashboard';
import mainTranslations from '../en';

// Combine all translation namespaces
const combinedTranslations = {
  ...mainTranslations.translation,
  ...dashboardTranslations
};

// Export combined translations
const en = {
  translation: combinedTranslations
};

export default en; 