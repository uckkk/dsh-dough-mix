import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "和面比例";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "dough_mix",
    description: "和面比例：按参数返回面食制作方案。",
    parameters: {"type":{"type":"string","description":"面食类型（馒头或包子皮/饺子皮/面条/煎饼或春饼/油条/披萨底），默认馒头或包子皮"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "馒头";
  const rows = {
    "馒头/包子皮": { ratio: "面粉:水 = 2:1（100g面+50g水）", yeast: "每500g面 3-5g 干酵母", sugar: "每500g面 10-20g 糖（促发酵）", tip: "温水和面（30-35℃）发酵更快" },
    "饺子皮": { ratio: "面粉:水 = 2:0.9（偏硬）", yeast: "不用酵母", sugar: "加2g盐增筋", tip: "冷水和面，醒30分钟更韧" },
    "面条": { ratio: "面粉:水 = 2:0.85 + 蛋", yeast: "不用酵母", sugar: "加盐+碱（更筋道）", tip: "加1个蛋/500g面，口感更弹" },
    "煎饼/春饼": { ratio: "面粉:水 = 1:1（烫面）", yeast: "不用酵母", sugar: "烫面（80℃水）更软", tip: "烫面饼凉了也不硬" },
    "油条": { ratio: "面粉:水 = 2:1.1", yeast: "泡打粉+小苏打（蓬松）", sugar: "加盐和油", tip: "醒面2小时以上，油温180℃" },
    "披萨底": { ratio: "面粉:水 = 2:1.2（高水）", yeast: "每500g面 3g 酵母", sugar: "加橄榄油+盐", tip: "高水面团更松软，醒发2次" },
  };
  const r = rows[type] || rows["馒头/包子皮"];
  return { output: { type, ratio: r.ratio, yeast: r.yeast, sugar: r.sugar, tip: r.tip, note: "面粉吸水性不同，水量±10% 灵活调整；面团「三光」标准：盆光、面光、手光。" } };
})(args),
  }));
}

export { apply, inject, name };
