<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="login-title">商标供应工作台</h1>
      <el-form ref="form" :model="form" :rules="rules" @submit.native.prevent="submit">
        <el-form-item prop="phone">
          <el-input
            v-model="form.phone"
            name="phone"
            placeholder="手机号"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            name="password"
            type="password"
            placeholder="密码"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <p v-if="error" class="login-error">{{ error }}</p>
        <el-button
          class="login-submit"
          type="primary"
          native-type="submit"
          :loading="loading"
          >登录</el-button
        >
      </el-form>
    </div>
  </div>
</template>

<script>
import { login } from '@/apis/common/common'
import { saveLocalSession } from '@/utils/session'

export default {
  name: 'LoginPage',
  data() {
    return {
      loading: false,
      error: '',
      form: {
        phone: '',
        password: '',
      },
      rules: {
        phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
      },
    }
  },
  methods: {
    submit() {
      this.$refs.form.validate((valid) => {
        if (!valid) {
          return
        }
        this.doLogin()
      })
    },
    async doLogin() {
      this.loading = true
      this.error = ''
      try {
        const res = await login({
          phone: this.form.phone,
          password: this.form.password,
        })
        if (res.code == '00000') {
          saveLocalSession(res.data)
          this.$router.push('/dashboard')
          return
        }
        this.error = res.msg || '登陆失败'
      } catch (e) {
        this.error = '登陆失败'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #f5f5f5;
}
.login-card {
  width: 360px;
  padding: 40px 32px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}
.login-title {
  margin: 0 0 24px;
  font-size: 20px;
  text-align: center;
}
.login-error {
  margin: 0 0 12px;
  color: #f56c6c;
  font-size: 13px;
}
.login-submit {
  width: 100%;
}
</style>
