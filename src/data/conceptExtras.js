/**
 * 浙大《普通化学（第七版）》前五章全部 77 张必备概念卡的：
 * - 具象化动画配置 (animType / variant / molId / stageLabel / animCaption)
 * - 一行记忆口诀 / 谐音钩子 (mnemonic)
 * - 对应直达课后习题 (exerciseId)
 * - 独立记忆系统 FSRS 回忆题 (recalls: 1~2 题/卡)
 */
export const CONCEPT_EXTRAS = {
  // ==================== 第 1 章 热化学 (11 张) ====================
  '1.1_c0': {
    animType: 'osmosis',
    variant: 'system',
    stageLabel: '系统与边界 · 物质能量交换',
    animCaption: '把边界想成一扇门：敞开系统人财（物质能量）全通，封闭系统只通能量不通物质，孤立系统彻底关门。',
    mnemonic: '敞开双通，封闭通能不通物，孤立双断绝。',
    exerciseId: '1-1',
    recalls: [
      { id: '1.1_c0_r1', q: '敞开、封闭、孤立三类系统与环境交换物质和能量的区别是什么？', a: '敞开：物质和能量都交换；封闭：只交换能量不交换物质；孤立：物质和能量都不交换。' },
      { id: '1.1_c0_r2', q: '带塞保温瓶（绝热刚性容器）近似属于哪类系统？', a: '近似属于孤立系统（既无物质进出，也无热量与体积功交换）。' },
    ],
  },
  '1.1_c1': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: '状态函数 vs 途径函数',
    animCaption: '爬山看海拔差就是状态函数（U、H、S、G），只认起点终点；走了多少步（热 Q、功 W）则是途径函数。',
    mnemonic: '海拔只看始末（U H S G），步数紧跟路线（Q 与 W）。',
    exerciseId: '1-4',
    recalls: [
      { id: '1.1_c1_r1', q: '下列哪些是状态函数，哪些是途径函数：$U, H, S, G, Q, W$？', a: '状态函数：$U, H, S, G$（变化量只与始末态有关）；途径函数：$Q, W$（与具体变化途径有关）。' },
    ],
  },
  '1.1_c2': {
    animType: 'balance',
    variant: 'default',
    stageLabel: '反应进度 ξ · 计量数同步推进',
    animCaption: '反应进度 $\\xi$ 像同一台齿轮泵：不管看哪一种反应物或产物，用 $\\Delta n_{\\mathrm{B}}/\\nu_{\\mathrm{B}}$ 算出来的 $\\xi$ 永远相等。',
    mnemonic: '反应物负、产物正，摩尔变化除以系数全相同。',
    exerciseId: '1-5',
    recalls: [
      { id: '1.1_c2_r1', q: '写出反应进度 $\\xi$ 的定义式，并说明反应物与产物 $\\nu_{\\mathrm{B}}$ 的正负号。', a: '$\\xi = \\Delta n_{\\mathrm{B}} / \\nu_{\\mathrm{B}}$（单位 $\\mathrm{mol}$）；反应物 $\\nu_{\\mathrm{B}} < 0$，产物 $\\nu_{\\mathrm{B}} > 0$。' },
    ],
  },
  '1.1_c3': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '弹式热量计 · 恒容测热 Q_V',
    animCaption: '钢弹体积死锁不动，反应放出热量全被水浴吸收升温，测得的是恒容反应热 $Q_V = \\Delta U$。',
    mnemonic: '钢弹恒容测 $Q_V$，放热为负吸为正（站在系统看口袋）。',
    exerciseId: '1-8',
    recalls: [
      { id: '1.1_c3_r1', q: '系统吸热与放热时 $Q$ 的正负号约定是什么？弹式热量计直接测得 $Q_p$ 还是 $Q_V$？', a: '吸热 $Q > 0$，放热 $Q < 0$；弹式热量计体积恒定，直接测得恒容热 $Q_V = \\Delta U$。' },
    ],
  },
  '1.2_c0': {
    animType: 'osmosis',
    variant: 'system',
    stageLabel: '热力学第一定律 · ΔU = Q + W',
    animCaption: '内能账本收支平衡：系统吸热和外界压缩做功让账上余额 $\\Delta U$ 增加，对外膨胀做功（$W=-p\\Delta V$）则余额减少。',
    mnemonic: '进账为正出账负，$\\Delta U = Q + W$，膨胀做负功。',
    exerciseId: '1-6',
    recalls: [
      { id: '1.2_c0_r1', q: '写出热力学第一定律数学式，以及恒外压膨胀时体积功 $W$ 的计算公式。', a: '$\\Delta U = Q + W$；恒外压下 $W = -p_{\\text{外}}\\Delta V$（系统膨胀 $\\Delta V > 0$ 时 $W < 0$）。' },
    ],
  },
  '1.2_c1': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: '焓 H = U + pV 与 Q_p = ΔH',
    animCaption: '敞口烧杯里恒压且不做非体积功时，系统吞吐的热量刚好等于状态函数焓的增量 $\\Delta H$。',
    mnemonic: '恒压无非体积功，$Q_p$ 才敢等于 $\\Delta H$。',
    exerciseId: '1-7',
    recalls: [
      { id: '1.2_c1_r1', q: '$Q_p = \\Delta H$ 成立必须同时满足哪两个前提条件？', a: '① 恒压过程（$p_1 = p_2 = p_{\\text{外}}$）；② 非体积功 $W\' = 0$。' },
    ],
  },
  '1.2_c2': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: 'Q_p 与 Q_V 差值判据 · Δn(g)RT',
    animCaption: '恒压比恒容多算了一笔气体推开大气的体积功，两者差值只取决于气态物质系数差 $\\sum\\nu_{\\mathrm{B}}(\\mathrm{g})RT$。',
    mnemonic: '只数气体不数固液，$Q_p - Q_V = \\Delta n(\\mathrm{g})RT$。',
    exerciseId: '1-9',
    recalls: [
      { id: '1.2_c2_r1', q: '写出 $Q_p$（$\\Delta H$）与 $Q_V$（$\\Delta U$）的换算公式，并指出 $\\Delta n(\\mathrm{g})$ 的计算注意事项。', a: '$Q_p = Q_V + \\sum \\nu_{\\mathrm{B}}(\\mathrm{g}) RT$；只统计气体计量数差，固体和液体忽略不计，注意 $R$ 用 $8.314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$ 时与 $\\mathrm{kJ}$ 单位统一。' },
    ],
  },
  '1.2_c3': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: '盖斯定律 · 产物减反应物',
    animCaption: '焓是状态函数，不管反应绕多少弯路，总焓变等于路径各步之和；生成焓用「产减反」，燃烧焓用「反减产」。',
    mnemonic: '生成产减反，燃烧反减产，单质最稳生成焓为零。',
    exerciseId: '1-10',
    recalls: [
      { id: '1.2_c3_r1', q: '用标准摩尔生成焓 $\\Delta_f H_{\\mathrm{m}}^{\\ominus}$ 和标准摩尔燃烧焓 $\\Delta_c H_{\\mathrm{m}}^{\\ominus}$ 计算反应焓变，加减方向有何不同？', a: '生成焓：$\\Delta_r H_{\\mathrm{m}}^{\\ominus} = \\sum \\nu_{\\mathrm{B}} \\Delta_f H_{\\mathrm{m}}^{\\ominus}(\\text{产}) - \\sum |\\nu_{\\mathrm{B}}| \\Delta_f H_{\\mathrm{m}}^{\\ominus}(\\text{反})$；燃烧焓正好相反，为「反应物减产物」。' },
      { id: '1.2_c3_r2', q: '为什么石墨的 $\\Delta_f H_{\\mathrm{m}}^{\\ominus}=0$ 而金刚石不为零？', a: '规定 $298.15\\ \\mathrm{K}$ 标准态下最稳定单质的标准摩尔生成焓为零，碳的最稳定单质是石墨而非金刚石。' },
    ],
  },
  '1.3_c0': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: '标准煤热衡算 · 29.27 MJ/kg',
    animCaption: '把五花八门的燃料统一折算成发热量 $29.27\\ \\mathrm{MJ\\cdot kg^{-1}}$ 的「标准煤」，才能在同一把尺子上做工业热衡算。',
    mnemonic: '一公斤标煤二九点二七兆焦（7000 大卡）。',
    exerciseId: '1-13',
    recalls: [
      { id: '1.3_c0_r1', q: '我国规定 $1\\ \\mathrm{kg}$ 标准煤的低位发热量是多少？', a: '$29.27\\ \\mathrm{MJ}$（即 $29270\\ \\mathrm{kJ}$，约 $7000\\ \\mathrm{kcal}$）。' },
    ],
  },
  '1.3_c1': {
    animType: 'activation',
    variant: 'kinetics',
    stageLabel: '摩尔燃烧焓 vs 质量热值',
    animCaption: '氢气每摩尔放热不算最高，但分子量只有 $2\\ \\mathrm{g\\cdot mol^{-1}}$，换算成每克质量热值一骑绝尘，是火箭首选燃料。',
    mnemonic: '质量热值 = 燃烧焓绝对值除以摩尔质量 M。',
    exerciseId: '1-14',
    recalls: [
      { id: '1.3_c1_r1', q: '如何由标准摩尔燃烧焓计算燃料的质量热值（$\\mathrm{kJ\\cdot g^{-1}}$）？为何 $\\mathrm{H_2}$ 质量热值极高？', a: '质量热值 $= |\\Delta_c H_{\\mathrm{m}}^{\\ominus}| / M$；$\\mathrm{H_2}$ 摩尔质量仅 $2.016\\ \\mathrm{g\\cdot mol^{-1}}$，分母极小，故质量热值约 $142\\ \\mathrm{kJ\\cdot g^{-1}}$。' },
    ],
  },
  '1.3_c2': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '洁净煤与氢能/太阳能转化',
    animCaption: '煤气化把固态煤转成 $\\mathrm{CO + H_2}$ 合成气便于脱硫，氢能与太阳能则实现燃烧产物仅水、零碳循环。',
    mnemonic: '煤先气化脱硫再燃，氢能零碳只生水。',
    exerciseId: '1-16',
    recalls: [
      { id: '1.3_c2_r1', q: '洁净煤气化的核心产物（水煤气）成分是什么？为何能减少污染？', a: '主要成分为 $\\mathrm{CO}$ 和 $\\mathrm{H_2}$；气化后可在燃烧前高效脱除 $\\mathrm{H_2S}$ 等含硫杂质与灰分，大幅降低 $\\mathrm{SO_2}$ 排放。' },
    ],
  },

  // ==================== 第 2 章 化学反应的基本原理 (14 张) ====================
  '2.1_c0': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '熵 S · 微观混乱度',
    animCaption: '分子越自由、状态越散乱，熵值 $S$ 越大：气体远大于液体大于固体，且任何绝对零度以上物质的标准摩尔熵均大于零。',
    mnemonic: '气大液中固最小，纯物质绝对熵永大于零。',
    exerciseId: '2-4',
    recalls: [
      { id: '2.1_c0_r1', q: '稳定单质在 $298.15\\ \\mathrm{K}$ 时的 $\\Delta_f H_{\\mathrm{m}}^{\\ominus}$ 为零，其标准摩尔熵 $S_{\\mathrm{m}}^{\\ominus}$ 也为零吗？', a: '不为零！由热力学第三定律，仅 $0\\ \\mathrm{K}$ 完美晶体 $S=0$，室温下任何单质 $S_{\\mathrm{m}}^{\\ominus} > 0$。' },
    ],
  },
  '2.1_c1': {
    animType: 'balance',
    variant: 'gibbs',
    stageLabel: '吉布斯函数 ΔG = ΔH − TΔS',
    animCaption: '天平两端一边是放热倾向（$\\Delta H$），一边是混乱倾向（$T\\Delta S$），综合判据 $\\Delta G < 0$ 反应就能在等温等压下自发。',
    mnemonic: '负焓正熵全自发，正焓负熵永不行，同号看温度高低。',
    exerciseId: '2-5',
    recalls: [
      { id: '2.1_c1_r1', q: '等温等压无非体积功时，化学反应自发进行的吉布斯函数判据是什么？如何估算反应转变温度 $T_{\\text{转}}$？', a: '$\\Delta_r G < 0$ 自发，$\\Delta_r G = 0$ 平衡，$\\Delta_r G > 0$ 非自发；转变温度 $T_{\\text{转}} \\approx \\Delta_r H_{\\mathrm{m}}^{\\ominus} / \\Delta_r S_{\\mathrm{m}}^{\\ominus}$（注意 $\\mathrm{kJ}$ 与 $\\mathrm{J}$ 换算）。' },
    ],
  },
  '2.1_c2': {
    animType: 'balance',
    variant: 'gibbs',
    stageLabel: '标准态 ΔG° vs 非标准态 ΔG',
    animCaption: '等温方程 $\\Delta_r G_{\\mathrm{m}} = \\Delta_r G_{\\mathrm{m}}^{\\ominus} + RT\\ln J$ 把浓度压力拉回现实：只要调控反应商 $J < K^{\\ominus}$，标准态非自发也能变自发。',
    mnemonic: '标准看 $\\Delta G^{\\ominus}$，现实加 $RT\\ln J$；$J < K$ 正向跑。',
    exerciseId: '2-8',
    recalls: [
      { id: '2.1_c2_r1', q: '写出化学反应等温方程式，并说明当反应达平衡时 $\\Delta_r G_{\\mathrm{m}}^{\\ominus}$ 与 $K^{\\ominus}$ 的关系。', a: '$\\Delta_r G_{\\mathrm{m}} = \\Delta_r G_{\\mathrm{m}}^{\\ominus} + RT\\ln J$；平衡时 $\\Delta_r G_{\\mathrm{m}} = 0$ 且 $J = K^{\\ominus}$，故 $\\Delta_r G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}$。' },
    ],
  },
  '2.1_c3': {
    animType: 'activation',
    variant: 'kinetics',
    stageLabel: '热力学稳定 vs 动力学稳定',
    animCaption: '热力学只管山脚落差（能不能自发），动力学管山峰高度（走得快不快）：室温氢氧混合 $\\Delta G \\ll 0$ 却不炸，是因为活化能山峰太高。',
    mnemonic: '热力学看能不能（$\\Delta G$），动力学看快不快（$E_a$）。',
    exerciseId: '2-1',
    recalls: [
      { id: '2.1_c3_r1', q: '室温下 $\\mathrm{2H_2(g)+O_2(g)=2H_2O(l)}$ 的 $\\Delta_r G_{\\mathrm{m}}^{\\ominus} = -474\\ \\mathrm{kJ\\cdot mol^{-1}}$，为何混合存放几乎不反应？', a: '热力学上高度自发（不稳定），但该反应活化能 $E_a$ 极高，室温下反应速率极慢，属于动力学稳定。' },
    ],
  },
  '2.2_c0': {
    animType: 'balance',
    variant: 'default',
    stageLabel: '标准平衡常数 K° · 唯温度函数',
    animCaption: '平衡常数 $K^{\\ominus}$ 是无量纲量：气体写相对分压 $p/p^{\\ominus}$，溶液写相对浓度 $c/c^{\\ominus}$，纯固纯液不写入，数值只随温度变。',
    mnemonic: '无量纲、去纯固液、只认温度不认浓度和催化剂。',
    exerciseId: '2-11',
    recalls: [
      { id: '2.2_c0_r1', q: '书写标准平衡常数 $K^{\\ominus}$ 表达式时，纯固体、纯液体和稀溶液中的溶剂是否写入？改变浓度会改变 $K^{\\ominus}$ 吗？', a: '均不写入（活度视为 1）；$K^{\\ominus}$ 只与温度和方程式写法有关，改变浓度、压力或加催化剂均不改变 $K^{\\ominus}$。' },
    ],
  },
  '2.2_c1': {
    animType: 'balance',
    variant: 'default',
    stageLabel: '多重平衡规则 · 方程相加 K 相乘',
    animCaption: '就像盖斯定律里 $\\Delta G$ 相加对应 $\\ln K$ 相加：反应式相加，平衡常数相乘；反应式反写，平衡常数取倒数；乘 $n$ 则取 $n$ 次方。',
    mnemonic: '式加 K 乘、式减 K 除、反写取倒、倍乘变次方。',
    exerciseId: '2-14',
    recalls: [
      { id: '2.2_c1_r1', q: '若反应 (3) = 反应 (1) − 2 × 反应 (2)，则 $K_3^{\\ominus}$ 与 $K_1^{\\ominus}, K_2^{\\ominus}$ 的关系是什么？', a: '$K_3^{\\ominus} = K_1^{\\ominus} / (K_2^{\\ominus})^2$。' },
    ],
  },
  '2.2_c2': {
    animType: 'balance',
    variant: 'default',
    stageLabel: '平衡移动 · 吕·查德里原理天平',
    animCaption: '天平哪边被打破平衡，系统就自动往削弱这种改变的方向挪动：加压缩体积、升温走吸热、加反应物往右冲。',
    mnemonic: '你加我耗、你升我吸、你压我缩，但只能削弱不能抵消。',
    exerciseId: '2-13',
    recalls: [
      { id: '2.2_c2_r1', q: '对于放热反应（$\\Delta_r H < 0$），升高温度时平衡向哪移动？$K^{\\ominus}$ 增大还是减小？', a: '升温向吸热方向（逆向）移动，平衡常数 $K^{\\ominus}$ 减小。' },
      { id: '2.2_c2_r2', q: '恒温恒容下向已达平衡的气体反应充入惰性气体，平衡移动吗？若改为恒温恒压充入呢？', a: '恒温恒容充惰气：各组分分压不变，平衡不移动；恒温恒压充惰气：容器体积膨胀总分压下降，平衡向气体分子数增多方向移动。' },
    ],
  },
  '2.3_c0': {
    animType: 'activation',
    variant: 'kinetics',
    stageLabel: '质量作用定律与反应级数',
    animCaption: '只有一步碰撞完成的基元反应，速率方程指数才直接等于计量系数；复杂反应的级数必须靠实验测定，不能看总方程式硬套。',
    mnemonic: '基元看系数，复杂靠实验；级数可分数也可零。',
    exerciseId: '2-18',
    recalls: [
      { id: '2.3_c0_r1', q: '质量作用定律直接适用于所有化学反应吗？如何确定复杂反应的反应级数？', a: '只直接适用于基元反应（一步完成）；复杂反应的速率方程和反应级数必须通过实验测定。' },
    ],
  },
  '2.3_c1': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '一级反应半衰期 · t_1/2 = ln2 / k',
    animCaption: '一级反应的半衰期是个死常数，不管起始浓度多高多低，每过一个 $t_{1/2} = 0.693/k$ 浓度就精准砍半。',
    mnemonic: '一级半衰看 $k$ 不看浓，$0.693$ 除以 $k$ 稳如钟。',
    exerciseId: '2-19',
    recalls: [
      { id: '2.3_c1_r1', q: '写出典型一级反应的半衰期公式，并说明它与初始浓度 $c_0$ 有无关系。', a: '$t_{1/2} = \\dfrac{\\ln 2}{k} \\approx \\dfrac{0.693}{k}$，与反应物初始浓度 $c_0$ 无关。' },
    ],
  },
  '2.3_c2': {
    animType: 'activation',
    variant: 'default',
    stageLabel: '活化能 Ea 与阿伦尼乌斯温度效应',
    animCaption: '活化能 $E_a$ 就是小球必须翻过的能量山头：升温让更多小球获得高动能冲过山峰，且山头越高（$E_a$ 越大），升温提速越猛。',
    mnemonic: '山越高升温越带劲，$\\ln(k_2/k_1) = \\frac{E_a}{R}(\\frac{1}{T_1}-\\frac{1}{T_2})$。',
    exerciseId: '2-20',
    recalls: [
      { id: '2.3_c2_r1', q: '写出阿伦尼乌斯方程的两点式，并说明升温对高活化能反应还是低活化能反应加速更显著？', a: '$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_a}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$；对活化能 $E_a$ 较大的反应，升温加速更显著。' },
    ],
  },
  '2.3_c3': {
    animType: 'activation',
    variant: 'default',
    stageLabel: '催化剂本质 · 另辟低山蹊径',
    animCaption: '催化剂像给山峰打通一条隧道，同时同等降低正、逆反应活化能，加快到达平衡的速度，却绝不改变起终点高度（$\\Delta G, K^{\\ominus}$ 不变）。',
    mnemonic: '催化降山头、同等提正逆、不改平衡态。',
    exerciseId: '2-22',
    recalls: [
      { id: '2.3_c3_r1', q: '催化剂能否使热力学非自发（$\\Delta_r G > 0$）的反应变成自发？能否改变平衡转化率？', a: '都不能！催化剂只改变反应途径、同等降低正逆活化能以加快达平衡速率，不改变 $\\Delta_r G$、$K^{\\ominus}$ 和平衡转化率。' },
    ],
  },
  '2.4_c0': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '三大全球大气环境问题',
    animCaption: '温室效应（$\\mathrm{CO_2/CH_4}$）、酸雨（$\\mathrm{SO_2/NO_x}$ 使雨水 $\\mathrm{pH}<5.6$）、臭氧层空洞（CFCs 自由基催化分解 $\\mathrm{O_3}$）。',
    mnemonic: '温室碳甲、酸雨硫氮五点六、氟利昂啃臭氧。',
    exerciseId: '2-2',
    recalls: [
      { id: '2.4_c0_r1', q: '酸雨的判定 pH 界限是多少？导致三大全球大气问题的主要气体分别是什么？', a: '酸雨界限 $\\mathrm{pH} < 5.6$（正常雨水溶 $\\mathrm{CO_2}$ 约 5.6）；温室：$\\mathrm{CO_2, CH_4}$；酸雨：$\\mathrm{SO_2, NO_x}$；臭氧破坏：CFCs（氟氯烃）与 $\\mathrm{NO_x}$。' },
    ],
  },
  '2.4_c1': {
    animType: 'activation',
    variant: 'default',
    stageLabel: '尾气三元催化 · 降垒净排',
    animCaption: '高温引擎促使空气中 $\\mathrm{N_2+O_2 \\to 2NO}$，三元催化器（Pt/Rh/Pd）降低活化能，让 $\\mathrm{CO、NO、HC}$ 同步转成无害 $\\mathrm{N_2、CO_2、H_2O}$。',
    mnemonic: '铂铑钯三元催，一氧化碳氮氧碳氢全洗白。',
    exerciseId: '2-24',
    recalls: [
      { id: '2.4_c1_r1', q: '汽车尾气三元催化转化器主要同步消除哪三种有害排放物？', a: '同步将 $\\mathrm{CO}$、$\\mathrm{NO_x}$ 和未燃碳氢化合物（$\\mathrm{HC}$）转化为 $\\mathrm{CO_2}$、$\\mathrm{N_2}$ 和 $\\mathrm{H_2O}$。' },
    ],
  },
  '2.4_c2': {
    animType: 'balance',
    variant: 'default',
    stageLabel: '绿色化学 · 原子经济性',
    animCaption: '绿色化学不是污染后再花钱治理，而是从源头设计反应，把原料原子尽可能 100% 装进目标产物，零副产废物。',
    mnemonic: '原子经济 = 目标产物质量 ÷ 全部原料总质量 × 100%。',
    exerciseId: '2-3',
    recalls: [
      { id: '2.4_c2_r1', q: '什么是「原子经济性」？理想绿色反应的原子利用率是多少？', a: '原子经济性指原料分子中进入期望产物的原子质量占比；理想反应（如加成反应）原子利用率为 $100\\%$，零副产物。' },
    ],
  },

  // ==================== 第 3 章 水溶液化学 (13 张) ====================
  '3.1_c0': {
    animType: 'osmosis',
    variant: 'default',
    stageLabel: '稀溶液依数性 · 渗透压液面差',
    animCaption: '难挥发非电解质溶质颗粒占住表面，让溶剂更难蒸发和结冰，形成蒸气压下降、沸点升高、凝固点降低和渗透压四大依数性。',
    mnemonic: '压降凝降沸点升，只数粒子不认姓（依数性）。',
    exerciseId: '3-4',
    recalls: [
      { id: '3.1_c0_r1', q: '稀溶液的四大依数性是什么？写出渗透压 $\\Pi$ 和凝固点降低 $\\Delta T_f$ 公式。', a: '蒸气压下降、沸点升高、凝固点降低、渗透压；$\\Pi = cRT$，$\\Delta T_f = K_f b_{\\mathrm{B}}$。' },
    ],
  },
  '3.1_c1': {
    animType: 'osmosis',
    variant: 'default',
    stageLabel: '电解质离子校正 i 与离子氛',
    animCaption: '强电解质在水里拆成多个离子，有效粒子数翻倍（$\\mathrm{CaCl_2}$ 理论 $i=3$），但异号离子互相拉扯形成「离子氛」，实测 $i$ 略低于理论值。',
    mnemonic: '拆几块乘几（$i$），离子氛拉后腿实测略偏小。',
    exerciseId: '3-5',
    recalls: [
      { id: '3.1_c1_r1', q: '相同质量摩尔浓度的蔗糖、$\\mathrm{NaCl}$、$\\mathrm{CaCl_2}$ 水溶液，凝固点由高到低如何排序？', a: '蔗糖（$i=1$）$>$ $\\mathrm{NaCl}$（$i\\approx 2$）$>$ $\\mathrm{CaCl_2}$（$i\\approx 3$），粒子总浓度越高凝固点降得越低。' },
    ],
  },
  '3.1_c2': {
    animType: 'osmosis',
    variant: 'reverse',
    stageLabel: '反渗透加压脱盐 · p > Π',
    animCaption: '在浓盐水一侧施加超过渗透压的外压（$p > \\Pi$），强迫水分子反向穿过半透膜流出，实现高效海水淡化。',
    mnemonic: '外压大于渗透压，海水倒逼吐纯水。',
    exerciseId: '3-6',
    recalls: [
      { id: '3.1_c2_r1', q: '实现反渗透脱盐必须满足的压强条件是什么？表面活性剂分子为何能形成胶束？', a: '在溶液侧施加外压 $p > \\Pi$；表面活性剂兼具亲水头和疏水尾，浓度超过临界胶束浓度（CMC）时疏水尾抱团内聚形成胶束。' },
    ],
  },
  '3.2_c0': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '质子理论 · 酸给质子碱接质子',
    animCaption: '给得出 $\\mathrm{H^+}$ 就是酸，接得住 $\\mathrm{H^+}$ 就是碱；共轭一对酸碱强弱互补，乘积锁死在 $K_a^{\\ominus}\\cdot K_b^{\\ominus} = K_w^{\\ominus}$。',
    mnemonic: '酸捐碱收差一氢，$K_a$ 乘 $K_b$ 等于 $K_w$。',
    exerciseId: '3-8',
    recalls: [
      { id: '3.2_c0_r1', q: '按酸碱质子理论，写出 $\\mathrm{HCO_3^-}$ 的共轭酸和共轭碱，并写出共轭酸碱 $K_a^{\\ominus}$ 与 $K_b^{\\ominus}$ 的关系。', a: '共轭酸：$\\mathrm{H_2CO_3}$；共轭碱：$\\mathrm{CO_3^{2-}}$；关系：$K_a^{\\ominus} \\cdot K_b^{\\ominus} = K_w^{\\ominus} = 1.0\\times 10^{-14}\\ (298.15\\ \\mathrm{K})$。' },
    ],
  },
  '3.2_c1': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '一元弱酸解离 · 最简式判据',
    animCaption: '当弱酸浓度远大于解离常数（$c/K_a^{\\ominus} \\ge 500$）时，解离掉的那点浓度可忽略，直接套最简式 $[\\mathrm{H^+}] \\approx \\sqrt{cK_a^{\\ominus}}$。',
    mnemonic: '比值过五百直接开根号，不过五百老实解二次方程。',
    exerciseId: '3-9',
    recalls: [
      { id: '3.2_c1_r1', q: '一元弱酸 pH 计算使用最简式 $[\\mathrm{H^+}] = \\sqrt{c\\cdot K_a^{\\ominus}}$ 的判据条件是什么？', a: '$c / K_a^{\\ominus} \\ge 500$（且 $c\\cdot K_a^{\\ominus} \\ge 20 K_w^{\\ominus}$ 可忽略水电离）。' },
    ],
  },
  '3.2_c2': {
    animType: 'balance',
    variant: 'buffer',
    stageLabel: '同离子效应与缓冲抗酸抗碱',
    animCaption: '缓冲溶液同时备足弱酸和共轭碱两支预备队：来强酸让共轭碱吞掉，来强碱让弱酸中和，天平微晃 pH 岿然不动。',
    mnemonic: '弱酸配共轭碱，抗酸抗碱用 $\\mathrm{pH}=\\mathrm{p}K_a+\\lg(c_{\\text{碱}}/c_{\\text{酸}})$。',
    exerciseId: '3-12',
    recalls: [
      { id: '3.2_c2_r1', q: '写出缓冲溶液的 Henderson-Hasselbalch 方程，并说明缓冲溶液的有效缓冲范围。', a: '$\\mathrm{pH} = \\mathrm{p}K_a^{\\ominus} + \\lg\\dfrac{c(\\text{共轭碱})}{c(\\text{弱酸})}$；有效缓冲范围为 $\\mathrm{p}K_a^{\\ominus} \\pm 1$（比值在 $0.1\\sim 10$ 之间）。' },
    ],
  },
  '3.2_c3': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '酸碱滴定三段法 · 变色与突跃同步',
    animCaption: '滴定全程分三段：未滴完是缓冲液，恰好化学计量点看生成盐水解，滴过量直接算剩余强碱/强酸，终点看突跃挑指示剂。',
    mnemonic: '滴前弱酸、途中缓冲、计量点看盐、过量看强酸碱。',
    exerciseId: '3-15',
    recalls: [
      { id: '3.2_c3_r1', q: '用 $\\mathrm{NaOH}$ 滴定 $\\mathrm{HAc}$ 至化学计量点时溶液显酸性、中性还是碱性？应选酚酞还是甲基橙作指示剂？', a: '显碱性（生成强碱弱酸盐 $\\mathrm{NaAc}$ 水解显碱性，pH 约 8.7）；应选变色点落在碱性突跃区的酚酞。' },
    ],
  },
  '3.3_c0': {
    animType: 'balance',
    variant: 'solubility',
    stageLabel: '溶度积 Ksp 与溶解度 s 换算',
    animCaption: '难溶盐在水中建立溶解—沉淀动态平衡，同类型（如 AB 与 AB）才能直接比 $K_s^{\\ominus}$ 判溶解度，不同类型必须统一换算成 $s$ 再比。',
    mnemonic: '同型直接比 $K_{sp}$，异型必算溶解度 $s$（AB型 $\\sqrt{K}$，$\\mathrm{AB_2}$ 型 $\\sqrt[3]{K/4}$）。',
    exerciseId: '3-18',
    recalls: [
      { id: '3.3_c0_r1', q: '写出 $\\mathrm{AB}$ 型（如 $\\mathrm{AgCl}$）和 $\\mathrm{A_2B}$ 型（如 $\\mathrm{Ag_2CrO_4}$）难溶盐的 $K_s^{\\ominus}$ 与溶解度 $s$ 的换算公式。', a: '$\\mathrm{AB}$ 型：$K_s^{\\ominus} = s^2$；$\\mathrm{A_2B}$ 型：$K_s^{\\ominus} = 4s^3$，故 $s = \\sqrt[3]{K_s^{\\ominus}/4}$。' },
    ],
  },
  '3.3_c1': {
    animType: 'balance',
    variant: 'solubility',
    stageLabel: '多相平衡 · 同离子效应压低溶解度',
    animCaption: '往饱和 $\\mathrm{AgCl}$ 里再丢进含 $\\mathrm{Cl^-}$ 的食盐水，天平右侧变重强迫平衡左移，溶解度 $s$ 断崖式暴跌。',
    mnemonic: '加同离子往沉淀挤，溶解度大幅下降（可忽略自身解离）。',
    exerciseId: '3-19',
    recalls: [
      { id: '3.3_c1_r1', q: '在 $0.10\\ \\mathrm{mol\\cdot L^{-1}}$ $\\mathrm{NaCl}$ 溶液中计算 $\\mathrm{AgCl}$ 溶解度时，为何可近似认为 $[\\mathrm{Cl^-}] \\approx 0.10\\ \\mathrm{mol\\cdot L^{-1}}$？', a: '同离子效应使 $\\mathrm{AgCl}$ 溶解度 $s$ 远小于 $0.10\\ \\mathrm{mol\\cdot L^{-1}}$，故 $0.10 + s \\approx 0.10$，直接得 $s \\approx K_s^{\\ominus}/0.10$。' },
    ],
  },
  '3.3_c2': {
    animType: 'balance',
    variant: 'solubility',
    stageLabel: '溶度积规则与沉淀转化',
    animCaption: '离子积 $J > K_s^{\\ominus}$ 就沉淀，$J < K_s^{\\ominus}$ 就溶解；加酸、配位或转成更难溶沉淀，都能把离子拉低让老沉淀化掉。',
    mnemonic: '大沉小溶等饱和，易溶转难溶顺水推舟。',
    exerciseId: '3-21',
    recalls: [
      { id: '3.3_c2_r1', q: '写出溶度积规则的三种情形，并写出 $\\mathrm{AgCl(s) + I^- \\rightleftharpoons AgI(s) + Cl^-}$ 转化反应的标准平衡常数表达。', a: '$J > K_s^{\\ominus}$ 沉淀，$J = K_s^{\\ominus}$ 饱和，$J < K_s^{\\ominus}$ 溶解；转化常数 $K^{\\ominus} = K_s^{\\ominus}(\\mathrm{AgCl}) / K_s^{\\ominus}(\\mathrm{AgI})$。' },
    ],
  },
  '3.4_c0': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '化学沉淀法除重金属',
    animCaption: '精准控制废水 pH 或投加硫化物，使重金属离子积远超 $K_s^{\\ominus}$ 沉淀析出，把有毒离子压到国家排放标准以下。',
    mnemonic: '调 pH 或加硫，先算最小氢氧根再控沉淀顺序。',
    exerciseId: '3-22',
    recalls: [
      { id: '3.4_c0_r1', q: '用氢氧化物沉淀法使某二价金属离子 $\\mathrm{M^{2+}}$ 沉淀完全（通常残余浓度 $\\le 10^{-5}\\ \\mathrm{mol\\cdot L^{-1}}$），如何求所需最低 pH？', a: '由 $[\\mathrm{OH^-}] = \\sqrt{K_s^{\\ominus}/10^{-5}}$ 求 $\\mathrm{pOH}$，再得 $\\mathrm{pH} = 14 - \\mathrm{pOH}$。' },
    ],
  },
  '3.4_c1': {
    animType: 'titration',
    variant: 'default',
    stageLabel: '水体污染指标 BOD / COD',
    animCaption: 'BOD 测的是好氧微生物分解水里有机物消耗掉的溶解氧毫克数，BOD 越高说明有机污染越重、水体越容易发黑发臭。',
    mnemonic: 'BOD 越低水越清，单位毫克氧每升（mg/L）。',
    exerciseId: '3-24',
    recalls: [
      { id: '3.4_c1_r1', q: '水体指标 $\\mathrm{BOD_5}$ 的物理含义是什么？其常用单位是什么？', a: '五日生化需氧量：在 $20\\ ^\\circ\\mathrm{C}$ 下 $5$ 天内微生物分解水中有机物所消耗的溶解氧质量浓度，单位 $\\mathrm{mg\\cdot L^{-1}}$。' },
    ],
  },
  '3.4_c2': {
    animType: 'osmosis',
    variant: 'reverse',
    stageLabel: '饮用水加氟防龋与膜脱盐',
    animCaption: '微量 $\\mathrm{F^-}$ 把牙釉质羟基磷灰石转化成更难溶、更抗酸的氟磷灰石；过量则引起氟斑牙，必须严控浓度窗口。',
    mnemonic: '微量氟把羟基换氟基防龋，过量反伤骨牙。',
    exerciseId: '3-23',
    recalls: [
      { id: '3.4_c2_r1', q: '饮用水中添加适量氟化物（约 $1\\ \\mathrm{mg\\cdot L^{-1}}$）预防龋齿的化学原理是什么？', a: '通过沉淀转化将牙釉质 $\\mathrm{Ca_5(PO_4)_3OH}$ 转化为溶解度更小、耐酸性更强的氟磷灰石 $\\mathrm{Ca_5(PO_4)_3F}$。' },
    ],
  },

  // ==================== 第 4 章 电化学与金属腐蚀 (18 张) ====================
  '4.1_c0': {
    animType: 'galvanic',
    variant: 'default',
    stageLabel: '原电池 · 电子外流与盐桥内平衡',
    animCaption: '负极失电子发生氧化，电子顺着外电路导线流向正极被氧化剂夺走；盐桥把阴离子送去负极、阳离子送去正极保持电中性。',
    mnemonic: '负氧正还，电子走导线、离子走盐桥（阴赴负、阳赴正）。',
    exerciseId: '4-1',
    recalls: [
      { id: '4.1_c0_r1', q: '原电池工作时，负极和正极分别发生什么反应？盐桥中阴、阳离子分别移向哪一极？', a: '负极氧化（失电子）、正极还原（得电子）；盐桥中阴离子移向负极，阳离子移向正极以维持电中性。' },
    ],
  },
  '4.1_c1': {
    animType: 'galvanic',
    variant: 'default',
    stageLabel: '原电池图式书写 · 左负右正',
    animCaption: '电池符号像一张标准电路图：永远左负右正，单竖线隔相界面，双竖线画盐桥，无金属固体电极时端头补惰性电极 Pt/C。',
    mnemonic: '左负右正、单线相界、双线盐桥、气液缺金属加铂（Pt）。',
    exerciseId: '4-4',
    recalls: [
      { id: '4.1_c1_r1', q: '书写原电池图式时，左右极顺序、单竖线 `|`、双竖线 `||` 以及何时加 `Pt` 电极的规定是什么？', a: '左负右正；`|` 表示相界面，`||` 表示盐桥，同相用 `,` 分隔；半电池全是气体或溶液离子无导电固体时加惰性电极 `Pt`（或石墨）。' },
    ],
  },
  '4.1_c2': {
    animType: 'galvanic',
    variant: 'default',
    stageLabel: '原电池热力学 · ΔG = −zFE',
    animCaption: '可逆电池对外做的最大电功就是吉布斯函数减少量：电动势 $E > 0$ 等价于 $\\Delta_r G_{\\mathrm{m}} < 0$，电池就能自发放电。',
    mnemonic: '$\\Delta G = -zFE$，记住 $F = 96485$，算完除以千变 kJ。',
    exerciseId: '4-5',
    recalls: [
      { id: '4.1_c2_r1', q: '写出原电池标准电动势 $E^{\\ominus}$ 与 $\\Delta_r G_{\\mathrm{m}}^{\\ominus}$ 及标准平衡常数 $K^{\\ominus}$ 的关系式（$298.15\\ \\mathrm{K}$）。', a: '$\\Delta_r G_{\\mathrm{m}}^{\\ominus} = -zFE^{\\ominus}$；$298.15\\ \\mathrm{K}$ 下 $\\lg K^{\\ominus} = \\dfrac{zE^{\\ominus}}{0.05916}$。' },
    ],
  },
  '4.2_c0': {
    animType: 'galvanic',
    variant: 'nernst',
    stageLabel: '标准氢电极 SHE · 零点标尺',
    animCaption: '绝对电极电势测不出来，化学界人为把标准氢电极 $\\varphi^{\\ominus}(\\mathrm{H^+/H_2})$ 定为 $0\\ \\mathrm{V}$ 海拔零点，所有电对跟它配对测相对高度。',
    mnemonic: '氢极定零作标尺，电势越高越爱抢电子（氧化性强）。',
    exerciseId: '4-7',
    recalls: [
      { id: '4.2_c0_r1', q: '标准氢电极（SHE）的条件是什么？其标准电极电势规定为多少？', a: '$p(\\mathrm{H_2}) = 100\\ \\mathrm{kPa}$，$c(\\mathrm{H^+}) = 1\\ \\mathrm{mol\\cdot dm^{-3}}$，镀铂黑铂片；规定任何温度下 $\\varphi^{\\ominus}(\\mathrm{H^+/H_2}) = 0\\ \\mathrm{V}$。' },
    ],
  },
  '4.2_c1': {
    animType: 'galvanic',
    variant: 'nernst',
    stageLabel: '能斯特方程 · 浓度调电势',
    animCaption: '氧化态浓度升高，电对更想得电子，电势 $\\varphi$ 往上抬；还原态浓度升高或有沉淀配位抓走氧化态，电势 $\\varphi$ 往下掉。',
    mnemonic: '氧化态在分子、还原态在分母，乘 $0.0592/z$ 别忘系数次方！',
    exerciseId: '4-9',
    recalls: [
      { id: '4.2_c1_r1', q: '写出 $298.15\\ \\mathrm{K}$ 时电极电势的能斯特方程，并说明半反应含 $\\mathrm{H^+}$ 时 pH 增大电势如何变化。', a: '$\\varphi = \\varphi^{\\ominus} + \\dfrac{0.05916}{z}\\lg\\dfrac{[\\text{氧化型}]^a}{[\\text{还原型}]^b}$；若 $\\mathrm{H^+}$ 在氧化型一侧，pH 增大（$[\\mathrm{H^+}]$ 减小）会使 $\\varphi$ 显著降低。' },
    ],
  },
  '4.2_c2': {
    animType: 'galvanic',
    variant: 'nernst',
    stageLabel: '浓差电池 · 稀负浓正自动拉平',
    animCaption: '两极材料一模一样，全靠浓度差驱动电子流：稀溶液电极溶出变浓作负极，浓溶液离子析出变稀作正极，直到两边浓度拉平停电。',
    mnemonic: '同材浓差看稀浓：稀为负、浓为正，拉平就归零。',
    exerciseId: '4-11',
    recalls: [
      { id: '4.2_c2_r1', q: '由两支铜电极分别插入 $0.01$ 和 $1.0\\ \\mathrm{mol\\cdot L^{-1}}$ $\\mathrm{CuSO_4}$ 组成的浓差电池，哪侧是负极？$E^{\\ominus}$ 为多少？', a: '稀溶液（$0.01\\ \\mathrm{mol\\cdot L^{-1}}$）一侧为负极，浓溶液一侧为正极；由于两极同电对，$E^{\\ominus} = 0\\ \\mathrm{V}$，$E = \\dfrac{0.05916}{2}\\lg\\dfrac{1.0}{0.01} = 0.059\\ \\mathrm{V}$。' },
    ],
  },
  '4.3_c0': {
    animType: 'balance',
    variant: 'default',
    stageLabel: '氧化还原强弱 · 电势高低榜',
    animCaption: '电极电势越高，氧化型越像抢电子高手（强氧化剂）；电极电势越低，还原型越乐意送电子（强还原剂）。',
    mnemonic: '高电势氧化型强，低电势还原型强；强者联手打弱者。',
    exerciseId: '4-6',
    recalls: [
      { id: '4.3_c0_r1', q: '已知 $\\varphi^{\\ominus}(\\mathrm{Fe^{3+}/Fe^{2+}})=0.77\\ \\mathrm{V}$，$\\varphi^{\\ominus}(\\mathrm{I_2/I^-})=0.54\\ \\mathrm{V}$，谁是更强氧化剂？谁是更强还原剂？', a: '电势更高的 $\\mathrm{Fe^{3+}}$ 是更强氧化剂，电势更低的 $\\mathrm{I^-}$ 是更强还原剂，故 $\\mathrm{Fe^{3+}}$ 能氧化 $\\mathrm{I^-}$ 生成 $\\mathrm{I_2}$。' },
    ],
  },
  '4.3_c1': {
    animType: 'galvanic',
    variant: 'nernst',
    stageLabel: '酸度与沉淀调控反应方向',
    animCaption: '加酸、生成沉淀或配合物会剧烈拉动能斯特电势，甚至让原本正负极颠倒、反应逆向发生（如 $\\mathrm{Cu^{2+}}$ 遇 $\\mathrm{I^-}$ 生成 $\\mathrm{CuI}$ 沉淀）。',
    mnemonic: '沉淀配位拉电势，$\\mathrm{Cu^{2+}}$ 见 $\\mathrm{I^-}$ 靠 $\\mathrm{CuI}$ 逆袭。',
    exerciseId: '4-14',
    recalls: [
      { id: '4.3_c1_r1', q: '标准态下 $\\varphi^{\\ominus}(\\mathrm{Cu^{2+}/Cu^+})=0.15\\ \\mathrm{V} < \\varphi^{\\ominus}(\\mathrm{I_2/I^-})=0.54\\ \\mathrm{V}$，为何 $\\mathrm{Cu^{2+}}$ 仍能氧化 $\\mathrm{I^-}$ 生成 $\\mathrm{I_2}$？', a: '生成极难溶的 $\\mathrm{CuI}$ 沉淀大幅降低了还原态 $[\\mathrm{Cu^+}]$，使 $\\varphi(\\mathrm{Cu^{2+}/CuI})$ 飙升至 $0.86\\ \\mathrm{V} > 0.54\\ \\mathrm{V}$，反应逆转自发。' },
    ],
  },
  '4.3_c2': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: '电势不能直接加减 · 用 ΔG 或 zφ 折算',
    animCaption: '电极电势是强度性质不能直接相加减，必须先乘上电子数 $z$ 换算成具有加和性的 $\\Delta G$（$z_3\\varphi_3^{\\ominus}=z_1\\varphi_1^{\\ominus}+z_2\\varphi_2^{\\ominus}$）。',
    mnemonic: '电势不直加，乘上电子数 $z$ 再加减！',
    exerciseId: '4-15',
    recalls: [
      { id: '4.3_c2_r1', q: '已知 $\\varphi_1^{\\ominus}(\\mathrm{Fe^{3+}/Fe^{2+}})$ 和 $\\varphi_2^{\\ominus}(\\mathrm{Fe^{2+}/Fe})$，如何求 $\\varphi_3^{\\ominus}(\\mathrm{Fe^{3+}/Fe})$？', a: '按 $z_3\\varphi_3^{\\ominus} = z_1\\varphi_1^{\\ominus} + z_2\\varphi_2^{\\ominus}$ 计算，即 $\\varphi_3^{\\ominus} = (1\\cdot\\varphi_1^{\\ominus} + 2\\cdot\\varphi_2^{\\ominus})/3$。' },
    ],
  },
  '4.4_c0': {
    animType: 'galvanic',
    variant: 'battery',
    stageLabel: '一次电池 · 碱性锌锰干电池',
    animCaption: '一次电池内部反应不可逆，用完即弃；碱性锌锰用 $\\mathrm{KOH}$ 替代酸性 $\\mathrm{NH_4Cl}$，减少锌壳自腐蚀、容量翻倍。',
    mnemonic: '一次电池不可充，锌负二氧化锰正。',
    exerciseId: '4-4',
    recalls: [
      { id: '4.4_c0_r1', q: '碱性锌锰干电池的负极、正极材料和电解质分别是什么？', a: '负极：锌粉（Zn）；正极：$\\mathrm{MnO_2}$；电解质：$\\mathrm{KOH}$ 浓溶液。' },
    ],
  },
  '4.4_c1': {
    animType: 'galvanic',
    variant: 'battery',
    stageLabel: '二次电池 · 铅蓄电池与锂离子电池',
    animCaption: '放电当原电池输出电能，充电变电解池把产物还原回去；锂离子电池靠 $\\mathrm{Li^+}$ 在正负极晶格间来回「摇椅」嵌入脱出。',
    mnemonic: '放电原电池、充电电解池，锂电摇椅来回跑。',
    exerciseId: '4-5',
    recalls: [
      { id: '4.4_c1_r1', q: '铅蓄电池放电时的负极、正极反应产物是什么？放电过程中电解液 $\\mathrm{H_2SO_4}$ 浓度升高还是降低？', a: '两极均生成难溶的 $\\mathrm{PbSO_4}$；总反应消耗 $\\mathrm{H_2SO_4}$ 生成水，故硫酸浓度降低。' },
    ],
  },
  '4.4_c2': {
    animType: 'galvanic',
    variant: 'battery',
    stageLabel: '燃料电池 · 持续供料突破卡诺效率',
    animCaption: '只要源源不断通入氢气和氧气，燃料电池就能直接把化学能变成电能，不受热机卡诺效率上限束缚，排放只有纯水。',
    mnemonic: '燃料电池不停充料、直接转电、不受卡诺限制。',
    exerciseId: '4-5',
    recalls: [
      { id: '4.4_c2_r1', q: '为什么氢氧燃料电池的能量转换效率远高于火力发电热机？', a: '燃料电池将化学能直接转化为电能，不经过燃烧生热—机械功环节，不受卡诺循环热效率限制。' },
    ],
  },
  '4.5_c0': {
    animType: 'galvanic',
    variant: 'electrolytic',
    stageLabel: '电解 · 分解电压与超电势 η',
    animCaption: '电解是给反应硬上外加电压倒着推：不仅要克服理论反电动势，还得额外多给一笔克服极化阻力的「超电势 $\\eta$」。',
    mnemonic: '实际分解电压 = 理论分解电压 + 阳阴超电势 + IR 压降。',
    exerciseId: '4-20',
    recalls: [
      { id: '4.5_c0_r1', q: '什么是超电势 $\\eta$？为什么电解水时实际所需电压总大于理论分解电压 $1.23\\ \\mathrm{V}$？', a: '实际析出电势与可逆平衡电势之差叫超电势（极化引起）；因 $\\mathrm{H_2}$、$\\mathrm{O_2}$ 析出超电势大及溶液内阻 $IR$ 降，实际电解水电压通常需 $1.7\\sim 2.0\\ \\mathrm{V}$ 以上。' },
    ],
  },
  '4.5_c1': {
    animType: 'galvanic',
    variant: 'electrolytic',
    stageLabel: '电解池两极产物判定规则',
    animCaption: '阴极抢着得电子，谁实际电势 $\\varphi_{\\text{析}}$ 高谁先析出；阳极抢着失电子，谁实际电势低（越容易被氧化）谁先放电。',
    mnemonic: '阴极高电势先得，阳极低电势先失（别忘超电势！）。',
    exerciseId: '4-21',
    recalls: [
      { id: '4.5_c1_r1', q: '惰性电极电解饱和食盐水时，阴极和阳极分别析出什么产物？为何阳极析出 $\\mathrm{Cl_2}$ 而非 $\\mathrm{O_2}$？', a: '阴极析出 $\\mathrm{H_2}$（生成 $\\mathrm{OH^-}$），阳极析出 $\\mathrm{Cl_2}$；虽然 $\\mathrm{O_2}$ 理论电势更低，但 $\\mathrm{O_2}$ 超电势很大，使 $\\mathrm{Cl^-}$ 实际更易先放电。' },
    ],
  },
  '4.5_c2': {
    animType: 'galvanic',
    variant: 'electrolytic',
    stageLabel: '电镀与铝的阳极氧化',
    animCaption: '电镀把待镀件接阴极让金属离子均匀镀上去；铝阳极氧化正好相反，把铝接阳极主动长出一层致密多孔氧化膜防锈染色。',
    mnemonic: '电镀镀件接阴极，铝氧化膜接阳极。',
    exerciseId: '4-25',
    recalls: [
      { id: '4.5_c2_r1', q: '工业电镀（如钢铁镀锌/铬）时，待镀工件应接直流电源的阴极还是阳极？铝阳极氧化时铝件接哪一极？', a: '电镀时待镀工件接阴极（金属离子在其表面还原沉积）；铝阳极氧化时铝件接阳极（表面氧化生成致密 $\\mathrm{Al_2O_3}$ 保护膜）。' },
    ],
  },
  '4.6_c0': {
    animType: 'galvanic',
    variant: 'corrosion',
    stageLabel: '化学腐蚀 vs 电化学腐蚀',
    animCaption: '潮湿空气里钢铁表面的杂质碳与铁组成无数微型短路原电池，持续产生微电流加速生锈，这就是危害最大的电化学腐蚀。',
    mnemonic: '干热氧化无电流（化学腐蚀），湿润微电池有电流（电化学）。',
    exerciseId: '4-1',
    recalls: [
      { id: '4.6_c0_r1', q: '化学腐蚀与电化学腐蚀的本质区别是什么？日常生活中金属腐蚀以哪一种为主？', a: '本质区别在于腐蚀过程是否有微电池电流产生；潮湿环境中以电化学腐蚀为主，危害更大。' },
    ],
  },
  '4.6_c1': {
    animType: 'galvanic',
    variant: 'corrosion',
    stageLabel: '吸氧腐蚀 vs 析氢腐蚀',
    animCaption: '强酸里 $\\mathrm{H^+}$ 足，发生析氢腐蚀冒气泡；中性/弱碱性水膜里靠溶解 $\\mathrm{O_2}$ 得电子，发生最普遍的吸氧腐蚀。',
    mnemonic: '强酸析氢冒气泡，中性弱碱吸氧锈铁红。',
    exerciseId: '4-22',
    recalls: [
      { id: '4.6_c1_r1', q: '写出钢铁在中性潮湿空气中发生吸氧腐蚀的正、负极反应式。', a: '负极：$\\mathrm{Fe - 2e^- = Fe^{2+}}$；正极：$\\mathrm{O_2 + 2H_2O + 4e^- = 4OH^-}$。' },
    ],
  },
  '4.6_c2': {
    animType: 'galvanic',
    variant: 'corrosion',
    stageLabel: '金属防腐 · 牺牲阳极阴极保护',
    animCaption: '把更活泼的锌/镁块焊在船壳上替铁当负极先被腐蚀，或者接外加电源负极把被保护金属强行变成阴极，就能稳保钢铁不锈。',
    mnemonic: '牺牲活泼阳极保阴极，外加电流负接被保体。',
    exerciseId: '4-22',
    recalls: [
      { id: '4.6_c2_r1', q: '白铁皮（镀锌铁）和马口铁（镀锡铁）镀层破损后，哪一个更耐腐蚀？为什么？', a: '镀锌铁更耐腐蚀！Zn 比 Fe 活泼，破损形成原电池时 Zn 作负极被牺牲，保护 Fe 阴极；而 Sn 不如 Fe 活泼，破损后 Fe 作负极反而加速腐蚀。' },
    ],
  },

  // ==================== 第 5 章 物质结构基础 (21 张) ====================
  '5.1_c0': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '波函数 ψ 与原子轨道',
    animCaption: '微观电子不沿经典圆圈跑，而是以驻波形式分布在三维空间，每个由 $(n,l,m)$ 确定的合理波函数 $\\psi$ 就是一个原子轨道。',
    mnemonic: '一套 $(n,l,m)$ 定一条轨道，波函数不是轨迹是概率幅。',
    exerciseId: '5-1',
    recalls: [
      { id: '5.1_c0_r1', q: '波函数 $\\psi$ 与原子轨道是什么关系？确定一个原子轨道需要哪几个量子数？', a: '原子轨道是单电子波函数 $\\psi_{n,l,m}$ 的形象称呼；由主量子数 $n$、角量子数 $l$、磁量子数 $m$ 三个量子数共同决定。' },
    ],
  },
  '5.1_c1': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '电子云与概率密度 |ψ|²',
    animCaption: '把电子在空间各点出现的概率密度 $|\\psi|^2$ 画成疏密不同的小黑点，黑点越浓代表撞见电子的机会越大，这就是电子云。',
    mnemonic: '波函数可正可负，平方 $|\\psi|^2$ 永正表示概率密度。',
    exerciseId: '5-1',
    recalls: [
      { id: '5.1_c1_r1', q: '电子云图中的小黑点代表电子的个数吗？$s, p, d$ 轨道的界面图形状分别是什么？', a: '不代表电子个数，黑点疏密代表概率密度 $|\\psi|^2$ 大小；$s$ 球形、$p$ 哑铃形（纺锤形）、$d$ 多为梅花瓣形。' },
    ],
  },
  '5.1_c2': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '四个量子数 (n, l, m, ms) 门牌号',
    animCaption: '四个量子数是电子的唯一身份证号：$n$ 管层数能量，$l$ 管形状（$0\\sim n-1$），$m$ 管空间朝向（$-l\\sim+l$），$m_s$ 管自旋方向（$\\pm 1/2$）。',
    mnemonic: '$n$ 正整数、$l$ 小于 $n$、$m$ 夹正负 $l$、自旋正负半。',
    exerciseId: '5-1',
    recalls: [
      { id: '5.1_c2_r1', q: '判断量子数组 $(3, 3, 0, +1/2)$ 与 $(3, 2, -2, -1/2)$ 是否合理？$n=3$ 电子层最多容纳多少轨道和电子？', a: '前者不合理（$l$ 最大为 $n-1=2$），后者合理（$3d$ 电子）；$n=3$ 共有 $n^2=9$ 条轨道，最多容纳 $2n^2=18$ 个电子。' },
    ],
  },
  '5.2_c0': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '屏蔽效应、钻穿效应与能级交错',
    animCaption: '内层电子挡住核电荷叫屏蔽，$4s$ 电子偶尔钻进内层深处受核猛拉叫钻穿，结果把 $4s$ 能量拉得比 $3d$ 还低，出现能级交错。',
    mnemonic: '内层屏蔽外层，$s$ 钻穿强于 $p,d,f$，故 $4s$ 先于 $3d$ 填。',
    exerciseId: '5-3',
    recalls: [
      { id: '5.2_c0_r1', q: '多电子原子中为什么 $E_{4s} < E_{3d}$ 出现能级交错？按鲍林能级组顺序写出前 4 组次序。', a: '因 $4s$ 轨道钻穿效应比 $3d$ 强、受内层屏蔽小，能量反而更低；顺序：$1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p$。' },
    ],
  },
  '5.2_c1': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '核外电子排布三原则与洪特特例',
    animCaption: '填电子像住旅馆：先住便宜低层（能量最低），每间最多俩人且背靠背（泡利），同价房间先一人一间（洪特），半满全满特别稳（Cr/Cu）。',
    mnemonic: '能量低、泡利二、洪特单占先平行；24 铬 29 铜半满全满特例。',
    exerciseId: '5-4',
    recalls: [
      { id: '5.2_c1_r1', q: '写出 $_{24}\\mathrm{Cr}$ 和 $_{29}\\mathrm{Cu}$ 的价层电子构型，并说明依据。', a: '$_{24}\\mathrm{Cr}$：$3d^5 4s^1$（半满稳定）；$_{29}\\mathrm{Cu}$：$3d^{10} 4s^1$（全满稳定），遵循洪特规则特例。' },
    ],
  },
  '5.2_c2': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '过渡金属失电子 · 先丢最外层 ns',
    animCaption: '填电子时 $4s$ 先填，但一旦变成阳离子失电子，最外层 $4s$ 暴露在外最先被剥掉，然后才动 $3d$！',
    mnemonic: '填时先 $4s$ 后 $3d$，丢时先剥 $4s$ 再剥 $3d$！',
    exerciseId: '5-5',
    recalls: [
      { id: '5.2_c2_r1', q: '写出 $\\mathrm{Fe^{2+}}$ 和 $\\mathrm{Fe^{3+}}$（$Z=26$）的价电子构型及未成对电子数。', a: 'Fe 为 $3d^6 4s^2$；先失 $4s$ 电子，故 $\\mathrm{Fe^{2+}}$ 为 $3d^6$（4 个未成对电子），$\\mathrm{Fe^{3+}}$ 为 $3d^5$（5 个未成对电子，半满较稳）。' },
    ],
  },
  '5.2_c3': {
    animType: 'activation',
    variant: 'spectrum',
    stageLabel: '第一电离能转折与逐级突跃',
    animCaption: '同周期电离能总体爬坡，但 $\\mathrm{Be/N}$（$2s^2$ 全满、$2p^3$ 半满）格外难剥形成小高点；剥完价层碰到内层闭壳时，电离能瞬间暴涨突跃。',
    mnemonic: '全满半满顶个包（Be>B, N>O），突跃位置数价电子。',
    exerciseId: '5-7',
    recalls: [
      { id: '5.2_c3_r1', q: '为什么第二周期第一电离能 $I_1(\\mathrm{N}) > I_1(\\mathrm{O})$ 且 $I_1(\\mathrm{Be}) > I_1(\\mathrm{B})$？', a: 'Be 为 $2s^2$ 全满、N 为 $2p^3$ 半满，处于较稳定构型，剥离第一个电子需要更高能量。' },
    ],
  },
  '5.2_c4': {
    animType: 'activation',
    variant: 'spectrum',
    stageLabel: '电子跃迁与原子发射光谱',
    animCaption: '电子吸收特定能量跳到高能级，落回低能级时吐出能量精准等于 $\\Delta E = h\\nu$ 的光子，每种元素因此拥有独一无二的光谱指纹。',
    mnemonic: '能级量子化，落差吐光子，$\\Delta E = h\\nu = hc/\\lambda$。',
    exerciseId: '5-9',
    recalls: [
      { id: '5.2_c4_r1', q: '为什么原子光谱是分立的线状光谱而非连续光谱？写出跃迁光子能量与波长关系。', a: '因为原子内电子轨道能量是量子化（分立）的，跃迁只释放特定能差的光子：$\\Delta E = h\\nu = hc/\\lambda$。' },
    ],
  },
  '5.3_c0': {
    animType: 'molecule3d',
    molId: 'ch4',
    stageLabel: '3D 键长与键角 · CH₄ 正四面体',
    animCaption: '键能越大、键长越短，化学键越牢不可破；键角由中心原子杂化与孤对排斥定格，直接决定分子三维骨架。',
    mnemonic: '键越短键能越大越稳，键角定骨架。',
    exerciseId: '5-11',
    recalls: [
      { id: '5.3_c0_r1', q: '描述分子结构的三大基本键参数是什么？比较 $\\mathrm{CH_4、NH_3、H_2O}$ 的键角大小并说明原因。', a: '键长、键角、键能；键角 $\\mathrm{CH_4}(109.5^\\circ) > \\mathrm{NH_3}(107^\\circ) > \\mathrm{H_2O}(104.5^\\circ)$，因为三者均 $sp^3$ 杂化，孤对电子数依次 $0, 1, 2$，孤对排斥力更强压缩键角。' },
    ],
  },
  '5.3_c1': {
    animType: 'molecule3d',
    molId: 'co2',
    stageLabel: '3D 极性键与非极性分子 · CO₂ 对称抵消',
    animCaption: '电负性不同就有极性键，但分子有没有极性要看正负电荷中心重不重合：$\\mathrm{CO_2}$ 直线对称偶极抵消是非极性分子，$\\mathrm{H_2O}$ 角形不能抵消是极性分子。',
    mnemonic: '键看电负性，分子看对称；对称全抵消（$\\mu=0$）即非极性。',
    exerciseId: '5-12',
    recalls: [
      { id: '5.3_c1_r1', q: '为什么 $\\mathrm{CO_2、BF_3、CH_4、SF_6}$ 都含有极性共价键，却全是非极性分子？', a: '因为它们的空间构型高度对称（直线、平面三角、正四面体、正八面体），各键偶极矩矢量和为零（$\\mu = 0$）。' },
    ],
  },
  '5.4_c0': {
    animType: 'molecule3d',
    molId: 'nh3',
    stageLabel: '3D 离子键与共价键并存 · NH₄⁺ / NH₃',
    animCaption: '铵盐、强碱和含氧酸盐里，阳离子和复杂阴离子靠静电力拉成离子键，而原子团内部（如 $\\mathrm{NH_4^+、SO_4^{2-}}$）则靠共用电子对连成共价键。',
    mnemonic: '原子团内共价连，阴阳离子之间离子键。',
    exerciseId: '5-10',
    recalls: [
      { id: '5.4_c0_r1', q: '指出 $\\mathrm{NH_4Cl}$ 和 $\\mathrm{NaOH}$ 晶体中同时存在哪些化学键？', a: '$\\mathrm{NH_4Cl}$：$\\mathrm{NH_4^+}$ 与 $\\mathrm{Cl^-}$ 间为离子键，$\\mathrm{NH_4^+}$ 内部含极性共价键（含 1 个配位键）；$\\mathrm{NaOH}$：离子键 + $\\mathrm{O-H}$ 极性共价键。' },
    ],
  },
  '5.4_c1': {
    animType: 'molecule3d',
    molId: 'bf3',
    stageLabel: '3D σ 键与 π 键 · 轨道重叠方式',
    animCaption: '头碰头重叠的 $\\sigma$ 键结实还能自由旋转，肩并肩重叠的 $\\pi$ 键较弱不能旋转；单键全 $\\sigma$，双键 1$\\sigma$1$\\pi$，三键 1$\\sigma$2$\\pi$。',
    mnemonic: '头碰 $\\sigma$ 肩并 $\\pi$；单 1$\\sigma$、双 1$\\sigma$1$\\pi$、三 1$\\sigma$2$\\pi$。',
    exerciseId: '5-11',
    recalls: [
      { id: '5.4_c1_r1', q: '写出 $\\mathrm{N_2}$ 和 $\\mathrm{CO_2}$ 分子中各含几个 $\\sigma$ 键和几个 $\\pi$ 键？为什么 $\\sigma$ 键通常比 $\\pi$ 键更牢固？', a: '$\\mathrm{N_2}$（三键）：1 个 $\\sigma$ 键、2 个 $\\pi$ 键；$\\mathrm{CO_2}$（两个双键）：2 个 $\\sigma$ 键、2 个 $\\pi$ 键；$\\sigma$ 键头碰头重叠程度大于 $\\pi$ 键肩并肩。' },
    ],
  },
  '5.4_c2': {
    animType: 'molecule3d',
    molId: 'sf6',
    stageLabel: '3D 等性与不等性杂化 · VSEPR 空间构型',
    animCaption: '杂化轨道全用来成键且全等价是等性杂化（$\\mathrm{CH_4、BF_3、SF_6}$）；若部分杂化轨道被孤对电子占去，就会把键角挤小形成不等性杂化（$\\mathrm{NH_3、H_2O}$）。',
    mnemonic: '全成键等性对称，占孤对不等性压键角！',
    exerciseId: '5-12',
    recalls: [
      { id: '5.4_c2_r1', q: '写出 $\\mathrm{BeCl_2、BF_3、CH_4、NH_3、H_2O、PCl_5、SF_6}$ 的中心原子杂化方式与空间构型。', a: '$\\mathrm{BeCl_2}$：$sp$ 直线；$\\mathrm{BF_3}$：$sp^2$ 平面三角；$\\mathrm{CH_4}$：$sp^3$ 正四面体；$\\mathrm{NH_3}$：$sp^3$ 三角锥；$\\mathrm{H_2O}$：$sp^3$ V 形；$\\mathrm{PCl_5}$：$sp^3d$ 三角双锥；$\\mathrm{SF_6}$：$sp^3d^2$ 正八面体。' },
    ],
  },
  '5.5_c0': {
    animType: 'molecule3d',
    molId: 'pcl5',
    stageLabel: '四大晶体类型与熔点阶梯',
    animCaption: '共价网络原子晶体靠全空间共价键锁死熔点最高（金刚石/SiO₂），离子晶体与金属晶体居中，只靠弱分子间力维系的分子晶体熔点最低。',
    mnemonic: '熔点常规看阶梯：原子 > 离子/金属 > 分子（看微粒间力）。',
    exerciseId: '5-16',
    recalls: [
      { id: '5.5_c0_r1', q: '比较 $\\mathrm{SiO_2、NaCl、CO_2(干冰)}$ 的晶体类型及熔点由高到低顺序。', a: '$\\mathrm{SiO_2}$（原子/共价晶体）$>$ $\\mathrm{NaCl}$（离子晶体）$>$ $\\mathrm{CO_2}$（分子晶体）。' },
    ],
  },
  '5.5_c1': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: 'X 射线晶体衍射 · 布拉格方程',
    animCaption: 'X 射线波长恰好与原子间距相当，穿过整齐排列的晶面时发生相干衍射，用布拉格方程 $2d\\sin\\theta = n\\lambda$ 就能反推出精确原子坐标。',
    mnemonic: '测晶体用 X 光，布拉格 $2d\\sin\\theta = n\\lambda$。',
    exerciseId: '5-17',
    recalls: [
      { id: '5.5_c1_r1', q: '测定晶体三维原子排列最经典的方法是什么？写出布拉格衍射公式。', a: 'X 射线衍射法（XRD）；布拉格方程：$2d\\sin\\theta = n\\lambda$。' },
    ],
  },
  '5.6_c0': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '范德华力 · 取向、诱导、色散力',
    animCaption: '色散力存在于一切分子之间，相对分子质量越大电子云越易变形、色散力越强；极性分子之间还额外叠加取向力和诱导力。',
    mnemonic: '一切都有色散力，极性再加取向诱导；分子量越大沸点越高。',
    exerciseId: '5-13',
    recalls: [
      { id: '5.6_c0_r1', q: '非极性分子间、极性与非极性分子间、极性与极性分子间分别存在哪几种范德华力？', a: '非极—非极：仅色散力；极—非极：诱导力+色散力；极—极：取向力+诱导力+色散力（多数情况色散力仍占主导）。' },
    ],
  },
  '5.6_c1': {
    animType: 'molecule3d',
    molId: 'h2o',
    stageLabel: '3D 水分子与分子间氢键效应',
    animCaption: '电负性超强、半径极小的 F、O、N 拽着氢核去拉邻居孤对电子形成氢键，让 $\\mathrm{H_2O、HF、NH_3}$ 沸点反常飙升、冰密度反常小于水。',
    mnemonic: '氟氧氮（FON）连氢找孤对，分子间氢键抬沸点，分子内氢键反降沸点！',
    exerciseId: '5-14',
    recalls: [
      { id: '5.6_c1_r1', q: '形成氢键的条件是什么？为什么 $\\mathrm{H_2O}$ 的沸点远高于 $\\mathrm{H_2S}$，且分子内氢键反而降低熔沸点？', a: 'H 与电负性大、半径小的 F/O/N 共价相连，并与另一 F/O/N 孤对作用；$\\mathrm{H_2O}$ 分子间强氢键大幅升高沸点，而分子内氢键削弱分子间作用故降低熔沸点。' },
    ],
  },
  '5.6_c2': {
    animType: 'balance',
    variant: 'thermo',
    stageLabel: '晶格能 U · 电荷高半径小晶格稳',
    animCaption: '离子电荷乘积 $|z_+ z_-|$ 越大、离子核间距 $r_+ + r_-$ 越短，静电引力越猛，晶格能越大，离子晶体熔点越高硬度越大。',
    mnemonic: '电荷越高、半径越小，晶格能越炸裂（MgO 远胜 NaCl）。',
    exerciseId: '5-15',
    recalls: [
      { id: '5.6_c2_r1', q: '为什么 $\\mathrm{MgO}$ 的熔点（$2852\\ ^\\circ\\mathrm{C}$）远高于 $\\mathrm{NaCl}$（$801\\ ^\\circ\\mathrm{C}$）？', a: '$\\mathrm{Mg^{2+}}$ 和 $\\mathrm{O^{2-}}$ 电荷数均为 $\\mathrm{Na^+/Cl^-}$ 的 2 倍且离子半径更小，晶格能远大于 $\\mathrm{NaCl}$。' },
    ],
  },
  '5.6_c3': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '离子液体与超分子自组装',
    animCaption: '大体积不对称有机阳离子让盐难以堆整齐，室温下就能融成几乎不挥发的「离子液体」；超分子靠氢键等弱作用像乐高一样分子识别自组装。',
    mnemonic: '离子液体室温熔、零挥发绿色溶剂；超分子靠非共价弱键自组装。',
    exerciseId: '5-18',
    recalls: [
      { id: '5.6_c3_r1', q: '离子液体为何在室温下呈液态且被称为绿色溶剂？超分子化学依靠什么作用力维系？', a: '阴阳离子体积大、结构不对称导致晶格能低，故室温呈液态且蒸气压几乎为零不挥发；超分子依靠氢键、范德华力、静电等非共价弱相互作用维系。' },
    ],
  },
  '5.7_c0': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '晶体缺陷 · 点、线、面三维分类',
    animCaption: '真实晶体并不完美：缺一个原子或挤进杂原子叫点缺陷（弗伦克尔/肖特基），一排错位叫线缺陷（位错），晶界与表面是面缺陷。',
    mnemonic: '点空位间隙、线位错滑移、面晶界表面。',
    exerciseId: '5-16',
    recalls: [
      { id: '5.7_c0_r1', q: '点缺陷中的肖特基缺陷（Schottky）和弗伦克尔缺陷（Frenkel）有何区别？', a: '肖特基缺陷：正负离子成对离开晶格跑向表面形成成对空位；弗伦克尔缺陷：离子离开原位挤入晶格间隙，形成「空位+间隙离子」对。' },
    ],
  },
  '5.7_c1': {
    animType: 'orbital',
    variant: 'default',
    stageLabel: '非整比化合物 · 变价缺陷导电',
    animCaption: '过渡金属氧化物常因晶格缺铁或多氧（如 $\\mathrm{Fe_{0.95}O}$）偏离严格整数比，靠混合价态电子跳跃获得独特半导体和催化性能。',
    mnemonic: '化学式不凑整（$\\mathrm{Fe_{1-x}O}$），靠变价平衡电中性、带出半导体性能。',
    exerciseId: '5-16',
    recalls: [
      { id: '5.7_c1_r1', q: '举例说明什么是非整比化合物，并说明 $\\mathrm{Fe_{0.95}O}$ 如何保持整体电中性？', a: '组成偏离简单整数比的固体化合物（如 $\\mathrm{Fe_{0.95}O}$）；部分 $\\mathrm{Fe^{2+}}$ 氧化为 $\\mathrm{Fe^{3+}}$ 以弥补铁离子空位缺少的正电荷，维持整体电中性。' },
    ],
  },
};

export function getConceptExtra(conceptId) {
  return CONCEPT_EXTRAS[conceptId] || null;
}

/**
 * 展开生成全部概念卡回忆题列表（用于独立 FSRS 记忆系统）
 */
export function buildConceptRecallCards(summaryChapters) {
  const secMetaMap = new Map();
  (summaryChapters || []).forEach((ch) => {
    (ch.tocSections || []).forEach((s) => {
      secMetaMap.set(s.id, {
        chapterId: ch.id,
        chapterTitle: ch.title,
        sectionId: s.id,
        sectionTitle: `${s.code} ${s.title}`,
      });
    });
  });

  const cards = [];
  Object.entries(CONCEPT_EXTRAS).forEach(([conceptId, extra]) => {
    const secId = conceptId.split('_c')[0];
    const meta = secMetaMap.get(secId) || {
      chapterId: `ch${secId.split('.')[0]}`,
      chapterTitle: `第 ${secId.split('.')[0]} 章`,
      sectionId: secId,
      sectionTitle: secId,
    };
    (extra.recalls || []).forEach((r) => {
      cards.push({
        cardId: r.id,
        kind: 'concept',
        conceptId,
        chapterId: meta.chapterId,
        chapterTitle: meta.chapterTitle,
        sectionId: meta.sectionId,
        sectionTitle: meta.sectionTitle,
        question: r.q,
        answer: r.a,
        mnemonic: extra.mnemonic,
        exerciseId: extra.exerciseId,
      });
    });
  });
  return cards;
}
