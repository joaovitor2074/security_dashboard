import { RiskLevel } from "../types/risk.enum";

export interface SecurityLog {
    ip:string
    payload:string
    risk: RiskLevel
    reason:string
    blocked:boolean
    timestamp:Date
}
 

