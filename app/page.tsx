import Image from "next/image";
import styles from "./page.module.css";

const services = [
  {
    icon: "净",
    title: "舒缓净洗",
    description:
      "适合日常清洁，包含温和沐浴、吹干梳理、爪底清洁、基础耳眼护理。",
    price: "¥88 起",
    meta: "约 60-90 分钟",
  },
  {
    icon: "修",
    title: "精致造型",
    description:
      "根据品种、毛量和主人喜好设计造型，适合贵宾、比熊、雪纳瑞等犬种。",
    price: "¥198 起",
    meta: "约 2-3 小时",
  },
  {
    icon: "护",
    title: "皮毛养护",
    description:
      "针对换毛、干燥、打结和异味问题，提供深层滋养、开结和蓬松护理。",
    price: "¥128 起",
    meta: "按毛量评估",
  },
];

const steps = [
  {
    title: "到店评估",
    description:
      "检查毛结、皮肤、耳道和宠物情绪，确认适合的清洁方式。",
  },
  {
    title: "独立洗护",
    description:
      "一宠一浴间，工具分宠消毒，水温、风力和洗护用品按状态调整。",
  },
  {
    title: "护理反馈",
    description:
      "服务结束后提供护理建议，记录皮肤、毛发和指甲状态，方便下次追踪。",
  },
];

const packages = [
  {
    tag: "日常清洁",
    title: "轻松洗",
    amount: "¥88",
    featured: false,
    features: [
      "温和沐浴与吹干",
      "基础梳理与爪底清洁",
      "耳眼基础护理",
      "适合短毛或定期洗护宠物",
    ],
  },
  {
    tag: "人气推荐",
    title: "全套护理",
    amount: "¥168",
    featured: true,
    features: [
      "净洗、吹干、深度梳理",
      "修爪、剃脚底毛、清耳",
      "皮毛滋养护理",
      "服务后护理反馈卡",
    ],
  },
  {
    tag: "造型升级",
    title: "精修造型",
    amount: "¥258",
    featured: false,
    features: [
      "全套洗护基础服务",
      "美容师沟通造型方案",
      "全身修剪与细节整理",
      "适合长毛犬和造型犬种",
    ],
  },
];

const reviews = [
  {
    text: "我家狗狗很怕吹风，这次美容师一直慢慢安抚，回家没有躲起来，毛也特别蓬松。",
    person: "豆包主人 · 柯基",
  },
  {
    text: "猫咪第一次外出洗护，店里全程独立空间，结束后还告诉我耳朵和指甲情况，很细致。",
    person: "奶茶主人 · 布偶",
  },
  {
    text: "造型沟通很清楚，没有剪得太短。洗护区也看得见，等待的时候比较安心。",
    person: "皮皮主人 · 比熊",
  },
];

const environments = [
  {
    src: "/images/pet-store-reception.png",
    alt: "中国高端宠物洗护店接待与零售区",
    label: "接待零售区",
  },
  {
    src: "/images/pet-store-grooming-room.png",
    alt: "中国高端宠物洗护店透明洗护区",
    label: "透明洗护区",
  },
  {
    src: "/images/pet-store-drying-spa.png",
    alt: "中国高端宠物洗护店安静烘护护理区",
    label: "安静烘护区",
  },
];

export default function Home() {
  return (
    <>
      <header className={styles.topbar}>
        <nav className={styles.nav} aria-label="主导航">
          <a className={styles.brand} href="#top" aria-label="沐爪宠物洗护首页">
            <span className={styles.mark} aria-hidden="true" />
            <span>沐爪宠物洗护</span>
          </a>
          <div className={styles.navlinks}>
            <a href="#services">服务</a>
            <a href="#process">流程</a>
            <a href="#pricing">套餐</a>
            <a href="#reviews">口碑</a>
          </div>
          <a className={`${styles.btn} ${styles.btnPrimary}`} href="#booking">
            预约到店
          </a>
        </nav>
      </header>

      <main id="top" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <div className={styles.eyebrow}>
                一宠一浴间 · 低应激洗护 · 可视化服务
              </div>
              <h1>让每一次洗澡，都像一次温柔的小假期</h1>
              <p className={styles.heroCopy}>
                从基础清洁、皮毛养护到精修造型，沐爪使用独立消毒工具、恒温水浴和耐心安抚，照顾宠物的干净、舒适和好心情。
              </p>
              <div className={styles.heroActions}>
                <a className={`${styles.btn} ${styles.btnPrimary}`} href="#pricing">
                  查看套餐
                </a>
                <a className={`${styles.btn} ${styles.btnSecondary}`} href="#process">
                  了解流程
                </a>
              </div>
              <div className={styles.stats} aria-label="门店数据">
                <div className={styles.stat}>
                  <strong>4800+</strong>
                  <span>次洗护服务经验</span>
                </div>
                <div className={styles.stat}>
                  <strong>1:1</strong>
                  <span>专属美容师陪护</span>
                </div>
                <div className={styles.stat}>
                  <strong>30min</strong>
                  <span>前后清洁消毒</span>
                </div>
              </div>
            </div>

            <aside className={styles.bookingPanel} id="booking" aria-label="今日预约信息">
              <h2>今日可预约</h2>
              <p>
                建议提前 2 小时预约，大型犬和精修服务需预留更长时间。
              </p>
              <div className={styles.slots}>
                <div className={styles.slot}>
                  <strong>基础洗护</strong>
                  <span>14:30 / 17:00</span>
                </div>
                <div className={styles.slot}>
                  <strong>精致造型</strong>
                  <span>15:00 / 18:30</span>
                </div>
                <div className={styles.slot}>
                  <strong>猫咪护理</strong>
                  <span>16:00 / 19:00</span>
                </div>
              </div>
              <a className={`${styles.btn} ${styles.btnPrimary} ${styles.fullButton}`} href="tel:400-618-0828">
                电话预约 400-618-0828
              </a>
            </aside>
          </div>
        </section>

        <section className={styles.section} id="services">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>常用洗护服务</h2>
              <p>
                按宠物状态选择服务，美容师会先做皮肤、耳道、毛结和情绪评估，再确认洗护方案。
              </p>
            </div>
            <div className={styles.services}>
              {services.map((service) => (
                <article className={styles.service} key={service.title}>
                  <div>
                    <div className={styles.serviceIcon}>{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <div className={styles.price}>
                    {service.price}
                    <span>{service.meta}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.alt}`} id="process">
          <div className={`${styles.wrap} ${styles.process}`}>
            <div
              className={styles.processMedia}
              role="img"
              aria-label="美容师正在温柔照顾宠物"
            />
            <div>
              <div className={`${styles.sectionHead} ${styles.compactHead}`}>
                <h2>从进店到回家，都让你放心</h2>
              </div>
              <div className={styles.steps}>
                {steps.map((step, index) => (
                  <article className={styles.step} key={step.title}>
                    <div className={styles.stepNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>店内环境</h2>
              <p>
                明亮、干净、可视化的洗护空间，减少等待焦虑，也方便主人了解服务过程。
              </p>
            </div>
            <div className={styles.environmentCarousel} aria-label="门店环境轮播图">
              <div className={styles.environmentTrack}>
                {environments.map((environment) => (
                  <figure className={styles.environmentSlide} key={environment.src}>
                    <Image
                      src={environment.src}
                      alt={environment.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 1160px"
                    />
                    <figcaption className={styles.environmentLabel}>
                      {environment.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.alt}`} id="pricing">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>透明套餐</h2>
              <p>
                价格会根据体型、毛量、毛结程度调整，到店评估后再确认，不临时加项。
              </p>
            </div>
            <div className={styles.pricing}>
              {packages.map((item) => (
                <article
                  className={`${styles.package} ${item.featured ? styles.featured : ""}`}
                  key={item.title}
                >
                  <span className={styles.tag}>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <div className={styles.amount}>
                    {item.amount} <small>起</small>
                  </div>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a
                    className={`${styles.btn} ${
                      item.featured ? styles.btnPrimary : styles.btnSecondary
                    }`}
                    href="tel:400-618-0828"
                  >
                    预约此套餐
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="reviews">
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <h2>主人们的反馈</h2>
              <p>
                我们更在意宠物在店里的状态，也在意主人接回它们时的第一眼。
              </p>
            </div>
            <div className={styles.reviews}>
              {reviews.map((review) => (
                <article className={styles.review} key={review.person}>
                  <div className={styles.stars}>★★★★★</div>
                  <p>{review.text}</p>
                  <div className={styles.person}>
                    <span className={styles.avatar} />
                    <span>{review.person}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.ctaGrid}>
            <div>
              <h2>给它约一次舒服的洗护</h2>
              <p>
                营业时间 10:00-20:30，地址：城市花园路 18 号 1F。到店前可电话确认空位和宠物体型报价。
              </p>
            </div>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href="tel:400-618-0828">
              立即预约
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 沐爪宠物洗护</span>
          <span>电话 400-618-0828 · 城市花园路 18 号 1F</span>
        </div>
      </footer>
    </>
  );
}
