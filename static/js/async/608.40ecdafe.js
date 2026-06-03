<!doctype html>
<html lang="en" dir="auto">
    <head>
        <meta charset="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/binary_logo.svg" />
        <link rel="manifest" href="/manifest.json" />
        <script>
            (function () {
                // Mirror of domain.ts — kept in sync manually.
                var SITE_CONFIGS = {
                    'traderscheme.com': {
                        primaryColor: '#1C7C54',
                        secondaryColor: '#071D14',
                        displayName: 'TraderScheme',
                        displayDomain: 'traderscheme.com',
                        tagline: 'Structured trading, built for focus',
                        faviconText: 'TS',
                    },
                    'kenyanprince.site': {
                        primaryColor: '#102A71',
                        secondaryColor: '#001840',
                        displayName: 'KenyanPrince',
                        displayDomain: 'kenyanprince.site',
                        tagline: 'Free Deriv bots and professional trading tools',
                        faviconText: 'KP',
                    },
                    'mkoreanwwn.com': {
                        primaryColor: '#1a0000',
                        secondaryColor: '#8B0000',
                        displayName: 'MkoreanWWN',
                        displayDomain: 'mkoreanwwn.com',
                        tagline: 'Your gateway to Deriv bot trading',
                        faviconText: 'TH',
                    },
                    'profitminer.site': {
                        primaryColor: '#1a0000',
                        secondaryColor: '#8B0000',
                        displayName: 'Profit Miner',
                        displayDomain: 'profitminer.site',
                        tagline: 'Your gateway to Deriv bot trading',
                        faviconText: 'PM',
                    },
                    'digittools.pro': {
                        primaryColor: '#051650',
                        secondaryColor: '#00072D',
                        displayName: 'DigitTools',
                        displayDomain: 'digittools.pro',
                        tagline: 'Advanced digit trading tools',
                        faviconText: 'DT',
                    },
                    'profitscape.pro': {
                        primaryColor: '#062E78',
                        secondaryColor: '#020B24',
                        displayName: 'ProfitScape',
                        displayDomain: 'profitscape.pro',
                        tagline: 'Deriv trading tools for smarter bot execution',
                        faviconText: 'PS',
                    },
                    'tradersunit.com': {
                        primaryColor: '#062E78',
                        secondaryColor: '#020B24',
                        displayName: 'TradersUnit',
                        displayDomain: 'tradersunit.com',
                        tagline: 'Deriv trading workspace for disciplined execution',
                        faviconText: 'TU',
                    },
                    'marketguides.site': {
                        primaryColor: '#062E78',
                        secondaryColor: '#020B24',
                        displayName: 'MarketGuides',
                        displayDomain: 'marketguides.site',
                        tagline: 'Deriv market guidance, bots, and trading tools',
                        faviconText: 'MG',
                    },
                    'mrduke.site': {
                        primaryColor: '#062E78',
                        secondaryColor: '#020B24',
                        displayName: 'MrDuke',
                        displayDomain: 'mrduke.site',
                        tagline: 'Deriv bots and trading tools for focused execution',
                        faviconText: 'MD',
                    },
                    'dbot.githinji.site': {
                        primaryColor: '#062E78',
                        secondaryColor: '#020B24',
                        displayName: 'Githinji',
                        displayDomain: 'dbot.githinji.site',
                        tagline: 'Free Deriv bots and trading tools for all traders',
                        faviconText: 'DB',
                    },
                    'paigeytraders.com': {
                        primaryColor: '#062E78',
                        secondaryColor: '#020B24',
                        displayName: 'PaigeyTraders',
                        displayDomain: 'paigeytraders.com',
                        tagline: 'Deriv trading tools for focused execution',
                        faviconText: 'PT',
                    },
                };
                var DOMAIN_ALIASES = {
                    'www.traderscheme.com': 'traderscheme.com',
                    'www.kenyanprince.site': 'kenyanprince.site',
                    'kenyanprince.com': 'kenyanprince.site',
                    'www.kenyanprince.com': 'kenyanprince.site',
                    'www.mkoreanwwn.com': 'mkoreanwwn.com',
                    'www.digittools.pro': 'digittools.pro',
                    'www.profitscape.pro': 'profitscape.pro',
                    'www.tradersunit.com': 'tradersunit.com',
                    'www.marketguides.site': 'marketguides.site',
                    'www.mrduke.site': 'mrduke.site',
                };
                var PRIMARY_DOMAIN = 'traderscheme.com';

                var hostname = window.location.hostname.toLowerCase();
                var resolved = DOMAIN_ALIASES[hostname] || (SITE_CONFIGS[hostname] ? hostname : PRIMARY_DOMAIN);
                var cfg = SITE_CONFIGS[resolved] || SITE_CONFIGS[PRIMARY_DOMAIN];

                var name = cfg.displayName;
                var domain = cfg.displayDomain;
                var tagline = cfg.tagline;
                var origin = 'https://' + domain;

                var seo = {
                    title: name + ' - Free Deriv Bots, Smart Trading Tools and Automation',
                    description:
                        name +
                        ' gives Deriv traders free bots, bot-building tools, manual trading, charting, analysis, and guided workflows in one branded workspace.',
                    ogTitle: name + ' Trading Workspace',
                    ogDescription:
                        'Free bots, Deriv automation, charts, manual trading, and analysis tools from ' +
                        name +
                        '. ' +
                        tagline +
                        '.',
                };

                document.title = seo.title;

                var favicon = document.querySelector('link[rel="icon"]');
                if (favicon) {
                    var faviconSvg =
                        '<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">' +
                        '<rect width="64" height="64" rx="14" fill="' +
                        cfg.secondaryColor +
                        '"/>' +
                        '<path d="M12 42L24 22l8 13 7-10 13 17H12z" fill="' +
                        cfg.primaryColor +
                        '"/>' +
                        '<text x="32" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#fff">' +
                        cfg.faviconText +
                        '</text></svg>';
                    favicon.href = 'data:image/svg+xml,' + encodeURIComponent(faviconSvg);
                }

                var manifestLink = document.querySelector('link[rel="manifest"]');
                if (manifestLink) {
                    var manifest = {
                        name: name + ' Trading Workspace',
                        short_name: name,
                        description:
                            'Free Deriv bots, smart trading tools, charts, analysis, and automation workflows.',
                        id: '/',
                        start_url: '/',
                        scope: '/',
                        display: 'standalone',
                        orientation: 'any',
                        icons: [
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_72x72.png',
                                type: 'image/png',
                                sizes: '72x72',
                            },
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_96x96.png',
                                type: 'image/png',
                                sizes: '96x96',
                            },
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_144x144.png',
                                type: 'image/png',
                                sizes: '144x144',
                            },
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_192x192.png',
                                type: 'image/png',
                                sizes: '192x192',
                            },
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_256x256.png',
                                type: 'image/png',
                                sizes: '256x256',
                            },
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_384x384.png',
                                type: 'image/png',
                                sizes: '384x384',
                            },
                            {
                                src: '/assets/platform_logos/ic_platform_deriv_512x512.png',
                                type: 'image/png',
                                sizes: '512x512',
                            },
                        ],
                        background_color: cfg.secondaryColor,
                        theme_color: cfg.primaryColor,
                        prefer_related_applications: false,
                        gcm_user_visible_only: true,
                        gcm_sender_id: '370236002280',
                    };

                    manifestLink.href =
                        'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(manifest));
                }

                var metaDesc = document.querySelector('meta[name="description"]');
                if (metaDesc) metaDesc.content = seo.description;

                var metaTitle = document.querySelector('meta[name="title"]');
                if (metaTitle) metaTitle.content = seo.title;

                var ogTitle = document.querySelector('meta[property="og:title"]');
                if (ogTitle) ogTitle.content = seo.ogTitle;

                var ogDesc = document.querySelector('meta[property="og:description"]');
                if (ogDesc) ogDesc.content = seo.ogDescription;

                var canonical = document.querySelector('link[rel="canonical"]');
                if (canonical) canonical.href = origin + window.location.pathname;

                var structuredData = document.getElementById('structured-data');
                if (structuredData) {
                    var data = JSON.parse(structuredData.textContent || '{}');
                    data.name = seo.ogTitle;
                    data.description = seo.ogDescription;
                    data.url = origin;
                    structuredData.textContent = JSON.stringify(data);
                }
            })();
        </script>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="title" content="" />
        <meta name="description" content="" />
        <meta property="og:title" content="" />
        <meta property="og:description" content="" />
        <link rel="canonical" href="" />
        <script type="application/ld+json" id="structured-data">
            {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                "name": "",
                "description": "",
                "url": "",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web Browser"
            }
        </script>
        <title></title>
        <style>
            :root {
                font-size: 62.5%;
            }
        </style>
        <script>
            (function () {
                try {
                    // Capture the PWA beforeinstallprompt event as early as possible
                    window._bipEvent = undefined;
                    window.addEventListener('beforeinstallprompt', function (e) {
                        try {
                            e.preventDefault && e.preventDefault();
                        } catch (err) {}
                        window._bipEvent = e;
                        // Notify listeners that the event is available
                        try {
                            window.dispatchEvent(new Event('bipavailable'));
                        } catch (err) {}
                    });
                    window.addEventListener('appinstalled', function () {
                        try {
                            localStorage.setItem('pwa_installed', '1');
                        } catch (err) {}
                        window._bipEvent = undefined;
                    });
                } catch (err) {}
            })();
        </script>
    <script defer src="/static/js/lib-react.7e3f0832.js"></script><script defer src="/static/js/lib-router.13959373.js"></script><script defer src="/static/js/274.157030f2.js"></script><script defer src="/static/js/index.df4ea419.js"></script><link href="/static/css/274.29f1db5e.css" rel="stylesheet"><link href="/static/css/index.83760217.css" rel="stylesheet"></head>

    <body class="body theme theme--light">
        <div id="modal_root" class="modal-root"></div>
        <div id="popup_root" class="popup-root"></div>
        <div id="root"></div>
        <!-- LiveChat script -->
        <script type="text/javascript" defer>
            window.__lc = window.__lc || {};
            window.__lc.license = 12049137;
            window.__lc.asyncInit = true;
            (function (n, t, c) {
                function i(n) {
                    return e._h ? e._h.apply(null, n) : e._q.push(n);
                }
                var e = {
                    _q: [],
                    _h: null,
                    _v: '2.0',
                    on: function () {
                        i(['on', c.call(arguments)]);
                    },
                    once: function () {
                        i(['once', c.call(arguments)]);
                    },
                    off: function () {
                        i(['off', c.call(arguments)]);
                    },
                    get: function () {
                        if (!e._h) throw new Error('[LiveChatWidget] You can’t use getters before load.');
                        return i(['get', c.call(arguments)]);
                    },
                    call: function () {
                        i(['call', c.call(arguments)]);
                    },
                    init: function () {
                        setTimeout(() => {
                            var n = t.createElement('script');
                            (n.async = !0),
                                (n.type = 'text/javascript'),
                                (n.src = 'https://cdn.livechatinc.com/tracking.js'),
                                t.head.appendChild(n);
                        }, 3000);
                    },
                };
                !n.__lc.asyncInit && e.init(), (n.LiveChatWidget = n.LiveChatWidget || e);
            })(window, document, [].slice);
        </script>
        <!-- End LiveChat script -->

        <!-- Service Worker Registration -->
        <script>
            if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                    navigator.serviceWorker
                        .register('/service-worker.js')
                        .then(registration => {
                            console.log('SW registered: ', registration);
                        })
                        .catch(registrationError => {
                            console.log('SW registration failed: ', registrationError);
                        });
                });
            }
        </script>
    </body>
</html>
