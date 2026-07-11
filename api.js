import { GLOBAL_CONFIG } from "./config.js"

async function getServerInfo() {
  try {
    const res = await fetch(GLOBAL_CONFIG.apiUrl, {
      headers: {
        "User-Agent": "MC-Server-Web/1.0"
      }
    })
    if (!res.ok) throw new Error("Request Fail")
    const data = await res.json()
    return data
  } catch (err) {
    console.error(err)
    return null
  }
}

export default {
  getServerInfo
}