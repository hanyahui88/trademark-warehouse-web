<template>
  <div class="welcome-container">
    <el-card class="welcome-card">
      <div class="welcome-content">
        <h1>欢迎回来</h1>
        <p class="welcome-message">欢迎进入商标供应工作台，请从顶部菜单选择功能开始工作</p>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Welcome'
}
</script>

<style scoped>
.welcome-container {
  padding: 10px;
  height: 100%;
}

.welcome-card {
  height: calc(100vh - 100px);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.welcome-content {
  padding: 40px;
}

.welcome-content h1 {
  font-size: 36px;
  margin-bottom: 20px;
  color: #303133;
}

.welcome-message {
  font-size: 18px;
  color: #606266;
  margin-bottom: 40px;
}

.welcome-image i {
  font-size: 100px;
  color: #409EFF;
  opacity: 0.7;
}
</style>