import { detectSQLInjection } from "../utils/detectors";
import { RiskLevel } from "../types/risk.enum";
import { SecurityLog } from "../models/log.model";


export class SecurityService {
    private logs: SecurityLog[] = [];
    private blockedIPs: Map<string, number> = new Map()


    analyze(ip: string, payload: string) {


        if (this.isBlocked(ip)) {
            return {
                risk: RiskLevel.HIGH,
                reason: "IP_BLOCKED",
                blocked: true
            }
        }


        let risk = RiskLevel.LOW
        let reason = "NORMAL_ACTIVITY"
        let blocked = false

        if (detectSQLInjection(payload)) {
            risk = RiskLevel.HIGH
            reason = "SQL_injection"
            blocked = true

            // this.blockedIPs.add(ip)
            this.blockIP(ip, 10 * 60 * 1000)
        }

        const log: SecurityLog = {
            ip,
            payload,
            risk,
            reason,
            blocked,
            timestamp: new Date()
        }

        this.logs.push(log)

        return {
            risk,
            reason,
            blocked
        }
    }

    private blockIP(ip: string, duration: number) {
        const expiresAt = Date.now() + duration
        this.blockedIPs.set(ip, expiresAt)
    }
    isBlocked(ip: string): boolean {
        const expiresAt = this.blockedIPs.get(ip)

        if (!expiresAt) {
            return false
        }

        if (Date.now() > expiresAt) {
            this.blockedIPs.delete(ip)
            return false
        }

        return true
    }

    getLogs() {
        return this.logs
    }

    getBlockedIPs() {
        return Array.from(this.blockedIPs.entries()).map(([ip, expiresAt]) => ({
            ip,
            expiresAt,
            remainingMs: expiresAt - Date.now()
        }))
    }





}