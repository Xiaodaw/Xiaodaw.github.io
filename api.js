import { GLOBAL_CONFIG } from "./config.js"

async function getServerInfo(server) {
  try {
    const target = server?.trim()
    if (!target) {
      throw new Error("请输入服务器地址")
    }

    const url = `${GLOBAL_CONFIG.apiUrl}${encodeURIComponent(target)}`
    const res = await fetch(url, {
      headers: {
        "User-Agent": "MC-Server-Web/1.0"
      }
    })

    if (!res.ok) {
      throw new Error(`Request Fail: ${res.status}`)
    }

    return await res.json()
  } catch (err) {
    console.error(err)
    return null
  }
}

export default {
  getServerInfo
}