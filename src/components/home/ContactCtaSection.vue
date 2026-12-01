<script setup lang="ts">
import { Check, Clock, Copy, Globe, Mail } from 'lucide-vue-next';
import kukuAvatarImg from '@/assets/images/kuku-avatar-q.jpg';
import ScrollRevealSection from '@/components/shared/ScrollRevealSection.vue';
import { useClipboardCopy } from '@/composables/useClipboardCopy';
import { CONTACT_PROFILE } from '@/data/resumeData';

const { hasCopied, copyErrorMessage, copyTextToClipboard } = useClipboardCopy();

const handleCopyEmail = async (): Promise<void> => {
  await copyTextToClipboard(CONTACT_PROFILE.email);
};
</script>

<template>
  <section
    id="contact"
    aria-labelledby="contact-heading"
    class="py-16 sm:py-20"
  >
    <div class="editorial-container">
      <ScrollRevealSection>
        <div
          class="clay-surface overflow-hidden rounded-3xl border border-hairline"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <!-- Left 7 cols: Avatar + Immediate CTA -->
            <div class="p-7 sm:p-10 lg:col-span-7">
              <div class="flex items-center gap-4">
                <img
                  :src="kukuAvatarImg"
                  alt="Kuku Q 版頭像"
                  width="60"
                  height="60"
                  loading="lazy"
                  class="h-15 w-15 rounded-full border-2 border-accent/40 bg-white object-cover"
                />
                <div>
                  <p class="font-mono text-xs uppercase tracking-widest text-accent">
                    NEXT STEP · LET'S CONNECT
                  </p>
                  <h2 id="contact-heading" class="text-2xl font-bold text-ink sm:text-3xl">
                    歡迎預約面談與合作交流
                  </h2>
                </div>
              </div>

              <p class="mt-4 max-w-lg text-sm leading-relaxed text-ink-secondary">
                若您的團隊需要具備 0→1 獨立交付、跨端風險控管與 AI 高效開發的前端戰力，歡迎直接透過 Email 與我聯繫。
              </p>

              <div class="mt-6 flex flex-wrap items-center gap-3">
                <a
                  :href="`mailto:${CONTACT_PROFILE.email}?subject=面談邀請｜Kuku 前端工程師`"
                  class="clay-btn-accent inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-on-accent"
                >
                  <Mail class="h-4 w-4" aria-hidden="true" />
                  <span>寄送面談邀請信</span>
                </a>

                <button
                  type="button"
                  class="clay-pill inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-hairline px-5 text-sm font-medium text-ink hover:border-hairline-strong cursor-pointer"
                  data-testid="contact-copy-email"
                  @click="handleCopyEmail"
                >
                  <Check v-if="hasCopied" class="h-4 w-4 text-jade" aria-hidden="true" />
                  <Copy v-else class="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  <span>{{ hasCopied ? '已複製 Email' : '一鍵複製 Email' }}</span>
                </button>
              </div>

              <p
                v-if="copyErrorMessage"
                class="mt-2.5 text-xs text-accent"
                role="status"
                aria-live="polite"
              >
                {{ copyErrorMessage }}
              </p>
            </div>

            <!-- Right 5 cols: Privacy-First Contact Details (Email + Hours + Remote) -->
            <div class="flex flex-col justify-center border-t border-hairline bg-subtle/60 p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
              <dl class="space-y-5 text-sm">
                <div class="flex items-start gap-3">
                  <Mail class="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      EMAIL
                    </dt>
                    <dd class="font-semibold text-ink">
                      <a
                        :href="`mailto:${CONTACT_PROFILE.email}`"
                        class="hover:text-accent hover:underline"
                      >
                        {{ CONTACT_PROFILE.email }}
                      </a>
                    </dd>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Clock class="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      CONTACT HOURS
                    </dt>
                    <dd class="text-ink-secondary">
                      {{ CONTACT_PROFILE.contactHours }}
                    </dd>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <Globe class="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      COLLABORATION
                    </dt>
                    <dd class="text-ink-secondary">
                      {{ CONTACT_PROFILE.remotePreference }}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </ScrollRevealSection>
    </div>
  </section>
</template>
