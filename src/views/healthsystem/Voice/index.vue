<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="产品设备号" prop="sn">
        <el-input
          v-model="queryParams.sn"
          placeholder="请输入产品设备号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="鸡舍号" prop="henhouse">
        <el-input
          v-model="queryParams.henhouse"
          placeholder="请输入鸡舍号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="鸡舍设备ID" prop="deviceId">
        <el-select v-model="queryParams.deviceId" placeholder="请选择鸡舍设备ID" clearable>
          <el-option
            v-for="dict in device_classify"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['healthsystem:Voice:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:Voice:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:Voice:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:Voice:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="VoiceList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="序号" align="center" prop="id" />
      <el-table-column label="产品设备号" align="center" prop="sn" />
      <el-table-column label="鸡舍号" align="center" prop="henhouse" />
      <el-table-column label="鸡舍设备ID" align="center" prop="deviceId">
        <template #default="scope">
          <dict-tag :options="device_classify" :value="scope.row.deviceId"/>
        </template>
      </el-table-column>
      <el-table-column label="音频文件或路径" align="center" prop="audioFile" />
      <el-table-column label="总发声次数" align="center" prop="totalCount" />
      <el-table-column label="咳嗽声次数" align="center" prop="coughCount" />
      <el-table-column label="鸣叫声次数" align="center" prop="callCount" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:Voice:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:Voice:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改音频监测对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="VoiceRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="产品设备号" prop="sn">
          <el-input v-model="form.sn" placeholder="请输入产品设备号" />
        </el-form-item>
        <el-form-item label="鸡舍号" prop="henhouse">
          <el-input v-model="form.henhouse" placeholder="请输入鸡舍号" />
        </el-form-item>
        <el-form-item label="鸡舍设备ID" prop="deviceId">
          <el-select v-model="form.deviceId" placeholder="请选择鸡舍设备ID">
            <el-option
              v-for="dict in device_classify"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="音频文件或路径" prop="audioFile">
          <el-input v-model="form.audioFile" placeholder="请输入音频文件或路径" />
        </el-form-item>
        <el-form-item label="总发声次数" prop="totalCount">
          <el-input v-model="form.totalCount" placeholder="请输入总发声次数" />
        </el-form-item>
        <el-form-item label="咳嗽声次数" prop="coughCount">
          <el-input v-model="form.coughCount" placeholder="请输入咳嗽声次数" />
        </el-form-item>
        <el-form-item label="鸣叫声次数" prop="callCount">
          <el-input v-model="form.callCount" placeholder="请输入鸣叫声次数" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="Voice">
import { listVoice, getVoice, delVoice, addVoice, updateVoice } from "@/api/healthsystem/Voice"

const { proxy } = getCurrentInstance()
const { device_classify } = proxy.useDict('device_classify')

const VoiceList = ref([])
const open = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    sn: null,
    henhouse: null,
    deviceId: null,
  },
  rules: {
    sn: [
      { required: true, message: "产品设备号不能为空", trigger: "blur" }
    ],
    henhouse: [
      { required: true, message: "鸡舍号不能为空", trigger: "blur" }
    ],
    deviceId: [
      { required: true, message: "鸡舍设备ID不能为空", trigger: "change" }
    ],
    audioFile: [
      { required: true, message: "音频文件或路径不能为空", trigger: "blur" }
    ],
    createdAt: [
      { required: true, message: "创建时间不能为空", trigger: "blur" }
    ]
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询音频监测列表 */
function getList() {
  loading.value = true
  listVoice(queryParams.value).then(response => {
    VoiceList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

// 取消按钮
function cancel() {
  open.value = false
  reset()
}

// 表单重置
function reset() {
  form.value = {
    id: null,
    sn: null,
    henhouse: null,
    deviceId: null,
    audioFile: null,
    totalCount: null,
    coughCount: null,
    callCount: null,
    createdAt: null
  }
  proxy.resetForm("VoiceRef")
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef")
  handleQuery()
}

// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.id)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = "添加音频监测"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getVoice(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改音频监测"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["VoiceRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateVoice(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addVoice(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功")
          open.value = false
          getList()
        })
      }
    }
  })
}

/** 删除按钮操作 */
function handleDelete(row) {
  const _ids = row.id || ids.value
  proxy.$modal.confirm('是否确认删除音频监测编号为"' + _ids + '"的数据项？').then(function() {
    return delVoice(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/Voice/export', {
    ...queryParams.value
  }, `Voice_${new Date().getTime()}.xlsx`)
}

getList()
</script>
