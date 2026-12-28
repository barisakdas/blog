---
baslik: MCP integration platform
kod: mcp
hizmet: native-tasarim
ozet: Opening enterprise systems such as ERP to AI tools inside and outside the company.
rol: Design and development
teknoloji: MCP, AI Gateway
cizim:
  - { ad: Chat tools, kutular: [Internal tools, External tools] }
  - { ad: Access, kutular: [AI Gateway] }
  - { ad: Platform, kutular: [MCP integration], vurgu: true }
  - { ad: Enterprise systems, kutular: [ERP, Other systems] }
---

#### Problem

If every chat tool has to be connected to every enterprise system separately, the number of integrations multiplies as both sides grow.

#### Solution

I built a generic integration platform that complies with MCP. Chat tools talk to enterprise systems over the same protocol. Access is exposed securely through the AI Gateway.

#### Result

Tools inside and outside the company can work with enterprise systems. I am now working on assistants that let people operate ERP systems by talking to them.
