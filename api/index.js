import request from './request.js'

export const userApi = {
  login: (data) => {
    return request.post('/user/login', data)
  },
  
  getUserInfo: () => {
    return request.get('/user/info')
  },
  
  updateUserInfo: (data) => {
    return request.put('/user/info', data)
  },
  
  bindPhone: (data) => {
    return request.post('/user/bind-phone', data)
  }
}

export const bookingApi = {
  getHospitals: (params) => {
    return request.get('/booking/hospitals', params)
  },
  
  getHospitalDetail: (id) => {
    return request.get(`/booking/hospitals/${id}`)
  },
  
  createOrder: (data) => {
    return request.post('/booking/orders', data)
  },
  
  getOrders: (params) => {
    return request.get('/booking/orders', params)
  },
  
  getOrderDetail: (id) => {
    return request.get(`/booking/orders/${id}`)
  },
  
  cancelOrder: (id) => {
    return request.post(`/booking/orders/${id}/cancel`)
  },
  
  evaluateOrder: (id, data) => {
    return request.post(`/booking/orders/${id}/evaluate`, data)
  }
}

export const trackingApi = {
  getDriverLocation: (orderId) => {
    return request.get(`/tracking/driver/${orderId}`)
  },
  
  getOrderStatus: (orderId) => {
    return request.get(`/tracking/status/${orderId}`)
  }
}

export const priceApi = {
  getPriceList: () => {
    return request.get('/price/list')
  },
  
  calculatePrice: (data) => {
    return request.post('/price/calculate', data)
  }
}

export default {
  userApi,
  bookingApi,
  trackingApi,
  priceApi
}
