<template>
  <view class="price-container">
    <view class="header">
      <text class="header-title">收费标准</text>
      <text class="header-subtitle">价格透明，无隐形消费</text>
    </view>

    <view class="content">
      <view class="card">
        <view class="section-title">车型价格</view>
        
        <view class="vehicle-price-list">
          <view 
            class="vehicle-price-item" 
            v-for="vehicle in vehicleTypes" 
            :key="vehicle.id"
          >
            <view class="vehicle-header">
              <view class="vehicle-icon">{{ vehicle.icon }}</view>
              <view class="vehicle-info">
                <text class="vehicle-name">{{ vehicle.name }}</text>
                <text class="vehicle-desc">{{ vehicle.desc }}</text>
              </view>
            </view>
            <view class="vehicle-price-detail">
              <view class="price-row">
                <text class="price-label">起步价</text>
                <text class="price-value">¥{{ vehicle.basePrice }}/次</text>
              </view>
              <view class="price-row">
                <text class="price-label">里程费</text>
                <text class="price-value">¥{{ vehicle.unitPrice }}/公里</text>
              </view>
              <view class="price-row">
                <text class="price-label">可载人数</text>
                <text class="price-value">{{ vehicle.capacity }}人</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">其他费用</view>
        
        <view class="other-price-list">
          <view class="other-price-item">
            <view class="other-icon">⏰</view>
            <view class="other-info">
              <text class="other-title">等待费用</text>
              <text class="other-desc">免费等待15分钟，超出后每分钟收费</text>
            </view>
            <text class="other-price">¥0.5/分钟</text>
          </view>
          
          <view class="other-price-item">
            <view class="other-icon">🌙</view>
            <view class="other-info">
              <text class="other-title">夜间服务费</text>
              <text class="other-desc">22:00-06:00期间服务</text>
            </view>
            <text class="other-price">+¥10</text>
          </view>
          
          <view class="other-price-item">
            <view class="other-icon">🎉</view>
            <view class="other-info">
              <text class="other-title">节假日服务费</text>
              <text class="other-desc">法定节假日服务</text>
            </view>
            <text class="other-price">+¥15</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">费用计算示例</view>
        
        <view class="example-list">
          <view class="example-item">
            <view class="example-header">
              <text class="example-title">经济型 - 10公里</text>
              <text class="example-total">¥60</text>
            </view>
            <view class="example-detail">
              <text class="example-desc">起步价 ¥30 + 里程费 ¥30 (10公里 × ¥3/公里)</text>
            </view>
          </view>
          
          <view class="example-item">
            <view class="example-header">
              <text class="example-title">舒适型 - 15公里</text>
              <text class="example-total">¥110</text>
            </view>
            <view class="example-detail">
              <text class="example-desc">起步价 ¥50 + 里程费 ¥60 (15公里 × ¥4/公里)</text>
            </view>
          </view>
          
          <view class="example-item">
            <view class="example-header">
              <text class="example-title">商务型 - 20公里</text>
              <text class="example-total">¥180</text>
            </view>
            <view class="example-detail">
              <text class="example-desc">起步价 ¥80 + 里程费 ¥100 (20公里 × ¥5/公里)</text>
            </view>
          </view>
          
          <view class="example-item">
            <view class="example-header">
              <text class="example-title">无障碍专车 - 10公里（夜间）</text>
              <text class="example-total">¥170</text>
            </view>
            <view class="example-detail">
              <text class="example-desc">起步价 ¥100 + 里程费 ¥60 + 夜间费 ¥10</text>
            </view>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">优惠政策</view>
        
        <view class="policy-list">
          <view class="policy-item">
            <view class="policy-icon">🎁</view>
            <view class="policy-info">
              <text class="policy-title">新用户优惠</text>
              <text class="policy-desc">首单立减20元，每人限享一次</text>
            </view>
          </view>
          
          <view class="policy-item">
            <view class="policy-icon">👴</view>
            <view class="policy-info">
              <text class="policy-title">老年折扣</text>
              <text class="policy-desc">60岁以上用户享9折优惠</text>
            </view>
          </view>
          
          <view class="policy-item">
            <view class="policy-icon">🔄</view>
            <view class="policy-info">
              <text class="policy-title">往返优惠</text>
              <text class="policy-desc">同日往返享8.5折优惠</text>
            </view>
          </view>
          
          <view class="policy-item">
            <view class="policy-icon">📅</view>
            <view class="policy-info">
              <text class="policy-title">会员积分</text>
              <text class="policy-desc">每消费1元积1分，积分可抵扣现金</text>
            </view>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">费用说明</view>
        
        <view class="notice-list">
          <view class="notice-item">
            <text class="notice-dot">•</text>
            <text class="notice-text">所有费用均以人民币计算，精确到分</text>
          </view>
          <view class="notice-item">
            <text class="notice-dot">•</text>
            <text class="notice-text">实际费用以实际行驶里程为准，系统自动计算</text>
          </view>
          <view class="notice-item">
            <text class="notice-dot">•</text>
            <text class="notice-text">等待时间从司机到达上车地点开始计算</text>
          </view>
          <view class="notice-item">
            <text class="notice-dot">•</text>
            <text class="notice-text">如遇交通拥堵等特殊情况，费用按实际行驶时间计算</text>
          </view>
          <view class="notice-item">
            <text class="notice-dot">•</text>
            <text class="notice-text">如需取消订单，请提前30分钟，否则收取取消费用</text>
          </view>
          <view class="notice-item">
            <text class="notice-dot">•</text>
            <text class="notice-text">优惠政策不可叠加使用，最终解释权归平台所有</text>
          </view>
        </view>
      </view>
    </view>

    <view class="footer">
      <button class="btn btn-primary btn-large" @click="goToBooking">
        立即预约
      </button>
    </view>
  </view>
</template>

<script>
import mockData from '@/mock/data.js'

export default {
  data() {
    return {
      vehicleTypes: []
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.vehicleTypes = mockData.mockVehicleTypes
    },

    goToBooking() {
      uni.switchTab({
        url: '/pages/booking/booking'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.price-container {
  min-height: 100vh;
  background-color: #F5F5F5;
  padding-bottom: 150rpx;
}

.header {
  padding: 40rpx 30rpx;
  background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);
  color: #FFFFFF;
}

.header-title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 15rpx;
}

.header-subtitle {
  display: block;
  font-size: 28rpx;
  opacity: 0.9;
}

.content {
  padding: 30rpx;
}

.vehicle-price-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.vehicle-price-item {
  background-color: #F5F5F5;
  border-radius: 16rpx;
  padding: 30rpx;
}

.vehicle-header {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.vehicle-icon {
  font-size: 80rpx;
}

.vehicle-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.vehicle-name {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
}

.vehicle-desc {
  font-size: 28rpx;
  color: #999999;
}

.vehicle-price-detail {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-label {
  font-size: 28rpx;
  color: #666666;
}

.price-value {
  font-size: 32rpx;
  font-weight: bold;
  color: #FF4D4F;
}

.other-price-list {
  display: flex;
  flex-direction: column;
  gap: 25rpx;
}

.other-price-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 25rpx;
  background-color: #F5F5F5;
  border-radius: 12rpx;
}

.other-icon {
  font-size: 60rpx;
  flex-shrink: 0;
}

.other-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.other-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.other-desc {
  font-size: 26rpx;
  color: #999999;
}

.other-price {
  font-size: 36rpx;
  font-weight: bold;
  color: #FF4D4F;
}

.example-list {
  display: flex;
  flex-direction: column;
  gap: 25rpx;
}

.example-item {
  padding: 25rpx;
  background-color: #F5F5F5;
  border-radius: 12rpx;
}

.example-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.example-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.example-total {
  font-size: 40rpx;
  font-weight: bold;
  color: #FF4D4F;
}

.example-detail {
  padding-top: 15rpx;
  border-top: 2rpx solid #E8E8E8;
}

.example-desc {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.8;
}

.policy-list {
  display: flex;
  flex-direction: column;
  gap: 25rpx;
}

.policy-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 25rpx;
  background-color: #F5F5F5;
  border-radius: 12rpx;
}

.policy-icon {
  font-size: 60rpx;
  flex-shrink: 0;
}

.policy-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.policy-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.policy-desc {
  font-size: 26rpx;
  color: #999999;
}

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.notice-item {
  display: flex;
  align-items: flex-start;
  gap: 15rpx;
}

.notice-dot {
  font-size: 20rpx;
  color: #4A90E2;
  margin-top: 10rpx;
}

.notice-text {
  flex: 1;
  font-size: 28rpx;
  color: #666666;
  line-height: 1.8;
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
