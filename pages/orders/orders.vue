<template>
  <view class="orders-container">
    <view class="tabs">
      <view 
        class="tab-item" 
        v-for="(tab, index) in tabs" 
        :key="index"
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        {{ tab }}
      </view>
    </view>

    <view class="content">
      <view class="order-list" v-if="filteredOrders.length > 0">
        <view 
          class="order-card" 
          v-for="order in filteredOrders" 
          :key="order.id"
          @click="goToDetail(order.id)"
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

          <view class="order-body">
            <view class="order-info-row">
              <text class="order-label">就诊时间</text>
              <text class="order-value">{{ order.appointmentTime }}</text>
            </view>
            <view class="order-info-row">
              <text class="order-label">车型</text>
              <text class="order-value">{{ order.vehicleType }}</text>
            </view>
            <view class="order-info-row" v-if="order.specialNote">
              <text class="order-label">特殊说明</text>
              <text class="order-value">{{ order.specialNote }}</text>
            </view>
            <view class="order-info-row" v-if="order.driverName">
              <text class="order-label">司机</text>
              <text class="order-value">{{ order.driverName }}</text>
            </view>
          </view>

          <view class="order-footer">
            <view class="order-price">
              <text class="price-label">订单金额：</text>
              <text class="price-value">¥{{ order.totalPrice }}</text>
            </view>
            <view class="order-actions">
              <button 
                class="btn btn-secondary" 
                v-if="order.status === 'pending'"
                @click.stop="cancelOrder(order.id)"
              >
                取消订单
              </button>
              <button 
                class="btn btn-primary" 
                v-if="order.status === 'accepted'"
                @click.stop="goToTracking(order.id)"
              >
                实时追踪
              </button>
              <button 
                class="btn btn-primary" 
                v-if="order.status === 'completed' && !order.evaluated"
                @click.stop="evaluateOrder(order.id)"
              >
                评价订单
              </button>
              <button 
                class="btn btn-secondary" 
                v-if="order.status === 'completed'"
                @click.stop="reorder(order.id)"
              >
                再次预约
              </button>
            </view>
          </view>
        </view>
      </view>

      <view class="empty" v-else>
        <text class="empty-icon">📋</text>
        <text class="empty-text">暂无订单</text>
        <button class="btn btn-primary mt-20" @click="goToBooking">
          立即预约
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
      tabs: ['全部', '待接单', '进行中', '已完成', '已取消'],
      activeTab: 0,
      orders: []
    }
  },
  computed: {
    filteredOrders() {
      if (this.activeTab === 0) {
        return this.orders
      }
      
      const statusMap = {
        1: 'pending',
        2: 'accepted',
        3: 'completed',
        4: 'cancelled'
      }
      
      const status = statusMap[this.activeTab]
      return this.orders.filter(order => order.status === status)
    }
  },
  onLoad() {
    this.loadOrders()
  },
  onShow() {
    this.loadOrders()
  },
  onPullDownRefresh() {
    this.loadOrders()
    setTimeout(() => {
      uni.stopPullDownRefresh()
    }, 1000)
  },
  methods: {
    loadOrders() {
      this.orders = mockData.mockOrders
    },

    switchTab(index) {
      this.activeTab = index
    },

    goToDetail(orderId) {
      uni.navigateTo({
        url: `/pages/order-detail/order-detail?id=${orderId}`
      })
    },

    goToTracking(orderId) {
      uni.navigateTo({
        url: `/pages/tracking/tracking?orderId=${orderId}`
      })
    },

    cancelOrder(orderId) {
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
              
              const order = this.orders.find(o => o.id === orderId)
              if (order) {
                order.status = 'cancelled'
                order.statusText = '已取消'
              }

              uni.showToast({
                title: '订单已取消',
                icon: 'success'
              })
            }, 1000)
          }
        }
      })
    },

    evaluateOrder(orderId) {
      uni.navigateTo({
        url: `/pages/order-detail/order-detail?id=${orderId}&evaluate=true`
      })
    },

    reorder(orderId) {
      const order = this.orders.find(o => o.id === orderId)
      if (order) {
        uni.switchTab({
          url: '/pages/booking/booking'
        })
      }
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
.orders-container {
  min-height: 100vh;
  background-color: #F5F5F5;
}

.tabs {
  display: flex;
  background-color: #FFFFFF;
  padding: 0 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.tab-item {
  flex: 1;
  height: 100rpx;
  line-height: 100rpx;
  text-align: center;
  font-size: 32rpx;
  color: #666666;
  position: relative;
}

.tab-item.active {
  color: #4A90E2;
  font-weight: bold;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 6rpx;
  background-color: #4A90E2;
  border-radius: 3rpx;
}

.content {
  padding: 30rpx;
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
  margin-bottom: 25rpx;
  padding-bottom: 25rpx;
  border-bottom: 2rpx solid #E8E8E8;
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

.order-body {
  margin-bottom: 25rpx;
}

.order-info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.order-label {
  font-size: 28rpx;
  color: #999999;
}

.order-value {
  font-size: 28rpx;
  color: #333333;
  text-align: right;
  flex: 1;
  margin-left: 20rpx;
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 25rpx;
  border-top: 2rpx solid #E8E8E8;
}

.order-price {
  display: flex;
  align-items: baseline;
  gap: 10rpx;
}

.price-label {
  font-size: 28rpx;
  color: #666666;
}

.price-value {
  font-size: 40rpx;
  font-weight: bold;
  color: #FF4D4F;
}

.order-actions {
  display: flex;
  gap: 15rpx;
}

.order-actions .btn {
  padding: 15rpx 30rpx;
  font-size: 28rpx;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 150rpx 0;
}

.empty-icon {
  font-size: 160rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #999999;
}
</style>
