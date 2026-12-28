---
baslik: AI Gateway
kod: ai-gateway
hizmet: destekli-mimari
ozet: Governed access to language models for teams and agents, from one place.
rol: Design and setup. I own the AI Gateway.
teknoloji: Azure API Management, Azure AI Foundry
cizim:
  - { ad: Consumers, kutular: [Software teams, AI agents] }
  - { ad: AI Gateway, kutular: [Azure API Management], vurgu: true }
  - { ad: Azure AI Foundry, kutular: [Language models] }
---

#### Problem

When every team connects to a language model with its own key, nobody can see who uses which model. The access rules also get rewritten in every application.

#### Solution

I set up a central AI Gateway on Azure API Management. The models run on Azure AI Foundry, and teams and agents reach them through it.

#### Result

The rules for model access live in one place. Teams and agents connect to the models at the same point.
