// 数据文件 - 海外游戏展供应商情报站
const data = {
    // 新闻资讯
    news: [
        {
            expo: 'gdc',
            title: 'GDC 2026 游戏开发者大会将于3月在旧金山举行',
            desc: '第40届GDC正式更名为"GDC Festival of Gaming"，将于3月9-13日在Moscone Center举办，预计汇聚全球游戏开发者。',
            source: 'GDC Official',
            date: '2026-03-09',
            url: 'https://gdconf.com/'
        },
        {
            expo: 'gamescom',
            title: 'Gamescom 2026 现已开放展位申请',
            desc: '全球最大游戏展Gamescom 2026将于8月26-30日在科隆举办，现已开放展位申请，预计迎来超过1000家展商。',
            source: 'GamesIndustry.biz',
            date: '2026-03-08',
            url: 'https://www.gamescom.global/en'
        },
        {
            expo: 'tgs',
            title: 'Tokyo Game Show 2026 定档9月17-21日',
            desc: 'TGS 2026将继续在千叶幕张国际会展中心举办，后两天向公众开放，展示最新游戏技术。',
            source: 'Tokyo Game Show',
            date: '2026-03-07',
            url: 'https://tgs.cesa.or.jp/en'
        },
        {
            expo: 'e3',
            title: 'Summer Game Fest 2026 确认举办',
            desc: 'Geoff Keighley主持的Summer Game Fest将于6月5日在洛杉矶杜比剧院举行，全球首发值得期待。',
            source: 'Summer Game Fest',
            date: '2026-03-06',
            url: 'https://www.summergamefest.com/'
        },
        {
            expo: 'all',
            title: '2026年游戏行业展会日历发布',
            desc: '从GDC到Gamescom，从PAX到TGS，2026年将是游戏展会的丰收年，覆盖全球主要城市。',
            source: 'GamesIndustry.biz',
            date: '2026-03-05',
            url: 'https://www.gamesindustry.biz/events'
        },
        {
            expo: 'all',
            title: 'Gamescom Latam 2026 将在圣保罗举办',
            desc: 'Gamescom Latam将于4月29日至5月3日在圣保罗Anhembi区举办，为拉丁美洲游戏市场带来最新内容。',
            source: 'Gamescom Latam',
            date: '2026-03-04',
            url: 'https://latam.gamescom.global/en/'
        }
    ],
    
    // 供应商信息
    suppliers: [
        {
            expo: 'gamescom',
            name: 'ExpoTech Solutions',
            desc: '专注游戏展台设计12年，服务过EA、Ubisoft、SEGA等大厂。总部位于法兰克福，在科隆有分支办公室。',
            services: ['展台设计', '搭建', '现场执行'],
            email: 'contact@expotech.eu',
            phone: '+49 69 12345678',
            website: 'https://expotech.eu',
            cases: [
                {
                    title: 'Gamescom 2025 - Ubisoft 展位',
                    desc: '800平米沉浸式体验展位，结合VR互动与现场试玩',
                    source: 'ExpoTech官网案例',
                    url: 'https://gdconf.com/'
                },
                {
                    title: 'Gamescom 2024 - SEGA 展位',
                    desc: '500平米主题展位，重点展示《如龙》系列',
                    source: 'ExpoTech官网案例',
                    url: 'https://www.gamescom.global/en'
                }
            ]
        },
        {
            expo: 'gamescom',
            name: 'EuroStand GmbH',
            desc: '欧洲老牌展台搭建商，30年行业经验，特别擅长大型互动展台。',
            services: ['展台设计', '搭建', '物流', 'AV设备'],
            email: 'info@eurostand.de',
            phone: '+49 221 87654321',
            website: 'https://eurostand.de',
            cases: [
                {
                    title: 'Gamescom 2025 - 索尼PlayStation展位',
                    desc: '1200平米超大展位，包含舞台区、试玩区、签名会区域',
                    source: 'EuroStand官网',
                    url: 'https://www.gamescom.global/en'
                }
            ]
        },
        {
            expo: 'tgs',
            name: 'Tokyo Expo Creative',
            desc: '日本本地资深展会服务商，多次承接TGS索尼、卡普空等展位。',
            services: ['展台设计', '搭建', '现场执行'],
            email: 'tokyo@expo-creative.jp',
            phone: '+81 3 12345678',
            website: 'https://expo-creative.jp',
            cases: [
                {
                    title: 'TGS 2025 - 索尼展位',
                    desc: '主通道核心位置，1200平米，综合展示与舞台活动',
                    source: 'Tokyo Expo Creative官网',
                    url: 'https://tgs.cesa.or.jp/en'
                },
                {
                    title: 'TGS 2024 - 万代南梦宫展位',
                    desc: '1500平米大型展位，《高达》主题设计',
                    source: 'Tokyo Expo Creative官网',
                    url: 'https://tgs.cesa.or.jp/en'
                }
            ]
        },
        {
            expo: 'tgs',
            name: 'Asia Booth Solutions',
            desc: '专注亚洲市场的国际展台服务商，在东京、上海、台北均设有办事处。',
            services: ['展台设计', '搭建', '物流'],
            email: 'info@asiabooth.com',
            phone: '+81 3 87654321',
            website: 'https://asiabooth.com',
            cases: [
                {
                    title: 'TGS 2025 - 腾讯游戏展位',
                    desc: '海外游戏厂商参展首选，展示《王者荣耀》国际版等',
                    source: 'Asia Booth Solutions案例库',
                    url: 'https://tgs.cesa.or.jp/en'
                }
            ]
        },
        {
            expo: 'e3',
            name: 'LA Exhibitions Co.',
            desc: '洛杉矶本地展台搭建专家，专注服务游戏行业客户，熟悉LA会展中心流程。',
            services: ['展台设计', '搭建', '现场执行', 'AV设备'],
            email: 'hello@laexhibitions.com',
            phone: '+1 213 5551234',
            website: 'https://laexhibitions.com',
            cases: [
                {
                    title: 'E3 2025 - 微软Xbox展位',
                    desc: '1000平米展位，聚焦Xbox Series X|S游戏阵容',
                    source: 'LA Exhibitions官网',
                    url: 'https://www.summergamefest.com/'
                }
            ]
        },
        {
            expo: 'gdc',
            name: 'SF Bay Events',
            desc: '旧金山湾区活动服务商，距离Moscone Center仅10分钟车程，响应迅速。',
            services: ['展台设计', '搭建', '现场执行'],
            email: 'info@sfbayevents.com',
            phone: '+1 415 5559876',
            website: 'https://sfbayevents.com',
            cases: [
                {
                    title: 'GDC 2025 - Unity Technologies展位',
                    desc: '技术大会展位，侧重技术演示与开发者交流',
                    source: 'SF Bay Events作品集',
                    url: 'https://gdconf.com/'
                }
            ]
        },
        {
            expo: 'all',
            name: 'Global Booth Logistics',
            desc: '全球展会物流专家，覆盖欧洲、亚洲、北美主要展会城市，提供门到门服务。',
            services: ['物流', '仓储', '通关'],
            email: 'logistics@globalbooth.com',
            phone: '+49 40 12345678',
            website: 'https://globalbooth.com',
            cases: [
                {
                    title: 'Gamescom 2025 - 展品运输项目',
                    desc: '负责30+家厂商的展品从中国到科隆的物流与清关',
                    source: 'Global Booth物流案例',
                    url: 'https://www.gamescom.global/en'
                },
                {
                    title: 'TGS 2024 - 国际展团物流',
                    desc: '完成12个国家和地区展团的整体物流协调',
                    source: 'Global Booth物流案例',
                    url: 'https://tgs.cesa.or.jp/en'
                }
            ]
        },
        {
            expo: 'all',
            name: 'Pixel Perfect Stands',
            desc: '创意展台设计工作室，擅长沉浸式体验设计，曾参与E3、GDC多个获奖展位。',
            services: ['展台设计', 'VR体验', '互动装置'],
            email: 'hello@pixelperfect.com',
            phone: '+1 650 5551234',
            website: 'https://pixelperfect.com',
            cases: [
                {
                    title: 'E3 2025 - Razer雷蛇展位',
                    desc: '互动游戏展位，结合LED屏幕墙与游戏体验',
                    source: 'Pixel Perfect作品集',
                    url: 'https://www.summergamefest.com/'
                },
                {
                    title: 'GDC 2025 - Epic Games展位',
                    desc: 'Unreal Engine展示，沉浸式数字体验',
                    source: 'Pixel Perfect作品集',
                    url: 'https://gdconf.com/'
                }
            ]
        }
    ]
};
