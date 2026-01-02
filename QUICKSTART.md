# 就诊用车陪护小程序 - 快速启动指南

## 前置要求

1. **Node.js**：建议使用 Node.js 16.x 或更高版本
2. **微信开发者工具**：用于开发微信小程序
3. **HBuilderX**：用于运行和调试uni-app项目（可选）

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 运行项目

#### 方式一：使用HBuilderX（推荐）

1. 下载并安装 [HBuilderX](https://www.dcloud.io/hbuilderx.html)
2. 打开HBuilderX
3. 文件 -> 打开目录 -> 选择项目根目录
4. 运行 -> 运行到小程序模拟器 -> 微信开发者工具

#### 方式二：使用命令行

```bash
# 微信小程序
npm run dev:mp-weixin

# H5
npm run dev:h5
```

### 3. 配置微信小程序

1. 打开微信开发者工具
2. 导入项目，选择项目根目录下的 `unpackage/dist/dev/mp-weixin` 目录
3. 在 `manifest.json` 中配置您的 `appid`
4. 点击"编译"按钮

## 项目结构说明

```
├── api/                    # API接口定义
├── mock/                   # 模拟数据
├── pages/                  # 页面文件
│   ├── index/             # 首页
│   ├── login/             # 登录页
│   ├── booking/           # 预约页
│   ├── price/             # 收费标准
│   ├── orders/            # 订单列表
│   ├── order-detail/      # 订单详情
│   ├── tracking/          # 实时追踪
│   └── profile/           # 个人中心
├── static/                 # 静态资源
├── styles/                 # 全局样式
├── App.vue                 # 应用入口
├── main.js                 # 主入口文件
├── manifest.json           # 应用配置
├── pages.json              # 页面路由配置
└── package.json            # 项目依赖
```

## 功能说明

### 已实现功能

✅ **用户认证**
- 手机号登录
- 用户信息管理

✅ **预约下单**
- 选择就诊医院
- 选择就诊时间
- 选择车型
- 填写特殊说明
- 查看收费标准

✅ **订单管理**
- 订单列表
- 订单详情
- 取消订单
- 评价订单

✅ **实时追踪**
- 模拟地图显示
- 司机位置追踪
- 联系司机

✅ **个人中心**
- 用户信息展示
- 适老化设置（大字体、高对比度）

### 待完善功能

⏳ **后端集成**
- 接入真实API
- 替换mock数据

⏳ **地图服务**
- 接入腾讯地图或高德地图

⏳ **支付功能**
- 接入微信支付

⏳ **语音功能**
- 语音识别和播报

⏳ **消息推送**
- 订单状态通知

## 开发注意事项

### 1. 适老化设计

本项目专为老年人设计，需要注意：

- **字体大小**：默认使用大字体（32rpx以上）
- **按钮尺寸**：按钮高度不小于80rpx
- **颜色对比**：使用高对比度配色
- **操作简化**：减少操作步骤，提供一键操作

### 2. 代码规范

- 使用 Vue 3 Composition API
- 组件命名采用大驼峰
- 文件命名采用小写+连字符
- 样式使用 SCSS

### 3. API调用

当前使用mock数据，真实开发时：

1. 修改 `api/request.js` 中的 `BASE_URL`
2. 替换mock数据为真实API调用
3. 处理错误情况和加载状态

### 4. 图标资源

当前tabbar使用纯文字，如需添加图标：

1. 准备8个PNG图标（81px × 81px）
2. 放置在 `static/tabbar/` 目录
3. 修改 `pages.json` 中的tabBar配置
4. 参考 `static/tabbar/README.md` 了解详细要求

## 常见问题

### Q1: 编译失败怎么办？

A: 检查Node.js版本，建议使用16.x或更高版本。重新安装依赖：

```bash
rm -rf node_modules package-lock.json
npm install
```

### Q2: 微信开发者工具报错？

A: 确保：
1. manifest.json中已配置正确的appid
2. 微信开发者工具版本较新
3. 项目设置中已勾选"不校验合法域名"

### Q3: 如何调试？

A:
1. 使用HBuilderX的调试功能
2. 在微信开发者工具中查看控制台
3. 使用 `console.log` 输出调试信息

### Q4: 如何添加新页面？

A:
1. 在 `pages/` 目录下创建新页面
2. 在 `pages.json` 中注册页面
3. 如需在tabbar显示，添加到tabBar配置

### Q5: 如何修改主题颜色？

A: 修改 `styles/common.scss` 中的颜色变量，或直接在各页面中修改样式。

## 构建发布

### 微信小程序

```bash
npm run build:mp-weixin
```

构建完成后，在微信开发者工具中点击"上传"按钮。

### H5

```bash
npm run build:h5
```

构建产物在 `unpackage/dist/build/h5` 目录。

## 技术支持

- uni-app官方文档：https://uniapp.dcloud.net.cn/
- Vue 3文档：https://cn.vuejs.org/
- 微信小程序文档：https://developers.weixin.qq.com/miniprogram/dev/framework/

## 更新日志

### v1.0.0 (2026-01-02)
- ✨ 初始版本发布
- ✨ 完成核心功能开发
- ✨ 实现适老化设计
- ✨ 添加mock数据支持

## 许可证

本项目仅供学习和参考使用。
