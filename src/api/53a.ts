import j53a from "./53a-xp.json";

interface PDF53ARecord {
  // 轴型
  zx: string;
  //   轴号
  zh: string;
  //   首装时间
  szsj: string;
  //   首装单位
  szdw: string;
  // 左穿透
  lct: boolean;
  // 右穿透
  rct: boolean;
  // 左轮座
  llz: boolean;
  // 右轮座
  rlz: boolean;
  // 左轴颈
  lzj: boolean;
  // 右轴颈
  rzj: boolean;
  //  探测结果
  tcjg: string;
}

export interface PDF53AInput {
  // 单位名称
  dwmc: string;
  // 探伤方法
  tsff: string;
  // 探伤性质
  tsxz: string;
  // 操作者
  czz: string;
  // 时间
  date: string;

  // 记录
  records: PDF53ARecord[];
}

const p: PDF53AInput = j53a;
