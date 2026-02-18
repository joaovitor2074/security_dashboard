
export function detectSQLInjection(payload: string):boolean {
    const sqlPatterns = [
        "SELECT",
        "DROP",
        "INSERT",
        "DELETE",
        "UPDATE",
        "--",
        "' OR 1=1",
        "' OR '1'='1'"
    ]

    const normalizedPayload = payload.toUpperCase()

    return sqlPatterns.some(patterns =>
        normalizedPayload.includes(patterns)
    )
}