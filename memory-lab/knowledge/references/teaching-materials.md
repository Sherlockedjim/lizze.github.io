# 存储入门教学材料

知识目标：分清存储技术、产品形态与厂商，解释一次工作站存储选型。

本文件是有来源的教学转述，不是研报原文全集。AI 每次仅接收 evidence.json 中这 18 条精简材料。原始文件不被上传。厂商公开链接用于交叉核对，采集核对日期为 2026-12-02。

原始目录共 81 份文件；文本提取完成 78 份，其余见 source_inventory.json。提取不等于逐条采纳所有市场结论。

<a id="m01"></a>
## M01 存储分类与产品层级

半导体存储按断电后能否继续保留数据，分为易失性与非易失性。SRAM、DRAM 属于易失性；NAND、NOR 属于 Flash 闪存，属于非易失性。DDR、LPDDR、GDDR、HBM 是 DRAM 的不同产品路线。SSD 是包含 NAND、控制器、固件等部分的存储产品，不能与 NAND 直接并列为基础芯片类型。非易失性表示断电后可保留，并不表示无限期保存。

来源：民生证券《存储行业研究》（用户目录文件名含“研究框架202404”）
定位：PDF 第 4、5、7、13 页
原始目录相对路径：卖方资料-存储行业/【民生电子】存储行业研究框架202404.pdf
原文件 SHA-256：5d8aa749f7a16c4049c8bda46af4327ffb54eae47f28c627c9248b8b7d58a962
核验说明：原文件名含202404，封面标2023年7月16日且正文含2024时点内容，版本日期存在不一致。本课仅采纳可交叉核对的基础概念，不把日期或预测当作当前事实。

<a id="m02"></a>
## M02 DRAM 单元与刷新

典型 DRAM 单元由一个晶体管和一个电容组成，靠电容的电荷状态保存一位数据。电容存在漏电，因此需要周期性刷新。断电后无法持续维持数据。DDR 常用于电脑和服务器主存，LPDDR 面向低功耗场景，GDDR 面向图形计算，HBM 面向高带宽场景。网页的电荷百分比、等待步数和识别阈值均为自编教学模拟，不代表真实器件参数。

来源：民生证券《存储行业研究》；美光 DDR5 技术介绍
定位：研报 PDF 第 7 页；厂商页面 DRAM 定义
原始目录相对路径：卖方资料-存储行业/【民生电子】存储行业研究框架202404.pdf
原文件 SHA-256：5d8aa749f7a16c4049c8bda46af4327ffb54eae47f28c627c9248b8b7d58a962
公开核验链接：https://www.micron.com/products/memory/dram-components/ddr5-sdram

<a id="m03"></a>
## M03 HBM 的分类与 TSV 互连

HBM 是高带宽 DRAM。它将多颗 DRAM 裸片垂直堆叠，使用 TSV（硅通孔）等互连形成宽数据接口，并通过先进封装与处理器连接。它服务 AI 加速器等需要高带宽的工作内存场景，仍然是易失性存储，不能替代 SSD 对模型文件的断电保存。HBM 与 DDR 都属于 DRAM 产品路线。不能把 HBM 简化为“把普通 DDR 成品芯片叠起来”。三星、SK 海力士、美光均有 HBM 产品。

来源：中泰证券《AI 系列之 HBM AI 硬件核心 需求爆发增长》；美光 HBM 产品介绍
定位：PDF 第 17、19 页；厂商 HBM 架构定义
原始目录相对路径：卖方资料-存储行业/【中泰电子】存储/【中泰电子】AI系列之HBM：AI硬件核心，需求爆发增长.pdf
原文件 SHA-256：cd2ad83f8613b57a870d270392dba83fe63e58536a91e32b594ab9ad4e7924d2
公开核验链接：https://www.micron.com/products/memory/hbm
核验说明：技术定义使用 DRAM 裸片这一准确表述；旧研报具体世代参数不用于当前性能排名。

<a id="m04"></a>
## M04 SRAM 与 DRAM 的区别

SRAM 使用具有两个稳定状态的电路保存数据，持续供电时不需要像 DRAM 那样周期性刷新；断电仍会丢失数据。SRAM 通常有较低访问延迟，但单位容量的器件数量、面积和成本权衡不同，常用于处理器缓存，也有独立芯片产品。DRAM 典型单元用电容存电荷，需要刷新。“静态”不等于非易失性。

来源：民生证券《长鑫引领大陆 DRAM 自制浪潮 产业链有望充分受益》
定位：PDF 第 7、9 页
原始目录相对路径：卖方资料-存储行业/【中泰电子】存储/【中泰电子】半导体存储深度二：长鑫引领大陆DRAM自制浪潮，产业链有望充分受益.pdf
原文件 SHA-256：e5daed670065c3c475d73406467a78947a951d42a6726a138cb4aa4db5a5d871
核验说明：目录文件名前缀标“中泰”，正文研究院为民生证券，本课按正文归属注明。

<a id="m05"></a>
## M05 NAND 每单元位数与状态数

SLC、MLC、TLC、QLC 在本课中分别表示 NAND 每单元存储 1、2、3、4 bit。b 位二进制信息对应 2 的 b 次方种状态，因此依次需要区分 2、4、8、16 种状态。公式来自二进制位的组合数。其他条件相近时，更多状态的判读区间更密，对精度、纠错和可靠性管理的要求更高；不能据此断言具体 SSD 的全部性能。网页中的等宽色块、阈值坐标是自编示意。

来源：民生证券《存储行业研究》；铠侠 NAND 与 SSD 耐久性技术简报
定位：PDF 第 8、13 页；KIOXIA 技术简报第 2 页
原始目录相对路径：卖方资料-存储行业/【民生电子】存储行业研究框架202404.pdf
原文件 SHA-256：5d8aa749f7a16c4049c8bda46af4327ffb54eae47f28c627c9248b8b7d58a962
公开核验链接：https://americas.kioxia.com/content/dam/kioxia/en-us/business/memory/asset/KIOXIA-SSD-NAND-Endurance-Tech-Brief.pdf

<a id="m06"></a>
## M06 NAND 的保存方式与 3D 结构

NAND 是非易失性闪存，通过电荷状态改变晶体管的阈值电压并判读数据。3D NAND 把存储单元沿垂直方向组织成多层，以提高存储密度。NAND 通常以页为读写单位，以块为擦除单位。它广泛用于 SSD、UFS、eMMC、存储卡等产品。HBM 堆叠的是多颗 DRAM 裸片，而 3D NAND 的层数描述芯片内存储单元层，二者不能直接比较。

来源：民生证券《长江存储持续进阶 国产 3D NAND 加速崛起》与《存储行业研究》
定位：前者 PDF 第 9–11 页；后者第 5、8、13 页；铠侠页块操作介绍
原始目录相对路径：卖方资料-存储行业/【中泰电子】存储/【中泰电子】半导体存储深度一：长江存储持续进阶，国产3D NAND加速崛起.pdf
原文件 SHA-256：085c38a0499a190c8797bddeb616297fb387d9f23d2ee30739e9a679d61afd02
公开核验链接：https://www.kioxia.com/en-jp/rd/technology/topics/topics-51.html
核验说明：目录前缀与正文机构不一致，按正文民生证券注明；未使用旧报告的容量、速度与份额预测。

<a id="m07"></a>
## M07 Xtacking 的基本思路

长江存储（YMTC）聚焦 3D NAND。Xtacking 是其 NAND 架构技术：将存储阵列与外围电路在不同晶圆上加工，再通过键合与垂直连接等方式结合。它属于 NAND 技术路线，不是 HBM，也不属于 DRAM。该架构说明器件结构和制造方式，不能单独证明某代产品的最新市场表现。

来源：民生证券《长江存储持续进阶 国产 3D NAND 加速崛起》
定位：PDF 第 6–7 页
原始目录相对路径：卖方资料-存储行业/【中泰电子】存储/【中泰电子】半导体存储深度一：长江存储持续进阶，国产3D NAND加速崛起.pdf
原文件 SHA-256：085c38a0499a190c8797bddeb616297fb387d9f23d2ee30739e9a679d61afd02

<a id="m08"></a>
## M08 公司产品布局与产业链角色

存储技术类别、产品形态和厂商所处环节是不同维度。存储原厂、芯片设计公司、主控芯片公司、模组与品牌公司不能简单等同。兆易创新的存储业务包括 NOR Flash、SLC NAND 和利基 DRAM；其属于半导体设计公司。“利基”描述细分市场定位，不是新的存储单元原理。SSD 通常包含 NAND、主控及固件等部分，有些产品还含独立 DRAM，不能把 SSD 直接等同于一颗 NAND。

来源：民生证券《兆易创新 存储龙头稳健前行 聚焦利基市场多元成长》与《存储行业研究》
定位：兆易创新报告 PDF 第 3 页；行业研究第 13–14 页
原始目录相对路径：兆易创新/20250124-民生证券-兆易创新-603986-深度报告：存储龙头稳健前行，聚焦利基市场多元成长.pdf
原文件 SHA-256：a15239645e10967f270d2663d50b0f699b3abc1f22db1b78d6d61280ec5974b7

<a id="m09"></a>
## M09 NOR 与 XIP

NOR 与 NAND 同属于非易失性闪存，常用于启动代码、固件和少量数据。NOR 的访问组织适合随机读取；在合适的器件、总线和处理器支持下可实现 XIP（Execute In Place，就地执行），即从闪存直接执行代码。兆易创新 GD25、GD55 是 SPI NOR 产品系列，SPI 为串行接口。接口线数和每单元存储位数是不同概念。

来源：民生证券《存储行业研究》；兆易创新 SPI NOR 产品页
定位：研报 PDF 第 9 页；厂商产品说明
原始目录相对路径：卖方资料-存储行业/【民生电子】存储行业研究框架202404.pdf
原文件 SHA-256：5d8aa749f7a16c4049c8bda46af4327ffb54eae47f28c627c9248b8b7d58a962
公开核验链接：https://www.gigadevice.com/product/flash/spi-nor-flash

<a id="m10"></a>
## M10 HBM 堆叠封装工艺

HBM 的工艺环节包括 TSV、微凸点和堆叠键合等。MR-MUF 是 SK 海力士采用的 HBM 堆叠封装工艺路线；TC-NCF 是另一条堆叠封装工艺路线。这些是封装和连接技术名称，不是与 DRAM、NAND 并列的基础存储类别。带宽、功耗、散热、良率和成本需要共同权衡。本课不提供任何具体世代的精确性能、成本或良率参数。

来源：中泰证券《AI 系列之 HBM AI 硬件核心 需求爆发增长》
定位：PDF 第 21、28–29 页
原始目录相对路径：卖方资料-存储行业/【中泰电子】存储/【中泰电子】AI系列之HBM：AI硬件核心，需求爆发增长.pdf
原文件 SHA-256：cd2ad83f8613b57a870d270392dba83fe63e58536a91e32b594ab9ad4e7924d2

<a id="m11"></a>
## M11 三星 海力士 美光的产品对应

三星电子、SK 海力士、美光均有 DRAM 与 NAND 产品布局，并提供 HBM 产品。三星的 DDR、LPDDR、HBM 属于 DRAM 路线；V-NAND 是其垂直 NAND 技术品牌。SK 海力士的 HBM 与 MR-MUF 分别对应产品与封装工艺；其也有 NAND 产品。美光同时布局 DDR、LPDDR、HBM 和 3D NAND。同一家公司可以跨类别，以下列示不表示即时市占率排序。

来源：民生证券《存储行业研究》；中泰 HBM 报告；三星存储业务介绍
定位：行业研究 PDF 第 14 页；HBM 报告第 17 页；厂商产品布局
原始目录相对路径：卖方资料-存储行业/【民生电子】存储行业研究框架202404.pdf
原文件 SHA-256：5d8aa749f7a16c4049c8bda46af4327ffb54eae47f28c627c9248b8b7d58a962
公开核验链接：https://semiconductor.samsung.com/about-us/business-area/memory/

<a id="m12"></a>
## M12 长鑫与长江的区分

长鑫存储（CXMT）是 DRAM 厂商，产品路线包括 DDR 和 LPDDR；其公开资料展示 DDR5 与 LPDDR5X 产品。长江存储（YMTC）聚焦 3D NAND，代表架构是 Xtacking。名称相近不表示产品原理相同。本课不根据旧报告中的产能规划或预测判断目前的产量、份额与技术排名。

来源：用户提供的民生长鑫专题研报；长鑫存储官方产品新闻
定位：研报 PDF 第 4、7 页；官方 2025-11-23 产品介绍
原始目录相对路径：卖方资料-存储行业/【中泰电子】存储/【中泰电子】半导体存储深度二：长鑫引领大陆DRAM自制浪潮，产业链有望充分受益.pdf
原文件 SHA-256：e5daed670065c3c475d73406467a78947a951d42a6726a138cb4aa4db5a5d871
公开核验链接：https://www.cxmt.com/en/news/info_20.html

<a id="m13"></a>
## M13 铠侠与闪迪的 NAND 技术

铠侠（KIOXIA）与 Sandisk（闪迪）共同开发 BiCS FLASH 3D NAND 技术体系。BiCS FLASH 是技术品牌；NAND 是存储类别；SSD 是产品形态。Sandisk 已于 2025 年从 Western Digital 分拆为独立公司；旧研报的公司口径应注明历史背景，不直接用于当前公司归属。本课只介绍基础技术对应，不提供最新量产、客户认证或市占率判断。

来源：KIOXIA / Sandisk 联合技术公告；Sandisk 公司分拆说明
定位：2026-08-04 联合技术公告；官方 Separation FAQ
公开核验链接：https://www.sandisk.com/company/newsroom/press-releases/2026/2026-08-04-new-3d-flash-memory-technology-from-kioxia-and-sandisk-qlc-nand
核验说明：分拆补充核验：https://www.sandisk.com/sandisk-separation-faqs

<a id="m14"></a>
## M14 长江存储 NAND 产品核验

长江存储公开产品资料将 X3-9070 描述为基于 Xtacking 3.0 的 TLC 3D NAND。这里用来交叉核对“长江存储—Xtacking—NAND”的对应关系，不把该产品作为最新产品或最新层数的证明。

来源：长江存储官方产品资料
定位：X3-9070 产品介绍
公开核验链接：https://www.ymtc.com/en/products/47.html?cat=35

<a id="m15"></a>
## M15 华邦的利基存储产品

华邦电子（Winbond）提供 Specialty DRAM、Mobile DRAM 以及 Code Storage Flash 等产品。其官方产品指南列有 Serial NOR 与 SLC NAND。因此它可作为 NOR、利基 DRAM、SLC NAND 的对应厂商示例。列示产品布局不等于对当前市占率或全部产品先进程度进行排名。

来源：华邦电子官方产品指南与技术 FAQ
定位：产品指南 Code Storage Flash Memory；Technical FAQ
公开核验链接：https://www.winbond.com/export/sites/winbond/product-selection-guide/file/2021-Winbond-Product-Selection-Guide-EN.pdf?__locale=uk

<a id="m16"></a>
## M16 旺宏的非易失性存储产品

旺宏电子（Macronix）提供 Serial NOR、Parallel NOR、OctaFlash 等 NOR 产品和 SLC NAND 等非易失性存储产品。Octal / Octa 描述接口产品路线，不表示一个存储单元保存 8 bit。本课用旺宏作为 NOR 与 SLC NAND 的厂商对应示例。

来源：旺宏电子官方产品资料
定位：Serial NOR 产品页与产品导航
公开核验链接：https://www.macronix.com/en-us/products/NOR-Flash/Serial-NOR-Flash

<a id="m17"></a>
## M17 ISSI 的独立存储产品

ISSI 提供独立 SRAM 与 DRAM 产品。其 SRAM 产品包括高速异步 SRAM 和同步 SRAM 等，DRAM 产品覆盖 DDR 和低功耗系列。独立 SRAM 芯片市场与 CPU / GPU 内部集成缓存并不是同一个统计范围，因此本课只列代表产品，不给全部 SRAM 排统一龙头名次。

来源：ISSI 官方 Long-Term Support Memory Solutions
定位：DRAM 与 SRAM 产品清单
公开核验链接：https://blog.issi.com/long-term-support-memory-solutions/

<a id="m18"></a>
## M18 英飞凌的存储产品

英飞凌（Infineon）的存储产品包括 NOR Flash、SRAM 等，也有 pSRAM、nvSRAM、F-RAM 等其他产品。本课仅取 SRAM 和 NOR 作为对应示例，不能把所有名称都当作普通 SRAM 的同义词。大量 SRAM 还集成于处理器内部，不应直接与独立 SRAM 厂商市场混为一谈。

来源：英飞凌官方 Memories 产品页
定位：存储产品组合
公开核验链接：https://www.infineon.com/products/memories
