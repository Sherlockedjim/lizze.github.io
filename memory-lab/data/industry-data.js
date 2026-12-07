window.INDUSTRY_DATA = {
  "as_of": "2026-12-03",
  "revision": "industry-data-1",
  "sources": [
    {
      "id": "MK01",
      "publisher": "TrendForce",
      "title": "Global DRAM Industry Revenue Rises 24.5% QoQ in 3Q26",
      "url": "https://www.trendforce.com/presscenter/news/20261201-13333.html",
      "locator": "原文附表：3Q26 Revenue Ranking of Global DRAM Suppliers",
      "published_at": "2026-12-01",
      "evidence": "表头单位为US$ million；全球合计192,613百万美元，即192.613十亿美元；不得把百万美元再误当亿美元。; 原表报告份额合计99.9%，源于四舍五入；保留原值，不强制归一。; 力积电行只计自营消费DRAM，不含代工收入。; 同一公司DRAM与HBM数据不应相加：HBM本身属于DRAM。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "MK02",
      "publisher": "TrendForce",
      "title": "Global Top Five NAND Flash Suppliers’ Combined Revenue Rose by 25.2% QoQ in 3Q26",
      "url": "https://www.trendforce.com/presscenter/news/20261202-13336.html",
      "locator": "原文附表：3Q26 Rankings of the Top Five NAND Flash Suppliers",
      "published_at": "2026-12-02",
      "evidence": "前五收入86,251.9百万美元，前五全球份额合计86.1%；这份收入合计不是全球市场总收入。; 其他13.9%仅为100%-前五86.1%的算术余项，不可全部归给未上市的长江存储。; 原表只排名公开上市的前五供应商。SK海力士集团包含Solidigm，不能另外叠加Solidigm份额。; 不同研究机构口径不能拼成同一张100%市场图。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "MK03",
      "publisher": "Counterpoint Research",
      "title": "Q3 2026 NAND Revenue Jumps 23% to a Record on Just 6% Bit Growth",
      "url": "https://counterpointresearch.com/en/insights/nand-revenue-jumps-23-percent-to-a-record-on-just-6-percent-bit-growth-samsung-leads",
      "locator": "Q3 2026 NAND Shipment Market Share (GB) 图",
      "published_at": "2026-12-01",
      "evidence": "GB/位元出货口径，和TrendForce的收入份额分母不同，不能相加或当成同一系列。; 图中六家份额合计101%，为公开整数舍入；不调成100%，不造负的其他项。; 三星位元份额24%而同篇正文收入份额28%；长江存储位元16%、收入13%，说明产品组合/每位元售价会改变收入排名。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "MK04",
      "publisher": "Counterpoint Research",
      "title": "Global DRAM and HBM Market Share: Quarterly",
      "url": "https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share",
      "locator": "Global HBM Market Share by Revenue 表（Q2 2025至Q2 2026）",
      "published_at": "2026-09-02",
      "evidence": "合计101%，发布方明确提示四舍五入可能不等于100%；保留原值，宜用独立条形图。; 这是2026Q2实绩期研究估计，不是2026全年预测，也不伪装成2026Q3数据。; 截至本次公开核对，最新完整HBM百分比表仍为2026Q2；2026Q3 DRAM文章的HBM定性讨论不提供三家完整比例。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "MK05",
      "publisher": "华邦电子投资者简报；原始统计Omdia",
      "title": "2Q26 Investor Conference",
      "url": "https://www.winbond.com/export/sites/winbond/about-winbond/investor/investor-conference/2Q26-investor-conference_EN_Final.pdf",
      "locator": "PDF第25页：2025 Flash Market Share；NOR图来源Omdia Mobile and Embedded Memory Market Tracker – 1Q26",
      "published_at": "2026-08-06",
      "evidence": "企业官方IR引用Omdia的2025年度统计；不是2026Q3市场份额。; 3Q26简报已于2026-11-03发布，但未重复年度份额图，不因此把2025图改标2026。; 华邦收购英飞凌NOR/F-RAM业务在3Q26简报中预计2H27交割且待审批；这里保留两家独立份额。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "MK07",
      "publisher": "TrendForce",
      "title": "Higher Prices and Shipments Drive Top Five Enterprise SSD Vendors’ Revenue to Nearly US$37.59 Billion in 2Q26",
      "url": "https://www.trendforce.com/presscenter/news/20260901-13210.html",
      "locator": "原文附表：Top Five Enterprise SSD Brands by Revenue in 2Q26",
      "published_at": "2026-09-01",
      "evidence": "前五合计收入37,588.6百万美元，占全球91.9%；其他8.1%为算术余项。; 不得用前五合计收入归一再称全球份额。; 2026Q3报告已于2026-11-26发布，但公开页只给排名/定性内容，完整百分比和收入表未公开；此处保留最新可公开逐项核对的2Q26表。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "MK08",
      "publisher": "TrendForce",
      "title": "DRAM Module Revenue Surges 59% YoY in 2025",
      "url": "https://www.trendforce.com/presscenter/news/20260922-13249.html",
      "locator": "原文附表：2025 Global Revenue Ranking of DRAM Module Makers",
      "published_at": "2026-09-22",
      "evidence": "第三方DRAM模组市场，不是DRAM存储晶圆/芯片原厂份额。; 排名含品牌与白牌业务；份额由TrendForce估计。; 表列份额合计100.2%，为舍入，不重算原值。; 单家营收表头US$M与图注$100 million互相矛盾；正文只确认全球约21.2B。为避免传播单位误读，此数据集不录单家收入，仅用公开份额。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "FM01",
      "title": "Samsung 3Q2026 Earnings Presentation",
      "url": "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_3Q_conference_eng.pdf",
      "published_at": "2026-10-29",
      "locator": "PDF第6、7、12、13页",
      "evidence": "3Q26 consolidated: revenue 195.3, cost of sales 60.0, gross profit 135.3, gross margin 69.3%; KRW trillion. DS: sales147.1, OP106.5, operating margin72%; Memory sales140.7. 这些为3Q26实绩，表中另列2Q26/3Q25。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Samsung"
    },
    {
      "id": "FM02",
      "title": "SK hynix Q3 2026 consolidated interim statements (SEC Form 6-K)",
      "url": "https://www.sec.gov/Archives/edgar/data/2120882/000119312526461909/d166755d6k.htm",
      "published_at": null,
      "locator": "Consolidated Statements of Comprehensive Income；Note4 Operating Segment",
      "evidence": "三个月截至2026-09-30，KRW million：revenue104615483，gross profit89652936；集团只有一个半导体报告分部。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publication_note": "正文标题为FOR THE MONTH OF NOVEMBER 2026，具体提交日暂未从索引核实；在2026-12-03读取到该文件。",
      "publisher": "SK"
    },
    {
      "id": "FM03",
      "title": "SK hynix Announces 3Q26 Financial Results",
      "url": "https://news.skhynix.com/en/q3-2026-business-results/",
      "published_at": "2026-10-28",
      "locator": "开头业绩摘要",
      "evidence": "集团季度revenue104.6155、operating profit83.3338万亿KRW；营业利润率80%为四舍五入，不能作毛利率。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "SK"
    },
    {
      "id": "FM04",
      "title": "Micron FY2026 Q4 and full-year results",
      "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/",
      "published_at": "2026-09-30",
      "locator": "Quarterly Financial Results；Quarterly Business Unit Financial Results",
      "evidence": "FY26Q4截至2026-09-03，USD million：revenue54229、GAAP GP47047、GAAP GM86.8%、non-GAAP GM87.0%。CMBU revenue16283/GM83%/OM76%；CDBU18002/90%/85%；MCBU13114/90%/88%；AEBU6824/84%/79%。实绩区位于Business Outlook之前。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Micron"
    },
    {
      "id": "FM05",
      "title": "Micron FY2026 Form 10-K",
      "url": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm",
      "published_at": null,
      "locator": "Note20 Segment and Other Information，报告印刷页92—93",
      "evidence": "4事业部按客户/应用划分；CMBU包含大型云客户内存与全部数据中心HBM，CDBU同时含存储与内存；未分摊项目主要是股权激励。不能把CMBU毛利率直接称为HBM毛利率。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Micron"
    },
    {
      "id": "FM06",
      "title": "Kioxia financial results for six months ended September 30 2026",
      "url": "https://ssl4.eir-parts.net/doc/285A/tdnet/2902678/00.pdf",
      "published_at": "2026-10-30",
      "locator": "PDF第15页（三个月July1–Sep30），第19页单报告分部说明",
      "evidence": "JPY million：quarter revenue2480035，cost426872，GP2053163；IFRS实际；Memory为一个报告分部，应用收入拆分不代表应用毛利率。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Kioxia"
    },
    {
      "id": "FM07",
      "title": "Sandisk fiscal first-quarter 2027 results",
      "url": "https://www.sandisk.com/company/newsroom/press-releases/2026/2026-10-29-sandisk-reports-fiscal-first-quarter-2027-financial-results",
      "published_at": "2026-10-29",
      "locator": "Q1 2027 financial results；End Market Summary；GAAP income statement",
      "evidence": "截至2026-10-02的FY27Q1，USD million：revenue11031，GAAP GP9378，GAAP GM85.0%、non-GAAP85.1%。Datacenter revenue4802、Edge5832、Consumer397；该发布表未披露这些终端业务各自毛利率。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Sandisk"
    },
    {
      "id": "FM08",
      "title": "Winbond 3Q26 Investor Conference",
      "url": "https://www.winbond.com/export/sites/winbond/about-winbond/investor/investor-conference/3Q26-investor-conference_EN_Final.pdf",
      "published_at": "2026-11-03",
      "locator": "PDF第5、7、8页",
      "evidence": "TWD million：consolidated revenue82331、GP58101、GM70.6%。Memory revenue74284、GP54872、GM73.9%、OM59.8%；Logic IC revenue7593、GM约37%（图表整数）。Memory收入中CMS64%、Flash36%，这两个百分比是收入构成，不是毛利率。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Winbond"
    },
    {
      "id": "FM09",
      "title": "Macronix 3Q2026 reviewed financial results",
      "url": "https://www.macronix.com/Lists/QuarterlyResults/Attachments/662/2026q3_release_en.pdf",
      "published_at": "2026-10-27",
      "locator": "PDF第1页财务摘要",
      "evidence": "Q3 ended2026-09-30；TIFRS consolidated；TWD million：sales24237、GP17086、GM70.5%、OP12932、OM53.4%。不把全公司GM当NOR单线GM。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "Macronix"
    },
    {
      "id": "FM10",
      "title": "GigaDevice 2026 Third Quarterly Report (HKEX)",
      "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1029/2026102900756.pdf",
      "published_at": "2026-10-29",
      "locator": "PDF第3页本季收入；第15页年初至9月合并损益",
      "evidence": "CNY yuan：Q3 revenue8731610944.35；9M revenue20297371376.50；9M营业成本6855493449.93（不是总营业成本9608179622.42）。本季成本需减去H1实际成本，不能把9M成本当本季成本。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "GigaDevice"
    },
    {
      "id": "FM11",
      "title": "GigaDevice 2026 Interim Report",
      "url": "https://static.cninfo.com.cn/finalpage/2026-08-19/1225480384.PDF",
      "published_at": "2026-08-19",
      "locator": "PDF第134页，附注61营业收入和成本分解",
      "evidence": "H1 CNY：revenue11565760432.15、cost4264243719.27。存储收入9827480589.64/成本3186960655.16；MCU1429762296.93/879515137.48；传感100250611.33/80605934.03；模拟190640846.62/113432093.44。这是2026H1，不能标成Q3。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "GigaDevice"
    },
    {
      "id": "FM12",
      "title": "长鑫科技2026年第三季度报告",
      "url": "https://dataclouds.cninfo.com.cn/shgonggao/hsomarket/2026/20261030/66ee62a54f4c4f43b245acb1e1d6f001.PDF",
      "published_at": "2026-10-30",
      "locator": "PDF第1—2页主要财务数据与说明",
      "evidence": "证券代码688825；Q3 revenue118714029752.18元，第三季度毛利率约89.53%；本报告为未经审计实绩，不能继续表述为尚无公开财务。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "长鑫科技2026年第三季度报告"
    },
    {
      "id": "FM13",
      "title": "长江存储控股科创板IPO项目（上交所）",
      "url": "https://star.sse.com.cn/listing/renewal/ipo/index_listing_detail.shtml?auditId=2251",
      "published_at": "2026-09-03",
      "locator": "项目基本信息与信息披露",
      "evidence": "2026-08-21受理，页面更新2026-09-03为已问询，列示申报招股书。财务PDF尚在核对，不能因尚未上市就断言无公开财务。",
      "checked_at": "2026-12-03",
      "primary": true,
      "publisher": "长江存储控股科创板IPO项目（上交所）"
    },
    {
      "id": "FM14",
      "title": "长鑫科技2026年半年度报告",
      "url": "https://static.cninfo.com.cn/finalpage/2026-08-29/1225529543.PDF",
      "published_at": "2026-08-29",
      "checked_at": "2026-12-03",
      "primary": true,
      "locator": "PDF第66页合并损益；第143—144页附注62收入成本分解",
      "evidence": "H1 CNY yuan：revenue150310076758.00，cost22934480656.80。DDR revenue69471819759.21/cost8091415641.79；LPDDR78191165316.44/13602386587.64；其他2647091682.35/1240678427.37。单线GM可由收入成本计算，但属于半年而非Q3。",
      "publisher": "长鑫科技2026年半年度报告"
    },
    {
      "id": "FM15",
      "title": "长江存储控股科创板IPO招股说明书（申报稿）",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202608/002251_20260821_7075.pdf",
      "published_at": "2026-08-21",
      "checked_at": "2026-12-03",
      "primary": true,
      "locator": "PDF第24页概览；第160页分产品营收；第167页综合毛利；第169页产品毛利率",
      "evidence": "最新该稿财务报告期2026Q1（不是2026Q3）。单位万元：集团营收4704231.49、GP3611597.76、GM76.77%；NAND营收4523775.73/GP3561755.11/GM78.73%。NAND内存储芯片GM84.23%、智能终端73.26%、SSD70.29%；是长存控股合并，不应称YMTC科技单体。",
      "publisher": "长江存储控股科创板IPO招股说明书（申报稿）"
    },
    {
      "id": "chain_simo_q326",
      "publisher": "Silicon Motion IR",
      "title": "Quarter ended September 30, 2026 results",
      "url": "https://ir.siliconmotion.com/news-releases/news-release-details/silicon-motion-announces-results-quarterly-period-ended",
      "published_at": "2026-10-29",
      "checked_at": "2026-12-03",
      "locator": "Financial Highlights; Key Financial Results",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_phison_q326",
      "publisher": "Phison IR",
      "title": "3Q26 consolidated results announcement",
      "url": "https://www.phison.com/wp-content/uploads/2026/11/20261106_PHISON-8299_3Q26-Consolidated-Financial-Report-Announcement_Eng_Official.pdf",
      "published_at": "2026-11-06",
      "checked_at": "2026-12-03",
      "locator": "PDF第1页：TIFRS measures; gross profit and gross margin",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_asml_q326",
      "publisher": "ASML IR",
      "title": "Q3 2026 results",
      "url": "https://investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026",
      "published_at": "2026-10-14",
      "checked_at": "2026-12-03",
      "locator": "Q2/Q3 key figures table; US GAAP statements",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_amat_q426",
      "publisher": "Applied Materials IR",
      "title": "Fourth quarter and FY2026 results",
      "url": "https://www.appliedmaterials.com/us/en/newsroom/press-releases/111226-applied-materials-announces-fourth-qtr-fiscal-year-end-2026-results.html",
      "published_at": "2026-11-12",
      "checked_at": "2026-12-03",
      "locator": "Fourth Quarter Results; Reportable Segment Information",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_lam_sep26",
      "publisher": "Lam Research IR",
      "title": "Quarter ended September 27, 2026 results",
      "url": "https://newsroom.lamresearch.com/2026-10-21-Lam-Research-Corporation-Reports-Financial-Results-for-the-Quarter-Ended-September-27,-2026",
      "published_at": "2026-10-21",
      "checked_at": "2026-12-03",
      "locator": "GAAP key financial data; condensed statements of operations",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_tel_q227",
      "publisher": "Tokyo Electron IR",
      "title": "FY2027 Q2 financial presentation",
      "url": "https://www.tel.com/ir/irta3a00000006g5-att/fy27q2presentations-e2.pdf",
      "published_at": "2026-10-30",
      "checked_at": "2026-12-03",
      "locator": "PDF第4页 Financial Summary (Quarterly)",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_kla_q127",
      "publisher": "KLA IR/SEC filing",
      "title": "FY2027 first quarter results",
      "url": "https://ir.kla.com/sec-filings/all-sec-filings/content/0000319201-26-000032/exhibit991earningsrelease0.htm",
      "published_at": "2026-10-28",
      "checked_at": "2026-12-03",
      "locator": "Condensed Consolidated Statements of Operations：Revenue and cost of revenues",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_shinetsu_h127",
      "publisher": "Shin-Etsu official interim securities report",
      "title": "FY2027 first-half statutory report",
      "url": "https://www.shinetsu.co.jp/wp-content/uploads/2026/11/hankihoukoku_150.pdf",
      "published_at": "2026-11-13",
      "checked_at": "2026-12-03",
      "locator": "PDF第22页（印刷页19）：中間連結損益計算書",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_entg_q326",
      "publisher": "Entegris IR",
      "title": "Q3 2026 results",
      "url": "https://investor.entegris.com/news/news-details/2026/Entegris-Reports-Results-for-Third-Quarter-of-2026/default.aspx",
      "published_at": "2026-10-29",
      "checked_at": "2026-12-03",
      "locator": "Quarterly Financial Results Summary; GAAP gross-profit reconciliation",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_tsmc_q326",
      "publisher": "TSMC IR",
      "title": "2026Q3 quarterly results",
      "url": "https://investor.tsmc.com/english/quarterly-results/2026/q3",
      "published_at": "2026-10-15",
      "checked_at": "2026-12-03",
      "locator": "Results table：3Q26 actual results",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_ase_q326",
      "publisher": "ASEH SEC 6-K",
      "title": "ASEH third-quarter 2026 financial results",
      "url": "https://www.sec.gov/Archives/edgar/data/1122411/000095010326016324/dp255760_6k.htm",
      "published_at": "2026-10-29",
      "checked_at": "2026-12-03",
      "locator": "3Q26 Highlights—Consolidated, ATM and EMS；分部表",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_amkor_q326",
      "publisher": "Amkor IR",
      "title": "Third-quarter 2026 results",
      "url": "https://ir.amkor.com/static-files/f3bab1a5-97b1-42fe-a1d8-c2f293d2cef2",
      "published_at": "2026-10-26",
      "checked_at": "2026-12-03",
      "locator": "PDF第1页 Financial Results table",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_longsys_q326",
      "publisher": "深圳证券交易所公司披露",
      "title": "江波龙2026年第三季度报告",
      "url": "https://disc.static.szse.cn/disc/disk03/finalpage/2026-10-30/fbfb8f2d-4384-4499-a1f5-393456dc867b.PDF",
      "published_at": "2026-10-30",
      "checked_at": "2026-12-03",
      "locator": "第2页营收；第10页合并年初到报告期末利润表",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_longsys_h126",
      "publisher": "深圳证券交易所公司披露",
      "title": "江波龙2026年半年度报告",
      "url": "https://disc.static.szse.cn/download/disc/disk03/finalpage/2026-08-11/35b248b6-6b97-4fe1-92f5-15a610d4e19c.PDF",
      "published_at": "2026-08-11",
      "checked_at": "2026-12-03",
      "locator": "第27—28页主营业务；第145页收入成本",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_maxio_q326",
      "publisher": "巨潮资讯公司披露",
      "title": "联芸科技2026年第三季度报告",
      "url": "https://static.cninfo.com.cn/finalpage/2026-10-30/1225645410.PDF",
      "published_at": "2026-10-30",
      "checked_at": "2026-12-03",
      "locator": "第1页单季营收；第9页合并利润表",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_maxio_h126",
      "publisher": "巨潮资讯公司披露",
      "title": "联芸科技2026年半年度报告",
      "url": "https://static.cninfo.com.cn/finalpage/2026-08-26/1225506343.PDF",
      "published_at": "2026-08-26",
      "checked_at": "2026-12-03",
      "locator": "第35页合并营收成本；第148页合并分产品收入成本；第187页为母公司表，排除",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_kingston_profile",
      "publisher": "Kingston official sustainability disclosure",
      "title": "Kingston 2025 GRI index",
      "url": "https://media.kingston.com/kingston/company/pdf/2025_Kingston_GRI.pdf",
      "published_at": null,
      "checked_at": "2026-12-03",
      "locator": "第46页 GRI 2-1组织法律形式",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_issi_parent",
      "publisher": "巨潮资讯公司披露",
      "title": "北京君正2026年半年度报告",
      "url": "https://static.cninfo.com.cn/finalpage/2026-08-29/1225524759.PDF",
      "published_at": "2026-08-29",
      "checked_at": "2026-12-03",
      "locator": "母公司财报仅作股权与业务范围核对，不当作ISSI独立报表",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_infineon_q426",
      "publisher": "Infineon official financial release",
      "title": "FY2026Q4 results",
      "url": "https://www.infineon.com/assets/row/public/documents/corporate/press/2026/infpr202611-025e.pdf",
      "published_at": "2026-11-10",
      "checked_at": "2026-12-03",
      "locator": "PDF第2页已报告及调整后毛利率；第8页IFRS合并利润表；第12页毛利调节",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_biwin_h126",
      "publisher": "巨潮资讯公司披露",
      "title": "佰维存储2026年半年度报告",
      "url": "https://static.cninfo.com.cn/finalpage/2026-08-25/1225497235.PDF",
      "published_at": "2026-08-25",
      "checked_at": "2026-12-03",
      "locator": "第51页合并收入成本；第218页合并营业收入营业成本分解（不要用第276页母公司表）",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "chain_biwin_q326",
      "publisher": "巨潮资讯公司披露",
      "title": "佰维存储2026年第三季度报告",
      "url": "https://static.cninfo.com.cn/finalpage/2026-10-29/1225638424.PDF",
      "published_at": "2026-10-29",
      "checked_at": "2026-12-03",
      "locator": "第11页合并2026年1—9月利润表；单季营收可由累计营收减半年营收核对",
      "kind": "primary_financial_disclosure"
    },
    {
      "id": "FNANYA",
      "publisher": "南亚科技IR",
      "title": "Nanya Technology 3Q2026 Financial Results",
      "url": "https://www.nanya.com/Content/InvestorCalendar/6729_20261012_Press%20Release_NTC%203Q26%20Financial%20Report.pdf",
      "published_at": "2026-10-12",
      "locator": "PDF第2页：Q3 2026 Consolidated Income Statement",
      "evidence": "单位百万新台币；Q3收入133649、毛利114482、毛利率85.7%、营业利润106894、营业利润率80.0%；Q2毛利率79.5%、Q3 2025毛利率18.5%。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "AV01",
      "title": "通路SSD模组公开摘要",
      "publisher": "TrendForce",
      "url": "https://www.trendforce.com/research/download/RP261127HI",
      "published_at": "2026-11-27",
      "locator": "公开研究摘要（完整统计表未公开）",
      "evidence": "公开摘要可核对前五排名，完整百分比表需购买/权限，公开预览为锁定占位图。；不把历史2024的Kingston36%误写成2025最新比例。；通路模组市场不等于全球全部客户端SSD/OEM SSD市场。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "AV02",
      "title": "企业级SSD公开摘要",
      "publisher": "TrendForce",
      "url": "https://www.trendforce.com/research/download/RP261126YZ",
      "published_at": "2026-11-26",
      "locator": "公开研究摘要（完整统计表未公开）",
      "evidence": "公开页确认Samsung第一、SK集团第二，Micron份额提升；完整表未公开。；不依据前两名和定性描述猜后三名百分比。",
      "checked_at": "2026-12-03"
    },
    {
      "id": "AC031",
      "title": "全球SSD主控公司自述",
      "publisher": "phison",
      "url": "https://www.phison.com/phison-launches-purpose-built-storage-solutions-for-new-space-economy/",
      "published_at": "2026-11-17",
      "locator": "公司发布/投资者简报",
      "evidence": "超过20%；企业自述；未列统计期间和独立研究分母",
      "checked_at": "2026-12-03"
    },
    {
      "id": "AC032",
      "title": "客户端SSD主控公司自述",
      "publisher": "siliconmotion",
      "url": "https://ir.siliconmotion.com/static-files/9dad538c-a485-4869-8db7-3a9e7583c62b",
      "published_at": "2026-10",
      "locator": "公司发布/投资者简报",
      "evidence": "全球领先供应商（未给完整份额百分比）；3Q26公司Fact Sheet；不将更旧30+%资料冒充当季实际份额",
      "checked_at": "2026-12-03"
    },
    {
      "id": "FSEC",
      "publisher": "美国SEC投资者教育",
      "title": "Beginners’ Guide to Financial Statements",
      "url": "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements",
      "published_at": null,
      "locator": "Income Statements 与 Operating Margin",
      "evidence": "从净收入扣除销货成本得到毛利，再扣除营业费用得到营业利润；营业利润率=营业利润/净收入。",
      "checked_at": "2026-12-03"
    }
  ],
  "markets": [
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "dram-revenue-2026q3",
      "title": "DRAM：全球收入份额",
      "market": "DRAM",
      "period": "2026Q3",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "samsung",
          "share_pct": 37.8,
          "previous_share_pct": 39.4,
          "revenue_usd_million": 72800,
          "label": "三星电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "skhynix",
          "share_pct": 28.7,
          "previous_share_pct": 24.9,
          "revenue_usd_million": 55339,
          "label": "SK 海力士",
          "others": false,
          "note": ""
        },
        {
          "company_id": "micron",
          "share_pct": 20.6,
          "previous_share_pct": 23.3,
          "revenue_usd_million": 39750,
          "label": "美光",
          "others": false,
          "note": ""
        },
        {
          "company_id": "cxmt",
          "share_pct": 9.1,
          "previous_share_pct": 9.5,
          "revenue_usd_million": 17611,
          "label": "长鑫存储",
          "others": false,
          "note": ""
        },
        {
          "company_id": "nanya",
          "share_pct": 2.2,
          "previous_share_pct": 1.7,
          "revenue_usd_million": 4177,
          "company_slug": "nanya",
          "label": "南亚科技",
          "others": false,
          "note": ""
        },
        {
          "company_id": "winbond",
          "share_pct": 0.8,
          "previous_share_pct": 0.6,
          "revenue_usd_million": 1486,
          "label": "华邦电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 0.1,
          "previous_share_pct": 0.07,
          "revenue_usd_million": 200,
          "company_slug": "psmc",
          "label": "力积电（自营DRAM）",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 0.6,
          "previous_share_pct": 0.5,
          "revenue_usd_million": 1249,
          "company_slug": "others",
          "label": "其他",
          "others": true,
          "note": ""
        }
      ],
      "share_total_pct": 99.9,
      "notes": [
        "表头单位为US$ million；全球合计192,613百万美元，即192.613十亿美元；不得把百万美元再误当亿美元。",
        "原表报告份额合计99.9%，源于四舍五入；保留原值，不强制归一。",
        "力积电行只计自营消费DRAM，不含代工收入。",
        "同一公司DRAM与HBM数据不应相加：HBM本身属于DRAM。"
      ],
      "previous_period": "2026Q2",
      "denominator": "全球DRAM供应商收入",
      "coverage": "full_market",
      "total_revenue_usd_million": 192613,
      "previous_total_revenue_usd_million": 154726,
      "source_ids": [
        "MK01"
      ],
      "published_at": "2026-12-01",
      "metric_label": "收入份额",
      "status_label": "研究机构估计（实际报告期）"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "nand-revenue-2026q3",
      "title": "NAND：全球收入份额",
      "market": "NAND Flash",
      "period": "2026Q3",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "samsung",
          "share_pct": 27.9,
          "previous_share_pct": 28.8,
          "revenue_usd_million": 28000,
          "label": "三星电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "skhynix",
          "share_pct": 17.7,
          "previous_share_pct": 17.8,
          "revenue_usd_million": 17708.9,
          "label": "SK 海力士集团（含Solidigm）",
          "others": false,
          "note": ""
        },
        {
          "company_id": "kioxia",
          "share_pct": 15.0,
          "previous_share_pct": 13.4,
          "revenue_usd_million": 15012,
          "label": "铠侠",
          "others": false,
          "note": ""
        },
        {
          "company_id": "micron",
          "share_pct": 14.5,
          "previous_share_pct": 14.8,
          "revenue_usd_million": 14500,
          "label": "美光",
          "others": false,
          "note": ""
        },
        {
          "company_id": "sandisk",
          "share_pct": 11.0,
          "previous_share_pct": 11.2,
          "revenue_usd_million": 11031,
          "label": "闪迪",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 13.9,
          "previous_share_pct": 13.9,
          "company_slug": "others",
          "derived": true,
          "formula": "100 - 86.1",
          "label": "其他／未列厂商",
          "others": true,
          "note": ""
        }
      ],
      "share_total_pct": 100.0,
      "notes": [
        "前五收入86,251.9百万美元，前五全球份额合计86.1%；这份收入合计不是全球市场总收入。",
        "其他13.9%仅为100%-前五86.1%的算术余项，不可全部归给未上市的长江存储。",
        "原表只排名公开上市的前五供应商。SK海力士集团包含Solidigm，不能另外叠加Solidigm份额。",
        "不同研究机构口径不能拼成同一张100%市场图。"
      ],
      "previous_period": "2026Q2",
      "denominator": "全球NAND收入（原表前五份额分母）",
      "coverage": "top5_plus_arithmetic_residual",
      "covered_revenue_usd_million": 86251.9,
      "covered_share_pct": 86.1,
      "total_revenue_usd_million": null,
      "source_ids": [
        "MK02"
      ],
      "published_at": "2026-12-02",
      "metric_label": "收入份额",
      "status_label": "研究机构估计（实际报告期）"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "nand-bits-2026q3",
      "title": "NAND：位元出货份额",
      "market": "NAND Flash",
      "period": "2026Q3",
      "metric": "bit_shipments",
      "rows": [
        {
          "company_id": "samsung",
          "share_pct": 24,
          "previous_share_pct": 27,
          "label": "三星电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "skhynix",
          "share_pct": 21,
          "previous_share_pct": 21,
          "label": "SK 海力士",
          "others": false,
          "note": ""
        },
        {
          "company_id": "ymtc",
          "share_pct": 16,
          "previous_share_pct": 12,
          "label": "长江存储",
          "others": false,
          "note": ""
        },
        {
          "company_id": "kioxia",
          "share_pct": 15,
          "previous_share_pct": 16,
          "label": "铠侠",
          "others": false,
          "note": ""
        },
        {
          "company_id": "micron",
          "share_pct": 13,
          "previous_share_pct": 12,
          "label": "美光",
          "others": false,
          "note": ""
        },
        {
          "company_id": "sandisk",
          "share_pct": 12,
          "previous_share_pct": 12,
          "label": "闪迪",
          "others": false,
          "note": ""
        }
      ],
      "share_total_pct": 101,
      "notes": [
        "GB/位元出货口径，和TrendForce的收入份额分母不同，不能相加或当成同一系列。",
        "图中六家份额合计101%，为公开整数舍入；不调成100%，不造负的其他项。",
        "三星位元份额24%而同篇正文收入份额28%；长江存储位元16%、收入13%，说明产品组合/每位元售价会改变收入排名。"
      ],
      "previous_period": "2025Q3",
      "denominator": "全球NAND位元出货（图以GB表示）",
      "coverage": "reported_six_vendors_rounded",
      "rounding_note": "公开图合计101%，保留原值。",
      "individual_revenue_comparisons": [
        {
          "company_id": "samsung",
          "revenue_share_pct": 28,
          "bit_share_pct": 24
        },
        {
          "company_id": "skhynix",
          "revenue_share_pct": 19,
          "bit_share_pct": 21
        },
        {
          "company_id": "ymtc",
          "revenue_share_pct": 13,
          "bit_share_pct": 16
        },
        {
          "company_id": "kioxia",
          "revenue_share_pct": 15,
          "bit_share_pct": 15
        }
      ],
      "source_ids": [
        "MK03"
      ],
      "published_at": "2026-12-01",
      "metric_label": "位元出货份额",
      "status_label": "研究机构估计（实际报告期）"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "hbm-revenue-2026q2",
      "title": "HBM：全球收入份额",
      "market": "HBM",
      "period": "2026Q2",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "skhynix",
          "share_pct": 50,
          "previous_share_pct": 58,
          "label": "SK 海力士",
          "others": false,
          "note": ""
        },
        {
          "company_id": "samsung",
          "share_pct": 33,
          "previous_share_pct": 21,
          "label": "三星电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "micron",
          "share_pct": 18,
          "previous_share_pct": 21,
          "label": "美光",
          "others": false,
          "note": ""
        }
      ],
      "share_total_pct": 101,
      "notes": [
        "合计101%，发布方明确提示四舍五入可能不等于100%；保留原值，宜用独立条形图。",
        "这是2026Q2实绩期研究估计，不是2026全年预测，也不伪装成2026Q3数据。",
        "截至本次公开核对，最新完整HBM百分比表仍为2026Q2；2026Q3 DRAM文章的HBM定性讨论不提供三家完整比例。"
      ],
      "previous_period": "2026Q1",
      "denominator": "全球HBM收入",
      "coverage": "three_vendors_rounded",
      "rounding_note": "发布方标注舍入，50+33+18=101。",
      "history": [
        {
          "period": "2025Q2",
          "skhynix": 64,
          "samsung": 15,
          "micron": 21
        },
        {
          "period": "2025Q3",
          "skhynix": 56,
          "samsung": 23,
          "micron": 21
        },
        {
          "period": "2025Q4",
          "skhynix": 57,
          "samsung": 22,
          "micron": 21
        },
        {
          "period": "2026Q1",
          "skhynix": 58,
          "samsung": 21,
          "micron": 21
        },
        {
          "period": "2026Q2",
          "skhynix": 50,
          "samsung": 33,
          "micron": 18
        }
      ],
      "source_ids": [
        "MK04"
      ],
      "published_at": "2026-09-02",
      "metric_label": "收入份额",
      "status_label": "研究机构估计（实际报告期）"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "nor-revenue-2025",
      "title": "NOR Flash：全球收入份额",
      "market": "NOR Flash",
      "period": "2025全年",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "winbond",
          "share_pct": 23,
          "label": "华邦电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "gigadevice",
          "share_pct": 17,
          "label": "兆易创新",
          "others": false,
          "note": ""
        },
        {
          "company_id": "macronix",
          "share_pct": 17,
          "label": "旺宏电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "infineon",
          "share_pct": 11,
          "label": "英飞凌",
          "others": false,
          "note": ""
        },
        {
          "company_id": "micron",
          "share_pct": 9,
          "label": "美光",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 7,
          "company_slug": "puya",
          "label": "普冉",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 16,
          "company_slug": "others",
          "label": "其他",
          "others": true,
          "note": ""
        }
      ],
      "share_total_pct": 100,
      "notes": [
        "企业官方IR引用Omdia的2025年度统计；不是2026Q3市场份额。",
        "3Q26简报已于2026-11-03发布，但未重复年度份额图，不因此把2025图改标2026。",
        "华邦收购英飞凌NOR/F-RAM业务在3Q26简报中预计2H27交割且待审批；这里保留两家独立份额。"
      ],
      "denominator": "全球NOR Flash收入",
      "coverage": "full_market_rounded",
      "total_revenue_usd_million": 3400,
      "source_relationship": "官方IR转载第三方研究统计",
      "source_ids": [
        "MK05"
      ],
      "published_at": "2026-08-06",
      "metric_label": "收入份额",
      "status_label": "研究机构估计（实际报告期）"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "slc-nand-revenue-2025",
      "title": "SLC NAND：细分市场收入份额",
      "market": "SLC NAND Flash",
      "period": "2025全年",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "micron",
          "share_pct": 21,
          "label": "美光",
          "others": false,
          "note": ""
        },
        {
          "company_id": "kioxia",
          "share_pct": 20,
          "label": "铠侠",
          "others": false,
          "note": ""
        },
        {
          "company_id": "winbond",
          "share_pct": 15,
          "label": "华邦电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 14,
          "company_slug": "skyhigh",
          "label": "SkyHigh Memory",
          "others": false,
          "note": ""
        },
        {
          "company_id": "macronix",
          "share_pct": 11,
          "label": "旺宏电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "gigadevice",
          "share_pct": 9,
          "label": "兆易创新",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 6,
          "company_slug": "dosilicon",
          "label": "东芯",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 4,
          "company_slug": "others",
          "label": "其他",
          "others": true,
          "note": ""
        }
      ],
      "share_total_pct": 100,
      "notes": [
        "仅SLC NAND细分市场，不是整个NAND市场，更不是3D NAND总市场。",
        "原图明确为华邦内部统计，独立性低于第三方市场数据库；页面应标“企业自估”。"
      ],
      "denominator": "全球SLC NAND收入（企业自估口径）",
      "coverage": "full_market_company_estimate",
      "total_revenue_usd_million": 1500,
      "source_ids": [
        "MK05"
      ],
      "published_at": "2026-08-06",
      "metric_label": "收入份额",
      "status_label": "企业自估"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "enterprise-ssd-revenue-2026q2",
      "title": "企业级SSD：全球收入份额",
      "market": "Enterprise SSD",
      "period": "2026Q2",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "samsung",
          "share_pct": 35.1,
          "previous_share_pct": 35.1,
          "revenue_usd_million": 14354,
          "label": "三星电子",
          "others": false,
          "note": ""
        },
        {
          "company_id": "skhynix",
          "share_pct": 21.1,
          "previous_share_pct": 23.1,
          "revenue_usd_million": 8631.6,
          "label": "SK 海力士集团（含Solidigm）",
          "others": false,
          "note": ""
        },
        {
          "company_id": "micron",
          "share_pct": 17.1,
          "previous_share_pct": 15.4,
          "revenue_usd_million": 6983,
          "label": "美光",
          "others": false,
          "note": ""
        },
        {
          "company_id": "kioxia",
          "share_pct": 11.3,
          "previous_share_pct": 11.0,
          "revenue_usd_million": 4643,
          "label": "铠侠",
          "others": false,
          "note": ""
        },
        {
          "company_id": "sandisk",
          "share_pct": 7.3,
          "previous_share_pct": 7.3,
          "revenue_usd_million": 2977,
          "label": "闪迪",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 8.1,
          "previous_share_pct": 8.0,
          "company_slug": "others",
          "derived": true,
          "formula": "100 - 91.9",
          "label": "其他／未列厂商",
          "others": true,
          "note": ""
        }
      ],
      "share_total_pct": 100.0,
      "notes": [
        "前五合计收入37,588.6百万美元，占全球91.9%；其他8.1%为算术余项。",
        "不得用前五合计收入归一再称全球份额。",
        "2026Q3报告已于2026-11-26发布，但公开页只给排名/定性内容，完整百分比和收入表未公开；此处保留最新可公开逐项核对的2Q26表。"
      ],
      "previous_period": "2026Q1",
      "denominator": "全球企业级SSD收入",
      "coverage": "top5_plus_arithmetic_residual",
      "covered_revenue_usd_million": 37588.6,
      "covered_share_pct": 91.9,
      "total_revenue_usd_million": null,
      "newer_report_publication_date": "2026-11-26",
      "newer_report_url": "https://www.trendforce.com/research/download/RP261126YZ",
      "source_ids": [
        "MK07"
      ],
      "published_at": "2026-09-01",
      "metric_label": "收入份额",
      "status_label": "研究机构估计（实际报告期）"
    },
    {
      "checked_at": "2026-12-03",
      "is_forecast": false,
      "id": "dram-module-revenue-2025",
      "title": "第三方DRAM模组：收入份额",
      "market": "Third-party DRAM modules",
      "period": "2025全年",
      "metric": "revenue",
      "rows": [
        {
          "company_id": "kingston",
          "share_pct": 62,
          "label": "金士顿",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 6,
          "company_slug": "adata",
          "label": "威刚 ADATA",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 4,
          "company_slug": "ramaxel",
          "label": "记忆科技 Ramaxel",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 3,
          "company_slug": "kimtigo",
          "label": "金泰克 Kimtigo",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 2,
          "company_slug": "teamgroup",
          "label": "十铨 Team Group",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 2,
          "company_slug": "patriot",
          "label": "博帝 Patriot",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 1,
          "company_slug": "innodisk",
          "label": "宜鼎 Innodisk",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 1,
          "company_slug": "apacer",
          "label": "宇瞻 Apacer",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 0.2,
          "company_slug": "agi",
          "label": "AGI",
          "others": false,
          "note": ""
        },
        {
          "company_id": null,
          "share_pct": 19,
          "company_slug": "others",
          "label": "其他",
          "others": true,
          "note": ""
        }
      ],
      "share_total_pct": 100.2,
      "notes": [
        "第三方DRAM模组市场，不是DRAM存储晶圆/芯片原厂份额。",
        "排名含品牌与白牌业务；份额由TrendForce估计。",
        "表列份额合计100.2%，为舍入，不重算原值。",
        "单家营收表头US$M与图注$100 million互相矛盾；正文只确认全球约21.2B。为避免传播单位误读，此数据集不录单家收入，仅用公开份额。"
      ],
      "denominator": "第三方DRAM模组收入",
      "coverage": "full_market_rounded",
      "total_revenue_usd_million": 21200,
      "total_revenue_approximate": true,
      "source_ids": [
        "MK08"
      ],
      "published_at": "2026-09-22",
      "metric_label": "收入份额",
      "status_label": "研究机构估计（实际报告期）"
    }
  ],
  "companies": [
    {
      "id": "samsung",
      "name": "三星电子",
      "segment": "DRAM / HBM / NAND原厂",
      "role": "memory",
      "latest": {
        "revenue": 195.3,
        "gross_profit": 135.3,
        "gross_margin_pct": 69.3,
        "currency": "KRW",
        "unit": "trillion",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-29",
        "basis": "K-IFRS consolidated",
        "source_ids": [
          "FM01"
        ],
        "cost_of_sales": 60.0,
        "unit_label": "万亿",
        "operating_margin_pct": null,
        "calculated": false,
        "period": "2026Q3",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "DS半导体",
          "period": "2026Q3",
          "revenue": 147.1,
          "gross_profit": null,
          "gross_margin_pct": null,
          "operating_margin_pct": 72,
          "basis": "company_segment",
          "source_ids": [
            "FM01"
          ],
          "availability": "disclosed",
          "note": "106.5万亿KRW为营业利润；72%是营业利润率。DS含Memory、SystemLSI、Foundry。",
          "operating_profit": 106.5,
          "currency": "KRW",
          "unit": "trillion",
          "unit_label": "万亿",
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "Memory存储业务",
          "period": "2026Q3",
          "revenue": 140.7,
          "gross_profit": null,
          "gross_margin_pct": null,
          "operating_margin_pct": null,
          "basis": "company_segment",
          "source_ids": [
            "FM01"
          ],
          "availability": "disclosed",
          "note": "只取得存储营收；不得套用集团或DS利润率。",
          "currency": "KRW",
          "unit": "trillion",
          "unit_label": "万亿",
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "FM01"
      ],
      "undisclosed": [
        "DRAM单独毛利率",
        "NAND单独毛利率",
        "HBM单独毛利率",
        "DS毛利率"
      ],
      "notes": [
        "集团数据含手机、显示、家电等，不能代表纯存储业务；分部销售含内部交易，不能简单相加成集团收入。"
      ],
      "margin_history": []
    },
    {
      "id": "skhynix",
      "name": "SK 海力士",
      "segment": "DRAM / HBM / NAND原厂",
      "role": "memory",
      "latest": {
        "revenue": 104615483,
        "gross_profit": 89652936,
        "gross_margin_pct": 85.7,
        "currency": "KRW",
        "unit": "million",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": null,
        "basis": "K-IFRS consolidated",
        "source_ids": [
          "FM02",
          "FM03"
        ],
        "calculated": true,
        "calculation": "89652936 / 104615483 × 100",
        "cost_of_sales": 14962547,
        "unit_label": "百万",
        "operating_margin_pct": null,
        "period": "2026Q3",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [],
      "source_ids": [
        "FM02",
        "FM03"
      ],
      "undisclosed": [
        "HBM、常规DRAM、NAND各自毛利率",
        "Solidigm独立毛利率"
      ],
      "notes": [
        "SEC附注4为一个半导体报告分部。新闻稿营业利润率80%不能当毛利率。"
      ],
      "margin_history": []
    },
    {
      "id": "micron",
      "name": "美光",
      "segment": "DRAM / HBM / NAND原厂",
      "role": "memory",
      "latest": {
        "revenue": 54229,
        "gross_profit": 47047,
        "gross_margin_pct": 86.8,
        "currency": "USD",
        "unit": "million",
        "period_start": "2026-05-29",
        "period_end": "2026-09-03",
        "published_at": "2026-09-30",
        "basis": "US-GAAP consolidated",
        "source_ids": [
          "FM04"
        ],
        "cost_of_sales": 7182,
        "unit_label": "百万",
        "operating_margin_pct": null,
        "calculated": false,
        "period": "FY2026Q4（截至2026-09-03）",
        "short_period": "FY26Q4 · 09-03止"
      },
      "lines": [
        {
          "name": "云存储 CMBU",
          "period": "FY2026Q4",
          "revenue": 16283,
          "gross_profit": null,
          "gross_margin_pct": 83,
          "operating_margin_pct": 76,
          "basis": "公司报告分部管理口径",
          "source_ids": [
            "FM04",
            "FM05"
          ],
          "availability": "disclosed",
          "note": "客户/应用事业部，未分摊部分费用主要为股权激励；不等于纯DRAM、NAND或HBM毛利率。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "核心数据中心 CDBU",
          "period": "FY2026Q4",
          "revenue": 18002,
          "gross_profit": null,
          "gross_margin_pct": 90,
          "operating_margin_pct": 85,
          "basis": "公司报告分部管理口径",
          "source_ids": [
            "FM04",
            "FM05"
          ],
          "availability": "disclosed",
          "note": "客户/应用事业部，未分摊部分费用主要为股权激励；不等于纯DRAM、NAND或HBM毛利率。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "移动与客户端 MCBU",
          "period": "FY2026Q4",
          "revenue": 13114,
          "gross_profit": null,
          "gross_margin_pct": 90,
          "operating_margin_pct": 88,
          "basis": "公司报告分部管理口径",
          "source_ids": [
            "FM04",
            "FM05"
          ],
          "availability": "disclosed",
          "note": "客户/应用事业部，未分摊部分费用主要为股权激励；不等于纯DRAM、NAND或HBM毛利率。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "汽车与嵌入式 AEBU",
          "period": "FY2026Q4",
          "revenue": 6824,
          "gross_profit": null,
          "gross_margin_pct": 84,
          "operating_margin_pct": 79,
          "basis": "公司报告分部管理口径",
          "source_ids": [
            "FM04",
            "FM05"
          ],
          "availability": "disclosed",
          "note": "客户/应用事业部，未分摊部分费用主要为股权激励；不等于纯DRAM、NAND或HBM毛利率。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY26Q4"
        }
      ],
      "source_ids": [
        "FM04",
        "FM05"
      ],
      "undisclosed": [
        "HBM独立毛利率",
        "DRAM与NAND按芯片类别的独立毛利率"
      ],
      "notes": [
        "财年季不是自然季；本期为14周，不能直接叫自然年2026Q3。非GAAP集团毛利率87.0%单独披露，不混入GAAP图表。"
      ],
      "margin_history": []
    },
    {
      "id": "kioxia",
      "name": "铠侠",
      "segment": "NAND原厂 / SSD",
      "role": "memory",
      "latest": {
        "revenue": 2480035,
        "gross_profit": 2053163,
        "gross_margin_pct": 82.79,
        "currency": "JPY",
        "unit": "million",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-30",
        "basis": "IFRS consolidated",
        "source_ids": [
          "FM06"
        ],
        "cost_of_sales": 426872,
        "calculated": true,
        "calculation": "2053163 / 2480035 × 100",
        "unit_label": "百万",
        "operating_margin_pct": null,
        "period": "FY2026Q2（2026年7—9月）",
        "short_period": "FY26Q2 · 09-30止"
      },
      "lines": [],
      "source_ids": [
        "FM06"
      ],
      "undisclosed": [
        "SSD/存储、智能设备等应用各自毛利率",
        "TLC与QLC独立毛利率"
      ],
      "notes": [
        "单报告分部Memory；本表为单季，非财报首页1—6个月累计收入。"
      ],
      "margin_history": []
    },
    {
      "id": "sandisk",
      "name": "闪迪",
      "segment": "NAND共同开发 / 存储产品",
      "role": "memory",
      "latest": {
        "revenue": 11031,
        "gross_profit": 9378,
        "gross_margin_pct": 85.0,
        "currency": "USD",
        "unit": "million",
        "period_start": "2026-07-04",
        "period_end": "2026-10-02",
        "published_at": "2026-10-29",
        "basis": "US-GAAP consolidated",
        "source_ids": [
          "FM07"
        ],
        "cost_of_sales": 1653,
        "unit_label": "百万",
        "operating_margin_pct": null,
        "calculated": false,
        "period": "FY2027Q1（截至2026-10-02）",
        "short_period": "FY27Q1 · 10-02止"
      },
      "lines": [
        {
          "name": "Datacenter数据中心",
          "period": "FY2027Q1",
          "revenue": 4802,
          "gross_profit": null,
          "gross_margin_pct": null,
          "operating_margin_pct": null,
          "basis": "company_end_market",
          "source_ids": [
            "FM07"
          ],
          "availability": "disclosed",
          "note": "发布中仅披露终端市场收入，未核得单线毛利率。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY27Q1"
        },
        {
          "name": "Edge边缘",
          "period": "FY2027Q1",
          "revenue": 5832,
          "gross_profit": null,
          "gross_margin_pct": null,
          "operating_margin_pct": null,
          "basis": "company_end_market",
          "source_ids": [
            "FM07"
          ],
          "availability": "disclosed",
          "note": "仅营收。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY27Q1"
        },
        {
          "name": "Consumer消费",
          "period": "FY2027Q1",
          "revenue": 397,
          "gross_profit": null,
          "gross_margin_pct": null,
          "operating_margin_pct": null,
          "basis": "company_end_market",
          "source_ids": [
            "FM07"
          ],
          "availability": "disclosed",
          "note": "仅营收。",
          "currency": "USD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "FY27Q1"
        }
      ],
      "source_ids": [
        "FM07"
      ],
      "undisclosed": [
        "Datacenter、Edge、Consumer各自毛利率"
      ],
      "notes": [
        "独立Sandisk财报，不是WD剩余HDD业务。非GAAP集团GM85.1%需独立标注；FY27Q2是指引，不作本期实绩。"
      ],
      "margin_history": []
    },
    {
      "id": "winbond",
      "name": "华邦电子",
      "segment": "利基DRAM / NOR / SLC NAND",
      "role": "memory",
      "latest": {
        "revenue": 82331,
        "gross_profit": 58101,
        "gross_margin_pct": 70.6,
        "currency": "TWD",
        "unit": "million",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-11-03",
        "basis": "T-IFRS consolidated",
        "source_ids": [
          "FM08"
        ],
        "unit_label": "百万",
        "operating_margin_pct": null,
        "calculated": false,
        "period": "2026Q3",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "Memory存储合计",
          "period": "2026Q3",
          "revenue": 74284,
          "gross_profit": 54872,
          "gross_margin_pct": 73.9,
          "operating_margin_pct": 59.8,
          "basis": "公司产品部门口径",
          "source_ids": [
            "FM08"
          ],
          "availability": "disclosed",
          "note": "CMS与Flash合计；其64%/36%为收入组成，不是各自毛利率。",
          "currency": "TWD",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "Logic IC逻辑芯片",
          "period": "2026Q3",
          "revenue": 7593,
          "gross_profit": null,
          "gross_margin_pct": 37,
          "operating_margin_pct": null,
          "basis": "公司产品部门图示口径",
          "source_ids": [
            "FM08"
          ],
          "availability": "disclosed",
          "note": "毛利率为第7页图示整数，精度低于Memory表。",
          "currency": "TWD",
          "unit": "million",
          "precision": "rounded integer",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "FM08"
      ],
      "undisclosed": [
        "Flash与CMS分别的毛利率",
        "NOR、SLC NAND各自毛利率"
      ],
      "notes": [
        "合并口径含逻辑IC；不可把Memory合计GM当NOR芯片GM。"
      ],
      "margin_history": []
    },
    {
      "id": "macronix",
      "name": "旺宏电子",
      "segment": "NOR / 特殊非易失性存储",
      "role": "memory",
      "latest": {
        "revenue": 24237,
        "gross_profit": 17086,
        "gross_margin_pct": 70.5,
        "currency": "TWD",
        "unit": "million",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-27",
        "basis": "T-IFRS consolidated",
        "source_ids": [
          "FM09"
        ],
        "unit_label": "百万",
        "operating_margin_pct": null,
        "calculated": false,
        "period": "2026Q3",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [],
      "source_ids": [
        "FM09"
      ],
      "undisclosed": [
        "NOR、NAND、ROM分别毛利率"
      ],
      "notes": [
        "第三季数据经review（核阅），不是未来指引；全公司GM不等于NOR单线GM。"
      ],
      "margin_history": []
    },
    {
      "id": "gigadevice",
      "name": "兆易创新",
      "segment": "利基存储设计 / NOR",
      "role": "memory",
      "latest": {
        "revenue": 8731.61094435,
        "gross_profit": 6140.36121369,
        "gross_margin_pct": 70.32,
        "currency": "CNY",
        "unit": "million",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-29",
        "basis": "中国企业会计准则合并口径",
        "source_ids": [
          "FM10",
          "FM11"
        ],
        "cost_of_sales": 2591.2497306600003,
        "calculated": true,
        "calculation": "Q3成本=9M成本6855493449.93−H1成本4264243719.27；Q3GM=(8731610944.35−Q3成本)/8731610944.35",
        "unit_label": "百万",
        "operating_margin_pct": null,
        "period": "2026Q3（单季由累计数据计算）",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "存储芯片合计（NOR/NAND/利基DRAM）",
          "period": "2026H1",
          "revenue": 9827.48058964,
          "gross_profit": 6640.519934479999,
          "gross_margin_pct": 67.57,
          "operating_margin_pct": null,
          "basis": "中国企业会计准则产品收入/成本计算",
          "source_ids": [
            "FM11"
          ],
          "availability": "disclosed",
          "note": "半年报才有此产品分解，不能标为Q3；存储项并未拆NOR/NAND/DRAM。",
          "currency": "CNY",
          "unit": "million",
          "calculated": true,
          "cost_of_sales": 3186.96065516,
          "calculation": "（该产品营业收入−营业成本）÷该产品营业收入×100",
          "unit_label": "百万",
          "short_period": "26H1"
        },
        {
          "name": "微控制器MCU",
          "period": "2026H1",
          "revenue": 1429.76229693,
          "gross_profit": 550.24715945,
          "gross_margin_pct": 38.49,
          "operating_margin_pct": null,
          "basis": "中国企业会计准则产品收入/成本计算",
          "source_ids": [
            "FM11"
          ],
          "availability": "disclosed",
          "note": "半年报才有此产品分解，不能标为Q3；存储项并未拆NOR/NAND/DRAM。",
          "currency": "CNY",
          "unit": "million",
          "calculated": true,
          "cost_of_sales": 879.51513748,
          "calculation": "（该产品营业收入−营业成本）÷该产品营业收入×100",
          "unit_label": "百万",
          "short_period": "26H1"
        },
        {
          "name": "传感器",
          "period": "2026H1",
          "revenue": 100.25061133,
          "gross_profit": 19.644677299999998,
          "gross_margin_pct": 19.6,
          "operating_margin_pct": null,
          "basis": "中国企业会计准则产品收入/成本计算",
          "source_ids": [
            "FM11"
          ],
          "availability": "disclosed",
          "note": "半年报才有此产品分解，不能标为Q3；存储项并未拆NOR/NAND/DRAM。",
          "currency": "CNY",
          "unit": "million",
          "calculated": true,
          "cost_of_sales": 80.60593403,
          "calculation": "（该产品营业收入−营业成本）÷该产品营业收入×100",
          "unit_label": "百万",
          "short_period": "26H1"
        },
        {
          "name": "模拟产品",
          "period": "2026H1",
          "revenue": 190.64084662,
          "gross_profit": 77.20875318,
          "gross_margin_pct": 40.5,
          "operating_margin_pct": null,
          "basis": "中国企业会计准则产品收入/成本计算",
          "source_ids": [
            "FM11"
          ],
          "availability": "disclosed",
          "note": "半年报才有此产品分解，不能标为Q3；存储项并未拆NOR/NAND/DRAM。",
          "currency": "CNY",
          "unit": "million",
          "calculated": true,
          "cost_of_sales": 113.43209344,
          "calculation": "（该产品营业收入−营业成本）÷该产品营业收入×100",
          "unit_label": "百万",
          "short_period": "26H1"
        }
      ],
      "source_ids": [
        "FM10",
        "FM11"
      ],
      "undisclosed": [
        "2026Q3分产品毛利率",
        "NOR与NAND单独毛利率"
      ],
      "notes": [
        "9M合并营收20297371376.50元、成本6855493449.93元，GM66.22%；不能与Q3单季70.32%混用。产品GM使用2026H1较旧期间，需保留期间提示。"
      ],
      "margin_history": []
    },
    {
      "id": "cxmt",
      "name": "长鑫存储",
      "segment": "DRAM原厂",
      "role": "memory",
      "latest": {
        "revenue": 118714.02975218,
        "gross_profit": 106279.01493379,
        "gross_margin_pct": 89.53,
        "currency": "CNY",
        "unit": "million",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-30",
        "basis": "中国企业会计准则合并；公司披露近似毛利率",
        "source_ids": [
          "FM12",
          "FM14"
        ],
        "cost_of_sales": 12435.01481839,
        "calculated": true,
        "calculation": "Q3成本=9M成本35369495475.19−H1成本22934480656.80；GP=Q3营收−Q3成本；GM原季报约89.53%",
        "unit_label": "百万",
        "operating_margin_pct": null,
        "period": "2026Q3",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "DDR系列",
          "period": "2026H1",
          "revenue": 69471.81975921,
          "cost_of_sales": 8091.41564179,
          "gross_profit": 61380.404117419996,
          "gross_margin_pct": 88.35,
          "operating_margin_pct": null,
          "basis": "中国企业会计准则产品收入成本计算",
          "source_ids": [
            "FM14"
          ],
          "availability": "disclosed inputs; calculated ratio",
          "note": "半年报产品分解，不是2026Q3单线毛利率。",
          "currency": "CNY",
          "unit": "million",
          "calculated": true,
          "calculation": "（该产品营业收入−营业成本）÷该产品营业收入×100",
          "unit_label": "百万",
          "short_period": "26H1"
        },
        {
          "name": "LPDDR系列",
          "period": "2026H1",
          "revenue": 78191.16531644,
          "cost_of_sales": 13602.38658764,
          "gross_profit": 64588.7787288,
          "gross_margin_pct": 82.6,
          "operating_margin_pct": null,
          "basis": "中国企业会计准则产品收入成本计算",
          "source_ids": [
            "FM14"
          ],
          "availability": "disclosed inputs; calculated ratio",
          "note": "半年报产品分解，不是2026Q3单线毛利率。",
          "currency": "CNY",
          "unit": "million",
          "calculated": true,
          "calculation": "（该产品营业收入−营业成本）÷该产品营业收入×100",
          "unit_label": "百万",
          "short_period": "26H1"
        }
      ],
      "source_ids": [
        "FM12",
        "FM14"
      ],
      "undisclosed": [
        "2026Q3 DDR与LPDDR分别的毛利率",
        "DDR4/DDR5各自毛利率"
      ],
      "notes": [
        "证券代码688825，已公开三季报与半年报。",
        "Q3合并GM89.53%；业务线拆分最新核验到2026H1，不能借用Q3GM。"
      ],
      "margin_history": []
    },
    {
      "id": "ymtc",
      "name": "长江存储",
      "segment": "3D NAND原厂",
      "role": "memory",
      "latest": {
        "revenue": 47042.3149,
        "gross_profit": 36115.9776,
        "gross_margin_pct": 76.77,
        "currency": "CNY",
        "unit": "million",
        "period_start": "2026-01-01",
        "period_end": "2026-03-31",
        "published_at": "2026-08-21",
        "basis": "中国企业会计准则，长存控股合并招股口径",
        "source_ids": [
          "FM15"
        ],
        "cost_of_sales": 10926.3373,
        "scope": "长江存储控股合并；不是YMTC科技单体",
        "scale_note": "原表单位万元，转为元；保留原表100元精度。",
        "unit_label": "百万",
        "operating_margin_pct": null,
        "calculated": false,
        "period": "2026Q1（本次核验招股申报稿的最新财务期）",
        "short_period": "26Q1 · 03-31止"
      },
      "lines": [
        {
          "name": "NAND Flash合计",
          "period": "2026Q1",
          "revenue": 45237.7573,
          "gross_profit": 35617.5511,
          "gross_margin_pct": 78.73,
          "operating_margin_pct": null,
          "basis": "招股书产品口径（含存货跌价准备转销）",
          "source_ids": [
            "FM15"
          ],
          "availability": "disclosed",
          "note": "合计行，下面三项是其组成，不能再与其相加。",
          "currency": "CNY",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "26Q1"
        },
        {
          "name": "NAND存储芯片",
          "period": "2026Q1",
          "revenue": 23854.9505,
          "gross_profit": 20093.0908,
          "gross_margin_pct": 84.23,
          "operating_margin_pct": null,
          "basis": "招股书产品口径（含存货跌价准备转销）",
          "source_ids": [
            "FM15"
          ],
          "availability": "disclosed",
          "note": "对外销售闪存芯片。",
          "currency": "CNY",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "26Q1"
        },
        {
          "name": "智能终端存储",
          "period": "2026Q1",
          "revenue": 16668.314,
          "gross_profit": 12210.5784,
          "gross_margin_pct": 73.26,
          "operating_margin_pct": null,
          "basis": "招股书产品口径（含存货跌价准备转销）",
          "source_ids": [
            "FM15"
          ],
          "availability": "disclosed",
          "note": "包含面向智能手机等移动终端的存储产品，不是整部智能终端。",
          "currency": "CNY",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "26Q1"
        },
        {
          "name": "固态硬盘",
          "period": "2026Q1",
          "revenue": 4714.4928,
          "gross_profit": 3313.8819,
          "gross_margin_pct": 70.29,
          "operating_margin_pct": null,
          "basis": "招股书产品口径（含存货跌价准备转销）",
          "source_ids": [
            "FM15"
          ],
          "availability": "disclosed",
          "note": "包含企业、消费及致态零售产品，未单独拆企业级GM。",
          "currency": "CNY",
          "unit": "million",
          "unit_label": "百万",
          "calculated": false,
          "short_period": "26Q1"
        },
        {
          "name": "其他产品及服务（主营口径）",
          "period": "2026Q1",
          "short_period": "26Q1",
          "revenue": null,
          "gross_profit": 410.8555,
          "gross_margin_pct": 24.45,
          "operating_margin_pct": null,
          "currency": "CNY",
          "unit": "million",
          "unit_label": "百万",
          "basis": "招股书主营业务产品口径",
          "source_ids": [
            "FM15"
          ],
          "calculated": false,
          "note": "原表第169页的其他产品及服务；主营合计毛利率76.79%与合并76.77%范围有细微差异。收入此处未单列，不由舍入毛利率倒算。"
        }
      ],
      "source_ids": [
        "FM15"
      ],
      "undisclosed": [
        "未核实2026Q2/Q3合并及产品线毛利率",
        "TLC/QLC分别毛利率",
        "SSD内企业级/消费级各自毛利率"
      ],
      "notes": [
        "上交所IPO项目公开了申报稿；“未上市”等于“没有公开财务”的推断错误。",
        "本次原始可核验财务为2026Q1，明显早于其他公司最新季，图表须保留报告期。",
        "该稿GM含存货跌价准备转销，与剔除后的GM略有不同，不能混用。",
        "NAND营收96.42%是占主营业务收入，不是占合并总收入。"
      ],
      "margin_history": [
        {
          "period": "2023",
          "gross_margin_pct": 5.45
        },
        {
          "period": "2024",
          "gross_margin_pct": 32.49
        },
        {
          "period": "2025",
          "gross_margin_pct": 35.3
        },
        {
          "period": "2026Q1",
          "gross_margin_pct": 76.77
        }
      ]
    },
    {
      "id": "siliconmotion",
      "name": "慧荣 Silicon Motion",
      "segment": "SSD/UFS控制器设计",
      "role": "controller",
      "latest": {
        "scope": "consolidated",
        "revenue": 560.2,
        "gross_profit": 300.4,
        "gross_margin": 53.6,
        "operating_margin": 29.0,
        "currency": "USD",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "2026Q3",
        "source_ids": [
          "chain_simo_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 53.6,
        "operating_margin_pct": 29.0,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-29",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "SSD控制器",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_simo_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "只公布产品销售增速，未单独公布该业务线毛利率。",
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "eMMC/UFS控制器",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_simo_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "只公布产品销售增速，未单独公布该业务线毛利率。",
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "Ferri及启动盘解决方案",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_simo_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "只公布产品销售增速，未单独公布该业务线毛利率。",
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_simo_q326"
      ],
      "undisclosed": [],
      "notes": [
        "Non-GAAP整体毛利率53.7%，与GAAP53.6%分开；53.6%不能当作任一业务线的毛利率。"
      ],
      "margin_history": []
    },
    {
      "id": "phison",
      "name": "群联 Phison",
      "segment": "控制器 / 固件 / SSD方案",
      "role": "controller",
      "latest": {
        "scope": "consolidated",
        "revenue": 86076,
        "gross_profit": 51387,
        "gross_margin": 59.7,
        "operating_margin": 38.2,
        "currency": "TWD",
        "amount_unit": "million",
        "basis": "Taiwan IFRS",
        "period": "2026Q3",
        "source_ids": [
          "chain_phison_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 59.7,
        "operating_margin_pct": 38.2,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-11-06",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "控制器IP/芯片",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_phison_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "SSD及嵌入式存储方案",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_phison_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_phison_q326"
      ],
      "undisclosed": [],
      "notes": [
        "整体毛利率受到产品组合、存货成本和减值等共同影响；不能用毛利率直接等同技术护城河。"
      ],
      "margin_history": []
    },
    {
      "id": "asml",
      "name": "ASML",
      "segment": "上游 光刻设备",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 11662,
        "gross_profit": 6700,
        "gross_margin": 57.5,
        "operating_margin": null,
        "currency": "EUR",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "2026Q3",
        "source_ids": [
          "chain_asml_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 57.5,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-14",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "EUV系统",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_asml_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "EUR",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "DUV系统",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_asml_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "EUR",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "装机服务及升级",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_asml_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "EUR",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_asml_q326"
      ],
      "undisclosed": [],
      "notes": [
        "服务及升级营收3289百万欧元；披露收入不等于披露该业务毛利率。"
      ],
      "margin_history": []
    },
    {
      "id": "applied",
      "name": "应用材料",
      "segment": "上游 薄膜/材料工程设备",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 10409,
        "gross_profit": 5251,
        "gross_margin": 50.4,
        "operating_margin": 35.1,
        "currency": "USD",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "FY2026Q4",
        "source_ids": [
          "chain_amat_q426"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 50.4,
        "operating_margin_pct": 35.1,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-27",
        "period_end": "2026-10-25",
        "published_at": "2026-11-12",
        "short_period": "FY26Q4 · 10-25止"
      },
      "lines": [
        {
          "name": "Semiconductor Systems 半导体系统",
          "metric": "gross_margin",
          "value": 55.0,
          "unit": "million",
          "availability": "disclosed",
          "period": "FY2026Q4",
          "source_ids": [
            "chain_amat_q426"
          ],
          "revenue": 7996,
          "cost_of_revenue": null,
          "gross_profit": 4400,
          "amount_unit": "million",
          "basis": "US GAAP",
          "note": "覆盖逻辑、DRAM及Flash设备；三者并未各自公布毛利率。",
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": 55.0,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "Applied Global Services 全球服务",
          "metric": "gross_margin",
          "value": 35.1,
          "unit": "million",
          "availability": "disclosed",
          "period": "FY2026Q4",
          "source_ids": [
            "chain_amat_q426"
          ],
          "revenue": 1896,
          "cost_of_revenue": null,
          "gross_profit": 665,
          "amount_unit": "million",
          "basis": "US GAAP",
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": 35.1,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "DRAM设备业务",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2026Q4",
          "source_ids": [
            "chain_amat_q426"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "公布其占半导体系统收入33%；没有独立毛利率。",
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "Flash设备业务",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2026Q4",
          "source_ids": [
            "chain_amat_q426"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "公布其占半导体系统收入9%；没有独立毛利率。",
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY26Q4"
        }
      ],
      "source_ids": [
        "chain_amat_q426"
      ],
      "undisclosed": [],
      "notes": [
        "FY2026Q4不是自然年Q4。2026财年更改200mm设备业务归属，并将公司支持费用全部分配至分部，比较往期须用重述口径。"
      ],
      "margin_history": []
    },
    {
      "id": "lam",
      "name": "泛林 Lam Research",
      "segment": "上游 刻蚀/沉积设备",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 8219.418,
        "gross_profit": 4298.853,
        "gross_margin": 52.3,
        "operating_margin": 40.0,
        "currency": "USD",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "截至2026-09-27季度",
        "source_ids": [
          "chain_lam_sep26"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 52.3,
        "operating_margin_pct": 40.0,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": null,
        "period_end": "2026-09-27",
        "published_at": "2026-10-21",
        "short_period": "截至26-09-27季度 · 09-27止"
      },
      "lines": [
        {
          "name": "设备系统",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "截至2026-09-27季度",
          "source_ids": [
            "chain_lam_sep26"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "截至26-09-27季度"
        },
        {
          "name": "客户支持服务",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "截至2026-09-27季度",
          "source_ids": [
            "chain_lam_sep26"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "截至26-09-27季度"
        },
        {
          "name": "3D NAND刻蚀",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "截至2026-09-27季度",
          "source_ids": [
            "chain_lam_sep26"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "截至26-09-27季度"
        }
      ],
      "source_ids": [
        "chain_lam_sep26"
      ],
      "undisclosed": [],
      "notes": [
        "Non-GAAP毛利率52.4%，不可混作GAAP。业务/终端需求占比不等于业务毛利率。"
      ],
      "margin_history": []
    },
    {
      "id": "tel",
      "name": "东京电子 TEL",
      "segment": "上游 涂胶显影/刻蚀/清洗等",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 935000,
        "gross_profit": 447300,
        "gross_margin": 47.8,
        "operating_margin": 31.6,
        "currency": "JPY",
        "amount_unit": "million",
        "basis": "Japan GAAP",
        "period": "FY2027Q2（2026年7—9月）",
        "source_ids": [
          "chain_tel_q227"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 47.8,
        "operating_margin_pct": 31.6,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-30",
        "short_period": "FY27Q2 · 09-30止"
      },
      "lines": [
        {
          "name": "涂胶显影",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q2",
          "source_ids": [
            "chain_tel_q227"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "JPY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q2"
        },
        {
          "name": "刻蚀",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q2",
          "source_ids": [
            "chain_tel_q227"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "JPY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q2"
        },
        {
          "name": "沉积",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q2",
          "source_ids": [
            "chain_tel_q227"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "JPY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q2"
        },
        {
          "name": "清洗",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q2",
          "source_ids": [
            "chain_tel_q227"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "JPY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q2"
        }
      ],
      "source_ids": [
        "chain_tel_q227"
      ],
      "undisclosed": [],
      "notes": [
        "原表金额单位十亿日元，已换为百万日元；FY2027指2027年3月结束的财年。"
      ],
      "margin_history": []
    },
    {
      "id": "kla",
      "name": "KLA",
      "segment": "上游 检测/量测/良率控制",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 4136.015,
        "gross_profit": 2558.224,
        "gross_margin": 61.8524,
        "operating_margin": null,
        "currency": "USD",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "截至2026-09-30季度",
        "source_ids": [
          "chain_kla_q127"
        ],
        "availability": "calculated",
        "calculation": "(4,136.015−1,577.791)/4,136.015×100；金额均为百万美元",
        "gross_margin_pct": 61.8524,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": true,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-28",
        "short_period": "截至26-09-30季度 · 09-30止"
      },
      "lines": [
        {
          "name": "产品",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q1",
          "source_ids": [
            "chain_kla_q127"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q1"
        },
        {
          "name": "服务",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q1",
          "source_ids": [
            "chain_kla_q127"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q1"
        },
        {
          "name": "存储工艺检测",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027Q1",
          "source_ids": [
            "chain_kla_q127"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27Q1"
        }
      ],
      "source_ids": [
        "chain_kla_q127"
      ],
      "undisclosed": [],
      "notes": [
        "所列毛利率为按实际营收和销售成本计算；下一季GAAP毛利率61.8%±1%是指引，不能当作当季实绩。"
      ],
      "margin_history": []
    },
    {
      "id": "shinetsu",
      "name": "信越化学",
      "segment": "上游 硅片材料",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 1420684,
        "gross_profit": 510894,
        "gross_margin": 35.9611,
        "operating_margin": null,
        "currency": "JPY",
        "amount_unit": "million",
        "basis": "Japan GAAP",
        "period": "FY2027H1（2026年4—9月）",
        "source_ids": [
          "chain_shinetsu_h127"
        ],
        "availability": "calculated",
        "calculation": "510,894/1,420,684×100；金额均为百万日元",
        "gross_margin_pct": 35.9611,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": true,
        "period_start": "2026-04-01",
        "period_end": "2026-09-30",
        "published_at": "2026-11-13",
        "short_period": "FY27H1 · 09-30止"
      },
      "lines": [
        {
          "name": "半导体硅片",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2027H1",
          "source_ids": [
            "chain_shinetsu_h127"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "电子材料板块还包括其他材料，不能把板块或公司整体利润率当作硅片毛利率。",
          "scope": "business_line",
          "currency": "JPY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY27H1"
        }
      ],
      "source_ids": [
        "chain_shinetsu_h127"
      ],
      "undisclosed": [],
      "notes": [
        "半年度累计数据，不与季度数据混称同一期。"
      ],
      "margin_history": []
    },
    {
      "id": "entegris",
      "name": "Entegris",
      "segment": "上游 过滤/净化/特种材料",
      "role": "equipment",
      "latest": {
        "scope": "consolidated",
        "revenue": 1005.7,
        "gross_profit": 500.2,
        "gross_margin": 49.7,
        "operating_margin": 22.9,
        "currency": "USD",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "截至2026-09-26季度",
        "source_ids": [
          "chain_entg_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 49.7,
        "operating_margin_pct": 22.9,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": null,
        "period_end": "2026-09-26",
        "published_at": "2026-10-29",
        "short_period": "截至26-09-26季度 · 09-26止"
      },
      "lines": [
        {
          "name": "材料解决方案",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_entg_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "先进纯化/过滤",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_entg_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_entg_q326"
      ],
      "undisclosed": [],
      "notes": [
        "GAAP毛利率49.7%，adjusted为48.9%；本季剔除830万美元关税退款后，调整后毛利率反而较低。分部运营收益/调整后运营收益不是毛利。"
      ],
      "margin_history": []
    },
    {
      "id": "tsmc",
      "name": "台积电",
      "segment": "先进逻辑代工 / HBM系统封装",
      "role": "packaging",
      "latest": {
        "scope": "consolidated",
        "revenue": 1494240,
        "gross_profit": null,
        "gross_margin": 66.4,
        "operating_margin": 58.7,
        "currency": "TWD",
        "amount_unit": "million",
        "basis": "IFRS",
        "period": "2026Q3",
        "source_ids": [
          "chain_tsmc_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 66.4,
        "operating_margin_pct": 58.7,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-15",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "CoWoS先进封装",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_tsmc_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "2nm制程",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_tsmc_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "HBM系统封装",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_tsmc_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_tsmc_q326"
      ],
      "undisclosed": [],
      "notes": [
        "整体毛利率包含全部代工业务，不能当成CoWoS毛利率，更不能当作HBM芯片毛利率。"
      ],
      "margin_history": []
    },
    {
      "id": "ase",
      "name": "日月光 ASE",
      "segment": "封装测试 OSAT",
      "role": "packaging",
      "latest": {
        "scope": "consolidated",
        "revenue": 244161,
        "gross_profit": 53967,
        "gross_margin": 22.1,
        "operating_margin": 13.6,
        "currency": "TWD",
        "amount_unit": "million",
        "basis": "Taiwan IFRS",
        "period": "2026Q3",
        "source_ids": [
          "chain_ase_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 22.1,
        "operating_margin_pct": 13.6,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-29",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "ATM封装测试",
          "metric": "gross_margin",
          "value": 30.6,
          "unit": "million",
          "availability": "disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_ase_q326"
          ],
          "revenue": 151485,
          "cost_of_revenue": 105073,
          "gross_profit": 46412,
          "amount_unit": "million",
          "basis": "Taiwan IFRS",
          "note": "分部收入含集团内部交易，合并层面会抵销；不是仅HBM先进封装。",
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": 30.6,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "EMS电子制造",
          "metric": "gross_margin",
          "value": 8.3,
          "unit": "million",
          "availability": "disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_ase_q326"
          ],
          "revenue": 93469,
          "cost_of_revenue": 85676,
          "gross_profit": 7793,
          "amount_unit": "million",
          "basis": "Taiwan IFRS",
          "note": null,
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": 8.3,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "HBM/先进封装专项",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_ase_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "未单独披露该细业务的毛利率。",
          "scope": "business_line",
          "currency": "TWD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_ase_q326"
      ],
      "undisclosed": [],
      "notes": [
        "分部毛利率确已披露，但ATM不能直接等同于先进封装，也不能把ATM与EMS收入不经抵销直接加总。"
      ],
      "margin_history": []
    },
    {
      "id": "amkor",
      "name": "安靠 Amkor",
      "segment": "封装测试 OSAT",
      "role": "packaging",
      "latest": {
        "scope": "consolidated",
        "revenue": 1991,
        "gross_profit": 364,
        "gross_margin": 18.3,
        "operating_margin": 11.3,
        "currency": "USD",
        "amount_unit": "million",
        "basis": "US GAAP",
        "period": "2026Q3",
        "source_ids": [
          "chain_amkor_q326"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 18.3,
        "operating_margin_pct": 11.3,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-26",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "先进产品封装",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_amkor_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "主流产品封装",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_amkor_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        },
        {
          "name": "存储封装",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026Q3",
          "source_ids": [
            "chain_amkor_q326"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "USD",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26Q3"
        }
      ],
      "source_ids": [
        "chain_amkor_q326"
      ],
      "undisclosed": [],
      "notes": [
        "同季官方业绩新闻稿第1页直接列示364百万美元毛利与18.3%毛利率；不把收入结构等同于毛利率结构。"
      ],
      "margin_history": []
    },
    {
      "id": "longsys",
      "name": "江波龙 Longsys",
      "segment": "嵌入式存储 / 模组 / 品牌",
      "role": "module",
      "latest": {
        "scope": "consolidated",
        "revenue": 14629.86853905,
        "gross_profit": 6545.834243319998,
        "gross_margin": 44.7429,
        "operating_margin": null,
        "currency": "CNY",
        "amount_unit": "million",
        "basis": "China ASBE",
        "period": "2026Q3",
        "source_ids": [
          "chain_longsys_q326",
          "chain_longsys_h126"
        ],
        "availability": "calculated",
        "calculation": "三季单季销售成本=(1—9月17,983.80132682−1—6月9,899.76703109)百万；毛利率=(单季营收14,629.86853905−单季销售成本)/单季营收×100",
        "gross_margin_pct": 44.7429,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": true,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-30",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "存储产品总类",
          "metric": "gross_margin",
          "value": 59.08,
          "unit": "million",
          "availability": "disclosed",
          "period": "2026H1",
          "source_ids": [
            "chain_longsys_h126"
          ],
          "revenue": 23976.6295881,
          "cost_of_revenue": 9810.51311208,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": "China ASBE",
          "note": "只代表上半年存储产品总类，不能标作单独SSD或嵌入式毛利率。",
          "scope": "business_line",
          "currency": "CNY",
          "gross_margin_pct": 59.08,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26H1"
        },
        {
          "name": "嵌入式存储",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026H1",
          "source_ids": [
            "chain_longsys_h126"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "未单独披露该产品线合并毛利率。",
          "scope": "business_line",
          "currency": "CNY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26H1"
        },
        {
          "name": "固态硬盘",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026H1",
          "source_ids": [
            "chain_longsys_h126"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "未单独披露该产品线合并毛利率。",
          "scope": "business_line",
          "currency": "CNY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26H1"
        },
        {
          "name": "移动存储",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026H1",
          "source_ids": [
            "chain_longsys_h126"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "未单独披露该产品线合并毛利率。",
          "scope": "business_line",
          "currency": "CNY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26H1"
        },
        {
          "name": "内存条",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "2026H1",
          "source_ids": [
            "chain_longsys_h126"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "未单独披露该产品线合并毛利率。",
          "scope": "business_line",
          "currency": "CNY",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "26H1"
        }
      ],
      "source_ids": [
        "chain_longsys_h126",
        "chain_longsys_q326"
      ],
      "undisclosed": [],
      "notes": [
        "2026年前三季度合并营收38718.231824百万、销售成本17983.80132682百万，累计毛利率按算式计算；不可误称第三季度单季。"
      ],
      "margin_history": []
    },
    {
      "id": "maxio",
      "name": "联芸科技 Maxio",
      "segment": "大陆存储主控设计",
      "role": "controller",
      "latest": {
        "scope": "consolidated",
        "revenue": 514.97665514,
        "gross_profit": 259.82196877,
        "gross_margin": 50.4532,
        "operating_margin": null,
        "currency": "CNY",
        "amount_unit": "million",
        "basis": "China ASBE",
        "period": "2026Q3",
        "source_ids": [
          "chain_maxio_q326",
          "chain_maxio_h126"
        ],
        "availability": "calculated",
        "calculation": "单季销售成本=(1—9月683.46816091−1—6月428.31347454)百万；毛利率=(514.97665514−单季销售成本)/514.97665514×100",
        "gross_margin_pct": 50.4532,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": true,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-30",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "数据存储主控芯片",
          "metric": "gross_margin",
          "value": 52.6477,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_maxio_h126"
          ],
          "revenue": 731.85751774,
          "cost_of_revenue": 346.55154492,
          "gross_profit": 385.30597282,
          "amount_unit": "million",
          "basis": "China ASBE",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；营收成本同币种同期间同合并范围。",
          "note": "财报公布收入及成本；此百分比由普通代码计算，非管理层直接报告的百分比。",
          "currency": "CNY",
          "gross_margin_pct": 52.6477,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        },
        {
          "name": "AIoT信号处理及传输芯片",
          "metric": "gross_margin",
          "value": 26.1956,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_maxio_h126"
          ],
          "revenue": 109.06399512,
          "cost_of_revenue": 80.49406998,
          "gross_profit": 28.569925139999995,
          "amount_unit": "million",
          "basis": "China ASBE",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；营收成本同币种同期间同合并范围。",
          "note": "财报公布收入及成本；此百分比由普通代码计算，非管理层直接报告的百分比。",
          "currency": "CNY",
          "gross_margin_pct": 26.1956,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        }
      ],
      "source_ids": [
        "chain_maxio_h126",
        "chain_maxio_q326"
      ],
      "undisclosed": [],
      "notes": [
        "合并与母公司数据差异较大，必须使用合并表。净利润受战略配售资产公允价值波动影响，净利润增长不等于主业毛利率同幅增长。",
        "业务线为2026H1最新已核对的合并产品成本分解，整体为2026Q3，期间不同不可做加权匹配。"
      ],
      "margin_history": []
    },
    {
      "id": "kingston",
      "name": "金士顿 Kingston",
      "segment": "模组 / SSD产品 / 品牌",
      "role": "module",
      "latest": {
        "scope": "consolidated",
        "revenue": null,
        "gross_profit": null,
        "gross_margin": null,
        "availability": "not_publicly_disclosed",
        "source_ids": [
          "chain_kingston_profile"
        ],
        "gross_margin_pct": null,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "basis": null,
        "period": null,
        "amount_unit": "million",
        "currency": null,
        "unit_label": "百万",
        "calculated": false,
        "period_start": null,
        "period_end": null,
        "published_at": null,
        "short_period": "未取得"
      },
      "lines": [
        {
          "name": "DRAM模组",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": null,
          "source_ids": [
            "chain_kingston_profile"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": null,
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "未取得"
        },
        {
          "name": "SSD",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": null,
          "source_ids": [
            "chain_kingston_profile"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": null,
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "未取得"
        },
        {
          "name": "闪存卡/USB",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": null,
          "source_ids": [
            "chain_kingston_profile"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": null,
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "未取得"
        }
      ],
      "source_ids": [
        "chain_kingston_profile"
      ],
      "undisclosed": [],
      "notes": [
        "私营公司；本次未找到可核对的公开合并或分业务毛利率，不填0，不从市占率或销售额反推利润率。"
      ],
      "margin_history": []
    },
    {
      "id": "issi",
      "name": "ISSI",
      "segment": "独立SRAM / 长期支持存储",
      "role": "memory",
      "latest": {
        "scope": "standalone_ISSI",
        "revenue": null,
        "gross_profit": null,
        "gross_margin": null,
        "availability": "not_separately_disclosed",
        "source_ids": [
          "chain_issi_parent"
        ],
        "gross_margin_pct": null,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "basis": null,
        "period": null,
        "amount_unit": "million",
        "currency": null,
        "unit_label": "百万",
        "calculated": false,
        "period_start": null,
        "period_end": null,
        "published_at": null,
        "short_period": "未取得"
      },
      "lines": [
        {
          "name": "独立SRAM",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": null,
          "source_ids": [
            "chain_issi_parent"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "不能用母公司整个存储芯片业务毛利率冒充ISSI某一产品线。",
          "scope": "business_line",
          "currency": null,
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "未取得"
        },
        {
          "name": "其他利基存储",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": null,
          "source_ids": [
            "chain_issi_parent"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": "不能用母公司整个存储芯片业务毛利率冒充ISSI某一产品线。",
          "scope": "business_line",
          "currency": null,
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "未取得"
        }
      ],
      "source_ids": [
        "chain_issi_parent"
      ],
      "undisclosed": [],
      "notes": [
        "ISSI单体、SRAM细产品线公开可比毛利率未单独披露；若增加母公司指标，必须显著标注母公司与范围。"
      ],
      "margin_history": []
    },
    {
      "id": "infineon",
      "name": "英飞凌",
      "segment": "独立SRAM / 非易失性存储",
      "role": "memory",
      "latest": {
        "scope": "consolidated",
        "revenue": 4706,
        "gross_profit": 1967,
        "gross_margin": 41.8,
        "operating_margin": 16.4683,
        "currency": "EUR",
        "amount_unit": "million",
        "basis": "IFRS",
        "period": "FY2026Q4",
        "source_ids": [
          "chain_infineon_q426"
        ],
        "availability": "disclosed",
        "calculation": null,
        "gross_margin_pct": 41.8,
        "operating_margin_pct": 16.4683,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": false,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-11-10",
        "short_period": "FY26Q4 · 09-30止"
      },
      "lines": [
        {
          "name": "独立SRAM",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2026Q4",
          "source_ids": [
            "chain_infineon_q426"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "EUR",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY26Q4"
        },
        {
          "name": "NOR/非易失性存储",
          "metric": "gross_margin",
          "value": null,
          "unit": "million",
          "availability": "not_separately_disclosed",
          "period": "FY2026Q4",
          "source_ids": [
            "chain_infineon_q426"
          ],
          "revenue": null,
          "cost_of_revenue": null,
          "gross_profit": null,
          "amount_unit": "million",
          "basis": null,
          "note": null,
          "scope": "business_line",
          "currency": "EUR",
          "gross_margin_pct": null,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": false,
          "short_period": "FY26Q4"
        }
      ],
      "source_ids": [
        "chain_infineon_q426"
      ],
      "undisclosed": [],
      "notes": [
        "调整后整体毛利率45.1%，与报告毛利率41.8%分开；公司Segment Result Margin 23.8%不是毛利率。集团绝大多数业务并非独立存储。"
      ],
      "margin_history": []
    },
    {
      "id": "biwin",
      "name": "佰维存储 Biwin",
      "segment": "存储模组/嵌入式/先进封测",
      "role": "module",
      "latest": {
        "scope": "consolidated",
        "revenue": 6142.232652089999,
        "gross_profit": 2629.3063033299977,
        "gross_margin": 42.807,
        "operating_margin": null,
        "currency": "CNY",
        "amount_unit": "million",
        "basis": "China ASBE",
        "period": "2026Q3",
        "source_ids": [
          "chain_biwin_q326",
          "chain_biwin_h126"
        ],
        "availability": "calculated",
        "calculation": "单季营收=(21,717.17602344−15,574.94337135)百万；单季成本=(10,550.99242290−7,038.06607414)百万；毛利率=(营收−成本)/营收×100。",
        "gross_margin_pct": 42.807,
        "operating_margin_pct": null,
        "metric": "gross_margin",
        "unit": "million",
        "unit_label": "百万",
        "calculated": true,
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-29",
        "short_period": "26Q3 · 09-30止"
      },
      "lines": [
        {
          "name": "嵌入式存储",
          "metric": "gross_margin",
          "value": 56.4878,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_biwin_h126"
          ],
          "revenue": 11334.26684995,
          "cost_of_revenue": 4931.79043669,
          "gross_profit": 6402.476413259999,
          "amount_unit": "million",
          "basis": "China ASBE",
          "note": "依据官方合并分产品收入及成本计算：(收入−成本)/收入×100。",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；同一份合并半年度报表",
          "currency": "CNY",
          "gross_margin_pct": 56.4878,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        },
        {
          "name": "工业级存储",
          "metric": "gross_margin",
          "value": 75.6104,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_biwin_h126"
          ],
          "revenue": 454.31485718,
          "cost_of_revenue": 110.80573884,
          "gross_profit": 343.50911834,
          "amount_unit": "million",
          "basis": "China ASBE",
          "note": "依据官方合并分产品收入及成本计算：(收入−成本)/收入×100。",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；同一份合并半年度报表",
          "currency": "CNY",
          "gross_margin_pct": 75.6104,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        },
        {
          "name": "消费级存储",
          "metric": "gross_margin",
          "value": 49.3385,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_biwin_h126"
          ],
          "revenue": 3092.32313173,
          "cost_of_revenue": 1566.61737052,
          "gross_profit": 1525.7057612100002,
          "amount_unit": "million",
          "basis": "China ASBE",
          "note": "依据官方合并分产品收入及成本计算：(收入−成本)/收入×100。",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；同一份合并半年度报表",
          "currency": "CNY",
          "gross_margin_pct": 49.3385,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        },
        {
          "name": "先进封测服务",
          "metric": "gross_margin",
          "value": 50.306,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_biwin_h126"
          ],
          "revenue": 151.11075882,
          "cost_of_revenue": 75.09293616,
          "gross_profit": 76.01782266000001,
          "amount_unit": "million",
          "basis": "China ASBE",
          "note": "依据官方合并分产品收入及成本计算：(收入−成本)/收入×100。",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；同一份合并半年度报表",
          "currency": "CNY",
          "gross_margin_pct": 50.306,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        },
        {
          "name": "其他",
          "metric": "gross_margin",
          "value": 34.8422,
          "unit": "million",
          "availability": "calculated",
          "period": "2026H1",
          "source_ids": [
            "chain_biwin_h126"
          ],
          "revenue": 542.92777367,
          "cost_of_revenue": 353.75959193,
          "gross_profit": 189.16818173999997,
          "amount_unit": "million",
          "basis": "China ASBE",
          "note": "依据官方合并分产品收入及成本计算：(收入−成本)/收入×100。",
          "scope": "consolidated_product_line",
          "calculation": "(收入−营业成本)/收入×100；同一份合并半年度报表",
          "currency": "CNY",
          "gross_margin_pct": 34.8422,
          "unit_label": "百万",
          "operating_margin_pct": null,
          "calculated": true,
          "short_period": "26H1"
        }
      ],
      "source_ids": [
        "chain_biwin_h126",
        "chain_biwin_q326"
      ],
      "undisclosed": [],
      "notes": [
        "整体毛利率为第三季单季计算值；业务线为2026H1最新已披露合并分解，不能标成2026Q3业务线毛利率。",
        "第218页是合并分产品数据；第276页是母公司表，范围不同，不混用。",
        "嵌入式、工业级、消费级加总为存储产品；存储产品总计不能再和子项重复累计。"
      ],
      "margin_history": []
    },
    {
      "id": "nanya",
      "name": "南亚科技 Nanya",
      "segment": "DRAM原厂",
      "role": "memory",
      "latest": {
        "period": "2026Q3",
        "short_period": "26Q3 · 09-30止",
        "period_start": "2026-07-01",
        "period_end": "2026-09-30",
        "published_at": "2026-10-12",
        "revenue": 133649,
        "gross_profit": 114482,
        "gross_margin_pct": 85.7,
        "operating_margin_pct": 80.0,
        "currency": "TWD",
        "unit": "million",
        "unit_label": "百万",
        "basis": "IFRS合并，季度未经核阅",
        "source_ids": [
          "FNANYA"
        ],
        "calculated": false
      },
      "lines": [],
      "undisclosed": [
        "DDR4与DDR5分别的毛利率"
      ],
      "notes": [
        "公司披露本季价格上升超过60%、位元出货下降中个位数，说明收入和毛利率变化需要拆成量与价。"
      ],
      "source_ids": [
        "FNANYA"
      ],
      "margin_history": [
        {
          "period": "2025Q3",
          "gross_margin_pct": 18.5
        },
        {
          "period": "2026Q2",
          "gross_margin_pct": 79.5
        },
        {
          "period": "2026Q3",
          "gross_margin_pct": 85.7
        }
      ]
    }
  ],
  "availability": [
    {
      "id": "ssd-module-2025",
      "market": "通路SSD模组",
      "period": "2025全年",
      "publication_date": "2026-11-27",
      "status": "ranking_public_percentages_not_public",
      "source_url": "https://www.trendforce.com/research/download/RP261127HI",
      "public_ranking": [
        {
          "rank": 1,
          "company_id": "kingston",
          "company": "金士顿"
        },
        {
          "rank": 2,
          "company_id": null,
          "company": "威刚 ADATA"
        },
        {
          "rank": 3,
          "company_id": "longsys",
          "company": "Lexar（江波龙品牌）"
        },
        {
          "rank": 4,
          "company_id": null,
          "company": "佰维 Biwin"
        },
        {
          "rank": 5,
          "company_id": null,
          "company": "金泰克 Kimtigo"
        }
      ],
      "notes": [
        "公开摘要可核对前五排名，完整百分比表需购买/权限，公开预览为锁定占位图。",
        "不把历史2024的Kingston36%误写成2025最新比例。",
        "通路模组市场不等于全球全部客户端SSD/OEM SSD市场。"
      ],
      "source_ids": [
        "AV01"
      ]
    },
    {
      "id": "enterprise-ssd-2026q3",
      "market": "企业级SSD",
      "period": "2026Q3",
      "publication_date": "2026-11-26",
      "status": "ranking_public_percentages_not_public",
      "source_url": "https://www.trendforce.com/research/download/RP261126YZ",
      "public_ranking": [
        {
          "rank": 1,
          "company_id": "samsung"
        },
        {
          "rank": 2,
          "company_id": "skhynix"
        }
      ],
      "notes": [
        "公开页确认Samsung第一、SK集团第二，Micron份额提升；完整表未公开。",
        "不依据前两名和定性描述猜后三名百分比。"
      ],
      "source_ids": [
        "AV02"
      ]
    },
    {
      "id": "ssd-controllers",
      "market": "第三方SSD主控",
      "period": null,
      "publication_date": null,
      "status": "no_same_period_comparable_full_market_table",
      "notes": [
        "公司自报的客户端、企业级、车规主控份额分母不同，不能拼成一张100%饼图。",
        "未找到截至核对日可公开逐项核对、同期间同分母的完整第三方主控市场表；缺失不等于0。"
      ],
      "company_claims": [
        {
          "company_id": "phison",
          "publication_date": "2026-11-17",
          "source_url": "https://www.phison.com/phison-launches-purpose-built-storage-solutions-for-new-space-economy/",
          "claimed_market": "全球SSD主控",
          "claim": "超过20%",
          "share_pct": null,
          "lower_bound_pct": 20,
          "basis": "企业自述；未列统计期间和独立研究分母",
          "notes": "同页另称车规主控超过40%，这是另一细分市场，不可与全球SSD主控加总。",
          "source_ids": [
            "AC031"
          ]
        },
        {
          "company_id": "siliconmotion",
          "publication_date": "2026-10",
          "source_url": "https://ir.siliconmotion.com/static-files/9dad538c-a485-4869-8db7-3a9e7583c62b",
          "claimed_market": "客户端SSD主控",
          "claim": "全球领先供应商（未给完整份额百分比）",
          "share_pct": null,
          "basis": "3Q26公司Fact Sheet；不将更旧30+%资料冒充当季实际份额",
          "source_ids": [
            "AC032"
          ]
        }
      ]
    }
  ],
  "method_source_ids": [
    "FSEC"
  ],
  "notes": [
    "不混合不同期间、不同研究机构或收入/出货分母。",
    "厂商缺失保留null；其他项只在可解释分母下算术补齐。",
    "研究机构对已发生季度的统计仍是市场估计，不等同公司审计收入。",
    "收入份额不等于技术优劣、位元份额或毛利率。"
  ]
};
