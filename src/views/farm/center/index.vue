<template>
  <div class="center">
    <div class="d-flex jc-between px-2 page1_button_group">
      <!-- 选项按钮 -->
      <button v-for="option in options" :key="option.id" @click="selectImage(option.image)" class="page1_button">
        {{ option.label }}
      </button>
    </div>
    <!--  中下部分-->
    <dv-border-box-7 :color="['#365664']">
      <div class="down">
        <img :src="selectedImage">
      </div>
    </dv-border-box-7>
  </div>
</template>

<script>
import {defineComponent, ref} from 'vue'
import {title, options, moduleInfo} from '@/constant/index'

export default defineComponent({

  setup() {
    const selectedImage=ref(options[0].image);
    // 定义选择图片的方法
    const selectImage = (imageUrl) => {
      selectedImage.value = imageUrl; // 更新 ref 的值
    };
    return {
      title,
      options,
      // 更新选中的图片
      selectedImage,
      selectImage
    }
  }
})
</script>

<style lang="scss" scoped>
.center {
  display: flex;
  flex-direction: column;

  .up {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;

    .item {
      border-radius: 6px;
      padding-top: 8px;
      margin-top: 8px;
      width: 25%;
      height: 70px;

      .dv-dig-flop {
        width: 150px;
        height: 30px;
      }
    }
  }

  .down {
    padding: 6px 4px;
    padding-bottom: 0;
    width: 100%;
    display: flex;
    height: 560px;
    justify-content: space-around;

    .bg-color-black {
      border-radius: 5px;
      width: 50%;
    }

    .ranking {
      //padding: 10px;
      width: 100%;

      .dv-scr-rank-board {
        height: 120px;
      }
    }
    .img{
      width: 50%;
    }

    .percent {
      width: 40%;
      display: flex;
      flex-wrap: wrap;

      .item {
        width: 50%;
        height: 120px;

        span {
          margin-top: 8px;
          font-size: 14px;
          display: flex;
          justify-content: center;
        }
      }

      .water {
        width: 300px;
        height: 50px;

        .dv-wa-le-po {
          height: 30px;
        }
      }
    }
  }

  .title {
    font-size: 18px;
  }

  .img{
    width: 100%;
  }

  .page1_button{
    padding: 7px 37px;
    border: none;
    background-image: linear-gradient(to right, rgba(61, 116, 133, 0.81), #0b5188); /* 渐变背景 */
    color: white;
    text-transform: uppercase;
    border-radius: 0px; /* 圆角边框 */
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    outline: none;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* 阴影效果 */
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  .page1_button_group{
    display: flex;
    flex-direction: row;
    justify-content: center;
  }
}
</style>
