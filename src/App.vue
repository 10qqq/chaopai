<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import brandLogo from './assets/neon-walk-logo-ai.png'
import {
  BadgePercent,
  Heart,
  Menu,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-vue-next'

const products = [
  {
    id: 1,
    name: 'City Runner 机能夹克',
    category: '外套',
    price: 689,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
    tags: ['防泼水', '轻量', '热卖'],
    stock: 12,
    isNew: true,
    color: '炭黑',
  },
  {
    id: 2,
    name: 'Oversize 绒感连帽卫衣',
    category: '卫衣',
    price: 399,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    tags: ['宽松', '加绒', '街头'],
    stock: 18,
    isNew: false,
    color: '雾灰',
  },
  {
    id: 3,
    name: 'Retro Court 低帮板鞋',
    category: '鞋履',
    price: 529,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    tags: ['复古', '真皮', '百搭'],
    stock: 9,
    isNew: true,
    color: '奶白',
  },
  {
    id: 4,
    name: 'Cargo Pocket 工装长裤',
    category: '裤装',
    price: 459,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1506629905607-d5aa7e460b00?auto=format&fit=crop&w=900&q=80',
    tags: ['多口袋', '直筒', '耐磨'],
    stock: 15,
    isNew: false,
    color: '橄榄绿',
  },
  {
    id: 5,
    name: 'Graphic Drop 印花短袖',
    category: '上衣',
    price: 219,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80',
    tags: ['重磅棉', '印花', '夏季'],
    stock: 24,
    isNew: false,
    color: '象牙白',
  },
  {
    id: 6,
    name: 'Chrome Mini 斜挎包',
    category: '配饰',
    price: 299,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    tags: ['轻便', '防刮', '通勤'],
    stock: 20,
    isNew: true,
    color: '银灰',
  },
  {
    id: 7,
    name: 'Washed Denim 水洗牛仔外套',
    category: '外套',
    price: 579,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80',
    tags: ['水洗', '短款', '复古'],
    stock: 11,
    isNew: false,
    color: '靛蓝',
  },
  {
    id: 8,
    name: 'Trail Mesh 拼接跑鞋',
    category: '鞋履',
    price: 749,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80',
    tags: ['缓震', '拼接', '限定'],
    stock: 7,
    isNew: true,
    color: '电光绿',
  },
]

const featuredSlides = [
  {
    id: 'streetwear',
    kicker: 'STREETWEAR DROP',
    title: '潮牌服饰',
    copy: '机能夹克、廓形卫衣和重磅印花单品，直接搭出街头层次。',
    cta: '浏览新品',
    filterMode: 'new',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1300&q=82',
    alt: '穿着潮流服饰的街头模特',
    tags: ['外套', '卫衣', '印花'],
  },
  {
    id: 'outfits',
    kicker: 'LOOKBOOK',
    title: '整套穿搭',
    copy: '从上装、裤装到鞋履一次看齐，让日常通勤和周末出街都有完整造型。',
    cta: '查看限定',
    filterMode: 'limited',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1300&q=82',
    alt: '街头时尚穿搭展示',
    tags: ['层次', '复古', '街头'],
  },
  {
    id: 'accessories',
    kicker: 'ACCESSORIES',
    title: '饰品包袋',
    copy: '斜挎包、金属感配件和通勤小物，给基础造型加一个明确重点。',
    cta: '挑选饰品',
    filterMode: 'accessories',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1300&q=82',
    alt: '潮流包袋与配饰细节',
    tags: ['包袋', '金属', '通勤'],
  },
]

const categories = ['全部', ...new Set(products.map((product) => product.category))]
const sortOptions = [
  { value: 'featured', label: '精选排序' },
  { value: 'price-low', label: '价格从低到高' },
  { value: 'price-high', label: '价格从高到低' },
  { value: 'rating', label: '评分优先' },
]
const CART_STORAGE_KEY = 'neon-walk-cart'

const activeCategory = ref('全部')
const searchQuery = ref('')
const sortMode = ref('featured')
const cartOpen = ref(false)
const mobileNavOpen = ref(false)
const cart = ref([])
const checkoutMessage = ref('')
const favorites = ref(new Set())
const failedImages = ref(new Set())
const failedSlideImages = ref(new Set())
const activeSlideIndex = ref(0)
const isCarouselPaused = ref(false)

let carouselTimer
let checkoutMessageTimer

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const visible = products.filter((product) => {
    const matchesCategory =
      activeCategory.value === '全部' || product.category === activeCategory.value
    const haystack = [
      product.name,
      product.category,
      product.color,
      ...product.tags,
    ]
      .join(' ')
      .toLowerCase()
    return matchesCategory && (!query || haystack.includes(query))
  })

  return [...visible].sort((a, b) => {
    if (sortMode.value === 'price-low') return a.price - b.price
    if (sortMode.value === 'price-high') return b.price - a.price
    if (sortMode.value === 'rating') return b.rating - a.rating
    return Number(b.isNew) - Number(a.isNew) || b.rating - a.rating
  })
})

const cartCount = computed(() =>
  cart.value.reduce((total, item) => total + item.quantity, 0),
)

const cartSubtotal = computed(() =>
  cart.value.reduce((total, item) => total + item.price * item.quantity, 0),
)

const cartShipping = computed(() => (cartSubtotal.value >= 499 || cartCount.value === 0 ? 0 : 28))
const cartTotal = computed(() => cartSubtotal.value + cartShipping.value)
const freeShippingGap = computed(() => Math.max(0, 499 - cartSubtotal.value))
const activeSlide = computed(() => featuredSlides[activeSlideIndex.value])

const formatPrice = (value) =>
  new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 0,
  }).format(value)

function addToCart(product) {
  const current = cart.value.find((item) => item.id === product.id)
  if (current) {
    current.quantity = Math.min(current.quantity + 1, product.stock)
  } else {
    cart.value.push({ ...product, quantity: 1 })
  }
  checkoutMessage.value = ''
  cartOpen.value = true
}

function decreaseQuantity(productId) {
  const current = cart.value.find((item) => item.id === productId)
  if (!current) return
  if (current.quantity === 1) {
    removeFromCart(productId)
    return
  }
  current.quantity -= 1
}

function increaseQuantity(productId) {
  const current = cart.value.find((item) => item.id === productId)
  if (!current) return
  current.quantity = Math.min(current.quantity + 1, current.stock)
}

function removeFromCart(productId) {
  cart.value = cart.value.filter((item) => item.id !== productId)
}

function clearCart() {
  cart.value = []
  checkoutMessage.value = ''
}

function checkoutCart() {
  if (!cart.value.length) return
  const orderCount = cartCount.value
  const orderTotal = cartTotal.value
  cart.value = []
  checkoutMessage.value = `已生成 ${orderCount} 件商品的模拟订单，合计 ${formatPrice(orderTotal)}。`

  if (checkoutMessageTimer) window.clearTimeout(checkoutMessageTimer)
  checkoutMessageTimer = window.setTimeout(() => {
    checkoutMessage.value = ''
  }, 3600)
}

function toggleFavorite(productId) {
  const nextFavorites = new Set(favorites.value)
  if (nextFavorites.has(productId)) {
    nextFavorites.delete(productId)
  } else {
    nextFavorites.add(productId)
  }
  favorites.value = nextFavorites
}

function setCategory(category) {
  activeCategory.value = category
}

function applyQuickFilter(mode) {
  if (mode === 'new') {
    searchQuery.value = ''
    activeCategory.value = '全部'
    sortMode.value = 'featured'
  }
  if (mode === 'limited') {
    searchQuery.value = '限定'
    activeCategory.value = '全部'
    sortMode.value = 'rating'
  }
  if (mode === 'accessories') {
    searchQuery.value = ''
    activeCategory.value = '配饰'
    sortMode.value = 'featured'
  }
  mobileNavOpen.value = false
}

function showSlide(index) {
  activeSlideIndex.value = (index + featuredSlides.length) % featuredSlides.length
}

function nextSlide() {
  showSlide(activeSlideIndex.value + 1)
}

function startCarousel() {
  stopCarousel()
  carouselTimer = window.setInterval(() => {
    if (!isCarouselPaused.value) nextSlide()
  }, 5200)
}

function stopCarousel() {
  if (!carouselTimer) return
  window.clearInterval(carouselTimer)
  carouselTimer = undefined
}

function handleSlideAction(slide) {
  applyQuickFilter(slide.filterMode)
}

function markSlideImageFailed(slideId) {
  const nextFailedSlideImages = new Set(failedSlideImages.value)
  nextFailedSlideImages.add(slideId)
  failedSlideImages.value = nextFailedSlideImages
}

function markImageFailed(productId) {
  const nextFailedImages = new Set(failedImages.value)
  nextFailedImages.add(productId)
  failedImages.value = nextFailedImages
}

function hydrateCart() {
  if (typeof window === 'undefined') return

  try {
    const savedCart = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '[]')
    cart.value = savedCart
      .map((savedItem) => {
        const product = products.find((item) => item.id === savedItem.id)
        if (!product) return null

        const quantity = Number(savedItem.quantity)
        const safeQuantity = Number.isFinite(quantity) ? Math.floor(quantity) : 1
        return {
          ...product,
          quantity: Math.min(Math.max(safeQuantity, 1), product.stock),
        }
      })
      .filter(Boolean)
  } catch {
    try {
      window.localStorage.removeItem(CART_STORAGE_KEY)
    } catch {
      // Ignore environments where storage is completely blocked.
    }
  }
}

watch(
  cart,
  (items) => {
    if (typeof window === 'undefined') return

    try {
      if (!items.length) {
        window.localStorage.removeItem(CART_STORAGE_KEY)
        return
      }

      const persistedCart = items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      }))
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(persistedCart))
    } catch {
      // localStorage may be unavailable in private or restricted browsing contexts.
    }
  },
  { deep: true },
)

onMounted(() => {
  hydrateCart()
  startCarousel()
})

onBeforeUnmount(() => {
  stopCarousel()
  if (checkoutMessageTimer) window.clearTimeout(checkoutMessageTimer)
})
</script>

<template>
  <div class="store-shell">
    <header class="site-header" aria-label="商城导航">
      <a class="brand" href="#top" aria-label="NEON WALK 首页">
        <span class="brand-mark">NW</span>
        <span>
          <strong>NEON WALK</strong>
          <small>Urban Select</small>
        </span>
      </a>

      <nav class="desktop-nav" aria-label="商品频道">
        <button type="button" @click="applyQuickFilter('new')">新品</button>
        <button type="button" @click="applyQuickFilter('limited')">限量</button>
        <button type="button" @click="applyQuickFilter('accessories')">配饰</button>
      </nav>

      <button
        class="icon-button mobile-menu"
        type="button"
        aria-label="打开菜单"
        :aria-expanded="mobileNavOpen"
        @click="mobileNavOpen = !mobileNavOpen"
      >
        <Menu :size="20" />
      </button>

      <nav v-if="mobileNavOpen" class="mobile-nav-panel" aria-label="移动端商品频道">
        <button type="button" @click="applyQuickFilter('new')">新品</button>
        <button type="button" @click="applyQuickFilter('limited')">限量</button>
        <button type="button" @click="applyQuickFilter('accessories')">配饰</button>
      </nav>

      <button
        class="cart-trigger"
        type="button"
        aria-label="打开购物车"
        @click="cartOpen = true"
      >
        <ShoppingBag :size="20" />
        <span>购物车</span>
        <strong>{{ cartCount }}</strong>
      </button>
    </header>

    <main id="top">
      <section class="commerce-hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <div class="hero-logo-lockup">
            <img :src="brandLogo" alt="NEON WALK 潮牌标志" />
            <div>
              <p class="eyebrow">SPRING DROP 2026</p>
              <h1 id="hero-title">NEON WALK</h1>
            </div>
          </div>
          <p class="hero-lede">
            潮牌服饰、整套穿搭和饰品包袋集合，按风格和预算快速筛选。
          </p>
          <div class="hero-stats" aria-label="商城服务">
            <span><Truck :size="18" /> 满 499 包邮</span>
            <span><PackageCheck :size="18" /> 48 小时发货</span>
            <span><BadgePercent :size="18" /> Drop 价直减</span>
          </div>
        </div>
        <div
          class="featured-carousel"
          aria-label="潮牌重点展示轮播"
          aria-live="polite"
          @mouseenter="isCarouselPaused = true"
          @mouseleave="isCarouselPaused = false"
          @focusin="isCarouselPaused = true"
          @focusout="isCarouselPaused = false"
        >
          <article class="carousel-slide" :key="activeSlide.id">
            <img
              v-if="!failedSlideImages.has(activeSlide.id)"
              :src="activeSlide.image"
              :alt="activeSlide.alt"
              @error="markSlideImageFailed(activeSlide.id)"
            />
            <div v-else class="hero-fallback" role="img" :aria-label="activeSlide.alt">
              <span>{{ activeSlide.kicker }}</span>
              <strong>{{ activeSlide.title }}</strong>
            </div>

            <div class="carousel-content">
              <p class="eyebrow">{{ activeSlide.kicker }}</p>
              <h2>{{ activeSlide.title }}</h2>
              <p>{{ activeSlide.copy }}</p>
              <div class="carousel-tags" aria-label="轮播标签">
                <span v-for="tag in activeSlide.tags" :key="tag">{{ tag }}</span>
              </div>
              <button type="button" @click="handleSlideAction(activeSlide)">
                {{ activeSlide.cta }}
              </button>
            </div>
          </article>

          <div class="carousel-dots" aria-label="自动轮播进度">
            <span
              v-for="(slide, index) in featuredSlides"
              :key="slide.id"
              :aria-label="`${slide.title}${activeSlideIndex === index ? '，当前展示' : ''}`"
              :aria-current="activeSlideIndex === index ? 'true' : undefined"
            />
          </div>
        </div>
      </section>

      <section class="shop-toolbar" aria-label="商品筛选">
        <label class="search-field">
          <Search :size="18" aria-hidden="true" />
          <input
            v-model="searchQuery"
            type="search"
            placeholder="搜索夹克、卫衣、鞋履..."
            aria-label="搜索商品"
          />
        </label>

        <div class="category-tabs" aria-label="商品分类">
          <button
            v-for="category in categories"
            :key="category"
            class="chip"
            :class="{ active: activeCategory === category }"
            type="button"
            @click="setCategory(category)"
          >
            {{ category }}
          </button>
        </div>

        <label class="sort-field">
          <span>排序</span>
          <select v-model="sortMode" aria-label="商品排序">
            <option
              v-for="option in sortOptions"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
        </label>
      </section>

      <section class="catalog-header" aria-live="polite">
        <div>
          <p class="eyebrow">PRODUCTS</p>
          <h2>当前共 {{ filteredProducts.length }} 件商品</h2>
        </div>
        <p>已为你筛出可现货发售的潮流单品。</p>
      </section>

      <section v-if="filteredProducts.length" class="product-grid" aria-label="商品列表">
        <article
          v-for="product in filteredProducts"
          :key="product.id"
          class="product-card"
          :style="{ '--accent-color': product.color === '电光绿' ? '#b7f000' : '#ff6f4d' }"
        >
          <div class="product-media">
            <img
              v-if="!failedImages.has(product.id)"
              :src="product.image"
              :alt="product.name"
              loading="lazy"
              @error="markImageFailed(product.id)"
            />
            <div v-else class="image-fallback" role="img" :aria-label="product.name">
              <span>{{ product.category }}</span>
              <strong>{{ product.name }}</strong>
            </div>
            <span v-if="product.isNew" class="new-badge">NEW</span>
            <button
              class="favorite-button"
              type="button"
              :aria-label="favorites.has(product.id) ? '取消收藏' : '收藏商品'"
              :aria-pressed="favorites.has(product.id)"
              @click="toggleFavorite(product.id)"
            >
              <Heart
                :size="18"
                :fill="favorites.has(product.id) ? 'currentColor' : 'none'"
              />
            </button>
          </div>

          <div class="product-info">
            <div class="product-kicker">
              <span>{{ product.category }}</span>
              <span><Star :size="15" fill="currentColor" /> {{ product.rating }}</span>
            </div>
            <h3>{{ product.name }}</h3>
            <p>{{ product.color }} · 库存 {{ product.stock }}</p>
            <div class="tag-row">
              <span v-for="tag in product.tags" :key="tag">{{ tag }}</span>
            </div>
            <div class="product-actions">
              <strong>{{ formatPrice(product.price) }}</strong>
              <button type="button" @click="addToCart(product)">
                <Plus :size="18" />
                加购
              </button>
            </div>
          </div>
        </article>
      </section>

      <section v-else class="empty-state" aria-live="polite">
        <Search :size="28" />
        <h2>没有匹配商品</h2>
        <p>换一个关键词或分类，继续浏览本季 Drop。</p>
      </section>
    </main>

    <footer class="site-footer" aria-label="网站页脚">
      <div class="footer-brand">
        <img :src="brandLogo" alt="NEON WALK 品牌标志" />
        <div>
          <strong>NEON WALK</strong>
          <p>面向城市通勤、街头穿搭和季节 Drop 的潮牌精选店。</p>
        </div>
      </div>

      <div class="footer-grid">
        <section>
          <h2>购物服务</h2>
          <a href="#top">新品发售</a>
          <a href="#top">限量 Drop</a>
          <a href="#top">饰品包袋</a>
          <a href="#top">会员积分</a>
        </section>
        <section>
          <h2>客户支持</h2>
          <a href="#top">配送说明</a>
          <a href="#top">退换货政策</a>
          <a href="#top">尺码指南</a>
          <a href="#top">售后咨询</a>
        </section>
        <section>
          <h2>门店地址</h2>
          <p>上海市黄浦区淮海中路 688 号 NEON WALK Showroom</p>
          <p>营业时间：周一至周日 10:00-22:00</p>
          <p>客服电话：400-889-2026</p>
        </section>
        <section>
          <h2>关注我们</h2>
          <p>微博 / 小红书 / Instagram：@neonwalk</p>
          <p>商务合作：brand@neonwalk.example</p>
        </section>
      </div>

      <div class="footer-bottom">
        <span>© 2026 NEON WALK Urban Select</span>
        <span>沪ICP备 20260088 号</span>
      </div>
    </footer>

    <div v-if="cartOpen" class="cart-backdrop" @click.self="cartOpen = false">
      <aside class="cart-drawer" aria-label="购物车" aria-modal="true">
        <header class="cart-header">
          <div>
            <p class="eyebrow">BAG</p>
            <h2>购物车</h2>
          </div>
          <div class="cart-header-actions">
            <button v-if="cart.length" class="cart-clear-button" type="button" @click="clearCart">
              <Trash2 :size="16" />
              清空
            </button>
            <button class="icon-button" type="button" aria-label="关闭购物车" @click="cartOpen = false">
              <X :size="22" />
            </button>
          </div>
        </header>

        <div v-if="cart.length" class="cart-list">
          <article v-for="item in cart" :key="item.id" class="cart-item">
            <img
              v-if="!failedImages.has(item.id)"
              :src="item.image"
              :alt="item.name"
              @error="markImageFailed(item.id)"
            />
            <div v-else class="cart-image-fallback" role="img" :aria-label="item.name">
              {{ item.category }}
            </div>
            <div class="cart-item-main">
              <h3>{{ item.name }}</h3>
              <p>{{ item.color }} · {{ formatPrice(item.price) }}</p>
              <div class="quantity-row">
                <button
                  type="button"
                  :aria-label="`减少 ${item.name} 数量`"
                  @click="decreaseQuantity(item.id)"
                >
                  <Minus :size="15" />
                </button>
                <span>{{ item.quantity }}</span>
                <button
                  type="button"
                  :aria-label="`增加 ${item.name} 数量`"
                  :disabled="item.quantity >= item.stock"
                  @click="increaseQuantity(item.id)"
                >
                  <Plus :size="15" />
                </button>
              </div>
            </div>
            <button
              class="remove-button"
              type="button"
              :aria-label="`移除 ${item.name}`"
              @click="removeFromCart(item.id)"
            >
              <Trash2 :size="17" />
            </button>
          </article>
        </div>

        <div v-else class="cart-empty">
          <ShoppingBag :size="34" />
          <h3>购物车是空的</h3>
          <p>挑几件本季单品放进来。</p>
        </div>

        <footer class="cart-summary">
          <p v-if="checkoutMessage" class="cart-message" role="status">
            {{ checkoutMessage }}
          </p>
          <p v-else-if="cart.length && freeShippingGap > 0" class="cart-note">
            再买 {{ formatPrice(freeShippingGap) }} 即可包邮
          </p>
          <p v-else-if="cart.length" class="cart-note success">
            当前订单已享受包邮
          </p>
          <div>
            <span>商品小计</span>
            <strong>{{ formatPrice(cartSubtotal) }}</strong>
          </div>
          <div>
            <span>配送</span>
            <strong>{{ cartShipping === 0 ? '免邮' : formatPrice(cartShipping) }}</strong>
          </div>
          <div class="total-row">
            <span>合计</span>
            <strong>{{ formatPrice(cartTotal) }}</strong>
          </div>
          <button class="checkout-button" type="button" :disabled="!cart.length" @click="checkoutCart">
            <ShoppingBag :size="18" />
            模拟结算
          </button>
        </footer>
      </aside>
    </div>
  </div>
</template>
