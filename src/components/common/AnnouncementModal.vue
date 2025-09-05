<template>
  <van-popup v-model:show="show" :close-on-click-overlay="false" :close-on-popstate="false" class="announcement-modal"
    position="center" round>
    <div class="modal-wrapper">
      <div class="modal-title font-youshe">{{ title }}</div>
      <div class="modal-desc font-pingfang">{{ desc }}</div>
      <div class="modal-content">
        <div v-html="content"></div>
      </div>
    </div>
    <div class="modal-footer" @click="handleConfirm">
      <span class="modal-footer-text font-pingfang">{{ confirmText }}</span>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  show: boolean
  title?: string
  content?: string
  confirmText?: string
  desc?: string
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'confirm'): void
  (e: 'close'): void
}

const props = withDefaults(defineProps<Props>(), {
  title: '重要公告',
  content: '欢迎来到我们的网站！我们致力于为您提供最好的服务体验。',
  confirmText: '我知道了'
})

const emit = defineEmits<Emits>()

// 内部显示状态
const show = ref(props.show)

// 监听外部 show 属性变化
watch(() => props.show, (newVal) => {
  show.value = newVal
})

// 监听内部 show 变化，同步到外部
watch(show, (newVal) => {
  emit('update:show', newVal)
})

// 关闭弹窗
const handleClose = () => {
  show.value = false
  emit('close')
}

// 确认按钮
const handleConfirm = () => {
  show.value = false
  emit('confirm')
}
</script>

<style lang="less" scoped>
.announcement-modal {
  width: 80%;
  background: transparent;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.modal-wrapper {
          background: url('@/assets/images/alert.webp') no-repeat center center;
  position: relative;
  text-align: center;
  background-size: 100% 100%;
  height: 12.37rem;
  padding: 0 .61rem;
}


.modal-footer {
  display: flex;
  justify-content: center;
}

.modal-title {
  font-size: .67rem;
  color: #FFFFFF;
  text-shadow: 0px 1px 2px #820BDD;
  text-align: left;
  margin-top: 2.4rem;
}

.modal-desc {
  font-weight: 400;
  font-size: .32rem;
  color: #ffffffa3;
  margin-top: .08rem;
  text-align: left;
}

.modal-content {
  margin-top: .45rem;
  height: 7.79rem;
  background: rgba(103, 22, 231, 0.2);
  border-radius: .48rem 0px .48rem .48rem;
  color: #ffffffd0;
  padding: .53rem;
  text-align: left;
}

.modal-footer {
          background: url('@/assets/images/alertbtn.webp') no-repeat center center;
  background-size: 100% 100%;
  width: 3.73rem;
  height: 1.2rem;
  line-height: 1rem;
  margin: 0 auto;
  margin-top: .45rem;

}

.modal-footer-text {
  font-weight: 600;
  font-size: .43rem;
  color: #FFFFFF;
}
</style>
