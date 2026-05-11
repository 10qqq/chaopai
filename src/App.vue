<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import {
  ArrowRight,
  BadgeCheck,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-vue-next'
import brandLogo from './assets/neon-walk-logo-ai.png'

const authMode = ref('login')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const submitted = ref(false)
const isAuthed = ref(false)
const currentPage = ref('login')

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  remember: true,
  agree: false,
})

const isRegister = computed(() => authMode.value === 'register')
const displayName = computed(() => form.name.trim() || form.email.split('@')[0] || 'NEON WALK 会员')

const modeCopy = computed(() =>
  isRegister.value
    ? {
        eyebrow: 'CREATE ACCOUNT',
        title: '创建你的会员账号',
        subtitle: '保存收货信息、收藏清单和专属优惠，下一次购物更快完成。',
        cta: '注册账号',
        switchText: '已有账号？',
        switchAction: '去登录',
      }
    : {
        eyebrow: 'WELCOME BACK',
        title: '登录 NEON WALK',
        subtitle: '继续管理购物车、会员积分和你的本季穿搭收藏。',
        cta: '登录',
        switchText: '还没有账号？',
        switchAction: '立即注册',
      },
)

const emailError = computed(() => {
  if (!submitted.value || form.email.trim()) return ''
  return '请输入邮箱地址'
})

const passwordError = computed(() => {
  if (!submitted.value || form.password.length >= 6) return ''
  return '密码至少需要 6 位'
})

const nameError = computed(() => {
  if (!submitted.value || !isRegister.value || form.name.trim()) return ''
  return '请输入昵称'
})

const confirmPasswordError = computed(() => {
  if (!submitted.value || !isRegister.value) return ''
  if (!form.confirmPassword) return '请再次输入密码'
  if (form.confirmPassword !== form.password) return '两次输入的密码不一致'
  return ''
})

const agreeError = computed(() => {
  if (!submitted.value || !isRegister.value || form.agree) return ''
  return '注册前请同意服务条款'
})

const formIsValid = computed(() => {
  const baseValid = form.email.trim() && form.password.length >= 6
  if (!isRegister.value) return baseValid
  return (
    baseValid &&
    form.name.trim() &&
    form.confirmPassword === form.password &&
    form.agree
  )
})

function switchMode(mode) {
  authMode.value = mode
  submitted.value = false
  showPassword.value = false
  showConfirmPassword.value = false
}

function submitForm() {
  submitted.value = true
  if (!formIsValid.value) return
  isAuthed.value = true
  currentPage.value = 'home'
  window.history.pushState(null, '', '#home')
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function logout() {
  isAuthed.value = false
  submitted.value = false
  currentPage.value = 'login'
  window.history.pushState(null, '', '#login')
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function goShowcase() {
  currentPage.value = 'showcase'
  window.history.pushState(null, '', '#showcase')
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function goLogin() {
  isAuthed.value = false
  submitted.value = false
  currentPage.value = 'login'
  window.history.pushState(null, '', '#login')
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function syncPageFromHash() {
  if (window.location.hash === '#showcase') {
    currentPage.value = 'showcase'
    return
  }
  if (window.location.hash === '#home') {
    isAuthed.value = true
    currentPage.value = 'home'
    return
  }
  currentPage.value = 'login'
}

onMounted(() => {
  syncPageFromHash()
  window.addEventListener('hashchange', syncPageFromHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncPageFromHash)
})
</script>

<template>
  <main v-if="currentPage === 'login'" class="auth-shell">
    <section class="brand-panel" aria-label="品牌介绍">
      <div class="brand-lockup">
        <img :src="brandLogo" alt="NEON WALK" />
        <div>
          <strong>NEON WALK</strong>
          <span>Urban Select</span>
        </div>
      </div>

      <div class="brand-message">
        <p class="eyebrow">SPRING DROP 2026</p>
        <h1>会员通行证</h1>
        <p>
          登录后同步购物车、收藏夹和积分权益，随时追踪新一季街头单品上新。
        </p>
      </div>

      <div class="benefit-list" aria-label="会员权益">
        <div>
          <ShieldCheck :size="20" />
          <span>安全登录</span>
        </div>
        <div>
          <Sparkles :size="20" />
          <span>专属 Drop 提醒</span>
        </div>
        <div>
          <BadgeCheck :size="20" />
          <span>会员积分累计</span>
        </div>
      </div>
    </section>

    <section class="auth-card" aria-labelledby="auth-title">
      <div class="mode-tabs" role="tablist" aria-label="登录注册切换">
        <button
          type="button"
          role="tab"
          :aria-selected="authMode === 'login'"
          :class="{ active: authMode === 'login' }"
          @click="switchMode('login')"
        >
          登录
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="authMode === 'register'"
          :class="{ active: authMode === 'register' }"
          @click="switchMode('register')"
        >
          注册
        </button>
      </div>

      <div class="form-heading">
        <p class="eyebrow">{{ modeCopy.eyebrow }}</p>
        <h2 id="auth-title">{{ modeCopy.title }}</h2>
        <p>{{ modeCopy.subtitle }}</p>
      </div>

      <form class="auth-form" novalidate @submit.prevent="submitForm">
        <label v-if="isRegister" class="field-group">
          <span>昵称</span>
          <div class="input-frame" :class="{ invalid: nameError }">
            <User :size="18" aria-hidden="true" />
            <input
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              placeholder="请输入昵称"
            />
          </div>
          <small v-if="nameError">{{ nameError }}</small>
        </label>

        <label class="field-group">
          <span>邮箱</span>
          <div class="input-frame" :class="{ invalid: emailError }">
            <Mail :size="18" aria-hidden="true" />
            <input
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="you@example.com"
            />
          </div>
          <small v-if="emailError">{{ emailError }}</small>
        </label>

        <label class="field-group">
          <span>密码</span>
          <div class="input-frame" :class="{ invalid: passwordError }">
            <LockKeyhole :size="18" aria-hidden="true" />
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              name="password"
              :autocomplete="isRegister ? 'new-password' : 'current-password'"
              placeholder="至少 6 位密码"
            />
            <button
              class="ghost-icon"
              type="button"
              :aria-label="showPassword ? '隐藏密码' : '显示密码'"
              @click="showPassword = !showPassword"
            >
              <EyeOff v-if="showPassword" :size="18" />
              <Eye v-else :size="18" />
            </button>
          </div>
          <small v-if="passwordError">{{ passwordError }}</small>
        </label>

        <label v-if="isRegister" class="field-group">
          <span>确认密码</span>
          <div class="input-frame" :class="{ invalid: confirmPasswordError }">
            <LockKeyhole :size="18" aria-hidden="true" />
            <input
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              name="confirm-password"
              autocomplete="new-password"
              placeholder="再次输入密码"
            />
            <button
              class="ghost-icon"
              type="button"
              :aria-label="showConfirmPassword ? '隐藏确认密码' : '显示确认密码'"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <EyeOff v-if="showConfirmPassword" :size="18" />
              <Eye v-else :size="18" />
            </button>
          </div>
          <small v-if="confirmPasswordError">{{ confirmPasswordError }}</small>
        </label>

        <div class="form-options">
          <label v-if="!isRegister" class="check-row">
            <input v-model="form.remember" type="checkbox" />
            <span>记住我</span>
          </label>
          <label v-else class="check-row">
            <input v-model="form.agree" type="checkbox" />
            <span>我同意服务条款和隐私政策</span>
          </label>
          <a v-if="!isRegister" href="#reset">忘记密码？</a>
        </div>
        <small v-if="agreeError" class="option-error">{{ agreeError }}</small>

        <button class="submit-button" type="submit">
          <span>{{ modeCopy.cta }}</span>
          <ArrowRight :size="19" />
        </button>
      </form>

      <button class="showcase-link" type="button" @click="goShowcase">
        先逛官网展示页
      </button>

      <p class="switch-line">
        {{ modeCopy.switchText }}
        <button
          type="button"
          @click="switchMode(isRegister ? 'login' : 'register')"
        >
          {{ modeCopy.switchAction }}
        </button>
      </p>
    </section>
  </main>

  <main v-else-if="currentPage === 'home'" class="home-shell" aria-labelledby="home-title">
    <header class="home-header">
      <div class="home-brand">
        <img :src="brandLogo" alt="NEON WALK" />
        <div>
          <strong>NEON WALK</strong>
          <span>Urban Select</span>
        </div>
      </div>

      <div class="home-nav-actions">
        <button class="ghost-button" type="button" @click="goShowcase">官网展示页</button>
        <button class="logout-button" type="button" @click="logout">退出登录</button>
      </div>
    </header>

    <section class="home-hero">
      <div>
        <p class="eyebrow">MEMBER HOME</p>
        <h1 id="home-title">欢迎回来，{{ displayName }}</h1>
        <p>
          这里是你的会员主页。购物车、收藏单品、积分权益和本季 Drop 会集中展示在这里。
        </p>
        <div class="home-actions">
          <button type="button" @click="goShowcase">进入官网展示页</button>
          <a href="#favorites">查看收藏</a>
        </div>
      </div>
    </section>

    <section class="home-grid" aria-label="会员概览">
      <article>
        <span>购物车</span>
        <strong>0</strong>
        <p>登录后可同步未结算商品。</p>
      </article>
      <article>
        <span>收藏夹</span>
        <strong>0</strong>
        <p>保存喜欢的外套、鞋履和配饰。</p>
      </article>
      <article>
        <span>会员积分</span>
        <strong>1280</strong>
        <p>可用于本季 Drop 优惠兑换。</p>
      </article>
    </section>
  </main>

  <main v-else class="showcase-shell" aria-labelledby="showcase-title">
    <header class="showcase-header">
      <button class="home-brand showcase-brand" type="button" @click="goShowcase">
        <img :src="brandLogo" alt="NEON WALK" />
        <span>
          <strong>NEON WALK</strong>
          <small>Official Showcase</small>
        </span>
      </button>

      <nav class="showcase-nav" aria-label="官网导航">
        <a href="#drops">新品</a>
        <a href="#lookbook">Lookbook</a>
        <a href="#store">门店</a>
      </nav>

      <button class="logout-button" type="button" @click="isAuthed ? logout() : goLogin()">
        {{ isAuthed ? '退出登录' : '登录' }}
      </button>
    </header>

    <section class="showcase-hero">
      <div>
        <p class="eyebrow">OFFICIAL SITE</p>
        <h1 id="showcase-title">NEON WALK 潮流官网展示页</h1>
        <p>
          浏览本季 Drop、品牌 Lookbook、门店信息与会员权益。这里是对外展示页面，不需要登录也能访问。
        </p>
        <div class="home-actions">
          <a href="#drops">查看新品</a>
          <button type="button" @click="goLogin">会员登录</button>
        </div>
      </div>
    </section>

    <section id="drops" class="showcase-grid" aria-label="官网展示内容">
      <article>
        <span>01</span>
        <h2>Spring Drop</h2>
        <p>机能外套、宽松卫衣和复古鞋履，围绕城市通勤与街头层次搭配。</p>
      </article>
      <article id="lookbook">
        <span>02</span>
        <h2>Lookbook</h2>
        <p>用完整造型展示上衣、裤装、鞋履和包袋的搭配关系。</p>
      </article>
      <article id="store">
        <span>03</span>
        <h2>Showroom</h2>
        <p>上海淮海中路 NEON WALK Showroom，支持到店试穿和会员预约。</p>
      </article>
    </section>
  </main>
</template>
