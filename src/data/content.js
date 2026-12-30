import * as base from './portfolio';
import hy from './translations/hy';
import ru from './translations/ru';

const translations = { hy, ru };

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// Overrides deep-merge into the English base. An override array merges by index;
// an override object on a base array of `{ id }` items merges by id.
function merge(baseValue, override) {
  if (override === undefined) return baseValue;
  if (Array.isArray(baseValue) && Array.isArray(override)) {
    return baseValue.map((item, index) => merge(item, override[index]));
  }
  if (Array.isArray(baseValue) && isObject(override)) {
    return baseValue.map(item => merge(item, override[item.id]));
  }
  if (isObject(baseValue) && isObject(override)) {
    return Object.fromEntries(Object.entries(baseValue).map(([key, value]) => [key, merge(value, override[key])]));
  }
  return override;
}

export function getContent(code) {
  const { portfolio, navigation, projects, skillGroups, experience, certificationGroups } = base;
  return merge({ portfolio, navigation, projects, skillGroups, experience, certificationGroups }, translations[code]);
}
