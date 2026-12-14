/**
 * Öffentlicher Alias der BtMM-KI (früher Tür-KI).
 * Nutzt dieselbe Scaleway-Anbindung und dieselben Env-Variablen
 * (TUER_KI_*, SCALEWAY_SECRET_KEY, WISSEN_LLM_*). Kein Anthropic.
 */
export { POST, OPTIONS, runtime, dynamic, maxDuration } from '../tuer-ki/route'
