// 数据文件 - 海外游戏展供应商情报站
const data = {
    // 新闻资讯
    news: [
        {
            expo: 'gamescom',
            title: 'Gamescom 2026 展位申请现已开放',
            desc: '科隆游戏展今日宣布明年展会的展位申请通道正式开启，主办方预计将迎来超过1000家展商。',
            source: 'GameSpot',
            date: '2026-03-08',
            url: '#'
        },
        {
            expo: 'gamescom',
            title: '科隆展馆扩建工程完工在即',
            desc: '科隆展览中心最新扩建的9号馆将于今年秋季完工，届时展览面积将增加30%。',
            source: 'IGN',
            date: '2026-03-05',
            url: '#'
        },
        {
            expo: 'tgs',
            title: 'TGS 2026 公布首批参展厂商名单',
            desc: '东京游戏展主办方公布了今年的首批参展厂商，包括索尼、微软、任天堂等巨头。',
            source: 'Famitsu',
            date: '2026-03-07',
            url: '#'
        },
        {
            expo: 'tgs',
            title: 'TGS 2026 展区规划揭晓',
            desc: '今年TGS将首次设立元宇宙体验专区，展示最新的VR/AR游戏技术。',
            source: '4gamer',
            date: '2026-03-03',
            url: '#'
        },
        {
            expo: 'e3',
            title: 'E3 2026 实体展会确认回归',
            desc: 'ESA正式确认E3将于明年6月重返洛杉矶会展中心，预计规模将超过去年。',
            source: 'IGN',
            date: '2026-03-06',
            url: '#'
        },
        {
            expo: 'gdc',
            title: 'GDC 2026 演讲征集正式启动',
            desc: '游戏开发者大会现已开放演讲征集，主题涵盖AI游戏开发、云游戏技术等热点。',
            source: 'Gamasutra',
            date: '2026-03-04',
            url: '#'
        },
        {
            expo: 'all',
            title: '全球游戏展市场持续升温',
            desc: '根据最新行业报告，2026年全球展会市场规模预计增长15%，亚洲和欧洲市场增长最快。',
            source: 'Game Industry',
            date: '2026-03-01',
            url: '#'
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
            website: 'https://expotech.eu'
        },
        {
            expo: 'gamescom',
            name: 'EuroStand GmbH',
            desc: '欧洲老牌展台搭建商，30年行业经验，特别擅长大型互动展台。',
            services: ['展台设计', '搭建', '物流', 'AV设备'],
            email: 'info@eurostand.de',
            phone: '+49 221 87654321',
            website: 'https://eurostand.de'
        },
        {
            expo: 'tgs',
            name: 'Tokyo Expo Creative',
            desc: '日本本地资深展会服务商，多次承接TGS索尼、卡普空等展位。',
            services: ['展台设计', '搭建', '现场执行'],
            email: 'tokyo@expo-creative.jp',
            phone: '+81 3 12345678',
            website: 'https://expo-creative.jp'
        },
        {
            expo: 'tgs',
            name: 'Asia Booth Solutions',
            desc: '专注亚洲市场的国际展台服务商，在东京、上海、台北均设有办事处。',
            services: ['展台设计', '搭建', '物流'],
            email: 'info@asiabooth.com',
            phone: '+81 3 87654321',
            website: 'https://asiabooth.com'
        },
        {
            expo: 'e3',
            name: 'LA Exhibitions Co.',
            desc: '洛杉矶本地展台搭建专家，专注服务游戏行业客户，熟悉LA会展中心流程。',
            services: ['展台设计', '搭建', '现场执行', 'AV设备'],
            email: 'hello@laexhibitions.com',
            phone: '+1 213 5551234',
            website: 'https://laexhibitions.com'
        },
        {
            expo: 'gdc',
            name: 'SF Bay Events',
            desc: '旧金山湾区活动服务商，距离Moscone Center仅10分钟车程，响应迅速。',
            services: ['展台设计', '搭建', '现场执行'],
            email: 'info@sfbayevents.com',
            phone: '+1 415 5559876',
            website: 'https://sfbayevents.com'
        },
        {
            expo: 'all',
            name: 'Global Booth Logistics',
            desc: '全球展会物流专家，覆盖欧洲、亚洲、北美主要展会城市，提供门到门服务。',
            services: ['物流', '仓储', '通关'],
            email: 'logistics@globalbooth.com',
            phone: '+49 40 12345678',
            website: 'https://globalbooth.com'
        },
        {
            expo: 'all',
            name: 'Pixel Perfect Stands',
            desc: '创意展台设计工作室，擅长沉浸式体验设计，曾参与E3、GDC、TGS多个获奖展位。',
            services: ['展台设计', 'VR体验', '互动装置'],
            email: 'hello@pixelperfect.com',
            phone: '+1 650 5551234',
            website: 'https://pixelperfect.com'
        }
    ]
};
