<template>
  <view class="booking-container">
    <view class="steps">
      <view 
        class="step-item" 
        v-for="(step, index) in steps" 
        :key="index"
        :class="{ active: currentStep === index, completed: currentStep > index }"
      >
        <view class="step-number">{{ index + 1 }}</view>
        <text class="step-title">{{ step }}</text>
      </view>
    </view>

    <view class="content">
      <view class="card" v-show="currentStep === 0">
        <view class="section-title">选择就诊医院</view>
        
        <view class="search-box">
          <input 
            class="input input-large" 
            v-model="searchKeyword" 
            placeholder="搜索医院名称"
            @input="handleSearch"
          />
        </view>

        <scroll-view class="hospital-list" scroll-y>
          <view 
            class="hospital-item" 
            v-for="hospital in filteredHospitals" 
            :key="hospital.id"
            @click="selectHospital(hospital)"
          >
            <view class="hospital-main">
              <text class="hospital-name">{{ hospital.name }}</text>
              <view class="hospital-meta">
                <text class="hospital-level">{{ hospital.level }}</text>
                <text class="hospital-distance">{{ hospital.distance }}</text>
              </view>
            </view>
            <view class="hospital-tags">
              <text 
                class="tag tag-primary" 
                v-for="(tag, index) in hospital.tags" 
                :key="index"
              >
                {{ tag }}
              </text>
            </view>
            <text class="hospital-address">{{ hospital.address }}</text>
          </view>
        </scroll-view>
      </view>

      <view class="card" v-show="currentStep === 1">
        <view class="section-title">选择就诊时间</view>
        
        <view class="date-selector">
          <scroll-view class="date-list" scroll-x>
            <view 
              class="date-item" 
              v-for="(date, index) in dates" 
              :key="index"
              :class="{ active: selectedDateIndex === index }"
              @click="selectDate(index)"
            >
              <text class="date-week">{{ date.week }}</text>
              <text class="date-day">{{ date.day }}</text>
            </view>
          </scroll-view>
        </view>

        <view class="time-selector">
          <view class="label">选择时间段</view>
          <view class="time-grid">
            <view 
              class="time-item" 
              v-for="(time, index) in timeSlots" 
              :key="index"
              :class="{ active: selectedTimeIndex === index }"
              @click="selectTime(index)"
            >
              {{ time }}
            </view>
          </view>
        </view>

        <view class="selected-time" v-if="selectedDate && selectedTime">
          <text class="selected-time-label">已选择：</text>
          <text class="selected-time-value">{{ selectedDate.fullDate }} {{ selectedTime }}</text>
        </view>
      </view>

      <view class="card" v-show="currentStep === 2">
        <view class="section-title">选择车型</view>
        
        <view class="vehicle-list">
          <view 
            class="vehicle-item" 
            v-for="vehicle in vehicleTypes" 
            :key="vehicle.id"
            :class="{ active: selectedVehicleId === vehicle.id }"
            @click="selectVehicle(vehicle)"
          >
            <view class="vehicle-icon">{{ vehicle.icon }}</view>
            <view class="vehicle-info">
              <text class="vehicle-name">{{ vehicle.name }}</text>
              <text class="vehicle-desc">{{ vehicle.desc }}</text>
              <text class="vehicle-capacity">可载 {{ vehicle.capacity }} 人</text>
            </view>
            <view class="vehicle-price">
              <text class="price-base">¥{{ vehicle.basePrice }}</text>
              <text class="price-unit">+ ¥{{ vehicle.unitPrice }}/km</text>
            </view>
          </view>
        </view>
      </view>

      <view class="card" v-show="currentStep === 3">
        <view class="section-title">特殊说明</view>
        
        <view class="quick-select">
          <view class="label">快速选择</view>
          <view class="tag-list">
            <view 
              class="tag" 
              v-for="(template, index) in specialNoteTemplates" 
              :key="index"
              :class="{ active: selectedTemplates.includes(template) }"
              @click="toggleTemplate(template)"
            >
              {{ template }}
            </view>
          </view>
        </view>

        <view class="input-area">
          <view class="label">详细说明</view>
          <textarea 
            class="textarea" 
            v-model="specialNote" 
            placeholder="请输入您的特殊需求，如需要轮椅、氧气瓶等"
            maxlength="200"
          />
          <view class="char-count">{{ specialNote.length }}/200</view>
        </view>

        <view class="voice-input">
          <button class="btn btn-secondary" @click="startRecord">
            <text class="btn-icon">🎤</text>
            <text>语音输入</text>
          </button>
        </view>
      </view>

      <view class="card" v-show="currentStep === 4">
        <view class="section-title">确认订单</view>
        
        <view class="order-summary">
          <view class="summary-item">
            <text class="summary-label">就诊医院</text>
            <text class="summary-value">{{ selectedHospital?.name }}</text>
          </view>
          <view class="summary-item">
            <text class="summary-label">医院地址</text>
            <text class="summary-value">{{ selectedHospital?.address }}</text>
          </view>
          <view class="summary-item">
            <text class="summary-label">就诊时间</text>
            <text class="summary-value">{{ selectedDate?.fullDate }} {{ selectedTime }}</text>
          </view>
          <view class="summary-item">
            <text class="summary-label">车型</text>
            <text class="summary-value">{{ selectedVehicle?.name }}</text>
          </view>
          <view class="summary-item" v-if="specialNote">
            <text class="summary-label">特殊说明</text>
            <text class="summary-value">{{ specialNote }}</text>
          </view>
        </view>

        <view class="price-summary">
          <view class="price-item">
            <text class="price-label">基础费用</text>
            <text class="price-value">¥{{ selectedVehicle?.basePrice }}</text>
          </view>
          <view class="price-item">
            <text class="price-label">预计里程</text>
            <text class="price-value">约 5km</text>
          </view>
          <view class="price-item">
            <text class="price-label">里程费用</text>
            <text class="price-value">¥{{ estimatedDistancePrice }}</text>
          </view>
          <view class="price-divider"></view>
          <view class="price-item total">
            <text class="price-label">预计总价</text>
            <text class="price-value">¥{{ estimatedTotalPrice }}</text>
          </view>
        </view>

        <view class="price-tip">
          <text class="tip-icon">💡</text>
          <text class="tip-text">实际费用以实际里程为准，等待费用另计</text>
        </view>
      </view>
    </view>

    <view class="footer">
      <view class="footer-info" v-if="currentStep === 4">
        <text class="footer-label">预计费用：</text>
        <text class="footer-price">¥{{ estimatedTotalPrice }}</text>
      </view>
      <view class="footer-actions">
        <button 
          class="btn btn-secondary" 
          v-if="currentStep > 0"
          @click="prevStep"
        >
          上一步
        </button>
        <button 
          class="btn btn-primary" 
          @click="nextStep"
        >
          {{ currentStep === 4 ? '提交订单' : '下一步' }}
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
      steps: ['选择医院', '选择时间', '选择车型', '特殊说明', '确认订单'],
      currentStep: 0,
      searchKeyword: '',
      hospitals: [],
      filteredHospitals: [],
      dates: [],
      selectedDateIndex: 0,
      timeSlots: [],
      selectedTimeIndex: 0,
      vehicleTypes: [],
      selectedVehicleId: 1,
      specialNoteTemplates: [],
      selectedTemplates: [],
      specialNote: '',
      selectedHospital: null,
      selectedDate: null,
      selectedTime: null,
      selectedVehicle: null,
      estimatedDistance: 5,
      estimatedDistancePrice: 0,
      estimatedTotalPrice: 0
    }
  },
  onLoad(options) {
    this.loadData()
    
    if (options.hospitalId) {
      const hospital = this.hospitals.find(h => h.id === parseInt(options.hospitalId))
      if (hospital) {
        this.selectHospital(hospital)
      }
    }
  },
  methods: {
    loadData() {
      this.hospitals = mockData.mockHospitals
      this.filteredHospitals = this.hospitals
      this.timeSlots = mockData.mockTimeSlots
      this.vehicleTypes = mockData.mockVehicleTypes
      this.specialNoteTemplates = mockData.mockSpecialNoteTemplates
      this.generateDates()
      this.selectDate(0)
      this.selectTime(0)
      this.selectVehicle(this.vehicleTypes[0])
      this.calculatePrice()
    },

    generateDates() {
      const today = new Date()
      const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
      
      for (let i = 0; i < 7; i++) {
        const date = new Date(today)
        date.setDate(today.getDate() + i)
        
        this.dates.push({
          week: i === 0 ? '今天' : weekDays[date.getDay()],
          day: date.getDate(),
          fullDate: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
        })
      }
      
      this.selectedDate = this.dates[0]
    },

    handleSearch() {
      if (!this.searchKeyword) {
        this.filteredHospitals = this.hospitals
        return
      }
      
      this.filteredHospitals = this.hospitals.filter(hospital => 
        hospital.name.includes(this.searchKeyword)
      )
    },

    selectHospital(hospital) {
      this.selectedHospital = hospital
      this.nextStep()
    },

    selectDate(index) {
      this.selectedDateIndex = index
      this.selectedDate = this.dates[index]
    },

    selectTime(index) {
      this.selectedTimeIndex = index
      this.selectedTime = this.timeSlots[index]
    },

    selectVehicle(vehicle) {
      this.selectedVehicleId = vehicle.id
      this.selectedVehicle = vehicle
      this.calculatePrice()
    },

    toggleTemplate(template) {
      const index = this.selectedTemplates.indexOf(template)
      if (index > -1) {
        this.selectedTemplates.splice(index, 1)
      } else {
        this.selectedTemplates.push(template)
      }
      
      this.specialNote = this.selectedTemplates.join('，')
    },

    startRecord() {
      uni.showModal({
        title: '语音输入',
        content: '语音输入功能开发中，敬请期待',
        showCancel: false
      })
    },

    calculatePrice() {
      if (!this.selectedVehicle) return
      
      this.estimatedDistancePrice = this.selectedVehicle.unitPrice * this.estimatedDistance
      this.estimatedTotalPrice = this.selectedVehicle.basePrice + this.estimatedDistancePrice
    },

    prevStep() {
      if (this.currentStep > 0) {
        this.currentStep--
      }
    },

    nextStep() {
      if (this.currentStep === 0 && !this.selectedHospital) {
        uni.showToast({
          title: '请选择医院',
          icon: 'none'
        })
        return
      }

      if (this.currentStep === 4) {
        this.submitOrder()
        return
      }

      this.currentStep++
    },

    submitOrder() {
      uni.showLoading({
        title: '提交中...'
      })

      setTimeout(() => {
        uni.hideLoading()
        
        uni.showToast({
          title: '订单提交成功',
          icon: 'success'
        })

        setTimeout(() => {
          uni.switchTab({
            url: '/pages/orders/orders'
          })
        }, 1500)
      }, 1500)
    }
  }
}
</script>

<style lang="scss" scoped>
.booking-container {
  min-height: 100vh;
  background-color: #F5F5F5;
  padding-bottom: 200rpx;
}

.steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx;
  background-color: #FFFFFF;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  flex: 1;
  position: relative;
}

.step-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 30rpx;
  right: -50%;
  width: 100%;
  height: 4rpx;
  background-color: #E8E8E8;
  z-index: 0;
}

.step-item.completed:not(:last-child)::after {
  background-color: #4A90E2;
}

.step-number {
  width: 60rpx;
  height: 60rpx;
  line-height: 60rpx;
  border-radius: 50%;
  background-color: #E8E8E8;
  color: #999999;
  font-size: 28rpx;
  font-weight: bold;
  text-align: center;
  position: relative;
  z-index: 1;
}

.step-item.active .step-number {
  background-color: #4A90E2;
  color: #FFFFFF;
}

.step-item.completed .step-number {
  background-color: #52C41A;
  color: #FFFFFF;
}

.step-title {
  font-size: 24rpx;
  color: #999999;
}

.step-item.active .step-title {
  color: #4A90E2;
  font-weight: bold;
}

.step-item.completed .step-title {
  color: #52C41A;
}

.content {
  padding: 30rpx;
}

.search-box {
  margin-bottom: 30rpx;
}

.hospital-list {
  max-height: 800rpx;
}

.hospital-item {
  background-color: #F5F5F5;
  border-radius: 12rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.hospital-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.hospital-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
}

.hospital-meta {
  display: flex;
  gap: 20rpx;
}

.hospital-level {
  font-size: 28rpx;
  color: #4A90E2;
  padding: 4rpx 12rpx;
  background-color: #E6F7FF;
  border-radius: 6rpx;
}

.hospital-distance {
  font-size: 28rpx;
  color: #999999;
}

.hospital-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  margin-bottom: 15rpx;
}

.hospital-address {
  font-size: 28rpx;
  color: #666666;
}

.date-selector {
  margin-bottom: 40rpx;
}

.date-list {
  white-space: nowrap;
}

.date-item {
  display: inline-block;
  width: 140rpx;
  height: 140rpx;
  border-radius: 16rpx;
  background-color: #F5F5F5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  margin-right: 20rpx;
  vertical-align: top;
  border: 4rpx solid transparent;
}

.date-item.active {
  background-color: #4A90E2;
  border-color: #4A90E2;
}

.date-week {
  font-size: 28rpx;
  color: #666666;
}

.date-item.active .date-week {
  color: #FFFFFF;
}

.date-day {
  font-size: 48rpx;
  font-weight: bold;
  color: #333333;
}

.date-item.active .date-day {
  color: #FFFFFF;
}

.time-selector {
  margin-bottom: 30rpx;
}

.time-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.time-item {
  height: 100rpx;
  line-height: 100rpx;
  text-align: center;
  background-color: #F5F5F5;
  border-radius: 12rpx;
  font-size: 32rpx;
  color: #333333;
  border: 4rpx solid transparent;
}

.time-item.active {
  background-color: #E6F7FF;
  border-color: #4A90E2;
  color: #4A90E2;
  font-weight: bold;
}

.selected-time {
  padding: 30rpx;
  background-color: #F6FFED;
  border-radius: 12rpx;
  border: 2rpx solid #52C41A;
}

.selected-time-label {
  font-size: 28rpx;
  color: #52C41A;
}

.selected-time-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #52C41A;
}

.vehicle-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.vehicle-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 30rpx;
  background-color: #F5F5F5;
  border-radius: 16rpx;
  border: 4rpx solid transparent;
}

.vehicle-item.active {
  background-color: #E6F7FF;
  border-color: #4A90E2;
}

.vehicle-icon {
  font-size: 80rpx;
  flex-shrink: 0;
}

.vehicle-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.vehicle-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
}

.vehicle-desc {
  font-size: 28rpx;
  color: #666666;
}

.vehicle-capacity {
  font-size: 24rpx;
  color: #999999;
}

.vehicle-price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5rpx;
}

.price-base {
  font-size: 40rpx;
  font-weight: bold;
  color: #FF4D4F;
}

.price-unit {
  font-size: 24rpx;
  color: #999999;
}

.quick-select {
  margin-bottom: 30rpx;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
}

.tag {
  padding: 16rpx 24rpx;
  background-color: #F5F5F5;
  color: #666666;
  font-size: 28rpx;
  border-radius: 8rpx;
  border: 2rpx solid transparent;
}

.tag.active {
  background-color: #E6F7FF;
  color: #4A90E2;
  border-color: #4A90E2;
}

.input-area {
  margin-bottom: 30rpx;
}

.char-count {
  text-align: right;
  font-size: 24rpx;
  color: #999999;
  margin-top: 10rpx;
}

.voice-input {
  display: flex;
  justify-content: center;
}

.order-summary {
  margin-bottom: 40rpx;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 20rpx 0;
  border-bottom: 2rpx solid #E8E8E8;
}

.summary-label {
  font-size: 32rpx;
  color: #666666;
}

.summary-value {
  font-size: 32rpx;
  color: #333333;
  text-align: right;
  flex: 1;
  margin-left: 20rpx;
}

.price-summary {
  margin-bottom: 30rpx;
}

.price-item {
  display: flex;
  justify-content: space-between;
  padding: 15rpx 0;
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

.price-tip {
  display: flex;
  align-items: center;
  gap: 15rpx;
  padding: 20rpx;
  background-color: #FFFBE6;
  border-radius: 12rpx;
}

.tip-icon {
  font-size: 32rpx;
}

.tip-text {
  font-size: 26rpx;
  color: #FAAD14;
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

.footer-info {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 20rpx;
}

.footer-label {
  font-size: 32rpx;
  color: #666666;
}

.footer-price {
  font-size: 48rpx;
  font-weight: bold;
  color: #FF4D4F;
  margin-left: 10rpx;
}

.footer-actions {
  display: flex;
  gap: 20rpx;
}

.footer-actions .btn {
  flex: 1;
}
</style>
