<div align="center">

# WORLD COMPILER LEADERS

### 世界编译领军人物图鉴

**从语言、世界模型和规划，到机器执行、物理控制与形式化验收。**

[浏览网页图鉴](https://jupiternaut.github.io/world-compiler-leaders/) · [查看结构化数据](data/leaders.json) · [核对资料来源](SOURCES.md)

</div>

<table>
  <tr>
    <td align="center"><a href="profiles/leslie-kaelbling.md"><img src="https://cap.csail.mit.edu/sites/default/files/2025-11/kaelbling_leslie-preferred-as-of-2023-230x230.jpg" width="96" height="96" alt="Leslie Kaelbling"><br><b>Leslie Kaelbling</b></a><br>任务规划</td>
    <td align="center"><a href="profiles/fei-fei-li.md"><img src="https://hai.stanford.edu/_next/image?url=https%3A%2F%2Fhai.stanford.edu%2Fassets%2Fimages%2F2020-03%2Fhai_1512feifei.png&amp;w=640&amp;q=85" width="96" height="96" alt="Fei-Fei Li"><br><b>Fei-Fei Li</b></a><br>世界模型</td>
    <td align="center"><a href="profiles/david-silver.md"><img src="https://davidstarsilver.wordpress.com/wp-content/uploads/2026/04/0399.jpg?w=400" width="96" height="96" alt="David Silver"><br><b>David Silver</b></a><br>经验学习</td>
    <td align="center"><a href="profiles/chelsea-finn.md"><img src="https://hai.stanford.edu/_next/image?url=https%3A%2F%2Fhai.stanford.edu%2Fassets%2Fimages%2Favatars%2Fimg_6206-print-size-%282%29.jpg&amp;w=640&amp;q=85" width="96" height="96" alt="Chelsea Finn"><br><b>Chelsea Finn</b></a><br>机器人策略</td>
  </tr>
  <tr>
    <td align="center"><a href="profiles/russ-tedrake.md"><img src="https://aeroastro.mit.edu/wp-content/uploads/2021/09/tedrake-aspect-ratio-575-575-576x576-c-default.jpg" width="96" height="96" alt="Russ Tedrake"><br><b>Russ Tedrake</b></a><br>物理运行时</td>
    <td align="center"><a href="profiles/chris-lattner.md"><img src="https://cdn.prod.website-files.com/68c9c3107effc2ea46e1a82c/68c9c3107effc2ea46e1b279_Chris-p-500.jpg" width="96" height="96" alt="Chris Lattner"><br><b>Chris Lattner</b></a><br>统一 IR</td>
    <td align="center"><a href="profiles/saman-amarasinghe.md"><img src="https://people.csail.mit.edu/saman/img/saman5.jpg" width="96" height="96" alt="Saman Amarasinghe"><br><b>Saman Amarasinghe</b></a><br>领域编译</td>
    <td align="center"><a href="profiles/xavier-leroy.md"><img src="https://xavierleroy.org/pictures/CdF2022.jpg" width="96" height="96" alt="Xavier Leroy"><br><b>Xavier Leroy</b></a><br>正确性证明</td>
  </tr>
</table>

> [!NOTE]
> 这是基于公开资料制作的研究型人物图鉴，不是本人提交的求职材料，也不表示任何人物正在求职。照片直接引用人物所属大学、实验室、公司或个人官网，并在 [SOURCES.md](SOURCES.md) 中逐项标注。

## 核心命题

语言是人类最通用的高级描述界面，但语言本身不会改变世界。现实行动需要一个闭环编译栈：把模糊意图约束为目标契约，与实时世界状态绑定，生成可执行动作，并由独立证据验收结果。

```mermaid
flowchart LR
    A["自然语言意图"] --> B["目标契约与 EOS"]
    B --> C["世界状态与来源"]
    C --> D["Action IR"]
    D --> E["规划与仿真"]
    E --> F["风险门"]
    F --> G["数字或物理运行时"]
    G --> H["独立验收"]
    H -->|"失败与新状态"| C
    H -->|"完成"| I["结果证据包"]
```

## 两种编译口径

| 口径 | 输入 | 输出 | 关键问题 | 本项目代表人物 |
|---|---|---|---|---|
| **宽口径编译** | 语言、感知、当前世界状态 | 可执行且可验收的现实行动 | 世界如何表示、规划如何落地、动作怎样闭环 | Kaelbling、Li、Silver、Finn、Tedrake |
| **窄口径编译** | 形式化程序或中间表示 | 保持语义的目标代码与运行时 | IR、优化、硬件映射、正确性证明 | Lattner、Amarasinghe、Leroy |

## 宽口径领军人物

<table>
  <tr>
    <td width="150"><a href="profiles/leslie-kaelbling.md"><img src="https://cap.csail.mit.edu/sites/default/files/2025-11/kaelbling_leslie-preferred-as-of-2023-230x230.jpg" width="136" alt="Leslie Kaelbling"></a></td>
    <td><h3>Leslie Pack Kaelbling</h3><b>首席世界编译科学家｜任务与运动规划</b><br><br>从哲学、决策理论和强化学习进入机器人规划。她的核心贡献是把高层符号任务、部分可观测状态与连续运动约束放进同一个决策问题。她最接近“自然语言计划怎样变成现实动作”这一命题。<br><br><b>主要贡献：</b>POMDP、Task and Motion Planning、JMLR、LLM 抽象计划的机器人落地。<br><a href="profiles/leslie-kaelbling.md">完整生平与来源 →</a></td>
  </tr>
  <tr>
    <td width="150"><a href="profiles/fei-fei-li.md"><img src="https://hai.stanford.edu/_next/image?url=https%3A%2F%2Fhai.stanford.edu%2Fassets%2Fimages%2F2020-03%2Fhai_1512feifei.png&amp;w=640&amp;q=85" width="136" alt="Fei-Fei Li"></a></td>
    <td><h3>Fei-Fei Li</h3><b>首席世界模型官｜感知与空间智能</b><br><br>从物理学、计算机视觉和 ImageNet 推进到三维世界模型。她代表现实编译器的前端：将对象、空间、关系和变化变成机器能够感知、生成、推理和交互的表示。<br><br><b>主要贡献：</b>ImageNet、视觉理解、Stanford HAI、World Labs 空间世界模型。<br><a href="profiles/fei-fei-li.md">完整生平与来源 →</a></td>
  </tr>
  <tr>
    <td width="150"><a href="profiles/david-silver.md"><img src="https://davidstarsilver.wordpress.com/wp-content/uploads/2026/04/0399.jpg?w=500" width="136" alt="David Silver"></a></td>
    <td><h3>David Silver</h3><b>首席学习与规划官｜从经验中重编译</b><br><br>从强化学习与计算机围棋出发，领导 AlphaGo 和 AlphaZero，并参与 MuZero。其工作回答的是：当世界规则没有完整写出时，智能体如何从经验中学习对规划有用的模型与价值。<br><br><b>主要贡献：</b>AlphaGo、AlphaZero、MuZero、经验驱动的持续学习。<br><a href="profiles/david-silver.md">完整生平与来源 →</a></td>
  </tr>
  <tr>
    <td width="150"><a href="profiles/chelsea-finn.md"><img src="https://hai.stanford.edu/_next/image?url=https%3A%2F%2Fhai.stanford.edu%2Fassets%2Fimages%2Favatars%2Fimg_6206-print-size-%282%29.jpg&amp;w=640&amp;q=85" width="136" alt="Chelsea Finn"></a></td>
    <td><h3>Chelsea Finn</h3><b>首席机器人策略官｜可迁移的动作模型</b><br><br>研究元学习、视觉预测、模仿学习和机器人控制，并联合创办 Physical Intelligence。她让机器人利用已有经验快速适应新对象、新环境和新任务，而不是每次重新手写控制程序。<br><br><b>主要贡献：</b>MAML、机器人视觉预测、Open X-Embodiment、通用机器人基础模型。<br><a href="profiles/chelsea-finn.md">完整生平与来源 →</a></td>
  </tr>
  <tr>
    <td width="150"><a href="profiles/russ-tedrake.md"><img src="https://aeroastro.mit.edu/wp-content/uploads/2021/09/tedrake-aspect-ratio-575-575-576x576-c-default.jpg" width="136" alt="Russ Tedrake"></a></td>
    <td><h3>Russ Tedrake</h3><b>首席物理运行时官｜动力学、控制与验证</b><br><br>从欠驱动系统扩展到腿式机器人、飞行、灵巧操作和复杂动力学。他发起 Drake，把仿真、数学规划、控制和验证放进同一工具箱，负责让计划接受物理规律和传感器反馈的检验。<br><br><b>主要贡献：</b>欠驱动控制、Drake、轨迹优化、模型驱动的机器人验证。<br><a href="profiles/russ-tedrake.md">完整生平与来源 →</a></td>
  </tr>
</table>

## 窄口径领军人物

<table>
  <tr>
    <td width="150"><a href="profiles/chris-lattner.md"><img src="https://cdn.prod.website-files.com/68c9c3107effc2ea46e1a82c/68c9c3107effc2ea46e1b279_Chris-p-500.jpg" width="136" alt="Chris Lattner"></a></td>
    <td><h3>Chris Lattner</h3><b>首席编译器架构师｜统一 IR 与工具链</b><br><br>从 LLVM、Clang 和 Swift 到 MLIR、Mojo 与 Modular，他不断通过中间表示拆解单体编译器，让不同语言、优化器和硬件围绕同一基础设施协作。<br><br><b>主要贡献：</b>LLVM、Clang、Swift、MLIR、Mojo。<br><a href="profiles/chris-lattner.md">完整生平与来源 →</a></td>
  </tr>
  <tr>
    <td width="150"><a href="profiles/saman-amarasinghe.md"><img src="https://people.csail.mit.edu/saman/img/saman5.jpg" width="136" alt="Saman Amarasinghe"></a></td>
    <td><h3>Saman Amarasinghe</h3><b>首席领域编译官｜专业知识与性能优化</b><br><br>通过领域专用语言让专家表达算法结构，再由编译器自动决定并行、向量、存储与硬件映射策略。他代表从通用 IR 到专业高性能实现的关键一层。<br><br><b>主要贡献：</b>StreamIt、Halide、TACO、GraphIt、机器学习编译优化。<br><a href="profiles/saman-amarasinghe.md">完整生平与来源 →</a></td>
  </tr>
  <tr>
    <td width="150"><a href="profiles/xavier-leroy.md"><img src="https://xavierleroy.org/pictures/CdF2022.jpg" width="136" alt="Xavier Leroy"></a></td>
    <td><h3>Xavier Leroy</h3><b>首席正确性与验收官｜语义保持证明</b><br><br>从 OCaml 语言设计推进到 CompCert 形式化验证编译器。他证明关键转换不仅可以经过测试，还可以由机器检查其语义保持，是高风险现实编译不可缺少的验收思想来源。<br><br><b>主要贡献：</b>OCaml、CompCert、类型系统、程序语义与证明工程。<br><a href="profiles/xavier-leroy.md">完整生平与来源 →</a></td>
  </tr>
</table>

## 理想团队分工

```text
Li             负责“世界是什么”
Kaelbling      负责“目标怎样成为可执行任务”
Silver         负责“如何从结果中学习并重新规划”
Finn           负责“策略如何跨任务和机器人迁移”
Tedrake        负责“动作如何在物理世界安全运行”
Lattner        负责“各层怎样共享统一中间表示”
Amarasinghe    负责“专业领域怎样自动获得高性能实现”
Leroy          负责“关键转换与验收如何证明可信”
```

## 仓库结构

```text
world-compiler-leaders/
├── README.md              # GitHub 原生人物图鉴
├── profiles/              # 八位人物的独立生平与贡献
├── data/leaders.json      # 可供其他应用复用的结构化数据
├── docs/                  # GitHub Pages 图形版
├── scripts/               # 数据同步与完整性验证
└── SOURCES.md             # 履历、贡献和头像来源
```

## 本地验证

```bash
npm run sync
npm run verify
```

项目代码采用 MIT License。人物头像仍归原始来源所有，本仓库仅通过来源 URL 引用，不重新授权照片。
