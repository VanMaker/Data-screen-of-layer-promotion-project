<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="温度" prop="temp">
        <el-input
          v-model="queryParams.temp"
          placeholder="请输入温度"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="湿度" prop="hum">
        <el-input
          v-model="queryParams.hum"
          placeholder="请输入湿度"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="二氧化碳" prop="co2">
        <el-input
          v-model="queryParams.co2"
          placeholder="请输入二氧化碳"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="氨气" prop="nh3">
        <el-input
          v-model="queryParams.nh3"
          placeholder="请输入氨气"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="环境得分" prop="envScore">
        <el-input
          v-model="queryParams.envScore"
          placeholder="请输入环境得分"
          clearable
          @keyup.enter="handleQuery"
        />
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
          v-hasPermi="['healthsystem:Chickenenvironment:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:Chickenenvironment:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:Chickenenvironment:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:Chickenenvironment:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ChickenenvironmentList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="温度" align="center" prop="temp" />
      <el-table-column label="温度得分" align="center" prop="tempScore" />
      <el-table-column label="湿度" align="center" prop="hum" />
      <el-table-column label="湿度得分" align="center" prop="humScore" />
      <el-table-column label="二氧化碳" align="center" prop="co2" />
      <el-table-column label="二氧化碳得分" align="center" prop="co2Score" />
      <el-table-column label="氨气" align="center" prop="nh3" />
      <el-table-column label="氨气得分" align="center" prop="nh3Score" />
      <el-table-column label="环境得分" align="center" prop="envScore" />
      <el-table-column label="时间" align="center" prop="time" />
      <el-table-column label="鸡舍" align="center" prop="houseId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:Chickenenvironment:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:Chickenenvironment:remove']">删除</el-button>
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

    <!-- 添加或修改生产环境对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="ChickenenvironmentRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="温度" prop="temp">
          <el-input v-model="form.temp" placeholder="请输入温度" />
        </el-form-item>
        <el-form-item label="温度得分" prop="tempScore">
          <el-input v-model="form.tempScore" placeholder="请输入温度得分" />
        </el-form-item>
        <el-form-item label="湿度" prop="hum">
          <el-input v-model="form.hum" placeholder="请输入湿度" />
        </el-form-item>
        <el-form-item label="湿度得分" prop="humScore">
          <el-input v-model="form.humScore" placeholder="请输入湿度得分" />
        </el-form-item>
        <el-form-item label="二氧化碳" prop="co2">
          <el-input v-model="form.co2" placeholder="请输入二氧化碳" />
        </el-form-item>
        <el-form-item label="二氧化碳得分" prop="co2Score">
          <el-input v-model="form.co2Score" placeholder="请输入二氧化碳得分" />
        </el-form-item>
        <el-form-item label="氨气" prop="nh3">
          <el-input v-model="form.nh3" placeholder="请输入氨气" />
        </el-form-item>
        <el-form-item label="氨气得分" prop="nh3Score">
          <el-input v-model="form.nh3Score" placeholder="请输入氨气得分" />
        </el-form-item>
        <el-form-item label="环境得分" prop="envScore">
          <el-input v-model="form.envScore" placeholder="请输入环境得分" />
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

<script setup name="Chickenenvironment">
import { listChickenenvironment, getChickenenvironment, delChickenenvironment, addChickenenvironment, updateChickenenvironment } from "@/api/healthsystem/Chickenenvironment"

const { proxy } = getCurrentInstance()

const ChickenenvironmentList = ref([])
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
    temp: null,
    hum: null,
    co2: null,
    nh3: null,
    envScore: null,
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询生产环境列表 */
function getList() {
  loading.value = true
  listChickenenvironment(queryParams.value).then(response => {
    ChickenenvironmentList.value = response.rows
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
    temp: null,
    tempScore: null,
    hum: null,
    humScore: null,
    co2: null,
    co2Score: null,
    nh3: null,
    nh3Score: null,
    envScore: null,
    healthScore: null,
    sound: null,
    soundScore: null,
    dead: null,
    deadR: null,
    deadScore: null,
    bs: null,
    ws: null,
    ww: null,
    soilRate: null,
    soilScore: null,
    informationScore: null,
    layegg: null,
    layeggScore: null,
    dys: null,
    dysScore: null,
    damage: null,
    weight: null,
    weightScore: null,
    eve: null,
    eveScore: null,
    awe: null,
    aweScore: null,
    behaviorScore: null,
    drink: null,
    drinkScore: null,
    feed: null,
    feedScore: null,
    totalScore: null,
    time: null,
    yearlyLabels: null,
    yearlyValues: null,
    days: null,
    status: null,
    houseId: null
  }
  proxy.resetForm("ChickenenvironmentRef")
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
  title.value = "添加生产环境"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getChickenenvironment(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改生产环境"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["ChickenenvironmentRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateChickenenvironment(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addChickenenvironment(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除生产环境编号为"' + _ids + '"的数据项？').then(function() {
    return delChickenenvironment(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/Chickenenvironment/export', {
    ...queryParams.value
  }, `Chickenenvironment_${new Date().getTime()}.xlsx`)
}

getList()
</script>
