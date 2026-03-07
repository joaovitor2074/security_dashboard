const API_URL = "http://localhost:3000"


export const fetchLogs = async ()=>{
    const res = await fetch(`${API_URL}/logs`)

    return res.json()
}

export const fetchBlockedIPs = async ()=>{
    const res = await fetch(`${API_URL}/blocked`)
    return res.json()
}