PROFILE_SEED = {
    "id": 1,
    "full_name": "Rohit Gaikwad",
    "headline": "Turning Data Into Meaningful Insights.",
    "subtitle": "Data Analyst | Python | SQL | Excel | Power BI",
    "role_title": "Data Analyst | Python Developer | Power BI Developer",
    "location": "Pune, Maharashtra, India",
    "email": "rohitgaikwad.it@gmail.com",
    "github_url": "https://github.com/rohitgaikwad-it",
    "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/",
    "summary": (
        "I am an aspiring Data Analyst with practical experience in Python, SQL, Excel, and Power BI. "
        "I enjoy transforming raw data into meaningful insights through data cleaning, exploratory data analysis, "
        "visualization, dashboard development, and automation."
    ),
    "career_objective": (
        "Seeking an entry-level Data Analyst opportunity to apply my skills in Python, SQL, Power BI, and Excel "
        "to clean complex datasets, uncover actionable business patterns, automate reporting workflows, and build "
        "decision-ready dashboards."
    ),
    "education": [],
    "experience": [
        {
            "role": "Data Analyst Intern",
            "company": "Knowletive Services",
            "location": "Pune, Maharashtra",
            "duration": "4 Months (Aug 2026 – Nov 2026)",
            "responsibilities": [
                "Data collection, cleaning, and preprocessing.",
                "Exploratory data analysis.",
                "SQL queries and database analysis.",
                "Power BI dashboard development.",
                "KPI reporting and data visualization.",
                "Excel and Python automation."
            ]
        }
    ],
}

PROJECTS_SEED = [
    {
        "title": "Business Opportunity Intelligence & Market Potential Analysis",
        "category": "Business Intelligence",
        "image_url": "/uploads/projects/business-opportunity.png",
        "gallery_images": [
            "/uploads/projects/business-opportunity.png",
            "/uploads/projects/business-opportunity-insights.png",
        ],
        "description": (
            "Developed a business intelligence solution to analyze approximately 200,000 business ideas and "
            "identify business opportunities based on industry, investment requirements, business categories, and market potential."
        ),
        "business_problem": (
            "Entrepreneurs and analysts struggle to evaluate large, unstructured repositories of business concepts "
            "across varying capital requirements, sectors, and scalability profiles without structured segmentation."
        ),
        "objectives": [
            "Process and clean a large-scale dataset of ~200,000 business ideas using Python and SQL.",
            "Standardize industry classifications, investment brackets, and business scale categories.",
            "Build interactive Power BI views to compare opportunities by investment level and market category."
        ],
        "technologies": ["Python", "Pandas", "NumPy", "SQL", "MySQL", "Power BI", "Excel"],
        "key_features": [
            "Large-scale business idea data processing.",
            "Data cleaning and transformation.",
            "Industry-wise business analysis.",
            "Investment-wise business segmentation.",
            "Business category analysis.",
            "Interactive Power BI dashboards.",
            "Business opportunity identification."
        ],
        "insights_outcomes": [
            "Structured ~200,000 raw business concepts into clean, queryable MySQL tables and analytical categories.",
            "Enabled side-by-side exploration of industry distribution and investment-tier requirements in Power BI.",
            "Delivered a reusable analytical workflow from raw ingestion to executive BI exploration."
        ],
        "github_url": "https://github.com/rohitgaikwad-it",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 0,
        "display_order": 1,
    },
    {
        "title": "AI Automation in Excel",
        "category": "Automation & AI",
        "image_url": "/uploads/projects/ai-excel-automation.png",
        "gallery_images": [
            "/uploads/projects/ai-excel-automation.png",
            "/uploads/projects/ai-excel-workflow.png",
        ],
        "description": (
            "Developed an AI-powered Excel automation solution to automate business data research, "
            "processing, and data entry."
        ),
        "business_problem": (
            "Manual business research and spreadsheet data entry are slow, error-prone, and consume significant "
            "analyst hours when populating recurring Excel and CSV trackers."
        ),
        "objectives": [
            "Automate repetitive business research and structured workbook population using Python and AI APIs.",
            "Apply automated cleaning and standardization before writing validated records to Excel and MySQL.",
            "Support seamless handling of both Excel (.xlsx) and CSV data pipelines."
        ],
        "technologies": ["Python", "Pandas", "OpenAI/Gemini API", "Excel", "OpenPyXL", "MySQL"],
        "key_features": [
            "Automated Excel data processing.",
            "AI-based business information generation.",
            "Automated data cleaning.",
            "Excel and CSV file handling.",
            "Database integration.",
            "Automated data population.",
            "Reduced repetitive manual data-entry work."
        ],
        "insights_outcomes": [
            "Eliminated repetitive manual data-entry steps by programmatically enriching and writing workbook rows via OpenPyXL.",
            "Integrated automated data validation and MySQL storage to keep spreadsheet outputs consistent and query-ready.",
            "Streamlined recurring research workflows across Excel and CSV pipelines."
        ],
        "github_url": "https://github.com/rohitgaikwad-it",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 0,
        "display_order": 2,
    },
    {
        "title": "Farm Dashboard – Agricultural Data Analysis",
        "category": "Power BI & Analytics",
        "image_url": "/uploads/projects/farm-dashboard.png",
        "gallery_images": [
            "/uploads/projects/farm-dashboard.png",
            "/uploads/projects/farm-dashboard-operations.png",
        ],
        "description": (
            "Developed an interactive agricultural dashboard to analyze farming-related information across "
            "three regional farms (Pune, Nashik, and Satara) and present meaningful insights through data visualization."
        ),
        "business_problem": (
            "Farm operations generate multi-dimensional activity logs covering water consumption, crop output, "
            "environmental conditions, and task statuses that are difficult to track in raw spreadsheets."
        ),
        "objectives": [
            "Consolidate 345 farm activity records (June–August 2026) into a structured analytical model.",
            "Track harvest yield across farms, crops (Lettuce, Spinach, Cucumber, Tomato), and Leafy vs. Fruiting categories.",
            "Monitor activity completion status, resource usage (water, nutrients, energy), and regional climate conditions."
        ],
        "technologies": ["Power BI", "Excel", "SQL", "Python"],
        "key_features": [
            "Agricultural data analysis.",
            "Interactive dashboard.",
            "KPI visualization.",
            "Category-wise analysis.",
            "Trend analysis.",
            "Data-driven agricultural insights."
        ],
        "insights_outcomes": [
            "Analyzed 345 activity logs totaling 9,121 kg harvest yield across Farm C (Satara: 4,461 kg), Farm B (Nashik: 3,770 kg), and Farm A (Pune: 890 kg).",
            "Identified Lettuce (3,104 kg) and Spinach (2,614 kg) as top-yielding crops compared to Cucumber (2,474 kg) and Tomato (929 kg).",
            "Tracked operational execution across 277 Completed, 36 Pending, 18 In Progress, and 14 Delayed activities alongside avg temperature (24.93 °C) and humidity (67.5%)."
        ],
        "github_url": "https://github.com/rohitgaikwad-it/Farm-Dashboard",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 1,
        "display_order": 3,
    },
    {
        "title": "HR Analytics – Employee Attendance Analysis",
        "category": "HR Analytics",
        "image_url": "/uploads/projects/hr-analytics-dashboard.png",
        "gallery_images": [
            "/uploads/projects/hr-analytics-dashboard.png",
            "/uploads/projects/hr-attendance-operations.png",
            "/uploads/projects/hr-leave-workforce.png",
            "/uploads/projects/hr-attendance.png",
        ],
        "description": (
            "Analyzed employee attendance data across 250 employees to evaluate attendance rates, "
            "login/logout patterns, shift punctuality, leave approvals, and missing attendance records."
        ),
        "business_problem": (
            "Raw employee attendance logs frequently contain missing login or logout timestamps and inconsistent "
            "formatting, making accurate workforce presence reporting and anomaly tracking difficult."
        ),
        "objectives": [
            "Clean and standardize raw employee attendance records using Python (Pandas) and Excel.",
            "Write MySQL queries to detect missing punch timestamps and evaluate presence patterns.",
            "Build an interactive Power BI dashboard for attendance KPI tracking and trend visualization."
        ],
        "technologies": ["Python", "Pandas", "Excel", "MySQL", "Power BI"],
        "key_features": [
            "Employee attendance data cleaning.",
            "Missing timestamp analysis.",
            "SQL-based data analysis.",
            "Attendance KPI tracking.",
            "Employee presence analysis.",
            "Interactive Power BI dashboard.",
            "Attendance trend visualization."
        ],
        "insights_outcomes": [
            "Automated detection of missing login/logout records during preprocessing to improve log reliability.",
            "Structured SQL aggregations to monitor employee presence and recurring attendance trends.",
            "Provided HR stakeholders with clear Power BI KPI views for attendance monitoring."
        ],
        "github_url": "https://github.com/rohitgaikwad-it/HR-Analytics-",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 0,
        "display_order": 4,
    },
    {
        "title": "UPI Transaction Analytics",
        "category": "FinTech & Digital Payments",
        "image_url": "/uploads/projects/upi-executive-overview.png",
        "gallery_images": [
            "/uploads/projects/upi-executive-overview.png",
            "/uploads/projects/upi-detailed-insights.png",
        ],
        "description": (
            "Analyzed 10,000 UPI transactions (2023–2025) to evaluate transaction volume, payment values, "
            "status reliability, merchant category distribution, and monthly/yearly trends."
        ),
        "business_problem": (
            "Raw digital payment datasets require rigorous cleaning, status standardization, and multi-dimensional "
            "segmentation across banks, devices, channels, and merchant categories to surface actionable insights."
        ),
        "objectives": [
            "Clean and engineer 22 analytical attributes across 10,000 UPI transaction logs using Python.",
            "Author 15 SQL analytical queries to measure success/failure trends, bank performance, and payment patterns.",
            "Build a 2-page Power BI Star Schema dashboard (TMDL + PBIR) for executive financial insights."
        ],
        "technologies": ["Python", "SQL", "Power BI", "DAX", "Power Query"],
        "key_features": [
            "Python data cleaning & exploratory profiling.",
            "15 verified SQL analytical queries.",
            "Star Schema TMDL semantic model.",
            "Transaction status (Success / Failed / Pending) breakdown.",
            "Channel, device, bank, and 10-merchant-category analysis.",
            "Monthly & yearly transaction volume trend tracking."
        ],
        "insights_outcomes": [
            "Processed 10,000 transaction records spanning Jan 2023 – Dec 2025 (1,096 days) into a 22-column analytical dataset.",
            "Identified monthly/yearly payment trends and distribution across 10 merchant categories and banking channels.",
            "Delivered a reusable end-to-end Python, SQL, and Power BI analytics pipeline."
        ],
        "github_url": "https://github.com/rohitgaikwad-it/UPI-Transaction-Analytics",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 0,
        "display_order": 5,
    },
    {
        "title": "E-commerce Sales Analysis",
        "category": "Retail & E-Commerce",
        "image_url": "/uploads/projects/ecommerce-sales-dashboard.png",
        "gallery_images": [
            "/uploads/projects/ecommerce-sales-dashboard.png",
            "/uploads/projects/ecommerce-performance-trends.png",
        ],
        "description": (
            "Analyzed e-commerce sales, revenue, profitability, top-performing products, and regional customer "
            "purchasing patterns through Power BI and an automated Python HTML dashboard."
        ),
        "business_problem": (
            "Retail sales trackers split across orders, product categories, and city/state geography make it hard "
            "to track profit margins, monthly sales velocity, and regional revenue concentration."
        ),
        "objectives": [
            "Model e-commerce orders and revenue datasets into a clean Power BI reporting structure.",
            "Automate interactive geographic and KPI dashboard generation from Excel workbooks using Python.",
            "Evaluate top-performing product categories, monthly sales trends, and customer buying behavior."
        ],
        "technologies": ["Power BI", "Python", "Pandas", "Excel", "HTML/JS"],
        "key_features": [
            "Total sales, revenue, and profit KPI analysis.",
            "Product and category performance ranking.",
            "Monthly sales trend evaluation.",
            "City- and state-level India geographic sales mapping.",
            "Automated Python HTML dashboard generator alongside Power BI (.pbix)."
        ],
        "insights_outcomes": [
            "Built both an interactive Power BI dashboard (E-Dashboard.pbix) and a Python-generated web dashboard.",
            "Mapped regional order distribution across major Indian cities and states.",
            "Highlighted top revenue-generating product categories and seasonal sales patterns."
        ],
        "github_url": "https://github.com/rohitgaikwad-it/E-Commerce-Sale-Analysis",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 0,
        "display_order": 6,
    },
    {
        "title": "Agriculture Data Analytics",
        "category": "Agritech & Analytics",
        "image_url": "/uploads/projects/agriculture-executive-summary.png",
        "gallery_images": [
            "/uploads/projects/agriculture-executive-summary.png",
            "/uploads/projects/agriculture-performance-insights.png",
        ],
        "description": (
            "Analyzed crop production, cultivated area, farming cost structure, and state/district performance "
            "using a Power BI Star Schema semantic model and custom DAX measures."
        ),
        "business_problem": (
            "Agricultural stakeholders lack unified visibility into crop-wise yield efficiency (tonnes per hectare), "
            "input/labour/transport cost breakdowns, and state-level production performance."
        ),
        "objectives": [
            "Design a Fact_Crop_Production Star Schema linking crop and geography dimensions in Power BI.",
            "Transform raw Excel agricultural records cleanly via documented Power Query M steps.",
            "Build custom DAX measures for total production, yield per hectare, estimated revenue, and farming costs."
        ],
        "technologies": ["Power BI", "DAX", "Power Query", "Excel", "Data Modeling"],
        "key_features": [
            "Star Schema semantic model (Fact_Crop_Production, Dim_Crop, Dim_Geography).",
            "Custom DAX KPIs for Yield, Revenue, Input, Labour, and Transport costs.",
            "Crop-wise and state/district performance comparisons.",
            "Documented Power Query transformations and data model guide."
        ],
        "insights_outcomes": [
            "Consolidated multi-state and multi-district crop production records into a structured analytical model.",
            "Enabled instant comparison of Average Yield (Tonnes/Hectare) alongside full farming cost structure.",
            "Delivered a documented Power BI report and Agriculture Insights Report PDF."
        ],
        "github_url": "https://github.com/rohitgaikwad-it/Agriculture-Project-",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 0,
        "display_order": 7,
    },
    {
        "title": "Farm A, B & C – Comparative Agriculture Analytics",
        "category": "Power BI & Analytics",
        "image_url": "/uploads/projects/farm-abc-overview.png",
        "gallery_images": [
            "/uploads/projects/farm-abc-overview.png",
            "/uploads/projects/farm-abc-krishimitra-ai.png",
        ],
        "description": (
            "Built an interactive Power BI & KrishiMitra AI dashboard comparing Farm A (Pune), "
            "Farm B (Nashik), and Farm C (Satara) across harvest yield, crop distribution, soil pH/EC, "
            "water and energy consumption, and operational task health."
        ),
        "business_problem": (
            "Multi-location farm managers lack unified cross-farm visibility into harvest output, "
            "soil pH/EC balance, irrigation water consumption, and delayed field activities."
        ),
        "objectives": [
            "Compare performance across Farm A (Pune), Farm B (Nashik), and Farm C (Satara) using 345 activity records.",
            "Track crop-wise yield and +12% projected output across Lettuce, Spinach, Cucumber, and Tomato.",
            "Monitor soil pH (6.08 avg), EC (1.42), moisture/humidity (67.5%), water usage (170.1 kL), and task completion (80.29%)."
        ],
        "technologies": ["Power BI", "DAX", "Power Query", "Python", "Excel"],
        "key_features": [
            "Two-page Power BI suite: Agriculture Overview & KrishiMitra AI Analytics.",
            "Comparative Maharashtra farm hotspot map (Pune, Nashik, Satara).",
            "Soil health summary (pH, EC, nutrients) and moisture gauge.",
            "Actual vs. +12% projected crop yield forecasting.",
            "Activity status breakdown (277 Completed, 36 Pending, 18 In Progress, 14 Delayed)."
        ],
        "insights_outcomes": [
            "Tracked 9,121 kg total yield across 3 farms with Lettuce (3,104 kg, 34.03%) and Spinach (2,614 kg, 28.66%) leading output.",
            "Monitored 170.1 kL total water usage, 24.93 °C average temperature, and an 88/100 AI Health Score.",
            "Surfaced 14 delayed and 36 pending tasks alongside vendor water-per-kg efficiency metrics."
        ],
        "github_url": "https://github.com/rohitgaikwad-it/Farm-Dashboard",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/projects/",
        "live_url": "",
        "has_interactive_chart": 1,
        "display_order": 8,
    },
]

SKILLS_SEED = [
    # Programming
    {"name": "Python", "category": "Programming", "proficiency": 88, "icon_key": "terminal", "display_order": 1},
    {"name": "SQL", "category": "Programming", "proficiency": 86, "icon_key": "database", "display_order": 2},
    # Python Libraries
    {"name": "Pandas", "category": "Python Libraries", "proficiency": 88, "icon_key": "table", "display_order": 3},
    {"name": "NumPy", "category": "Python Libraries", "proficiency": 82, "icon_key": "cpu", "display_order": 4},
    {"name": "Matplotlib", "category": "Python Libraries", "proficiency": 80, "icon_key": "bar-chart", "display_order": 5},
    {"name": "Seaborn", "category": "Python Libraries", "proficiency": 80, "icon_key": "activity", "display_order": 6},
    # Data Visualization
    {"name": "Power BI", "category": "Data Visualization", "proficiency": 88, "icon_key": "pie-chart", "display_order": 7},
    {"name": "DAX", "category": "Data Visualization", "proficiency": 80, "icon_key": "function-square", "display_order": 8},
    {"name": "Power Query", "category": "Data Visualization", "proficiency": 84, "icon_key": "filter", "display_order": 9},
    {"name": "Data Modeling", "category": "Data Visualization", "proficiency": 82, "icon_key": "git-branch", "display_order": 10},
    # Database
    {"name": "MySQL", "category": "Database", "proficiency": 85, "icon_key": "database", "display_order": 11},
    {"name": "MySQL Workbench", "category": "Database", "proficiency": 84, "icon_key": "server", "display_order": 12},
    # Other Tools
    {"name": "Advanced Excel", "category": "Other Tools", "proficiency": 90, "icon_key": "file-spreadsheet", "display_order": 13},
    {"name": "Jupyter Notebook", "category": "Other Tools", "proficiency": 88, "icon_key": "book-open", "display_order": 14},
    {"name": "VS Code", "category": "Other Tools", "proficiency": 88, "icon_key": "code", "display_order": 15},
    {"name": "Git", "category": "Other Tools", "proficiency": 80, "icon_key": "git-commit", "display_order": 16},
    {"name": "GitHub", "category": "Other Tools", "proficiency": 82, "icon_key": "github", "display_order": 17},
    # Core Skills
    {"name": "Data Cleaning", "category": "Core Skills", "proficiency": 90, "icon_key": "sparkles", "display_order": 18},
    {"name": "Data Preprocessing", "category": "Core Skills", "proficiency": 88, "icon_key": "layers", "display_order": 19},
    {"name": "Exploratory Data Analysis", "category": "Core Skills", "proficiency": 88, "icon_key": "search", "display_order": 20},
    {"name": "Statistical Analysis", "category": "Core Skills", "proficiency": 80, "icon_key": "sigma", "display_order": 21},
    {"name": "KPI Tracking", "category": "Core Skills", "proficiency": 86, "icon_key": "target", "display_order": 22},
    {"name": "Dashboard Development", "category": "Core Skills", "proficiency": 88, "icon_key": "layout-dashboard", "display_order": 23},
    {"name": "Data Automation", "category": "Core Skills", "proficiency": 85, "icon_key": "workflow", "display_order": 24},
]

CERTIFICATIONS_SEED = [
    {
        "title": "Data Analyst Internship Certificate – Knowletive Services",
        "issuer": "Knowletive Services, Pune",
        "issue_date": "4 Aug 2026 – 4 Nov 2026",
        "credential_id": "",
        "description": (
            "Certificate of Internship awarded for completing the internship in Data Analytics using Python, "
            "covering data cleaning, EDA, SQL queries, Power BI dashboards, KPI reporting, and automation."
        ),
        "file_url": "/uploads/certificates/knowletive-internship-certificate.jpg",
        "file_type": "image",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/certifications/",
        "github_url": "",
        "category": "Internship Certificate",
        "display_order": 1,
    },
    {
        "title": "AI Foundation – TCS iON Career Edge",
        "issuer": "Tata Consultancy Services (TCS iON)",
        "issue_date": "19 Sep 2026 – 15 Oct 2026",
        "credential_id": "279243-33912190-1016",
        "description": (
            "Certificate of Achievement covering Introduction to AI, Generative AI Essentials, "
            "Prompt Engineering Basics, AI Tools, and Responsible AI."
        ),
        "file_url": "/uploads/certificates/tcs-ion-ai-foundation.jpg",
        "file_type": "image",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/certifications/",
        "github_url": "",
        "category": "Certification",
        "display_order": 2,
    },
    {
        "title": "5th National Level Project Competition – TECH EXPO-2026",
        "issuer": "Pravara Rural Engineering College, Loni",
        "issue_date": "1–2 April 2026",
        "credential_id": "",
        "description": (
            "Presented the engineering project 'Smart Helmet for Sanitation Workers and Thermal Gas Warning System' "
            "organized by the Department of Instrumentation and Control Engineering."
        ),
        "file_url": "/uploads/certificates/tech-expo-2026.jpg",
        "file_type": "image",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/certifications/",
        "github_url": "",
        "category": "Competition",
        "display_order": 3,
    },
    {
        "title": "International Conference Paper Presentation – ICETE 2026",
        "issuer": "Padmashri Dr. Vitthalrao Vikhe Patil Institute of Technology & Engineering, Loni",
        "issue_date": "7–8 March 2026",
        "credential_id": "ICETE26-CM-BD-51",
        "description": (
            "Presented research paper titled 'Smart Helmet for Sanitation Workers: Thermal + Gas Warning System' "
            "at the International Conference on Emerging Technologies in Engineering (ISBN: 978-81-985543-6-9)."
        ),
        "file_url": "/uploads/certificates/icete-2026-conference.jpg",
        "file_type": "image",
        "linkedin_url": "https://www.linkedin.com/in/rohit-gaikwad-79a1a1431/details/certifications/",
        "github_url": "",
        "category": "Conference",
        "display_order": 4,
    },
]
