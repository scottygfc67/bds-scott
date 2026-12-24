# Briggs design reference system

Updated 18 December 2026. This is an auditable reference workflow, not a replacement for Briggs' bespoke design.

## Required workflow for each section

1. Define the job: what does a customer learn, understand or do?
2. Search real-world sections in Unsection; find two to three strong examples. Use Mobbin for complete product flows/admin patterns when connected.
3. Compare typography, content density, layout, movement and visual hierarchy. Select one intentional interaction only when it communicates a benefit.
4. Search component registries and current documentation for implementation options; view examples and source before installing anything. For reference-only research, prefer docs/screenshots and avoid adding dependencies.
5. Adapt structure and interaction into an original Briggs composition. Preserve approved charcoal #181818, paper #F7F7F2, violet #6433C7, acid #C6F24E, photographic footer, useful copy and SEO routes. Use acid for actions, violet for active state/art direction. Full-width editorial rhythm with readable copy measures and selective texture; no blanket noise.
6. Verify keyboard, touch, reduced motion, layout at small and large breakpoints, visual screenshot, and functionality. Demos must be explicitly illustrative; never imply example integrations are live. Don't deploy to production before review.

## Reference sources, prioritised

| Source | Use | Access |
| --- | --- | --- |
| Unsection | Real shipped sections, art direction, sectional composition | Active ChatGPT connector; verified get_section and search_sections |
| Mobbin | Real screens and UX flows, especially bespoke client admin panels | ChatGPT plugin connected; live section search refused because Mobbin MCP requires a paid plan |
| Figma | Own design references, design systems and specifications | Existing plugin |
| shadcn | Accessible primitives and multi-registry discovery | Repo configured, local MCP handshake verified |
| React Bits | Grainient, animated backgrounds, restrained text/image effects | Registry via shadcn; free items; Pro needs a license |
| Aceternity | Sticky scroll reveal, timeline, illustrated blocks | Registry via shadcn; Pro blocks require entitlement |
| Magic UI | Animated Beam, Orbiting Circles, Marquee | Registry via shadcn |
| Animate UI | Motion primitives, animated icons, progress controls | Registry via shadcn |
| Cult UI | Shader heroes, editable mockups, bespoke form interactions | Registry via shadcn |
| ReUI | Data-heavy admin UI and editorial primitives | Registry via shadcn; explicit radix-lyra discovery style; check licenses and dependencies |
| 21st.dev | Search and compare React component ideas; retrieve actual component source where permitted | Configured remote MCP; account OAuth required |
| Motion AI Kit | Official motion/react examples, spring timing and performance advice | Configured remote free documentation MCP |
| Kibo UI | Functional calendars, upload, data tables, kanban and dashboards | Configured remote documentation MCP |
| Context7 | Current documentation/examples for libraries like Next.js, Motion and React | ChatGPT plugin connected; live library resolution and documentation retrieval verified |
| Motion Primitives | Additional restrained motion examples | Docs https://motion-primitives.com/docs |
| Shadcn Studio | Components, blocks and illustrations; check free/paid access | Docs https://shadcnstudio.com/docs/getting-started/shadcn-studio-mcp-server |

## Reusable developer config

The root `components.json` maps six public registries (plus shadcn default). `.codex/config.toml` and `.mcp.json` define the design MCP servers for trusted Codex and compatible clients. No credentials, no global CSS reset, no new production package dependencies; the site is currently CSS Modules + Motion, not a fully initialised shadcn app. Before installing a library component, review required primitives, the cn helper, Tailwind theme mapping, package additions and licenses. Install only the selected source, not an entire UI kit.

In a trusted local checkout restart Codex to load the project config, then run `codex mcp list`. For shadcn use search_items_in_registries / view_items_in_registries, then get_item_examples_from_registries and get_add_command_for_items. For 21st use account OAuth by running `codex mcp login 21st` if required; no secrets in the repo. Motion and Kibo are public documentation endpoints. These files are for developer clients, not a mechanism for installing new ChatGPT apps automatically.

**Verification in this workspace:** shadcn 4.24.1 started, initialized and returned its tool list and four initial custom registries. Actual searches for Timeline, Animated Beam, Grainient and Gradient returned SOCKS proxy ConnectionRefused errors because the executor cannot access the public registry hosts. Later registry entries and hosted MCPs are configured but their remote calls are not verified here. Unsection references and official public docs remain usable via the existing connected research tools. 

## Current chosen references 

- [Arrakis workflow evolution](https://www.unsection.com/section/arrakis-workflow-evolution-feature-section): open left-hand stage list against an evolving illustrative graphic. Use a click-driven stage rail and building blocks showing real project deliverables, not a fake value chart.
- [Vobiz integrations](https://www.unsection.com/section/vobiz-integrations-feature-section): orbit-like wiring with a restrained glow and central integration hub. Briggs' example uses its own topology, labels, toggleable connections and a simulated workflow.
- [Optimism integrations](https://www.unsection.com/section/optimism-integrations-feature-section): structured, image/diagram-led explanation of an ecosystem; favour clear discrete capabilities over a wall of copy. [Live website](https://optimism.io/).
- [Magic UI Animated Beam](https://magicui.design/docs/components/animated-beam) and [Orbiting Circles](https://magicui.design/docs/components/orbiting-circles): reference for directional connection animation, not compulsory import.
- [Aceternity timeline](https://ui.aceternity.com/components/timeline): reference for scroll-connected progress in longer process pages.
- [React Bits Grainient](https://reactbits.dev/backgrounds/grainient): possible alternate hero/background concept, not blanket page grain.

## Official setup sources

- https://ui.shadcn.com/docs/mcp
- https://github.com/DavidHDev/react-bits
- https://ui.aceternity.com/components/cli
- https://magicui.design/docs/mcp
- https://animate-ui.com/docs/mcp
- https://www.cult-ui.com/docs/mcp-server
- https://reui.io/docs/registry
- https://github.com/21st-dev/magic-mcp/blob/main/llms-install.md
- https://motion.dev/docs/ai-kit-install
- https://www.kibo-ui.com/docs/mcp

## Mobbin admin-panel reference starting points

Mobbin connection is confirmed. Direct MCP section search was refused because the account requires a paid plan. These are independently identified public category starting points from before the MCP became available, not MCP search results:
- [Admin panels](https://mobbin.com/explore/web/screens/admin-panel) — editing, creation, publishing and reorder flows.
- [Management dashboards](https://mobbin.com/explore/web/screens/management-dashboards) — bookings, commerce, email, payment and management views.
- [Settings & preferences](https://mobbin.com/explore/web/screens/settings-preferences) — integrations, connect and unlink flows, permission settings.

Research the clients’ complete content-management workflows here; use Unsection for visitor-facing brand compositions. Use reference patterns, not clones.

Context7 verification: resolved /shadcn-ui/ui and /motiondivision/motion, queried official documentation and the Motion v14 source. The shadcn docs corroborated the multi-registry MCP and project config; the requested shadcn version was not indexed, so Context7 served current docs instead. No paid plan activated or API key committed.
