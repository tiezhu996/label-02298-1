<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useTestStore } from '@/stores/test'
import type { TestResult } from '@/types'

const router = useRouter()
const testStore = useTestStore()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
const isDrawing = ref(false)
const brushSize = ref(3)
const brushColor = ref('#2C3E50')
const tool = ref<'pen' | 'eraser'>('pen')
const history = ref<ImageData[]>([])
const historyIndex = ref(-1)
const submitting = ref(false)

const colors = ['#2C3E50', '#00D1B2', '#6C5CE7', '#F56C6C', '#E6A23C', '#409EFF']

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  canvas.width = canvas.offsetWidth
  canvas.height = canvas.offsetHeight
  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    saveHistory()
  }
  window.addEventListener('resize', resizeCanvas)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas)
})

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas || !ctx) return
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  canvas.width = canvas.offsetWidth
  canvas.height = canvas.offsetHeight
  ctx.putImageData(imageData, 0, 0)
}

function getPos(e: MouseEvent | TouchEvent) {
  const canvas = canvasRef.value!
  const rect = canvas.getBoundingClientRect()
  if ('touches' in e) {
    return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
  }
  return { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

function startDraw(e: MouseEvent | TouchEvent) {
  isDrawing.value = true
  const pos = getPos(e)
  ctx!.beginPath()
  ctx!.moveTo(pos.x, pos.y)
}

function draw(e: MouseEvent | TouchEvent) {
  if (!isDrawing.value || !ctx) return
  e.preventDefault()
  const pos = getPos(e)
  ctx.lineWidth = brushSize.value
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = tool.value === 'eraser' ? '#FFFFFF' : brushColor.value
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
}

function endDraw() {
  if (isDrawing.value) {
    isDrawing.value = false
    saveHistory()
  }
}

function saveHistory() {
  if (!ctx || !canvasRef.value) return
  const data = ctx.getImageData(0, 0, canvasRef.value.width, canvasRef.value.height)
  history.value = history.value.slice(0, historyIndex.value + 1)
  history.value.push(data)
  historyIndex.value = history.value.length - 1
}

function undo() {
  if (historyIndex.value <= 0 || !ctx || !canvasRef.value) return
  historyIndex.value--
  ctx.putImageData(history.value[historyIndex.value], 0, 0)
}

function redo() {
  if (historyIndex.value >= history.value.length - 1 || !ctx || !canvasRef.value) return
  historyIndex.value++
  ctx.putImageData(history.value[historyIndex.value], 0, 0)
}

function clearCanvas() {
  if (!ctx || !canvasRef.value) return
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  saveHistory()
}

async function handleSubmit() {
  submitting.value = true
  // 模拟提交绘画结果
  await new Promise((r) => setTimeout(r, 1000))
  const result: TestResult = {
    id: Date.now(),
    scaleId: 1004,
    scaleTitle: '房树人绘画测试',
    totalScore: 72,
    maxScore: 100,
    level: '正常',
    levelDesc: '您的绘画作品反映出积极健康的心理状态，情感表达丰富，自我认知清晰。',
    dimensions: [
      { name: '情绪稳定性', score: 78, maxScore: 100, level: '良好', desc: '情绪调节能力较好' },
      { name: '自我认知', score: 72, maxScore: 100, level: '良好', desc: '自我认识较为清晰' },
      { name: '人际关系', score: 68, maxScore: 100, level: '正常', desc: '社交意愿适中' },
      { name: '安全感', score: 75, maxScore: 100, level: '良好', desc: '内心较有安全感' },
    ],
    suggestion: '继续保持积极的心态，适当参与社交活动。',
    completedAt: new Date().toLocaleString('zh-CN'),
  }
  testStore.setResult(result)
  ElMessage.success('提交成功')
  router.push('/result')
  submitting.value = false
}
</script>

<template>
  <div class="drawing-page">
    <div class="drawing-header">
      <h2>房树人绘画测试</h2>
      <p>请在画布上绘制一幅包含房子、树和人的画作，不限风格和构图</p>
    </div>

    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="tool-group">
        <button :class="['tool-btn', { active: tool === 'pen' }]" @click="tool = 'pen'" title="画笔">✏️</button>
        <button :class="['tool-btn', { active: tool === 'eraser' }]" @click="tool = 'eraser'" title="橡皮擦">🧽</button>
      </div>
      <div class="tool-group colors">
        <button
          v-for="c in colors" :key="c"
          :class="['color-btn', { active: brushColor === c && tool === 'pen' }]"
          :style="{ background: c }"
          @click="brushColor = c; tool = 'pen'"
        ></button>
      </div>
      <div class="tool-group">
        <label class="size-label">笔刷: {{ brushSize }}px</label>
        <input type="range" v-model.number="brushSize" min="1" max="20" class="size-slider" />
      </div>
      <div class="tool-group">
        <button class="tool-btn" @click="undo" :disabled="historyIndex <= 0" title="撤销">↩️</button>
        <button class="tool-btn" @click="redo" :disabled="historyIndex >= history.length - 1" title="重做">↪️</button>
        <button class="tool-btn" @click="clearCanvas" title="清空">🗑️</button>
      </div>
    </div>

    <!-- 画布 -->
    <div class="canvas-wrapper">
      <canvas
        ref="canvasRef"
        @mousedown="startDraw"
        @mousemove="draw"
        @mouseup="endDraw"
        @mouseleave="endDraw"
        @touchstart.prevent="startDraw"
        @touchmove.prevent="draw"
        @touchend="endDraw"
      ></canvas>
    </div>

    <div class="submit-area">
      <button class="submit-btn" :disabled="submitting" @click="handleSubmit">
        {{ submitting ? '提交中...' : '完成并提交' }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.drawing-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px 80px;
}

.drawing-header {
  text-align: center;
  margin-bottom: 24px;
  h2 { font-size: 24px; font-weight: 700; }
  p { color: $color-text-secondary; font-size: 14px; margin-top: 8px; }
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  padding: 12px 20px;
  margin-bottom: 16px;
}

.tool-group {
  display: flex;
  align-items: center;
  gap: 8px;
  &.colors { gap: 6px; }
}

.tool-btn {
  width: 36px; height: 36px;
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  background: transparent;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover { border-color: $color-primary; }
  &.active { border-color: $color-primary; background: rgba($color-primary, 0.1); }
  &:disabled { opacity: 0.3; cursor: not-allowed; }
}

.color-btn {
  width: 24px; height: 24px;
  border: 2px solid transparent;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s;
  &.active { border-color: $color-primary; transform: scale(1.2); }
}

.size-label {
  font-size: 12px;
  color: $color-text-secondary;
  white-space: nowrap;
}

.size-slider {
  width: 80px;
  accent-color: $color-primary;
}

.canvas-wrapper {
  border: 1px solid $color-border;
  border-radius: $radius-md;
  overflow: hidden;
  canvas {
    width: 100%;
    height: 500px;
    display: block;
    cursor: crosshair;
  }
}

.submit-area {
  text-align: center;
  margin-top: 24px;
}

.submit-btn {
  padding: 14px 48px;
  background: $gradient-primary;
  border: none;
  border-radius: $radius-md;
  color: $color-bg-deep;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s;
  &:hover { opacity: 0.9; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
}

@media (max-width: 768px) {
  .canvas-wrapper canvas { height: 350px; }
  .toolbar { gap: 12px; padding: 10px 14px; }
}
</style>
