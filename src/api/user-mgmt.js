import request from '@/utils/request'

// 用户列表查询
export function fetchUserList(params) {
  return request({
    url: '/vue-element-admin/user/list',
    method: 'get',
    params
  })
}

// 新增用户
export function createUser(data) {
  return request({
    url: '/vue-element-admin/user/create',
    method: 'post',
    data
  })
}

// 修改用户
export function updateUser(data) {
  return request({
    url: '/vue-element-admin/user/update',
    method: 'put',
    data
  })
}

// 删除用户
export function deleteUser(id) {
  return request({
    url: '/vue-element-admin/user/delete',
    method: 'delete',
    params: { id }
  })
}
