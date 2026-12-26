<script setup lang="ts">
import { toolkit } from '../content/toolkit'
import { useActions } from '../composables/useActions'
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
const { requestDownload } = useActions()
const { labels } = useLocale()
</script>
<template>
  <template v-if="mobile"
    ><section class="toolkit-section" id="mobile-setup" aria-labelledby="mobile-toolkit-title">
      <img
        class="toolkit-glow"
        src="/assets/figma-update/toolkit-glow.svg?v=5229-6077"
        alt=""
        width="1686"
        height="1404"
      />
      <h2 class="toolkit-title" id="mobile-toolkit-title"
        ><span>{{ labels.quickSetup }}</span
        ><span>{{ labels.kit }}</span></h2
      >
      <span class="toolkit-icon" aria-hidden="true">
        <img
          src="/assets/figma-update/toolkit-box-spine.svg"
          alt=""
          style="left: 57px; top: 57px"
        />
        <img
          src="/assets/figma-update/toolkit-box-outline.svg"
          alt=""
          style="left: 12px; top: 7.01px"
        />
        <img
          src="/assets/figma-update/toolkit-box-fold.svg"
          alt=""
          style="left: 13.45px; top: 32px"
        />
        <img
          src="/assets/figma-update/toolkit-box-top.svg"
          alt=""
          style="left: 34.5px; top: 18.35px"
        />
        <img
          src="/assets/figma-update/toolkit-box-arrow-stem.svg"
          alt=""
          style="left: 96px; top: 61.41px"
        />
        <img
          src="/assets/figma-update/toolkit-box-arrow-tip.svg"
          alt=""
          style="left: 84.25px; top: 77.08px"
        />
        <img
          src="/assets/figma-update/toolkit-box-arrow-rule.svg"
          alt=""
          style="left: 82.29px; top: 96.66px"
        />
      </span>
      <p class="toolkit-copy"
        ><span>{{ labels.upload }}</span
        ><span>{{ labels.build }}</span></p
      >
      <div class="toolkit-actions">
        <span class="magnetic-button-area"
          ><button
            class="magnetic-button pointer-glow toolkit-download"
            type="button"
            data-action="download"
            @click="requestDownload(toolkit.id)"
            :data-resource="toolkit.id"
          >
            <span>{{ labels.download }}</span><span class="magnetic-button-icon"
              ><img
                src="/assets/figma-update/toolkit-arrow-download.svg"
                alt=""
                width="24"
                height="24"
            /></span> </button
        ></span>
        <p class="toolkit-release"
          ><span>{{ toolkit.version }}</span
          ><span>{{ toolkit.date }}</span></p
        >
      </div>
    </section></template
  >
  <template v-else
    ><section
      class="node"
      id="n5130-34164"
      style="left: 0px; top: 3222px; width: 1920px; height: 800px"
      aria-labelledby="n5130-34194"
      ><div class="node toolkit-section" id="n5130-34165" style="left: 0; top: 0; width: 100%">
        <img
          class="toolkit-glow"
          src="/assets/figma-update/toolkit-glow.svg?v=5229-6077"
          alt=""
          width="1686"
          height="1404"
        />
        <h2 class="toolkit-title" id="n5130-34194"
          ><span>{{ labels.quickSetup }}</span
          ><span>{{ labels.kit }}</span></h2
        >
        <span class="toolkit-icon" aria-hidden="true">
          <img
            src="/assets/figma-update/toolkit-box-spine.svg"
            alt=""
            style="left: 57px; top: 57px"
          />
          <img
            src="/assets/figma-update/toolkit-box-outline.svg"
            alt=""
            style="left: 12px; top: 7.01px"
          />
          <img
            src="/assets/figma-update/toolkit-box-fold.svg"
            alt=""
            style="left: 13.45px; top: 32px"
          />
          <img
            src="/assets/figma-update/toolkit-box-top.svg"
            alt=""
            style="left: 34.5px; top: 18.35px"
          />
          <img
            src="/assets/figma-update/toolkit-box-arrow-stem.svg"
            alt=""
            style="left: 96px; top: 61.41px"
          />
          <img
            src="/assets/figma-update/toolkit-box-arrow-tip.svg"
            alt=""
            style="left: 84.25px; top: 77.08px"
          />
          <img
            src="/assets/figma-update/toolkit-box-arrow-rule.svg"
            alt=""
            style="left: 82.29px; top: 96.66px"
          />
        </span>
        <p class="toolkit-copy"
          ><span>{{ labels.upload }}</span
          ><span>{{ labels.build }}</span></p
        >
        <div class="toolkit-actions">
          <span class="magnetic-button-area"
            ><button
              class="magnetic-button pointer-glow toolkit-download"
              id="n5134-34326"
              type="button"
              data-action="download"
              @click="requestDownload(toolkit.id)"
              :data-resource="toolkit.id"
            >
              <span>{{ labels.download }}</span><span class="magnetic-button-icon"
                ><img
                  src="/assets/figma-update/toolkit-arrow-download.svg"
                  alt=""
                  width="24"
                  height="24"
              /></span> </button
          ></span>
          <p class="toolkit-release"
            ><span>{{ toolkit.version }}</span
            ><span>{{ toolkit.date }}</span></p
          >
        </div>
      </div></section
    ></template
  >
</template>
