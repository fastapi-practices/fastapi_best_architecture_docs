import { ThemeSidebarMulti, ThemeSidebarItem } from "vuepress-theme-plume";

/**
 * English sidebar notes (Plume multi-locale):
 *
 * 1. Object keys are matched as:
 *      routePath.startsWith(routeLocale + removeLeadingSlash(key))
 *    With routeLocale `/en/`, key must be `/backend/` (NOT `/en/backend/`),
 *    otherwise it becomes `/en/en/backend/` and never matches → empty sidebar.
 *
 * 2. Resolved item links use the key/prefix as base and do NOT auto-prepend
 *    routeLocale. Relative `prefix: 'summary/'` would produce `/backend/...`
 *    (Chinese paths). Use absolute prefixes under `/en/...` for links.
 *
 * 3. Sidebars are split per collection so that they can be reused by the
 *    `doc` collections config (used by llms.txt to build the table of contents).
 */
export const enBackendSidebar: ThemeSidebarItem[] = [
    {
        text: 'Introduction',
        collapsed: false,
        prefix: '/en/backend/summary/',
        items: [
            { text: 'Overview', link: 'intro' },
            { text: 'Why Choose Us?', link: 'why' },
            { text: 'Quick Start', link: 'quick-start' },
            { text: 'Slim Edition', link: 'slim' },
            { text: 'Architecture Overview', link: '/en/architecture' },
            {
                text: 'Development Environment',
                prefix: '/en/backend/ide/',
                items: [
                    { text: 'Visual Studio Code', link: 'vscode' },
                ]
            },
        ]
    },
    {
        text: 'Core Development',
        collapsed: false,
        prefix: '/en/backend/reference/',
        items: [
            { text: 'Model', link: 'model' },
            { text: 'Schema', link: 'schema' },
            { text: 'Router', link: 'router' },
            { text: 'Service', link: 'service' },
            { text: 'CRUD', link: 'CRUD' },
            { text: 'Pagination', link: 'pagination' },
            { text: 'API Response', link: 'response' },
        ]
    },
    {
        text: 'Infrastructure',
        collapsed: false,
        prefix: '/en/backend/reference/',
        items: [
            { text: 'Database', link: 'db' },
            { text: 'Primary Key', link: 'pk' },
            { text: 'Transaction', link: 'transaction' },
            { text: 'Cache', link: 'cache' },
            { text: 'Timezone', link: 'timezone' },
            { text: 'i18n', link: 'i18n' },
            { text: 'Rate Limit', link: 'limit' },
        ]
    },
    {
        text: 'Security',
        collapsed: false,
        prefix: '/en/backend/reference/',
        items: [
            { text: 'JWT', link: 'jwt' },
            { text: 'RBAC', link: 'RBAC' },
            { text: 'CORS', link: 'CORS' },
            { text: 'OAuth 2.0', link: 'oauth2' },
            { text: 'SSO', link: 'sso' },
        ]
    },
    {
        text: 'Advanced Capabilities',
        collapsed: false,
        prefix: '/en/backend/reference/',
        items: [
            { text: 'Data Permission', link: 'data-permission' },
            { text: 'Multi-tenancy', link: 'tenant' },
        ]
    },
    {
        text: 'Extensions & Integrations',
        collapsed: false,
        prefix: '/en/backend/reference/',
        items: [
            { text: 'Celery', link: 'celery' },
            { text: 'SocketIo', link: 'socketio' },
        ]
    },
    {
        text: 'Configuration & Tools',
        collapsed: false,
        prefix: '/en/backend/reference/',
        items: [
            { text: 'Configuration', link: 'conf' },
            { text: 'Backend CLI', link: 'cli' },
            { text: 'Project CLI', link: '/en/cli' },
        ]
    },
    {
        text: 'Deployment',
        collapsed: false,
        prefix: '/en/backend/deploy/',
        items: [
            { text: 'Docker', link: 'Docker' },
            { text: 'Legacy', link: 'legacy' },
        ]
    },
];

export const enPluginSidebar: ThemeSidebarItem[] = [
    {
        text: 'Introduction',
        collapsed: false,
        prefix: '/en/plugin/',
        items: [
            { text: 'Preface', link: 'before' },
        ]
    },
    {
        text: 'Reference',
        collapsed: false,
        prefix: '/en/plugin/',
        items: [
            { text: 'Plugin Development', link: 'dev' },
            { text: 'Plugin Sharing', link: 'share' },
            { text: 'Plugin Installation', link: 'install' },
        ]
    },
];

export const enFrontendSidebar: ThemeSidebarItem[] = [
    {
        text: 'Introduction',
        collapsed: false,
        prefix: '/en/frontend/summary/',
        items: [
            { text: 'Overview', link: 'intro' },
            { text: 'Quick Start', link: 'quick-start' },
        ]
    },
    {
        text: 'Deployment',
        collapsed: false,
        prefix: '/en/frontend/deploy/',
        items: [
            { text: 'Docker', link: 'docker' },
            { text: 'Legacy', link: 'legacy' },
        ]
    }
];

export const enAiSidebar: ThemeSidebarItem[] = [
    {
        text: 'AI Powered',
        collapsed: false,
        prefix: '/en/ai/',
        items: [
            { text: 'Skills', link: 'skills' },
            { text: 'MCP', link: 'mcp' },
            { text: 'Prompt', link: 'prompt' },
            { text: 'LLMs.txt', link: 'llms' },
        ]
    },
];

export const enSidebar: ThemeSidebarMulti = {
    '/backend/': enBackendSidebar,
    '/plugin/': enPluginSidebar,
    '/frontend/': enFrontendSidebar,
    '/ai/': enAiSidebar,
};
