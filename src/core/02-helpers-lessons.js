// ─── ARABIC TERM TOOLTIPS ─────────────────────────────────────────────────────
const TERM_DICT={
  'Accounting Equation':'معادلة المحاسبة','Debit':'مدين','Credit':'دائن','Journal Entry':'قيد يومية','General Ledger':'دفتر الأستاذ العام','Trial Balance':'ميزان المراجعة','Adjusting Entry':'قيد تسوية','Closing Entry':'قيد إقفال','Accrued Revenue':'إيراد مستحق','Accrued Expense':'مصروف مستحق','Prepaid Expense':'مصروف مدفوع مقدماً','Unearned Revenue':'إيراد غير مكتسب','Depreciation':'الاستهلاك','Accumulated Depreciation':'مجمع الاستهلاك',
  'Internal Control':'الرقابة الداخلية','Segregation of Duties':'الفصل بين المهام','Bank Reconciliation':'مطابقة البنك','Petty Cash':'الصندوق المتنقل','Outstanding Check':'شيك معلق','Deposit in Transit':'إيداع في الطريق','NSF Check':'شيك مرتد',
  'Accounts Receivable':'الذمم المدينة','Accounts Payable':'الذمم الدائنة','Notes Receivable':'أوراق القبض','Allowance for Doubtful Accounts':'مخصص الديون المشكوك فيها','Bad Debt Expense':'مصروف الديون المعدومة','Aging of Receivables':'تقادم الذمم المدينة',
  'Inventory':'المخزون','FIFO':'الوارد أولاً صادر أولاً','LIFO':'الوارد أخيراً صادر أولاً','Weighted Average':'المتوسط المرجح','Lower of Cost or Market':'الأدنى من التكلفة أو السوق','Net Realizable Value':'صافي القيمة القابلة للتحقق',
  'Property Plant and Equipment':'الممتلكات والمنشآت والمعدات','Straight-Line Depreciation':'طريقة القسط الثابت','Double Declining Balance':'طريقة الرصيد المتناقص المضاعف','Units of Production':'طريقة وحدات الإنتاج','Impairment':'انخفاض القيمة','Intangible Asset':'أصل غير ملموس','Goodwill':'الشهرة التجارية','Amortization':'الإطفاء',
  'Revenue Recognition':'الاعتراف بالإيراد','Performance Obligation':'التزام الأداء','Transaction Price':'سعر المعاملة','Bonds Payable':'السندات المستحقة الدفع','Bond Premium':'علاوة إصدار السندات','Bond Discount':'خصم إصدار السندات','Contingent Liability':'الالتزام الطارئ',
  'Common Stock':'الأسهم العادية','Preferred Stock':'الأسهم الممتازة','Treasury Stock':'أسهم الخزينة','Retained Earnings':'الأرباح المحتجزة','Dividends':'الأرباح الموزعة','Stock Split':'تجزئة الأسهم','Par Value':'القيمة الاسمية',
  'Current Ratio':'نسبة التداول','Quick Ratio':'نسبة السيولة السريعة','Debt to Equity':'نسبة الدين إلى حقوق الملكية','Return on Assets':'العائد على الأصول','Return on Equity':'العائد على حقوق الملكية','Gross Profit Margin':'هامش الربح الإجمالي','Net Profit Margin':'هامش صافي الربح','Inventory Turnover':'معدل دوران المخزون','Receivables Turnover':'معدل دوران الذمم المدينة','Working Capital':'رأس المال العامل',
  'Accrual Basis':'أساس الاستحقاق','Cash Basis':'الأساس النقدي','Going Concern':'مبدأ الاستمرارية','Fair Value':'القيمة العادلة','Book Value':'القيمة الدفترية','Materiality':'الأهمية النسبية','Consistency':'الاتساق','Comparability':'قابلية المقارنة','Faithful Representation':'التمثيل الصادق','Relevance':'الملاءمة',
  'Variable Cost':'التكلفة المتغيرة','Fixed Cost':'التكلفة الثابتة','Mixed Cost':'التكلفة المختلطة','Semi-Variable Cost':'التكلفة شبه المتغيرة','Step Cost':'التكلفة المتدرجة','Relevant Range':'النطاق المناسب',
  'Direct Materials':'المواد المباشرة','Direct Labor':'العمالة المباشرة','Manufacturing Overhead':'التكاليف الصناعية غير المباشرة','Indirect Materials':'المواد غير المباشرة','Indirect Labor':'العمالة غير المباشرة',
  'Standard Costing':'التكاليف المعيارية','Normal Costing':'التكاليف الاعتيادية','Actual Costing':'التكاليف الفعلية','Predetermined Overhead Rate':'معدل التحميل المحدد مسبقاً','Allocation Base':'أساس التوزيع','Cost Driver':'محرك التكلفة',
  'Over-Applied Overhead':'تحميل زائد للتكاليف غير المباشرة','Under-Applied Overhead':'تحميل ناقص للتكاليف غير المباشرة','Absorption Costing':'التكاليف الكاملة','Variable Costing':'التكاليف المتغيرة المباشرة',
  'Product Cost':'تكلفة المنتج','Period Cost':'تكلفة المرحلة','Cost of Goods Sold':'تكلفة البضاعة المباعة','Process Costing':'تكاليف المراحل','Job Order Costing':'تكاليف الأوامر الإنتاجية',
  'Activity-Based Costing':'التكاليف المبنية على الأنشطة','Cost Pool':'مجمع التكاليف','Contribution Margin':'هامش المساهمة','Breakeven Point':'نقطة التعادل','Sales Mix':'مزيج المبيعات',
  'Contribution Margin Ratio':'نسبة هامش المساهمة','Fixed Overhead':'التكاليف الثابتة غير المباشرة','Variable Overhead':'التكاليف المتغيرة غير المباشرة','Flexible Budget':'الموازنة المرنة','Static Budget':'الموازنة الثابتة',
  'Favorable Variance':'انحراف ملائم','Unfavorable Variance':'انحراف غير ملائم','Price Variance':'انحراف السعر','Quantity Variance':'انحراف الكمية','Labor Rate Variance':'انحراف معدل الأجر','Labor Efficiency Variance':'انحراف كفاءة العمل',
  'Spending Variance':'انحراف الإنفاق','Production Volume Variance':'انحراف حجم الإنتاج','Return on Investment':'العائد على الاستثمار','Residual Income':'الدخل المتبقي','Required Rate of Return':'معدل العائد المطلوب',
  'Sunk Cost':'التكلفة الغارقة','Opportunity Cost':'تكلفة الفرصة البديلة','Avoidable Cost':'التكلفة القابلة للتجنب','Unavoidable Cost':'التكلفة غير القابلة للتجنب','Differential Cost':'التكلفة التفاضلية','Incremental Cost':'التكلفة الإضافية',
  'Marginal Cost':'التكلفة الحدية','Marginal Revenue':'الإيراد الحدي','Management by Exception':'الإدارة بالاستثناء','Variance Analysis':'تحليل الانحرافات','Customer Profitability':'ربحية العميل','Segment':'قطاع الأعمال',
  // ── Section A additions ──
  'Chart of Accounts':'دليل الحسابات','Double-Entry Accounting':'محاسبة القيد المزدوج','Source Document':'المستند المصدري','Posting':'الترحيل','Footing':'مجموع العمود','Cross-Referencing':'الإسناد المتقاطع','Nominal Account':'حساب اسمي','Real Account':'حساب حقيقي','Permanent Account':'حساب دائم','Temporary Account':'حساب مؤقت',
  'Reversing Entry':'قيد عكسي','Post-Closing Trial Balance':'ميزان المراجعة بعد الإقفال','Contra Account':'حساب مقابل','Natural Balance':'الرصيد الطبيعي','Normal Balance':'الرصيد الاعتيادي','Ledger':'دفتر الأستاذ','Subsidiary Ledger':'دفتر الأستاذ المساعد','Control Account':'الحساب الضابط',
  'Cash Equivalent':'مكافئ النقد','Petty Cash Fund':'صندوق المصروفات النثرية','Cash Over and Short':'زيادة أو نقص الصندوق','Imprest System':'نظام الاحتياطي الثابت','Electronic Funds Transfer':'التحويل الإلكتروني للأموال',
  'Accounts Receivable Turnover':'معدل دوران الذمم المدينة','Days Sales Outstanding':'أيام بيع الذمم','Factoring':'تحويل الذمم','Direct Write-Off Method':'طريقة الشطب المباشر','Allowance Method':'طريقة المخصص',
  'Periodic Inventory System':'نظام الجرد الدوري','Perpetual Inventory System':'نظام الجرد المستمر','Beginning Inventory':'مخزون أول المدة','Ending Inventory':'مخزون آخر المدة','Purchases':'المشتريات','Purchase Returns':'مردودات المشتريات','Purchase Discounts':'خصومات الشراء',
  'Freight-In':'تكلفة الشحن الوارد','Freight-Out':'تكلفة الشحن الصادر','FOB Shipping Point':'تسليم نقطة الشحن','FOB Destination':'تسليم نقطة الوصول','Consignment':'البضاعة المأخوذة للبيع بالعمولة',
  'Useful Life':'العمر الإنتاجي','Salvage Value':'القيمة المتبقية','Book Value Net':'صافي القيمة الدفترية','Capital Expenditure':'إنفاق رأسمالي','Revenue Expenditure':'إنفاق إيرادي','Gain on Disposal':'ربح التصرف في الأصل','Loss on Disposal':'خسارة التصرف في الأصل',
  'Natural Resources':'الموارد الطبيعية','Depletion':'نضوب الموارد','Depletion Rate':'معدل النضوب','Research and Development':'البحث والتطوير','Patent':'براءة الاختراع','Copyright':'حق المؤلف','Trademark':'العلامة التجارية','Franchise':'حق الامتياز',
  'Current Asset':'أصل متداول','Non-Current Asset':'أصل غير متداول','Current Liability':'التزام متداول','Non-Current Liability':'التزام غير متداول','Long-Term Debt':'الديون طويلة الأجل','Mortgage Payable':'قرض الرهن العقاري',
  // ── Section B additions ──
  'Classified Balance Sheet':'قائمة المركز المالي المصنفة','Multi-Step Income Statement':'قائمة الدخل متعددة الخطوات','Single-Step Income Statement':'قائمة الدخل ذات الخطوة الواحدة','Earnings Per Share':'ربحية السهم','Price-Earnings Ratio':'نسبة السعر إلى الأرباح','Dividend Yield':'عائد الأرباح الموزعة','Dividend Payout Ratio':'نسبة توزيع الأرباح',
  'Horizontal Analysis':'التحليل الأفقي','Vertical Analysis':'التحليل الرأسي','Common-Size Statement':'القائمة المالية بالنسب المئوية','Trend Analysis':'تحليل الاتجاهات','Benchmarking':'المقارنة المعيارية',
  'Acid-Test Ratio':'نسبة الاختبار الحمضي','Cash Ratio':'نسبة النقدية','Operating Cash Flow Ratio':'نسبة التدفق النقدي التشغيلي','Days Payable Outstanding':'أيام الدفع المستحقة','Days Inventory Outstanding':'أيام المخزون المستحقة','Cash Conversion Cycle':'دورة تحويل النقد',
  'Times Interest Earned':'نسبة تغطية الفوائد','Debt Service Coverage':'تغطية خدمة الدين','Capitalization Ratio':'نسبة الرسملة','Equity Multiplier':'مضاعف حقوق الملكية','Financial Leverage':'الرافعة المالية',
  'Operating Leverage':'الرافعة التشغيلية','Asset Turnover':'معدل دوران الأصول','Fixed Asset Turnover':'معدل دوران الأصول الثابتة','Net Asset Turnover':'معدل دوران صافي الأصول',
  'Operating Profit Margin':'هامش الربح التشغيلي','EBITDA':'الأرباح قبل الفوائد والضرائب والإهلاك','Return on Capital Employed':'العائد على رأس المال المستخدم','DuPont Analysis':'تحليل دوبونت',
  'Face Value':'القيمة الاسمية للسند','Carrying Value':'القيمة المحاسبية','Effective Interest Rate':'معدل الفائدة الفعلي','Stated Interest Rate':'معدل الفائدة المعلن','Market Rate':'معدل السوق','Amortization of Bond':'استهلاك السند',
  'Treasury Stock Method':'طريقة أسهم الخزينة','Book Value Per Share':'القيمة الدفترية للسهم','Market Value Per Share':'القيمة السوقية للسهم','Stock Dividend':'توزيع أسهم مجانية','Cash Dividend':'توزيع أرباح نقدية',
  'Operating Activities':'الأنشطة التشغيلية','Investing Activities':'الأنشطة الاستثمارية','Financing Activities':'أنشطة التمويل','Indirect Method':'الطريقة غير المباشرة','Direct Method':'الطريقة المباشرة','Free Cash Flow':'التدفق النقدي الحر',
  // ── Section C additions ──
  'Master Budget':'الموازنة الرئيسية','Operating Budget':'الموازنة التشغيلية','Financial Budget':'الموازنة المالية','Capital Budget':'الموازنة الرأسمالية','Cash Budget':'موازنة النقدية','Budgeted Balance Sheet':'الميزانية العمومية التقديرية',
  'Sales Budget':'موازنة المبيعات','Production Budget':'موازنة الإنتاج','Direct Materials Budget':'موازنة المواد المباشرة','Direct Labor Budget':'موازنة العمالة المباشرة','Overhead Budget':'موازنة التكاليف غير المباشرة','Selling and Administrative Budget':'موازنة البيع والإدارة',
  'Zero-Based Budgeting':'الموازنة على أساس الصفر','Activity-Based Budgeting':'الموازنة القائمة على الأنشطة','Incremental Budgeting':'الموازنة التراكمية','Rolling Budget':'الموازنة المتجددة','Continuous Budget':'الموازنة المستمرة',
  'Budget Variance':'انحراف الموازنة','Budget Slack':'الفجوة الموازناتية','Participative Budgeting':'الموازنة التشاركية','Top-Down Budgeting':'الموازنة من أعلى إلى أسفل','Bottom-Up Budgeting':'الموازنة من أسفل إلى أعلى',
  // ── Section D additions ──
  'Joint Cost':'التكلفة المشتركة','By-Product':'المنتج الثانوي','Split-Off Point':'نقطة الانفصال','Net Realizable Value Method':'طريقة صافي القيمة القابلة للتحقق','Physical Units Method':'طريقة الوحدات الطبيعية',
  'Equivalent Units':'الوحدات المكافئة','Weighted Average Method':'طريقة المتوسط المرجح','FIFO Method':'طريقة الوارد أولاً صادر أولاً','Cost of Production Report':'تقرير تكلفة الإنتاج','Department':'القسم الإنتاجي',
  'Throughput Costing':'تكاليف الإنتاجية','Life-Cycle Costing':'التكاليف على مدى دورة الحياة','Target Costing':'التكلفة المستهدفة','Kaizen Costing':'تكلفة التحسين المستمر','Value Engineering':'هندسة القيمة',
  'Transfer Price':'سعر التحويل الداخلي','Negotiated Transfer Price':'سعر التحويل التفاوضي','Market-Based Transfer Price':'سعر التحويل السوقي','Cost-Based Transfer Price':'سعر التحويل على أساس التكلفة',
  'Balanced Scorecard':'بطاقة الأداء المتوازن','Key Performance Indicator':'مؤشر الأداء الرئيسي','Benchmarking':'المقارنة المعيارية','Economic Value Added':'القيمة الاقتصادية المضافة','Market Value Added':'القيمة السوقية المضافة',
  'Make or Buy Decision':'قرار الصنع أو الشراء','Special Order':'الطلب الخاص','Product Mix Decision':'قرار مزيج المنتجات','Sell or Process Further':'البيع أو الإكمال','Segment Margin':'هامش القطاع','Traceable Fixed Cost':'التكلفة الثابتة القابلة للتتبع',
  'Sensitivity Analysis':'تحليل الحساسية','Margin of Safety':'هامش الأمان','Degree of Operating Leverage':'درجة الرافعة التشغيلية','CVP Analysis':'تحليل التكلفة والحجم والربح',
  // ── Section E additions ──
  'IMA':'معهد محاسبي الإدارة','Code of Ethics':'مدونة الأخلاقيات','Integrity':'النزاهة','Objectivity':'الموضوعية','Confidentiality':'السرية','Competence':'الكفاءة المهنية',
  'Conflict of Interest':'تعارض المصالح','Whistleblowing':'الإبلاغ عن المخالفات','Fiduciary Duty':'الواجب الائتماني','Due Diligence':'العناية الواجبة','Professional Skepticism':'الشك المهني',
  'Corporate Governance':'حوكمة الشركات','Audit Committee':'لجنة المراجعة','Independent Auditor':'المدقق المستقل','Internal Auditor':'المدقق الداخلي','Sarbanes-Oxley Act':'قانون ساربينز-أوكسلي',
  'Fraud':'الاحتيال','Embezzlement':'الاختلاس','Money Laundering':'غسيل الأموال','Bribery':'الرشوة','Whistleblower Protection':'حماية المبلغين عن المخالفات',
  'Ethical Dilemma':'معضلة أخلاقية','Stakeholder':'أصحاب المصلحة','Corporate Social Responsibility':'المسؤولية الاجتماعية للشركات','Sustainability':'الاستدامة','Triple Bottom Line':'الخط السفلي الثلاثي',
  // ── BATCH 2026-08-25-01: def-block audit additions ──
  'Fraud Triangle':'مثلث الاحتيال','Imputed Cost':'التكلفة الافتراضية','Investment Center':'مركز الاستثمار','Make-or-Buy Decision':'قرار الصنع أو الشراء','Marginal Analysis':'التحليل الحدي','Over-costed Product':'منتج محمّل بتكلفة زائدة','Under-costed Product':'منتج محمّل بتكلفة ناقصة','Production-Volume Variance':'انحراف حجم الإنتاج','Relevant Cost':'التكلفة الملائمة','Sales Volume Variance':'انحراف حجم المبيعات','Sell-or-Process-Further Decision':'قرار البيع أو الإكمال','Semi-Fixed Cost':'التكلفة شبه الثابتة','Standard Cost':'التكلفة المعيارية','Target Profit Volume':'حجم الربح المستهدف','Value Chain':'سلسلة القيمة',
  // ── BATCH 2026-08-25-01: broader table/heading audit additions ──
  'Sole Proprietorship':'المنشأة الفردية','Partnership':'شركة تضامن','Corporation':'شركة مساهمة','Public Company':'شركة عامة مطروحة للاكتتاب','Private Company':'شركة خاصة',
  'Physical Custody':'العهدة المادية','Recordkeeping':'مسك السجلات','Reconciliation':'المطابقة','Authorization':'التفويض','Logical Security':'الأمن المنطقي',
  'Carrying Costs':'تكاليف الاحتفاظ بالمخزون','Ordering Costs':'تكاليف الطلب','Stockout Costs':'تكاليف نفاد المخزون','Shrinkage':'عجز المخزون','Economic Order Quantity':'الكمية الاقتصادية للطلب','Just-in-Time':'الإنتاج في الوقت المحدد','Materials Requirements Planning':'تخطيط احتياجات المواد',
  'Sum-of-Years\'-Digits':'طريقة مجموع أرقام السنين',
  'Days\' Sales in Inventory':'أيام بيع المخزون','Days\' Sales in Receivables':'أيام تحصيل الذمم المدينة','Days\' Purchases in Payables':'أيام سداد الذمم الدائنة','Interest Coverage Ratio':'نسبة تغطية الفوائد','Long-Term Debt to Equity Ratio':'نسبة الدين طويل الأجل إلى حقوق الملكية','Net Working Capital Ratio':'نسبة صافي رأس المال العامل','Debt to Total Assets Ratio':'نسبة الدين إلى إجمالي الأصول','Quick (Acid Test) Ratio':'نسبة السيولة السريعة (الاختبار الحمضي)',
  'Declaration Date':'تاريخ الإعلان','Record Date':'تاريخ الاستحقاق','Payment Date':'تاريخ الدفع',
  'Cost Center':'مركز التكلفة','Profit Center':'مركز الربح','Revenue Center':'مركز الإيراد','Consultative Budgeting':'الموازنة الاستشارية',
  'Plantwide Allocation':'التوزيع على مستوى المصنع','Departmental Allocation':'التوزيع على مستوى الأقسام',
  'Corruption':'الفساد','Espionage':'التجسس','Ponzi Scheme':'مخطط بونزي',
  // BATCH 2026-09-23-02 (#2): Section 2 tooltip coverage
  'Liquidity':'السيولة','Solvency':'الملاءة المالية','Net Working Capital':'صافي رأس المال العامل','EBIT':'الأرباح قبل الفوائد والضرائب','Operating Cycle':'الدورة التشغيلية','Common-Size':'القوائم ذات الحجم الموحد (نسب مئوية)','Ratio Analysis':'تحليل النسب المالية','Industry Average':'متوسط الصناعة','Marketable Securities':'الأوراق المالية القابلة للتداول','Fixed-Charge Coverage Ratio':'نسبة تغطية الأعباء الثابتة','Fixed Charges':'الأعباء الثابتة','Degree of Financial Leverage':'درجة الرافعة المالية','Financial Leverage Ratio':'نسبة الرافعة المالية','Window Dressing':'تجميل القوائم المالية','Additional Paid-in Capital':'علاوة الإصدار','Net Sales':'صافي المبيعات','Gross Profit':'مجمل الربح','Operating Income':'الدخل التشغيلي','Net Income':'صافي الدخل','Total Assets':'إجمالي الأصول','Current Assets':'الأصول المتداولة','Current Liabilities':'الالتزامات المتداولة','Prepaid Expenses':'المصروفات المدفوعة مقدماً','Operating Cash Flow':'التدفق النقدي التشغيلي','Credit Sales':'المبيعات الآجلة','Credit Purchases':'المشتريات الآجلة','Capital Structure':'هيكل رأس المال','Interest Expense':'مصروف الفوائد','Market Price':'سعر السوق','Payables Turnover':'معدل دوران الذمم الدائنة','Loan Covenant':'شرط عقد القرض','Historical Cost':'التكلفة التاريخية',
  // BATCH 2026-09-23-03 (#2): Section 1 tooltip coverage
  'T-Account':'حساب على شكل حرف T','Compound Journal Entry':'قيد مركّب','Running Balance':'الرصيد الجاري','General Journal':'دفتر اليومية العامة','Credit Balance':'رصيد دائن','Debit Balance':'رصيد مدين','Purchase Return':'مردودات المشتريات','Shipping-out Expense':'مصروف الشحن للعملاء','Salaries Expense':'مصروف الرواتب','Utilities Expense':'مصروف المرافق','Adjusted Trial Balance':'ميزان المراجعة المعدّل','Unadjusted Trial Balance':'ميزان المراجعة غير المعدّل','Income Summary':'حساب ملخص الدخل','Float':'الفترة العائمة (فرق توقيت النقدية)','Collection Float':'الفترة العائمة للتحصيل','Disbursement Float':'الفترة العائمة للمدفوعات','Lockbox':'صندوق بريد التحصيل المصرفي','Electronic Data Interchange':'التبادل الإلكتروني للبيانات','Minimum Cash Balance':'الحد الأدنى لرصيد النقدية','Cash Discount':'خصم السداد النقدي','Credit Policy':'سياسة الائتمان','Credit Standards':'معايير منح الائتمان','Credit Terms':'شروط الائتمان','Recourse':'حق الرجوع','Three-Way Match':'المطابقة الثلاثية','Purchase Order':'أمر الشراء','Receiving Report':'تقرير الاستلام','Purchase Requisition':'طلب الشراء','Bad Debts':'الديون المعدومة','Stockout':'نفاد المخزون','Safety Stock':'مخزون الأمان','Reorder Point':'نقطة إعادة الطلب','Lead Time':'فترة التوريد','Other Comprehensive Income':'الدخل الشامل الآخر','Accumulated Other Comprehensive Income':'الدخل الشامل الآخر المتراكم','Comprehensive Income':'الدخل الشامل','Foreign Currency Translation':'ترجمة العملات الأجنبية','Available-for-Sale':'متاحة للبيع','Cost of Capital':'تكلفة رأس المال','Dividends Payable':'توزيعات أرباح مستحقة الدفع','Deferred Revenue':'إيراد مؤجل','Cash Equivalents':'ما يعادل النقدية','Journalizing':'التسجيل في اليومية',
  // BATCH 2026-09-23-04 (#2): Section 5 tooltip coverage
  'Credibility':'المصداقية','Honesty':'الأمانة','Fairness':'العدالة','Responsibility':'المسؤولية','Ethics Helpline':'الخط الساخن للاستشارات الأخلاقية','Disciplinary Action':'الإجراء التأديبي','Confidential Information':'المعلومات السرية','Legal Counsel':'المستشار القانوني','Code of Conduct':'مدونة السلوك','Ethical Culture':'الثقافة الأخلاقية','Statement of Ethical Professional Practice':'بيان الممارسة المهنية الأخلاقية','Chain of Management':'التسلسل الإداري'
};

// ─── DICTIONARY DATA ──────────────────────────────────────────────────────────
let FMAA_DICT=[];
function escRx(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
// BATCH 2026-09-23 (#1) — single-pass term highlighting.
// The old version ran one regex per dictionary term (377 passes). After a long
// term such as "Inventory Turnover" was wrapped, the shorter "Inventory" still
// matched inside the wrapped text, producing nested spans and the WRONG Arabic
// tooltip on tap. One combined alternation (longest terms first) consumes each
// region of text exactly once, so nesting is impossible — and it is ~377× fewer
// regex executions per lesson render. Keys are matched against the HTML-escaped
// text, so terms containing "&" (e.g. "R&D") now match too.
let _termRx=null,_termMap=null,_termCount=-1;
function _buildTermIndex(){
  const keys=Object.keys(TERM_DICT);
  _termMap=new Map();
  const escKeys=keys.map(k=>{const ek=esc(k);_termMap.set(ek.toLowerCase(),TERM_DICT[k]);return ek;})
    .sort((a,b)=>b.length-a.length);
  _termRx=new RegExp('\\b(?:'+escKeys.map(escRx).join('|')+')\\b','gi');
  _termCount=keys.length;
}
function highlightTerms(text){
  if(!_termRx||_termCount!==Object.keys(TERM_DICT).length)_buildTermIndex();
  // Tooltip only the FIRST occurrence of each term per text block — repeated
  // dotted underlines on common terms (e.g. "net income") add visual noise
  // without adding meaning. (BATCH 2026-09-23-02)
  const seen=new Set();
  return esc(text).replace(_termRx,m=>{
    const key=m.toLowerCase();
    if(seen.has(key))return m;seen.add(key);
    const ar=_termMap.get(key);
    return ar?`<span class="ar-term" onclick="toggleTip(this)">${m}<span class="ar-tip">${ar}</span></span>`:m;
  });
}
function toggleTip(el){
  // Get or create the global popover element
  let pop=document.getElementById('ar-popover');
  if(!pop){pop=document.createElement('div');pop.id='ar-popover';document.body.appendChild(pop);}
  const tip=el.querySelector('.ar-tip');if(!tip)return;
  const ar=tip.textContent||tip.innerText||'';
  // If this term's popover is already showing, hide it
  if(pop.style.display==='block'&&pop._srcEl===el){pop.style.display='none';pop._srcEl=null;return;}
  pop.textContent=ar;pop._srcEl=el;
  // Position relative to the clicked element
  const rect=el.getBoundingClientRect();
  pop.style.display='block';
  const pw=pop.offsetWidth||160,ph=pop.offsetHeight||28;
  const vw=window.innerWidth,vh=window.innerHeight;
  let left=rect.left+rect.width/2-pw/2;
  let top=rect.top-ph-8;
  // Flip below if not enough room above
  if(top<8)top=rect.bottom+8;
  // Clamp horizontally
  if(left<8)left=8;
  if(left+pw>vw-8)left=vw-pw-8;
  pop.style.left=left+'px';pop.style.top=top+'px';
  // Auto-dismiss on next click anywhere
  function dismiss(e){if(e.target!==el){pop.style.display='none';pop._srcEl=null;document.removeEventListener('click',dismiss,true);}}
  setTimeout(()=>document.addEventListener('click',dismiss,true),10);
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function sect(id){return S.find(s=>s.id===id);}
function getPct(){return Math.round(STATE.progress.done.length/TOTAL_LESSONS*100);}
function getAcc(){const{mcqTotal,mcqRight}=STATE.progress;return mcqTotal>0?Math.round(mcqRight/mcqTotal*100):0;}
function lessonDone(lid){return _getDoneSet().has(lid);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function expFor(q,chosen){if(chosen!==null&&chosen!==q.a&&q.wrongWhy&&q.wrongWhy[chosen])return q.wrongWhy[chosen];return q.e;}
// BATCH: on a wrong answer, show BOTH the distractor-specific reason (wrongWhy) AND the
// full step-by-step correct-answer explanation (q.e) — previously expFor() silently dropped
// q.e whenever wrongWhy existed, so students never saw the worked-out correct answer.
function explanationBody(q,chosen){
  if(chosen===null)return'';
  if(chosen===q.a)return`<div>${esc(q.e||'')}</div>`;
  const ww=(q.wrongWhy&&q.wrongWhy[chosen])?q.wrongWhy[chosen]:'';
  let html='';
  if(ww)html+=`<div>${esc(ww)}</div>`;
  if(q.e)html+=`<div style="margin-top:${ww?'10px':'0'};padding-top:${ww?'10px':'0'};border-top:${ww?'1px solid rgba(0,0,0,.08)':'none'}"><div style="font-weight:700;color:#186A3B;font-size:11px;letter-spacing:.5px;margin-bottom:4px">✅ CORRECT ANSWER EXPLAINED</div>${esc(q.e)}</div>`;
  return html;
}
function dataTableHTML(q){if(!q.data||!q.data.length)return'';const rows=q.data.map(r=>`<tr><td style="padding:6px 10px;border-bottom:.5px solid #ececec;color:#333">${esc(r[0])}</td><td style="padding:6px 10px;border-bottom:.5px solid #ececec;text-align:right;font-weight:500">${esc(r[1])}</td></tr>`).join('');return`<table style="width:100%;border-collapse:collapse;margin:0 0 16px;background:#faf9f5;border:.5px solid #e0e0d8;border-radius:8px;overflow:hidden;font-size:13px">${rows}</table>`;}
// ── Stem formatting ──────────────────────────────────────────────────────────
// Turns a raw question stem into HTML: (1) prose gets a line break at each
// sentence end (. ? !) followed by a capital/number/quote, but NOT inside
// decimals like $88.98; (2) any run of '|'-delimited lines becomes an aligned
// table. Lookahead-only regex (no lookbehind) for broad Safari/iOS support.
function fmtProseLine(l){
  if(!l||!l.trim())return'';
  const marked=l.replace(/([.?!])\s+(?=[A-Z0-9"'(])/g,'$1\u0001');
  return marked.split('\u0001').map(s=>esc(s)).join('<br>');
}
// BATCH 2026-07-22-01 (#3): a header row used to be recognised only when its
// label was exactly "Columns". Stems that name the header ("Department — Columns:",
// "Unit Levels — Columns:") therefore rendered their column headings as ordinary
// data, so the figures underneath had nothing labelling them. A label is now a
// header when it IS "Columns" or ENDS with "Columns"; the trailing marker is
// stripped so the leading cell still shows the name ("Department", "Unit Levels").
function renderStemTable(blk){
  const rows=blk.map(line=>{
    const cells=line.split('|').map(c=>c.trim());
    let first=cells[0]||'',label='';
    const ci=first.indexOf(':');
    if(ci!==-1){label=first.slice(0,ci).trim();first=first.slice(ci+1).trim();}
    const vals=[first,...cells.slice(1)];
    const header=/(^|[\s—–-])columns$/i.test(label);
    if(header)label=label.replace(/[\s—–-]*columns$/i,'').trim();
    return {label,vals,header};
  });
  let ncols=Math.max.apply(null,rows.map(r=>r.vals.length));
  // BATCH 2026-07-22-01 (#4): a single-value table has to be written "Label: | value"
  // because fmtStem only treats a line as table content when it contains a pipe.
  // That leaves value column 0 blank on every row and rendered as an empty column.
  // Drop any value column that is empty in every row.
  const keep=[];for(let c=0;c<ncols;c++){if(rows.some(r=>(r.vals[c]||'').trim()!==''))keep.push(c);}
  rows.forEach(r=>{r.vals=keep.map(c=>r.vals[c]!=null?r.vals[c]:'');});
  ncols=keep.length;
  const body=rows.map(r=>{
    const isH=r.header;
    const lab=`<td style="padding:6px 10px;border-bottom:.5px solid #ececec;text-align:left;color:${isH?'#555':'#333'};font-weight:${isH?'600':'500'}">${esc(r.label)}</td>`;
    let vc='';for(let c=0;c<ncols;c++){const v=r.vals[c]!=null?r.vals[c]:'';vc+=`<td style="padding:6px 10px;border-bottom:.5px solid #ececec;text-align:right;white-space:nowrap;color:${isH?'#555':'#1a1a1a'};font-weight:${isH?'600':'400'}">${esc(v)}</td>`;}
    return `<tr>${lab}${vc}</tr>`;
  }).join('');
  return `<div style="overflow-x:auto;margin:2px 0 14px"><table style="width:100%;border-collapse:collapse;background:#faf9f5;border:.5px solid #e0e0d8;border-radius:8px;overflow:hidden;font-size:13px">${body}</table></div>`;
}
function fmtStem(raw){
  const lines=String(raw==null?'':raw).split('\n');
  let html='',i=0,prevWasTable=false;
  while(i<lines.length){
    if(lines[i].indexOf('|')!==-1){
      const blk=[];while(i<lines.length&&lines[i].indexOf('|')!==-1){blk.push(lines[i]);i++;}
      html+=renderStemTable(blk);prevWasTable=true;continue;
    }
    const frag=fmtProseLine(lines[i]);i++;
    if(prevWasTable){html+=frag;prevWasTable=false;}      // table margin handles the gap
    else{html+=(html?'<br>':'')+frag;}                    // blank source line → paragraph gap
  }
  return html;
}
function safePhotoURL(u){if(typeof u!=='string')return'';return(/^https:\/\/res\.cloudinary\.com\//.test(u)||/^data:image\//.test(u))?u:'';}
function getStudyStreak(){return loadStreak().count||0;}
function timeAgo(iso){if(!iso)return'';try{const diff=Date.now()-new Date(iso).getTime();const m=Math.floor(diff/60000);if(m<1)return'just now';if(m<60)return`${m}m ago`;const h=Math.floor(m/60);if(h<24)return`${h}h ago`;const d=Math.floor(h/24);if(d<7)return`${d}d ago`;return new Date(iso).toLocaleDateString();}catch{return '';}}
function isInstructor(){return STATE.user&&STATE.user.uid===INSTRUCTOR_UID;}

// ─── FONT SIZE / DAILY GOAL ───────────────────────────────────────────────
// BATCH 2026-09-02-01 — collapsible desktop sidebar (state persists per device)
function loadNavCollapsed(){try{return localStorage.getItem('fmaa-nav-collapsed-v1')==='1';}catch{return false;}}
function applyNavCollapsed(){document.body.classList.toggle('nav-collapsed',!!STATE.navCollapsed);}
function toggleNavCollapse(){STATE.navCollapsed=!STATE.navCollapsed;try{localStorage.setItem('fmaa-nav-collapsed-v1',STATE.navCollapsed?'1':'0');}catch{}applyNavCollapsed();}
function loadFontSize(){try{return localStorage.getItem('fmaa-fontsize-v1')||'md';}catch{return 'md';}}
function saveFontSize(v){try{localStorage.setItem('fmaa-fontsize-v1',v);}catch{}STATE.fontSize=v;applyFontSize();}
function applyFontSize(){const c=document.getElementById('content-area');if(!c)return;const map={sm:'0.9',md:'1',lg:'1.15'};c.style.setProperty('--fs',map[STATE.fontSize]||'1');c.style.zoom='';}
function loadDailyGoal(){try{const v=parseInt(localStorage.getItem('fmaa-goal-v1'));return v>0?v:30;}catch{return 30;}}
function saveDailyGoal(mins){const v=Math.max(5,Math.min(240,parseInt(mins)||30));try{localStorage.setItem('fmaa-goal-v1',String(v));}catch{}STATE.dailyGoalMinutes=v;if(STATE.user)db.collection('fmaa-students').doc(STATE.user.uid).set({dailyGoalMinutes:v},{merge:true}).catch(()=>{});}
function todayStudyMinutes(){const st=loadStudyTime();const today=new Date().toDateString();return st.todayDate===today?(st.todayMinutes||0):0;}

// ─── NOTES CONSOLIDATED ──────────────────────────────────────────────────
function buildAllNotes(){const out=[];S.forEach(sec=>{sec.lessons.forEach(l=>{const t=loadLessonNote(l.id);if(t&&t.trim())out.push({lessonId:l.id,lessonTitle:l.title,sec,text:t.trim()});});});return out;}

// ─── FLASHCARDS ──────────────────────────────────────────────────────────
async function buildAllFlashcards(){await Promise.all([1,2,3,4,5].map(i=>ensureLessons(i)));const cards=[];S.forEach(sec=>{sec.lessons.forEach(l=>{(l.blocks||[]).forEach((b,i)=>{if(b.t==='def'&&b.term){cards.push({id:`${l.id}:def:${i}`,type:'def',front:b.term,back:b.v||'',sec,lessonId:l.id,lessonTitle:l.title});}else if(b.t==='f'&&b.l){cards.push({id:`${l.id}:f:${i}`,type:'f',front:b.l,back:(b.v||'').replace(/\n/g,'\n'),sec,lessonId:l.id,lessonTitle:l.title});}});});});return cards;}
function loadFlashReviewSet(){try{const d=localStorage.getItem('fmaa-flash-review-v1');return d?JSON.parse(d):[];}catch{return[];}}
function saveFlashReviewSet(arr){try{localStorage.setItem('fmaa-flash-review-v1',JSON.stringify(arr));}catch{}}
function toggleFlashReview(cardId){const rs=loadFlashReviewSet();const i=rs.indexOf(cardId);if(i>=0)rs.splice(i,1);else rs.push(cardId);saveFlashReviewSet(rs);}
async function ensureFlashcards(){if(STATE.flashcards&&STATE.flashcards.length)return;STATE.flashcards=await buildAllFlashcards();}
function filteredFlashcards(){const all=STATE.flashcards||[];const f=STATE.flashcardsFilter;const mode=STATE.flashcardsMode;let out=all;if(f!=='all'){const sid=parseInt(f);out=out.filter(c=>c.sec&&c.sec.id===sid);}if(mode==='review'){const rs=new Set(loadFlashReviewSet());out=out.filter(c=>rs.has(c.id));}return out;}
function flashNext(){const list=filteredFlashcards();if(!list.length)return;STATE.flashcardsIdx=(STATE.flashcardsIdx+1)%list.length;STATE.flashcardsFlipped=false;render();}
function flashPrev(){const list=filteredFlashcards();if(!list.length)return;STATE.flashcardsIdx=(STATE.flashcardsIdx-1+list.length)%list.length;STATE.flashcardsFlipped=false;render();}
function flashFlip(){STATE.flashcardsFlipped=!STATE.flashcardsFlipped;render();}
function flashSetFilter(v){STATE.flashcardsFilter=v;STATE.flashcardsIdx=0;STATE.flashcardsFlipped=false;render();}
function flashSetMode(v){STATE.flashcardsMode=v;STATE.flashcardsIdx=0;STATE.flashcardsFlipped=false;render();}
function flashMarkReview(cardId){toggleFlashReview(cardId);showToast('Marked for review','info',1500);render();}
function flashMarkKnow(cardId){const rs=loadFlashReviewSet();const i=rs.indexOf(cardId);if(i>=0){rs.splice(i,1);saveFlashReviewSet(rs);}flashNext();}
let _flashTouchX=0,_flashTouchY=0;
function flashTouchStart(e){const t=e.touches[0];_flashTouchX=t.clientX;_flashTouchY=t.clientY;}
function flashTouchEnd(e,cardId){
  const t=e.changedTouches[0];const dx=t.clientX-_flashTouchX;const dy=t.clientY-_flashTouchY;
  if(Math.abs(dx)<50||Math.abs(dy)>60)return; // Not a horizontal swipe
  e.preventDefault();e.stopPropagation();
  const card=document.getElementById('flash-card-swipeable');
  if(dx>0){if(card){card.style.transition='transform .25s ease,opacity .25s ease';card.style.transform='translateX(120%) rotate(15deg)';card.style.opacity='0';}setTimeout(()=>flashMarkKnow(cardId),200);}
  else{if(card){card.style.transition='transform .25s ease,opacity .25s ease';card.style.transform='translateX(-120%) rotate(-15deg)';card.style.opacity='0';}setTimeout(()=>flashMarkReview(cardId),200);}
}

// ─── ACTUAL TEACHING LOG (INSTRUCTOR) ────────────────────────────────────
async function loadTeachingLog(){if(!db)return;try{const snap=await db.collection('fmaa-teaching-log').get();STATE.dashTeachingLog=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.date||'')>(a.date||'')?1:-1);STATE.dashTeachingLogLoaded=true;if(STATE.tab==='dashboard')render();}catch(e){console.warn('Teaching log load failed:',e);STATE.dashTeachingLog=STATE.dashTeachingLog||[];STATE.dashTeachingLogLoaded=true;}}
function toggleTeachingUnit(uid){const u=STATE.dashTeachingDraft.unitIds;const i=u.indexOf(uid);if(i>=0)u.splice(i,1);else u.push(uid);render();}
async function saveTeachingEntry(){const d=STATE.dashTeachingDraft;if(!d.groupCode||!d.lectureId||!d.date||!d.unitIds.length){showToast('Fill group, lecture, date, and select at least one unit.','warning');return;}const _lec=(STATE.dashLectures||[]).find(l=>l.id===d.lectureId);const _lectureTitle=_lec?_lec.title:'';try{await db.collection('fmaa-teaching-log').add({groupCode:d.groupCode.trim().toUpperCase(),lectureId:d.lectureId,lectureTitle:_lectureTitle,date:d.date,unitIds:d.unitIds.slice(),notes:d.notes.trim(),createdAt:new Date().toISOString(),createdBy:STATE.user.uid});showToast('Teaching entry saved ✅','success');STATE.dashTeachingDraft={groupCode:'',lectureId:'',date:'',unitIds:[],notes:''};STATE.dashTeachingLogLoaded=false;await loadTeachingLog();}catch(e){showToast('Error: '+e.message,'error');}}
async function deleteTeachingEntry(id){const ok=await showModal({icon:'🗑️',title:'Delete Entry?',body:'This removes the teaching record. Questions of the Day may change for that group.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});if(!ok)return;try{await db.collection('fmaa-teaching-log').doc(id).delete();STATE.dashTeachingLogLoaded=false;await loadTeachingLog();}catch(e){showToast('Error deleting.','error');}}

// ─── QUESTION OF THE DAY (STUDENT) ───────────────────────────────────────
function _hashCode(s){let h=0;for(let i=0;i<s.length;i++){h=((h<<5)-h+s.charCodeAt(i))|0;}return Math.abs(h);}
function _todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function loadQotdState(){try{const d=localStorage.getItem('fmaa-qotd-v1');return d?JSON.parse(d):{};}catch{return{};}}
function saveQotdState(v){try{localStorage.setItem('fmaa-qotd-v1',JSON.stringify(v));}catch{}}
async function ensureQotd(){const st=loadStudent();if(!st||!st.groupCode||!STATE.user||st.groupCodeStatus==='pending'||st.groupCodeStatus==='rejected')return;const dateKey=_todayKey();const stored=loadQotdState();const key=st.groupCode+'|'+dateKey;const already=stored[key];if(STATE.qotdState.dateKey===dateKey&&STATE.qotdState.question)return;
  try{const schedule=await gsFetchRows(st.groupCode);let taughtSet;if(schedule){taughtSet=new Set(gsTaughtUnits(schedule));}else{const snap=await db.collection('fmaa-teaching-log').where('groupCode','==',st.groupCode.toUpperCase()).get();taughtSet=new Set();snap.docs.forEach(d=>(d.data().unitIds||[]).forEach(u=>taughtSet.add(u)));}if(!taughtSet.size){STATE.qotdState={dateKey,question:null,taughtUnitCount:0,answered:false,selected:null};return;}
    const secIds=[...new Set([...taughtSet].map(u=>parseInt(u.split('-')[0])).filter(n=>n>0))];await Promise.all(secIds.map(i=>ensureQuizzes(i)));const pool=[];S.forEach(sec=>{sec.lessons.forEach(l=>{if(taughtSet.has(l.id)&&l.quizzes&&l.quizzes.length)l.quizzes.forEach(q=>pool.push({...q,secId:sec.id,secTitle:sec.title,secBar:sec.bar,lessonTitle:l.title}));});});if(!pool.length){STATE.qotdState={dateKey,question:null,taughtUnitCount:taughtSet.size,answered:false,selected:null};return;}
    const seed=_hashCode(st.groupCode+'|'+dateKey);const q=shuffleQuestionOptions(pool[seed%pool.length]);STATE.qotdState={dateKey,question:q,taughtUnitCount:taughtSet.size,answered:!!(already&&already.answered),selected:already?already.selected:null};if(STATE.tab==='intro')render();
  }catch(e){console.warn('QoD load failed:',e);}
}
function qotdAnswer(i){const st=loadStudent();if(!st||!st.groupCode)return;const q=STATE.qotdState.question;if(!q||STATE.qotdState.answered)return;STATE.qotdState.selected=i;STATE.qotdState.answered=true;const dateKey=_todayKey();const key=st.groupCode+'|'+dateKey;const stored=loadQotdState();stored[key]={answered:true,selected:i,correct:i===q.a};saveQotdState(stored);const p=STATE.progress;saveProg({...p,mcqTotal:(p.mcqTotal||0)+1,mcqRight:(p.mcqRight||0)+(i===q.a?1:0)});updateStreak();render();}

// ─── LESSON PREV/NEXT ────────────────────────────────────────────────────
function getPrevLesson(secId,lessonId){const si=S.findIndex(s=>s.id===secId);if(si<0)return null;const sec=S[si];const li=sec.lessons.findIndex(l=>l.id===lessonId);if(li>0)return{sec,lesson:sec.lessons[li-1]};if(si>0){const prev=S[si-1];return{sec:prev,lesson:prev.lessons[prev.lessons.length-1]};}return null;}

// ─── SUBTOPIC ACCURACY BREAKDOWN ─────────────────────────────────────────
function subtopicBreakdown(){const ls=STATE.progress.lessonScores||{};const rows=[];S.forEach(sec=>{sec.lessons.forEach(l=>{const sc=ls[l.id];if(sc&&sc.total){const pct=Math.round(sc.correct/sc.total*100);rows.push({sec,lessonTitle:l.title,pct,correct:sc.correct,total:sc.total});}});});return rows;}

// ─── STUDENT DATA ─────────────────────────────────────────────────────────────
function loadStudent(){try{const d=localStorage.getItem('fmaa-student-v1');return d?JSON.parse(d):null;}catch{return null;}}
// BATCH 2026-07-22-02 (#1): this used .set(d) with no merge, so saving a profile
// from a stale local copy overwrote fields only the instructor writes —
// groupCodeStatus could be knocked from 'approved' back to 'pending', and
// approvedBy/approvedAt were deleted outright. Merge instead.
function saveStudent(d){try{localStorage.setItem('fmaa-student-v1',JSON.stringify(d));}catch{}if(STATE.user){db.collection('fmaa-students').doc(STATE.user.uid).set(d,{merge:true}).catch(()=>{});}}
function loadTracker(){try{const d=localStorage.getItem('fmaa-tracker-v1');return d?JSON.parse(d):{};} catch{return{};}}
function saveTracker(d){try{localStorage.setItem('fmaa-tracker-v1',JSON.stringify(d));}catch{}if(STATE.user){db.collection('fmaa-tracker').doc(STATE.user.uid).set(d).catch(()=>{});}}
function setTrackerValue(lessonId,val){const t=loadTracker();if(t[lessonId]===val){delete t[lessonId];}else{t[lessonId]=val;}saveTracker(t);render();}
function resetAll(){saveProg({done:[],lessonScores:{},mcqTotal:0,mcqRight:0});STATE.showReset=false;render();}

// ─── NEXT LESSON HELPER ───────────────────────────────────────────────────────
function getNextLesson(secId,lessonId){
  const si=S.findIndex(s=>s.id===secId);if(si<0)return null;
  const sec=S[si];const li=sec.lessons.findIndex(l=>l.id===lessonId);
  if(li<sec.lessons.length-1)return{sec,lesson:sec.lessons[li+1]};
  if(si<S.length-1){const nextSec=S[si+1];return{sec:nextSec,lesson:nextSec.lessons[0]};}
  return null;
}

// ─── PER-QUESTION TIMER ───────────────────────────────────────────────────────
window._qTimerInterval=null;
function startQTimer(getStartFn){if(window._qTimerInterval)clearInterval(window._qTimerInterval);window._qTimerInterval=setInterval(()=>{const el=document.getElementById('q-timer-val');if(!el){clearInterval(window._qTimerInterval);return;}const elapsed=Date.now()-getStartFn();const s=Math.floor(elapsed/1000),m=Math.floor(s/60);el.textContent=m>0?`${m}m ${s%60<10?'0':''}${s%60}s`:`${s}s`;const badge=document.getElementById('q-timer');if(badge){if(elapsed<60000){badge.style.background='#D5F5E3';badge.style.color='#186A3B';}else if(elapsed<120000){badge.style.background='#FAEEDA';badge.style.color='#854F0B';}else{badge.style.background='#FCEBEB';badge.style.color='#791F1F';}}},500);}
function stopQTimer(){if(window._qTimerInterval){clearInterval(window._qTimerInterval);window._qTimerInterval=null;}}
function fmtTime(ms){if(!ms||ms<0)ms=0;const s=Math.floor(ms/1000),m=Math.floor(s/60);return m>0?`${m}m ${s%60<10?'0':''}${s%60}s`:`${s}s`;}
function timerColor(ms){if(ms<60000)return{bg:'#D5F5E3',color:'#186A3B',dot:'🟢'};if(ms<120000)return{bg:'#FAEEDA',color:'#854F0B',dot:'🟡'};return{bg:'#FCEBEB',color:'#791F1F',dot:'🔴'};}
function timerBadgeHTML(elapsed,answered){if(!answered)return`<span id="q-timer" style="display:inline-flex;align-items:center;gap:5px;background:#f0f0eb;border-radius:6px;padding:3px 10px;font-size:12px;font-weight:500;color:#555">⏱ <span id="q-timer-val">0s</span></span>`;const tc=timerColor(elapsed);return`<span style="display:inline-flex;align-items:center;gap:5px;background:${tc.bg};border-radius:6px;padding:3px 10px;font-size:12px;font-weight:500;color:${tc.color}">${tc.dot} ${fmtTime(elapsed)}</span>`;}

// ─── RENDER LESSON BLOCK ──────────────────────────────────────────────────────
// ─── NEW BATCH HELPERS ───────────────────────────────────────────────────────
// Password reset
async function resetPassword(){
  const email=document.getElementById('auth-email')?.value?.trim()||'';
  if(!email){showToast('Enter your email above first.','warning');return;}
  try{await auth.sendPasswordResetEmail(email);showModal({icon:'📧',title:'Check your email',body:'A password reset link has been sent to '+email+'. Follow the link to set a new password.',type:'success',confirmText:'OK'});}
  catch(e){showModal({icon:'⚠️',title:'Reset failed',body:e.code==='auth/user-not-found'?'No account found with this email.':e.message,type:'warning',confirmText:'OK'});}
}
// CSV export
function _csvEscape(v){if(v==null)return '';const s=String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}
function exportCSV(headers,rows,filename){
  const csv=[headers.map(_csvEscape).join(','),...rows.map(r=>r.map(_csvEscape).join(','))].join('\n');
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{document.body.removeChild(a);URL.revokeObjectURL(url);},100);
  showToast('CSV downloaded ✓','success',1800);
}
// Announcements (students)
async function loadAnnouncements(){
  const st=loadStudent();if(!st||!st.groupCode||!STATE.user||!db){STATE.announcementsLoaded=true;return;}
  try{
    const snap=await db.collection('fmaa-announcements').get();
    const gc=st.groupCode.toUpperCase();
    STATE.announcements=snap.docs.map(d=>({id:d.id,...d.data()})).filter(a=>!a.groupCode||a.groupCode==='ALL'||a.groupCode===gc).sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''));
    STATE.announcementsLoaded=true;if(STATE.tab==='intro')render();
  }catch(e){console.warn('Announcements load failed:',e);STATE.announcementsLoaded=true;}
}
function loadReadAnnouncements(){try{return JSON.parse(localStorage.getItem('fmaa-read-ann-v1')||'[]');}catch{return[];}}
function saveReadAnnouncements(arr){try{localStorage.setItem('fmaa-read-ann-v1',JSON.stringify(arr));}catch{}}
function dismissAnnouncement(id){const r=loadReadAnnouncements();if(!r.includes(id)){r.push(id);saveReadAnnouncements(r);}render();}
function unreadAnnouncements(){const read=new Set(loadReadAnnouncements());return (STATE.announcements||[]).filter(a=>!read.has(a.id));}
// Offline detection
function updateOfflineStatus(){
  const off=!navigator.onLine;
  if(STATE.isOffline===off)return;
  STATE.isOffline=off;
  const badge=document.getElementById('offline-badge');
  if(badge)badge.style.display=off?'flex':'none';
}
// Quiz history per lesson
function loadQuizHistory(){try{return JSON.parse(localStorage.getItem('fmaa-quiz-history-v1')||'{}');}catch{return{};}}
function saveQuizHistory(h){try{localStorage.setItem('fmaa-quiz-history-v1',JSON.stringify(h));}catch{}}
function addQuizAttempt(lessonId,correct,total){
  const h=loadQuizHistory();if(!h[lessonId])h[lessonId]=[];
  h[lessonId].push({date:new Date().toISOString(),correct,total,pct:Math.round(correct/total*100)});
  if(h[lessonId].length>20)h[lessonId]=h[lessonId].slice(-20);
  saveQuizHistory(h);
}
// Undo Mark Done
let _undoMarkDoneTimer=null;
function undoMarkDone(lid){
  if(_undoMarkDoneTimer){clearTimeout(_undoMarkDoneTimer);_undoMarkDoneTimer=null;}
  const p=STATE.progress;const newDone=p.done.filter(x=>x!==lid);
  saveProg({...p,done:newDone});syncLeaderboard();
  showToast('Mark undone ✓','info',1500);
}
// Estimated time remaining on Progress
function estimatedTimeRemaining(){
  const done=STATE.progress.done||[];
  let remainingMin=0;
  S.forEach(sec=>sec.lessons.forEach(l=>{
    if(!done.includes(l.id)){
      const m=parseInt(String(l.dur||'').match(/\d+/)?.[0]||'20');
      remainingMin+=m;
    }
  }));
  return remainingMin;
}
function fmtRemaining(mins){if(mins<60)return mins+' min';const h=Math.floor(mins/60),m=mins%60;return m>0?h+'h '+m+'m':h+'h';}
// Attendance summary for one student
function computeStudentAttendance(uid,groupCode){
  const lectures=(STATE.dashLectures||[]).filter(l=>!groupCode||l.groupCode===groupCode);
  const att=(STATE.dashAttendance||[]).filter(a=>a.uid===uid);
  const attSet=new Set(att.map(a=>a.lectureId));
  const attended=lectures.filter(l=>attSet.has(l.id)).length;
  return{attended,total:lectures.length};
}
// Instructor notes on students
async function loadInstructorNote(uid){
  if(STATE.dashInstructorNotes[uid]!==undefined)return STATE.dashInstructorNotes[uid];
  try{const doc=await db.collection('fmaa-instructor-notes').doc(uid).get();const v=doc.exists?(doc.data().note||''):'';STATE.dashInstructorNotes[uid]=v;return v;}
  catch{return '';}
}
async function saveInstructorNote(uid,note){
  try{await db.collection('fmaa-instructor-notes').doc(uid).set({note,updatedAt:new Date().toISOString(),updatedBy:STATE.user.uid});STATE.dashInstructorNotes[uid]=note;showToast('Note saved ✓','success',1500);}
  catch(e){showToast('Error saving note: '+e.message,'error');}
}
// Exam analytics
function computeExamAnalytics(examId){
  const results=(STATE.dashExamResults||[]).filter(r=>r.examId===examId);
  if(!results.length)return null;
  const exam=(STATE.dashExams||[]).find(e=>e.id===examId);
  if(!exam||!exam.questionIds)return{results,exam,hardest:[],avgScore:0,secStats:{}};
  const scaledAvg=Math.round(results.reduce((a,r)=>a+(r.scaled||0),0)/results.length);
  const scaleMax=results[0]&&results[0].scaleMax?results[0].scaleMax:300;
  const pctAvg=Math.round(results.reduce((a,r)=>a+((r.correct||0)/(r.total||1)*100),0)/results.length);
  // Per question stats
  const qStats={};
  results.forEach(r=>{
    if(!r.answers)return;
    exam.questionIds.forEach((qid,i)=>{
      if(!qStats[qid])qStats[qid]={correct:0,total:0};
      qStats[qid].total++;
      const ans=r.answers[i];const qDef=(()=>{for(const sec of S)for(const l of sec.lessons)if(l.quizzes){const q=l.quizzes.find(q=>q.id===qid);if(q)return q;}return null;})();
      if(qDef&&ans===qDef.a)qStats[qid].correct++;
    });
  });
  const qList=Object.entries(qStats).map(([qid,s])=>{
    let qDef=null,secId=null;
    for(const sec of S){for(const l of sec.lessons){if(l.quizzes){const q=l.quizzes.find(q=>q.id===qid);if(q){qDef=q;secId=sec.id;break;}}}if(qDef)break;}
    return{qid,q:qDef,secId,pct:Math.round(s.correct/s.total*100),correct:s.correct,total:s.total};
  }).filter(x=>x.q);
  const hardest=[...qList].sort((a,b)=>a.pct-b.pct).slice(0,5);
  // Per section
  const secStats={};
  qList.forEach(x=>{if(!secStats[x.secId])secStats[x.secId]={correct:0,total:0};secStats[x.secId].correct+=x.correct;secStats[x.secId].total+=x.total;});
  return{results,exam,scaledAvg,scaleMax,pctAvg,hardest,secStats,qCount:qList.length};
}
// Pending group code approvals
async function loadPendingRequests(){
  try{
    const snap=await db.collection('fmaa-students').where('groupCodeStatus','==','pending').get();
    STATE.dashPendingRequests=snap.docs.map(d=>({uid:d.id,...d.data()}));
    STATE.dashRequestsLoaded=true;if(STATE.tab==='dashboard')render();
  }catch(e){console.warn('Pending requests load failed:',e);STATE.dashPendingRequests=[];STATE.dashRequestsLoaded=true;}
}
async function approveGroupRequest(uid){
  const s=STATE.dashPendingRequests.find(x=>x.uid===uid);if(!s)return;
  const ok=await showModal({icon:'✅',title:'Approve request?',body:'Approve '+esc(s.name||'this student')+' for group '+esc(s.pendingGroupCode||'')+'? Mobile: '+esc(s.mobile||'—'),type:'success',confirmText:'Approve',cancelText:'Cancel'});
  if(!ok)return;
  try{
    await db.collection('fmaa-students').doc(uid).set({groupCode:s.pendingGroupCode,groupCodeStatus:'approved',pendingGroupCode:firebase.firestore.FieldValue.delete(),approvedBy:STATE.user.uid,approvedAt:new Date().toISOString()},{merge:true});
    showToast('Approved ✓','success');
    STATE.dashRequestsLoaded=false;await loadPendingRequests();
    STATE.dashLoaded=false;await loadDashboard();
  }catch(e){showToast('Error: '+e.message,'error');}
}
async function rejectGroupRequest(uid){
  const s=STATE.dashPendingRequests.find(x=>x.uid===uid);if(!s)return;
  const reason=STATE.dashRequestReasons[uid]||'';
  const ok=await showModal({icon:'🚫',title:'Reject request?',body:'Clear the group code request for '+esc(s.name||'this student')+'? They can request again after checking with you.',type:'danger',confirmText:'Reject',cancelText:'Cancel'});
  if(!ok)return;
  try{
    await db.collection('fmaa-students').doc(uid).set({groupCodeStatus:'rejected',groupCodeRejectReason:reason,pendingGroupCode:firebase.firestore.FieldValue.delete()},{merge:true});
    showToast('Rejected','info');
    STATE.dashRequestsLoaded=false;await loadPendingRequests();
  }catch(e){showToast('Error: '+e.message,'error');}
}
async function revokeGroupAccess(uid){
  const ok=await showModal({icon:'⚠️',title:'Revoke group access?',body:'This student will lose access to group content (plans, exams, lectures) until you re-approve. Progress and notes stay intact.',type:'danger',confirmText:'Revoke',cancelText:'Cancel'});
  if(!ok)return;
  try{
    await db.collection('fmaa-students').doc(uid).set({groupCodeStatus:'pending',pendingGroupCode:(STATE.dashStudents.find(s=>s.uid===uid)||{}).groupCode||'',groupCode:firebase.firestore.FieldValue.delete(),revokedAt:new Date().toISOString(),revokedBy:STATE.user.uid},{merge:true});
    showToast('Access revoked','info');
    STATE.dashLoaded=false;await loadDashboard();
    STATE.dashRequestsLoaded=false;await loadPendingRequests();
    const modal=document.getElementById('student-modal-overlay');if(modal)modal.remove();
  }catch(e){showToast('Error: '+e.message,'error');}
}
// Broadcast announcements
async function saveAnnouncement(){
  const d=STATE.dashAnnounceDraft;
  if(!d.title.trim()||!d.body.trim()){showToast('Title and body are required.','warning');return;}
  try{
    await db.collection('fmaa-announcements').add({
      title:d.title.trim(),body:d.body.trim(),
      groupCode:d.groupCode.trim().toUpperCase()||'ALL',
      createdAt:new Date().toISOString(),createdBy:STATE.user.uid
    });
    showToast('Announcement published ✅','success');
    STATE.dashAnnounceDraft={groupCode:'',title:'',body:''};
    STATE.dashAnnouncementsLoaded=false;await loadDashboardAnnouncements();
  }catch(e){showToast('Error: '+e.message,'error');}
}
async function deleteAnnouncement(id){
  const ok=await showModal({icon:'🗑️',title:'Delete announcement?',body:'This will remove it from all students who haven\'t dismissed it.',type:'danger',confirmText:'Delete',cancelText:'Cancel'});
  if(!ok)return;
  try{await db.collection('fmaa-announcements').doc(id).delete();STATE.dashAnnouncementsLoaded=false;await loadDashboardAnnouncements();}
  catch(e){showToast('Error: '+e.message,'error');}
}
async function loadDashboardAnnouncements(){
  try{
    const snap=await db.collection('fmaa-announcements').get();
    STATE.dashAnnouncements=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''));
    STATE.dashAnnouncementsLoaded=true;if(STATE.tab==='dashboard')render();
  }catch(e){console.warn('Announce load failed:',e);STATE.dashAnnouncements=[];STATE.dashAnnouncementsLoaded=true;}
}
// Community unread badge
function updateCommunityUnread(){
  try{
    const lastSeen=localStorage.getItem('fmaa-comm-last-seen-'+(STATE.user?.uid||''))||'';
    const unread=(STATE.communityQuestions||[]).filter(q=>(q.createdAt||'')>lastSeen).length;
    STATE.dashCommunityUnread=unread;
  }catch{}
}
function markCommunitySeen(){
  try{localStorage.setItem('fmaa-comm-last-seen-'+(STATE.user?.uid||''),new Date().toISOString());}catch{}
  STATE.dashCommunityUnread=0;
}

// ─── ALIGNED-GRID FORMATTER ──────────────────────────────────────────────────
// Content aligns columns with plain spaces. In a proportional font those columns
// collapse. Detect the aligned runs and render only those in a monospace,
// horizontally scrollable block; leave narrative in the normal reading font.
function isGridLine(l){
  if(/\S {3,}\S/.test(l))return true;
  return (l.match(/\S {2,}\S/g)||[]).length>=2;
}
function fmtAligned(text){
  const paras=String(text==null?'':text).split(/\n{2,}/);
  const chunks=[];
  paras.forEach(para=>{
    const lines=para.split('\n');
    const flags=lines.map(isGridLine);
    const first=flags.indexOf(true);
    if(first<0){chunks.push({mono:false,html:lines.map(esc).join('<br>')});return;}
    // Lines before the first aligned line are a prose intro. From the first
    // aligned line to the end of the paragraph everything belongs to the grid
    // (total rows and continuation lines often carry no alignment of their own),
    // so the whole remainder goes into one monospace block.
    if(first>0)chunks.push({mono:false,html:lines.slice(0,first).map(esc).join('<br>')});
    chunks.push({mono:true,html:'<div class="mono-grid">'+lines.slice(first).map(esc).join('\n')+'</div>'});
  });
  let out='';
  chunks.forEach((c,i)=>{
    // .mono-grid is block-level and carries its own margin, so only a
    // prose-to-prose join needs an explicit blank line between paragraphs.
    if(i>0&&!c.mono&&!chunks[i-1].mono)out+='<br><br>';
    out+=c.html;
  });
  return out;
}
function renderBlock(block,sec){
  const bg=sec.bg,tx=sec.text,st=sec.strong;
  switch(block.t){
    case'h':return`<div class="lh">${esc(block.v)}</div>`;
    case'p':return`<div class="lp">${highlightTerms(block.v)}</div>`;
    case'f':return`<div class="formula" style="background:${bg};border:1px solid ${tx}30"><div class="formula-lbl" style="color:${tx}">${esc(block.l)}</div><div class="formula-txt" style="color:${st}">${fmtAligned(block.v)}</div></div>`;
    case'tip':return`<div class="tip"><div class="tip-lbl">EXAM TIP</div><div class="tip-txt">${highlightTerms(block.v)}</div></div>`;
    case'ex':{const _lbl=`<div class="ex-lbl">📊 ${esc(block.l||'Worked Example')}</div>`;const _pre=block.v?`<div class="ex-body">${fmtAligned(block.v)}</div>`:'';const _tbl=(block.h&&block.r)?`<div class="tbl-wrap"><table class="tbl"><thead><tr>${block.h.map((h,i)=>`<th style="background:${bg};color:${st}${i?';text-align:right':''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${block.r.map(row=>`<tr>${row.map((c,i)=>`<td${i?' class="num"':''}>${highlightTerms(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';const _post=block.after?`<div class="ex-body">${fmtAligned(block.after)}</div>`:'';return`<div class="ex-block">${_lbl}${_pre}${_tbl}${_post}</div>`;}
    case'def':return`<div class="def-block"><div class="def-lbl">DEFINITION</div><div class="def-term">${esc(block.term||'')}</div><div class="def-body">${highlightTerms(block.v)}</div></div>`;
    case'key':return`<div class="key-block"><div class="key-lbl">🔑 KEY TAKEAWAYS</div><ul class="key-list">${block.v.map(i=>`<li>${highlightTerms(i)}</li>`).join('')}</ul></div>`;
    case'b':return`<ul class="blist">${block.v.map(i=>`<li><span style="color:${tx};font-weight:500;flex-shrink:0">•</span><span>${highlightTerms(i)}</span></li>`).join('')}</ul>`;
    case's':return`<ol class="slist">${block.v.map((i,j)=>`<li><span class="snum" style="background:${bg};color:${st};border:1px solid ${tx}40">${j+1}</span><span>${highlightTerms(i)}</span></li>`).join('')}</ol>`;
    case'tbl':return`<div class="tbl-wrap"><table class="tbl"><thead><tr>${block.h.map(h=>`<th style="background:${bg};color:${st}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${block.r.map(row=>`<tr>${row.map(c=>`<td>${highlightTerms(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case'video':{const vid=block.v;const lbl=block.l?`<div class="formula-lbl" style="color:${tx};margin-bottom:8px">${esc(block.l)}</div>`:'';return`<div style="margin:14px 0">${lbl}<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px;background:#000"><iframe src="https://www.youtube.com/embed/${vid}?rel=0&modestbranding=1" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allowfullscreen loading="lazy"></iframe></div></div>`;}
    // BATCH 2026-09-23-02 (#15): formal-Arabic unit summary, right-to-left.
    case'ar':{const items=Array.isArray(block.v)?block.v:[block.v];return`<div class="ar-sum" dir="rtl" lang="ar"><div class="ar-sum-lbl">📝 ${esc(block.l||'الملخص باللغة العربية')}</div><ul class="ar-sum-list">${items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`;}
    default:return'';
  }
}

// ─── TOPIC GROUPING (collapsible sections per unit) ──────────────────────────
// BATCH 2026-08-25-01: splits a unit's blocks into groups, one per 'h' heading,
// so each topic can be expanded/collapsed independently while reading.
function groupLessonBlocks(blocks){
  const groups=[];
  (blocks||[]).forEach(b=>{
    if(b.t==='h'){groups.push({heading:b,blocks:[]});}
    else{if(!groups.length)groups.push({heading:null,blocks:[]});groups[groups.length-1].blocks.push(b);}
  });
  return groups;
}
function toggleLessonTopic(lessonId,idx){
  STATE.topicOpen=STATE.topicOpen||{};
  const key=lessonId+'::'+idx;
  STATE.topicOpen[key]=!STATE.topicOpen[key];
  render();
}
function setAllLessonTopics(lessonId,groupCount,open){
  STATE.topicOpen=STATE.topicOpen||{};
  for(let i=0;i<groupCount;i++)STATE.topicOpen[lessonId+'::'+i]=open;
  render();
}
// BATCH 2026-09-23 (#13) — the "Video coming soon" card appeared on every
// unit and made the app look unfinished. Units without a video now show
// nothing; units with a video render it through the normal 'video' block.
function lessonVideoPlaceholder(lesson){
  return'';
}

// ─── IN-UNIT SEARCH ───────────────────────────────────────────────────────────
function _blockSearchText(b){
  if(!b)return'';
  const parts=[];
  if(b.v!=null){if(Array.isArray(b.v))parts.push(b.v.join(' '));else parts.push(String(b.v));}
  if(b.l)parts.push(b.l);
  if(b.term)parts.push(b.term);
  if(b.after)parts.push(b.after);
  if(b.h)parts.push(b.h.join(' '));
  if(b.r)parts.push(b.r.map(row=>row.join(' ')).join(' '));
  return parts.join(' ');
}
function _topicMatchesQuery(g,ql){
  if((g.heading?g.heading.v:'').toLowerCase().includes(ql))return true;
  return g.blocks.some(b=>_blockSearchText(b).toLowerCase().includes(ql));
}
// Renders the topic-grouped body for a unit. When a search query is active,
// matching topics auto-expand (and non-matching ones auto-collapse) so the
// text-node highlighter below can find and mark the hits.
function lessonTopicsHTML(lesson,sec,videoPlaceholder){
  const q=(STATE.lessonSearchQ||'').trim();
  const ql=q.toLowerCase();
  const allBlocks=lesson.blocks||[];
  const arBlocks=allBlocks.filter(b=>b.t==='ar');
  const groups=groupLessonBlocks(allBlocks.filter(b=>b.t!=='ar'));
  let anyMatch=false;
  const topicsHtml=groups.map((g,gi)=>{
    const key=lesson.id+'::'+gi;
    const matches=q?_topicMatchesQuery(g,ql):false;
    if(matches)anyMatch=true;
    const open=q?matches:!!(STATE.topicOpen&&STATE.topicOpen[key]);
    const title=g.heading?g.heading.v:'Overview';
    // BATCH 2026-09-23 (#6) — a heading followed directly by another heading
    // (an umbrella title like "IMA Ethical Standards" over its sub-topics) used
    // to render as an accordion that opened onto nothing. Render it as a plain
    // group label instead, so no panel is ever empty.
    if(!g.blocks.length){
      if(q&&!_topicMatchesQuery(g,ql))return'';
      return`<div style="margin:14px 2px 6px;font-size:11px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:${sec.text}">${esc(title)}</div>`;
    }
    return`<div style="border:.5px solid ${sec.text}25;border-radius:10px;margin-bottom:8px;overflow:hidden"><button onclick="toggleLessonTopic('${lesson.id}',${gi})" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border:none;background:${open?sec.bg:'#fff'};cursor:pointer;font-family:inherit;text-align:left"><span style="font-size:14px;font-weight:600;color:${sec.strong}">${esc(title)}</span><span style="font-size:12px;color:${sec.text};flex-shrink:0">${open?'▾ Hide':'▸ Show'}</span></button>${open?`<div style="padding:4px 14px 14px">${g.blocks.map(b=>renderBlock(b,sec)).join('')}</div>`:''}</div>`;
  }).join('');
  const expandControls=(!q&&groups.length>1)?`<div style="display:flex;gap:8px;margin-bottom:10px"><button onclick="setAllLessonTopics('${lesson.id}',${groups.length},true)" style="flex:1;padding:8px;border-radius:8px;border:.5px solid ${sec.text}40;background:#fff;color:${sec.strong};font-size:12px;font-weight:500;cursor:pointer;font-family:inherit">Expand All</button><button onclick="setAllLessonTopics('${lesson.id}',${groups.length},false)" style="flex:1;padding:8px;border-radius:8px;border:.5px solid #d0d0d0;background:#fff;color:#555;font-size:12px;font-weight:500;cursor:pointer;font-family:inherit">Collapse All</button></div>`:'';
  const noResults=(q&&!anyMatch)?`<div style="text-align:center;padding:24px 10px;color:#aaa;font-size:13px">No matches for "${esc(q)}" in this unit.</div>`:'';
  const arHtml=(!q&&arBlocks.length)?arBlocks.map(b=>renderBlock(b,sec)).join(''):'';
  return`${expandControls}${noResults}${topicsHtml}${arHtml}${videoPlaceholder}`;
}
// Wraps matched text in <mark> inside the rendered unit body. Reused by the
// full render() path (via the effects block) and by the live-typing path
// (updateLessonSearch), which patches only #lesson-body-* to avoid stealing
// focus from the search input on every keystroke.
function applyLessonSearchHighlight(lessonId){
  const body=document.getElementById('lesson-body-'+lessonId);if(!body)return;
  const q=(STATE.lessonSearchQ||'').trim();
  const countEl=document.getElementById('lesson-search-count');
  if(!q){if(countEl)countEl.textContent='';return;}
  const rx=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');
  const walk=n=>{if(n.nodeType===3){if(rx.test(n.textContent)){const span=document.createElement('span');span.innerHTML=n.textContent.replace(rx,'<mark style="background:#F6D860;color:#000;padding:0 2px;border-radius:3px">$1</mark>');n.parentNode.replaceChild(span,n);}}else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'&&n.tagName!=='MARK'){Array.from(n.childNodes).forEach(walk);}};
  walk(body);
  const marks=body.querySelectorAll('mark');
  if(countEl)countEl.textContent=marks.length?`${marks.length} match${marks.length===1?'':'es'}`:'No matches';
  const first=body.querySelector('mark');if(first)first.scrollIntoView({behavior:'smooth',block:'center'});
}
// Live-typing handler: patches only the unit body (not the whole screen), so
// the search <input> keeps focus and cursor position on every keystroke.
function updateLessonSearch(lessonId){
  const sec=S.find(s=>s.lessons.some(l=>l.id===lessonId));if(!sec)return;
  const lesson=sec.lessons.find(l=>l.id===lessonId);if(!lesson)return;
  const input=document.getElementById('lesson-search-input');
  STATE.lessonSearchQ=input?input.value:'';
  const body=document.getElementById('lesson-body-'+lessonId);
  if(body)body.innerHTML=lessonTopicsHTML(lesson,sec,lessonVideoPlaceholder(lesson));
  applyLessonSearchHighlight(lessonId);
}
function toggleLessonSearch(lessonId){
  STATE.lessonSearchOpen=!STATE.lessonSearchOpen;
  if(!STATE.lessonSearchOpen)STATE.lessonSearchQ='';
  render();
  if(STATE.lessonSearchOpen)setTimeout(()=>{const el=document.getElementById('lesson-search-input');if(el)el.focus();},50);
}

// ─── DOWNLOAD UNIT AS PDF ─────────────────────────────────────────────────────
// BATCH 2026-08-25-02: builds a hidden print-only copy of the unit content and
// triggers the browser's native print dialog (student picks "Save as PDF").
// No external library needed — works fully offline, matches the PWA's model.
function downloadLessonPDF(lessonId){
  const sec=S.find(s=>s.lessons.some(l=>l.id===lessonId));if(!sec)return;
  const lesson=sec.lessons.find(l=>l.id===lessonId);if(!lesson)return;
  if(!lesson.blocks||!lesson.blocks.length){showToast('Unit still loading — try again in a second.','error');return;}
  let area=document.getElementById('print-lesson-area');
  if(!area){area=document.createElement('div');area.id='print-lesson-area';document.body.appendChild(area);}
  const lessonIdx=sec.lessons.findIndex(l=>l.id===lessonId);
  const printableBlocks=lesson.blocks.filter(b=>b.t!=='video'); // skip video embeds in the PDF
  const bodyHtml=printableBlocks.map(b=>renderBlock(b,sec)).join('');
  area.innerHTML=`<div class="print-hdr"><div class="print-hdr-sec">${esc(sec.emoji||'')} ${esc(sec.title)} — FMAA Prep by Gawad</div><h1 class="print-hdr-title">${lessonIdx+1}. ${esc(lesson.title)}</h1></div>${bodyHtml}<div class="print-ftr">FMAA Prep by Gawad · ${esc(lesson.title)}</div>`;
  const prevTitle=document.title;
  document.title='FMAA - '+lesson.title.replace(/[\\/:*?"<>|]/g,'');
  setTimeout(()=>{
    window.print();
    setTimeout(()=>{document.title=prevTitle;},500);
  },50);
}
// ─── DOWNLOAD ENTIRE SECTION AS ONE PDF ─────────────────────────────────────
// BATCH 2026-08-26-01: same print-only approach as downloadLessonPDF, but
// stitches every unit in the section into one document with a page break
// before each unit (except the first) so it prints/saves as a single PDF.
async function downloadSectionPDF(sectionId){
  const sec=S.find(s=>s.id===sectionId);if(!sec)return;
  await ensureLessons(sectionId);
  if(!sec.lessons.some(l=>l.blocks&&l.blocks.length)){showToast('Section still loading — try again in a second.','error');return;}
  let area=document.getElementById('print-lesson-area');
  if(!area){area=document.createElement('div');area.id='print-lesson-area';document.body.appendChild(area);}
  const unitsHtml=sec.lessons.map((lesson,idx)=>{
    if(!lesson.blocks||!lesson.blocks.length)return'';
    const printableBlocks=lesson.blocks.filter(b=>b.t!=='video');
    const bodyHtml=printableBlocks.map(b=>renderBlock(b,sec)).join('');
    return`<div class="${idx>0?'print-unit-break':''}"><h2 class="print-unit-title">${idx+1}. ${esc(lesson.title)}</h2>${bodyHtml}</div>`;
  }).join('');
  area.innerHTML=`<div class="print-hdr"><div class="print-hdr-sec">${esc(sec.emoji||'')} FMAA Prep by Gawad</div><h1 class="print-hdr-title">${esc(sec.title)} — Full Section</h1></div>${unitsHtml}<div class="print-ftr">FMAA Prep by Gawad · ${esc(sec.title)}</div>`;
  const prevTitle=document.title;
  document.title='FMAA - '+sec.title.replace(/[\\/:*?"<>|]/g,'');
  setTimeout(()=>{
    window.print();
    setTimeout(()=>{document.title=prevTitle;},500);
  },50);
}

// ─── LAZY LOADERS ────────────────────────────────────────────────────────────
const LESSON_CACHE={};
async function ensureLessons(sectionId){
  const sid=String(sectionId);if(LESSON_CACHE[sid])return;
  try{const res=await fetch('./lessons/fmaa-s'+sid+'.json');if(!res.ok)throw new Error('HTTP '+res.status);const data=await res.json();const sec=S.find(s=>String(s.id)===sid);if(sec){sec.lessons.forEach(l=>{if(data[l.id])l.blocks=data[l.id];});}LESSON_CACHE[sid]=true;}
  catch(e){console.error('Failed to load lessons for section '+sid,e);}
}
async function prewarmLessons(){try{await Promise.all([1,2,3,4,5].map(i=>ensureLessons(i)));}catch(e){}}
setTimeout(prewarmLessons,4000);
const LESSON_QUIZ_LEN=25;
const QUIZ_CACHE={};
async function ensureQuizzes(sectionId){
  const sid=String(sectionId);if(QUIZ_CACHE[sid])return;
  try{const res=await fetch('./questions/fmaa-s'+sid+'.json');if(!res.ok)throw new Error('HTTP '+res.status);const data=await res.json();const sec=S.find(s=>String(s.id)===sid);if(sec){sec.lessons.forEach(l=>{if(data[l.id])l.quizzes=data[l.id];});}QUIZ_CACHE[sid]=true;}
  catch(e){console.error('Failed to load quizzes for section '+sid,e);}
}
async function prewarmQuizzes(){try{await Promise.all([1,2,3,4,5].map(i=>ensureQuizzes(i)));}catch(e){}}
setTimeout(prewarmQuizzes,6000);

// ─── LESSON LIST HELPER ──────────────────────────────────────────────────────
function renderLessonListHTML(sec,prog){
  const items=sec.lessons.map((l,i)=>{const done=lessonDone(l.id);const lsc=(prog.lessonScores||{})[l.id];const qpct=lsc?Math.round(lsc.correct/lsc.total*100):null;return`<div style="background:${done?sec.bg:'#f8f8f6'};margin-bottom:8px;border-radius:10px;border:.5px solid ${done?sec.text+'30':'#e0e0d8'}"><div style="display:flex;align-items:center;gap:10px;padding:10px 12px"><div style="width:28px;height:28px;border-radius:50%;background:${done?sec.bar:'#e5e5e0'};display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;flex-shrink:0;font-weight:600">${done?'✓':i+1}</div><div style="flex:1;min-width:0"><div class="ellipsis" style="font-size:13px;font-weight:500;color:${done?sec.strong:'#1a1a1a'}">${i+1}. ${esc(l.title)}</div><div style="font-size:11px;color:#888;margin-top:2px">${l.dur}${lsc?` · ${qpct>=70?'✅':'🔴'} ${lsc.correct}/${lsc.total} (${qpct}%)`:' · Quiz not attempted'}</div></div><div style="display:flex;gap:6px;flex-shrink:0"><button onclick="event.stopPropagation();studyGo(${sec.id},'${l.id}')" style="width:36px;height:36px;border-radius:9px;border:.5px solid ${sec.text}30;background:${done?sec.bar:'#fff'};color:${done?'#fff':sec.strong};font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center">📖</button><button onclick="event.stopPropagation();doLessonQuiz('${l.id}')" style="width:36px;height:36px;border-radius:9px;border:.5px solid ${lsc?(qpct>=70?'#1E844940':'#E24B4A40'):'#1A527640'};background:${lsc?(qpct>=70?'#D5F5E3':'#FCEBEB'):'#D6EAF8'};color:${lsc?(qpct>=70?'#186A3B':'#A32D2D'):'#1A5276'};font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center">🎯</button></div></div></div>`;}).join('');
  return`<div style="margin-top:10px;border-top:.5px solid ${sec.text}20;padding-top:10px"><div style="font-size:11px;font-weight:500;color:${sec.text};margin-bottom:8px;letter-spacing:.5px">LESSONS &amp; QUIZZES</div>${items}</div>`;
}
// ─── STUDY NAVIGATION ─────────────────────────────────────────────────────────
function studyGo(sectId,lessonId){
  // Profile gate: block if name+mobile not set (same check as navTo)
  if(!isInstructor()){const _st=loadStudent();if(!_st||!_st.name||!_st.mobile){STATE.tab='register';STATE.showProfileWarning=true;render();return;}}
  // BATCH 2026-07-22-02 (#2): push any unsaved note up before the lesson changes.
  if(STATE.lessonId&&STATE.lessonId!==lessonId)flushAllLessonNotes();
  if(STATE.lessonId&&!lessonId)endStudyTimer();
  if(lessonId)startStudyTimer('lesson-'+lessonId);
  STATE.sectId=sectId;STATE.lessonId=lessonId;
  const content=document.getElementById('content-area');
  if(!content||STATE.tab!=='study'){render();return;}
  content.innerHTML=renderStudy();content.style.display='flex';content.style.flexDirection='column';content.style.overflow='auto';
  if(lessonId){setTimeout(()=>syncNoteFromCloud(lessonId),0);}
}
function toggleAboutGroup(gid){
  const box=document.getElementById(gid);const icon=document.getElementById(gid+'-icon');
  if(!box)return;
  const open=box.style.display!=='none';
  box.style.display=open?'none':'block';
  if(icon)icon.style.transform=open?'rotate(0deg)':'rotate(90deg)';
}
function toggleSection(secId){
  const wasOpen=STATE.sectId===secId;STATE.sectId=wasOpen?null:secId;
  const listEl=document.getElementById('sec-lessons-'+secId);const iconEl=document.getElementById('sec-icon-'+secId);
  if(!listEl){studyGo(STATE.sectId,null);return;}
  if(wasOpen){listEl.innerHTML='';listEl.style.display='none';if(iconEl)iconEl.style.transform='rotate(0deg)';}
  else{
    const sec=S.find(s=>s.id===secId);if(!sec){render();return;}
    const prog=STATE.progress;
    listEl.innerHTML=renderLessonListHTML(sec,prog);
    listEl.style.display='block';if(iconEl)iconEl.style.transform='rotate(90deg)';
  }
}

