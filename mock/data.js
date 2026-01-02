const mockHospitals = [
  {
    id: 1,
    name: '北京协和医院',
    address: '北京市东城区东单帅府园1号',
    distance: '2.5km',
    level: '三甲',
    tags: ['综合医院', '全国知名']
  },
  {
    id: 2,
    name: '北京同仁医院',
    address: '北京市东城区东交民巷1号',
    distance: '3.2km',
    level: '三甲',
    tags: ['眼科', '耳鼻喉科']
  },
  {
    id: 3,
    name: '北京积水潭医院',
    address: '北京市西城区新街口东街31号',
    distance: '4.1km',
    level: '三甲',
    tags: ['骨科', '烧伤科']
  },
  {
    id: 4,
    name: '北京天坛医院',
    address: '北京市丰台区南四环西路119号',
    distance: '5.8km',
    level: '三甲',
    tags: ['神经外科', '神经内科']
  },
  {
    id: 5,
    name: '北京朝阳医院',
    address: '北京市朝阳区工人体育场南路8号',
    distance: '6.3km',
    level: '三甲',
    tags: ['呼吸科', '心血管科']
  }
]

const mockVehicleTypes = [
  {
    id: 1,
    name: '经济型',
    desc: '舒适轿车，适合1-2人',
    capacity: 4,
    basePrice: 30,
    unitPrice: 3,
    icon: '🚗'
  },
  {
    id: 2,
    name: '舒适型',
    desc: '宽敞空间，适合1-3人',
    capacity: 5,
    basePrice: 50,
    unitPrice: 4,
    icon: '🚙'
  },
  {
    id: 3,
    name: '商务型',
    desc: '豪华商务，适合1-4人',
    capacity: 7,
    basePrice: 80,
    unitPrice: 5,
    icon: '🚐'
  },
  {
    id: 4,
    name: '无障碍专车',
    desc: '轮椅可进，适合特殊需求',
    capacity: 4,
    basePrice: 100,
    unitPrice: 6,
    icon: '♿'
  }
]

const mockOrders = [
  {
    id: 'ORD20240101001',
    hospital: '北京协和医院',
    hospitalAddress: '北京市东城区东单帅府园1号',
    appointmentTime: '2024-01-02 09:00',
    vehicleType: '舒适型',
    specialNote: '需要轮椅',
    totalPrice: 80,
    status: 'completed',
    statusText: '已完成',
    driverName: '张师傅',
    driverPhone: '138****5678',
    driverAvatar: '',
    createdAt: '2024-01-01 10:30',
    evaluated: true,
    evaluation: {
      rating: 5,
      comment: '服务很好，司机很耐心，准时到达，车内干净整洁，下次还会选择！',
      time: '2024-01-02 15:30'
    }
  },
  {
    id: 'ORD20240102001',
    hospital: '北京同仁医院',
    hospitalAddress: '北京市东城区东交民巷1号',
    appointmentTime: '2024-01-03 14:00',
    vehicleType: '经济型',
    specialNote: '老人行动不便',
    totalPrice: 60,
    status: 'pending',
    statusText: '待接单',
    driverName: '',
    driverPhone: '',
    driverAvatar: '',
    createdAt: '2024-01-02 15:20',
    evaluated: false
  },
  {
    id: 'ORD20240103001',
    hospital: '北京积水潭医院',
    hospitalAddress: '北京市西城区新街口东街31号',
    appointmentTime: '2024-01-04 10:00',
    vehicleType: '商务型',
    specialNote: '',
    totalPrice: 120,
    status: 'accepted',
    statusText: '进行中',
    driverName: '李师傅',
    driverPhone: '139****8765',
    driverAvatar: '',
    createdAt: '2024-01-03 09:15',
    evaluated: false
  },
  {
    id: 'ORD20240104001',
    hospital: '北京天坛医院',
    hospitalAddress: '北京市丰台区南四环西路119号',
    appointmentTime: '2024-01-05 16:00',
    vehicleType: '无障碍专车',
    specialNote: '需要轮椅，携带氧气瓶',
    totalPrice: 180,
    status: 'cancelled',
    statusText: '已取消',
    driverName: '',
    driverPhone: '',
    driverAvatar: '',
    createdAt: '2024-01-04 11:30',
    evaluated: false
  },
  {
    id: 'ORD20240105001',
    hospital: '北京朝阳医院',
    hospitalAddress: '北京市朝阳区工人体育场南路8号',
    appointmentTime: '2024-01-06 11:00',
    vehicleType: '舒适型',
    specialNote: '老人听力障碍',
    totalPrice: 95,
    status: 'completed',
    statusText: '已完成',
    driverName: '王师傅',
    driverPhone: '137****4321',
    driverAvatar: '',
    createdAt: '2024-01-05 08:45',
    evaluated: false
  }
]

const mockPriceRules = {
  basePrice: {
    economy: 30,
    comfort: 50,
    business: 80,
    accessible: 100
  },
  unitPrice: {
    economy: 3,
    comfort: 4,
    business: 5,
    accessible: 6
  },
  waitPrice: 0.5,
  nightService: {
    start: '22:00',
    end: '06:00',
    extra: 10
  },
  holidayExtra: 15
}

const mockTimeSlots = [
  '08:00-09:00',
  '09:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '14:00-15:00',
  '15:00-16:00',
  '16:00-17:00',
  '17:00-18:00'
]

const mockSpecialNoteTemplates = [
  '需要轮椅',
  '老人行动不便',
  '需要搀扶',
  '携带氧气瓶',
  '需要担架',
  '听力障碍',
  '视力障碍',
  '其他'
]

export default {
  mockHospitals,
  mockVehicleTypes,
  mockOrders,
  mockPriceRules,
  mockTimeSlots,
  mockSpecialNoteTemplates
}
