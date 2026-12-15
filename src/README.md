---
home: true
title: 主页
heroImage: /logo.svg
heroText: 奔向智慧能源新时代
tagline: Heading Towards a New Era of Smart Energy
actions:
  - text: 文档中心 docs.ai4energy.cn
    link: https://docs.ai4energy.cn/
    type: primary
  - text: 开源生态 (GitHub)
    link: /opensource/
  - text: 四大商业方案
    link: /solutions/
  - text: 三级授权与升级
    link: /licensing/

copyright: 版权所有 © 2019-2026 Ai4Energy
footer: <div><img src="/logo.svg" alt="Ai4Energy" style="height:18px;vertical-align:middle;margin-right:6px;"><span>西安交通大学 · 绿色氢电全国重点实验室</span> | <span><a href="https://beian.miit.gov.cn/" target="_blank">陕ICP备19000424号-2</a></span> | <span><a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=61010302001034" target="_blank"><img src="/assets/image/beianicon.png">陕公网安备 61010302001034号</a></span></div>
---

## 开源占领心智 × 商业精准变现

Ai4Energy 致力于构建下一代**物理机理驱动 + 人工智能增强**的工业能源仿真与智控底座。我们以 **MIT / Apache 开源生态**统一能源系统建模语言与标准组件规范，以**四大高壁垒工业商业方案**交付可验证的工程收益，实现从科研教学到大规模工业现场的零重写平滑升级。

---

## 一、开源生态基座（零门槛上车）

托管于 [github.com/ai4energy](https://github.com/ai4energy)，采用 **MIT / Apache** 协议开放，让高校师生、科研团队与工程开发者零门槛上手工业级声明式能源建模。

<div class="ai4e-grid-3">
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">语言规范 · MIT/Apache</span>
    <h3>ESML v2.0 冻结语言规范</h3>
    <p>仓库：<a href="https://github.com/ai4energy/esml-language" target="_blank"><code>ai4energy/esml-language</code></a></p>
    <p>声明式纯 SI 单位制、面向多能流 DAE/EMT 与优化的冻结语法与语义规范，内置 <strong>8 闸门零漂移</strong> 校验体系，确保跨团队、跨版本模型可验证、可复现。</p>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">标准模型库 · 181 件</span>
    <h3>ESL v2.0 开源标准模型库</h3>
    <p>仓库：<a href="https://github.com/ai4energy/esml-libraries" target="_blank"><code>ai4energy/esml-libraries</code></a></p>
    <p>精选 <strong>181 件</strong> 开源标准件，覆盖 <strong>11 大规范域（<code>00-core..10-multi-energy</code>）</strong>，与商业库 <strong>100% 同树同标</strong>，工程扩容时模型代码 <strong>零重写升级</strong>。</p>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">双语客户端 · 教学参考</span>
    <h3>esml-python &amp; esml-julia</h3>
    <p>开源 Python / Julia 双语客户端，支持 <strong>512 未知量公开免费</strong> 与 <strong>4,096 高校 <code>.edu.cn</code> 实名免费学术许可</strong>；同步开放纯 Julia 教学参考实现 <a href="https://github.com/ai4energy/esml-engine-julia-ref-impl" target="_blank"><code>esml-engine-julia-ref-impl</code></a>。</p>
  </div>
</div>

> 同时持续维护 [OptControl.jl](https://github.com/ai4energy/OptControl.jl)、[Ai4EComponentLib.jl](https://github.com/ai4energy/Ai4EComponentLib.jl)、[Ai4ELab](https://github.com/ai4energy/Ai4ELab) 与研究生课程 [智慧能源：从概念到实践](https://enpocourses.github.io/enpo811203/)。查看 [开源生态全景 →](/opensource/)

---

## 二、四大高壁垒商业方案

> **商业化授权说明**：`ESML` 商业化由 **深圳鼎拓智控科技有限公司（`dingtuo-esml`）** 正式授权与交付，其余硬件、诊断与体系化课程模块支持按需灵活交付。

<div class="ai4e-grid-2">
  <div class="ai4e-card">
    <span class="ai4e-badge">方案 01 · 核心工业软件</span>
    <h3>ESML Pro 工业级求解与物性内核</h3>
    <ul>
      <li><strong>20 万维大网多核并行 3.2 s</strong>（雅可比 <strong>4× 加速</strong>）、刚性 <code>BDF(1..5)</code>、图分解 Schur 补；</li>
      <li><strong>MMProps R6</strong> 多介质热物性引擎：10 大物性方法 / PC-SAFT / 石油 TBP / 320+ 工业 BIP；</li>
      <li><strong>ESML Pro 1,084 件工业商业库</strong>（9/9 零妥协门禁），支持 <strong>17-SKU 模块化授权</strong>。</li>
    </ul>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge">方案 02 · 软硬一体智控</span>
    <h3>能源站边端智控硬件柜</h3>
    <ul>
      <li>面向 <strong>AirPlant 空压站 / 工业锅炉 / 制冷冷站 / 储能电站</strong> 开箱即用；</li>
      <li><strong>DTIL-1 / DTIL-2 严格虚实隔离双孪生</strong>，在线盲辨识隐性泄漏与设备衰减；</li>
      <li>防喘振硬互锁、断网自治与无扰回退，工业现场实测综合节电 <strong>10–15%</strong>。</li>
    </ul>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge">方案 03 · 高价值专项与合规</span>
    <h3>工业装置疑难机理诊断 &amp; 绿氢出海 CBAM 一体机</h3>
    <ul>
      <li>多图 P&amp;ID 还原 + FVM CFD / 机理根因诊断，支撑真实 <code>.bkp</code> 对拍（核心工况偏差 <strong>~1%</strong>）；</li>
      <li>面向绿氢、绿氨与高耗能出海企业，内置 <strong>(EU) 2023/956</strong> 正式期配额退坡测算；</li>
      <li>提供 <strong>RFNBO 小时级审计</strong> 与可追溯碳足迹证据链导出。</li>
    </ul>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-amber">方案 04 · 标准化知识产品</span>
    <h3>75 卷《模型代码之书》（正式出版筹备中）+ 48 小时通关体系课</h3>
    <ul>
      <li><strong>1,179 个求解器真火实跑算例零失败</strong>，覆盖热力、流体、电力、电化学与多能耦合全谱系；</li>
      <li>配套 <strong>3D 互动探索台</strong> 与自动化认证考核体系；</li>
      <li><strong>交付边界清晰</strong>：纯体系化自学与平台实践，<strong>不提供人工答疑</strong>。</li>
    </ul>
  </div>
</div>

查看 [四大商业方案详情 →](/solutions/)

---

## 三、三级授权与平滑升级路径

同一套 `ESML v2.0` 语法与 `ESL v2.0` 同树同标组件体系，从开源学习、高校科研到 20 万维工业级工程交付，**模型资产零重写**。

<div class="ai4e-grid-3">
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">Tier 1 · 公开免费</span>
    <h3>Community 开源社区版</h3>
    <div class="ai4e-tier-num">512 未知量</div>
    <p>零门槛公开免费使用，开箱即用 <code>esml-python</code> / <code>esml-julia</code> 客户端与 <code>ESL v2.0</code> 181 件开源标准件，适合快速验证与日常工程建模。</p>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge">Tier 2 · 高校学术免费</span>
    <h3>Academic 高校学术版</h3>
    <div class="ai4e-tier-num">4,096 未知量</div>
    <p>面向 <code>.edu.cn</code> 高校师生开放<strong>实名年签免费学术许可</strong>，充分满足课题组研究、毕业设计、论文复现与大规模多能流教学实验。</p>
  </div>
  <div class="ai4e-card ai4e-card-highlight">
    <span class="ai4e-badge ai4e-badge-amber">Tier 3 · 鼎拓商业授权</span>
    <h3>ESML Pro 工业商业版</h3>
    <div class="ai4e-tier-num">无上限</div>
    <p>由 <strong>深圳鼎拓智控科技有限公司（<code>dingtuo-esml</code>）</strong> 提供 <strong>17-SKU 模块化授权</strong>，解锁 1,084 件商业库、MMProps R6、20 万维并行求解器与工程级服务。</p>
  </div>
</div>

查看 [授权细则与申请流程 →](/licensing/)

---

## 四、认识我们的品牌形象：「鼎铭 · DingMing」

<div class="ai4e-brand-card">
  <img src="/dingming-avatar.png" alt="鼎铭 DingMing" class="ai4e-brand-avatar" />
  <div class="ai4e-brand-body">
    <span class="ai4e-badge">Ai4Energy × DingTuo 品牌伙伴</span>
    <h3 style="margin: 0.2rem 0 0.5rem;">鼎铭 · DingMing — 陪伴工程师与科研人的智慧能源向导</h3>
    <p style="margin: 0 0 0.75rem; line-height: 1.7;">
      「鼎铭」象征<strong>问鼎机理精度、铭刻工程可信度</strong>。无论是阅读 75 卷《模型代码之书》、上手 <code>ESL v2.0</code> 开源标准件，还是部署 <code>ESML Pro</code> 与能源站边端智控柜，鼎铭都在文档中心与工程生态中陪伴您一步到位。
    </p>
    <div class="ai4e-cta-row">
      <a class="ai4e-btn ai4e-btn-primary" href="https://docs.ai4energy.cn/" target="_blank">前往文档中心 docs.ai4energy.cn</a>
      <a class="ai4e-btn ai4e-btn-outline" href="mailto:mingtao@xjtu.edu.cn">商务与学术联系：mingtao@xjtu.edu.cn</a>
      <a class="ai4e-btn ai4e-btn-outline" href="/contactus/">更多联系通道</a>
    </div>
  </div>
</div>
