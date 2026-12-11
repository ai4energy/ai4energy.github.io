---
home: true
icon: home
title: 主页
heroImage: /logo.svg
bgImage: https://theme-hope-assets.vuejs.press/bg/6-light.svg
bgImageDark: https://theme-hope-assets.vuejs.press/bg/6-dark.svg
bgImageStyle:
  background-attachment: fixed
heroText: 奔向智慧能源新时代
tagline: Heading Towards a New Era of Smart Energy

copyright: 版权所有 © 2019-2026 Ai4Energy
footer: <div><img src="/logo.svg" alt="Ai4Energy" style="height:18px;vertical-align:middle;margin-right:6px;"><span>西安交通大学 · 绿色氢电全国重点实验室</span> | <span><a href="https://beian.miit.gov.cn/" target="_blank">陕ICP备19000424号-2</a></span> | <span><a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=61010302001034" target="_blank"><img src="/assets/image/beianicon.png">陕公网安备 61010302001034号</a></span></div>
---


# Ai4Energy: 致力于发展人工智能在能源领域的应用

我们致力于发展人工智能在能源领域的应用，包括从微分代数方程（DAE）、电磁暂态（EMT）到运筹学（OR）与物理机理增强学习。

目前我们已形成以 [ESML v1.9.4 能源系统建模语言与引擎](https://docs.ai4energy.cn/esml/)、[MMPROPS 多介质热物性引擎](https://docs.ai4energy.cn/mmprops/) 与 [ESML Canonical XSD 规范](https://docs.ai4energy.cn/schema/) 为核心的技术栈，同时持续维护面向教学与科研探索的 [Julia](https://julialang.org/) 开源生态，支撑综合能源系统建模仿真、参数辨识、模型预测控制（MPC）、虚拟电厂（VPP）协同与能源站边端智控运行。

我们也开设了相关研究生课程，请访问[智慧能源：从概念到实践](https://enpocourses.github.io/enpo811203/)获取更多相关信息。

## 核心能力

- **ESML v1.9.4 建模、仿真与孪生引擎**。[ESML 文档](https://docs.ai4energy.cn/esml/) 提供声明式 DAE + EMT（低电压穿越 LVRT 与 PSCAD 对标）统一求解，配套 1,070+ 跨领域零债务组件与系统库，支持 CPLEX/Gurobi/COPT/MOSEK/MindOpt/SCIP 等外部商业/开源求解器、`.esmlx` 密封模型交付及 `.twin.json` 数字孪生包导出（早期 Julia 原型见 [Ai4EMetaPSE.jl](https://github.com/ai4energy/Ai4EMetaPSE.jl)）。

- **MMPROPS 多介质热物性引擎**。[MMPROPS 文档](https://docs.ai4energy.cn/mmprops/) 覆盖 IAPWS-IF97 水/蒸汽、制冷剂与 GERG 天然气混合物状态点、相变闪蒸与相包络计算，提供独立 CLI 与 `libesml_mmprops_ffi.so` C ABI 集成。

- **综合能源管理、虚拟电厂与边端智控**。打通「ESML 物理仿真 — DTIL 常驻数字孪生 — EMS 综合能源微网与 VPP 聚合竞价（OpenADR/IEC-104）— 单站边端智控柜（Modbus/OPC-UA 联锁与无扰 PID 回退）」工程闭环。

- **能源系统模型预测控制与优化**。利用优化引擎进行参数辨识（模型校准）与最优控制设计，含开源包 [OptControl.jl](https://github.com/ai4energy/OptControl.jl)（[文档](https://ai4energy.github.io/OptControl.jl/dev/)）及大规模 MILP/LP/碳流核算求解能力。

- **可再生能源组件库与虚拟仿真实验室**。面向教学科研的 [Ai4EComponentLib.jl](https://github.com/ai4energy/Ai4EComponentLib.jl) 与 [Ai4ELab 综合能源系统虚拟仿真实验室](https://github.com/ai4energy/Ai4ELab)。
