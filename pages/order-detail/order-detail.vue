<template>
  <view class="order-detail-container">
    <view class="content" v-if="order">
      <view class="card">
        <view class="status-header">
          <view class="status-icon">{{ statusIcon }}</view>
          <text class="status-text">{{ order.statusText }}</text>
          <text class="status-desc">{{ statusDesc }}</text>
        </view>
      </view>

      <view class="card">
        <view class="section-title">订单信息</view>
        
        <view class="info-list">
          <view class="info-item">
            <text class="info-label">订单编号</text>
            <text class="info-value">{{ order.id }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">就诊医院</text>
            <text class="info-value">{{ order.hospital }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">医院地址</text>
            <text class="info-value">{{ order.hospitalAddress }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">就诊时间</text>
            <text class="info-value">{{ order.appointmentTime }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">车型</text>
            <text class="info-value">{{ order.vehicleType }}</text>
          </view>
          <view class="info-item" v-if="order.specialNote">
            <text class="info-label">特殊说明</text>
            <text class="info-value">{{ order.specialNote }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">下单时间</text>
            <text class="info-value">{{ order.createdAt }}</text>
          </view>
        </view>
      </view>

      <view class="card" v-if="order.driverName">
        <view class="section-title">司机信息</view>
        
        <view class="driver-info">
          <view class="driver-avatar">
            <text class="avatar-text">{{ order.driverName.charAt(0) }}</text>
          </view>
          <view class="driver-details">
            <text class="driver-name">{{ order.driverName }}</text>
            <text class="driver-phone">{{ order.driverPhone }}</text>
          </view>
          <view class="driver-actions">
            <button class="btn btn-secondary" @click="callDriver">
              📞 联系
            </button>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="section-title">费用明细</view>
        
        <view class="price-list">
          <view class="price-item">
            <text class="price-label">基础费用</text>
            <text class="price-value">¥{{ basePrice }}</text>
          </view>
          <view class="price-item">
            <text class="price-label">里程费用</text>
            <text class="price-value">¥{{ distancePrice }}</text>
          </view>
          <view class="price-item" v-if="waitPrice > 0">
            <text class="price-label">等待费用</text>
            <text class="price-value">¥{{ waitPrice }}</text>
          </view>
          <view class="price-item" v-if="nightPrice > 0">
            <text class="price-label">夜间服务费</text>
            <text class="price-value">¥{{ nightPrice }}</text>
          </view>
          <view class="price-divider"></view>
          <view class="price-item total">
            <text class="price-label">订单总额</text>
            <text class="price-value">¥{{ order.totalPrice }}</text>
          </view>
        </view>
      </view>

      <view class="card" v-if="order.status === 'completed' && evaluateMode">
        <view class="section-title">评价订单</view>
        
        <view class="evaluation">
          <view class="star-rating">
            <text 
              class="star" 
              v-for="(star, index) in 5" 
              :key="index"
              :class="{ active: rating >= index + 1 }"
              @click="setRating(index + 1)"
            >
              ⭐
            </text>
          </view>
          
          <view class="comment-input">
            <textarea 
              class="textarea" 
              v-model="comment" 
              placeholder="请输入您的评价（选填）"
              maxlength="200"
            />
            <view class="char-count">{{ comment.length }}/200</view>
          </view>
          
          <button class="btn btn-primary btn-large" @click="submitEvaluation">
            提交评价
          </button>
        </view>
      </view>

      <view class="card" v-if="order.status === 'completed' && order.evaluation">
        <view class="section-title">我的评价</view>
        
        <view class="evaluation-display">
          <view class="star-rating">
            <text 
              class="star active" 
              v-for="(star, index) in order.evaluation.rating" 
              :key="index"
            >
              ⭐
            </text>
          </view>
          <text class="evaluation-comment" v-if="order.evaluation.comment">
            {{ order.evaluation.comment }}
          </text>
          <text class="evaluation-time">{{ order.evaluation.time }}</text>
        </view>
      </view>
    </view>

    <view class="footer" v-if="order">
      <view class="footer-actions">
        <button 
          class="btn btn-secondary" 
          v-if="order.status === 'pending'"
          @click="cancelOrder"
        >
          取消订单
        </button>
        <button 
          class="btn btn-primary" 
          v-if="order.status === 'accepted'"
          @click="goToTracking"
        >
          实时追踪
        </button>
        <button 
          class="btn btn-primary" 
          v-if="order.status === 'completed'"
          @click="reorder"
        >
          再次预约
        </button>
      </view>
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
      evaluateMode: false,
      rating: 5,
      comment: '',
      basePrice: 50,
      distancePrice: 30,
      waitPrice: 0,
      nightPrice: 0
    }
  },
  computed: {
    statusIcon() {
      const iconMap = {
        pending: '⏰',
        accepted: '🚗',
        completed: '✅',
        cancelled: '❌'
      }
      return iconMap[this.order?.status] || ''
    },

    statusDesc() {
      const descMap = {
        pending: '正在为您匹配司机，请耐心等待',
        accepted: '司机已接单，正在前往接您',
        completed: '服务已完成，感谢您的使用',
        cancelled: '订单已取消'
      }
      return descMap[this.order?.status] || ''
    }
  },
  onLoad(options) {
    this.orderId = options.id
    this.evaluateMode = options.evaluate === 'true'
    this.loadOrderDetail()
  },
  methods: {
    loadOrderDetail() {
      this.order = mockData.mockOrders.find(o => o.id === this.orderId)
      
      if (this.order) {
        this.basePrice = 50
        this.distancePrice = this.order.totalPrice - this.basePrice
      }
    },

    setRating(rating) {
      this.rating = rating
    },

    submitEvaluation() {
      if (this.rating === 0) {
        uni.showToast({
          title: '请选择评分',
          icon: 'none'
        })
        return
      }

      uni.showLoading({
        title: '提交中...'
      })

      setTimeout(() => {
        uni.hideLoading()
        
        this.order.evaluation = {
          rating: this.rating,
          comment: this.comment,
          time: new Date().toLocaleString()
        }

        this.evaluateMode = false

        uni.showToast({
          title: '评价成功',
          icon: 'success'
        })
      }, 1000)
    },

    callDriver() {
      if (this.order?.driverPhone) {
        uni.makePhoneCall({
          phoneNumber: this.order.driverPhone.replace(/\*/g, '')
        })
      }
    },

    cancelOrder() {
      uni.showModal({
        title: '取消订单',
        content: '确定要取消这个订单吗？',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({
              title: '取消中...'
            })

            setTimeout(() => {
              uni.hideLoading()
              
              this.order.status = 'cancelled'
              this.order.statusText = '已取消'

              uni.showToast({
                title: '订单已取消',
                icon: 'success'
              })

              setTimeout(() => {
                uni.navigateBack()
              }, 1500)
            }, 1000)
          }
        }
      })
    },

    goToTracking() {
      uni.navigateTo({
        url: `/pages/tracking/tracking?orderId=${this.orderId}`
      })
    },

    reorder() {
      uni.switchTab({
        url: '/pages/booking/booking'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.order-detail-container {
  min-height: 100vh;
  background-color: #F5F5F5;
  padding-bottom: 150rpx;
}

.content {
  padding: 30rpx;
}

.status-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx 0;
}

.status-icon {
  font-size: 120rpx;
  margin-bottom: 20rpx;
}

.status-text {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 15rpx;
}

.status-desc {
  font-size: 28rpx;
  color: #999999;
}

.info-list {
  display: flex;
  flex-direction: column;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 25rpx 0;
  border-bottom: 2rpx solid #E8E8E8;
}

.info-item:last-child {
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

.driver-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 20rpx 0;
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

.driver-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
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

.driver-actions .btn {
  padding: 15rpx 30rpx;
  font-size: 28rpx;
}

.price-list {
  display: flex;
  flex-direction: column;
}

.price-item {
  display: flex;
  justify-content: space-between;
  padding: 20rpx 0;
  font-size: 28rpx;
}

.price-label {
  color: #666666;
}

.price-value {
  color: #333333;
}

.price-divider {
  height: 2rpx;
  background-color: #E8E8E8;
  margin: 20rpx 0;
}

.price-item.total {
  font-size: 36rpx;
  font-weight: bold;
}

.price-item.total .price-value {
  color: #FF4D4F;
  font-size: 48rpx;
}

.evaluation {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.star-rating {
  display: flex;
  justify-content: center;
  gap: 20rpx;
}

.star {
  font-size: 60rpx;
  opacity: 0.3;
}

.star.active {
  opacity: 1;
}

.comment-input {
  position: relative;
}

.char-count {
  position: absolute;
  bottom: 10rpx;
  right: 20rpx;
  font-size: 24rpx;
  color: #999999;
}

.evaluation-display {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  align-items: center;
}

.evaluation-comment {
  font-size: 28rpx;
  color: #666666;
  line-height: 1.8;
  text-align: center;
}

.evaluation-time {
  font-size: 24rpx;
  color: #999999;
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

.footer-actions {
  display: flex;
  gap: 20rpx;
}

.footer-actions .btn {
  flex: 1;
}
</style>
