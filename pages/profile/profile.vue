<template>
  <view class="profile-container">
    <view class="header">
      <view class="user-info">
        <view class="avatar">
          <text class="avatar-text">{{ userInfo.name.charAt(0) }}</text>
        </view>
        <view class="user-details">
          <text class="user-name">{{ userInfo.name }}</text>
          <text class="user-phone">{{ userInfo.phone }}</text>
        </view>
      </view>
      
      <view class="stats">
        <view class="stat-item">
          <text class="stat-value">{{ userInfo.totalOrders }}</text>
          <text class="stat-label">总订单</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ userInfo.coupons }}</text>
          <text class="stat-label">优惠券</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ userInfo.points }}</text>
          <text class="stat-label">积分</text>
        </view>
      </view>
    </view>

    <view class="content">
      <view class="card">
        <view class="section-title">我的服务</view>
        
        <view class="service-list">
          <view class="service-item" @click="goToOrders">
            <text class="service-icon">📋</text>
            <text class="service-name">我的订单</text>
            <text class="service-arrow">›</text>
          </view>
          <view class="service-item" @click="goToCoupons">
            <text class="service-icon">🎫</text>
            <text class="service-name">优惠券</text>
            <view class="service-badge">{{ userInfo.coupons }}</view>
            <text class="service-arrow">›</text>
          </view>
          <view class="service-item" @click="goToPoints">
            <text class="service-icon">💎</text>
            <text class="service-name">积分中心</text>
            <text class="service-arrow">›</text>
          </view>
          <view class="service-item" @click="goToFavorites">
            <text class="service-icon">⭐</text>
            <text class="service-name">收藏医院</text>
            <text class="service-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">账户设置</view>
        
        <view class="setting-list">
          <view class="setting-item" @click="goToProfileEdit">
            <text class="setting-icon">👤</text>
            <text class="setting-name">个人资料</text>
            <text class="setting-arrow">›</text>
          </view>
          <view class="setting-item" @click="goToAddress">
            <text class="setting-icon">📍</text>
            <text class="setting-name">常用地址</text>
            <text class="setting-arrow">›</text>
          </view>
          <view class="setting-item" @click="goToPayment">
            <text class="setting-icon">💳</text>
            <text class="setting-name">支付方式</text>
            <text class="setting-arrow">›</text>
          </view>
          <view class="setting-item" @click="goToEmergency">
            <text class="setting-icon">🆘</text>
            <text class="setting-name">紧急联系人</text>
            <text class="setting-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">其他</view>
        
        <view class="other-list">
          <view class="other-item" @click="goToHelp">
            <text class="other-icon">❓</text>
            <text class="other-name">帮助中心</text>
            <text class="other-arrow">›</text>
          </view>
          <view class="other-item" @click="goToFeedback">
            <text class="other-icon">💬</text>
            <text class="other-name">意见反馈</text>
            <text class="other-arrow">›</text>
          </view>
          <view class="other-item" @click="goToAbout">
            <text class="other-icon">ℹ️</text>
            <text class="other-name">关于我们</text>
            <text class="other-arrow">›</text>
          </view>
          <view class="other-item" @click="goToSettings">
            <text class="other-icon">⚙️</text>
            <text class="other-name">设置</text>
            <text class="other-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">适老化设置</view>
        
        <view class="accessibility-list">
          <view class="accessibility-item">
            <view class="accessibility-left">
              <text class="accessibility-icon">🔤</text>
              <text class="accessibility-name">大字体</text>
            </view>
            <switch 
              :checked="settings.largeFont" 
              @change="toggleLargeFont"
              color="#4A90E2"
            />
          </view>
          <view class="accessibility-item">
            <view class="accessibility-left">
              <text class="accessibility-icon">🌓</text>
              <text class="accessibility-name">高对比度</text>
            </view>
            <switch 
              :checked="settings.highContrast" 
              @change="toggleHighContrast"
              color="#4A90E2"
            />
          </view>
          <view class="accessibility-item">
            <view class="accessibility-left">
              <text class="accessibility-icon">🔊</text>
              <text class="accessibility-name">语音播报</text>
            </view>
            <switch 
              :checked="settings.voiceBroadcast" 
              @change="toggleVoiceBroadcast"
              color="#4A90E2"
            />
          </view>
        </view>
      </view>

      <button class="btn btn-logout" @click="logout">
        退出登录
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {
        name: '张阿姨',
        phone: '138****5678',
        avatar: '',
        totalOrders: 28,
        coupons: 3,
        points: 1250
      },
      settings: {
        largeFont: false,
        highContrast: false,
        voiceBroadcast: false
      }
    }
  },
  onLoad() {
    this.loadUserInfo()
    this.loadSettings()
  },
  methods: {
    loadUserInfo() {
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo) {
        this.userInfo = userInfo
      }
    },

    loadSettings() {
      const settings = uni.getStorageSync('accessibilitySettings')
      if (settings) {
        this.settings = settings
      }
    },

    toggleLargeFont(e) {
      this.settings.largeFont = e.detail.value
      this.saveSettings()
      this.applySettings()
    },

    toggleHighContrast(e) {
      this.settings.highContrast = e.detail.value
      this.saveSettings()
      this.applySettings()
    },

    toggleVoiceBroadcast(e) {
      this.settings.voiceBroadcast = e.detail.value
      this.saveSettings()
    },

    saveSettings() {
      uni.setStorageSync('accessibilitySettings', this.settings)
    },

    applySettings() {
      if (this.settings.largeFont) {
        uni.setStorageSync('fontSize', 'large')
      } else {
        uni.setStorageSync('fontSize', 'normal')
      }

      if (this.settings.highContrast) {
        uni.setStorageSync('contrast', 'high')
      } else {
        uni.setStorageSync('contrast', 'normal')
      }

      uni.showToast({
        title: '设置已应用',
        icon: 'success'
      })
    },

    goToOrders() {
      uni.switchTab({
        url: '/pages/orders/orders'
      })
    },

    goToCoupons() {
      uni.showToast({
        title: '优惠券功能开发中',
        icon: 'none'
      })
    },

    goToPoints() {
      uni.showToast({
        title: '积分中心功能开发中',
        icon: 'none'
      })
    },

    goToFavorites() {
      uni.showToast({
        title: '收藏功能开发中',
        icon: 'none'
      })
    },

    goToProfileEdit() {
      uni.showToast({
        title: '个人资料功能开发中',
        icon: 'none'
      })
    },

    goToAddress() {
      uni.showToast({
        title: '常用地址功能开发中',
        icon: 'none'
      })
    },

    goToPayment() {
      uni.showToast({
        title: '支付方式功能开发中',
        icon: 'none'
      })
    },

    goToEmergency() {
      uni.showToast({
        title: '紧急联系人功能开发中',
        icon: 'none'
      })
    },

    goToHelp() {
      uni.showToast({
        title: '帮助中心功能开发中',
        icon: 'none'
      })
    },

    goToFeedback() {
      uni.showToast({
        title: '意见反馈功能开发中',
        icon: 'none'
      })
    },

    goToAbout() {
      uni.showToast({
        title: '关于我们功能开发中',
        icon: 'none'
      })
    },

    goToSettings() {
      uni.showToast({
        title: '设置功能开发中',
        icon: 'none'
      })
    },

    logout() {
      uni.showModal({
        title: '退出登录',
        content: '确定要退出登录吗？',
        confirmText: '退出',
        confirmColor: '#FF4D4F',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('userInfo')
            uni.removeStorageSync('token')
            
            uni.showToast({
              title: '已退出登录',
              icon: 'success'
            })

            setTimeout(() => {
              uni.reLaunch({
                url: '/pages/login/login'
              })
            }, 1500)
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.profile-container {
  min-height: 100vh;
  background-color: #F5F5F5;
}

.header {
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  padding: 60rpx 30rpx 40rpx;
  color: #FFFFFF;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #4A90E2;
}

.user-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.user-name {
  font-size: 40rpx;
  font-weight: bold;
}

.user-phone {
  font-size: 28rpx;
  opacity: 0.9;
}

.stats {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
  padding: 30rpx;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
}

.stat-value {
  font-size: 40rpx;
  font-weight: bold;
}

.stat-label {
  font-size: 24rpx;
  opacity: 0.9;
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background-color: rgba(255, 255, 255, 0.3);
}

.content {
  padding: 30rpx;
}

.service-list,
.setting-list,
.other-list,
.accessibility-list {
  display: flex;
  flex-direction: column;
}

.service-item,
.setting-item,
.other-item,
.accessibility-item {
  display: flex;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 2rpx solid #E8E8E8;
}

.service-item:last-child,
.setting-item:last-child,
.other-item:last-child,
.accessibility-item:last-child {
  border-bottom: none;
}

.service-icon,
.setting-icon,
.other-icon,
.accessibility-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.service-name,
.setting-name,
.other-name,
.accessibility-name {
  flex: 1;
  font-size: 32rpx;
  color: #333333;
}

.service-badge {
  background-color: #FF4D4F;
  color: #FFFFFF;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
  margin-right: 10rpx;
}

.service-arrow,
.setting-arrow,
.other-arrow {
  font-size: 48rpx;
  color: #CCCCCC;
}

.accessibility-left {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.btn-logout {
  width: 100%;
  margin-top: 30rpx;
  background-color: #FFFFFF;
  color: #FF4D4F;
  border: 2rpx solid #FF4D4F;
  padding: 30rpx;
  border-radius: 16rpx;
  font-size: 32rpx;
}

.btn-logout::after {
  border: none;
}
</style>
