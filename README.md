<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/kunxu-dark.png">
  <img alt="Hi, I’m Kunxu Chen, an AI Application Engineer." src="./assets/kunxu-light.png" width="100%">
</picture>

I build Python tools for testing AI agents and automating data workflows. I’ve also worked on multimodal fine-tuning, anomaly detection, and time-series forecasting.

**[Personal website](https://kx-36.github.io/?lang=en)**  ·  [中文主页](https://kx-36.github.io/?lang=zh)  ·  [Try the playground](https://kx-36.github.io/?lang=en#playground)

### [AckDrop](https://github.com/kx-36/ackdrop) — Would you retry?

An agent tries to send an email and gets a timeout. Did the request get lost, or did the email arrive and only the receipt go missing? I built two simulated inboxes so you can see both outcomes side by side.

Choose how the agent handles the timeout. [Retry](https://kx-36.github.io/ackdrop/?lang=en&case=basic&policy=retry) · [Stop](https://kx-36.github.io/ackdrop/?lang=en&case=basic&policy=stop) · [Reuse the request ID](https://kx-36.github.io/ackdrop/?lang=en&case=basic&policy=request)

The [Python harness](https://github.com/kx-36/ackdrop#run-it-in-a-minute) runs offline. You can also [test a LangGraph retry policy](https://github.com/kx-36/ackdrop#langgraph-example).

### [FedMem-VOI](https://github.com/kx-36/FedMem-VOI) — What if feedback is missing?

A missing outcome and a known failure tell us different things. This [small Python example](https://github.com/kx-36/FedMem-VOI/blob/main/demo.py) uses synthetic data to show how much that distinction can change a comparison between two policies.

<details>
<summary>中文简介</summary>

我用 Python 测试智能体、自动处理数据，也做过多模态模型微调、异常检测和时间序列预测。

- **[AckDrop](https://kx-36.github.io/ackdrop/?lang=zh)**　发邮件时遇到超时，重试会不会多发一封？切换两种故障场景，看看收件箱里发生了什么。也可以直接[挑战五道题](https://kx-36.github.io/ackdrop/?lang=zh&mode=quiz)。
- **[FedMem-VOI](https://github.com/kx-36/FedMem-VOI/blob/main/demo.py)**　用合成数据演示怎样区分「没有反馈」和「确认失败」，并计算两种策略表现差值的上下界。

</details>
