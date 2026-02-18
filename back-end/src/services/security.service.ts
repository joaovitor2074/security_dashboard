import { detectSQLInjection } from "../utils/detectors";
import { RiskLevel } from "../types/risk.enum";
import { SecurityLog } from "../models/log.model";


export class SecurityService{
    private logs:SecurityLog[]=[];
    private blockedIPs: Set<string> = new Set


    analyze(ip:string,payload:string){

        if(this.blockedIPs.has(ip)){
            return {
                risk:RiskLevel.HIGH,
                reason:"IP_BLOCKED",
                blocked:true

            }
        }


        let risk = RiskLevel.LOW
        let reason = "NORMAL_ACTIVITY"
        let blocked = false

        if(detectSQLInjection(payload)){
            risk = RiskLevel.HIGH
            reason = "SQL_injection"
            blocked = true

            this.blockedIPs.add(ip)
        }

        const log:SecurityLog = {
            ip,
            payload,
            risk,
            reason,
            blocked,
            timestamp: new Date()
        }

        this.logs.push(log)

        return{
            risk,
            reason,
            blocked
        }
    }

    getLogs() {
        return this.logs
    }

    getBlockedIPs(){
        return Array.from(this.blockedIPs)
    }
    
}