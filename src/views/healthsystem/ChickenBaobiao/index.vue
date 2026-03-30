<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="日期" prop="days">
        <el-input
          v-model="queryParams.days"
          placeholder="请输入日期"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="月份" prop="monthlyLabels">
        <el-input
          v-model="queryParams.monthlyLabels"
          placeholder="请输入月份"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="死淘率" prop="monthlyValues">
        <el-input
          v-model="queryParams.monthlyValues"
          placeholder="请输入死淘率"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="年份" prop="yearlyLabels">
        <el-input
          v-model="queryParams.yearlyLabels"
          placeholder="请输入年份"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="出栏量" prop="yearlyValues">
        <el-input
          v-model="queryParams.yearlyValues"
          placeholder="请输入出栏量"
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
          v-hasPermi="['healthsystem:ChickenBaobiao:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['healthsystem:ChickenBaobiao:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['healthsystem:ChickenBaobiao:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['healthsystem:ChickenBaobiao:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="ChickenBaobiaoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="日期" align="center" prop="days" />
      <el-table-column label="月份" align="center" prop="monthlyLabels" />
      <el-table-column label="死淘率" align="center" prop="monthlyValues" />
      <el-table-column label="年份" align="center" prop="yearlyLabels" />
      <el-table-column label="出栏量" align="center" prop="yearlyValues" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['healthsystem:ChickenBaobiao:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['healthsystem:ChickenBaobiao:remove']">删除</el-button>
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

    <!-- 添加或修改鸡舍报表对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="ChickenBaobiaoRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="日期" prop="days">
          <el-input v-model="form.days" placeholder="请输入日期" />
        </el-form-item>
        <el-form-item label="月份" prop="monthlyLabels">
          <el-input v-model="form.monthlyLabels" placeholder="请输入月份" />
        </el-form-item>
        <el-form-item label="死淘率" prop="monthlyValues">
          <el-input v-model="form.monthlyValues" placeholder="请输入死淘率" />
        </el-form-item>
        <el-form-item label="年份" prop="yearlyLabels">
          <el-input v-model="form.yearlyLabels" placeholder="请输入年份" />
        </el-form-item>
        <el-form-item label="出栏量" prop="yearlyValues">
          <el-input v-model="form.yearlyValues" placeholder="请输入出栏量" />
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

<script setup name="ChickenBaobiao">
import { listChickenBaobiao, getChickenBaobiao, delChickenBaobiao, addChickenBaobiao, updateChickenBaobiao } from "@/api/healthsystem/ChickenBaobiao"

const { proxy } = getCurrentInstance()

const ChickenBaobiaoList = ref([])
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
    days: null,
    monthlyLabels: null,
    monthlyValues: null,
    yearlyLabels: null,
    yearlyValues: null
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询鸡舍报表列表 */
function getList() {
  loading.value = true
  listChickenBaobiao(queryParams.value).then(response => {
    ChickenBaobiaoList.value = response.rows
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
    days: null,
    monthlyLabels: null,
    monthlyValues: null,
    yearlyLabels: null,
    yearlyValues: null
  }
  proxy.resetForm("ChickenBaobiaoRef")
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
  ids.value = selection.map(item => item.days)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = "添加鸡舍报表"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _days = row.days || ids.value
  getChickenBaobiao(_days).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改鸡舍报表"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["ChickenBaobiaoRef"].validate(valid => {
    if (valid) {
      if (form.value.days != null) {
        updateChickenBaobiao(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addChickenBaobiao(form.value).then(response => {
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
  const _dayss = row.days || ids.value
  proxy.$modal.confirm('是否确认删除鸡舍报表编号为"' + _dayss + '"的数据项？').then(function() {
    return delChickenBaobiao(_dayss)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('healthsystem/ChickenBaobiao/export', {
    ...queryParams.value
  }, `ChickenBaobiao_${new Date().getTime()}.xlsx`)
}

getList()
</script>
