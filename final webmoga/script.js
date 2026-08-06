// ============================================
// STATE & TRANSLATIONS
// ============================================
let currentLang = 'en';
const currentTranslations = {
    "en": {
        "nav_home": "Home",
        "nav_about": "About",
        "nav_products": "Products",
        "nav_technology": "Technology",
        "nav_global": "Global",
        "nav_contact": "Contact",
        "hero_title1": "Moga Food",
        "hero_title2": "Premium Frozen Fruits & Vegetables",
        "hero_subtitle": "Preserving freshness with advanced freezing technology",
        "about_title": "About Moga Food",
        "about_subtitle": "Global excellence in frozen food preservation",
        "about_section1_title": "Welcome To Moga Food Website",
        "about_section1_text": "Moga Food Company was established in 2015 according to the Egyptian Investment Law. The first production season was started in January of the same year in the existing factory at Kilo 21 Egypt Alexandria Agricultural Rd.",
        "about_section1_text2": "",
        "about_section2_title": "Modern Agriculture & Cold Chain",
        "about_section2_text": "We partner with local farmers to implement smart agriculture practices, ensuring optimal growing conditions and harvest timing for maximum freshness.",
        "about_section2_text2": "Our integrated cold chain technology maintains the perfect temperature from field to freezer, with specialized freezing tunnels that lock in freshness at peak ripeness.",
        "about_section2_text3": "With advanced logistics and real-time monitoring, we guarantee that our frozen products reach customers worldwide with their quality perfectly preserved.",
        "about_button": "Learn More About Our Process",
        "products_fruits_title": "Premium Frozen Fruits",
        "products_fruits_subtitle": "Flash-frozen at peak ripeness for maximum freshness",
        "products_vegetables_title": "Premium Frozen Vegetables",
        "products_vegetables_subtitle": "Farm-fresh vegetables preserved with cryogenic freezing",
        "prod_strawberry_name": "Strawberry",
        "prod_strawberry_desc": "Sweet, juicy strawberries individually quick frozen (IQF).",
        "prod_mango_name": "Mango",
        "prod_mango_desc": "Tropical mango chunks frozen within hours of harvest.",
        "prod_apricot_name": "Apricot",
        "prod_apricot_desc": "Sweet apricots harvested at peak ripeness and flash-frozen.",
        "prod_pomegranate_name": "Pomegranate",
        "prod_pomegranate_desc": "Antioxidant-rich pomegranate arils flash-frozen for maximum nutrition.",
        "prod_grapes_name": "Grapes",
        "prod_grapes_desc": "Fresh seedless grapes flash-frozen to retain natural sweetness.",
        "prod_blueberries_name": "Blueberries",
        "prod_blueberries_desc": "Antioxidant-rich wild blueberries individually quick frozen.",
        "prod_available_weights": "Available: 400g, 800g, 1kg, 2.5kg, 10kg",
        "prod_greenpeas_name": "Green Peas",
        "prod_greenpeas_desc": "Fresh green peas florets flash-frozen to preserve nutrients.",
        "prod_corn_name": "Sweet Corn",
        "prod_corn_desc": "Golden sweet corn kernels harvested at peak sweetness.",
        "prod_broccoli_name": "Broccoli",
        "prod_broccoli_desc": "Tender broccoli picked at perfect ripeness.",
        "prod_carrots_name": "Carrots",
        "prod_carrots_desc": "Fresh carrots, washed and frozen to lock in color and nutrients.",
        "prod_beans_name": "Green Beans",
        "prod_beans_desc": "Tender, crisp green beans flash-frozen at peak freshness.",
        "prod_cauliflower_name": "Cauliflower",
        "prod_cauliflower_desc": "Fresh white cauliflower florets cryogenic frozen to lock in nutrients.",
        "prod_molokhiya_name": "Molokhia",
        "prod_molokhiya_desc": "Finely minced premium Egyptian Molokhia leaves flash-frozen.",
        "prod_tomatos_name": "Diced Tomatoes",
        "prod_tomatos_desc": "Sun-ripened diced tomatoes flash-frozen for rich culinary flavor.",
        "prod_zucchini_name": "Zucchini",
        "prod_zucchini_desc": "Fresh sliced zucchini flash-frozen to retain texture and freshness.",
        "tech_title": "Agriculture & Technology",
        "tech_subtitle": "Innovating the future of frozen food",
        "tech_smart_farming": "Smart Farming",
        "tech_smart_farming_desc": "Precision agriculture using IoT sensors to monitor soil conditions, weather, and crop health for optimal harvest timing.",
        "tech_ai_quality": "AI Quality Control",
        "tech_ai_quality_desc": "Computer vision systems automatically inspect and sort produce based on size, color, and quality parameters.",
        "tech_freezing": "Freezing Tunnels",
        "tech_freezing_desc": "Cryogenic freezing tunnels that reach -40°C within minutes, preserving cellular structure and nutritional value.",
        "tech_logistics": "Export Logistics",
        "tech_logistics_desc": "Temperature-controlled logistics with real-time monitoring to ensure perfect conditions during global transportation.",
        "global_title": "Global Reach",
        "global_subtitle": "Exporting premium frozen products worldwide",
        "global_destinations": "Major Export Destinations",
        "global_destinations_badge": "Global Export Network & Destinations",
        "global_desc": "Our products are exported to key international markets across Europe, Asia, and Africa including France, Germany, Belgium, Hungary, China, Libya, and Turkey with consistent quality and reliable delivery.",
        "export_chart_title": "Export Growth Over Years",
        "export_chart_subtitle": "Our export volume growth from 2015 to present",
        "location_title": "Our Headquarters",
        "location_subtitle": "Visit our state-of-the-art freezing facility",
        "stat_countries": "Countries Served",
        "stat_tons": "Tons Exported Annually",
        "stat_farmers": "Partner Farmers",
        "stat_capacity": "Production Capacity (Tons)",
        "contact_title": "Contact Information",
        "contact_address_label": "Address",
        "contact_phone_label": "Phone",
        "contact_email_label": "Email",
        "contact_hours_label": "Business Hours",
        "contact_address_val": "Sadat City, Egypt",
        "contact_hours_val": "Sat-Thr: 8:00 AM - 6:00 PM",
        "btn_contact": "Contact Us",
        "footer_desc": "Premium frozen fruits and vegetables preserved with advanced freezing technology.",
        "footer_products": "Products",
        "footer_tech": "Technology",
        "footer_company": "Company",
        "footer_copyright": "© 2026 Moga Food. All rights reserved.",
        "certifications_title": "Certifications",
        "certifications_subtitle": "International quality standards and certifications",
        "cert_iso_desc": "Food Safety Management System",
        "cert_fda_desc": "Food and Drug Administration",
        "cert_gacc_desc": "General Administration of Customs China",
        "cert_kosher_desc": "Kosher Certification Authority",
        "cert_brcgs_desc": "BRCGS Certification",
        "cert_nfsa_desc": "NFSA Certification",
        "cert_globalgap_desc": "Good Agricultural Practices Standard",
        "cert_sedex_desc": "Ethical Trade & Social Responsibility",
        "country_france": "France",
        "country_germany": "Germany",
        "country_belgium": "Belgium",
        "country_hungary": "Hungary",
        "country_china": "China",
        "country_libya": "Libya",
        "country_turkey": "Turkey",
        "about_feature_fast_freezing": "IQF Freezing",
        "about_feature_certs": "International certifications",
        "about_feature_global": "Global export network",
        "about_label_facility": "Advanced Freezing Facility",
        "about_label_farming": "Modern Farming Partnership",
        "foot_frozen_fruits": "Frozen Fruits",
        "foot_frozen_vegs": "Frozen Vegetables",
        "foot_organic": "Organic Range",
        "filter_all": "All Products",
        "filter_fruits": "Frozen Fruits",
        "filter_vegetables": "Frozen Vegetables",
        "foot_private_label": "Private Label",
        "foot_new_products": "New Products",
        "foot_freezing_proc": "Freezing Process",
        "foot_quality_ctrl": "Quality Control",
        "foot_cold_chain": "Cold Chain",
        "foot_sustainability": "Sustainability",
        "foot_global_net": "Global Network",
        "foot_careers": "Careers",
        "foot_privacy": "Privacy Policy",
        "foot_terms": "Terms of Service",
        "foot_cookie": "Cookie Policy",
        "prod_available_weights": "Available: 1 kg, 2.5 kg, 10 kg",
        "btn_view_specs": "View Specs & Details",
        "spec_modal_title": "Technical Specification Sheet",
        "tab_nutrition": "Nutritional Values",
        "tab_storage": "Storage & Handling",
        "tab_packaging": "Packaging Specs",
        "tab_certifications": "Certifications",
        "spec_storage_temp": "Storage Temp",
        "spec_shelf_life": "Shelf Life",
        "spec_cold_chain": "Cold Chain Standard",
        "spec_retail_pkg": "Retail Packaging",
        "spec_bulk_pkg": "Bulk Packaging",
        "spec_per_100g": "Per 100g Portion",
        "spec_calories": "Calories",
        "spec_carbs": "Carbohydrates",
        "spec_fiber": "Dietary Fiber",
        "spec_sugar": "Sugars",
        "spec_protein": "Protein",
        "spec_vit_c": "Vitamin C"
    },
    "ar": {
        "nav_home": "الرئيسية",
        "nav_about": "من نحن",
        "nav_products": "المنتجات",
        "nav_technology": "التكنولوجيا",
        "nav_global": "عالمياً",
        "nav_contact": "اتصل بنا",
        "hero_title1": "موجا فود",
        "hero_title2": "فواكه وخضروات مجمدة فائقة الجودة",
        "hero_subtitle": "حفظ النضارة بتقنية التجميد المتقدمة",
        "about_title": "عن موجا فود",
        "about_subtitle": "التميز العالمي في حفظ الأغذية المجمدة",
        "about_section1_title": "أهلاً بكم في موقع موجا فود",
        "about_section1_text": "تأسست شركة موجا فود في عام 2015 وفقاً لقانون الاستثمار المصري. بدأ موسم الإنتاج الأول في يناير من نفس العام في المصنع القائم في الكيلو 21 طريق مصر الإسكندرية الزراعي.",
        "about_section1_text2": "",
        "about_section2_title": "الزراعة الحديثة وسلسلة التبريد",
        "about_section2_text": "نتعاون مع المزارعين المحليين لتطبيق ممارسات الزراعة الذكية، مما يضمن ظروف النمو المثلى وتوقيت الحصاد لأقصى قدر من النضارة.",
        "about_section2_text2": "تحافظ تقنية سلسلة التبريد المتكاملة لدينا على درجة الحرارة المثالية من الحقل إلى المجمد، مع أنفاق تجميد متخصصة تحبس النضارة عند الذروة.",
        "about_section2_text3": "مع الخدمات اللوجستية المتقدمة والمراقبة في الوقت الفعلي، نضمن وصول منتجاتنا المجمدة للعملاء حول العالم مع الحفاظ على جودتها تماماً.",
        "about_button": "اعرف المزيد عن عملية الإنتاج",
        "products_fruits_title": "فواكه مجمدة فاخرة",
        "products_fruits_subtitle": "مجمدة عند ذروة النضج للحفاظ على أقصى قدر من النضارة",
        "products_vegetables_title": "خضروات مجمدة فاخرة",
        "products_vegetables_subtitle": "خضروات طازجة من المزرعة محفوظة بالتجميد العميق",
        "prod_strawberry_name": "فراولة",
        "prod_strawberry_desc": "فراولة حلوة وعصيرية مجمدة بطريقة التجميد السريع المنفصل (IQF).",
        "prod_mango_name": "مانجو",
        "prod_mango_desc": "قطع مانجو استوائية مجمدة خلال ساعات من الحصاد.",
        "prod_apricot_name": "مشمش",
        "prod_apricot_desc": "مشمش حلو مجمّد عند ذروة النضج.",
        "prod_pomegranate_name": "رمان",
        "prod_pomegranate_desc": "حبوب رمان غنية بمضادات الأكسدة مجمدة للحفاظ على القيمة الغذائية.",
        "prod_grapes_name": "عنب",
        "prod_grapes_desc": "عنب طازج بدون بذر مجمد بالتقنية السريعة للحفاظ على الحلاوة الطبيعية.",
        "prod_blueberries_name": "بلوبيري",
        "prod_blueberries_desc": "بلوبيري بري غني بمضادات الأكسدة مجمد بتكنولوجيا التبريد السريع IQF.",
        "prod_available_weights": "الأوزان المتاحة: 400ج، 800ج، 1كجم، 2.5كجم، 10كجم",
        "prod_greenpeas_name": "بسلة خضراء",
        "prod_greenpeas_desc": "حبوب بسلة خضراء طازجة مجمدة للحفاظ على العناصر الغذائية.",
        "prod_corn_name": "ذرة حلوة",
        "prod_corn_desc": "حبوب ذرة ذهبية حلوة مجمعة عند قمة الحلاوة.",
        "prod_broccoli_name": "بروكلي",
        "prod_broccoli_desc": "زهيرات بروكلي طرية مختارة عند أنسب درجة نضج.",
        "prod_carrots_name": "جزر",
        "prod_carrots_desc": "جزر طازج مغسول ومجمد للحفاظ على اللون والعناصر الغذائية.",
        "prod_beans_name": "فاصوليا خضراء",
        "prod_beans_desc": "فاصوليا خضراء طازجة ومقرمشة مجمدة بالتقنية السريعة للحفاظ على الجودة.",
        "prod_cauliflower_name": "قرنبيط",
        "prod_cauliflower_desc": "زهيرات قرنبيط بيضاء طازجة مجمدة بالتجميد العميق للحفاظ على الفوائد.",
        "prod_molokhiya_name": "ملوخية",
        "prod_molokhiya_desc": "أوراق ملوخية مصرية فاخرة مفرومة ومجمدة بالتجميد السريع الممتاز.",
        "prod_tomatos_name": "طماطم مكعبات",
        "prod_tomatos_desc": "مكعبات طماطم طازجة مجمّدة بالسلسلة السريعة للحفاظ على الطعم والنكهة.",
        "prod_zucchini_name": "كوسة",
        "prod_zucchini_desc": "شرائح كوسة طازجة مجمّدة بالتجميد السريع للحفاظ على القوام والنضارة.",
        "tech_title": "الزراعة والتكنولوجيا",
        "tech_subtitle": "نبتكر مستقبل الأغذية المجمدة",
        "tech_smart_farming": "الزراعة الذكية",
        "tech_smart_farming_desc": "الزراعة الدقيقة باستخدام أجهزة استشعار إنترنت الأشياء لمراقبة ظروف التربة والطاقة وصحة المحاصيل لتوقيت الحصاد الأمثل.",
        "tech_ai_quality": "مراقبة الجودة بالذكاء الاصطناعي",
        "tech_ai_quality_desc": "تفحص أنظمة الرؤية الحاسوبية وتفرز المنتجات تلقائيًا بناءً على الحجم واللون ومعايير الجودة.",
        "tech_freezing": "أنفاق التجميد",
        "tech_freezing_desc": "أنفاق التجميد بالتبريد العميق التي تصل إلى -40 درجة مئوية في غضون دقائق، مما يحافظ على التركيب الخلوي والقيمة الغذائية.",
        "tech_logistics": "الخدمات اللوجستية للتصدير",
        "tech_logistics_desc": "خدمات لوجستية مبردة ومراقبة في الوقت الفعلي لضمان ظروف مثالية أثناء النقل العالمي.",
        "global_title": "الوصول العالمي",
        "global_subtitle": "تصدير منتجات مجمدة فاخرة حول العالم",
        "global_destinations": "الوجهات الرئيسية للتصدير",
        "global_destinations_badge": "شبكة التصدير والوجهات العالمية",
        "global_desc": "يتم تصدير منتجاتنا إلى الأسواق العالمية الرئيسية في أوروبا وآسيا وأفريقيا، بما في ذلك فرنسا، ألمانيا، بلجيكا، المجر، الصين، ليبيا، وتركيا بجودة عالية وتسليم موثوق.",
        "export_chart_title": "نمو التصدير على مر السنين",
        "export_chart_subtitle": "نمو حجم التصدير لدينا من 2015 حتى الآن",
        "location_title": "المقر الرئيسي",
        "location_subtitle": "قم بزيارة منشأة التجميد الحديثة الخاصة بنا",
        "stat_countries": "دولة نخدمها",
        "stat_tons": "طن يتم تصديره سنوياً",
        "stat_farmers": "مزارع شريك",
        "stat_capacity": "الطاقة الإنتاجية (طن)",
        "contact_title": "معلومات الاتصال",
        "contact_address_label": "العنوان",
        "contact_phone_label": "الهاتف",
        "contact_email_label": "بريد إلكتروني",
        "contact_hours_label": "ساعات العمل",
        "contact_address_val": "مدينة السادات، مصر",
        "contact_hours_val": "السبت - الخميس: 8:00 صباحاً - 6:00 مساءً",
        "btn_contact": "اتصل بنا",
        "footer_desc": "فواكه وخضروات مجمدة فاخرة محفوظة بتقنية التجميد المتقدمة.",
        "footer_products": "المنتجات",
        "footer_tech": "التكنولوجيا",
        "footer_company": "الشركة",
        "footer_copyright": "© 2026 موجا فود. جميع الحقوق محفوظة.",
        "certifications_title": "الشهادات",
        "certifications_subtitle": "معايير الجودة الدولية والشهادات المعترف بها",
        "cert_iso_desc": "نظام إدارة سلامة الغذاء",
        "cert_fda_desc": "إدارة الغذاء والدواء الأمريكبة",
        "cert_gacc_desc": "الإدارة العامة للجمارك الصينية",
        "cert_kosher_desc": "هيئة شهادة الكوشر",
        "cert_brcgs_desc": "شهادة BRCGS العالمية",
        "cert_nfsa_desc": "شهادة NFSA الوطنية",
        "cert_globalgap_desc": "المعيار العالمي للممارسات الزراعية الجيدة",
        "cert_sedex_desc": "التجارة الأخلاقية والمسؤولية الاجتماعية (SMETA)",
        "country_france": "فرنسا",
        "country_germany": "ألمانيا",
        "country_belgium": "بلجيكا",
        "country_hungary": "المجر",
        "country_china": "الصين",
        "country_libya": "ليبيا",
        "country_turkey": "تركيا",
        "about_feature_fast_freezing": "تجميد IQF السريع",
        "about_feature_certs": "شهادات دولية",
        "about_feature_global": "شبكة تصدير عالمية",
        "about_label_facility": "منشأة تجميد متطورة",
        "about_label_farming": "شراكة زراعية حديثة",
        "foot_frozen_fruits": "فواكه مجمدة",
        "foot_frozen_vegs": "خضروات مجمدة",
        "foot_organic": "مجموعة عضوية",
        "filter_all": "جميع المنتجات",
        "filter_fruits": "فواكه مجمدة",
        "filter_vegetables": "خضروات مجمدة",
        "foot_private_label": "العلامة الخاصة",
        "foot_new_products": "منتجات جديدة",
        "foot_freezing_proc": "عملية التجميد",
        "foot_quality_ctrl": "رقابة الجودة",
        "foot_cold_chain": "سلسلة التبريد",
        "foot_sustainability": "الاستدامة",
        "foot_global_net": "الشبكة العالمية",
        "foot_careers": "الوظائف",
        "foot_privacy": "سياسة الخصوصية",
        "foot_terms": "شروط الخدمة",
        "foot_cookie": "سياسة الكوكيز",
        "prod_available_weights": "الأوزان المتاحة: 1 كجم، 2.5 كجم، 10 كجم",
        "btn_view_specs": "المواصفات والتفاصيل",
        "spec_modal_title": "بطاقة المواصفات الفنية للمنتج",
        "tab_nutrition": "القيم الغذائية",
        "tab_storage": "التخزين والحفظ",
        "tab_packaging": "تفاصيل التعبئة",
        "tab_certifications": "الشهادات والجودة",
        "spec_storage_temp": "درجة حرارة التخزين",
        "spec_shelf_life": "فترة الصلاحية",
        "spec_cold_chain": "معيار سلسلة التبريد",
        "spec_retail_pkg": "تعبئة التجزئة",
        "spec_bulk_pkg": "تعبئة الجملة والصناعي",
        "spec_per_100g": "لكل 100 جرام",
        "spec_calories": "السعرات الحرارية",
        "spec_carbs": "الكربوهيدرات",
        "spec_fiber": "الألياف الغذائية",
        "spec_sugar": "السكريات",
        "spec_protein": "البروتين",
        "spec_vit_c": "فيتامين C"
    }
};

// ============================================
// MAIN INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing...');

    // Initialize all functionality with safety isolation
    try { initThemeToggle(); } catch (e) { console.error('ThemeToggle error:', e); }
    try { initParticles(); } catch (e) { console.error('Particles error:', e); }
    try { initProductHoverEffects(); } catch (e) { console.error('ProductHover error:', e); }
    try { initAnimatedCounters(); } catch (e) { console.error('Counters error:', e); }
    try { initMap(); } catch (e) { console.error('Map error:', e); }
    try { initLanguageSwitcher(); } catch (e) { console.error('LanguageSwitcher error:', e); }
    try { initMobileMenu(); } catch (e) { console.error('MobileMenu error:', e); }
    try { initSmoothScroll(); } catch (e) { console.error('SmoothScroll error:', e); }
    try { initScrollAnimations(); } catch (e) { console.error('ScrollAnimations error:', e); }
    try { initHeroButtons(); } catch (e) { console.error('HeroButtons error:', e); }
    try { initAllButtons(); } catch (e) { console.error('AllButtons error:', e); }
    try { initModal(); } catch (e) { console.error('Modal error:', e); }
    try { initLazyVideos(); } catch (e) { console.error('LazyVideos error:', e); }
    // ============================================
    // THEME CONTROLLER (DARK / LIGHT MODE)
    // ============================================
    function initThemeToggle() {
        console.log('Initializing theme toggle...');
        const savedTheme = localStorage.getItem('moga_theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

        setTheme(initialTheme);
    }

    let exportChartInstance = null;

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('moga_theme', theme);

        const themeBtns = document.querySelectorAll('#theme-toggle');
        themeBtns.forEach(themeBtn => {
            const icon = themeBtn.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        });

        updateChartTheme(theme);
    }

    function updateChartTheme(theme) {
        if (!exportChartInstance) return;
        const isDark = theme === 'dark';
        const tickColor = isDark ? '#94a3b8' : '#666';
        const gridColor = isDark ? 'rgba(56, 189, 248, 0.15)' : 'rgba(200, 200, 200, 0.15)';

        if (exportChartInstance.options && exportChartInstance.options.scales) {
            if (exportChartInstance.options.scales.x && exportChartInstance.options.scales.x.ticks) {
                exportChartInstance.options.scales.x.ticks.color = tickColor;
            }
            if (exportChartInstance.options.scales.y) {
                if (exportChartInstance.options.scales.y.ticks) {
                    exportChartInstance.options.scales.y.ticks.color = tickColor;
                }
                if (exportChartInstance.options.scales.y.grid) {
                    exportChartInstance.options.scales.y.grid.color = gridColor;
                }
            }
            exportChartInstance.update();
        }
    }

    // Global Event Delegation for reliable touch & click handling
    document.addEventListener('click', function (e) {
        // Theme Toggle Click
        const themeBtn = e.target.closest('#theme-toggle');
        if (themeBtn) {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
            return;
        }

        // Product Spec Sheet Button Click
        const specBtn = e.target.closest('.btn-product-specs');
        if (specBtn) {
            const productId = specBtn.getAttribute('data-product-id') || specBtn.closest('.product-card')?.getAttribute('data-product-id');
            if (productId) {
                openProductSpecModal(productId);
            }
            return;
        }
    });

    // ============================================
    // LANGUAGE SWITCHER
    // ============================================
    function initLanguageSwitcher() {
        console.log('Initializing language switcher...');
        const langToggle = document.getElementById('lang-toggle');
        const langDropdown = document.getElementById('lang-dropdown');
        const langButtons = document.querySelectorAll('.lang-btn');

        // Apply default language
        updateContent(currentTranslations['en']);

        // Toggle dropdown
        if (langToggle) {
            langToggle.addEventListener('click', function (e) {
                e.stopPropagation();
                if (langDropdown) {
                    langDropdown.classList.toggle('active');
                }
            });
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', function (e) {
            if (langToggle && langDropdown &&
                !langToggle.contains(e.target) &&
                !langDropdown.contains(e.target)) {
                langDropdown.classList.remove('active');
            }
        });

        langButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                const lang = this.getAttribute('data-lang');
                currentLang = lang;
                console.log('Language changed to:', lang);

                // Update active button
                langButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Close dropdown
                if (langDropdown) {
                    langDropdown.classList.remove('active');
                }

                // Handle RTL for Arabic
                if (lang === 'ar') {
                    document.documentElement.dir = 'rtl';
                    document.documentElement.lang = 'ar';
                    document.body.style.fontFamily = "'Inter', 'Arial', sans-serif";
                } else {
                    document.documentElement.dir = 'ltr';
                    document.documentElement.lang = lang;
                    document.body.style.fontFamily = "'Inter', sans-serif";
                }

                // Update content
                if (currentTranslations[lang]) {
                    updateContent(currentTranslations[lang]);
                }

                showLanguageChangeMessage(lang);
            });
        });
    }

    function updateContent(translations) {
        console.log('Updating content with translations...');
        const elements = document.querySelectorAll('[data-translate-key]');
        elements.forEach(el => {
            const key = el.getAttribute('data-translate-key');
            if (translations[key]) {
                // Check if element has nested icons or spans we want to preserve
                const icon = el.querySelector('i');
                if (icon && el.childNodes.length > 1) {
                    // Find the text node or target span
                    const textSpan = el.querySelector('span[data-translate-key]');
                    if (textSpan) {
                        textSpan.textContent = translations[key];
                    } else {
                        // Fallback: replace only text content siblings
                        Array.from(el.childNodes).forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "") {
                                node.textContent = translations[key];
                            }
                        });
                    }
                } else {
                    el.textContent = translations[key];
                }
            }
        });

        // Handle Logo specifically
        const logoTexts = document.querySelectorAll('.logo-text');
        logoTexts.forEach(logo => {
            logo.textContent = currentLang === 'ar' ? 'موجا فود' : 'Moga Food';
        });

        console.log('Content updated');
    }

    function showLanguageChangeMessage(lang) {
        const messages = {
            en: "Language changed to English",
            ar: "تم تغيير اللغة إلى العربية"
        };

        // Remove existing notification
        const existingNotification = document.querySelector('.language-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = 'language-notification';
        notification.textContent = messages[lang] || "Language changed";
        notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 12px 24px;
        border-radius: var(--radius-md);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
    `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Add CSS for notifications
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
    document.head.appendChild(notificationStyle);

    // ============================================
    // BUTTONS INITIALIZATION
    // ============================================
    function initHeroButtons() {
        console.log('Initializing hero buttons...');

        const exploreBtn = document.getElementById('explore-products-btn');
        const techBtn = document.getElementById('technology-btn');

        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                console.log('Explore Products button clicked');
                document.querySelector('#products').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        }

        if (techBtn) {
            techBtn.addEventListener('click', () => {
                console.log('Technology button clicked');
                document.querySelector('#technology').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        }

        console.log('Hero buttons initialized');
    }

    function initAllButtons() {
        console.log('Initializing all buttons...');

        // Learn More button
        const learnMoreBtn = document.getElementById('learn-more-btn');
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', () => {
                const title = currentLang === 'ar' ? 'عملية الإنتاج لدينا' : 'Our Production Process';
                const text = currentLang === 'ar'
                    ? 'نحن نستخدم أحدث تقنيات IQF (التجميد السريع المنفرد) لضمان احتفاظ كل حبة بخصائصها الطبيعية. من الحصاد إلى التجميد في أقل من 4 ساعات.'
                    : 'We use the latest IQF (Individual Quick Freezing) technology to ensure every piece retains its natural characteristics. From harvest to freezing in less than 4 hours.';
                showModal(title, text);
            });
        }

        // Contact Us button
        const contactUsBtn = document.getElementById('contact-us-btn');
        if (contactUsBtn) {
            contactUsBtn.addEventListener('click', () => {
                window.location.href = 'mailto:info@mogafood.com?subject=Inquiry from Moga Food Website';
            });
        }

        // Product Cards & Spec Sheet buttons
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            const productId = card.getAttribute('data-product-id');

            // Handle card click
            card.addEventListener('click', function (e) {
                if (productId) {
                    openProductSpecModal(productId);
                } else {
                    const productName = this.querySelector('.product-name').textContent;
                    const productDesc = this.querySelector('.product-desc').textContent;
                    const title = currentLang === 'ar' ? `تفاصيل ${productName}` : `${productName} Details`;
                    showModal(title, productDesc);
                }
            });

            // Handle keyboard accessibility (Enter / Space)
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (productId) {
                        openProductSpecModal(productId);
                    }
                }
            });
        });

        // Spec Sheet Action Buttons Direct Listener
        const specButtons = document.querySelectorAll('.btn-product-specs');
        specButtons.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                e.preventDefault();
                const productId = this.getAttribute('data-product-id');
                if (productId) {
                    openProductSpecModal(productId);
                }
            });
        });
    }

    // ============================================
    // TECHNICAL SPECIFICATIONS DATASET & MODAL
    // ============================================
    const productSpecsData = {
        strawberry: {
            en: {
                name: "IQF Strawberry",
                category: "Frozen Fruits",
                nutrition: { calories: "32 kcal", carbs: "7.7g", fiber: "2.0g", sugar: "4.9g", protein: "0.7g", vitC: "58.8 mg (98% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Octabin / Master Carton Boxes with PE Liner" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "فراولة مجمدة IQF",
                category: "فواكه مجمدة",
                nutrition: { calories: "32 سعر حراري", carbs: "7.7 جرام", fiber: "2.0 جرام", sugar: "4.9 جرام", protein: "0.7 جرام", vitC: "58.8 ملجم (98%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة صحية" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        mango: {
            en: {
                name: "IQF Mango Chunks",
                category: "Frozen Fruits",
                nutrition: { calories: "60 kcal", carbs: "15.0g", fiber: "1.6g", sugar: "13.7g", protein: "0.8g", vitC: "36.4 mg (60% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes with PE Liner" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "قطع مانجو مجمدة IQF",
                category: "فواكه مجمدة",
                nutrition: { calories: "60 سعر حراري", carbs: "15.0 جرام", fiber: "1.6 جرام", sugar: "13.7 جرام", protein: "0.8 جرام", vitC: "36.4 ملجم (60%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة صحية" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        apricot: {
            en: {
                name: "IQF Apricot Halves",
                category: "Frozen Fruits",
                nutrition: { calories: "48 kcal", carbs: "11.0g", fiber: "2.0g", sugar: "9.0g", protein: "1.4g", vitC: "10.0 mg (17% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes with PE Liner" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "أنصاف مشمش مجمد IQF",
                category: "فواكه مجمدة",
                nutrition: { calories: "48 سعر حراري", carbs: "11.0 جرام", fiber: "2.0 جرام", sugar: "9.0 جرام", protein: "1.4 جرام", vitC: "10.0 ملجم (17%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة صحية" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        pomegranate: {
            en: {
                name: "IQF Pomegranate Arils",
                category: "Frozen Fruits",
                nutrition: { calories: "83 kcal", carbs: "18.7g", fiber: "4.0g", sugar: "13.7g", protein: "1.7g", vitC: "10.2 mg (17% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Octabin / Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "حبوب رمان مجمدة IQF",
                category: "فواكه مجمدة",
                nutrition: { calories: "83 سعر حراري", carbs: "18.7 جرام", fiber: "4.0 جرام", sugar: "13.7 جرام", protein: "1.7 جرام", vitC: "10.2 ملجم (17%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم أو أكتابين" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        greenpeas: {
            en: {
                name: "IQF Green Peas",
                category: "Frozen Vegetables",
                nutrition: { calories: "81 kcal", carbs: "14.5g", fiber: "5.7g", sugar: "5.7g", protein: "5.4g", vitC: "40.0 mg (67% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "بسلة خضراء مجمدة IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "81 سعر حراري", carbs: "14.5 جرام", fiber: "5.7 جرام", sugar: "5.7 جرام", protein: "5.4 جرام", vitC: "40.0 ملجم (67%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        corn: {
            en: {
                name: "IQF Sweet Corn Kernels",
                category: "Frozen Vegetables",
                nutrition: { calories: "86 kcal", carbs: "19.0g", fiber: "2.7g", sugar: "3.2g", protein: "3.2g", vitC: "6.8 mg (11% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "ذرة حلوة مجمدة IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "86 سعر حراري", carbs: "19.0 جرام", fiber: "2.7 جرام", sugar: "3.2 جرام", protein: "3.2 جرام", vitC: "6.8 ملجم (11%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        broccoli: {
            en: {
                name: "IQF Broccoli Florets",
                category: "Frozen Vegetables",
                nutrition: { calories: "34 kcal", carbs: "6.6g", fiber: "2.6g", sugar: "1.7g", protein: "2.8g", vitC: "89.2 mg (148% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "بروكلي مجمد IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "34 سعر حراري", carbs: "6.6 جرام", fiber: "2.6 جرام", sugar: "1.7 جرام", protein: "2.8 جرام", vitC: "89.2 ملجم (148%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        grapes: {
            en: {
                name: "IQF Seedless Grapes",
                category: "Frozen Fruits",
                nutrition: { calories: "69 kcal", carbs: "18.1g", fiber: "0.9g", sugar: "15.5g", protein: "0.7g", vitC: "3.2 mg (5% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes with PE Liner" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "عنب مجمد IQF",
                category: "فواكه مجمدة",
                nutrition: { calories: "69 سعر حراري", carbs: "18.1 جرام", fiber: "0.9 جرام", sugar: "15.5 جرام", protein: "0.7 جرام", vitC: "3.2 ملجم (5%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة صحية" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        blueberries: {
            en: {
                name: "IQF Wild Blueberries",
                category: "Frozen Fruits",
                nutrition: { calories: "57 kcal", carbs: "14.5g", fiber: "2.4g", sugar: "9.9g", protein: "0.7g", vitC: "9.7 mg (16% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes with PE Liner" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "بلوبيري مجمد IQF",
                category: "فواكه مجمدة",
                nutrition: { calories: "57 سعر حراري", carbs: "14.5 جرام", fiber: "2.4 جرام", sugar: "9.9 جرام", protein: "0.7 جرام", vitC: "9.7 ملجم (16%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة صحية" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        carrots: {
            en: {
                name: "IQF Diced / Sliced Carrots",
                category: "Frozen Vegetables",
                nutrition: { calories: "41 kcal", carbs: "9.6g", fiber: "2.8g", sugar: "4.7g", protein: "0.9g", vitC: "5.9 mg (10% DV)" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "جزر مجمد مكعبات/شرائح IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "41 سعر حراري", carbs: "9.6 جرام", fiber: "2.8 جرام", sugar: "4.7 جرام", protein: "0.9 جرام", vitC: "5.9 ملجم (10%)" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        beans: {
            en: {
                name: "IQF Cut Green Beans",
                category: "Frozen Vegetables",
                nutrition: { calories: "31 kcal", carbs: "7.0g", fiber: "2.7g", sugar: "3.3g", protein: "1.8g", vitC: "12.2 mg" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "فاصوليا خضراء مجمدة IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "31 سعر حراري", carbs: "7.0 جرام", fiber: "2.7 جرام", sugar: "3.3 جرام", protein: "1.8 جرام", vitC: "12.2 ملجم" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        cauliflower: {
            en: {
                name: "IQF Cauliflower Florets",
                category: "Frozen Vegetables",
                nutrition: { calories: "25 kcal", carbs: "5.0g", fiber: "2.0g", sugar: "1.9g", protein: "1.9g", vitC: "48.2 mg" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "قرنبيط مجمد IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "25 سعر حراري", carbs: "5.0 جرام", fiber: "2.0 جرام", sugar: "1.9 جرام", protein: "1.9 جرام", vitC: "48.2 ملجم" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        molokhiya: {
            en: {
                name: "Minced IQF Molokhia",
                category: "Frozen Vegetables",
                nutrition: { calories: "36 kcal", carbs: "5.8g", fiber: "3.1g", sugar: "0.5g", protein: "4.7g", vitC: "37.0 mg" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "ملوخية مفرومة مجمدة IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "36 سعر حراري", carbs: "5.8 جرام", fiber: "3.1 جرام", sugar: "0.5 جرام", protein: "4.7 جرام", vitC: "37.0 ملجم" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        tomatos: {
            en: {
                name: "IQF Diced Tomatoes",
                category: "Frozen Vegetables",
                nutrition: { calories: "18 kcal", carbs: "3.9g", fiber: "1.2g", sugar: "2.6g", protein: "0.9g", vitC: "13.7 mg" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified", "SEDEX Certified"]
            },
            ar: {
                name: "طماطم مكعبات مجمدة IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "18 سعر حراري", carbs: "3.9 جرام", fiber: "1.2 جرام", sugar: "2.6 جرام", protein: "0.9 جرام", vitC: "13.7 ملجم" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P.", "شهادة SEDEX"]
            }
        },
        zucchini: {
            en: {
                name: "IQF Sliced Zucchini",
                category: "Frozen Vegetables",
                nutrition: { calories: "17 kcal", carbs: "3.1g", fiber: "1.0g", sugar: "2.5g", protein: "1.2g", vitC: "17.9 mg" },
                storage: { temp: "-18°C / 0°F", shelfLife: "24 Months", coldChain: "Strict -18°C Logged Logistics" },
                packaging: { retail: "400g, 800g, 1kg, 2.5kg Polyethylene Bags", bulk: "10kg Master Carton Boxes" },
                certifications: ["ISO 22000:2018", "FDA Registered", "GACC Certified", "Kosher Certified", "BRCGS Certified", "NFSA Certified", "GLOBALG.A.P. Certified"]
            },
            ar: {
                name: "كوسة شرائح مجمدة IQF",
                category: "خضروات مجمدة",
                nutrition: { calories: "17 سعر حراري", carbs: "3.1 جرام", fiber: "1.0 جرام", sugar: "2.5 جرام", protein: "1.2 جرام", vitC: "17.9 ملجم" },
                storage: { temp: "-18° مئوية", shelfLife: "24 شهراً", coldChain: "سلسلة تبريد مبردة -18°م مستمرة" },
                packaging: { retail: "أكياس 400ج، 800ج، 1كجم، 2.5كجم", bulk: "كرتونة جملة 10كجم مع بطانة" },
                certifications: ["ISO 22000:2018", "FDA مسجل", "GACC صيني", "شهادة كوشر", "شهادة BRCGS", "شهادة NFSA", "شهادة GLOBALG.A.P."]
            }
        }
    };

    function openProductSpecModal(productId) {
        let modal = document.getElementById('site-modal');
        if (!modal) {
            initModal();
            modal = document.getElementById('site-modal');
        }
        if (!modal) return;

        const modalContent = modal.querySelector('.modal-content');
        const spec = productSpecsData[productId] ? productSpecsData[productId][currentLang] : null;

        if (!spec) return;

        modalContent.classList.add('spec-modal-container');

        const titleEl = document.getElementById('modal-title');
        const bodyEl = document.getElementById('modal-body');
        const closeBtn = modal.querySelector('.modal-close-btn');

        titleEl.textContent = spec.name + " - " + (currentLang === 'ar' ? 'المواصفات الفنية' : 'Technical Specification Sheet');
        closeBtn.textContent = currentLang === 'ar' ? 'إغلاق' : 'Close';

        const labels = currentTranslations[currentLang] || currentTranslations['en'];

        bodyEl.innerHTML = `
            <div class="spec-tabs">
                <button class="spec-tab active" data-tab="tab-nutrition">
                    <i class="fas fa-heartbeat"></i> ${labels.tab_nutrition}
                </button>
                <button class="spec-tab" data-tab="tab-storage">
                    <i class="fas fa-snowflake"></i> ${labels.tab_storage}
                </button>
                <button class="spec-tab" data-tab="tab-packaging">
                    <i class="fas fa-box-open"></i> ${labels.tab_packaging}
                </button>
                <button class="spec-tab" data-tab="tab-certs">
                    <i class="fas fa-certificate"></i> ${labels.tab_certifications}
                </button>
            </div>

            <!-- Tab 1: Nutrition -->
            <div class="spec-tab-content active" id="tab-nutrition">
                <div class="spec-box">
                    <div class="spec-box-title">
                        <i class="fas fa-apple-alt"></i> ${labels.spec_per_100g}
                    </div>
                    <div class="spec-grid-nutrition">
                        <div class="nutrition-item">
                            <div class="nutrition-label">${labels.spec_calories}</div>
                            <div class="nutrition-val">${spec.nutrition.calories}</div>
                        </div>
                        <div class="nutrition-item">
                            <div class="nutrition-label">${labels.spec_carbs}</div>
                            <div class="nutrition-val">${spec.nutrition.carbs}</div>
                        </div>
                        <div class="nutrition-item">
                            <div class="nutrition-label">${labels.spec_vit_c}</div>
                            <div class="nutrition-val">${spec.nutrition.vitC}</div>
                        </div>
                        <div class="nutrition-item">
                            <div class="nutrition-label">${labels.spec_fiber}</div>
                            <div class="nutrition-val">${spec.nutrition.fiber}</div>
                        </div>
                        <div class="nutrition-item">
                            <div class="nutrition-label">${labels.spec_sugar}</div>
                            <div class="nutrition-val">${spec.nutrition.sugar}</div>
                        </div>
                        <div class="nutrition-item">
                            <div class="nutrition-label">${labels.spec_protein}</div>
                            <div class="nutrition-val">${spec.nutrition.protein}</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tab 2: Storage -->
            <div class="spec-tab-content" id="tab-storage">
                <div class="spec-box">
                    <div class="spec-box-title">
                        <i class="fas fa-temperature-low"></i> ${labels.spec_storage_temp}
                    </div>
                    <div class="temp-badge-large">
                        <i class="fas fa-icicles fa-2x" style="color: #03a9f4;"></i>
                        <div>
                            <div class="temp-number">${spec.storage.temp}</div>
                            <small>${spec.storage.coldChain}</small>
                        </div>
                    </div>
                </div>
                <div class="spec-box">
                    <div class="spec-box-title">
                        <i class="fas fa-history"></i> ${labels.spec_shelf_life}
                    </div>
                    <p style="font-size: 1.1rem; font-weight: 600; color: var(--primary-dark); margin: 0;">
                        ${spec.storage.shelfLife}
                    </p>
                </div>
            </div>

            <!-- Tab 3: Packaging -->
            <div class="spec-tab-content" id="tab-packaging">
                <div class="packaging-grid">
                    <div class="pkg-card">
                        <h5><i class="fas fa-shopping-bag"></i> ${labels.spec_retail_pkg}</h5>
                        <p>${spec.packaging.retail}</p>
                    </div>
                    <div class="pkg-card">
                        <h5><i class="fas fa-truck-loading"></i> ${labels.spec_bulk_pkg}</h5>
                        <p>${spec.packaging.bulk}</p>
                    </div>
                </div>
            </div>

            <!-- Tab 4: Certifications -->
            <div class="spec-tab-content" id="tab-certs">
                <div class="spec-box">
                    <div class="spec-box-title">
                        <i class="fas fa-award"></i> ${labels.tab_certifications}
                    </div>
                    <ul style="list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px;">
                        ${spec.certifications.map(c => `<li style="padding: 10px 14px; background: rgba(79,195,247,0.1); border-radius: 8px; font-weight: 600; display: flex; align-items: center; gap: 8px;"><i class="fas fa-check-circle" style="color: #4caf50; font-size: 1.1rem; flex-shrink: 0;"></i> <span>${c}</span></li>`).join('')}
                    </ul>
                </div>
            </div>
        `;

        // Tab Switching Handlers
        const tabs = bodyEl.querySelectorAll('.spec-tab');
        const tabContents = bodyEl.querySelectorAll('.spec-tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', function () {
                const targetTabId = this.getAttribute('data-tab');
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                this.classList.add('active');
                const targetContent = bodyEl.querySelector(`#${targetTabId}`);
                if (targetContent) targetContent.classList.add('active');
            });
        });

        modal.classList.add('active');
    }

    // ============================================
    // OTHER FUNCTIONS
    // ============================================

    // Initialize frozen particles animation
    function initParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const particleCount = 25; // Optimized from 50 for better performance

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            const size = Math.random() * 4 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const opacity = Math.random() * 0.4 + 0.1;
            const duration = Math.random() * 10 + 15;
            const delay = Math.random() * 5;

            particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${opacity});
            border-radius: 50%;
            left: ${posX}%;
            top: ${posY}%;
            animation: floatParticle ${duration}s ease-in-out ${delay}s infinite alternate;
            box-shadow: 0 0 ${size}px rgba(255, 255, 255, ${opacity});
            will-change: transform;
            pointer-events: none;
        `;

            particlesContainer.appendChild(particle);
        }

        const style = document.createElement('style');
        style.textContent = `
        @keyframes floatParticle {
            0% { transform: translate(0, 0); }
            100% { transform: translate(30px, -30px); }
        }
    `;
        document.head.appendChild(style);
    }

    // Product hover color transition effects (Optimized for 60fps)
    function initProductHoverEffects() {
        const productCards = document.querySelectorAll('.product-card');
        let overlay = document.getElementById('color-overlay');

        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'color-overlay';
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 9998;
                opacity: 0;
                transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            `;
            document.body.appendChild(overlay);
        }

        productCards.forEach(card => {
            card.addEventListener('mouseenter', function () {
                const color = this.getAttribute('data-color');
                let rgbaColor;

                switch (color) {
                    case 'red':
                        rgbaColor = 'rgba(76, 175, 80, 0.08)';
                        break;
                    case 'yellow':
                        rgbaColor = 'rgba(255, 204, 0, 0.08)';
                        break;
                    case 'orange':
                        rgbaColor = 'rgba(255, 179, 71, 0.08)';
                        break;
                    case 'pomegranate':
                        rgbaColor = 'rgba(237, 20, 61, 0.08)';
                        break;
                    case 'green':
                        rgbaColor = 'rgba(76, 175, 80, 0.08)';
                        break;
                    case 'light-green':
                        rgbaColor = 'rgba(139, 195, 74, 0.08)';
                        break;
                    case 'gold':
                        rgbaColor = 'rgba(255, 193, 7, 0.08)';
                        break;
                    case 'apricot':
                        rgbaColor = 'rgba(255, 179, 71, 0.08)';
                        break;
                    default:
                        rgbaColor = 'rgba(79, 195, 247, 0.08)';
                }

                overlay.style.background = rgbaColor;
                overlay.style.opacity = '1';
                createIceRipple(this);
            });

            card.addEventListener('mouseleave', function () {
                overlay.style.opacity = '0';
            });
        });
    }

    // Create ice ripple effect on card hover
    function createIceRipple(card) {
        const ripple = document.createElement('div');
        ripple.classList.add('ice-ripple');

        const rect = card.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.8;

        ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, 
            rgba(255,255,255,0.6) 0%, 
            rgba(255,255,255,0.3) 30%, 
            rgba(255,255,255,0.1) 60%, 
            rgba(255,255,255,0) 100%);
        border-radius: 50%;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: iceRipple 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        pointer-events: none;
        z-index: 1;
        filter: blur(1px);
    `;

        card.appendChild(ripple);

        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 1200);
    }

    // Add CSS for ice ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
    @keyframes iceRipple {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
        }
    }
`;
    document.head.appendChild(rippleStyle);

    function initAnimatedCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (!counters.length) return;

        function animateCounter(counter) {
            if (counter.dataset.animated === 'true') return;
            counter.dataset.animated = 'true';

            const target = parseInt(counter.getAttribute('data-count'), 10) || 0;
            const duration = 2000;
            const startTime = performance.now();

            function step(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);

                counter.innerText = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            }
            requestAnimationFrame(step);
        }

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });

            counters.forEach(counter => observer.observe(counter));
        } else {
            counters.forEach(counter => animateCounter(counter));
        }
    }

    // Initialize world map with Leaflet
    function initMap() {
        const mapContainer = document.getElementById('world-map');
        if (!mapContainer) return;

        if (typeof L === 'undefined') {
            window.addEventListener('load', function () {
                if (typeof L !== 'undefined') initMap();
            }, { once: true });
            return;
        }

        try {
            // Initialize Leaflet map
            const map = L.map('world-map', {
                center: [30, 0],
                zoom: 2,
                minZoom: 2,
                maxZoom: 6,
                worldCopyJump: true
            });

            // Add tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: ' OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(map);

            // Export destinations with coordinates (countries we have contracts with)
            const destinations = [
                { name: 'Egypt', coords: [30.4488144, 30.6279163], flag: '🇪🇬', iso: 'EG', bounds: [[21.725, 24.7], [31.667, 36.9]] },
                { name: 'Italy', coords: [41.8719, 12.5674], flag: '🇮🇹', iso: 'IT', bounds: [[35.5, 6.6], [47.1, 18.5]] },
                { name: 'France', coords: [46.2276, 2.2137], flag: '🇫🇷', iso: 'FR', bounds: [[41.3, -5.1], [51.1, 9.6]] },
                { name: 'Spain', coords: [40.4637, -3.7492], flag: '🇪🇸', iso: 'ES', bounds: [[35.2, -9.3], [43.8, 4.3]] },
                { name: 'Germany', coords: [51.1657, 10.4515], flag: '🇩🇪', iso: 'DE', bounds: [[47.3, 5.9], [55.1, 15.0]] }
            ];

            // Add highlighted rectangles for contracted countries (simplified visualization)
            destinations.forEach(dest => {
                if (dest.bounds) {
                    // Create rectangle overlay for country highlighting in blue
                    const rectangle = L.rectangle(dest.bounds, {
                        color: '#0066cc',
                        fillColor: '#0066cc',
                        fillOpacity: 0.25,
                        weight: 2,
                        opacity: 0.8
                    }).addTo(map);

                    rectangle.bindTooltip(dest.name, {
                        permanent: false,
                        direction: 'center',
                        className: 'country-tooltip'
                    });
                }

                // Add marker
                const marker = L.marker(dest.coords).addTo(map);

                // Create custom popup content
                const popupContent = `
            <div style="text-align: center; padding: 5px;">
                <div style="font-size: 20px; margin-bottom: 5px;">${dest.flag}</div>
                <div style="font-weight: bold; color: #0277bd;">${dest.name}</div>
                <div style="font-size: 0.85rem; color: #666; margin-top: 5px;">Contract Partner</div>
            </div>
        `;

                marker.bindPopup(popupContent);

                // Add pulsing effect to marker with blue color
                const markerElement = marker.getElement();
                if (markerElement) {
                    markerElement.style.animation = 'pulse 2s infinite';
                    markerElement.innerHTML = `
                <div style="
                    background: #0066cc;
                    border: 3px solid white;
                    border-radius: 50%;
                    width: 14px;
                    height: 14px;
                    box-shadow: 0 0 15px rgba(0, 102, 204, 0.6);
                "></div>
            `;
                }
            });

            // Add custom CSS for country tooltips
            const tooltipStyle = document.createElement('style');
            tooltipStyle.textContent = `
        .country-tooltip {
            background: #0066cc;
            color: white;
            border: none;
            border-radius: 4px;
            padding: 5px 10px;
            font-weight: 600;
            font-size: 0.9rem;
        }
    `;
            document.head.appendChild(tooltipStyle);

            // Add pulsing animation CSS
            const pulseStyle = document.createElement('style');
            pulseStyle.textContent = `
        @keyframes pulse {
            0% {
                transform: scale(1);
                opacity: 1;
            }
            50% {
                transform: scale(1.2);
                opacity: 0.8;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
    `;
            document.head.appendChild(pulseStyle);
        } catch (e) {
            console.warn('Map initialization failed:', e);
        }
    }

    // Initialize mobile menu
    function initMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');

        if (mobileMenuBtn && navLinks) {
            mobileMenuBtn.addEventListener('click', function () {
                const isOpen = navLinks.classList.toggle('active');
                this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });

            // Support keyboard activation (Enter / Space)
            mobileMenuBtn.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });

            // Close menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', function (e) {
                if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target)) {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                }
            });
        }
    }

    // Initialize lazy video loading
    function initLazyVideos() {
        const lazyVideos = document.querySelectorAll('video.lazy-video');
        if (!lazyVideos.length) return;

        if ('IntersectionObserver' in window) {
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const video = entry.target;
                        // Load sources
                        const sources = video.querySelectorAll('source[data-src]');
                        sources.forEach(source => {
                            source.src = source.getAttribute('data-src');
                        });
                        // Fallback: if video itself has data-src
                        if (video.dataset.src && !video.src) {
                            video.src = video.dataset.src;
                        }
                        video.load();
                        video.play().catch(() => { }); // autoplay may be blocked
                        video.classList.remove('lazy-video');
                        videoObserver.unobserve(video);
                    }
                });
            }, { threshold: 0.1 });

            lazyVideos.forEach(video => videoObserver.observe(video));
        } else {
            // Fallback: load all immediately
            lazyVideos.forEach(video => {
                const sources = video.querySelectorAll('source[data-src]');
                sources.forEach(source => { source.src = source.getAttribute('data-src'); });
                if (video.dataset.src) video.src = video.dataset.src;
                video.load();
                video.play().catch(() => { });
            });
        }
    }

    // Initialize smooth scroll
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Initialize scroll animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.about-item, .product-card, .tech-card, .stat-card').forEach(el => {
            observer.observe(el);
        });

        // Add CSS for scroll animations
        const scrollAnimationStyle = document.createElement('style');
        scrollAnimationStyle.textContent = `
        .about-item, .product-card, .tech-card, .stat-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .about-item.animate-in, 
        .product-card.animate-in, 
        .tech-card.animate-in, 
        .stat-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .about-item:nth-child(1) { transition-delay: 0.1s; }
        .about-item:nth-child(2) { transition-delay: 0.3s; }
        .product-card:nth-child(1) { transition-delay: 0.1s; }
        .product-card:nth-child(2) { transition-delay: 0.2s; }
        .product-card:nth-child(3) { transition-delay: 0.3s; }
        .product-card:nth-child(4) { transition-delay: 0.4s; }
        .tech-card:nth-child(1) { transition-delay: 0.1s; }
        .tech-card:nth-child(2) { transition-delay: 0.2s; }
        .tech-card:nth-child(3) { transition-delay: 0.3s; }
        .tech-card:nth-child(4) { transition-delay: 0.4s; }
    `;
        document.head.appendChild(scrollAnimationStyle);
    }

    // Add frost effect to element (lightweight on hover for maximum performance)
    function addFrostEffect(element) {
        const frostOverlay = element.querySelector('.frost-border');
        if (!frostOverlay) return;

        frostOverlay.style.background = `
        linear-gradient(45deg, 
            transparent 40%, 
            rgba(255, 255, 255, 0.1) 45%, 
            rgba(255, 255, 255, 0.25) 50%, 
            rgba(255, 255, 255, 0.1) 55%, 
            transparent 60%
        )
    `;
        frostOverlay.style.backgroundSize = '200% 200%';
        element.addEventListener('mouseenter', () => {
            frostOverlay.style.animation = 'frostShimmer 2s ease-in-out infinite';
        });
        element.addEventListener('mouseleave', () => {
            frostOverlay.style.animation = 'none';
        });
    }

    // Add active class to nav links on scroll with throttling
    let isScrolling = false;
    window.addEventListener('scroll', function () {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                handleScroll();
                isScrolling = false;
            });
            isScrolling = true;
        }
    });

    function handleScroll() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        const navbar = document.querySelector('.navbar');
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Optimized Navbar background update
        if (scrollPos > 100) {
            if (!navbar.classList.contains('scrolled')) {
                navbar.classList.add('scrolled');
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(15px)';
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            }
        } else {
            if (navbar.classList.contains('scrolled')) {
                navbar.classList.remove('scrolled');
                navbar.style.background = 'var(--glass-bg)';
                navbar.style.backdropFilter = 'blur(10px)';
                navbar.style.boxShadow = 'none';
            }
        }
    }

    // Add loading animation
    window.addEventListener('load', function () {
        // Add loaded class to body for transition effects
        document.body.classList.add('loaded');

        // Create loading animation style
        const loadingStyle = document.createElement('style');
        loadingStyle.textContent = `
        body:not(.loaded) * {
            animation-play-state: paused !important;
        }
        
        .loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, var(--frozen-white) 0%, var(--light-cyan) 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .loaded .loading-screen {
            opacity: 0;
            visibility: hidden;
        }
        
        .snowflake-loader {
            font-size: 4rem;
            color: var(--primary);
            animation: spin 2s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
        document.head.appendChild(loadingStyle);

        // Create loading screen
        const loadingScreen = document.createElement('div');
        loadingScreen.className = 'loading-screen';
        loadingScreen.innerHTML = '<div class="snowflake-loader"><i class="fas fa-snowflake"></i></div>';
        document.body.appendChild(loadingScreen);

        // Remove loading screen after page is fully loaded
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                if (loadingScreen.parentNode) {
                    loadingScreen.parentNode.removeChild(loadingScreen);
                }
            }, 500);
        }, 1000);
    });

    // ============================================
    // MODAL SYSTEM
    // ============================================
    function initModal() {
        let modal = document.getElementById('site-modal');
        if (!modal) {
            const modalHtml = `
            <div id="site-modal" class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 id="modal-title"></h3>
                        <button class="modal-close"><i class="fas fa-times"></i></button>
                    </div>
                    <div class="modal-body" id="modal-body"></div>
                    <div class="modal-footer">
                        <button class="btn btn-primary modal-close-btn">Close</button>
                    </div>
                </div>
            </div>
        `;
            document.body.insertAdjacentHTML('beforeend', modalHtml);
            modal = document.getElementById('site-modal');
        }

        if (!modal.dataset.initialized) {
            modal.dataset.initialized = "true";
            const closeBtns = modal.querySelectorAll('.modal-close, .modal-close-btn');

            closeBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    modal.classList.remove('active');
                });
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        }
    }

    function showModal(title, body) {
        let modal = document.getElementById('site-modal');
        if (!modal) {
            initModal();
            modal = document.getElementById('site-modal');
        }
        if (!modal) return;

        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.classList.remove('spec-modal-container');
        }

        const titleEl = document.getElementById('modal-title');
        const bodyEl = document.getElementById('modal-body');
        const closeBtn = modal.querySelector('.modal-close-btn');

        titleEl.textContent = title;
        bodyEl.textContent = body;
        closeBtn.textContent = currentLang === 'ar' ? 'إغلاق' : 'Close';

        modal.classList.add('active');
    }

    function initExportChart() {
        const ctx = document.getElementById('exportChart');
        if (!ctx) return;

        // Custom styling for the chart
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(0, 150, 255, 0.5)');
        gradient.addColorStop(1, 'rgba(0, 150, 255, 0)');

        const labels = ['2015', '2017', '2019', '2021', '2023', '2025'];
        const data = {
            labels: labels,
            datasets: [{
                label: currentLang === 'ar' ? 'حجم التصدير (بالآلاف)' : 'Export Volume (K Tons)',
                data: [5, 8, 12, 11, 15, 18],
                borderColor: '#0096ff',
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#0096ff',
                pointHoverRadius: 8,
                pointRadius: 5
            }]
        };

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const tickColor = isDark ? '#94a3b8' : '#666';
        const gridColor = isDark ? 'rgba(56, 189, 248, 0.15)' : 'rgba(200, 200, 200, 0.1)';

        const config = {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(0, 0, 0, 0.8)',
                        borderColor: isDark ? 'rgba(56, 189, 248, 0.4)' : 'transparent',
                        borderWidth: isDark ? 1 : 0,
                        titleFont: { size: 14 },
                        bodyFont: { size: 14 },
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: function (context) {
                                return (currentLang === 'ar' ? ' الكمية: ' : ' Volume: ') + context.parsed.y + 'k Tons';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: gridColor
                        },
                        ticks: {
                            font: { size: 12 },
                            color: tickColor
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: { size: 12 },
                            color: tickColor
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        };

        exportChartInstance = new Chart(ctx, config);
    }

    function initAutoScrollProducts() {
        const grids = document.querySelectorAll('.products-grid');

        grids.forEach(grid => {
            const cards = grid.querySelectorAll('.product-card');
            if (!cards.length) return;

            // Create Slider Dots Pagination Container if not exists
            let dotsContainer = grid.parentNode.querySelector('.slider-dots');
            if (!dotsContainer) {
                dotsContainer = document.createElement('div');
                dotsContainer.className = 'slider-dots';
                cards.forEach((_, idx) => {
                    const dot = document.createElement('span');
                    dot.className = `slider-dot${idx === 0 ? ' active' : ''}`;
                    dot.setAttribute('data-index', idx);
                    dot.addEventListener('click', (e) => {
                        e.stopPropagation();
                        scrollToCard(idx);
                    });
                    dotsContainer.appendChild(dot);
                });
                grid.parentNode.insertBefore(dotsContainer, grid.nextSibling);
            }

            const dots = dotsContainer.querySelectorAll('.slider-dot');

            function updateActiveDot(index) {
                dots.forEach((dot, idx) => {
                    if (idx === index) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }

            function getCurrentCardIndex() {
                const gridRect = grid.getBoundingClientRect();
                let closestIndex = 0;
                let minDiff = Infinity;

                cards.forEach((card, idx) => {
                    const cardRect = card.getBoundingClientRect();
                    const diff = Math.abs(cardRect.left - gridRect.left);
                    if (diff < minDiff) {
                        minDiff = diff;
                        closestIndex = idx;
                    }
                });
                return closestIndex;
            }

            function scrollToCard(index) {
                if (index < 0 || index >= cards.length) return;
                const card = cards[index];
                const targetLeft = card.offsetLeft - grid.offsetLeft;
                grid.scrollTo({
                    left: targetLeft,
                    behavior: 'smooth'
                });
                updateActiveDot(index);
            }

            let currentIndex = 0;
            let autoInterval = null;

            function startAutoSlide() {
                stopAutoSlide();
                autoInterval = setInterval(() => {
                    currentIndex = (getCurrentCardIndex() + 1) % cards.length;
                    scrollToCard(currentIndex);
                }, 5000);
            }

            function stopAutoSlide() {
                if (autoInterval) {
                    clearInterval(autoInterval);
                    autoInterval = null;
                }
            }

            // Slider Navigation Arrows Handler
            const wrapper = grid.closest('.slider-wrapper') || grid.parentNode;
            const prevBtn = wrapper.querySelector('.arrow-prev');
            const nextBtn = wrapper.querySelector('.arrow-next');

            if (prevBtn) {
                prevBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    stopAutoSlide();
                    const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar';
                    const targetIndex = isRTL ? getCurrentCardIndex() + 1 : getCurrentCardIndex() - 1;
                    const safeIndex = (targetIndex + cards.length) % cards.length;
                    scrollToCard(safeIndex);
                    setTimeout(startAutoSlide, 5000);
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    stopAutoSlide();
                    const isRTL = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'ar';
                    const targetIndex = isRTL ? getCurrentCardIndex() - 1 : getCurrentCardIndex() + 1;
                    const safeIndex = (targetIndex + cards.length) % cards.length;
                    scrollToCard(safeIndex);
                    setTimeout(startAutoSlide, 5000);
                });
            }

            startAutoSlide();

            // Sync dots on user scroll
            grid.addEventListener('scroll', () => {
                const activeIndex = getCurrentCardIndex();
                updateActiveDot(activeIndex);
            }, { passive: true });

            // Pause on hover or touch
            grid.addEventListener('mouseenter', stopAutoSlide);
            grid.addEventListener('mouseleave', startAutoSlide);
            grid.addEventListener('touchstart', stopAutoSlide, { passive: true });
            grid.addEventListener('touchend', () => {
                stopAutoSlide();
                setTimeout(startAutoSlide, 2000);
            }, { passive: true });
        });
    }

    // Lazy Load heavy components to improve TTI (Time to Interactive)
    const heavyInit = () => {
        if (typeof Chart !== 'undefined') {
            initExportChart();
        }

        document.querySelectorAll('.product-card').forEach(card => {
            addFrostEffect(card);
        });

        initAutoScrollProducts();
    };

    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => setTimeout(heavyInit, 500));
    } else {
        setTimeout(heavyInit, 1500);
    }

    // Lazy load images and videos with IntersectionObserver
    if ('IntersectionObserver' in window) {
        const lazyElements = document.querySelectorAll('img[loading="lazy"], .lazy-video');
        const elementObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;

                    if (el.tagName === 'IMG') {
                        el.src = el.src; // Trigger load
                        el.classList.add('loaded');
                    } else if (el.classList.contains('lazy-video')) {
                        const source = el.querySelector('data-src');
                        if (source) {
                            const newSource = document.createElement('source');
                            newSource.src = source.getAttribute('src');
                            newSource.type = source.getAttribute('type');
                            el.appendChild(newSource);
                            el.load();
                            el.play().catch(() => { });
                            el.classList.add('loaded');
                        }
                    }
                    elementObserver.unobserve(el);
                }
            });
        }, { rootMargin: '100px' });

        lazyElements.forEach(el => elementObserver.observe(el));
    }
});
