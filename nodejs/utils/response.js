export default {
  success: (data, msg = 'success') => {
    return {
      code: 200,
      msg,
      data
    }
  },
  fail: (msg = 'fail') => {
    return {
      code: 500,
      msg
    }
  }
}