<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="健康检测得分" prop="healthScore">
        <el-input
          v-model="queryParams.healthScore"
          placeholder="请输入健康检测得分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="声音异常占比得分" prop="soundScore">
        <el-input
          v-model="queryParams.soundScore"
          placeholder="请输入声音异常占比得分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="死淘分" prop="deadScore">
        <el-input
          v-model="queryParams.deadScore"
          placeholder="请输入死淘分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="粪便比率" prop="soilRate">
        <el-input
          v-model="queryParams.soilRate"
          placeholder="请输入粪便比率"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="粪便得分" prop="soilScore">
        <el-input
          v-model="queryParams.soilScore"
          placeholder="请输入粪便得分"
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
          v-hasPermi="['healthsystem:Health:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:Health:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:Health:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:Health:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="HealthList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="健康检测得分" align="center" prop="healthScore" />
      <el-table-column label="声音异常占比" align="center" prop="sound" />
      <el-table-column label="声音异常占比得分" align="center" prop="soundScore" />
      <el-table-column label="死淘数" align="center" prop="dead" />
      <el-table-column label="死淘率" align="center" prop="deadR" />
      <el-table-column label="死淘分" align="center" prop="deadScore" />
      <el-table-column label="粪便比率" align="center" prop="soilRate" />
      <el-table-column label="粪便得分" align="center" prop="soilScore" />
      <el-table-column label="时间" align="center" prop="time" />
      <el-table-column label="鸡舍" align="center" prop="houseId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:Health:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:Health:remove']">删除</el-button>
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

    <!-- 添加或修改健康监测对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="HealthRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="健康检测得分" prop="healthScore">
          <el-input v-model="form.healthScore" placeholder="请输入健康检测得分" />
        </el-form-item>
        <el-form-item label="声音异常占比" prop="sound">
          <el-input v-model="form.sound" placeholder="请输入声音异常占比" />
        </el-form-item>
        <el-form-item label="声音异常占比得分" prop="soundScore">
          <el-input v-model="form.soundScore" placeholder="请输入声音异常占比得分" />
        </el-form-item>
        <el-form-item label="死淘数" prop="dead">
          <el-input v-model="form.dead" placeholder="请输入死淘数" />
        </el-form-item>
        <el-form-item label="死淘率" prop="deadR">
          <el-input v-model="form.deadR" placeholder="请输入死淘率" />
        </el-form-item>
        <el-form-item label="死淘分" prop="deadScore">
          <el-input v-model="form.deadScore" placeholder="请输入死淘分" />
        </el-form-item>
        <el-form-item label="粪便比率" prop="soilRate">
          <el-input v-model="form.soilRate" placeholder="请输入粪便比率" />
        </el-form-item>
        <el-form-item label="粪便得分" prop="soilScore">
          <el-input v-model="form.soilScore" placeholder="请输入粪便得分" />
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

<script setup name="Health">
import { listHealth, getHealth, delHealth, addHealth, updateHealth } from "@/api/healthsystem/Health"

const { proxy } = getCurrentInstance()

const HealthList = ref([])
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
    healthScore: null,
    soundScore: null,
    deadScore: null,
    soilRate: null,
    soilScore: null,
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询健康监测列表 */
function getList() {
  loading.value = true
  listHealth(queryParams.value).then(response => {
    HealthList.value = response.rows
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
  proxy.resetForm("HealthRef")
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
  title.value = "添加健康监测"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getHealth(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改健康监测"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["HealthRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateHealth(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addHealth(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除健康监测编号为"' + _ids + '"的数据项？').then(function() {
    return delHealth(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/Health/export', {
    ...queryParams.value
  }, `Health_${new Date().getTime()}.xlsx`)
}

getList()
</script>
