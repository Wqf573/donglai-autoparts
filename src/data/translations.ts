export type Language = 'zh' | 'en';

export interface TranslationDict {
  nav: {
    home: string;
    about: string;
    products: string;
    advantages: string;
    gallery: string;
    contact: string;
  };
  hero: {
    companyName: string;
    slogan: string;
    subtitle: string;
    ctaContact: string;
    ctaWhatsApp: string;
  };
  about: {
    badge: string;
    title: string;
    description1: string;
    description2: string;
    feature1: string;
    feature2: string;
    feature3: string;
    feature4: string;
  };
  products: {
    badge: string;
    title: string;
    subtitle: string;
    categories: {
      engine: { name: string; desc: string };
      transmission: { name: string; desc: string };
      chassis: { name: string; desc: string };
      body: { name: string; desc: string };
      electrical: { name: string; desc: string };
    };
  };
  advantages: {
    badge: string;
    title: string;
    items: {
      quality: { title: string; desc: string };
      inventory: { title: string; desc: string };
      shipping: { title: string; desc: string };
      export: { title: string; desc: string };
    };
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    phone: { label: string; value: string };
    wechat: { label: string; value: string };
    address: { label: string; value: string };
    ctaWhatsApp: string;
  };
  footer: {
    companyName: string;
    slogan: string;
    copyright: string;
  };
}

const translations: Record<Language, TranslationDict> = {
  zh: {
    nav: {
      home: '首页',
      about: '关于我们',
      products: '产品中心',
      advantages: '核心优势',
      gallery: '发货展示',
      contact: '联系我们',
    },
    hero: {
      companyName: '昆明东来汽配',
      slogan: '原厂拆车件 · 品质保障 · 全球发货',
      subtitle:
        '专注别克、雪佛兰、凯迪拉克原厂拆车件，库存超50万件，服务全球300+客户',
      ctaContact: '联系我们',
      ctaWhatsApp: 'WhatsApp / 微信咨询',
    },
    about: {
      badge: '关于东来',
      title: '专注原厂拆车件，值得信赖的汽配伙伴',
      description1:
        '昆明东来汽配位于昆明东聚汽配城，是一家专业从事别克、雪佛兰、凯迪拉克原厂拆车件批发与出口的供应商。公司深耕行业多年，积累了丰富的上游拆车资源和稳定的库存体系。',
      description2:
        '我们坚持\"原厂品质、客户至上\"的经营理念，所有配件均来自原厂拆车，经过严格筛选和检测，确保每一件产品都达到装车标准。目前业务已覆盖国内30+省市，并出口至东南亚多个国家和地区。',
      feature1: '原厂拆车品质',
      feature2: '库存超过50万件',
      feature3: '支持全球发货',
      feature4: '30+省市覆盖',
    },
    products: {
      badge: '产品中心',
      title: '五大核心产品线',
      subtitle: '覆盖别克、雪佛兰、凯迪拉克全系车型，满足修理厂一站式采购需求',
      categories: {
        engine: { name: '发动机', desc: '原厂发动机总成及周边配件，品质稳定，装车即用' },
        transmission: { name: '变速箱', desc: '手动/自动变速箱总成，经过严格测试' },
        chassis: { name: '底盘件', desc: '悬挂、转向、制动系统，安全可靠' },
        body: { name: '车身件', desc: '车门、机盖、翼子板等覆盖件，成色优良' },
        electrical: { name: '电器件', desc: 'ECU、传感器、线束等电子电器配件' },
      },
    },
    advantages: {
      badge: '核心优势',
      title: '为什么选择东来汽配？',
      items: {
        quality: {
          title: '原厂品质',
          desc: '100%原厂拆车件，每件产品经过严格筛选与检测，品质对标原厂标准',
        },
        inventory: {
          title: '海量库存',
          desc: '自有仓库超3000m²，常备库存50万+件，覆盖别克、雪佛兰、凯迪拉克全系',
        },
        shipping: {
          title: '当天发货',
          desc: '下单即发货，国内主流城市3日内送达，物流全程可追踪',
        },
        export: {
          title: '支持出口',
          desc: '专业的外贸团队，支持东南亚、中东、非洲等市场，提供报关物流一站式服务',
        },
      },
    },
    gallery: {
      badge: '发货展示',
      title: '实拍发货现场',
      subtitle: '每日数百件配件从昆明发往全国各地及海外市场',
    },
    contact: {
      badge: '联系我们',
      title: '期待与您合作',
      subtitle: '无论您是修理厂、批发商还是海外采购商，我们都能为您提供优质的配件与服务',
      phone: { label: '联系电话', value: '19256954250' },
      wechat: { label: '微信咨询', value: '扫描二维码添加微信' },
      address: { label: '公司地址', value: '昆明东聚汽配城B区6栋21靠5' },
      ctaWhatsApp: '立即通过 WhatsApp 咨询',
    },
    footer: {
      companyName: '昆明东来汽配',
      slogan: '原厂拆车件 · 品质保障 · 全球发货',
      copyright: '© 2026 昆明东来汽配 版权所有',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      products: 'Products',
      advantages: 'Advantages',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    hero: {
      companyName: 'Kunming Donglai Auto Parts',
      slogan: 'OEM Used Parts · Quality Guaranteed · Global Shipping',
      subtitle:
        'Specializing in Buick, Chevrolet, Cadillac OEM used auto parts. 500,000+ items in stock, serving 300+ customers worldwide.',
      ctaContact: 'Contact Us',
      ctaWhatsApp: 'WhatsApp / WeChat',
    },
    about: {
      badge: 'About Donglai',
      title: 'Your Trusted Partner for OEM Used Auto Parts',
      description1:
        'Kunming Donglai Auto Parts is located in Kunming Dongju Auto Parts City. We specialize in wholesale and export of OEM used parts for Buick, Chevrolet, and Cadillac vehicles. With years of industry experience, we have built a robust supply chain and stable inventory system.',
      description2:
        'We adhere to the principle of "OEM Quality, Customer First." All parts are sourced from original vehicles and undergo rigorous inspection to ensure every piece meets installation standards. Our business now covers 30+ provinces in China and exports to multiple Southeast Asian countries.',
      feature1: 'OEM Used Quality',
      feature2: '500,000+ Inventory',
      feature3: 'Global Shipping',
      feature4: '30+ Provinces Covered',
    },
    products: {
      badge: 'Products',
      title: 'Five Core Product Lines',
      subtitle:
        'Covering all Buick, Chevrolet, Cadillac models for one-stop procurement',
      categories: {
        engine: {
          name: 'Engine',
          desc: 'OEM engine assemblies and components, stable quality, ready to install',
        },
        transmission: {
          name: 'Transmission',
          desc: 'Manual & automatic transmission assemblies, rigorously tested',
        },
        chassis: {
          name: 'Chassis',
          desc: 'Suspension, steering, braking systems — safe and reliable',
        },
        body: {
          name: 'Body Parts',
          desc: 'Doors, hoods, fenders and panels in excellent condition',
        },
        electrical: {
          name: 'Electrical',
          desc: 'ECUs, sensors, wiring harnesses and electronic components',
        },
      },
    },
    advantages: {
      badge: 'Why Choose Us',
      title: 'Why Choose Donglai Auto Parts?',
      items: {
        quality: {
          title: 'OEM Quality',
          desc: '100% OEM used parts, each rigorously inspected to meet factory standards',
        },
        inventory: {
          title: 'Massive Inventory',
          desc: '3,000m² warehouse with 500,000+ items covering all Buick, Chevrolet & Cadillac models',
        },
        shipping: {
          title: 'Same-Day Shipping',
          desc: 'Orders ship same day with full tracking, reaching major cities within 3 days',
        },
        export: {
          title: 'Export Ready',
          desc: 'Professional trade team supporting Southeast Asia, Middle East & Africa markets',
        },
      },
    },
    gallery: {
      badge: 'Shipping Gallery',
      title: 'Live Shipping Showcase',
      subtitle:
        'Hundreds of parts shipped daily from Kunming across China and worldwide',
    },
    contact: {
      badge: 'Contact Us',
      title: 'Let\'s Work Together',
      subtitle:
        'Whether you\'re a repair shop, wholesaler, or overseas buyer, we\'re ready to serve you with quality parts and service.',
      phone: { label: 'Phone', value: '+86 19256954250' },
      wechat: { label: 'WeChat', value: 'Scan QR code to add on WeChat' },
      address: {
        label: 'Address',
        value: 'Bldg 6, Block B, Dongju Auto Parts City, Kunming, Yunnan, China',
      },
      ctaWhatsApp: 'Chat on WhatsApp',
    },
    footer: {
      companyName: 'Kunming Donglai Auto Parts',
      slogan: 'OEM Used Parts · Quality Guaranteed · Global Shipping',
      copyright: '© 2026 Kunming Donglai Auto Parts. All rights reserved.',
    },
  },
};

export default translations;
