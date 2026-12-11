---
home: true
icon: home
title: Home
heroImage: /logo.svg
bgImage: https://theme-hope-assets.vuejs.press/bg/6-light.svg
bgImageDark: https://theme-hope-assets.vuejs.press/bg/6-dark.svg
bgImageStyle:
  background-attachment: fixed
heroText: Ai4Energy
tagline: Heading Towards a New Era of Smart Energy

copyright: Copyright © 2019-2026 Ai4Energy
footer: <div><img src="/logo.svg" alt="Ai4Energy" style="height:18px;vertical-align:middle;margin-right:6px;"><span>西安交通大学 · 绿色氢电全国重点实验室</span> | <span>Copyright © 2019-2026 Ai4Energy</span></div>
---

# Ai4Energy: Heading Towards a New Era of Smart Energy

We are dedicated to developing applications of artificial intelligence in the energy sector across differential algebraic equations (DAEs), electromagnetic transients (EMT), operations research (OR), and physics-informed machine learning.

Our technology stack centers on [ESML v1.9.4 (Energy System Modeling Language)](https://docs.ai4energy.cn/esml/), the [MMPROPS thermophysical property engine](https://docs.ai4energy.cn/mmprops/), and the [ESML Canonical XSD schema](https://docs.ai4energy.cn/schema/), alongside our [Julia](https://julialang.org/) research ecosystem supporting digital twins, EMS/VPP orchestration, and standalone edge station control.

We also offer related graduate courses. Please visit [Smart Energy: From Concept to Practice](https://enpocourses.github.io/enpo811203/) for more information.

## Capabilities

- **ESML v1.9.4 Simulation & Digital Twin Engine**: Unified steady-state Newton, DAE, and EMT (LVRT / PSCAD benchmark) solver backed by 1,070+ zero-debt multi-domain models, external commercial/open solvers (CPLEX, Gurobi, COPT, MOSEK, MindOpt, SCIP), `.esmlx` sealed model delivery, and `.twin.json` export ([docs](https://docs.ai4energy.cn/esml/), early Julia prototype [Ai4EMetaPSE.jl](https://github.com/ai4energy/Ai4EMetaPSE.jl)).

- **MMPROPS Property Engine**: IAPWS-IF97 water/steam, refrigerants, and GERG natural-gas/binary mixtures via CLI and `libesml_mmprops_ffi.so` C ABI ([docs](https://docs.ai4energy.cn/mmprops/)).

- **EMS, VPP & Edge Cabinet Loop**: End-to-end closed-loop workflow spanning ESML physics, DTIL resident digital twins, EMS/VPP day-ahead bidding & OpenADR/IEC-104 dispatch, and bare-metal Edge Cabinet safety-interlocked control.

- **Optimal Control & Julia Ecosystem**: Parameter identification and MPC via [OptControl.jl](https://github.com/ai4energy/OptControl.jl) ([docs](https://ai4energy.github.io/OptControl.jl/dev/)), [Ai4EComponentLib.jl](https://github.com/ai4energy/Ai4EComponentLib.jl), and [Ai4ELab](https://github.com/ai4energy/Ai4ELab).
