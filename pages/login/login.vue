<template>
  <view class="login-container">
    <view class="login-header">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="title">就诊用车陪护</text>
      <text class="subtitle">为老年人提供专业出行服务</text>
    </view>

    <view class="login-content">
      <view class="card">
        <view class="section-title">登录方式</view>
        
        <button class="btn btn-primary btn-large" @click="handleWechatLogin">
          <text class="btn-icon">📱</text>
          <text>微信一键登录</text>
        </button>

        <view class="divider"></view>

        <view class="phone-login">
          <view class="label">手机号登录</view>
          <input 
            class="input input-large" 
            v-model="phone" 
            type="number" 
            placeholder="请输入手机号"
            maxlength="11"
          />
          <view class="code-row">
            <input 
              class="input input-large" 
              v-model="code" 
              type="number" 
              placeholder="请输入验证码"
              maxlength="6"
            />
            <button 
              class="btn btn-secondary" 
              :disabled="countdown > 0"
              @click="sendCode"
            >
              {{ countdown > 0 ? `${countdown}秒` : '获取验证码' }}
            </button>
          </view>
          <button class="btn btn-primary btn-large mt-20" @click="handlePhoneLogin">
            登录
          </button>
        </view>
      </view>

      <view class="agreement">
        <checkbox-group @change="handleAgreementChange">
          <label class="agreement-label">
            <checkbox :checked="agreed" color="#4A90E2" />
            <text>我已阅读并同意</text>
            <text class="link">《用户协议》</text>
            <text>和</text>
            <text class="link">《隐私政策》</text>
          </label>
        </checkbox-group>
      </view>

      <view class="tips">
        <view class="tip-item">
          <text class="tip-icon">🎯</text>
          <text>专业司机，全程陪护</text>
        </view>
        <view class="tip-item">
          <text class="tip-icon">🚗</text>
          <text>多种车型，满足需求</text>
        </view>
        <view class="tip-item">
          <text class="tip-icon">💰</text>
          <text>价格透明，无隐形消费</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      phone: '',
      code: '',
      agreed: false,
      countdown: 0,
      timer: null
    }
  },
  onLoad() {
    const token = uni.getStorageSync('token')
    if (token) {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }
  },
  onUnload() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    handleWechatLogin() {
      if (!this.agreed) {
        uni.showToast({
          title: '请先同意用户协议',
          icon: 'none'
        })
        return
      }

      uni.showLoading({
        title: '登录中...'
      })

      uni.login({
        provider: 'weixin',
        success: (loginRes) => {
          console.log('微信登录成功', loginRes)
          
          setTimeout(() => {
            uni.hideLoading()
            
            const token = 'mock_token_' + Date.now()
            uni.setStorageSync('token', token)
            
            uni.showToast({
              title: '登录成功',
              icon: 'success'
            })

            setTimeout(() => {
              uni.switchTab({
                url: '/pages/index/index'
              })
            }, 1500)
          }, 1000)
        },
        fail: (err) => {
          uni.hideLoading()
          uni.showToast({
            title: '登录失败',
            icon: 'none'
          })
        }
      })
    },

    sendCode() {
      if (!this.phone) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none'
        })
        return
      }

      if (!/^1[3-9]\d{9}$/.test(this.phone)) {
        uni.showToast({
          title: '手机号格式不正确',
          icon: 'none'
        })
        return
      }

      uni.showLoading({
        title: '发送中...'
      })

      setTimeout(() => {
        uni.hideLoading()
        uni.showToast({
          title: '验证码已发送',
          icon: 'success'
        })

        this.countdown = 60
        this.timer = setInterval(() => {
          this.countdown--
          if (this.countdown <= 0) {
            clearInterval(this.timer)
          }
        }, 1000)
      }, 1000)
    },

    handlePhoneLogin() {
      if (!this.agreed) {
        uni.showToast({
          title: '请先同意用户协议',
          icon: 'none'
        })
        return
      }

      if (!this.phone) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none'
        })
        return
      }

      if (!this.code) {
        uni.showToast({
          title: '请输入验证码',
          icon: 'none'
        })
        return
      }

      uni.showLoading({
        title: '登录中...'
      })

      setTimeout(() => {
        uni.hideLoading()
        
        const token = 'mock_token_' + Date.now()
        uni.setStorageSync('token', token)
        
        uni.showToast({
          title: '登录成功',
          icon: 'success'
        })

        setTimeout(() => {
          uni.switchTab({
            url: '/pages/index/index'
          })
        }, 1500)
      }, 1000)
    },

    handleAgreementChange(e) {
      this.agreed = e.detail.value.length > 0
    }
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  padding: 60rpx 30rpx;
  box-sizing: border-box;
}

.login-header {
  text-align: center;
  margin-bottom: 60rpx;
  color: #FFFFFF;
}

.logo {
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 30rpx;
  border-radius: 50%;
  background-color: #FFFFFF;
}

.title {
  display: block;
  font-size: 56rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.subtitle {
  display: block;
  font-size: 32rpx;
  opacity: 0.9;
}

.login-content {
  .card {
    background-color: #FFFFFF;
    border-radius: 24rpx;
    padding: 50rpx 40rpx;
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
  }
}

.section-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  text-align: center;
  margin-bottom: 40rpx;
}

.btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
}

.btn-icon {
  font-size: 48rpx;
}

.code-row {
  display: flex;
  gap: 20rpx;
  margin-top: 30rpx;

  .input {
    flex: 1;
  }

  .btn {
    flex-shrink: 0;
    padding: 0 40rpx;
    font-size: 28rpx;
  }
}

.agreement {
  margin: 40rpx 0;
  text-align: center;
}

.agreement-label {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #FFFFFF;
  gap: 10rpx;
}

.link {
  color: #FFD700;
  text-decoration: underline;
}

.tips {
  margin-top: 60rpx;
}

.tip-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
  font-size: 32rpx;
  color: #FFFFFF;
  margin-bottom: 30rpx;
  opacity: 0.95;
}

.tip-icon {
  font-size: 40rpx;
}
</style>
