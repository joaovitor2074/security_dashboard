# Security Monitoring Dashboard

Dashboard full stack para simular a análise de requisições, detectar padrões simples de SQL injection e acompanhar indicadores de segurança.

## Funcionalidades

- Análise de IP e payload por uma API REST
- Detecção de padrões suspeitos de SQL injection
- Bloqueio temporário de IPs identificados como risco alto
- Registro das requisições analisadas
- Indicadores de volume, IPs únicos e taxa de bloqueio
- Gráfico de monitoramento no front-end
- Rate limiting nas requisições da API

## Tecnologias

- React
- TypeScript
- Vite
- Express
- Recharts
- express-rate-limit

## Estrutura

```text
security_dashboard/
├── front-end/   # dashboard em React e TypeScript
├── back-end/    # API e regras de detecção
└── README.md
```

## Como executar

### API

```bash
cd back-end
npm install
npm run dev
```

A API inicia em `http://localhost:3000`.

### Front-end

```bash
npm install
npm run dev
```

## Endpoints

| Método | Rota | Finalidade |
| --- | --- | --- |
| `POST` | `/analyze` | Analisa IP e payload |
| `GET` | `/logs` | Lista as análises registradas |
| `GET` | `/stats` | Retorna os indicadores |
| `GET` | `/blocked` | Lista os IPs bloqueados |

## Observação

Este é um projeto educacional. A detecção utiliza regras simples em memória e não substitui um WAF ou uma solução de segurança para produção.

---

Desenvolvido por [João Vitor](https://github.com/joaovitor2074).
