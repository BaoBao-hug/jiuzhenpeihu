<template>
  <view class="index-container">
    <view class="header">
      <view class="user-info" @click="goToProfile">
        <image class="avatar" src="/static/avatar.png" mode="aspectFill"></image>
        <view class="user-text">
          <text class="greeting">您好，</text>
          <text class="username">{{ userInfo.name || '用户' }}</text>
        </view>
      </view>
      <view class="header-actions">
        <view class="action-btn" @click="handleEmergencyCall">
          <text class="action-icon">📞</text>
          <text class="action-text">紧急呼叫</text>
        </view>
      </view>
    </view>

    <view class="quick-actions">
      <view class="action-card" @click="goToBooking">
        <view class="action-icon-large">🚗</view>
        <text class="action-title">立即预约</text>
        <text class="action-desc">快速预约用车</text>
      </view>
      <view class="action-card" @click="goToOrders">
        <view class="action-icon-large">📋</view>
        <text class="action-title">我的订单</text>
        <text class="action-desc">查看订单状态</text>
      </view>
      <view class="action-card" @click="goToPrice">
        <view class="action-icon-large">💰</view>
        <text class="action-title">收费标准</text>
        <text class="action-desc">价格透明公开</text>
      </view>
      <view class="action-card" @click="handleContactService">
        <view class="action-icon-large">💬</view>
        <text class="action-title">联系客服</text>
        <text class="action-desc">7x24小时服务</text>
      </view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">附近医院</text>
        <text class="section-more" @click="goToBooking">查看更多 ></text>
      </view>
      <scroll-view class="hospital-list" scroll-x>
        <view 
          class="hospital-card" 
          v-for="hospital in nearbyHospitals" 
          :key="hospital.id"
          @click="selectHospital(hospital)"
        >
          <view class="hospital-icon">🏥</view>
          <view class="hospital-info">
            <text class="hospital-name">{{ hospital.name }}</text>
            <text class="hospital-level">{{ hospital.level }}</text>
            <view class="hospital-tags">
              <text 
                class="tag" 
                v-for="(tag, index) in hospital.tags" 
                :key="index"
              >
                {{ tag }}
              </text>
            </view>
            <text class="hospital-distance">距离 {{ hospital.distance }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <view class="section">
      <view class="section-header">
        <text class="section-title">最近订单</text>
        <text class="section-more" @click="goToOrders">查看全部 ></text>
      </view>
      <view class="order-list">
        <view 
          class="order-card" 
          v-for="order in recentOrders" 
          :key="order.id"
          @click="goToOrderDetail(order.id)"
        >
          <view class="order-header">
            <text class="order-hospital">{{ order.hospital }}</text>
            <text 
              class="order-status" 
              :class="'status-' + order.status"
            >
              {{ order.statusText }}
            </text>
          </view>
          <view class="order-info">
            <text class="order-time">📅 {{ order.appointmentTime }}</text>
            <text class="order-vehicle">🚗 {{ order.vehicleType }}</text>
          </view>
          <view class="order-footer">
            <text class="order-price">¥{{ order.totalPrice }}</text>
            <text class="order-date">{{ order.createdAt }}</text>
          </view>
        </view>
        
        <view class="empty" v-if="recentOrders.length === 0">
          <text class="empty-icon">📋</text>
          <text class="empty-text">暂无订单</text>
        </view>
      </view>
    </view>

    <view class="banner">
      <view class="banner-content">
        <text class="banner-title">新用户专享优惠</text>
        <text class="banner-desc">首单立减20元</text>
        <button class="banner-btn" @click="goToBooking">立即预约</button>
      </view>
    </view>
  </view>
</template>

<script>
import mockData from '@/mock/data.js'

export default {
  data() {
    return {
      userInfo: {
        name: '张大爷',
        phone: '138****5678'
      },
      nearbyHospitals: [],
      recentOrders: []
    }
  },
  onLoad() {
    this.loadData()
  },
  onShow() {
    this.loadRecentOrders()
  },
  methods: {
    loadData() {
      this.nearbyHospitals = mockData.mockHospitals.slice(0, 5)
      this.loadRecentOrders()
    },

    loadRecentOrders() {
      this.recentOrders = mockData.mockOrders.slice(0, 2)
    },

    goToProfile() {
      uni.switchTab({
        url: '/pages/profile/profile'
      })
    },

    goToBooking() {
      uni.switchTab({
        url: '/pages/booking/booking'
      })
    },

    goToOrders() {
      uni.switchTab({
        url: '/pages/orders/orders'
      })
    },

    goToPrice() {
      uni.navigateTo({
        url: '/pages/price/price'
      })
    },

    goToOrderDetail(orderId) {
      uni.navigateTo({
        url: `/pages/order-detail/order-detail?id=${orderId}`
      })
    },

    selectHospital(hospital) {
      uni.navigateTo({
        url: `/pages/booking/booking?hospitalId=${hospital.id}`
      })
    },

    handleEmergencyCall() {
      uni.showModal({
        title: '紧急呼叫',
        content: '是否拨打紧急服务电话？',
        confirmText: '拨打',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            uni.makePhoneCall({
              phoneNumber: '120'
            })
          }
        }
      })
    },

    handleContactService() {
      uni.showModal({
        title: '联系客服',
        content: '客服电话：400-123-4567\n服务时间：7x24小时',
        confirmText: '拨打',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            uni.makePhoneCall({
              phoneNumber: '4001234567'
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.index-container {
  min-height: 100vh;
  background-color: #F5F5F5;
  padding-bottom: 30rpx;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  color: #FFFFFF;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background-color: #FFFFFF;
}

.user-text {
  display: flex;
  flex-direction: column;
}

.greeting {
  font-size: 28rpx;
  opacity: 0.9;
}

.username {
  font-size: 36rpx;
  font-weight: bold;
  margin-top: 5rpx;
}

.header-actions {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
  padding: 15rpx 20rpx;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 12rpx;
}

.action-icon {
  font-size: 40rpx;
}

.action-text {
  font-size: 24rpx;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  padding: 30rpx;
  margin-top: -30rpx;
}

.action-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 40rpx 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.action-icon-large {
  font-size: 80rpx;
}

.action-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
}

.action-desc {
  font-size: 28rpx;
  color: #999999;
}

.section {
  margin: 30rpx;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  padding-left: 20rpx;
  border-left: 8rpx solid #4A90E2;
}

.section-more {
  font-size: 28rpx;
  color: #4A90E2;
}

.hospital-list {
  white-space: nowrap;
}

.hospital-card {
  display: inline-block;
  width: 280rpx;
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-right: 20rpx;
  vertical-align: top;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.hospital-icon {
  font-size: 60rpx;
  text-align: center;
  margin-bottom: 20rpx;
}

.hospital-info {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.hospital-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.hospital-level {
  font-size: 28rpx;
  color: #4A90E2;
}

.hospital-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
}

.hospital-tags .tag {
  font-size: 22rpx;
  padding: 6rpx 12rpx;
  background-color: #F0F0F0;
  color: #666666;
  border-radius: 6rpx;
}

.hospital-distance {
  font-size: 24rpx;
  color: #999999;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.order-card {
  background-color: #FFFFFF;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.order-hospital {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
}

.order-status {
  font-size: 28rpx;
  padding: 8rpx 20rpx;
  border-radius: 30rpx;
}

.status-pending {
  background-color: #FFFBE6;
  color: #FAAD14;
}

.status-accepted {
  background-color: #E6F7FF;
  color: #4A90E2;
}

.status-completed {
  background-color: #F6FFED;
  color: #52C41A;
}

.status-cancelled {
  background-color: #FFF1F0;
  color: #FF4D4F;
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
  margin-bottom: 20rpx;
}

.order-time,
.order-vehicle {
  font-size: 28rpx;
  color: #666666;
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 20rpx;
  border-top: 2rpx solid #E8E8E8;
}

.order-price {
  font-size: 40rpx;
  font-weight: bold;
  color: #FF4D4F;
}

.order-date {
  font-size: 24rpx;
  color: #999999;
}

.banner {
  margin: 30rpx;
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
  border-radius: 16rpx;
  padding: 40rpx;
  color: #FFFFFF;
}

.banner-content {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.banner-title {
  font-size: 40rpx;
  font-weight: bold;
}

.banner-desc {
  font-size: 32rpx;
  opacity: 0.95;
}

.banner-btn {
  width: 200rpx;
  height: 70rpx;
  line-height: 70rpx;
  background-color: #FFFFFF;
  color: #FF6B6B;
  border-radius: 35rpx;
  font-size: 32rpx;
  font-weight: bold;
  margin-top: 10rpx;
  padding: 0;
}
</style>
