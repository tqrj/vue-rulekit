<template>
    <div class="settings-menu">
        <div class="menu-card">
            <!-- 联系我们 -->
            <div class="menu-item" @click="handleContact">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/kefu.png" class="kefu-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">联系我们</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>

            <!-- 帮助中心 -->
            <div class="menu-item" @click="handleHelp">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/help.png" class="help-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">帮助中心</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>

            <!-- 充值提现 -->
            <div class="menu-item" @click="handleRecharge">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/recharge.png" class="recharge-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">充值提现</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>

            <!-- 交流社群 -->
            <div class="menu-item" @click="handleCommunity">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/group.png" class="group-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">交流社群</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>

            <!-- 技术支持 -->
            <div class="menu-item" @click="handleSupport">
                <div class="menu-icon ">
                    <div class="icon-bg">
                        <img src="@/assets/images/support.png" class="support-icon" alt="">
                    </div>
                </div>
                <div class="menu-text">技术支持</div>
                <van-icon name="arrow" class="menu-arrow" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
    contact: []
    help: []
    recharge: []
    community: []
    support: []
}>()

const handleContact = () => {
    emit('contact')
}

const handleHelp = () => {
    emit('help')
}

const handleRecharge = () => {
    emit('recharge')
}

const handleCommunity = () => {
    emit('community')
}

const handleSupport = () => {
    emit('support')
}
</script>

<style lang="less" scoped>
.settings-menu {
    padding: 0 .4rem;
    margin-bottom: .51rem;
}

.menu-card {
    background: #FFFFFF;
    border-radius: .37rem;
    box-shadow: 0px 1px .32rem 0px rgba(236, 69, 195, 0.21);
    overflow: hidden;
}

.menu-item {
    display: flex;
    align-items: center;
    padding: .4rem .59rem;
    cursor: pointer;
    transition: background-color 0.2s ease;
}

.menu-icon {
    width: .96rem;
    height: .96rem;
    margin-right: .27rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.kefu-icon {
    width: .35rem;
    height: .37rem;
}

.help-icon {
    width: .29rem;
    height: .4rem;
}

.recharge-icon {
    width: .43rem;
    height: .35rem;
}

.support-icon {
    width: .35rem;
    height: .35rem;
}
.group-icon{
    width: .43rem;
    height: .35rem;
}

.icon-bg {
    width: .64rem;
    height: .64rem;
    background: #FDE2F0;
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}



.menu-text {
    flex: 1;
    font-family: 'PingFang', 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: .37rem;
    color: #33384B;
}

.menu-arrow {
    font-size: .28rem;
    color: #999999;
}
</style>
