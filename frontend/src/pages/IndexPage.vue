<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">
      Version Control + Docker Demo (Quasar)
    </div>

    <!-- ===== API DEMO ===== -->
    <q-card class="q-mb-md">
      <q-card-section class="row items-center justify-between">
        <div>
          <div class="text-h6">Backend API Demo</div>
          <div class="text-caption text-grey-7">
            Endpoint: {{ API_URL }}/api/demo
          </div>
        </div>

        <q-btn
          color="primary"
          icon="play_arrow"
          label="Call API"
          :loading="loading"
          @click="callApi"
        />
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-banner
          v-if="error"
          class="bg-red-1 text-red-9 q-mb-sm"
          dense
        >
          {{ error }}
        </q-banner>

        <pre class="text-monospace">
{{ apiResult }}
        </pre>
      </q-card-section>
    </q-card>

    <!-- ===== GIT WORKFLOW ===== -->
    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Git Workflow (ตัวอย่างขั้นตอนทำงาน)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(step, index) in gitSteps" :key="index">
            <q-item-section avatar>
              <q-badge>{{ index + 1 }}</q-badge>
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ step.title }}</q-item-label>
              <q-item-label caption>{{ step.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- ===== DOCKER ===== -->
    <q-card>
      <q-card-section>
        <div class="text-h6">Docker Concepts (สรุปสั้น ๆ)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(item, index) in dockerItems" :key="index">
            <q-item-section>
              <q-item-label>{{ item.title }}</q-item-label>
              <q-item-label caption>{{ item.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { Notify } from 'quasar'

/* ================= API ================= */
// ใช้ตามข้อสอบ (Vite / Docker / Compose)
const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000'

const loading = ref(false)
const error = ref('')
const apiResult = ref('ยังไม่ได้เรียก API')

const callApi = async () => {
  loading.value = true
  error.value = ''
  try {
    const res = await axios.get(API_URL + '/api/demo')
    apiResult.value = JSON.stringify(res.data, null, 2)
    Notify.create({
      type: 'positive',
      message: 'เรียก API สำเร็จ',
    })
  } catch (err) {
    console.error(err)
    error.value = 'ไม่สามารถเรียก /api/demo ได้'
    Notify.create({
      type: 'negative',
      message: 'API call failed',
    })
  } finally {
    loading.value = false
  }
}

/* ================= CONTENT ================= */
const gitSteps = [
  {
    title: 'แก้โค้ด Quasar ใน src/',
    detail: 'เพิ่มหน้า / component ใหม่ เช่น IndexPage.vue',
  },
  {
    title: 'ตรวจสอบสถานะไฟล์',
    detail: 'ใช้คำสั่ง `git status`',
  },
  {
    title: 'เพิ่มไฟล์เข้า staging',
    detail: 'ใช้ `git add .`',
  },
  {
    title: 'สร้าง commit',
    detail: 'เช่น `feat: add quasar api demo page`',
  },
  {
    title: 'push ขึ้น GitHub',
    detail: 'เช่น `git push origin feature/frontend-api-demo`',
  },
]

const dockerItems = [
  {
    title: 'Image',
    detail: 'แม่พิมพ์ของ container สร้างจาก Dockerfile',
  },
  {
    title: 'Container',
    detail: 'instance ของ image ที่กำลังรัน',
  },
  {
    title: 'Volume',
    detail: 'ใช้เก็บข้อมูลถาวร เช่น logs',
  },
  {
    title: 'Network',
    detail: 'เชื่อม frontend กับ backend ใน docker-compose',
  },
]
</script>
