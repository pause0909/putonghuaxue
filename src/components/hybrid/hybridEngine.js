/**
 * 杂化轨道速判引擎（对齐《杂化轨道类型快速判断规律》PDF 第 3–7 页）
 * 计数规则：
 * - 价层电子对速算法（PDF 第 5 页）：H、卤素作配位原子各计 1；O、S 作配位原子不计入（计 0）；
 *   阴离子加负电荷绝对值，阳离子减正电荷绝对值；VP = (a + 提供电子 + 阴离子电荷 - 阳离子电荷) / 2，孤对 = VP - σ。
 * - 孤对成键消耗式（PDF 第 7 页 SO3/BF3）：H、卤素各消耗 1，O、S 各消耗 2，N 消耗 3；
 *   孤对 = (a - 消耗电子 + 阴离子电荷 - 阳离子电荷) / 2，VP = σ + 孤对。
 * 两种方法数学上严格等价，引擎同时展示每一步代入数值，确保零算术差错。
 */

const VALENCE_E = {
  H: 1,
  Be: 2, Mg: 2, Ca: 2, Zn: 2, Hg: 2,
  B: 3, Al: 3, Ga: 3,
  C: 4, Si: 4, Ge: 4, Sn: 4, Pb: 4,
  N: 5, P: 5, As: 5, Sb: 5, Bi: 5,
  O: 6, S: 6, Se: 6, Te: 6,
  F: 7, Cl: 7, Br: 7, I: 7,
  Xe: 8, Kr: 8,
};

// 配位原子在「价层电子对速算法」中提供的电子数（PDF 第 5 页：H/卤素计 1，O/S 不计入）
const LIGAND_CONTRIB_VP = {
  H: 1, F: 1, Cl: 1, Br: 1, I: 1,
  O: 0, S: 0, Se: 0,
  N: -1, // 仅用于极少见 HCN 等三键端基
};

// 配位原子在「孤电子对扣除式」中消耗中心原子的成键电子数（H/卤素计 1，O/S 计 2，N 计 3）
const LIGAND_CONSUME_LP = {
  H: 1, F: 1, Cl: 1, Br: 1, I: 1,
  O: 2, S: 2, Se: 2,
  N: 3,
};

const HYBRID_BY_VP = {
  2: { hybrid: 'sp', hybridTex: '$sp$', vpGeometry: '直线形', labHybridId: 'sp' },
  3: { hybrid: 'sp2', hybridTex: '$sp^2$', vpGeometry: '平面三角形', labHybridId: 'sp2' },
  4: { hybrid: 'sp3', hybridTex: '$sp^3$', vpGeometry: '正四面体（四面体）', labHybridId: 'sp3' },
  5: { hybrid: 'sp3d', hybridTex: '$sp^3d$', vpGeometry: '三角双锥', labHybridId: 'sp3d' },
  6: { hybrid: 'sp3d2', hybridTex: '$sp^3d^2$', vpGeometry: '正八面体', labHybridId: 'sp3d2' },
};

const SHAPE_TABLE = {
  '2_0': { shape: '直线形', angle: '$180^\\circ$', polarHint: '配位原子相同时非极性' },
  '3_0': { shape: '平面三角形', angle: '$120^\\circ$', polarHint: '配位原子相同时非极性' },
  '3_1': { shape: 'V 形（角形）', angle: '$< 120^\\circ\\;(\\text{约}\\,119^\\circ)$', polarHint: '极性分子' },
  '4_0': { shape: '正四面体', angle: '$109^\\circ 28\'$', polarHint: '配位原子相同时非极性' },
  '4_1': { shape: '三角锥形', angle: '$< 109^\\circ 28\'\\;(\\text{如}\\,\\ce{NH3}\\,107^\\circ)$', polarHint: '极性分子' },
  '4_2': { shape: 'V 形（角形）', angle: '$< 109^\\circ 28\'\\;(\\text{如}\\,\\ce{H2O}\\,104.5^\\circ)$', polarHint: '极性分子' },
  '5_0': { shape: '三角双锥', angle: '$90^\\circ / 120^\\circ$', polarHint: '配位原子相同时非极性' },
  '5_1': { shape: '变形四面体（跷跷板形）', angle: '$< 90^\\circ / < 120^\\circ$', polarHint: '极性分子' },
  '5_2': { shape: 'T 形', angle: '$< 90^\\circ$', polarHint: '极性分子' },
  '5_3': { shape: '直线形', angle: '$180^\\circ$', polarHint: '配位原子相同时非极性' },
  '6_0': { shape: '正八面体', angle: '$90^\\circ$', polarHint: '配位原子相同时非极性' },
  '6_1': { shape: '四方锥形', angle: '$< 90^\\circ$', polarHint: '极性分子' },
  '6_2': { shape: '平面正方形', angle: '$90^\\circ$', polarHint: '配位原子相同时非极性' },
};

export const QUICK_MOLECULES = [
  { formula: 'CO2', label: '$\\ce{CO2}$' },
  { formula: 'BF3', label: '$\\ce{BF3}$' },
  { formula: 'SO2', label: '$\\ce{SO2}$' },
  { formula: 'SO3', label: '$\\ce{SO3}$' },
  { formula: 'CH4', label: '$\\ce{CH4}$' },
  { formula: 'NH3', label: '$\\ce{NH3}$' },
  { formula: 'H2O', label: '$\\ce{H2O}$' },
  { formula: 'NF3', label: '$\\ce{NF3}$' },
  { formula: 'BeCl2', label: '$\\ce{BeCl2}$' },
  { formula: 'PCl5', label: '$\\ce{PCl5}$' },
  { formula: 'SF6', label: '$\\ce{SF6}$' },
  { formula: 'NH4+', label: '$\\ce{NH4+}$' },
  { formula: 'H3O+', label: '$\\ce{H3O+}$' },
  { formula: 'CO3^2-', label: '$\\ce{CO3^{2-}}$' },
  { formula: 'SO4^2-', label: '$\\ce{SO4^{2-}}$' },
  { formula: 'NO3-', label: '$\\ce{NO3-}$' },
];

// PDF 第 6 页《典型分子杂化类型速查表》8 行完整对照
export const PDF_QUICK_TABLE = [
  { formula: 'CO2', display: '$\\ce{CO2}$', sigma: 2, lp: 0, vp: 2, hybrid: '$sp$', shape: '直线形' },
  { formula: 'BF3', display: '$\\ce{BF3}$', sigma: 3, lp: 0, vp: 3, hybrid: '$sp^2$', shape: '平面三角形' },
  { formula: 'SO3', display: '$\\ce{SO3}$', sigma: 3, lp: 0, vp: 3, hybrid: '$sp^2$', shape: '平面三角形' },
  { formula: 'SO2', display: '$\\ce{SO2}$', sigma: 2, lp: 1, vp: 3, hybrid: '$sp^2$', shape: 'V 形' },
  { formula: 'CH4', display: '$\\ce{CH4}$', sigma: 4, lp: 0, vp: 4, hybrid: '$sp^3$', shape: '正四面体' },
  { formula: 'NH3', display: '$\\ce{NH3}$', sigma: 3, lp: 1, vp: 4, hybrid: '$sp^3$', shape: '三角锥形' },
  { formula: 'H2O', display: '$\\ce{H2O}$', sigma: 2, lp: 2, vp: 4, hybrid: '$sp^3$', shape: 'V 形' },
  { formula: 'NF3', display: '$\\ce{NF3}$', sigma: 3, lp: 1, vp: 4, hybrid: '$sp^3$', shape: '三角锥形' },
];

// 特殊习惯写法映射（如 H2O、H2S、H3O+、HCN、CH2O 等氢在前写法）
const SPECIAL_SPECS = {
  H2O: { center: 'O', ligands: [{ el: 'H', count: 2 }], charge: 0, display: '\\ce{H2O}', labHybridId: 'h2o' },
  H2S: { center: 'S', ligands: [{ el: 'H', count: 2 }], charge: 0, display: '\\ce{H2S}', labHybridId: 'h2o' },
  H2Se: { center: 'Se', ligands: [{ el: 'H', count: 2 }], charge: 0, display: '\\ce{H2Se}', labHybridId: 'h2o' },
  'H3O+': { center: 'O', ligands: [{ el: 'H', count: 3 }], charge: 1, display: '\\ce{H3O+}', labHybridId: 'nh3' },
  HCN: { center: 'C', ligands: [{ el: 'H', count: 1 }, { el: 'N', count: 1 }], charge: 0, display: '\\ce{HCN}', labHybridId: 'sp' },
  CH2O: { center: 'C', ligands: [{ el: 'H', count: 2 }, { el: 'O', count: 1 }], charge: 0, display: '\\ce{CH2O}', labHybridId: 'sp2' },
  HCHO: { center: 'C', ligands: [{ el: 'H', count: 2 }, { el: 'O', count: 1 }], charge: 0, display: '\\ce{HCHO}', labHybridId: 'sp2' },
  NH3: { center: 'N', ligands: [{ el: 'H', count: 3 }], charge: 0, display: '\\ce{NH3}', labHybridId: 'nh3' },
  PH3: { center: 'P', ligands: [{ el: 'H', count: 3 }], charge: 0, display: '\\ce{PH3}', labHybridId: 'nh3' },
  NF3: { center: 'N', ligands: [{ el: 'F', count: 3 }], charge: 0, display: '\\ce{NF3}', labHybridId: 'nh3' },
};

function normalizeInput(raw) {
  return String(raw || '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/₀/g, '0').replace(/₁/g, '1').replace(/₂/g, '2').replace(/₃/g, '3').replace(/₄/g, '4')
    .replace(/₅/g, '5').replace(/₆/g, '6').replace(/₇/g, '7').replace(/₈/g, '8').replace(/₉/g, '9')
    .replace(/⁺/g, '+').replace(/⁻/g, '-').replace(/²/g, '2').replace(/³/g, '3').replace(/¹/g, '1')
    .replace(/[−–—]/g, '-');
}

function parseFormulaString(raw) {
  const norm = normalizeInput(raw);
  if (!norm) return { error: '请输入化学式，例如 CO2、SO2、NH3、H2O、SO4^2- 或 NH4+。' };

  // 先检查特殊写法（不区分大小写仅限无歧义如 co2/h2o -> 保持标准元素大小写优先）
  const directSpecial = SPECIAL_SPECS[norm] || SPECIAL_SPECS[norm.toUpperCase()];
  if (directSpecial) {
    return { ...directSpecial, canonical: norm };
  }

  // 解析尾部电荷（如 ^2-、2-、-、+、^3-、+2 等）
  let body = norm;
  let charge = 0;
  const chargeCaret = body.match(/\^(\d*)([+-])$/);
  if (chargeCaret) {
    const mag = chargeCaret[1] ? Number(chargeCaret[1]) : 1;
    charge = chargeCaret[2] === '+' ? mag : -mag;
    body = body.slice(0, chargeCaret.index);
  } else {
    const chargePlain = body.match(/([+-])$/);
    if (chargePlain) {
      const sign = chargePlain[1] === '+' ? 1 : -1;
      const before = body.slice(0, -1);
      // 区分 SO42-（末尾 42- -> 4 个 O 与 2- 电荷）和 NH4+（4 个 H 与 +1）
      const ionTail = before.match(/^(.+?[A-Za-z])(\d)(\d)$/);
      if (ionTail && Number(ionTail[3]) <= 3 && (sign < 0 || Number(ionTail[3]) <= 2)) {
        body = `${ionTail[1]}${ionTail[2]}`;
        charge = sign * Number(ionTail[3]);
      } else {
        body = before;
        charge = sign;
      }
    }
  }

  // 逐元素拆分（支持首字母大写的标准化学式，若全小写如 co2/bf3/ch4 则按常见分子容错）
  const lowerMap = {
    co2: 'CO2', bf3: 'BF3', so2: 'SO2', so3: 'SO3', ch4: 'CH4', ccl4: 'CCl4',
    nh3: 'NH3', h2o: 'H2O', nf3: 'NF3', becl2: 'BeCl2', pcl5: 'PCl5', sf6: 'SF6',
    pcl3: 'PCl3', bcl3: 'BCl3', cs2: 'CS2', sicl4: 'SiCl4', of2: 'OF2', sf4: 'SF4',
    clf3: 'ClF3', xef4: 'XeF4', xef2: 'XeF2', icl2: 'ICl2', nh4: 'NH4', h3o: 'H3O',
    co3: 'CO3', so4: 'SO4', no3: 'NO3', po4: 'PO4', clo4: 'ClO4', clo3: 'ClO3', no2: 'NO2',
  };
  if (lowerMap[body.toLowerCase()]) {
    body = lowerMap[body.toLowerCase()];
  }

  const keyWithCharge = `${body}${charge === 0 ? '' : charge > 0 ? (charge > 1 ? `^${charge}+` : '+') : (charge < -1 ? `^${-charge}-` : '-')}`;
  if (SPECIAL_SPECS[keyWithCharge]) {
    return { ...SPECIAL_SPECS[keyWithCharge], canonical: keyWithCharge };
  }

  const tokens = [];
  const re = /([A-Z][a-z]?)(\d*)/g;
  let m;
  let consumed = 0;
  while ((m = re.exec(body)) !== null) {
    if (m.index !== consumed) break;
    consumed += m[0].length;
    tokens.push({ el: m[1], count: m[2] ? Number(m[2]) : 1 });
  }

  if (consumed !== body.length || tokens.length < 2) {
    return {
      error: `暂未能识别「${raw}」，请输入常见主族单中心分子或离子，如 CO2、SO2、BF3、NH3、H2O、NH4+、SO4^2-、PCl5、SF6。`,
    };
  }

  // 合并同类元素
  const merged = [];
  tokens.forEach((t) => {
    const found = merged.find((x) => x.el === t.el);
    if (found) found.count += t.count;
    else merged.push({ ...t });
  });

  // 寻找中心原子：通常是数量为 1 且非 H/F 的元素（优先第一个数量为 1 的元素）
  let centerIdx = merged.findIndex((t) => t.count === 1 && t.el !== 'H' && t.el !== 'F');
  if (centerIdx === -1) {
    centerIdx = merged.findIndex((t) => t.count === 1);
  }
  if (centerIdx === -1) {
    return { error: `「${raw}」不是单中心原子分子（如 ABn），暂不支持多中心分子自动判断。` };
  }

  const center = merged[centerIdx].el;
  const ligands = merged.filter((_, i) => i !== centerIdx);

  if (VALENCE_E[center] === undefined) {
    return { error: `中心原子 ${center} 不在主族速判元素表内，请改试主族分子/离子。` };
  }
  for (const lig of ligands) {
    if (LIGAND_CONSUME_LP[lig.el] === undefined) {
      return { error: `配位原子 ${lig.el} 暂不支持自动计数（支持 H、F、Cl、Br、I、O、S、Se、N）。` };
    }
  }

  const chargeTex =
    charge === 0
      ? ''
      : charge > 0
        ? charge === 1
          ? '+'
          : `^{${charge}+}`
        : charge === -1
          ? '-'
          : `^{${Math.abs(charge)}-}`;
  const display = `\\ce{${body}${chargeTex}}`;

  return { center, ligands, charge, display, canonical: keyWithCharge };
}

export function predictHybridization(rawInput) {
  const parsed = parseFormulaString(rawInput);
  if (parsed.error) return { ok: false, error: parsed.error };

  const { center, ligands, charge, display, canonical } = parsed;
  const valence = VALENCE_E[center];
  const sigma = ligands.reduce((sum, l) => sum + l.count, 0);

  // 方式 A（孤对电子扣除式）：孤对 = (中心价电子 - Σ配位成键消耗电子 - charge) / 2
  // 说明：charge 为代数电荷（阳离子 +q 减正电荷，阴离子 -|q| 即减去负数 = 加负电荷绝对值）
  const consumeTerms = ligands.map((l) => `${l.count}\\times ${LIGAND_CONSUME_LP[l.el]}`);
  const totalConsumed = ligands.reduce((sum, l) => sum + l.count * LIGAND_CONSUME_LP[l.el], 0);
  const lpNumerator = valence - totalConsumed - charge;
  const lonePairs = lpNumerator / 2;

  // 方式 B（PDF 第 5 页价层电子对速算法：H/卤素计 1，O/S 不计入计 0，阴离子加负电荷，阳离子减正电荷）
  const vpContribTerms = ligands.map((l) => `${l.count}\\times ${LIGAND_CONTRIB_VP[l.el]}`);
  const totalVpContrib = ligands.reduce((sum, l) => sum + l.count * LIGAND_CONTRIB_VP[l.el], 0);
  const vpFast = (valence + totalVpContrib - charge) / 2;

  const vp = sigma + lonePairs;

  if (!Number.isInteger(lonePairs) || lonePairs < 0 || !HYBRID_BY_VP[vp]) {
    return {
      ok: false,
      error: `算得孤对数 = ${lonePairs}、价层电子对 = ${vp}，超出常规 $sp\\sim sp^3d^2$ 整数范围（可能为自由基或非常规多中心物种）。`,
    };
  }

  const hMeta = HYBRID_BY_VP[vp];
  const shapeKey = `${vp}_${lonePairs}`;
  const sMeta = SHAPE_TABLE[shapeKey] || {
    shape: hMeta.vpGeometry,
    angle: '参考标准键角',
    polarHint: '按空间对称性判断',
  };

  const chargeTermStr =
    charge === 0
      ? ''
      : charge > 0
        ? ` - ${charge}`
        : ` + ${Math.abs(charge)}`;

  const chargeRuleExplain =
    charge === 0
      ? '电中性分子，电荷修正为 0'
      : charge > 0
        ? `阳离子带 +${charge} 电荷：减正电荷（−${charge}）`
        : `阴离子带 ${charge} 电荷：加负电荷（+${Math.abs(charge)}）`;

  const ligandRuleDesc = ligands
    .map((l) => {
      const vpC = LIGAND_CONTRIB_VP[l.el];
      const lpC = LIGAND_CONSUME_LP[l.el];
      if (vpC === 0) {
        return `${l.count} 个 ${l.el}（PDF 速算不计入提供电子 = 0；孤对扣除式按双键成键消耗 ${lpC} 电子）`;
      }
      return `${l.count} 个 ${l.el}（H/卤素作配位原子各计 ${vpC} 电子）`;
    })
    .join('；');

  const isEqualHybrid = lonePairs === 0 && ligands.length === 1;
  const equalLabel =
    lonePairs === 0
      ? ligands.length === 1
        ? '等性杂化（无孤对电子，杂化轨道完全等价）'
        : '无孤对电子（配位原子不同，略偏离理想对称）'
      : `不等性杂化（含 ${lonePairs} 对孤对电子，孤对排斥压小键角）`;

  // 关联 3D 实验室杂化模型
  let labHybridId = parsed.labHybridId || hMeta.labHybridId;
  if (!parsed.labHybridId && vp === 4 && lonePairs === 1) labHybridId = 'nh3';
  if (!parsed.labHybridId && vp === 4 && lonePairs === 2) labHybridId = 'h2o';

  return {
    ok: true,
    canonical,
    displayTex: `$${display}$`,
    center,
    valence,
    ligands,
    charge,
    sigma,
    lonePairs,
    vp,
    vpFast,
    hybrid: hMeta.hybrid,
    hybridTex: hMeta.hybridTex,
    vpGeometry: hMeta.vpGeometry,
    molecularShape: sMeta.shape,
    angleTex: sMeta.angle,
    polarHint: sMeta.polarHint,
    isEqualHybrid,
    equalLabel,
    labHybridId,
    ligandRuleDesc,
    chargeRuleExplain,
    steps: [
      {
        num: 1,
        title: '确定中心原子与 σ 键数',
        formula: `$\\text{中心原子}\\,${center}\\;(\\text{价电子数 }a = ${valence})\\quad,\\quad \\sigma\\text{ 键数} = ${sigma}$`,
        note: `共连接 ${sigma} 个配位原子，每个配位原子与中心原子之间恰好形成 1 条 $\\sigma$ 键（多重键中的 $\\pi$ 键不计入杂化轨道）。`,
      },
      {
        num: 2,
        title: '计算中心原子孤电子对数',
        formula: `$\\text{孤电子对数} = \\dfrac{${valence} - (${consumeTerms.join(' + ')})${chargeTermStr}}{2} = \\dfrac{${lpNumerator}}{2} = ${lonePairs}$`,
        note: `${ligandRuleDesc}；${chargeRuleExplain}。`,
      },
      {
        num: 3,
        title: '求价层电子对数（σ + 孤对，同步 PDF 速算校验）',
        formula: `$\\text{价层电子对数} = \\sigma + \\text{孤对} = ${sigma} + ${lonePairs} = ${vp}\\quad\\Big(\\text{PDF 速算：}\\dfrac{${valence} + ${vpContribTerms.join(' + ')}${chargeTermStr}}{2} = ${vpFast}\\Big)$`,
        note: '两种计数方式严格等价：H、卤素提供 1 电子，O、S 在速算中不计入（0 电子），阴离子加负电荷、阳离子减正电荷。',
      },
      {
        num: 4,
        title: '判定杂化类型与等性/不等性',
        formula: `$\\text{价层电子对数 } ${vp} \\;\\Longrightarrow\\; ${hMeta.hybridTex.replace(/\$/g, '')}\\text{ 杂化}$`,
        note: equalLabel,
      },
      {
        num: 5,
        title: '确定价层电子对构型与分子空间构型',
        formula: `$\\text{电子对构型：${hMeta.vpGeometry}} \\;\\xrightarrow{\\text{扣除 }${lonePairs}\\text{ 对孤对}}\\; \\text{分子构型：${sMeta.shape}}$`,
        note: `参考键角：${sMeta.angle}；极性提示：${sMeta.polarHint}。`,
      },
    ],
  };
}
