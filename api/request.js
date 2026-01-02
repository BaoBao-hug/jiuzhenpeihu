const BASE_URL = 'https://api.example.com'

const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token')
    
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          uni.showToast({
            title: res.data.message || '请求失败',
            icon: 'none'
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

export default {
  get: (url, data) => {
    return request({
      url,
      method: 'GET',
      data
    })
  },
  post: (url, data) => {
    return request({
      url,
      method: 'POST',
      data
    })
  },
  put: (url, data) => {
    return request({
      url,
      method: 'PUT',
      data
    })
  },
  delete: (url, data) => {
    return request({
      url,
      method: 'DELETE',
      data
    })
  }
}
