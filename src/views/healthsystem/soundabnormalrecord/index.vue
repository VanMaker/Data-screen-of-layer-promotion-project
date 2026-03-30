<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="鸡舍编号" prop="houseId">
        <el-input
          v-model="queryParams.houseId"
          placeholder="请输入鸡舍编号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="统计日期" prop="recordDate">
        <el-date-picker clearable
          v-model="queryParams.recordDate"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="请选择统计日期">
        </el-date-picker>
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
          v-hasPermi="['healthsystem:soundabnormalrecord:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:soundabnormalrecord:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:soundabnormalrecord:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:soundabnormalrecord:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="soundabnormalrecordList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键ID" align="center" prop="id" />
      <el-table-column label="鸡舍编号" align="center" prop="houseId" />
      <el-table-column label="鸡舍设备编号" align="center" prop="deviceId" />
      <el-table-column label="产品设备SN" align="center" prop="productSn" />
      <el-table-column label="音频文件路径" align="center" prop="audioFilePath" />
      <el-table-column label="总发声次数" align="center" prop="totalSoundCount" />
      <el-table-column label="咳嗽次数" align="center" prop="coughCount" />
      <el-table-column label="鸣叫次数" align="center" prop="crowCount" />
      <el-table-column label="统计日期" align="center" prop="recordDate" width="180">
        <template #default="scope">
          <span>{{ parseTime(scope.row.recordDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="音频采集时间" align="center" prop="recordTime" width="180">
        <template #default="scope">
          <span>{{ parseTime(scope.row.recordTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:soundabnormalrecord:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:soundabnormalrecord:remove']">删除</el-button>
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

    <!-- 添加或修改鸡舍异常音频监测记录对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="soundabnormalrecordRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="鸡舍编号" prop="houseId">
          <el-input v-model="form.houseId" placeholder="请输入鸡舍编号" />
        </el-form-item>
        <el-form-item label="鸡舍设备编号" prop="deviceId">
          <el-input v-model="form.deviceId" placeholder="请输入鸡舍设备编号" />
        </el-form-item>
        <el-form-item label="产品设备SN" prop="productSn">
          <el-input v-model="form.productSn" placeholder="请输入产品设备SN" />
        </el-form-item>
        <el-form-item label="音频文件路径" prop="audioFilePath">
          <el-input v-model="form.audioFilePath" placeholder="请输入音频文件路径" />
        </el-form-item>
        <el-form-item label="总发声次数" prop="totalSoundCount">
          <el-input v-model="form.totalSoundCount" placeholder="请输入总发声次数" />
        </el-form-item>
        <el-form-item label="咳嗽次数" prop="coughCount">
          <el-input v-model="form.coughCount" placeholder="请输入咳嗽次数" />
        </el-form-item>
        <el-form-item label="鸣叫次数" prop="crowCount">
          <el-input v-model="form.crowCount" placeholder="请输入鸣叫次数" />
        </el-form-item>
        <el-form-item label="统计日期" prop="recordDate">
          <el-date-picker clearable
            v-model="form.recordDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择统计日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="音频采集时间" prop="recordTime">
          <el-date-picker clearable
            v-model="form.recordTime"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择音频采集时间">
          </el-date-picker>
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

<script setup name="Soundabnormalrecord">
import { listSoundabnormalrecord, getSoundabnormalrecord, delSoundabnormalrecord, addSoundabnormalrecord, updateSoundabnormalrecord } from "@/api/healthsystem/soundabnormalrecord"

const { proxy } = getCurrentInstance()

const soundabnormalrecordList = ref([])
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
    houseId: null,
    recordDate: null,
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询鸡舍异常音频监测记录列表 */
function getList() {
  loading.value = true
  listSoundabnormalrecord(queryParams.value).then(response => {
    soundabnormalrecordList.value = response.rows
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
    houseId: null,
    deviceId: null,
    productSn: null,
    audioFilePath: null,
    totalSoundCount: null,
    coughCount: null,
    crowCount: null,
    recordDate: null,
    recordTime: null
  }
  proxy.resetForm("soundabnormalrecordRef")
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
  title.value = "添加鸡舍异常音频监测记录"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getSoundabnormalrecord(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改鸡舍异常音频监测记录"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["soundabnormalrecordRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateSoundabnormalrecord(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addSoundabnormalrecord(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除鸡舍异常音频监测记录编号为"' + _ids + '"的数据项？').then(function() {
    return delSoundabnormalrecord(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/soundabnormalrecord/export', {
    ...queryParams.value
  }, `soundabnormalrecord_${new Date().getTime()}.xlsx`)
}

getList()
</script>
