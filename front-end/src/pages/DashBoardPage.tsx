import { useEffect, useMemo, useState } from "react";
import { fetchLogs, fetchBlockedIPs } from "../services/api.ts";


import { BlockRateChart } from "../components/layout/grafico.tsx";





export default function DashBoardPage() {
    const [logs, setLogs] = useState([])
    const [blockedIPs, setBlockedIPs] = useState([])

    useEffect(() => {
        fetchLogs().then(setLogs)
        fetchBlockedIPs().then(setBlockedIPs)
    }, [])

    const totalUniqueIps = useMemo(() => {
        return new Set(logs.map((log: any) => log.ip)).size
    }, [logs])
    console.log("logs:", logs)

    const stats = {
        totalUniqueIps,
        blockedIPs: blockedIPs.length
    }

    return (
        <div className="dashboard">
            <h1 className="title-h1">Security monitoring Dashboard</h1>



            <section>
                <h2 className="p-sections">Overview</h2>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-title">Total Requests</div>
                        <div className="stat-value">{logs.length}</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-title">Blocked IPs</div>
                        <div className="stat-value">{blockedIPs.length}</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-title">Unique IPs</div>
                        <div className="stat-value">{totalUniqueIps}</div>
                    </div>
                </div>
            </section>

            <section>
                <BlockRateChart stats={stats} />
            </section>
        </div>
    )

}

