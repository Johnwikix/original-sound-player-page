/**
 * 两款产品的集中元数据。
 * 仓库或商店地址变动时只需修改此处，页面与组件一律从这里读取。
 */

export type ProductId = 'sincerus' | 'lightrhymes'

export type ProductMeta = {
  id: ProductId
  name: string
  nameZh: string
  logo: string
  storeUrl: string
  repoUrl: string
  issuesUrl: string
  releasesUrl: string
  route: string
}

const SINCERUS_REPO = 'https://github.com/Johnwikix/Sincerus'
const LIGHTRHYMES_REPO = 'https://github.com/Johnwikix/LightRhymes'

export const products: Record<ProductId, ProductMeta> = {
  sincerus: {
    id: 'sincerus',
    name: 'Sincerus',
    nameZh: '溯音',
    logo: `${import.meta.env.BASE_URL}logo.png`,
    storeUrl: 'https://apps.microsoft.com/detail/9NFW1RPPT999?referrer=appbadge&mode=direct',
    repoUrl: SINCERUS_REPO,
    issuesUrl: `${SINCERUS_REPO}/issues`,
    releasesUrl: `${SINCERUS_REPO}/releases`,
    route: '/sincerus',
  },
  lightrhymes: {
    id: 'lightrhymes',
    name: 'LightRhymes',
    nameZh: '映律',
    logo: `${import.meta.env.BASE_URL}lightrhymes-logo.png`,
    storeUrl: 'https://apps.microsoft.com/detail/9PL2DSHJ79W7?referrer=appbadge&mode=direct',
    repoUrl: LIGHTRHYMES_REPO,
    issuesUrl: `${LIGHTRHYMES_REPO}/issues`,
    releasesUrl: `${LIGHTRHYMES_REPO}/releases`,
    route: '/lightrhymes',
  },
}

export const productOrder: ProductId[] = ['sincerus', 'lightrhymes']

export const isProductId = (value: unknown): value is ProductId =>
  value === 'sincerus' || value === 'lightrhymes'

export const siteLinks = {
  bilibili: 'https://www.bilibili.com/video/BV13ehE6DErQ',
  author: 'https://github.com/Johnwikix',
  mail: 'mailto:dannypan9709@foxmail.com',
} as const
