# 接口文档
## 登录接口
### 接口描述
登录接口
### 接口地址
/login
### 请求方法
POST
### 请求参数
| 参数名 | 类型 | 是否必填 | 描述 |
| --- | --- | --- | --- |
| username | string | 是 | 用户名 |
| password | string | 是 | 密码 |
### 响应参数
| 参数名 | 类型 | 描述 |
| --- | --- | --- |
| code | number | 状态码 |
| msg | string | 状态描述 |
| data | object | 数据 |
### 响应示例
```json
{
    "code": 200,
    "msg": "登录成功",
    "data": {
        "token": "123456"
    }
}
```
