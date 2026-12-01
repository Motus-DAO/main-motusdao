# Information Architecture

Pattern reference: [Web3Privacy Now](https://web3privacy.info/) — dense ecosystems stay navigable by **orienting on home** and **shipping depth via gateways** (projects, docs, portal, academy), not one infinite scroll of everything.

## Home (`/`)

Job: manifesto + product clarity + **Explora el ecosistema**.

```
Hero (morph cards: hybrid line → manifesto + CTA on scroll)
  → Answer block (what MotusDAO is)
  → Tri-path gateway
       ├─ Users / seekers
       ├─ Mental health professionals
       └─ Community / investors
  → Sticky definition coda (MotusDAO es / is + protocol nouns)
  → Living network / layers (protocol copy + scroll-synced sequence)
  → Ecosystem map (bento + outbound surface links)
  → Optional #ecosistema-3d (InfiniteMenu)
  → FAQ
  → Final CTA → tri-path
```

## Audience landings

| Path | Audience | Job |
|------|----------|-----|
| `/users` (`/para-ti`, `/usuarios`) | Users | How to start care / Wellness Hub |
| `/professionals` (`/profesionales`) | Psychologists | Community, Academia, practice tools |
| `/community-investors` (`/comunidad`, `/inversores`) | Builders / members / investors | Participate, agents, governance (claims-safe) |

Keep tri-path labels stable in UX. The home doors link to these internal routes.

## Linked Motus surfaces (subdomains / apps)

Do not rebuild these inside the landing; **link**:

| Surface | URL (canonical) |
|---------|-----------------|
| Wellness Hub | https://app.motusdao.org/ |
| Academia | https://app.motusdao.org/academia |
| PsyChat / MotusAI | https://chat.motusdao.org/ |
| Metaverso | https://metaverso.motusdao.org/ |
| Agents | https://agents.motusdao.org/ |
| Knowledge MCP | https://mcp.motusdao.org/mcp |

## Machine entry points

| Path | Purpose |
|------|---------|
| `/llms.txt` | Curated map for agents |
| `/robots.txt` | Crawler policy |
| `/sitemap.xml` | Index |
| `/api/ecosystem` or `/ecosystem.json` | Machine-readable product catalog (when added) |

## Content distribution rule

If a section needs more than ~one screen of depth → **own route or external docs**, link from home. Home stays the manifesto + gateway.
