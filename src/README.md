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
  - text: 联系我们
    link: /contactus/

copyright: 版权所有 © 2019-2026 Ai4Energy
footer: <div><img src="/logo.svg" alt="Ai4Energy" style="height:18px;vertical-align:middle;margin-right:6px;"><span>西安交通大学 · 绿色氢电全国重点实验室</span> | <span><a href="https://beian.miit.gov.cn/" target="_blank">陕ICP备19000424号-2</a></span> | <span><a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=61010302001034" target="_blank"><img src="/assets/image/beianicon.png">陕公网安备 61010302001034号</a></span></div>
---

## 物理机理驱动 × 人工智能增强

Ai4Energy 致力于发展人工智能在能源与过程系统工程领域的应用，打通从微分代数方程（DAE）、电磁暂态（EMT）、多介质热物性（EOS）到运筹优化（OR）与物理机理增强学习的全栈科研与开源生态。

---

## 一、核心开源体系

托管于 [github.com/ai4energy](https://github.com/ai4energy)，面向高校师生、科研团队与工程开发者开放统一建模语言、标准模型库与双语接口。

<div class="ai4e-grid-3">
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">语言规范</span>
    <h3>ESML v2.0 冻结语言规范</h3>
    <p>仓库：<a href="https://github.com/ai4energy/esml-language" target="_blank"><code>ai4energy/esml-language</code></a></p>
    <p>声明式纯 SI 单位制、面向多能流 DAE/EMT、事件与多速率时钟的冻结语言规范，内置 <strong>8 闸门零漂移</strong> 校验体系。</p>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">标准模型库 · MIT</span>
    <h3>ESL v2.0 开源标准模型库</h3>
    <p>仓库：<a href="https://github.com/ai4energy/esml-libraries" target="_blank"><code>ai4energy/esml-libraries</code></a></p>
    <p>精选 <strong>181 件</strong> 纯 SI 开源标准件，覆盖 <strong>11 大规范域（<code>00-core..10-multi-energy</code>）</strong>，结构清晰、即插即用。</p>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge ai4e-badge-green">双语客户端 · MIT</span>
    <h3>esml-python &amp; esml-julia</h3>
    <p>开源 Python / Julia 双语客户端，与教学参考实现 <a href="https://github.com/ai4energy/esml-engine-julia-ref-impl" target="_blank"><code>esml-engine-julia-ref-impl</code></a> 及热物性引擎 <a href="https://github.com/ai4energy/mmprops" target="_blank"><code>mmprops</code></a>（MMProps R6）协同工作。</p>
  </div>
</div>

> 同时持续维护 [turtorials](https://github.com/ai4energy/turtorials)、[SICP-Julia-CN](https://github.com/ai4energy/SICP-Julia-CN)、[TCLab.jl](https://github.com/ai4energy/TCLab.jl)、[ai4ellm](https://github.com/ai4energy/ai4ellm) 与研究生课程 [智慧能源：从概念到实践](https://enpocourses.github.io/enpo811203/)。查看 [开源生态全景 →](/opensource/)

---

## 二、核心技术方向

<div class="ai4e-grid-2">
  <div class="ai4e-card">
    <span class="ai4e-badge">核心引擎</span>
    <h3>ESML 多核并行求解与 MMProps R6 物性</h3>
    <ul>
      <li>支持 20 万维大网多核并行（<code>--threads</code>、雅可比 4× 加速、BLT 层级并行、图分解 Schur 补）与刚性 <code>BDF(1..5)</code>；</li>
      <li><strong>MMProps R6</strong> 覆盖 10 大热力学物性方法、原生 PC-SAFT、石油 TBP 虚拟组分切割与 320+ 工业 BIP。</li>
    </ul>
  </div>
  <div class="ai4e-card">
    <span class="ai4e-badge">数字孪生与智能控制</span>
    <h3>多能流系统仿真、孪生与教学研究</h3>
    <ul>
      <li>覆盖空压站/能源站双孪生控制、流程机理诊断、电化学与电力系统多尺度建模研究；</li>
      <li>《模型代码之书》系列专著（<strong>正式出版筹备中，暂不公开全文</strong>）与体系化课程持续建设中。</li>
    </ul>
  </div>
</div>

---

## 三、「鼎铭 · DingMing」与联系交流

<div class="ai4e-brand-card">
  <img src="/dingming-avatar.png" alt="鼎铭 DingMing" class="ai4e-brand-avatar" />
  <div class="ai4e-brand-body">
    <span class="ai4e-badge">Ai4Energy</span>
    <h3 style="margin: 0.2rem 0 0.5rem;">鼎铭 · DingMing</h3>
    <p style="margin: 0 0 0.75rem; line-height: 1.7;">
      「鼎铭」象征<strong>问鼎机理精度、铭刻工程可信度</strong>。无论您是关注开源生态、学术研究，还是探讨产学研深入合作，均欢迎直接邮件联系、预约面谈。
    </p>
    <div class="ai4e-cta-row">
      <a class="ai4e-btn ai4e-btn-primary" href="https://docs.ai4energy.cn/" target="_blank">文档中心 docs.ai4energy.cn</a>
      <a class="ai4e-btn ai4e-btn-outline" href="mailto:mingtao@xjtu.edu.cn">邮件联系：mingtao@xjtu.edu.cn</a>
      <a class="ai4e-btn ai4e-btn-outline" href="/contactus/">联系我们</a>
    </div>
  </div>
</div>
