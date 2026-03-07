
import {
    PieChart, Pie, Cell, Tooltip, Legend,ResponsiveContainer
} from "recharts"

type Stats = {
    totalUniqueIps: number,
    blockedIPs: number
}

export function BlockRateChart({ stats }: { stats: Stats }) {
    const data = [
        { name: "Blocked IPs", value: stats.blockedIPs===0? 1: stats.blockedIPs },
        { name: "Allowed IPs", value: stats.totalUniqueIps - stats.blockedIPs===0? 1: stats.totalUniqueIps - stats.blockedIPs }
    ]

    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={data}
                    dataKey="value"
                    outerRadius={100}
                    label
                >
                    <Cell fill="#ff3b3b" />
                    <Cell fill="#00ff88" />
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    )
}