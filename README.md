<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/kxchen36-dark.png">
  <img alt="Hi, I’m KxChen36, an AI Application Engineer." src="./assets/kxchen36-light.png" width="100%">
</picture>

I build tools that make AI failures reproducible. I work in Python and JavaScript on agent testing, evaluation and data automation.

**[Personal website](https://kx-36.github.io/?lang=en)** · [中文主页](https://kx-36.github.io/?lang=zh) · [Agent playground](https://kx-36.github.io/?lang=en#playground) · [Upstream work](https://kx-36.github.io/?lang=en#contributions)

### [EvalTwins](https://github.com/kx-36/evaltwins) — Which case got worse?

A simulated support router improves from 3/6 to 5/6 but recommends an account reset when it should abstain. [Compare the two runs](https://kx-36.github.io/evaltwins/?lang=en), paste your own spreadsheet or [set release rules in Python](https://github.com/kx-36/evaltwins#use-your-own-results).

### [SplitSSE](https://github.com/kx-36/splitsse) — Where did the stream break?

Cut a UTF-8 character in two and see what a streaming client actually receives. [Move the byte boundary](https://kx-36.github.io/splitsse/?lang=en) or [test your Fetch parser](https://github.com/kx-36/splitsse#test-your-own-parser) with a saved SSE response. The [five-fixture example](https://github.com/kx-36/splitsse#compare-a-repair-across-five-fixtures) turns the actual decoder runs into an EvalTwins report.

### [AckDrop](https://github.com/kx-36/ackdrop) — Would you retry?

An agent tries to send an email and gets a timeout. Did the request get lost, or did the email arrive and only the receipt go missing? I built two simulated inboxes so you can see both outcomes side by side.

Choose how the agent handles the timeout. [Retry](https://kx-36.github.io/ackdrop/?lang=en&case=basic&policy=retry) · [Stop](https://kx-36.github.io/ackdrop/?lang=en&case=basic&policy=stop) · [Reuse the request ID](https://kx-36.github.io/ackdrop/?lang=en&case=basic&policy=request)

The [Python harness](https://github.com/kx-36/ackdrop#run-it-in-a-minute) runs offline. You can also [test a LangGraph retry policy](https://github.com/kx-36/ackdrop#langgraph-example).

### [FedMem-VOI](https://github.com/kx-36/FedMem-VOI) — What if feedback is missing?

A missing outcome and a known failure tell us different things. This [small Python example](https://github.com/kx-36/FedMem-VOI/blob/main/demo.py) uses synthetic data to show how much that distinction can change a comparison between two policies.

### Upstream work

- [Vega-Lite #10033](https://github.com/vega/vega-lite/pull/10033) · A shared brush can lose its initial range on the second chart. The proposed fix keeps the range with the right view and field. [Four compiler checks](https://github.com/kx-36/kx-36/tree/main/repro#vega-lite)
- [Papa Parse #1259](https://github.com/mholt/PapaParse/pull/1259) · A partial row can make a semicolon CSV look like a single column. The proposed fix samples complete records. [Try all 21 chunk sizes](https://github.com/kx-36/kx-36/tree/main/repro#papa-parse)

<details>
<summary>中文简介</summary>

我用 Python 和 JavaScript 做智能体测试、评测和数据自动化。最近在做一些可以离线复现 AI 故障的工具。

- **[EvalTwins](https://kx-36.github.io/evaltwins/?lang=zh)**　总分提高了，哪一题反而退步了？粘贴表格逐题对比，或用 [Python](https://github.com/kx-36/evaltwins/blob/main/README.zh-CN.md) 检查关键失败、费用和延迟。
- **[SplitSSE](https://kx-36.github.io/splitsse/?lang=zh)**　拖动字节切点，复现流式回答里的乱码。也能用[本地命令行](https://github.com/kx-36/splitsse/blob/main/README.zh-CN.md) 测试自己的解析器。[联用示例](https://github.com/kx-36/splitsse/blob/main/README.zh-CN.md#连到-evaltwins)会把两种解码器的实测结果交给 EvalTwins 比较。
- **[AckDrop](https://kx-36.github.io/ackdrop/?lang=zh)**　发邮件时遇到超时，重试会不会多发一封？切换两种故障场景，看看收件箱里发生了什么。也可以直接[挑战五道题](https://kx-36.github.io/ackdrop/?lang=zh&mode=quiz)。
- **[FedMem-VOI](https://github.com/kx-36/FedMem-VOI/blob/main/demo.py)**　用合成数据演示怎样区分「没有反馈」和「确认失败」，并计算两种策略表现差值的上下界。

[开源贡献与复现步骤](https://github.com/kx-36/kx-36/tree/main/repro#中文说明) · 用真实的 Vega-Lite 编译器和 Papa Parse 解析器，分别核对共享选区和 CSV 分块读取。

</details>
