<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="生产信息分" prop="informationScore">
        <el-input
          v-model="queryParams.informationScore"
          placeholder="请输入生产信息分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产蛋率得分" prop="layeggScore">
        <el-input
          v-model="queryParams.layeggScore"
          placeholder="请输入产蛋率得分"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="畸形" prop="dys">
        <el-input
          v-model="queryParams.dys"
          placeholder="请输入畸形"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="破损蛋" prop="damage">
        <el-input
          v-model="queryParams.damage"
          placeholder="请输入破损蛋"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="均匀度" prop="eve">
        <el-input
          v-model="queryParams.eve"
          placeholder="请输入均匀度"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="平均蛋重" prop="awe">
        <el-input
          v-model="queryParams.awe"
          placeholder="请输入平均蛋重"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="鸡舍" prop="houseId">
        <el-input
          v-model="queryParams.houseId"
          placeholder="请输入鸡舍"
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
          v-hasPermi="['healthsystem:ChickenProduction:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:ChickenProduction:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:ChickenProduction:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:ChickenProduction:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ChickenProductionList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="生产信息分" align="center" prop="informationScore" />
      <el-table-column label="产蛋率" align="center" prop="layegg" />
      <el-table-column label="产蛋率得分" align="center" prop="layeggScore" />
      <el-table-column label="畸形" align="center" prop="dys" />
      <el-table-column label="畸形得分" align="center" prop="dysScore" />
      <el-table-column label="破损蛋" align="center" prop="damage" />
      <el-table-column label="体重" align="center" prop="weight" />
      <el-table-column label="体重得分" align="center" prop="weightScore" />
      <el-table-column label="均匀度" align="center" prop="eve" />
      <el-table-column label="均匀度得分" align="center" prop="eveScore" />
      <el-table-column label="平均蛋重" align="center" prop="awe" />
      <el-table-column label="平均蛋重得分" align="center" prop="aweScore" />
      <el-table-column label="时间" align="center" prop="time" />
      <el-table-column label="鸡舍" align="center" prop="houseId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:ChickenProduction:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:ChickenProduction:remove']">删除</el-button>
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

    <!-- 添加或修改生产报表对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="ChickenProductionRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="生产信息分" prop="informationScore">
          <el-input v-model="form.informationScore" placeholder="请输入生产信息分" />
        </el-form-item>
        <el-form-item label="产蛋率" prop="layegg">
          <el-input v-model="form.layegg" placeholder="请输入产蛋率" />
        </el-form-item>
        <el-form-item label="产蛋率得分" prop="layeggScore">
          <el-input v-model="form.layeggScore" placeholder="请输入产蛋率得分" />
        </el-form-item>
        <el-form-item label="畸形" prop="dys">
          <el-input v-model="form.dys" placeholder="请输入畸形" />
        </el-form-item>
        <el-form-item label="畸形得分" prop="dysScore">
          <el-input v-model="form.dysScore" placeholder="请输入畸形得分" />
        </el-form-item>
        <el-form-item label="破损蛋" prop="damage">
          <el-input v-model="form.damage" placeholder="请输入破损蛋" />
        </el-form-item>
        <el-form-item label="体重" prop="weight">
          <el-input v-model="form.weight" placeholder="请输入体重" />
        </el-form-item>
        <el-form-item label="体重得分" prop="weightScore">
          <el-input v-model="form.weightScore" placeholder="请输入体重得分" />
        </el-form-item>
        <el-form-item label="均匀度" prop="eve">
          <el-input v-model="form.eve" placeholder="请输入均匀度" />
        </el-form-item>
        <el-form-item label="均匀度得分" prop="eveScore">
          <el-input v-model="form.eveScore" placeholder="请输入均匀度得分" />
        </el-form-item>
        <el-form-item label="平均蛋重" prop="awe">
          <el-input v-model="form.awe" placeholder="请输入平均蛋重" />
        </el-form-item>
        <el-form-item label="平均蛋重得分" prop="aweScore">
          <el-input v-model="form.aweScore" placeholder="请输入平均蛋重得分" />
        </el-form-item>
        <el-form-item label="鸡舍" prop="houseId">
          <el-input v-model="form.houseId" placeholder="请输入鸡舍" />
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

<script setup name="ChickenProduction">
import { listChickenProduction, getChickenProduction, delChickenProduction, addChickenProduction, updateChickenProduction } from "@/api/healthsystem/ChickenProduction"

const { proxy } = getCurrentInstance()

const ChickenProductionList = ref([])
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
    informationScore: null,
    layeggScore: null,
    dys: null,
    damage: null,
    eve: null,
    awe: null,
    houseId: null
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询生产报表列表 */
function getList() {
  loading.value = true
  listChickenProduction(queryParams.value).then(response => {
    ChickenProductionList.value = response.rows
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
  proxy.resetForm("ChickenProductionRef")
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
  title.value = "添加生产报表"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getChickenProduction(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改生产报表"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["ChickenProductionRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateChickenProduction(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addChickenProduction(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除生产报表编号为"' + _ids + '"的数据项？').then(function() {
    return delChickenProduction(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/ChickenProduction/export', {
    ...queryParams.value
  }, `ChickenProduction_${new Date().getTime()}.xlsx`)
}

getList()
</script>
