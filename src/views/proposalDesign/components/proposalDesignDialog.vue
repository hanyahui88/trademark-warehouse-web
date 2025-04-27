<template>
  <div id="proposalDesignDialog">
    <div class="proposal-content">
      <div class="top-section">
        <!-- 提案信息 -->
        <div class="info-section">
          <div class="section-title">提案信息</div>
          <div class="info-content">
            <div class="info-item">
              <span class="label">商标名称：</span>
              <span class="value">图形</span>
            </div>
            <div class="info-item">
              <span class="label">商标形式：</span>
              <span class="value">图形</span>
            </div>
            <div class="info-item">
              <span class="label">商标类别：</span>
              <span class="value" v-if="pageType != '1'">09/25/42/43</span>
              <span class="value prependSelect" v-else>
                <el-popover placement="top" width="160" v-model="visible">
                  <el-button slot="reference" size="small" type="text" class="brandType noNice">
                    {{ checkedSmallType.length ? checkedSmallType.join(',') : '商标类别' }}</el-button>
                  <div>
                    <div class="form-info">
                      <ul class="nice-classify">
                        <li v-for="(item, index) in intClsListCy" :key="item.id" :class="{ 'active': item.active }"
                          @click.stop="clickActive(item, index)">
                          <span>{{ item.fullName }}</span>
                        </li>
                      </ul>
                      <div class="btn-wrapper">
                        <div style="margin-bottom: 20px;" class="btn cancel" @click="niceClose()">重 置</div>
                        <div style="margin-bottom: 20px;margin-right: 20px;" class="btn" @click="niceCheck()">确 认</div>
                      </div>
                    </div>
                  </div>
                </el-popover>
              </span>
            </div>
            <div class="info-item">
              <span class="label">标签：</span>
              <span class="value" v-if="pageType != '1'">09：计算机 25：服装鞋帽 42：出行服务 43：餐饮-休闲娱乐</span>
              <span v-else class="tagsBox">
                <span class="tags" v-for="(item, index) in tags" :key="index">
                  <span class="type">{{ item.type }}</span>
                  <el-select class="tag" v-model="item.tag" placeholder="请选择">
                    <el-option v-for="item in item.tags" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </span>
              </span>
            </div>
            <div class="info-item" v-if="pageType == '1'">
              <span class="label">策划方向：</span>
              <span class="value">自主提案</span>
            </div>
            <div class="info-item">
              <span class="label">所属端口：</span>
              <span class="value" v-if="pageType != '1'">标无忧</span>
              <span style="flex: 1;" v-else>
                <!-- 输入框 -->
                <el-input class="itemIpt" v-model="duankou" placeholder="请输入..."></el-input>
              </span>
            </div>
            <div class="info-item" v-if="pageType != '1'">
              <span class="label">精品提案：</span>
              <span class="value">否</span>
            </div>
            <div class="info-item" v-if="pageType != '1'">
              <span class="label">设计师：</span>
              <span class="value">赵云</span>
            </div>
            <div class="info-item">
              <span class="label">说明：</span>
              <span class="value" v-if="pageType != '1'">--</span>
              <span style="flex: 1;" v-else>
                <!-- 输入框 -->
                <el-input class="itemIpt" v-model="shuoming" type="textarea" placeholder="请输入..."></el-input>
              </span>
            </div>
          </div>
        </div>
        <!-- 设计信息 -->
        <div class="info-section">
          <div class="section-title">设计信息</div>
          <div class="info-content">
            <div class="design-files">
              <div class="file-item">
                <div class="file-label">原始图样：</div>
                <div class="file-preview">
                  <el-image class="preview-img" :src="originalImage" fit="contain">
                    <div slot="error" class="image-slot">
                      <i class="el-icon-picture-outline"></i>
                    </div>
                  </el-image>
                  <div class="file-actions">
                    <el-button size="small" type="text">上传</el-button>
                  </div>
                </div>
              </div>
              <div class="file-item">
                <div class="file-label">效果图样：</div>
                <div class="file-preview">
                  <el-image class="preview-img" :src="effectImage" fit="contain">
                    <div slot="error" class="image-slot">
                      <i class="el-icon-picture-outline"></i>
                    </div>
                  </el-image>
                  <div class="file-actions">
                    <el-button size="small" type="text">上传</el-button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="bottom-section">
        <div class="section-title">操作记录</div>
        <div class="operation-list">
          <el-timeline>
            <el-timeline-item v-for="(activity, index) in activities" :key="index">
              <div class="timeline-content">
                <span class="time">{{ activity.timestamp }}</span>
                <span class="content" v-html="activity.content"></span>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {
    intClsList,
    groupsData
  } from '@/utils/js/constant'
  export default {
    name: 'ProposalDesignDialog',
    props: {
      pageType: {
        type: String,
        default: '1'
      }
    },
    data() {
      return {
        originalImage: '',
        effectImage: '',
        activities: [{
            content: '<span class="timeLineName">[提案：为提2322]</span> 完成了【DM部门】终审通过',
            timestamp: '2023-04-21 16:09:29'
          },
          {
            content: '<span class="timeLineName">[提案：为提2322]</span> 完成了【DM部门】提案修改',
            timestamp: '2023-04-21 15:11:36'
          },
          {
            content: '<span class="timeLineName">[提案：为提2322]</span> 完成了【DM部门】终审通过',
            timestamp: '2023-04-20 22:29:50'
          }
        ],
        tags: [],
        intClsListCy: intClsList,
        visible: false,
        checkedSmallType: [],
        duankou:'',
        shuoming:'',
      }
    },
    methods: {
      // 点大类
      clickActive(item, index) {
        if (item.active) {
          item.active = false
          let selectId = this.checkedSmallType.indexOf(String(item.id < 10 ? "0" + item.id : item.id));
          if (selectId !== -1) {
            this.checkedSmallType.splice(selectId, 1);
          }
        } else {
          item.active = true
          this.checkedSmallType = [...this.checkedSmallType]
          this.checkedSmallType.push(String(item.id < 10 ? "0" + item.id : item.id))
        }
        const setData = new Set(this.checkedSmallType);
        this.checkedSmallType = [...setData];
      },
      niceClose() {
        this.checkedSmallType = []
        this.intClsListCy.forEach(element => {
          element.active = false
        });
        this.tags = []
        // this.getBaseLabelList()
        this.visible = false
      },
      niceCheck() {
        if (this.checkedSmallType.length > 0) {
          let tags = []
          this.checkedSmallType.forEach(element => {
            tags.push({
              type: element+'类',
              tag: '1',
              tags:[{
                value: '1',
                label: '黄金糕'
              }, {
                value: '2',
                label: '双皮奶'
              }]
            })
          });
          this.tags = [...tags]
        } else {
          this.tags = []
        }
        // this.getBaseLabelList()
        this.visible = false
      },
    }
  }
</script>

<style lang="scss" scoped>
  @import '@/assets/scss/elementSelf.scss';

  #proposalDesignDialog {
    .proposal-content {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .top-section {
      height: 70%;
      display: flex;
      gap: 20px;
      margin-bottom: 20px;

      .info-section {
        flex: 1;
        border: 1px solid #EBEEF5;
        border-radius: 4px;
      }
    }

    .bottom-section {
      height: 30%;
      border: 1px solid #EBEEF5;
      border-radius: 4px;
    }

    .section-title {
      padding: 12px 15px;
      font-size: 14px;
      font-weight: bold;
      border-bottom: 1px solid #EBEEF5;
      background-color: #F5F7FA;
    }

    .info-content {
      padding: 15px;

      .info-item {
        margin-bottom: 12px;
        line-height: 20px;
        display: flex;

        .label {
          width: 70px;
          margin-right: 8px;
          font-size: 13px;
          color: #666666;
        }

        .value {
          color: #303133;
        }

        .itemIpt,
        &::v-deep .el-input__inner {
          font-size: 13px;
          color: #999999;
          width: 100%;
          height: 32px;
        }

        .form-info {
          width: 950px;
        }

        .brandType {
          box-sizing: border-box;
          padding: 0 10px;
          background: #FFFFFF;
          border-radius: 2px;
          border: 1px solid #DDDDDD;
          width: 233px;
          height: 32px;
          text-align: left;
          font-size: 13px;
          color: #999999;
        }

        .tagsBox {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          grid-gap: 10px;

          .tags {
            display: flex;

            .type {
              width: 50px;
              height: 26px;
              line-height: 26px;
              text-align: center;
              background: #FFF1E5;
              border-radius: 2px;
              font-size: 12px;
              color: #FF7200;
              margin-right: 10px;
            }

            .tag,
            ::v-deep .el-input__inner {
              flex: 1;
              height: 26px;
              background: #F6F6F6;
              border-radius: 2px;
              font-size: 12px;
              color: #333333;
            }
          }
        }
      }
    }

    .design-files {
      .file-item {
        margin-bottom: 15px;

        .file-label {
          margin-bottom: 8px;
          color: #606266;
        }

        .file-preview {
          width: 100%;
          height: 120px;
          border: 1px dashed #d9d9d9;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          .preview-img {
            width: 100px;
            height: 100px;
          }

          .image-slot {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            color: #909399;
            font-size: 30px;
          }

          .file-actions {
            margin-top: 8px;
          }
        }
      }
    }

    .operation-list {
      padding: 15px;
      height: calc(100% - 41px);
      overflow-y: auto;

      .el-timeline-item {
        padding-bottom: 1px;
      }

      .timeline-content {
        display: flex;
        flex-direction: column;
        font-size: 12px;

        .time {
          color: #999999;
          margin-bottom: 4px;
          line-height: 20px;
        }

        .content {
          color: #666666;
          line-height: 20px;

          ::v-deep .timeLineName {
            color: #333333;
          }
        }
      }
    }
  }
</style>
<style lang="scss">
  .nice-classify {
    overflow: hidden;
    padding: 1px;
    font-size: 12px;
    color: #666;
    margin-left: 12px;

    li {
      float: left;
      cursor: pointer;
      margin: 4px;

      span {
        width: 96px;
        height: 32px;
        box-sizing: border-box;
        line-height: 32px;
        padding-left: 8px;
        border: 1px solid #e4e4e4;
        margin-left: -1px;
        margin-top: -1px;
        display: block;
        text-align: left;
      }
    }

    .active span {
      position: relative;
      background: rgba(255, 114, 0, 0.1);
      border-radius: 1px 0px 0px 0px;
      color: #FF7200;
    }

    .haveData {
      border-color: #ffb072;
      color: #ff7200;
      background: #FFF0E5;
    }
  }

  .btn-wrapper {
    margin-top: 21px;
    display: flex;
    justify-content: flex-end;
  }

  .btn {
    width: 80px;
  }

  ::v-deep .noNice {
    color: #999;
    position: relative;
    top: -2px;
  }

  ::v-deep .hasNice {
    color: #FF7200;
    background: rgba(255, 114, 0, 0.1);
  }
</style>