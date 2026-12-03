# 预置作品与海报

在 `data/catalog.js` 的 `works` 数组添加一项即可预置作品；无需同时添加地点。作品会出现在“热门作品”列表，地点数和截图数显示为 0。有人投稿并审核通过后，地点会自动关联作品。`type` 可填 `drama`（电视剧）、`movie`（电影）或 `variety`（综艺）；旧条目未填时默认电视剧。

```js
{ id: 'example-drama', title: '中文剧名', original: '한국어 제목', year: '2025', color: '#6d8293', poster: './assets/posters/example-drama-600w.webp' }
```

`id` 必须唯一，发布后不要改动。`poster` 可以是 HTTPS 图片链接或项目内的 `./assets/` 路径；没有授权可用的海报时填 `null`，页面会显示剧名占位封面。项目内图片放进 `assets/posters/`，静态构建会一起复制。投稿新作品时也可上传海报；图片和海报都需确认展示许可，署名可选。不要直接引用其他站点的受限海报文件。

本机放海报的具体位置是 `D:\code\kdrama\assets\posters\`。例如存入 `queen-of-tears-600w.webp` 后，把作品的 `poster` 改成 `./assets/posters/queen-of-tears-600w.webp`；提交并推送仓库后，GitHub Pages 才会显示图片。文件名建议只用英文字母、数字和连字符。已预置作品的海报目前通过此方式加入；投稿表单的海报上传只用于投稿新增作品。

## 图片体积规范

- 海报：600 px 宽 WebP（质量 80），单张 ≤ 200 KB；命名 `<作品id>-600w.webp`。
- 场景图：最长边 ≤ 1280 px、保持原宽不放大，WebP（质量 82），单张 ≤ 400 KB；命名 `<原名>-<实际宽度>w.webp`。
- 新增或替换图片后运行 `node tools/check-assets.cjs`；`assets/` 总量上限 20 MB，超限会被 CI 拒绝。
- 投稿图片仍走 Issue 附件，不要下载后提交进 `assets/`；只有确认授权、且需要长期放进仓库的图片才进 `assets/`。
- 仅处理新增或替换的图片，按上述规格另存后更新引用。旧的全目录重复压缩工具已移除，避免生成重复文件。

目前 154 部预置作品均有海报。海报随仓库的静态网站发布。旧投稿服务中已审核的注文津图片已迁入 `assets/scenes/`。今后访客投稿的场景图片与作品海报改由 GitHub 托管：投稿时把图片拖进 Issue 正文的对应区块，GitHub 会保存为 user-attachments 链接；审核通过并发布后，地图直接引用该链接。这些附件不会进入仓库，也不会出现在本地 `assets/posters/` 文件夹。

《我的有罪之人》《请回答1988》《未知的首尔》《眼泪女王》的韩文名已按 [tvN 官方作品页](https://tvn.cjenm.com/ko/Love-in-Disguise/)、[请回答1988](https://tvn.cjenm.com/ko/reply1988/about/)、[未知的首尔](https://tvn.cjenm.com/ko/Our-Unwritten-Seoul/) 与[眼泪女王](https://tvn.cjenm.com/ko/queenoftears/) 核对。

地标的 `group` 字段可选。同一作品的多个机位填相同的分组名，例如 `南山塔`；不填则归入“未分组”。场景的 `episode` 字段用于“集数”页；不填则归入“未分组”。

## 2026-11-07 新增的待投稿作品

只预置作品，不预置未经核验的取景地。“那年夏天”“偶然遇见的一天”“半之半”已作为搜索别名，目录显示经发行方或播出方核对的名称。`Cheer Up` 指 SBS 2022 年的《치얼업》；《柔美的细胞小将》按三季分别建档，便于以后按集数收集地点。

| 目录名称 | 韩文原名 | 名称核对来源 |
| --- | --- | --- |
| 春夜 | 봄밤 | [MBC](https://www.imbc.com/broad/tv/drama/onespringnight/) |
| 那年，我们的夏天 | 그 해 우리는 | [SBS](https://programs.sbs.co.kr/drama/ourbelovedsummer/main) |
| 五月的青春 | 오월의 청춘 | [KBS](https://program.kbs.co.kr/2tv/drama/youthofmay/pc/index.html) |
| 偶然发现的一天 | 어쩌다 발견한 하루 | [MBC 中文作品页](https://content.mbc.co.kr/program/drama/3451760_64286.html) |
| 一半的一半 | 반의 반 | [tvN](https://tvn.cjenm.com/ko/yourmind/) |
| 听见你的声音 | 너의 목소리가 들려 | [SBS](https://programs.sbs.co.kr/drama/parkhyeryun/about/50355) |
| 当你沉睡时 | 당신이 잠든 사이에 | [SBS](https://programs.sbs.co.kr/drama/wyws/vods/50566?order=old) |
| 都市男女的爱情法则 | 도시남녀의 사랑법 | [Netflix](https://about.netflix.com/ko/news/netflix-brings-a-variety-of-entertainment-with-7-new-korean-films-and-series) |
| 柔美的细胞小将 第1季 | 유미의 세포들 | [TVING](https://www.tving.com/contents/E003605499) |
| 柔美的细胞小将 第2季 | 유미의 세포들 시즌2 | [TVING](https://www.tving.com/contents/E003745734) |
| 柔美的细胞小将 第3季 | 유미의 세포들 시즌3 | [TVING](https://www.tving.com/contents/E004527136) |
| 爱情怎么翻译？ | 이 사랑 통역 되나요? | [Netflix 中文作品页](https://www.netflix.com/sg-zh/title/81697769) |
| 举重妖精金福珠 | 역도요정 김복주 | [MBC 中文作品页](https://content.mbc.co.kr/program/drama/2915298_64286.html) |
| 大力女子都奉顺 | 힘쎈여자 도봉순 | [JTBC](https://mtv.jtbc.co.kr/plan/pr10010452) |
| Healer | 힐러 | [KBS](https://program.kbs.co.kr/2tv/drama/healer/pc/index.html) |
| 现在拨打的电话 | 지금 거신 전화는 | [MBC](https://content.mbc.co.kr/program/drama/3867863_64284.html) |
| Cheer Up | 치얼업 | [SBS](https://programs.sbs.co.kr/drama/cheerup/about/72138) |

新加入的 17 张本地海报已经对应到本节作品；《眼泪女王》尚无本地海报。网上找到的宣传海报使用前仍需确认展示许可。

## 2026-11-07 扩充作品目录

新增 72 个作品：59 部电视剧、6 部电影、7 档综艺；“浪漫的体制”重复出现一次，目录只收录一条。输入“格鲁纳酒店”可找到《德鲁纳酒店》，输入“浪漫的体制”可找到《浪漫的体质》；输入“在你灿烂的季节”可找到 MBC 使用的《在你灿烂的季节里》。电影和综艺在左侧作品卡片上分别显示类型标记。取景地仍需投稿或核验后才增加。

易混淆的新作品名称核对：[MBC《在你灿烂的季节里》](https://content.mbc.co.kr/program/drama/3900279_64286.html)、[MBC《21世纪大君夫人》](https://content.mbc.co.kr/program/drama/3900427_64286.html)、[Netflix《铁拳教育》](https://www.netflix.com/sg-zh/title/81947300)、[Netflix《我的王室死对头》](https://www.netflix.com/sg-zh/title/82682323)、[Netflix《Girigo：夺命许愿》](https://www.netflix.com/sg-zh/title/81975196)、[TVING《灵指》](https://www.tving.com/contents/P001776979)。

维基百科词条中的海报经常是该站按非自由使用规则上传的图片，不能凭词条上能看到就复制到本站。应先打开图片描述页，确认文件位于 Wikimedia Commons、许可允许再利用，并遵守署名等条件；未确认授权的作品保留占位封面。[Wikimedia Commons 站外复用指南](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en)

## 地图三语片名

地图使用目录的 `title`、`original` 和 `titleEn` 显示中、韩、英片名。平台译名因地区而异时，中文界面优先使用本项目选定的片名，包括《我的有罪之人》《钢铁少女团》《灵指》《现在拨打的电话》《向你奔去的速度493km》《昆池岩》和《出差十五夜》。旧译名可写入 `aliases` 供搜索，例如搜索「伪装恋爱」可找到《我的有罪之人》。新投稿缺少英文发行名时，地图沿用原名。

| 中文 | 韩文 | 英文 | 名称来源 |
| --- | --- | --- | --- |
| 梨泰院 Class | 이태원 클라쓰 | Itaewon Class | [发行资料](https://www.netflix.com/title/81193309) · [中文](https://www.netflix.com/tw/title/81193309) |
| 海岸村恰恰恰 | 갯마을 차차차 | Hometown Cha-Cha-Cha | [发行资料](https://www.netflix.com/title/81473182) · [中文](https://www.netflix.com/sg-zh/title/81473182) |
| 孤单又灿烂的神－鬼怪 | 쓸쓸하고 찬란하神－도깨비 | Guardian: The Lonely and Great God | [发行资料](https://www.cjenm.com/en/featured-contents/guardian--the-lonely-and-great-god/) · [中文](https://www.viki.com/tv/31706c-guardian-the-lonely-and-great-god?locale=zh) |
| 爱的迫降 | 사랑의 불시착 | Crash Landing on You | [发行资料](https://www.cjenm.com/en/featured-contents/crash-landing-on-you/) |
| 黑暗荣耀 | 더 글로리 | The Glory | [发行资料](https://www.netflix.com/title/81519223) · [中文](https://www.netflix.com/hk/title/81519223) |
| 非常律师禹英禑 | 이상한 변호사 우영우 | Extraordinary Attorney Woo | [发行资料](https://www.netflix.com/title/81518991) · [中文](https://about.netflix.com/zh_cn/news/extraordinary-attorney-woo) |
| 泪之女王 | 눈물의 여왕 | Queen of Tears | [发行资料](https://www.cjenm.com/en/featured-contents/queen-of-tears/) · [中文](https://www.netflix.com/hk/title/81707950) |
| 背着善宰跑 | 선재 업고 튀어 | Lovely Runner | [发行资料](https://www.netflix.com/title/81914565) · [中文](https://www.netflix.com/tw/title/81914565) |
| 我的有罪之人 | 나의 유죄인간 | Love in Disguise | [发行资料](https://www.cjenm.com/en/featured-contents/love-in-disguise/) · [中文](https://www.primevideo.com/-/zh_TW/detail/0INEYNSINLQC82ZUIFLK7VNV09) |
| 请回答1988 | 응답하라 1988 | Reply 1988 | [发行资料](https://www.cjenm.com/en/featured-contents/reply-1988/) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=135676&id=&lang=c&menu_cate=enternews) |
| 未知的首尔 | 미지의 서울 | Our Unwritten Seoul | [发行资料](https://www.netflix.com/title/82024804) · [中文](https://www.netflix.com/hk/title/82024804) |
| 春夜 | 봄밤 | One Spring Night | [发行资料](https://www.netflix.com/title/81094069) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=459048&id=&lang=c&menu_cate=) |
| 那年，我们的夏天 | 그 해 우리는 | Our Beloved Summer | [发行资料](https://www.netflix.com/Title/81486372) · [中文](https://www.netflix.com/tw/title/81486372) |
| 五月的青春 | 오월의 청춘 | Youth of May | [发行资料](https://www.netflix.com/title/81502688) · [中文](https://www.viki.com/tv/37807c-youth-of-may?locale=zh) |
| 偶然发现的一天 | 어쩌다 발견한 하루 | Extraordinary You | [发行资料](https://tv.apple.com/kr/show/extraordinary-you/umc.cmc.3z13rcce9gqjnbjxnar3iofq?l=en) · [中文](https://content.mbc.co.kr/program/drama/3451760_64286.html) |
| 一半的一半 | 반의 반 | A Piece of Your Mind | [发行资料](https://www.viki.com/tv/36982c-a-piece) · [中文](https://wetv.vip/zh-cn/play/6126zyb9vu34onm/j00333u5o98-ep02_30s) |
| 听见你的声音 | 너의 목소리가 들려 | I Hear Your Voice | [发行资料](https://www.netflix.com/title/80039909) · [中文](https://www.viki.com/tv/12147c-i-hear-your-?locale=zh) |
| 当你沉睡时 | 당신이 잠든 사이에 | While You Were Sleeping | [发行资料](https://www.viki.com/tv/33538c-while-you-were-sleeping-series) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=450033&lang=c) |
| 都市男女爱情法 | 도시남녀의 사랑법 | Lovestruck in the City | [发行资料](https://www.netflix.com/title/81340910) · [中文](https://www.netflix.com/sg-zh/title/81340910) |
| 柔美的细胞小将 第1季 | 유미의 세포들 | Yumi's Cells | [发行资料](https://www.viki.com/tv/38034c-yumis-cells-series) · [中文](https://tv.apple.com/sg/show/%E6%9F%94%E7%BE%8E%E7%9A%84%E7%BB%86%E8%83%9E%E5%B0%8F%E5%B0%86/umc.cmc.ll9sw77hsq7gkz7lbslta3no?l=zh) |
| 柔美的细胞小将 第2季 | 유미의 세포들 시즌2 | Yumi's Cells 2 | [发行资料](https://www.viki.com/tv/38564c-yumis-cells-2?locale=en) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=458054&lang=c) |
| 柔美的细胞小将 第3季 | 유미의 세포들 시즌3 | Yumi's Cells 3 | [发行资料](https://www.viki.com/tv/41461c-yumis-cells-3) · [中文](https://www.viki.com/tv/41461c-yumis-cells-3?locale=zh) |
| 爱情怎么翻译？ | 이 사랑 통역 되나요? | Can This Love Be Translated? | [发行资料](https://www.netflix.com/title/81697769) · [中文](https://www.netflix.com/sg-zh/title/81697769) |
| 举重妖精金福珠 | 역도요정 김복주 | Weightlifting Fairy, Kim Bok-joo | [发行资料](https://content.mbc.co.kr/program/drama/2915298_64285.html) · [中文](https://content.mbc.co.kr/program/drama/2915298_64286.html) |
| 大力女子都奉顺 | 힘쎈여자 도봉순 | Strong Woman Do Bong Soon | [发行资料](https://www.viki.com/tv/32311c-strong-women-do-bong-soon) · [中文](https://www.viki.com/tv/32311c-strong-woman-do-bong?locale=zh) |
| Healer | 힐러 | Healer | [发行资料](https://www.viki.com/tv/23730c-healer) · [中文](https://www.viki.com/tv/23730c-healer?locale=zh) |
| 现在拨打的电话 | 지금 거신 전화는 | When the Phone Rings | [发行资料](https://www.netflix.com/title/81912961) · [中文](https://content.mbc.co.kr/program/drama/3867863_64286.html) |
| Cheer Up | 치얼업 | Cheer Up | [发行资料](https://www.netflix.com/title/81610940) · [中文](https://www.viki.com/tv/28848c-cheer-up%3Flocale%3Did) |
| 在你灿烂的季节里 | 찬란한 너의 계절에 | In Your Radiant Season | [发行资料](https://www.disneyplus.com/en-kr/browse/entity-47f7f334-470b-4b25-982a-e49e4d581cfb) · [中文](https://content.mbc.co.kr/program/drama/3900279_64286.html) |
| 苦尽柑来遇见你 | 폭싹 속았수다 | When Life Gives You Tangerines | [发行资料](https://www.netflix.com/title/81681535) · [中文](https://www.netflix.com/sg-zh/title/81681535) |
| 21世纪大君夫人 | 21세기 대군부인 | Perfect Crown | [发行资料](https://content.mbc.co.kr/program/drama/3900427_64285.html) · [中文](https://content.mbc.co.kr/program/drama/3900427_64286.html) |
| 我的ID是江南美人 | 내 아이디는 강남미인 | My ID is Gangnam Beauty | [发行资料](https://www.netflix.com/title/81030026) · [中文](https://www.viki.com/tv/36424c-my-id-is-gangnam-beauty?locale=zh) |
| 顶楼 | 펜트하우스 | The Penthouse: War in Life | [发行资料](https://tv.apple.com/us/show/the-penthouse-war-in-life/umc.cmc.2ns9ob5xrxz49ctlrw2ztlr02) · [中文](https://www.viki.com/tv/37381c-the-penthouse?locale=zh) |
| 雪降花 | 설강화 | Snowdrop | [发行资料](https://tv.apple.com/kr/show/snowdrop/umc.cmc.45k9h4nzgrox23xo4cy07ml4h?l=en) · [中文](https://tv.apple.com/hk/show/%E9%9B%AA%E9%99%8D%E8%8A%B1/umc.cmc.45k9h4nzgrox23xo4cy07ml4h) |
| 浪漫医生金师傅 | 낭만닥터 김사부 | Dr. Romantic | [发行资料](https://www.disneyplus.com/en-kr/browse/entity-ff110180-467a-46b6-bcf9-e9455e3fadf6) · [中文](https://www.viki.com/tv/36929c-dr-romantic?locale=zh) |
| 亲爱的X | 친애하는 X | Dear X | [发行资料](https://www.cjenm.com/en/featured-contents/dear-x/) · [中文](https://www.viki.com/tv/41238c-dear-x?locale=zh) |
| 与恶魔有约 | 마이 데몬 | My Demon | [发行资料](https://www.netflix.com/title/81716080) · [中文](https://www.netflix.com/sg-zh/title/81716080) |
| 奔向爱情 | 런 온 | Run On | [发行资料](https://www.netflix.com/title/81318872) · [中文](https://www.netflix.com/sg-zh/title/81318872) |
| 女神降临 | 여신강림 | True Beauty | [发行资料](https://www.cjenm.com/en/featured-contents/true-beauty/) · [中文](https://www.viki.com/tv/37374c-true-beauty?locale=zh) |
| 安娜 | 안나 | Anna | [发行资料](https://www.primevideo.com/detail/0OYWX2YZIRZ00BTZEEHSF29UU9) · [中文](https://www.primevideo.com/-/zh/detail/0OYWX2YZIRZ00BTZEEHSF29UU9) |
| 我们的浪漫电影 | 멜로무비 | Melo Movie | [发行资料](https://www.netflix.com/title/81720593) · [中文](https://www.netflix.com/sg-zh/title/81720593) |
| 闪亮的西瓜 | 반짝이는 워터멜론 | Twinkling Watermelon | [发行资料](https://www.cjenm.com/en/featured-contents/twinkling-watermelon/) · [中文](https://www.netflix.com/tw/title/82006291) |
| 灵指 | 스피릿 핑거스 | Spirit Fingers | [发行资料](https://www.viki.com/tv/41232c-spirit-fingers) |
| 流星 | 별똥별 | Sh**ting Stars | [发行资料](https://www.cjenm.com/en/featured-contents/shting-stars/) · [中文](https://www.viki.com/tv/38405c-shting-stars-series?locale=zh) |
| 德鲁纳酒店 | 호텔 델루나 | Hotel Del Luna | [发行资料](https://www.cjenm.com/en/featured-contents/hotel-del-luna/) · [中文](https://www.viki.com/tv/36667c-hotel-del-luna?locale=zh) |
| 清潭国际高中 | 청담국제고등학교 | Bitch X Rich | [发行资料](https://www.viki.com/tv/41085c-bitch-x-rich) · [中文](https://www.netflix.com/sg-zh/title/81683734) |
| 无人岛的 Diva | 무인도의 디바 | Castaway Diva | [发行资料](https://www.cjenm.com/en/featured-contents/castaway-diva/) · [中文](https://www.netflix.com/sg-zh/title/81701128) |
| 继承者们 | 상속자들 | The Heirs | [发行资料](https://www.primevideo.com/region/na/detail/0JGMHU0XSUL4Y4S0TOHDITAFCF) · [中文](https://www.viki.com/tv/12699c-hei?locale=zh) |
| 蓝色大海的传说 | 푸른 바다의 전설 | The Legend of the Blue Sea | [发行资料](https://www.netflix.com/title/81012551) · [中文](https://www.viki.com/tv/32240c-the-legend-of-the-blue-sea?locale=zh) |
| 来自星星的你 | 별에서 온 그대 | My Love from the Star | [发行资料](https://tv.apple.com/kr/show/my-love-from-the-star/umc.cmc.46pq74mss2n7mgta60xyr84y1?l=en) · [中文](https://www.viki.com/tv/20503c-my-love?locale=zh) |
| 照明商店 | 조명가게 | Light Shop | [发行资料](https://tv.apple.com/hk/show/light-shop/umc.cmc.6my6hmjupbdkqiwblnjevkdtn?l=en) · [中文](https://tv.apple.com/tw/show/%E7%85%A7%E6%98%8E%E5%95%86%E5%BA%97/umc.cmc.6my6hmjupbdkqiwblnjevkdtn) |
| 社内相亲 | 사내 맞선 | Business Proposal | [发行资料](https://www.netflix.com/title/81509440) · [中文](https://www.netflix.com/tw/title/81509440) |
| 哲仁王后 | 철인왕후 | Mr. Queen | [发行资料](https://www.netflix.com/title/81422314) · [中文](https://www.netflix.com/hk/title/81422314) |
| 复仇笔记 | 복수노트 | Sweet Revenge | [发行资料](https://tv.apple.com/kr/show/sweet-revenge/umc.cmc.3uc8g87zi3f8nkilkje7wfbwx?l=en) · [中文](https://www.linetv.tw/drama/9868/eps/1?source=NAVBAR) |
| 内在美 | 뷰티 인사이드 | The Beauty Inside | [发行资料](https://tv.apple.com/kr/show/the-beauty-inside/umc.cmc.2n6k786nmdozdu882lbkrvalb?l=en) · [中文](https://www.viki.com/tv/36421c-beauty-inside?locale=zh) |
| W–两个世界 | W - 두 개의 세계 | W – Two Worlds Apart | [发行资料](https://content.mbc.co.kr/program/drama/2860433_64284.html) · [中文](https://content.mbc.co.kr/program/drama/2860433_64286.html) |
| Who Are You-学校2015 | 후아유 - 학교 2015 | Who Are You: School 2015 | [发行资料](https://tv.apple.com/gb/show/who-are-you-school-2015/umc.cmc.1m5l9h26fz483sjlilreitgxu?ctx_agid=976e7ebd) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=135672&id=&lang=c&menu_cate=enternews) |
| 太阳的后裔 | 태양의 후예 | Descendants of the Sun | [发行资料](https://www.netflix.com/title/80123798) · [中文](https://www.viki.com/tv/23205c-descendants-of-the-sun?locale=zh) |
| 匹诺曹 | 피노키오 | Pinocchio | [发行资料](https://www.viki.com/tv/23066c-pinocchio-series) · [中文](https://www.viki.com/tv/23066c-pinocchio?locale=zh) |
| 某一天灭亡来到我家门前 | 어느 날 우리 집 현관으로 멸망이 들어왔다 | Doom at Your Service | [发行资料](https://www.netflix.com/title/81488912) · [中文](https://www.viki.com/tv/37776c-doom-at-your-service?locale=zh) |
| 秘密花园 | 시크릿 가든 | Secret Garden | [发行资料](https://www.netflix.com/title/70215459) · [中文](https://www.viki.com/tv/1565c-secret-garden?locale=zh) |
| 步步惊心：丽 | 달의 연인 - 보보경심 려 | Moon Lovers: Scarlet Heart Ryeo | [发行资料](https://tv.apple.com/kr/show/moon-lovers-scarlet-heart-ryeo/umc.cmc.49s5zmij06l1x9dcyzgxlsdqp?l=en) · [中文](https://www.viki.com/tv/40923c-moon-lovers-scarlet-heart-ryeo?locale=zh) |
| 二十五，二十一 | 스물다섯 스물하나 | Twenty Five Twenty One | [发行资料](https://cjenm.com/en/featured-contents/twenty-five-twenty-one/) · [中文](https://www.netflix.com/tw/title/81517168) |
| 金秘书为何那样 | 김비서가 왜 그럴까 | What's Wrong With Secretary Kim | [发行资料](https://www.cjenm.com/en/featured-contents/whats-wrong-with-secretary-kim/) · [中文](https://www.viki.com/tv/35835c-whats-wrong-with-secretary-kim?locale=zh) |
| 浪漫的体质 | 멜로가 체질 | Be Melodramatic | [发行资料](https://www.netflix.com/title/81211284) · [中文](https://www.netflix.com/tw/title/81211284) |
| 铁拳教育 | 참교육 | Teach You a Lesson | [发行资料](https://www.netflix.com/title/81947300) · [中文](https://www.netflix.com/sg-zh/title/81947300) |
| 超能路人甲 | 원더풀스 | The WONDERfools | [发行资料](https://about.netflix.com/en/news/the-wonder-fools-premieres-may-15) · [中文](https://www.netflix.com/hk/title/81948067) |
| 我的王室死对头 | 멋진 신세계 | My Royal Nemesis | [发行资料](https://www.netflix.com/title/82682323) · [中文](https://www.netflix.com/sg-zh/title/82682323) |
| 没关系，是爱情啊 | 괜찮아, 사랑이야 | It's Okay, That's Love | [发行资料](https://www.primevideo.com/detail/0FP43VQ163B2ZHH1I47FUAVBUH) · [中文](https://www.viki.com/tv/22719c-its-okay-thats-love) |
| 虽然是精神病但没关系 | 사이코지만 괜찮아 | It's Okay to Not Be Okay | [发行资料](https://www.cjenm.com/en/featured-contents/its-okay-to-not-be-okay/) · [中文](https://www.netflix.com/sg-zh/title/81243992) |
| 哦我的鬼神大人 | 오 나의 귀신님 | Oh My Ghost | [发行资料](https://www.viki.com/tv/27709c-oh-my-ghost%3Flocale%3Des) · [中文](https://www.iq.com/album/%E5%93%A6%E6%88%91%E7%9A%84%E9%AC%BC%E7%A5%9E%E5%A4%A7%E4%BA%BA-2015-19rrhbhrt1?lang=zh_cn) |
| 20世纪少女 | 20세기 소녀 | 20th Century Girl | [发行资料](https://www.netflix.com/title/81472752) · [中文](https://www.netflix.com/hk/title/81472752) |
| 重返18岁 | 18 어게인 | 18 Again | [发行资料](https://tv.apple.com/kr/show/18-again/umc.cmc.nim6rwx76diqp0juj75wvxoh?l=en) · [中文](https://www.iq.com/wiki/zh_tw/album/%E9%87%8D%E8%BF%9418%E6%AD%B2-2020-1v34zbrgil1) |
| 我的大叔 | 나의 아저씨 | My Mister | [发行资料](https://www.cjenm.com/en/featured-contents/my-mister/) · [中文](https://www.netflix.com/hk/title/81267691) |
| 三流之路 | 쌈, 마이웨이 | Fight for My Way | [发行资料](https://www.netflix.com/title/81093126) · [中文](https://www.netflix.com/sg-zh/title/81093126) |
| 瑞草洞 | 서초동 | Law and the City | [发行资料](https://www.cjenm.com/en/featured-contents/law-and-the-city/) · [中文](https://www.iq.com/album/%E7%91%9E%E8%8D%89%E6%B4%9E-2025-17kpyyqe26t?lang=zh_tw) |
| 努力克服自卑的我们 | 모두가 자신의 무가치함과 싸우고 있다 | We Are All Trying Here | [发行资料](https://www.netflix.com/title/82189639) · [中文](https://www.netflix.com/sg-zh/title/82189639) |
| 恶之花 | 악의 꽃 | Flower of Evil | [发行资料](https://www.viki.com/tv/37073c-flower-of-evil-series) · [中文](https://www.viki.com/tv/37073c-flower-of-evilBTS?locale=zh) |
| Girigo：夺命许愿 | 기리고 | If Wishes Could Kill | [发行资料](https://www.netflix.com/title/81975196) · [中文](https://www.netflix.com/sg-zh/title/81975196) |
| 机智医生生活 | 슬기로운 의사생활 | Hospital Playlist | [发行资料](https://www.cjenm.com/en/featured-contents/hospital-playlist/) · [中文](https://www.netflix.com/tw/title/81239224) |
| 我的解放日志 | 나의 해방일지 | My Liberation Notes | [发行资料](https://www.netflix.com/title/81568411) · [中文](https://www.netflix.com/sg-zh/title/81568411) |
| 欢迎回到三达里 | 웰컴투 삼달리 | Welcome to Samdal-ri | [发行资料](https://www.netflix.com/title/81697983) · [中文](https://www.netflix.com/hk/title/81697983) |
| 天气好的话，我会去找你 | 날씨가 좋으면 찾아가겠어요 | When the Weather Is Fine | [发行资料](https://www.netflix.com/title/81296714) · [中文](https://www.viki.com/tv/36913c-ill-go-to-you-when-weather-is-nice?locale=zh) |
| 善意的竞争 | 선의의 경쟁 | Friendly Rivalry | [发行资料](https://www.netflix.com/title/82036243) · [中文](https://www.viki.com/tv/40959c-friendly-rivalry?locale=zh) |
| 无理的前进 | 발칙하게 고고 | Sassy, Go Go | [发行资料](https://www.netflix.com/title/81074634) · [中文](https://www.viki.com/tv/28848c) |
| 妈妈朋友的儿子 | 엄마친구아들 | Love Next Door | [发行资料](https://www.netflix.com/title/81739044) · [中文](https://www.netflix.com/tw/title/81739044) |
| 云画的月光 | 구르미 그린 달빛 | Love in the Moonlight | [发行资料](https://www.kocowa.com/en_us/season/202617/love-in-the-moonlight) · [中文](https://www.viki.com/tv/30308c-love-in-the-moonlight?locale=zh) |
| 甜蜜家园 | 스위트홈 | Sweet Home | [发行资料](https://www.netflix.com/title/81061734) · [中文](https://about.netflix.com/zh_cn/news/director-lee-eung-bok-to-return-with-new-netflix-original-series-sweet-home) |
| 82年生的金智英 | 82년생 김지영 | KIM JI-YOUNG, BORN 1982 | [发行资料](https://www.koreanfilm.or.kr/eng/news/newfilm.jsp?mode=VIEW&seq=373) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=371899&lang=c) |
| 寄生虫 | 기생충 | Parasite | [发行资料](https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20183782) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=463947&id=&lang=c&menu_cate=history) |
| 魔女 | 마녀 | The Witch: Part 1. The Subversion | [发行资料](https://www.koreanfilm.or.kr/eng/news/newfilm.jsp?mode=VIEW&pageIndex=1&seq=319) |
| 釜山行 | 부산행 | Train to Busan | [发行资料](https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?XG5lm4IeEtPp2MZ=T4mbmla&movieCd=20156564) · [中文](https://www.netflix.com/sg-zh/title/80117824) |
| 昆池岩 | 곤지암 | Gonjiam: Haunted Asylum | [发行资料](https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20180804) · [中文](https://tv.apple.com/hk/movie/%E7%98%8B%E4%BA%BA%E9%99%A2%E9%80%90%E5%80%8B%E6%8D%89/umc.cmc.36adhgftj8acbl96vy5r41hqb) |
| 出差十五夜 | 출장 십오야 | The Game Caterers | [发行资料](https://tv.apple.com/kr/show/the-game-caterers/umc.cmc.4am5q51rjx82fba8uofosf4cn?l=en) |
| 两天一夜 | 1박 2일 | 2 Days and 1 Night | [发行资料](https://tv.apple.com/gb/show/2-days-and-1-night/umc.cmc.4m3sjioagdp1bonelnos0jdjj) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=464254&lang=c) |
| Running Man | 런닝맨 | Running Man | [发行资料](https://tv.apple.com/us/show/running-man/umc.cmc.4reb9qt4lcsm97hwa79q5z58e) · [中文](https://www.iq.com/play/running-man-2026-11-29-lqf5y3xjoc?lang=zh_tw) |
| 钢铁少女团 | 무쇠소녀단 | Iron Girls | [发行资料](https://tv.apple.com/gb/show/iron-girls/umc.cmc.674xldlo2zuwlouazbj7gs1n3) |
| TO DO X TXT | TO DO X TXT | TO DO X TXT | [发行资料](https://www.youtube.com/watch?v=dVqckI_1q-I) · [中文](https://www.primevideo.com/-/zh_TW/detail/0M8Q0UQAVT3GK5EGOLAC0FRU3Z?tr=gu) |
| TWS:CLUB | TWS:CLUB | TWS:CLUB | [发行资料](https://weverse.io/tws/media/4-199429408) · [中文](https://weverse.io/tws/media/2-138550112?hl=zh-cn) |
| TREASURE MAP | TREASURE MAP | TREASURE MAP | [发行资料](https://weverse.io/treasure/media/1-10850148) · [中文](https://weverse.io/treasure/media/0-27962878) |
| 远看是蔚蓝的春天 | 멀리서 보면 푸른 봄 | At a Distance, Spring Is Green | [发行资料](https://tv.apple.com/us/show/at-a-distance-spring-is-green/umc.cmc.1s13765nigex5tgsrbqpinzq0) · [中文](https://www.viki.com/tv/35439c-at-a-distance-spring-is-green?locale=zh) |
| 疯了，因为你！ | 미치겠다, 너땜에! | You Drive Me Crazy | [发行资料](https://www.viki.com/tv/35878c-you-drive-me-crazy?addToWatchlist=35878c) · [中文](https://www.viki.com/tv/35878c-you-drive-me-crazy?locale=zh) |
| 我的室友是九尾狐 | 간 떨어지는 동거 | My Roommate Is a Gumiho | [发行资料](https://www.viki.com/tv/37880c-my-roommate-is-a-gumiho?locale=en) · [中文](https://www.iq.com/short/my-roommate-is-a-gumiho-2492wuswmf8) |
| 致我们单纯的小美好（韩版） | 아름다웠던 우리에게 | A Love So Beautiful | [发行资料](https://www.netflix.com/title/81354739) · [中文](https://www.netflix.com/sg-zh/title/81354739) |
| 机智住院医生生活 | 언젠가는 슬기로울 전공의생활 | Resident Playbook | [发行资料](https://www.netflix.com/title/81739042) · [中文](https://www.netflix.com/hk/title/81739042) |
| 不可能的婚礼 | 웨딩 임파서블 | Wedding Impossible | [发行资料](https://www.netflix.com/title/82661985) · [中文](https://www.viki.com/tv/40397c-wedding-impossible?locale=zh) |
| 学校2021 | 학교 2021 | School 2021 | [发行资料](https://tv.apple.com/us/show/school-2021/umc.cmc.3os6ekyadz2bnmlyn1xhkp9em) · [中文](https://www.viki.com/tv/37724c-school-2021?locale=zh) |
| 恶鬼 | 악귀 | Revenant | [发行资料](https://www.disneyplus.com/browse/entity-f601e974-92be-406f-a07c-e860ab7335a6) · [中文](https://www.disneyplus.com/zh-tw/browse/entity-f601e974-92be-406f-a07c-e860ab7335a6?msockid=023cfd541f406c030af1eb2d1e9c6d9c) |
| 现在开始是Showtime！ | 지금부터, 쇼타임! | From Now On, Showtime! | [发行资料](https://tv.apple.com/kr/show/from-now-on-showtime/umc.cmc.5xe7jmtkfa0fqi51prs9knff9?l=en) · [中文](https://video.friday.tw/article/33/1459) |
| 是偶然吗？ | 우연일까? | Serendipity's Embrace | [发行资料](https://www.viki.com/tv/40646c-serendipitys-embrace) · [中文](https://www.viki.com/tv/40646c-serendipitys-embrace?locale=zh) |
| 河伯的新娘 2017 | 하백의 신부 2017 | The Bride of Habaek | [发行资料](https://www.viki.com/tv/35438c-the-bride-of-habaek?locale=en) · [中文](https://www.netflix.com/hk/title/81012487) |
| 芭妮与哥哥们 | 바니와 오빠들 | Crushology 101 | [发行资料](https://tv.apple.com/us/show/crushology-101/umc.cmc.4cjiwe4zamkrjn2chhn0ghup7) · [中文](https://www.viki.com/tv/41079c-crushology-101?locale=zh) |
| 牵牛和仙女 | 견우와 선녀 | Head Over Heels | [发行资料](https://cjenm.com/en/featured-contents/head-over-heels/) · [中文](https://www.primevideo.com/-/zh_TW/detail/0R3NHDUD9NF34XPICIPWSY0W34?tr=gh) |
| 犬系恋人 | 오늘도 사랑스럽개 | A Good Day to Be a Dog | [发行资料](https://tv.apple.com/kr/show/a-good-day-to-be-a-dog/umc.cmc.4jlsghw1qqbk0vap7ajnncj0m?l=en) · [中文](https://www.viki.com/tv/40178c-a-good-day-to-be-a-dog?locale=zh) |
| 浪漫医生金师傅 第二季 | 낭만닥터 김사부 2 | Dr. Romantic 2 | [发行资料](https://www.viki.com/tv/36929c-dr-romantic-2?locale=en&locale=es) · [中文](https://www.viki.com/tv/36929c-dr-romantic?locale=zh) |
| 浪漫医生金师傅 第三季 | 낭만닥터 김사부 3 | Dr. Romantic 3 | [发行资料](https://world.kbs.co.kr/service/contents_view.htm?board_code=&board_seq=438995&lang=v&menu_cate=moviedrama&page=0) · [中文](https://www.disneyplus.com/zh-tw/browse/entity-ff110180-467a-46b6-bcf9-e9455e3fadf6) |
| 仁显王后的男人 | 인현왕후의 남자 | Queen and I | [发行资料](https://tv.apple.com/kr/show/queen-and-i/umc.cmc.3horr2ejkzij3d01hq3ahwdhz?l=en) · [中文](https://www.iq.com/album/%E4%BB%81%E9%A1%AF%E7%8E%8B%E5%90%8E%E7%9A%84%E7%94%B7%E4%BA%BA-2012-19rrhaiojh?lang=zh_cn) |
| 给你宇宙 | 우주를 줄게 | Our Universe | [发行资料](https://www.cjenm.com/en/featured-contents/our-universe/) · [中文](https://tv.apple.com/sg/show/%E7%BB%99%E4%BD%A0%E5%AE%87%E5%AE%99/umc.cmc.n3dgbtjm6o86yp26dlynfg0j?l=zh) |
| 鱿鱼游戏 | 오징어 게임 | Squid Game | [发行资料](https://www.netflix.com/kr-en/Title/81040344) · [中文](https://www.netflix.com/sg-zh/title/81040344) |
| 鱿鱼游戏 第二季 | 오징어 게임 시즌2 | Squid Game Season 2 | [发行资料](https://www.netflix.com/tudum/articles/squid-game-season-2-confirmed) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=438854&lang=c) |
| 鱿鱼游戏 第三季 | 오징어 게임 시즌3 | Squid Game Season 3 | [发行资料](https://www.netflix.com/tudum/articles/squid-game-season-3-plot-release-date-news?inapp=true) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=438854&lang=c) |
| 釜山行2：半岛 | 반도 | Peninsula | [发行资料](https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?category=ALL&mode=INDEX_FILMS_LIST&movieCd=20193450&pageIndex=1&pageRowSize=10&s_genre=ALL&searchKeyword=Peninsula&searchType=ALL&strMenuId=010401) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=385413&lang=c) |
| 僵尸校园 | 지금 우리 학교는 | All of Us Are Dead | [发行资料](https://www.netflix.com/title/81237994) · [中文](https://about.netflix.com/zh_cn/news/highly-anticipated-ya-zombie-series-all-of-us-are-dead-slated-for-worldwide) |
| 大力女子姜南顺 | 힘쎈여자 강남순 | Strong Girl Nam-soon | [发行资料](https://www.netflix.com/title/81697981) · [中文](https://www.netflix.com/sg-zh/title/81697981) |
| 顶楼 第二季 | 펜트하우스 2 | The Penthouse 2 | [发行资料](https://www.viki.com/tv/37542c-the-penthouse-2?locale=en) · [中文](https://www.viki.com/tv/37542c?locale=zh) |
| 顶楼 第三季 | 펜트하우스 3 | The Penthouse 3 | [发行资料](https://programs.sbs.co.kr/special/sbscontentshub/about/71557) · [中文](https://www.viki.com/tv/37865c-the-penthouse-3?locale=zh) |
| 钢铁少女团 第二季 | 무쇠소녀단2 | Iron Girls 2 | [发行资料](https://www.cjenm.com/en/featured-contents/iron-girls-2/) |
| 钢铁少女团 第三季 | 무쇠소녀단3 | Iron Girls 3 | [发行资料](https://www.cjenm.com/en/featured-contents/iron-girls-3/) |
| 机智医生生活 第二季 | 슬기로운 의사생활 시즌2 | Hospital Playlist Season 2 | [发行资料](https://www.cjenm.com/en/featured-contents/hospital-playlist-season-2/) · [中文](https://www.netflix.com/tw/title/81239224) |
| 魔女 | 마녀 | The Witch | [发行资料](https://www.viki.com/tv/40442c-the-witch) · [中文](https://www.viki.com/tv/40442c-the-witch?locale=zh) |
| 清潭国际高中 第二季 | 청담국제고등학교 2 | Bitch X Rich 2 | [发行资料](https://www.viki.com/tv/41092c) · [中文](https://www.viki.com/tv/41092c) |
| 精神病房也会迎来清晨 | 정신병동에도 아침이 와요 | Daily Dose of Sunshine | [发行资料](https://www.netflix.com/title/81572595) · [中文](https://www.netflix.com/sg-zh/TITLE/81572595) |
| 甜蜜家园 第二季 | 스위트홈 시즌2 | Sweet Home 2 | [发行资料](https://www.koreanfilm.or.kr/eng/news/news.jsp?blbdComCd=601006&mode=VIEW&seq=6018) · [中文](https://about.netflix.com/zh_cn/news/netflix-renews-series-sweet-home-for-two-more-seasons) |
| 甜蜜家园 第三季 | 스위트홈 시즌3 | Sweet Home Season 3 | [发行资料](https://www.netflix.com/tudum/articles/sweet-home-season-3-release-date-news?inapp=true%25) · [中文](https://about.netflix.com/zh_cn/news/netflix-renews-series-sweet-home-for-two-more-seasons) |
| 狼少年 | 늑대소년 | A Werewolf Boy | [发行资料](https://www.koreanfilm.or.kr/eng/films/index/filmsView.jsp?axmYWj2K=XTtbO48C&movieCd=20124054) · [中文](https://www.netflix.com/tw/title/70260991) |
| 健将联盟 | 굿보이 | GOOD BOY | [发行资料](https://www.primevideo.com/detail/0LI7NKDZ8I9E4ZS60DOX9DW6NG?tr=jp) · [中文](https://www.primevideo.com/-/zh_TW/detail/0LI7NKDZ8I9E4ZS60DOX9DW6NG?tr=tt) |
| 百日谎言 | 100일의 거짓말 | 100 Days of Deception | [发行资料](https://tvn.tving.com/en/featured-contents/100-days-of-deception/) · [中文](https://www.netflix.com/sg-zh/title/82682433) |
| 今天开始是人类 | 오늘부터 인간입니다만 | No Tail to Tell | [发行资料](https://www.netflix.com/title/82076348) · [中文](https://www.netflix.com/sg-zh/title/82076348) |
| 劳务师卢武镇 | 노무사 노무진 | Oh My Ghost Clients | [发行资料](https://content.mbc.co.kr/program/drama/3898635_64285.html) · [中文](https://content.mbc.co.kr/program/drama/3898635_64286.html) |
| 比天堂还美丽 | 천국보다 아름다운 | Heavenly Ever After | [发行资料](https://www.netflix.com/title/81952837) · [中文](https://www.netflix.com/sg-zh/title/81952837) |
| 向你奔去的速度493km | 너에게 가는 속도 493km | Love All Play | [发行资料](https://tv.apple.com/kr/show/love-all-play/umc.cmc.5hvxyxezj3uptxm5iers3g8vo?l=en) · [中文](https://www.disneyplus.com/zh-sg/browse/entity-425a9126-3fa6-418c-8f5b-8fdd3e29bfb8) |
| 还魂 | 환혼 | Alchemy of Souls | [发行资料](https://www.cjenm.com/en/featured-contents/alchemy-of-souls/) · [中文](https://www.netflix.com/tw/title/81517188) |
| 还魂：光与影 | 환혼: 빛과 그림자 | Alchemy of Souls: Light and Shadow | [发行资料](https://www.cjenm.com/en/featured-contents/alchemy-of-souls-light-and-shadow/) · [中文](https://www.cjenm.com/en/featured-contents/alchemy-of-souls/) |
| 喜欢的话请响铃 | 좋아하면 울리는 | Love Alarm | [发行资料](https://www.netflix.com/title/80168068) · [中文](https://www.netflix.com/mo/title/80168068) |
| 喜欢的话请响铃 第二季 | 좋아하면 울리는 2 | Love Alarm Season 2 | [发行资料](https://www.youtube.com/watch?v=g0Oj4A2rslY) · [中文](https://www.netflix.com/tw/title/80168068) |
| 加油吧威基基 | 으라차차 와이키키 | Welcome to Waikiki | [发行资料](https://www.netflix.com/Title/81029926) · [中文](https://www.viki.com/tv/36425c-welcome-to-waikikiThree?locale=zh) |
| 加油吧威基基 第二季 | 으라차차 와이키키 2 | Welcome to Waikiki 2 | [发行资料](https://www.netflix.com/title/81229694) · [中文](https://www.netflix.com/sg-zh/title/81229694) |
| 他人即地狱 | 타인은 지옥이다 | Strangers from Hell | [发行资料](https://www.netflix.com/title/81267632) · [中文](https://www.viki.com/tv/41082c-hell-is-other-people?locale=zh) |
| 经常请吃饭的漂亮姐姐 | 밥 잘 사주는 예쁜 누나 | Something in the Rain | [发行资料](https://www.netflix.com/title/80990935) · [中文](https://www.viki.com/tv/39776c-something-in-the-rain?locale=zh) |
| 奶酪陷阱 | 치즈인더트랩 | Cheese in the Trap | [发行资料](https://www.cjenm.com/en/featured-contents/cheese-in-the-trap/) · [中文](https://www.viki.com/tv/23141c-cheese-in-the-trap?locale=zh) |
| 又见吴海英 | 또 오해영 | Another Miss Oh | [发行资料](https://www.primevideo.com/detail/0Q7X207IQZGUQWL7RC5IJRW787) · [中文](https://www.viki.com/tv/30913c-another-oh-?locale=zh) |
| THE K2 | 더 케이투 | THE K2 | [发行资料](https://cjenm.com/ko/featured-contents/the-k2/) |
| 未生 | 미생 | Misaeng: Incomplete Life | [发行资料](https://www.netflix.com/title/80165295) · [中文](https://www.netflix.com/tw/title/80165295) |
| 不汗党 | 불한당: 나쁜 놈들의 세상 | The Merciless | [发行资料](https://m.koreanfilm.or.kr/eng/films/index/filmsView.jsp?movieCd=20164844) · [中文](https://world.kbs.co.kr/service/contents_view.htm?board_seq=245382&id=&lang=c&menu_cate=enternews) |
