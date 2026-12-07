// 用户管理模块 mock 接口（模拟后端 RESTful API）
const Mock = require('mockjs')

// 模拟用户数据
let users = [
  { id: 1, username: 'admin', name: '孙志权', role: 'admin', status: 1, createTime: '2026-08-21 09:30:00' },
  { id: 2, username: 'zhangsan', name: '张三', role: 'user', status: 1, createTime: '2026-08-21 10:00:00' },
  { id: 3, username: 'lisi', name: '李四', role: 'user', status: 1, createTime: '2026-08-21 10:12:00' },
  { id: 4, username: 'wangwu', name: '王五', role: 'editor', status: 0, createTime: '2026-08-22 14:30:00' },
  { id: 5, username: 'zhaoliu', name: '赵六', role: 'user', status: 1, createTime: '2026-08-22 15:40:00' },
  { id: 6, username: 'sunqi', name: '孙七', role: 'user', status: 0, createTime: '2026-08-23 09:10:00' }
]

const roleMap = { admin: '管理员', editor: '编辑', user: '普通用户' }

module.exports = [
  // 用户列表
  {
    url: '/vue-element-admin/user/list',
    type: 'get',
    response: config => {
      const { username, page = 1, limit = 10 } = config.query
      let list = users
      if (username) {
        list = list.filter(item => item.username.indexOf(username) !== -1)
      }
      const start = (page - 1) * limit
      const items = list.slice(start, start + limit)
      return {
        code: 20000,
        data: {
          items,
          total: list.length
        }
      }
    }
  },
  // 新增用户
  {
    url: '/vue-element-admin/user/create',
    type: 'post',
    response: config => {
      const body = config.body
      const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        username: body.username,
        name: body.name,
        role: body.role,
        status: body.status,
        createTime: '2026-08-24 16:00:00'
      }
      users.push(newUser)
      return { code: 20000, data: newUser }
    }
  },
  // 修改用户
  {
    url: '/vue-element-admin/user/update',
    type: 'put',
    response: config => {
      const body = config.body
      users = users.map(item => (item.id === body.id ? { ...item, ...body } : item))
      return { code: 20000, data: 'success' }
    }
  },
  // 删除用户
  {
    url: '/vue-element-admin/user/delete',
    type: 'delete',
    response: config => {
      const { id } = config.query
      users = users.filter(item => item.id !== Number(id))
      return { code: 20000, data: 'success' }
    }
  }
]
