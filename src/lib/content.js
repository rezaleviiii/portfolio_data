import { defaultData } from '../data/defaultData.js';
import { deepMerge } from './utils.js';

/**
 * Pastikan data selalu lengkap, walau data tersimpan dibuat dari versi lama.
 * Bila bentuk data berubah (schemaVersion berbeda), isi lama diabaikan agar website tidak rusak.
 */
export const withDefaults = (stored) => {
  const usable = stored && stored.schemaVersion === defaultData.schemaVersion ? stored : null;
  return deepMerge(defaultData, usable || {});
};
