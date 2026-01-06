<template>
  <div class="flex body_container items-center justify-center">
    <div class="bg_container">
      <snow-bg />
      <Turntable class="bottom-center" />
      <div class="" style="position:absolute; top: 0.62rem;left: 3.72rem;">
        <Vue3Lottie :animationData="leftLottieJSON" :height="lottieHeight" :width="lottieWidth" />
      </div>
      <div class="" style="position:absolute; top: 0.62rem;right: 3.68rem;">
        <Vue3Lottie :animationData="rightLottieJSON" :height="lottieHeight" :width="lottieWidth" />
      </div>
      <!--头部-->
      <div class="flex justify-between navbar-bg">
        <div class="switched-province-num flex items-center">
          <span class="ml-0.38rem pt-0.24rem">已切换省份数量：{{ switchedProvinceNum }}</span>
        </div>
        <local-time></local-time>
      </div>
      <!--内容-->
      <div class="flex justify-between ml-0.24rem mr-0.24rem">
        <!-- 已切换省份今日总计数据 -->
        <div class="switched-province-summary-data-bg">
          <div class="ml-0.98rem mt-0.22rem">
            <span class="title">已切换省份今日总计数据</span>
          </div>
          <!-- 电脑票标题 -->
          <p class="ml-0.39rem mt-0.1rem sub-title-text">电脑票</p>
          <div class="computickets-sub-title-bg ml-0.32rem pt-0.3rem">
            <!-- 电脑票数据 -->
            <!-- 销售数据 -->
            <icon-title :iconUrl="saleDataIcon" :titleText="'销售数据'"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'销量'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.sale_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.sale_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :unit="'张'"></data-label-item>
              </div>
            </div>
            <!-- 兑奖数据 -->
            <icon-title :iconUrl="cashDataIcon" :titleText="'兑奖数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'兑奖'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.cash_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'" :labelContentFontColor="'#66FFCB'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.cash_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#66FFCB'" :unit="'张'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
              </div>
            </div>
            <!-- 游戏注销金额 -->
            <icon-title :iconUrl="cancelDataIcon" :titleText="'游戏注销金额'" class="mt-0.14rem"></icon-title>
            <div class="flex justify-around items-center mt-0.06rem ml-0.27rem mr-0.27rem">
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'双色球'"
                  :labelContent="switchedProvinceSummaryComputicketsData.ssq.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'七乐彩'"
                  :labelContent="switchedProvinceSummaryComputicketsData.qlc.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'3D'"
                  :labelContent="switchedProvinceSummaryComputicketsData.sd.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'快乐8'"
                  :labelContent="switchedProvinceSummaryComputicketsData.kl8.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
            </div>
            <!-- 注销数据 -->
            <icon-title :iconUrl="cancelDataIcon" :titleText="'注销交易渠道数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'机构数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.cancel_org_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'个'"
                  :unitFontColor="'#F9C252'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.cancel_org_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'张'"
                  :unitFontColor="'#F9C252'"></data-label-item>
              </div>
            </div>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'网点数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.cancel_site_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'个'"
                  :unitFontColor="'#F9C252'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.cancel_site_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'张'"
                  :unitFontColor="'#F9C252'"></data-label-item>
              </div>
            </div>
            <!-- 冲正数据 -->
            <icon-title :iconUrl="reverseDataIcon" :titleText="'冲正数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'网点数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.reverse_site_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#ED4343'" :unit="'个'"
                  :unitFontColor="'#ED4343'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryComputicketsData.all.today.reverse_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#ED4343'" :unit="'张'"
                  :unitFontColor="'#ED4343'"></data-label-item>
              </div>
            </div>
          </div>
          <!-- 即开票标题 -->
          <p class="ml-0.39rem mt-0.1rem sub-title-text">即开票</p>
          <div class="papertickets-sub-title-bg ml-0.32rem pt-0.3rem">
            <!-- 即开票数据 -->
            <!-- 销售数据 -->
            <icon-title :iconUrl="saleDataIcon" :titleText="'销售数据'"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'销量'"
                  :labelContent="switchedProvinceSummaryPaperTicketsData.sale_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryPaperTicketsData.sale_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :unit="'张'"></data-label-item>
              </div>
            </div>
            <!-- 兑奖数据 -->
            <icon-title :iconUrl="cashDataIcon" :titleText="'兑奖数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'兑奖'"
                  :labelContent="switchedProvinceSummaryPaperTicketsData.cash_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'" :labelContentFontColor="'#66FFCB'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceSummaryPaperTicketsData.cash_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#66FFCB'" :unit="'张'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
              </div>
            </div>
          </div>
          <!-- 渠道标题 -->
          <p class="ml-0.39rem mt-0.1rem sub-title-text">渠道•额度</p>
          <div class="channel-sub-title-bg ml-0.32rem pt-0.3rem">
            <!-- 今日数据 -->
            <div class="flex justify-between">
              <icon-title :iconUrl="todayDataIcon" :titleText="'今日数据'"></icon-title>
              <data-label-item :labelName="'开机数量'"
                :labelContent="switchedProvinceSummaryChannelData.online_terminal_with_commas"
                :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'" :unit="'台'"
                :justifyPosition="'justify-end'"></data-label-item>
            </div>
            <div class="trade-data-bg ml-0.27rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'预交款'"
                  :labelContent="switchedProvinceSummaryChannelData.recharge_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'"></data-label-item>
                <data-label-item :labelName="'提现'"
                  :labelContent="switchedProvinceSummaryChannelData.withdrawal_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'"></data-label-item>
              </div>
            </div>
            <!-- 网点交易分类数据 -->
            <div class="flex justify-between items-center h-0.36rem mt-0.12rem">
              <icon-title :iconUrl="siteTradeDataIcon" :titleText="'网点交易分类数据'"></icon-title>
              <data-label-item :labelName="'网点总数'"
                :labelContent="switchedProvinceSummaryChannelData.on_sale_site_with_commas"
                :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'" :unit="'个'"
                :justifyPosition="'justify-end'"></data-label-item>
            </div>
            <div class="flex justify-between mt-0.06rem pl-0.27rem pr-0.27rem">
              <div class="channel-trade-data-bg">
                <div class="flex">
                  <div class="w-1.72rem h-1.44rem flex items-center justify-center">
                    <vertical-data-label-item :labelName="'有交易'"
                      :labelContent="switchedProvinceSummaryChannelData.sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'"
                      :unitFontColor="'#00C5FF'"></vertical-data-label-item>
                  </div>
                  <div class="mt-0.06rem">
                    <data-label-item class="h-0.38rem" :labelName="'仅电脑票'"
                      :labelContent="switchedProvinceSummaryChannelData.only_computer_sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.32rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'" :unitFontColor="'#00C5FF'"></data-label-item>
                    <data-label-item class="h-0.38rem" :labelName="'仅即开票'"
                      :labelContent="switchedProvinceSummaryChannelData.only_paper_sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.32rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'" :unitFontColor="'#00C5FF'"></data-label-item>
                    <data-label-item class="h-0.38rem" :labelName="'电脑票和即开票'"
                      :labelContent="switchedProvinceSummaryChannelData.computer_and_paper_sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.32rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'" :unitFontColor="'#00C5FF'"></data-label-item>
                  </div>
                </div>
              </div>
              <div class="channel-no-trade-data-bg">
                <div class="h-1.44rem flex items-center justify-center">
                  <vertical-data-label-item :labelName="'无交易'"
                    :labelContent="switchedProvinceSummaryChannelData.no_sale_site_with_commas"
                    :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'"
                    :labelContentFontColor="'#99ACB7'" :unit="'个'"
                    :unitFontColor="'#99ACB7'"></vertical-data-label-item>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 全国数据 -->
        <div class="nation-data">
          <p class="text-center nation-data-title mt-0.36rem">全国数据</p>
          <div class="w-14.64rem">
            <div class="nation-data-bg ml-0.65rem mr-0.65rem">
              <div class="flex justify-evenly mt-0.09rem ml-0.42rem mr-0.42rem">
                <div class="nation-kl8-data-bg flex justify-center items-center">
                  <nation-data-top-label-item :labelName="'快乐8当期销售金额'"
                    :labelContent="nationTodayComputicketsData.kl8.issue.data.sale_amount"
                    :labelContentFontSize="'0.5rem'" :itemId="'computicketsSaleAmount'"></nation-data-top-label-item>
                </div>
                <div class="nation-kl8-data-bg flex justify-center items-center">
                  <nation-data-top-label-item :labelName="'快乐8当期兑奖金额'"
                    :labelContent="nationTodayComputicketsData.kl8.issue.data.cash_amount"
                    :labelContentFontSize="'0.5rem'" :hasDecimals="true"
                    :itemId="'computicketsCashAmount'"></nation-data-top-label-item>
                </div>
                <div class="nation-kl8-data-bg flex justify-center items-center">
                  <nation-data-top-label-item :labelName="'即开票今日兑奖金额'"
                    :labelContent="nationTodayPaperTicketsData.cash_amount" :labelContentFontSize="'0.5rem'"
                    :itemId="'paperTicketsSaleAmount'"></nation-data-top-label-item>
                </div>
              </div>
            </div>
          </div>
          <!-- 全国地图 -->
          <div class="nation-map">
            <china-map ref="chinaMapRef" :provinceList="provinceList" :switchedProvincesSales="switchedProvincesSales"
              @selectedProvince="selectedProvince" />
          </div>
          <!-- 全国和省当期数据 -->
          <div class="flex items-center ml-0.88rem">
            <div class="switch-button cursor-pointer" @click="switchToNationData"
              v-if="provinceList.length > 1 && currentIssueDataProvinceName != '全国'"></div>
            <div class="current-issue-data ml-0.18rem mb-0.1rem">
              <span style="font-size: 0.46rem">{{ currentIssueDataProvinceName }}</span>
              <span style="font-size: 0.38rem">当期数据</span>
              <template v-if="currentIssueDataProvinceName == '全国'">
                <span style="font-size: 0.38rem">(已切换省份)</span>
              </template>
            </div>
          </div>
          <div class="ml-0.81rem mr-0.81rem">
            <div class="flex justify-around mt-0.41rem">
              <div class="w-3rem">
                <div class="issue-data-logo-base">
                  <div class="issue-data-logo-ssq"></div>
                </div>
                <nation-data-bottom-label-item :labelName="`第${currentIssueData.ssq.issue}期`"
                  :labelNameFontSize="'0.26rem'" :labelContent="currentIssueData.ssq.sale_amount"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.4rem'"
                  :labelContentFontColor="'#FFFFFF'" :unitFontColor="'#FFFFFF'"></nation-data-bottom-label-item>
              </div>
              <div class="w-3rem">
                <div class="issue-data-logo-base">
                  <div class="issue-data-logo-qlc"></div>
                </div>
                <nation-data-bottom-label-item :labelName="`第${currentIssueData.qlc.issue}期`"
                  :labelNameFontSize="'0.26rem'" :labelContent="currentIssueData.qlc.sale_amount"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.4rem'"
                  :labelContentFontColor="'#FFFFFF'" :unitFontColor="'#FFFFFF'"></nation-data-bottom-label-item>
              </div>
              <div class="w-3rem">
                <div class="issue-data-logo-base">
                  <div class="issue-data-logo-sd"></div>
                </div>
                <nation-data-bottom-label-item :labelName="`第${currentIssueData.sd.issue}期`"
                  :labelNameFontSize="'0.26rem'" :labelContent="currentIssueData.sd.sale_amount"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.4rem'"
                  :labelContentFontColor="'#FFFFFF'" :unitFontColor="'#FFFFFF'"></nation-data-bottom-label-item>
              </div>
              <div class="w-3rem">
                <div class="issue-data-logo-base">
                  <div class="issue-data-logo-kl8"></div>
                </div>
                <nation-data-bottom-label-item :labelName="`第${currentIssueData.kl8.issue}期`"
                  :labelNameFontSize="'0.26rem'" :labelContent="currentIssueData.kl8.sale_amount"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.4rem'"
                  :labelContentFontColor="'#FFFFFF'" :unitFontColor="'#FFFFFF'"></nation-data-bottom-label-item>
              </div>
            </div>
          </div>
        </div>
        <!-- 切换省今日数据 -->
        <div class="switched-province-data-bg ml-0.24rem">
          <div class="mr-0.98rem mt-0.22rem flex justify-end">
            <span class="title">{{ switchedProvinceName }}今日数据</span>
          </div>
          <!-- 电脑票标题 -->
          <div class="flex justify-end">
            <p class="mr-0.36rem mt-0.1rem sub-title-text">电脑票</p>
          </div>
          <div class="computickets-sub-title-bg ml-0.32rem pt-0.3rem">
            <!-- 电脑票数据 -->
            <!-- 销售数据 -->
            <icon-title :iconUrl="saleDataIcon" :titleText="'销售数据'"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'销量'"
                  :labelContent="switchedProvinceComputicketsData.all.today.sale_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.sale_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :unit="'张'"></data-label-item>
              </div>
            </div>
            <!-- 兑奖数据 -->
            <icon-title :iconUrl="cashDataIcon" :titleText="'兑奖数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'兑奖'"
                  :labelContent="switchedProvinceComputicketsData.all.today.cash_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'" :labelContentFontColor="'#66FFCB'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.cash_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#66FFCB'" :unit="'张'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
              </div>
            </div>
            <!-- 游戏注销金额 -->
            <icon-title :iconUrl="cancelDataIcon" :titleText="'游戏注销金额'" class="mt-0.14rem"></icon-title>
            <div class="flex justify-around items-center mt-0.06rem ml-0.27rem mr-0.27rem">
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'双色球'"
                  :labelContent="switchedProvinceComputicketsData.ssq.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'七乐彩'"
                  :labelContent="switchedProvinceComputicketsData.qlc.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'3D'"
                  :labelContent="switchedProvinceComputicketsData.sd.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
              <div class="vertical-trade-data-bg pt-0.1rem">
                <vertical-data-label-item :labelName="'快乐8'"
                  :labelContent="switchedProvinceComputicketsData.kl8.today.cancel_amount_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'"
                  :unitFontColor="'#F9C252'"></vertical-data-label-item>
              </div>
            </div>
            <!-- 注销数据 -->
            <icon-title :iconUrl="cancelDataIcon" :titleText="'注销交易渠道数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'机构数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.cancel_org_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'个'"
                  :unitFontColor="'#F9C252'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.cancel_org_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'张'"
                  :unitFontColor="'#F9C252'"></data-label-item>
              </div>
            </div>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'网点数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.cancel_site_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'个'"
                  :unitFontColor="'#F9C252'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.cancel_site_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#F9C252'" :unit="'张'"
                  :unitFontColor="'#F9C252'"></data-label-item>
              </div>
            </div>
            <!-- 冲正数据 -->
            <icon-title :iconUrl="reverseDataIcon" :titleText="'冲正数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'网点数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.reverse_site_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.4rem'"
                  :labelContentFontColor="'#ED4343'" :unit="'个'" :unitFontColor="'#ED4343'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvinceComputicketsData.all.today.reverse_ticket_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.36rem'"
                  :labelContentFontColor="'#ED4343'" :unit="'张'" :unitFontColor="'#ED4343'"></data-label-item>
              </div>
            </div>
          </div>
          <!-- 即开票标题 -->
          <div class="flex justify-end">
            <p class="mr-0.36rem mt-0.1rem sub-title-text">即开票</p>
          </div>
          <div class="papertickets-sub-title-bg ml-0.32rem pt-0.3rem">
            <!-- 即开票数据 -->
            <!-- 销售数据 -->
            <icon-title :iconUrl="saleDataIcon" :titleText="'销售数据'"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'销量'"
                  :labelContent="switchedProvincePaperTicketsData.sale_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvincePaperTicketsData.sale_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :unit="'张'"></data-label-item>
              </div>
            </div>
            <!-- 兑奖数据 -->
            <icon-title :iconUrl="cashDataIcon" :titleText="'兑奖数据'" class="mt-0.14rem"></icon-title>
            <div class="trade-data-bg ml-0.27rem mt-0.06rem">
              <div class="flex justify-between h-0.6rem items-baseline">
                <data-label-item :labelName="'兑奖'"
                  :labelContent="switchedProvincePaperTicketsData.cash_amount_with_commas"
                  :labelContentFontFamily="'D-Bold'" :labelContentFontSize="'0.4rem'" :labelContentFontColor="'#66FFCB'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
                <data-label-item :labelName="'张数'"
                  :labelContent="switchedProvincePaperTicketsData.cash_count_with_commas"
                  :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#66FFCB'" :unit="'张'"
                  :unitFontColor="'#66FFCB'"></data-label-item>
              </div>
            </div>
          </div>
          <!-- 渠道标题 -->
          <div class="flex justify-end">
            <p class="mr-0.36rem mt-0.1rem sub-title-text">渠道•额度</p>
          </div>
          <div class="channel-sub-title-bg ml-0.32rem pt-0.3rem">
            <!-- 今日数据 -->
            <div class="flex justify-between">
              <icon-title :iconUrl="todayDataIcon" :titleText="'今日数据'"></icon-title>
              <data-label-item :labelName="'开机数量'"
                :labelContent="switchedProvinceChannelData.online_terminal_with_commas"
                :labelContentFontFamily="'DIN-Medium'" :unit="'台'" :justifyPosition="'justify-end'"></data-label-item>
            </div>
            <div class="trade-data-bg ml-0.27rem">
              <div class="flex justify-between">
                <data-label-item :labelName="'预交款'" :labelContent="switchedProvinceChannelData.recharge_with_commas"
                  :labelContentFontFamily="'DIN-Medium'"></data-label-item>
                <data-label-item :labelName="'提现'" :labelContent="switchedProvinceChannelData.withdrawal_with_commas"
                  :labelContentFontFamily="'DIN-Medium'"></data-label-item>
              </div>
            </div>
            <!-- 网点交易分类数据 -->
            <div class="flex justify-between items-center h-0.4rem mt-0.12rem">
              <icon-title :iconUrl="siteTradeDataIcon" :titleText="'网点交易分类数据'"></icon-title>
              <data-label-item :labelName="'网点总数'" :labelContent="switchedProvinceChannelData.on_sale_site_with_commas"
                :labelContentFontFamily="'DIN-Medium'" :unit="'个'" :justifyPosition="'justify-end'"></data-label-item>
            </div>
            <div class="flex justify-between mt-0.06rem pl-0.27rem pr-0.27rem">
              <div class="channel-trade-data-bg">
                <div class="flex">
                  <div class="w-1.72rem h-1.44rem flex items-center justify-center">
                    <vertical-data-label-item :labelName="'有交易'"
                      :labelContent="switchedProvinceChannelData.sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#00C5FF'" :unit="'个'"
                      :unitFontColor="'#00C5FF'"></vertical-data-label-item>
                  </div>
                  <div class="mt-0.06rem">
                    <data-label-item class="h-0.36rem" :labelName="'仅电脑票'"
                      :labelContent="switchedProvinceChannelData.only_computer_sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.32rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'" :unitFontColor="'#00C5FF'"></data-label-item>
                    <data-label-item class="h-0.36rem mt-0.05rem" :labelName="'仅即开票'"
                      :labelContent="switchedProvinceChannelData.only_paper_sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.32rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'" :unitFontColor="'#00C5FF'"></data-label-item>
                    <data-label-item class="h-0.36rem mt-0.05rem" :labelName="'电脑票和即开票'"
                      :labelContent="switchedProvinceChannelData.computer_and_paper_sale_site_with_commas"
                      :labelContentFontFamily="'DIN-Medium'" :labelContentFontSize="'0.32rem'"
                      :labelContentFontColor="'#00C5FF'" :unit="'个'" :unitFontColor="'#00C5FF'"></data-label-item>
                  </div>
                </div>
              </div>
              <div class="channel-no-trade-data-bg">
                <div class="h-1.44rem flex items-center justify-center">
                  <vertical-data-label-item :labelName="'无交易'"
                    :labelContent="switchedProvinceChannelData.no_sale_site_with_commas"
                    :labelContentFontFamily="'DIN-Medium'" :labelContentFontColor="'#99ACB7'" :unit="'个'"
                    :unitFontColor="'#99ACB7'"></vertical-data-label-item>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 尾部刷新时间 -->
      <div class="flex justify-end mt-0.02rem">
        <span class="refresh-time mr-0.24rem">刷新时间：{{ refreshTime }}</span>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default { name: "Login" }
</script>
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import dashboardData from '@/config/s1_out.json';
import DataLabelItem from '@/components/DataLabelItem/index.vue';
import VerticalDataLabelItem from '@/components/VerticalDataLabelItem/index.vue';
import NationDataTopLabelItem from '@/components/NationDataTopLabelItem/index.vue';
import NationDataBottomLabelItem from '@/components/NationDataBottomLabelItem/index.vue';
import ChinaMap from './components/ChinaMap/index.vue'
import LocalTime from './components/LocalTime/index.vue'
import { getCurrentTimeApi, getTradeDataApi } from '@/api/dashboard';
import { dayjs } from 'element-plus';
import saleDataIcon from '@/assets/img/dashboard/sale_data_icon.png';
import cashDataIcon from '@/assets/img/dashboard/cash_data_icon.png';
import cancelDataIcon from '@/assets/img/dashboard/cancel_data_icon.png';
import reverseDataIcon from '@/assets/img/dashboard/reverse_data_icon.png';
import todayDataIcon from '@/assets/img/dashboard/today_data_icon.png';
import siteTradeDataIcon from '@/assets/img/dashboard/site_trade_data_icon.png';
import IconTitle from '@/components/IconTitle/index.vue';
import { Vue3Lottie } from 'vue3-lottie'
import leftLottieJSON from '@/config/leftLottieJSON.json'
import rightLottieJSON from '@/config/rightLottieJSON.json'
import SnowBg from './components/SnowBg/index.vue'
import Turntable from '@/views/dashboard/components/Turntable/index.vue';
import { useRoute } from 'vue-router';
import useStore from '@/store';
const route = useRoute();

const chinaMapRef = ref()
const switchedProvincesSales = ref([] as any[]); // 已切换省份销售数据
const provinceList = ref([] as any[])

/* 已切换省份今日总计数据 */
// 电脑票
const switchedProvinceSummaryComputicketsData = ref(dashboardData.data.switched_province_summary_data.computer_ticket);
// 即开票
const switchedProvinceSummaryPaperTicketsData = ref(dashboardData.data.switched_province_summary_data.paper_ticket);
// 渠道支付
const switchedProvinceSummaryChannelData = ref(dashboardData.data.switched_province_summary_data.channel);
/* 全国数据 */
// 电脑票
const nationTodayComputicketsData = ref(dashboardData.data.nation_data.computer_ticket);
// 即开票
const nationTodayPaperTicketsData = ref(dashboardData.data.nation_data.paper_ticket);
// 渠道支付
const nationTodayChannelData = ref(dashboardData.data.nation_data.channel);
/* 切换省今日数据 */
const switchedProvinceName = ref(dashboardData.data.switched_province_data.filter(
  (item: any) => item.last_switched
)[0].province_name); // 切换省名称
// 电脑票
const switchedProvinceComputicketsData = ref(dashboardData.data.switched_province_data.filter(
  (item: any) => item.last_switched
)[0].computer_ticket);
// 即开票
const switchedProvincePaperTicketsData = ref(dashboardData.data.switched_province_data.filter(
  (item: any) => item.last_switched
)[0].paper_ticket);
// 渠道支付
const switchedProvinceChannelData = ref(dashboardData.data.switched_province_data.filter(
  (item: any) => item.last_switched
)[0].channel);

// 已切换省份数量
const switchedProvinceNum = ref(0);
const refreshTime = ref('00:00:00'); // 刷新时间

const getTradeData = () => {
  getTradeDataApi(route.params.provinceCode).then(({ data }) => {
    switchedProvinceSummaryComputicketsData.value = data.switched_province_summary_data.computer_ticket;
    switchedProvinceSummaryPaperTicketsData.value = data.switched_province_summary_data.paper_ticket;
    switchedProvinceSummaryChannelData.value = data.switched_province_summary_data.channel;

    nationTodayComputicketsData.value = data.nation_data.computer_ticket;
    nationTodayPaperTicketsData.value = data.nation_data.paper_ticket;
    nationTodayChannelData.value = data.nation_data.channel;
    provinceList.value = data.switched_province_data;
    switchedProvincesSales.value = data.switched_provinces_sales || []; // 已切换省份销售数据
    switchedProvinceNum.value = data.switched_provinces_sales?.length;
    refreshTime.value = dayjs(data.update_time).format('HH:mm:ss');
    // 根据provinceList的长度来判断是否显示切换省份按钮
    if (!selectedProvinceFlag.value && provinceList.value.length > 1) {
      // 如果有多个省份数据，则显示切换省份按钮
      currentIssueDataProvinceName.value = '全国'; // 默认显示全国数据
    }
    if (provinceList.value.length == 1) {
      // 如果只有一个省份数据，则不显示切换省份按钮
      currentIssueDataProvinceName.value = provinceList.value[0].province_name;
    }
    if (currentIssueDataProvinceName.value == '全国') {
      // 如果当前显示的是全国数据，则更新全国当期数据
      setCurrentIssueData(switchedProvinceSummaryComputicketsData.value);
      const lastSwitchedProvinceData = data.switched_province_data.filter((item: any) => item.last_switched)[0];
      switchedProvinceName.value = lastSwitchedProvinceData.province_name;
      switchedProvinceComputicketsData.value = lastSwitchedProvinceData.computer_ticket;
      switchedProvincePaperTicketsData.value = lastSwitchedProvinceData.paper_ticket;
      switchedProvinceChannelData.value = lastSwitchedProvinceData.channel;
    } else {
      // 如果当前显示的是省份数据，则更新当前省份的当期数据
      const currentProvinceData = data.switched_province_data.find((item: any) => item.province_name === currentIssueDataProvinceName.value);
      if (currentProvinceData) {
        setCurrentIssueData(currentProvinceData.computer_ticket);
        switchedProvinceName.value = currentProvinceData.province_name;
        switchedProvinceComputicketsData.value = currentProvinceData.computer_ticket;
        switchedProvincePaperTicketsData.value = currentProvinceData.paper_ticket;
        switchedProvinceChannelData.value = currentProvinceData.channel;
      }
    }
  }).catch((error: any) => {
    console.error('请求错误:', error);
  });
};
const selectedProvinceFlag = ref(false); // 是否选中省份
const selectedProvince = (province: any) => {
  selectedProvinceFlag.value = true; // 设置选中省份标志为true
  // 选中省份时，更新地图和数据
  currentIssueDataProvinceName.value = province.province_name;

  const provinceData = provinceList.value.find((item: any) => item.province_code === province.province_code);
  setCurrentIssueData(provinceData.computer_ticket);

  switchedProvinceName.value = provinceData.province_name;
  switchedProvinceComputicketsData.value = provinceData.computer_ticket;
  switchedProvincePaperTicketsData.value = provinceData.paper_ticket;
  switchedProvinceChannelData.value = provinceData.channel;
};
const clearMap = () => {
  if (!chinaMapRef.value) return
  chinaMapRef.value.clearCurrentProvince()
  const provinceDetail = provinceList.value.filter((item: any) => item.last_switched)[0]
  switchedProvinceName.value = provinceDetail.province_name;
  switchedProvinceComputicketsData.value = provinceDetail.computer_ticket;
  switchedProvincePaperTicketsData.value = provinceDetail.paper_ticket;
  switchedProvinceChannelData.value = provinceDetail.channel;
}

const currentIssueDataProvinceName = ref('全国'); // 当前显示的省份名称
const currentIssueData = ref({ ssq: { sale_amount: 0, issue: 0 }, qlc: { sale_amount: 0, issue: 0 }, sd: { sale_amount: 0, issue: 0 }, kl8: { sale_amount: 0, issue: 0 } } as any); // 全国当期数据
// 点击切换按钮，切换到全国当期数据，按钮消失
const switchToNationData = () => {
  currentIssueDataProvinceName.value = '全国';
  clearMap();
  setCurrentIssueData(switchedProvinceSummaryComputicketsData.value);
};
// 设置当期数据
const setCurrentIssueData = (paramData: any) => {
  currentIssueData.value.ssq.sale_amount = paramData.ssq.issue.data.sale_amount_with_commas;
  currentIssueData.value.ssq.issue = paramData.ssq.issue.issue;
  currentIssueData.value.qlc.sale_amount = paramData.qlc.issue.data.sale_amount_with_commas;
  currentIssueData.value.qlc.issue = paramData.qlc.issue.issue;
  currentIssueData.value.sd.sale_amount = paramData.sd.issue.data.sale_amount_with_commas;
  currentIssueData.value.sd.issue = paramData.sd.issue.issue;
  currentIssueData.value.kl8.sale_amount = paramData.kl8.issue.data.sale_amount_with_commas;
  currentIssueData.value.kl8.issue = paramData.kl8.issue.issue;
}

const timer = ref();
timer.value = setInterval(() => {
  getTradeData();

  // nationTodayComputicketsData.value.kl8.issue.data.sale_amount += 34567;
  // nationTodayComputicketsData.value.kl8.issue.data.cash_amount += 456.3;
  // nationTodayPaperTicketsData.value.cash_amount += 12345;
  // console.log(nationTodayComputicketsData.value);
}, 5000)
onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value); // 销毁定时器
    timer.value = null; // 清除定时器
  }
  if (refreshTimer.value) {
    clearInterval(refreshTimer.value); // 销毁定时器
    refreshTimer.value = null; // 清除定时器
  }
  window.removeEventListener('resize', setLottieSize); // 移除监听事件
})

const lottieWidth = ref(210);
const lottieHeight = ref(24);
const setLottieSize = () => {
  // 获取 html 根元素
  const docEl = document.documentElement;
  // 设计稿宽度，可以根据需求修改
  const designHeight = 1800;
  const designWidth = 3200;
  // 将窗口宽度除以设计稿宽度，乘以100得到 rem 值
  // 宽高比大于32:18时，计算rem
  if (window.innerWidth / window.innerHeight > 32 / 18) {
    const rem = (docEl.clientHeight / designHeight) * 100;
    lottieWidth.value = rem * 2.1; // 根据屏幕宽度设置
    lottieHeight.value = rem * 0.24; // 根据屏幕高度设置
  } else {
    // 宽高比小于等于32:18时，使用窗口宽度计算rem
    const rem = (docEl.clientWidth / designWidth) * 100;
    lottieWidth.value = rem * 2.1; // 根据屏幕宽度设置
    lottieHeight.value = rem * 0.24; // 根据屏幕高度设置
  }
}

/**
 * 设置每日定时任务
 * @param {*} hour 小时
 * @param {*} minute 分钟
 */
const { dateTimeStore } = useStore();
const setScheduledTask = (hour: number, minute: number) => {
  let taskTime = new Date();
  taskTime.setHours(hour);
  taskTime.setMinutes(minute);
  let timeDiff = taskTime.getTime() - dateTimeStore.serverTime; // 获取时间差
  if (timeDiff > 0 && timeDiff < 60 * 60 * 1000) { // 如果时间差在1小时内，直接执行任务
    // 定时刷新一次页面
    setTimeout(() => {
      doTask();
    }, timeDiff);
  }
}
const doTask = () => {
  location.reload();
}
const refreshTimer = ref(); // 页面刷新定时器ID
refreshTimer.value = setInterval(() => {
  // 每天定时刷新页面
  setScheduledTask(2, 0);
}, 30 * 1000); // 每小时获取一次服务器时间

onMounted(() => {
  // 获取数据
  getTradeData();
  // 设置lottie动画
  setLottieSize();
  // 监听 resize 事件
  window.addEventListener('resize', setLottieSize);
  console.log(dayjs(new Date().getTime()).format('YYYY-MM-DD HH:mm:ss'));
});
</script>

<style lang="scss" scoped>
.body_container {
  width: 32rem;
  height: 18rem;
  margin: 0 auto;
}

.bg_container {
  width: 100%;
  height: 100%;
  background: url(../../assets/img/dashboard/dashboard_bg.png) no-repeat center center;
  background-size: 100% 100%;
  position: relative;
  z-index: 1;
}

.navbar-bg {
  height: 1.36rem;
  background: url(../../assets/img/dashboard/navbar_bg.png) no-repeat center center;
  background-size: 100% 100%;
}

.switched-province-num {
  height: 0.64rem;
  font-size: 0.4rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Bold;
  font-weight: Bold;
  text-align: left;
  color: #66ffff;
  line-height: 0.64rem;
}

.navbar-time {
  height: 0.4rem;
  font-size: 0.44rem;
  font-family: DIN, DIN-Bold;
  font-weight: Bold;
  text-align: right;
  color: #66ffff;
  line-height: 0.4rem;
}

.navbar-date {
  height: 0.35rem;
  font-size: 0.24rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Regular;
  font-weight: Regular;
  text-align: left;
  color: #66ffff;
  line-height: 0.35rem;
}

//全国数据
.nation-data {
  position: relative;
  z-index: 3;
  width: 14.64rem;

  .nation-data-title {
    height: 0.55rem;
    font-size: 0.38rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Bold;
    font-weight: Bold;
    text-align: center;
    color: #ffffff;
    line-height: 0.55rem;
  }

  .nation-kl8-data-bg {
    width: 3.9rem;
    height: 1.24rem;
    background: url(../../assets/img/dashboard/nation_kl8_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .nation-map {
    width: 14.16rem;
    height: 9.7rem;
  }

  .switch-button {
    width: 0.71rem;
    height: 0.48rem;
    background: url(../../assets/img/dashboard/switch_button.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .current-issue-data {
    height: 0.54rem;
    font-size: 0.46rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Bold;
    font-weight: Bold;
    text-align: center;
    color: #ffffff;
    line-height: 0.54rem;
  }

  .issue-data-logo-base {
    width: 2.2rem;
    height: 1.51rem;
    background: url(../../assets/img/dashboard/nation_data_logo_base.webp) no-repeat center center;
    background-size: 100% 100%;
    margin: 0 auto;
  }

  .issue-data-logo-ssq {
    width: 0.94rem;
    height: 0.94rem;
    background: url(../../assets/img/dashboard/nation_data_logo_ssq.png) no-repeat center center;
    background-size: 100% 100%;
    margin: 0 auto;
  }

  .issue-data-logo-qlc {
    width: 0.94rem;
    height: 0.94rem;
    background: url(../../assets/img/dashboard/nation_data_logo_qlc.png) no-repeat center center;
    background-size: 100% 100%;
    margin: 0 auto;
  }

  .issue-data-logo-sd {
    width: 0.94rem;
    height: 0.94rem;
    background: url(../../assets/img/dashboard/nation_data_logo_sd.png) no-repeat center center;
    background-size: 100% 100%;
    margin: 0 auto;
  }

  .issue-data-logo-kl8 {
    width: 0.94rem;
    height: 0.94rem;
    background: url(../../assets/img/dashboard/nation_data_logo_kl8.png) no-repeat center center;
    background-size: 100% 100%;
    margin: 0 auto;
  }
}

.bottom-center {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
}

// 切换省汇总数据
.switched-province-summary-data-bg {
  position: relative;
  z-index: 3;
  height: 16.16rem;
  width: 8.44rem;
  background: url(../../assets/img/dashboard/province_summary_data_bg.png) no-repeat center center;
  background-size: 100% 100%;

  .sub-title-text {
    height: 0.48rem;
    font-size: 0.38rem;
    font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.48rem;
  }

  .computickets-sub-title-bg {
    height: 7.24rem;
    width: 7.72rem;
    background: url(../../assets/img/dashboard/province_summary_computickets_title_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .papertickets-sub-title-bg {
    height: 2.7rem;
    width: 7.72rem;
    background: url(../../assets/img/dashboard/province_summary_papertickets_title_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .channel-sub-title-bg {
    height: 3.57rem;
    width: 7.72rem;
    background: url(../../assets/img/dashboard/province_summary_channel_title_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .title {
    height: 0.65rem;
    font-size: 0.5rem;
    font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
    font-weight: Regular;
    text-align: left;
    color: #00B9FF;
    line-height: 0.65rem;
  }

  .computickets-title {
    // width: 1.16rem;
    height: 0.54rem;
    // background: linear-gradient(180deg,#ffffff 46%, #b6b3b3 74%);
    font-size: 0.42rem;
    font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.54rem;
  }

  .trade-data-bg {
    width: 7.18rem;
    height: 0.6rem;
    background: url(../../assets/img/dashboard/trade_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .trade-data-bg-title {
    position: absolute;
    top: -0.2rem;
    left: 0.24rem;
    // width: 3.1rem;
    height: 0.37rem;
    font-size: 0.26rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.37rem;
  }

  .cash-reverse-data-bg {
    width: 3.74rem;
    height: 1.48rem;
    background: url(../../assets/img/dashboard/cash_reverse_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .data-divider {
    width: 3.26rem;
    height: 0.01rem;
    border: 0.01rem solid;
    border-image: linear-gradient(135deg, rgba(200, 200, 200, 0.20), rgba(72, 255, 253, 0.50) 51%, rgba(72, 255, 253, 0.20)) 1 1;
  }

  .vertical-trade-data-bg {
    width: 1.72rem;
    height: 0.98rem;
    background: url(../../assets/img/dashboard/vertical_trade_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .vertical-trade-data-bg-title {
    position: absolute;
    top: -0.2rem;
    left: 0.32rem;
    // width: 3.1rem;
    height: 0.37rem;
    font-size: 0.26rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.37rem;
  }

  .channel-trade-data-bg {
    width: 5.36rem;
    height: 1.44rem;
    background: url(../../assets/img/dashboard/channel_trade_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .channel-no-trade-data-bg {
    width: 1.72rem;
    height: 1.44rem;
    background: url(../../assets/img/dashboard/channel_no_trade_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }
}

// 切换省数据
.switched-province-data-bg {
  position: relative;
  z-index: 3;
  height: 16.16rem;
  width: 8.44rem;
  background: url(../../assets/img/dashboard/province_data_bg.png) no-repeat center center;
  background-size: 100% 100%;

  .sub-title-text {
    height: 0.48rem;
    font-size: 0.38rem;
    font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.48rem;
  }

  .computickets-sub-title-bg {
    height: 7.24rem;
    width: 7.72rem;
    background: url(../../assets/img/dashboard/province_computickets_title_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .papertickets-sub-title-bg {
    height: 2.7rem;
    width: 7.72rem;
    background: url(../../assets/img/dashboard/province_papertickets_title_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .channel-sub-title-bg {
    height: 3.57rem;
    width: 7.72rem;
    background: url(../../assets/img/dashboard/province_channel_title_bg.png) no-repeat center center;
    background-size: 100% 100%;
  }

  .title {
    height: 0.65rem;
    font-size: 0.5rem;
    font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
    font-weight: Regular;
    text-align: left;
    color: #20F000;
    line-height: 0.65rem;
  }

  .computickets-title {
    // width: 1.16rem;
    height: 0.54rem;
    // background: linear-gradient(180deg,#ffffff 46%, #b6b3b3 74%);
    font-size: 0.42rem;
    font-family: YouSheBiaoTiHei, YouSheBiaoTiHei-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.54rem;
  }

  .trade-data-bg {
    width: 7.18rem;
    height: 0.6rem;
    background: url(../../assets/img/dashboard/trade_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .trade-data-bg-title {
    position: absolute;
    top: -0.2rem;
    left: 0.24rem;
    // width: 3.1rem;
    height: 0.37rem;
    font-size: 0.26rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.37rem;
  }

  .cash-reverse-data-bg {
    width: 3.74rem;
    height: 1.48rem;
    background: url(../../assets/img/dashboard/cash_reverse_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .data-divider {
    width: 3.26rem;
    height: 0.01rem;
    border: 0.01rem solid;
    border-image: linear-gradient(135deg, rgba(200, 200, 200, 0.20), rgba(72, 255, 253, 0.50) 51%, rgba(72, 255, 253, 0.20)) 1 1;
  }

  .vertical-trade-data-bg {
    width: 1.72rem;
    height: 0.98rem;
    background: url(../../assets/img/dashboard/vertical_trade_data_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .vertical-trade-data-bg-title {
    position: absolute;
    top: -0.2rem;
    left: 0.32rem;
    // width: 3.1rem;
    height: 0.37rem;
    font-size: 0.26rem;
    font-family: Source Han Sans SC, Source Han Sans SC-Regular;
    font-weight: Regular;
    text-align: left;
    color: #ffffff;
    line-height: 0.37rem;
  }

  .channel-trade-data-bg {
    width: 5.36rem;
    height: 1.44rem;
    background: url(../../assets/img/dashboard/channel_trade_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }

  .channel-no-trade-data-bg {
    width: 1.72rem;
    height: 1.44rem;
    background: url(../../assets/img/dashboard/channel_no_trade_bg.png) no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    display: inline-block;
    /* 确保容器大小适应图片 */
  }
}

.refresh-time {
  height: 0.35rem;
  font-size: 0.24rem;
  font-family: Source Han Sans SC, Source Han Sans SC-Regular;
  font-weight: Regular;
  text-align: left;
  color: #66ffff;
  line-height: 0.35rem;
}

.pulse {
  animation: pulse 2s infinite ease-in-out;
  transform: scale(1);
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.2);
  }

  /* 放大更多 */
  100% {
    transform: scale(1);
  }
}

.switched-province-title {
  width: 1.38rem;
  height: 0.8rem;
  position: absolute;
  right: 0;
  top: -0.1rem;
}
</style>