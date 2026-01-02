<template>
  <view class="tracking-container">
    <view class="map-container">
      <view class="map-placeholder">
        <text class="map-icon">🗺️</text>
        <text class="map-text">地图加载中...</text>
      </view>
      
      <view class="map-info">
        <view class="info-card">
          <text class="info-label">预计到达</text>
          <text class="info-value">{{ eta }}</text>
        </view>
        <view class="info-card">
          <text class="info-label">距离</text>
          <text class="info-value">{{ distance }}</text>
        </view>
      </view>
    </view>

    <view class="content" v-if="order">
      <view class="card">
        <view class="section-title">订单状态</view>
        
        <view class="status-timeline">
          <view 
            class="timeline-item" 
            v-for="(step, index) in timelineSteps" 
            :key="index"
            :class="{ active: currentStep >= index, completed: currentStep > index }"
          >
            <view class="timeline-dot"></view>
            <view class="timeline-content">
              <text class="timeline-title">{{ step.title }}</text>
              <text class="timeline-time">{{ step.time }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="card" v-if="order.driverName">
        <view class="section-title">司机信息</view>
        
        <view class="driver-card">
          <view class="driver-header">
            <view class="driver-avatar">
              <text class="avatar-text">{{ order.driverName.charAt(0) }}</text>
            </view>
            <view class="driver-info">
              <text class="driver-name">{{ order.driverName }}</text>
              <text class="driver-phone">{{ order.driverPhone }}</text>
              <view class="driver-rating">
                <text class="rating-star">⭐</text>
                <text class="rating-score">4.9</text>
                <text class="rating-count">(128单)</text>
              </view>
            </view>
          </view>
          
          <view class="driver-vehicle">
            <text class="vehicle-icon">🚗</text>
            <view class="vehicle-info">
              <text class="vehicle-model">舒适型轿车</text>
              <text class="vehicle-plate">京A·12345</text>
            </view>
          </view>
          
          <view class="driver-actions">
            <button class="btn btn-primary" @click="callDriver">
              📞 联系司机
            </button>
            <button class="btn btn-secondary" @click="sendMessage">
              💬 发消息
            </button>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">行程信息</view>
        
        <view class="route-info">
          <view class="route-point start">
            <view class="point-icon">📍</view>
            <view class="point-info">
              <text class="point-label">上车地点</text>
              <text class="point-address">北京市朝阳区建国路88号</text>
            </view>
          </view>
          
          <view class="route-line"></view>
          
          <view class="route-point end">
            <view class="point-icon">🏥</view>
            <view class="point-info">
              <text class="point-label">目的地</text>
              <text class="point-address">{{ order.hospitalAddress }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">订单详情</view>
        
        <view class="order-info">
          <view class="info-row">
            <text class="info-label">订单编号</text>
            <text class="info-value">{{ order.id }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">就诊时间</text>
            <text class="info-value">{{ order.appointmentTime }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">车型</text>
            <text class="info-value">{{ order.vehicleType }}</text>
          </view>
          <view class="info-row" v-if="order.specialNote">
            <text class="info-label">特殊说明</text>
            <text class="info-value">{{ order.specialNote }}</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">安全提示</view>
        
        <view class="safety-tips">
          <view class="tip-item">
            <text class="tip-icon">🛡️</text>
            <text class="tip-text">上车前请核对车牌号和司机信息</text>
          </view>
          <view class="tip-item">
            <text class="tip-icon">📍</text>
            <text class="tip-text">行程中可随时分享位置给家人</text>
          </view>
          <view class="tip-item">
            <text class="tip-icon">📞</text>
            <text class="tip-text">如有紧急情况，请拨打紧急电话</text>
          </view>
        </view>
      </view>
    </view>

    <view class="footer">
      <button class="btn btn-primary btn-large" @click="shareLocation">
        📍 分享行程给家人
      </button>
    </view>
  </view>
</template>

<script>
import mockData from '@/mock/data.js'

export default {
  data() {
    return {
      orderId: '',
      order: null,
      eta: '5分钟',
      distance: '2.3公里',
      currentStep: 1,
      timelineSteps: [
        { title: '订单已提交', time: '09:00' },
        { title: '司机已接单', time: '09:02' },
        { title: '司机前往中', time: '09:05' },
        { title: '已到达上车点', time: '' },
        { title: '行程中', time: '' },
        { title: '已送达', time: '' }
      ]
    }
  },
  onLoad(options) {
    this.orderId = options.orderId
    this.loadOrderData()
    this.startTracking()
  },
  onUnload() {
    this.stopTracking()
  },
  methods: {
    loadOrderData() {
      this.order = mockData.mockOrders.find(o => o.id === this.orderId)
    },

    startTracking() {
      this.trackingTimer = setInterval(() => {
        this.updateTracking()
      }, 5000)
    },

    stopTracking() {
      if (this.trackingTimer) {
        clearInterval(this.trackingTimer)
      }
    },

    updateTracking() {
      const distances = ['2.3公里', '2.0公里', '1.8公里', '1.5公里', '1.2公里', '1.0公里']
      const etas = ['5分钟', '4分钟', '4分钟', '3分钟', '3分钟', '2分钟']
      
      const randomIndex = Math.floor(Math.random() * distances.length)
      this.distance = distances[randomIndex]
      this.eta = etas[randomIndex]
    },

    callDriver() {
      if (this.order?.driverPhone) {
        uni.makePhoneCall({
          phoneNumber: this.order.driverPhone.replace(/\*/g, '')
        })
      }
    },

    sendMessage() {
      uni.showModal({
        title: '发送消息',
        content: '消息功能开发中，敬请期待',
        showCancel: false
      })
    },

    shareLocation() {
      uni.showModal({
        title: '分享行程',
        content: '是否将您的实时位置分享给家人？',
        confirmText: '分享',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            uni.showToast({
              title: '分享成功',
              icon: 'success'
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.tracking-container {
  min-height: 100vh;
  background-color: #F5F5F5;
  padding-bottom: 150rpx;
}

.map-container {
  position: relative;
  height: 500rpx;
  background-color: #E8E8E8;
}

.map-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 20rpx;
}

.map-icon {
  font-size: 120rpx;
}

.map-text {
  font-size: 32rpx;
  color: #999999;
}

.map-info {
  position: absolute;
  bottom: 30rpx;
  left: 30rpx;
  right: 30rpx;
  display: flex;
  gap: 20rpx;
}

.info-card {
  flex: 1;
  background-color: #FFFFFF;
  border-radius: 12rpx;
  padding: 25rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.info-label {
  font-size: 24rpx;
  color: #999999;
}

.info-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #4A90E2;
}

.content {
  padding: 30rpx;
}

.status-timeline {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.timeline-item {
  display: flex;
  gap: 20rpx;
  position: relative;
}

.timeline-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 15rpx;
  top: 30rpx;
  bottom: -30rpx;
  width: 2rpx;
  background-color: #E8E8E8;
}

.timeline-item.completed:not(:last-child)::after {
  background-color: #52C41A;
}

.timeline-dot {
  width: 32rpx;
  height: 32rpx;
  border-radius: 50%;
  background-color: #E8E8E8;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.timeline-item.active .timeline-dot {
  background-color: #4A90E2;
}

.timeline-item.completed .timeline-dot {
  background-color: #52C41A;
}

.timeline-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.timeline-title {
  font-size: 32rpx;
  color: #333333;
}

.timeline-item.active .timeline-title {
  color: #4A90E2;
  font-weight: bold;
}

.timeline-item.completed .timeline-title {
  color: #52C41A;
}

.timeline-time {
  font-size: 24rpx;
  color: #999999;
}

.driver-card {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.driver-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.driver-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #FFFFFF;
}

.driver-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.driver-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
}

.driver-phone {
  font-size: 28rpx;
  color: #999999;
}

.driver-rating {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.rating-star {
  font-size: 28rpx;
}

.rating-score {
  font-size: 28rpx;
  font-weight: bold;
  color: #FAAD14;
}

.rating-count {
  font-size: 24rpx;
  color: #999999;
}

.driver-vehicle {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 25rpx;
  background-color: #F5F5F5;
  border-radius: 12rpx;
}

.vehicle-icon {
  font-size: 60rpx;
}

.vehicle-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.vehicle-model {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.vehicle-plate {
  font-size: 28rpx;
  color: #666666;
}

.driver-actions {
  display: flex;
  gap: 20rpx;
}

.driver-actions .btn {
  flex: 1;
}

.route-info {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.route-point {
  display: flex;
  align-items: flex-start;
  gap: 20rpx;
  padding: 20rpx 0;
}

.point-icon {
  font-size: 48rpx;
  flex-shrink: 0;
}

.point-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.point-label {
  font-size: 28rpx;
  color: #999999;
}

.point-address {
  font-size: 32rpx;
  color: #333333;
  font-weight: bold;
}

.route-line {
  height: 60rpx;
  border-left: 4rpx dashed #E8E8E8;
  margin-left: 24rpx;
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 15rpx 0;
  border-bottom: 2rpx solid #E8E8E8;
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 28rpx;
  color: #999999;
}

.info-value {
  font-size: 28rpx;
  color: #333333;
  text-align: right;
  flex: 1;
  margin-left: 20rpx;
}

.safety-tips {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 15rpx;
  padding: 20rpx;
  background-color: #FFFBE6;
  border-radius: 12rpx;
}

.tip-icon {
  font-size: 40rpx;
  flex-shrink: 0;
}

.tip-text {
  flex: 1;
  font-size: 28rpx;
  color: #FAAD14;
  line-height: 1.6;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #FFFFFF;
  padding: 30rpx;
  box-shadow: 0 -4rpx 12rpx rgba(0, 0, 0, 0.08);
}
</style>
