<template>
  <div class="brand-header">
    <span>{{ t('sponsorUi.exclusiveShort') }}</span>
  </div>
  <div class="brand-container">
    <div class="sidebar-brand">
      <div class="brand" :style="{ aspectRatio: exclusiveRatio }" @click="openSponsorLink(homeSponsor.href)">
        <SponsorMedia v-if="shouldShowSponsor(homeSponsor)" :src="homeSponsor.link" :alt="homeSponsor.alt"
          :ink="homeSponsor.ink" />
        <span v-else class="brand-text">{{ t('sponsorUi.becomeSponsor') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { homeSponsor, openSponsorLink, shouldShowSponsor, getBoothAspectRatioCss } from "../data/sponsors";
import { useI18n } from "../composables/useI18n";
import SponsorMedia from "./SponsorMedia.vue";

const { t } = useI18n();

// 独家展位素材比例为 7:3
const exclusiveRatio = getBoothAspectRatioCss("exclusive");
</script>

<style scoped>
.brand-header {
  text-align: left;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.brand-container {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sidebar-brand {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.brand {
  background-color: var(--vp-c-bg-safe);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 独家展位素材为 7:3 横版图，比例由 boothAspectRatio 统一控制，
     保证在左侧边栏与右侧栏中展示一致 */
  overflow: hidden;
}

.brand:hover {
  outline: 1px solid var(--vp-c-brand);
  outline-offset: -1px;
}

.brand-text {
  color: var(--vp-c-text-3);
  font-size: 13px;
}

@media (max-width: 576px) {
  .brand {
    /* 移动端同样保持 7:3 比例，避免图片被裁切或留白 */
    max-width: 420px;
    margin: 0 auto;
  }
}
</style>
