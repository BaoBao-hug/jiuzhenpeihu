<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
    this.checkLogin()
    this.applyAccessibilitySettings()
  },
  onShow: function() {
    console.log('App Show')
    this.applyAccessibilitySettings()
  },
  onHide: function() {
    console.log('App Hide')
  },
  methods: {
    checkLogin() {
      const token = uni.getStorageSync('token')
      if (!token) {
        uni.redirectTo({
          url: '/pages/login/login'
        })
      }
    },

    applyAccessibilitySettings() {
      const fontSize = uni.getStorageSync('fontSize') || 'normal'
      const contrast = uni.getStorageSync('contrast') || 'normal'

      if (fontSize === 'large') {
        uni.setStorageSync('appFontSize', 'large')
      } else {
        uni.setStorageSync('appFontSize', 'normal')
      }

      if (contrast === 'high') {
        uni.setStorageSync('appContrast', 'high')
      } else {
        uni.setStorageSync('appContrast', 'normal')
      }
    }
  }
}
</script>

<style lang="scss">
@import './styles/common.scss';

page {
  background-color: #F5F5F5;
  font-size: 32rpx;
  line-height: 1.6;
  color: #333333;
}

page[data-font-size="large"] {
  font-size: 40rpx;
}

page[data-contrast="high"] {
  background-color: #FFFFFF;
  color: #000000;
}

page[data-contrast="high"] .card {
  background-color: #F0F0F0;
  border: 4rpx solid #000000;
}

.container {
  padding: 30rpx;
}

.card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.btn-primary {
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  color: #FFFFFF;
  border-radius: 50rpx;
  padding: 28rpx 60rpx;
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  box-shadow: 0 8rpx 20rpx rgba(74, 144, 226, 0.3);
}

.btn-secondary {
  background-color: #F5F5F5;
  color: #333333;
  border-radius: 50rpx;
  padding: 28rpx 60rpx;
  font-size: 36rpx;
  text-align: center;
  border: 2rpx solid #E0E0E0;
}

page[data-font-size="large"] .btn-primary,
page[data-font-size="large"] .btn-secondary {
  font-size: 44rpx;
  padding: 36rpx 70rpx;
}

.text-primary {
  color: #4A90E2;
}

.text-success {
  color: #52C41A;
}

.text-warning {
  color: #FAAD14;
}

.text-danger {
  color: #FF4D4F;
}

.text-gray {
  color: #999999;
}

page[data-contrast="high"] .text-gray {
  color: #333333;
}

.flex {
  display: flex;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.flex-column {
  display: flex;
  flex-direction: column;
}

.mt-20 {
  margin-top: 20rpx;
}

.mb-20 {
  margin-bottom: 20rpx;
}

.p-30 {
  padding: 30rpx;
}
</style>
