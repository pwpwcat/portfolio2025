// src/lib/microcmsClient.ts
import { createClient } from 'microcms-js-sdk'

// microCMS用クライアント
export const client = createClient({
    serviceDomain: import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN, // サービスドメイン
    apiKey: import.meta.env.VITE_MICROCMS_API_KEY, // APIキー
})
