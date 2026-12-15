---
home: true
title: 主页
heroImage: /logo.svg
heroText: 奔向智慧能源新时代
tagline: Heading Towards a New Era of Smart Energy
copyright: 版权所有 © 2019-2026 Ai4Energy
footer: '<div style="display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;line-height:1.6;"><span style="display:inline-flex;align-items:center;gap:6px;"><img src="/logo.svg" alt="Ai4Energy" style="height:18px;width:auto;padding:2px 5px;background:#fff;border:1px solid #e2e8f0;border-radius:5px;display:inline-block;margin:0;">西安交通大学 · 绿色氢电全国重点实验室</span><span style="opacity:.45;">|</span><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">陕ICP备19000424号-2</a><span style="opacity:.45;">|</span><a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=61010302001034" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:4px;"><img src="/assets/image/beianicon.png" alt="公网安备" style="height:15px;width:15px;display:inline-block;margin:0;"><span>陕公网安备 61010302001034号</span></a></div>'
---

<div class="ai4e-sovereign">
<div class="ai4e-hero-split">
<div>
<div class="ai4e-kicker"><span class="ai4e-kicker-dot"></span>ESML v2.0 · ESL v2.0 · MMPROPS R6</div>
<h1 class="ai4e-h1"><span>奔向智慧能源新时代</span></h1>
<p class="ai4e-lead">从第一性原理出发，重造能源系统的声明式建模语言、多核稀疏求解内核与多介质物性底座——以统一数学表达贯通 DAE、EMT、EOS 与优化控制。</p>
<div class="ai4e-cta-row">
<a class="ai4e-btn ai4e-btn-primary" href="https://docs.ai4energy.cn/" target="_blank">文档中心 docs.ai4energy.cn →</a>
<a class="ai4e-btn ai4e-btn-ghost" href="https://github.com/ai4energy" target="_blank">github.com/ai4energy</a>
</div>
</div>
<div class="ai4e-term">
<div class="ai4e-term-bar">
<span class="ai4e-term-dots"><i></i><i></i><i></i></span>
<span>esml v1.9.4 · multi-core sparse kernel</span>
</div>
<pre class="ai4e-term-body" v-pre><span class="t-dim">$</span> <span class="t-cmd">esml solve case9241pegase.esml --threads 8 --json</span>
{
  <span class="t-dim">"system"</span>:    <span class="t-cmd">"PEGASE-9241"</span>,
  <span class="t-dim">"unknowns"</span>:  <span class="t-num">194664</span>,
  <span class="t-dim">"converged"</span>: <span class="t-ok">true</span>,
  <span class="t-dim">"iterations"</span>: <span class="t-num">6</span>,
  <span class="t-dim">"residual"</span>:  <span class="t-ok">2.597e-12</span>,
  <span class="t-dim">"jacobian"</span>:  <span class="t-num">"4.03x parallel"</span>,
  <span class="t-dim">"solve_s"</span>:   <span class="t-num">3.21</span>
}
<span class="t-dim">$</span> <span class="t-cmd">esml check 00-core/ports/port-types.esml -L esl-v2</span>
<span class="t-ok">PASS</span> · 181/181 pure-SI models · 0 drift</pre>
</div>
</div>
<div class="ai4e-metrics">
<div>
<div class="ai4e-metric-val">194,664</div>
<div class="ai4e-metric-lbl">PEGASE-9241 未知数 · 3.21 s 收敛</div>
</div>
<div>
<div class="ai4e-metric-val">4.03×</div>
<div class="ai4e-metric-lbl">多核并行稀疏雅可比 · 逐位一致</div>
</div>
<div>
<div class="ai4e-metric-val">10 EOS</div>
<div class="ai4e-metric-lbl">MMProps R6 · PC-SAFT · TBP · 320+ BIP</div>
</div>
<div>
<div class="ai4e-metric-val">181</div>
<div class="ai4e-metric-lbl">ESL v2.0 开源标准件 · 11 规范域</div>
</div>
</div>
<div class="ai4e-pillars">
<div class="ai4e-pillar">
<div class="ai4e-pillar-num">01 / LANGUAGE</div>
<h3>ESML v2.0</h3>
<p>冻结的声明式能源系统建模语言。纯 SI 量纲、混合 DAE、刚性 BDF(1..5)、多速率时钟与 8 道零漂移机检闸门。</p>
<a href="https://github.com/ai4energy/esml-language" target="_blank">ai4energy/esml-language →</a>
</div>
<div class="ai4e-pillar">
<div class="ai4e-pillar-num">02 / STANDARD LIBRARY</div>
<h3>ESL v2.0</h3>
<p>MIT 开源标准模型库，覆盖 <code>00-core</code> 至 <code>10-multi-energy</code> 11 大规范域，全量通过引擎实跑检验，以开源定义行业接口标准。</p>
<a href="https://github.com/ai4energy/esml-libraries" target="_blank">ai4energy/esml-libraries →</a>
</div>
<div class="ai4e-pillar">
<div class="ai4e-pillar-num">03 / KERNELS &amp; CLIENTS</div>
<h3>Multi-Core · MMProps R6</h3>
<p>BLT 层级并行、图分解 Schur 补与原生 Rust 多介质物性内核，配套 MIT 双语客户端 <code>esml-python</code>、<code>esml-julia</code> 与 <code>mmprops</code>。</p>
<a href="/opensource/">浏览开源矩阵 →</a>
</div>
</div>
<div class="ai4e-bottom-bar">
<div class="ai4e-brand-mini">
<img src="/dingming-avatar.png" alt="鼎铭 DingMing" />
<div>
<div class="ai4e-brand-mini-title">鼎铭 · Ai4Energy</div>
<div class="ai4e-brand-mini-sub">《模型代码之书 · 七种武器》（75 卷）正式出版筹备中，暂不公开全文</div>
</div>
</div>
<div class="ai4e-links-inline">
<a href="https://github.com/ai4energy/esml-python" target="_blank">esml-python</a>
<a href="https://github.com/ai4energy/esml-julia" target="_blank">esml-julia</a>
<a href="https://github.com/ai4energy/mmprops" target="_blank">mmprops</a>
<a href="https://github.com/ai4energy/ai4ellm" target="_blank">ai4ellm</a>
<a href="mailto:mingtao@xjtu.edu.cn">mingtao@xjtu.edu.cn</a>
</div>
</div>
</div>
