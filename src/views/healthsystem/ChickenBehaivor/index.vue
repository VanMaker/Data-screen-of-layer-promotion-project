<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="行为表现得分" prop="behaviorScore">
        <el-input
          v-model="queryParams.behaviorScore"
          placeholder="请输入行为表现得分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="今日耗水量" prop="drink">
        <el-input
          v-model="queryParams.drink"
          placeholder="请输入今日耗水量"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="饮水得分" prop="drinkScore">
        <el-input
          v-model="queryParams.drinkScore"
          placeholder="请输入饮水得分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="今日饲料量" prop="feed">
        <el-input
          v-model="queryParams.feed"
          placeholder="请输入今日饲料量"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采食得分" prop="feedScore">
        <el-input
          v-model="queryParams.feedScore"
          placeholder="请输入采食得分"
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
          v-hasPermi="['healthsystem:ChickenBehaivor:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:ChickenBehaivor:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:ChickenBehaivor:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:ChickenBehaivor:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ChickenBehaivorList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
<!--      <el-table-column label="${comment}" align="center" prop="id" />-->
      <el-table-column label="行为表现得分" align="center" prop="behaviorScore" />
      <el-table-column label="今日耗水量" align="center" prop="drink" />
      <el-table-column label="饮水得分" align="center" prop="drinkScore" />
      <el-table-column label="今日饲料量" align="center" prop="feed" />
      <el-table-column label="采食得分" align="center" prop="feedScore" />
      <el-table-column label="时间" align="center" prop="time" />
      <el-table-column label="鸡舍" align="center" prop="houseId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:ChickenBehaivor:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:ChickenBehaivor:remove']">删除</el-button>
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

    <!-- 添加或修改行为报表对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="ChickenBehaivorRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="行为表现得分" prop="behaviorScore">
          <el-input v-model="form.behaviorScore" placeholder="请输入行为表现得分" />
        </el-form-item>
        <el-form-item label="今日耗水量" prop="drink">
          <el-input v-model="form.drink" placeholder="请输入今日耗水量" />
        </el-form-item>
        <el-form-item label="饮水得分" prop="drinkScore">
          <el-input v-model="form.drinkScore" placeholder="请输入饮水得分" />
        </el-form-item>
        <el-form-item label="今日饲料量" prop="feed">
          <el-input v-model="form.feed" placeholder="请输入今日饲料量" />
        </el-form-item>
        <el-form-item label="采食得分" prop="feedScore">
          <el-input v-model="form.feedScore" placeholder="请输入采食得分" />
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

<script setup name="ChickenBehaivor">
import { listChickenBehaivor, getChickenBehaivor, delChickenBehaivor, addChickenBehaivor, updateChickenBehaivor } from "@/api/healthsystem/ChickenBehaivor"

const { proxy } = getCurrentInstance()

const ChickenBehaivorList = ref([])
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
    behaviorScore: null,
    drink: null,
    drinkScore: null,
    feed: null,
    feedScore: null,
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询行为报表列表 */
function getList() {
  loading.value = true
  listChickenBehaivor(queryParams.value).then(response => {
    ChickenBehaivorList.value = response.rows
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
  proxy.resetForm("ChickenBehaivorRef")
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
  title.value = "添加行为报表"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getChickenBehaivor(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改行为报表"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["ChickenBehaivorRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateChickenBehaivor(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addChickenBehaivor(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除行为报表编号为"' + _ids + '"的数据项？').then(function() {
    return delChickenBehaivor(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/ChickenBehaivor/export', {
    ...queryParams.value
  }, `ChickenBehaivor_${new Date().getTime()}.xlsx`)
}

getList()
</script>
