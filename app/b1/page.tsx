import Link from "next/link";
import { papers } from "@/lib/papers";
import { getVaultStatus } from "@/lib/vault-status";

const topicZh: Record<string, string> = {
  "001": "旅行与日常生活",
  "002": "环境与日常选择",
  "003": "健康与看医生",
  "004": "学校与学习",
  "005": "饮食与购物",
  "006": "工作与课余生活",
  "007": "家庭与科技",
  "008": "运动与周末活动",
  "009": "天气与计划",
  "010": "城市与问路",
  "011": "家庭与情感",
  "012": "服装与外表",
  "013": "家务与家庭",
  "014": "音乐与表演",
  "015": "航空旅行与度假",
  "016": "自然与乡村",
  "017": "阅读与图书馆",
  "018": "艺术与画廊",
  "019": "庆祝活动与传统",
  "020": "科学与实验",
  "021": "烹饪与食谱",
  "022": "海边与海洋",
  "023": "露营与户外",
  "024": "摄影与回忆",
  "025": "园艺与植物",
  "026": "城堡与历史",
  "027": "戏剧与电影",
  "028": "道路安全",
  "029": "农场生活",
  "030": "邮局与寄件",
  "031": "酒店住宿",
  "032": "参观水族馆",
  "033": "动物园参观",
  "034": "游乐场规则",
  "035": "校园报纸",
  "036": "面包店",
  "037": "太空与行星",
  "038": "看牙医",
  "039": "游泳课",
  "040": "自行车维修",
  "041": "雪天活动",
  "042": "参观消防站",
  "043": "药房取药",
  "044": "校园管弦乐队",
  "045": "班级辩论",
  "046": "花店",
  "047": "鞋店",
  "048": "校园国际象棋社",
  "049": "校园义卖",
  "050": "陶艺课",
  "051": "机场安检",
  "052": "渡轮旅行",
  "053": "失物招领处",
  "054": "照顾新宠物",
  "055": "欢迎新同学",
  "056": "网络安全"
};

export const metadata = {
  title: "PET/B1 英语词汇自测"
};

export default function B1Home() {
  const status = getVaultStatus();
  const latestPaper = papers[papers.length - 1];

  return (
    <main className="shell">
      <div className="topbar">
        <div className="brand">
          <h1>PET/B1 英语词汇自测</h1>
          <p>10 个词进入一篇短文，保留打印试卷、答案、模拟错题、教师讲解和在线答题。</p>
        </div>
        <div className="button-row">
          <Link className="button" href="/">
            返回主页
          </Link>
          <Link className="button primary" href={`/papers/${latestPaper.id}`}>
            打开最新卷
          </Link>
        </div>
      </div>

      <section className="stats" aria-label="PET vault status">
        <div className="stat">
          <strong>{status.currentPaperCount}</strong>
          <span>已录入卷子</span>
        </div>
        <div className="stat">
          <strong>{status.usedWordCount}</strong>
          <span>已记录单词</span>
        </div>
        <div className="stat">
          <strong>{status.targetPaperCount}</strong>
          <span>目标卷子容量</span>
        </div>
        <div className="stat">
          <strong>{status.remainingWordSlots}</strong>
          <span>剩余词位</span>
        </div>
      </section>

      <section className="paper-list">
        {papers.map((paper) => (
          <Link className="paper-card" href={`/papers/${paper.id}`} key={paper.id}>
            <h2>
              PET Paper {paper.id}: {paper.topic} / {topicZh[paper.id] ?? paper.topic}
            </h2>
            <p className="muted">
              {paper.version} | {paper.date} | {paper.words.length} words
            </p>
            <div className="chips">
              {paper.words.map((word) => (
                <span className="chip" key={word.word}>
                  {word.word}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
