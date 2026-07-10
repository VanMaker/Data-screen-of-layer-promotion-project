<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="采集时间" prop="statTime">
        <el-date-picker clearable
          v-model="queryParams.statTime"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="请选择采集时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="鸡舍编号" prop="henhouse">
        <el-input
          v-model="queryParams.henhouse"
          placeholder="请输入鸡舍编号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产蛋数" prop="layingnumber">
        <el-input
          v-model="queryParams.layingnumber"
          placeholder="请输入产蛋数"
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
          v-hasPermi="['healthsystem:stat:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:stat:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:stat:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:stat:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="statList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="主键" align="center" prop="id" />
      <el-table-column label="生产信息分" align="center" prop="productionInfoScore" />
      <el-table-column label="产蛋率" align="center" prop="layingRate" />
      <el-table-column label="产蛋率得分" align="center" prop="layingRateScore" />
      <el-table-column label="畸形" align="center" prop="deformity" />
      <el-table-column label="畸形得分" align="center" prop="deformityScore" />
      <el-table-column label="破损蛋" align="center" prop="brokenEgg" />
      <el-table-column label="体重" align="center" prop="bodyWeight" />
      <el-table-column label="体重得分" align="center" prop="bodyWeightScore" />
      <el-table-column label="均匀度" align="center" prop="uniformity" />
      <el-table-column label="均匀度得分" align="center" prop="uniformityScore" />
      <el-table-column label="平均蛋重" align="center" prop="avgEggWeight" />
      <el-table-column label="平均蛋重得分" align="center" prop="avgEggWeightScore" />
      <el-table-column label="采集时间" align="center" prop="statTime" width="180">
        <template #default="scope">
          <span>{{ parseTime(scope.row.statTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="鸡舍编号" align="center" prop="henhouse" />
      <el-table-column label="产蛋数" align="center" prop="layingnumber" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:stat:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:stat:remove']">删除</el-button>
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

    <!-- 添加或修改产蛋数数据对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="statRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="生产信息分" prop="productionInfoScore">
          <el-input v-model="form.productionInfoScore" placeholder="请输入生产信息分" />
        </el-form-item>
        <el-form-item label="产蛋率" prop="layingRate">
          <el-input v-model="form.layingRate" placeholder="请输入产蛋率" />
        </el-form-item>
        <el-form-item label="产蛋率得分" prop="layingRateScore">
          <el-input v-model="form.layingRateScore" placeholder="请输入产蛋率得分" />
        </el-form-item>
        <el-form-item label="畸形" prop="deformity">
          <el-input v-model="form.deformity" placeholder="请输入畸形" />
        </el-form-item>
        <el-form-item label="畸形得分" prop="deformityScore">
          <el-input v-model="form.deformityScore" placeholder="请输入畸形得分" />
        </el-form-item>
        <el-form-item label="破损蛋" prop="brokenEgg">
          <el-input v-model="form.brokenEgg" placeholder="请输入破损蛋" />
        </el-form-item>
        <el-form-item label="体重" prop="bodyWeight">
          <el-input v-model="form.bodyWeight" placeholder="请输入体重" />
        </el-form-item>
        <el-form-item label="体重得分" prop="bodyWeightScore">
          <el-input v-model="form.bodyWeightScore" placeholder="请输入体重得分" />
        </el-form-item>
        <el-form-item label="均匀度" prop="uniformity">
          <el-input v-model="form.uniformity" placeholder="请输入均匀度" />
        </el-form-item>
        <el-form-item label="均匀度得分" prop="uniformityScore">
          <el-input v-model="form.uniformityScore" placeholder="请输入均匀度得分" />
        </el-form-item>
        <el-form-item label="平均蛋重" prop="avgEggWeight">
          <el-input v-model="form.avgEggWeight" placeholder="请输入平均蛋重" />
        </el-form-item>
        <el-form-item label="平均蛋重得分" prop="avgEggWeightScore">
          <el-input v-model="form.avgEggWeightScore" placeholder="请输入平均蛋重得分" />
        </el-form-item>
        <el-form-item label="采集时间" prop="statTime">
          <el-date-picker clearable
            v-model="form.statTime"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择采集时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="鸡舍编号" prop="henhouse">
          <el-input v-model="form.henhouse" placeholder="请输入鸡舍编号" />
        </el-form-item>
        <el-form-item label="产蛋数" prop="layingnumber">
          <el-input v-model="form.layingnumber" placeholder="请输入产蛋数" />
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

<script setup name="Stat">
import { listStat, getStat, delStat, addStat, updateStat } from "@/api/healthsystem/stat"

const { proxy } = getCurrentInstance()

const statList = ref([])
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
    statTime: null,
    henhouse: null,
    layingnumber: null
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询产蛋数数据列表 */
function getList() {
  loading.value = true
  listStat(queryParams.value).then(response => {
    statList.value = response.rows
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
    productionInfoScore: null,
    layingRate: null,
    layingRateScore: null,
    deformity: null,
    deformityScore: null,
    brokenEgg: null,
    bodyWeight: null,
    bodyWeightScore: null,
    uniformity: null,
    uniformityScore: null,
    avgEggWeight: null,
    avgEggWeightScore: null,
    statTime: null,
    henhouse: null,
    layingnumber: null
  }
  proxy.resetForm("statRef")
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
  title.value = "添加产蛋数数据"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _id = row.id || ids.value
  getStat(_id).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改产蛋数数据"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["statRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateStat(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addStat(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除产蛋数数据编号为"' + _ids + '"的数据项？').then(function() {
    return delStat(_ids)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/stat/export', {
    ...queryParams.value
  }, `stat_${new Date().getTime()}.xlsx`)
}

getList()
</script>
