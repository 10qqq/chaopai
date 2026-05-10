<script setup>
import { computed, reactive, ref } from 'vue'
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

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  remember: true,
  agree: false,
})

const isRegister = computed(() => authMode.value === 'register')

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
  window.alert(isRegister.value ? '注册成功，欢迎加入 NEON WALK。' : '登录成功，欢迎回来。')
}
</script>

<template>
  <main class="auth-shell">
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
</template>
