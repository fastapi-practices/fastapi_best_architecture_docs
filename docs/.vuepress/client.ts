// @ts-ignore
import { defineClientConfig } from 'vuepress/client'
// @ts-ignore
import Swiper from 'vuepress-theme-plume/features/Swiper.vue'
// @ts-ignore
import RepoCard from 'vuepress-theme-plume/features/RepoCard.vue'

import Layout from './layouts/Layout.vue'
import GitEmoji from "./components/GitEmoji.vue";
import FbaSkillInstall from "./components/FbaSkillInstall.vue";
import HeroLicense from './components/HeroLicense.vue';
import HeroTitleParticles from './components/HeroTitleParticles.vue';
import HomeSponsor from './components/HomeSponsor.vue';
import PluginMarketplace from "./components/PluginMarketplace.vue";
import Pricing from "./components/Pricing.vue";
import PrivacyPolicy from "./components/PrivacyPolicy.vue";
import ProjectStats from './components/ProjectStats.vue';
import SponsorLayoutFloat from './components/SponsorLayoutFloat.vue';
import SponsorPage from './components/SponsorPage.vue';
import AutoLocaleRedirect from './components/AutoLocaleRedirect.vue';
import SponsorSwiper from './components/SponsorSwiper.vue';
import Testimonials from './components/Testimonials.vue';
import Users from './components/Users.vue';
// import AiNeuralBadge from './components/AiNeuralBadge.vue';

// @ts-ignore
import './styles/custom.css'

export default defineClientConfig({
    enhance({ app }) {
        app.component('RepoCard', RepoCard)
        app.component('FbaSkillInstall', FbaSkillInstall)
        app.component('GitEmoji', GitEmoji)
        app.component('HomeSponsor', HomeSponsor)
        app.component('PluginMarketplace', PluginMarketplace)
        app.component('Pricing', Pricing)
        app.component('PrivacyPolicy', PrivacyPolicy)
        app.component('ProjectStats', ProjectStats)
        app.component('SponsorPage', SponsorPage)
        app.component('SponsorSwiper', SponsorSwiper)
        app.component('Swiper', Swiper)
        app.component('Testimonials', Testimonials)
        app.component('Users', Users)
    },
    layouts: {
        Layout,
        //NotFound: () => h(NotFound, null, {
        //    'layout-top': () => h(BannerTop),
        //}),
    },
    rootComponents: [
        AutoLocaleRedirect,
        HeroLicense,
        HeroTitleParticles,
        // AiNeuralBadge,
        SponsorLayoutFloat,
    ],
})
